import * as THREE from 'three';
import type { ArtifactShapeId } from '../data/types';
import { createArtifactParticleMaterial } from './shaders';
import type {
  ArtifactSculptureHandle,
  ArtifactSculptureUpdateParams,
  ArtifactShapeGeometryData,
} from './types';

export const ARTIFACT_POINT_COUNT = 14000;
const MORPH_DURATION_SECONDS = 1.12;
const TAU = Math.PI * 2;

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class PointCloudBuilder {
  readonly capacity: number;
  readonly positions: Float32Array;
  readonly normals: Float32Array;
  readonly signalMask: Float32Array;
  readonly sizeWeights: Float32Array;
  cursor: number;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.positions = new Float32Array(capacity * 3);
    this.normals = new Float32Array(capacity * 3);
    this.signalMask = new Float32Array(capacity);
    this.sizeWeights = new Float32Array(capacity);
    this.cursor = 0;
  }

  get remaining(): number {
    return this.capacity - this.cursor;
  }

  push(
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    signal: number,
    sizeWeight: number
  ): void {
    if (this.cursor >= this.capacity) return;

    const nLen = Math.hypot(nx, ny, nz);
    const invLen = nLen > 1e-5 ? 1 / nLen : 0;
    const i3 = this.cursor * 3;

    this.positions[i3] = x;
    this.positions[i3 + 1] = y;
    this.positions[i3 + 2] = z;

    if (invLen > 0) {
      this.normals[i3] = nx * invLen;
      this.normals[i3 + 1] = ny * invLen;
      this.normals[i3 + 2] = nz * invLen;
    } else {
      const pLen = Math.hypot(x, y, z) || 1;
      this.normals[i3] = x / pLen;
      this.normals[i3 + 1] = y / pLen;
      this.normals[i3 + 2] = z / pLen;
    }

    this.signalMask[this.cursor] = signal;
    this.sizeWeights[this.cursor] = sizeWeight;
    this.cursor += 1;
  }

  addSegment(
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    count: number,
    rng: () => number,
    jitter = 0.012,
    signalChance = 0.02,
    sizeWeight = 0.55
  ): void {
    const steps = Math.max(1, Math.min(count, this.remaining));
    for (let i = 0; i < steps; i++) {
      const t = (i + rng() * 0.85) / steps;
      const x = ax + (bx - ax) * t + (rng() - 0.5) * jitter;
      const y = ay + (by - ay) * t + (rng() - 0.5) * jitter;
      const z = az + (bz - az) * t + (rng() - 0.5) * jitter;
      const isSig = rng() < signalChance ? 1 : 0;
      this.push(x, y, z, x, y, z, isSig, isSig ? 0.92 : sizeWeight);
    }
  }

  addTiltedRing(
    radius: number,
    radialWidth: number,
    thickness: number,
    euler: THREE.Euler,
    count: number,
    rng: () => number,
    notchDivisions = 16,
    signalOnNotches = true
  ): void {
    const steps = Math.max(1, Math.min(count, this.remaining));
    const q = new THREE.Quaternion().setFromEuler(euler);
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();

    for (let i = 0; i < steps; i++) {
      const angle = (i / steps) * TAU + (rng() - 0.5) * (TAU / steps);
      const notchPhase = Math.abs(Math.sin(angle * notchDivisions * 0.5));
      const isNotch = notchPhase > 0.965;

      const rOffset = (rng() - 0.5) * radialWidth * (isNotch ? 1.5 : 1.0);
      const r = radius + rOffset;
      const h = (rng() - 0.5) * thickness;

      v.set(Math.cos(angle) * r, h, Math.sin(angle) * r).applyQuaternion(q);
      n.set(Math.cos(angle), h * 2.5, Math.sin(angle)).normalize().applyQuaternion(q);

      const isSignal = signalOnNotches && isNotch && rng() < 0.32 ? 1 : 0;
      const size = isSignal ? 0.96 : isNotch ? 0.72 : 0.48 + rng() * 0.25;
      this.push(v.x, v.y, v.z, n.x, n.y, n.z, isSignal, size);
    }
  }

  /**
   * Coherently sorts points along a gentle cylindrical spiral parameter so GPU morphs
   * between any two sculptures flow in silky laminar ribbons rather than chaotic crossing noise.
   */
  finalize(
    id: ArtifactShapeId,
    coreScale: number,
    ringTilt: readonly [number, number, number],
    rng: () => number
  ): ArtifactShapeGeometryData {
    // Pad any rare rounding remainder along the existing distribution
    const filledCount = Math.max(1, this.cursor);
    while (this.cursor < this.capacity) {
      const srcIdx = Math.floor(rng() * filledCount);
      const s3 = srcIdx * 3;
      this.push(
        this.positions[s3],
        this.positions[s3 + 1],
        this.positions[s3 + 2],
        this.normals[s3],
        this.normals[s3 + 1],
        this.normals[s3 + 2],
        0,
        0.5
      );
    }

    const keys = new Float32Array(this.capacity);
    const order = new Uint32Array(this.capacity);
    for (let i = 0; i < this.capacity; i++) {
      const i3 = i * 3;
      const x = this.positions[i3];
      const y = this.positions[i3 + 1];
      const z = this.positions[i3 + 2];
      const angle = Math.atan2(z, x);
      const radial = Math.hypot(x, z);
      keys[i] = y * 1.35 + angle * 0.28 + radial * 0.14;
      order[i] = i;
    }

    order.sort((a, b) => keys[a] - keys[b]);

    const sortedPos = new Float32Array(this.capacity * 3);
    const sortedNorm = new Float32Array(this.capacity * 3);
    const sortedSig = new Float32Array(this.capacity);
    const sortedSize = new Float32Array(this.capacity);

    for (let i = 0; i < this.capacity; i++) {
      const src = order[i];
      const d3 = i * 3;
      const s3 = src * 3;
      sortedPos[d3] = this.positions[s3];
      sortedPos[d3 + 1] = this.positions[s3 + 1];
      sortedPos[d3 + 2] = this.positions[s3 + 2];
      sortedNorm[d3] = this.normals[s3];
      sortedNorm[d3 + 1] = this.normals[s3 + 1];
      sortedNorm[d3 + 2] = this.normals[s3 + 2];
      sortedSig[i] = this.signalMask[src];
      sortedSize[i] = this.sizeWeights[src];
    }

    return {
      id,
      positions: sortedPos,
      normals: sortedNorm,
      signalMask: sortedSig,
      sizeWeights: sortedSize,
      coreScale,
      ringTilt,
    };
  }
}

// -----------------------------------------------------------------------------
// 01. NEXHR — Concentric Architectural Compliance Sphere & Layered Gyroscope
// -----------------------------------------------------------------------------
function buildNexhrShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(1001);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // 1) Hollow banded architectural sphere (Brice Lab carved monolith sphere silhouette)
  const sphereCount = 7400;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < sphereCount; i++) {
    const u = (i + 0.5) / sphereCount;
    const yUnit = 1 - 2 * u;
    const ringRadius = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
    const theta = goldenAngle * i + (rng() - 0.5) * 0.04;

    // Tectonic horizontal compliance bands with carved architectural grooves
    const bandWave = Math.sin(yUnit * Math.PI * 7.0);
    const grooveMask = Math.abs(bandWave);
    // Keep thin recessed gap lines between architectural tiers
    if (grooveMask < 0.14 && rng() < 0.72) {
      // Redirect into sharp rim lip of the carved band
      const lipR = 1.38;
      const x = Math.cos(theta) * ringRadius * lipR;
      const y = yUnit * lipR;
      const z = Math.sin(theta) * ringRadius * lipR;
      b.push(x, y, z, x, y, z, 0, 0.42);
      continue;
    }

    const meridianFlute = 0.03 * Math.cos(theta * 12.0) * ringRadius;
    const radius = 1.44 + (bandWave > 0 ? 0.032 : -0.022) + meridianFlute + (rng() - 0.5) * 0.014;
    const x = Math.cos(theta) * ringRadius * radius;
    const y = yUnit * radius;
    const z = Math.sin(theta) * ringRadius * radius;

    const isEquatorialTick = Math.abs(yUnit) < 0.065 && Math.abs(Math.sin(theta * 8)) > 0.88;
    const sig = isEquatorialTick && rng() < 0.65 ? 1 : 0;
    b.push(x, y, z, x, y + bandWave * 0.12, z, sig, sig ? 0.95 : 0.48 + rng() * 0.34);
  }

  // 2) Three tilted orthogonal modular compliance gyroscope rings
  b.addTiltedRing(1.73, 0.055, 0.032, new THREE.Euler(0.42, 0.18, 0.25), 1550, rng, 16, true);
  b.addTiltedRing(1.63, 0.048, 0.028, new THREE.Euler(1.24, -0.55, 0.92), 1350, rng, 12, true);
  b.addTiltedRing(1.54, 0.045, 0.026, new THREE.Euler(-0.88, 0.96, -0.42), 1200, rng, 12, true);

  // 3) Dense central faceted monolith core + 6 cardinal compliance struts
  const coreCount = 1900;
  for (let i = 0; i < coreCount; i++) {
    const u = (i + 0.5) / coreCount;
    const yUnit = 1 - 2 * u;
    const rUnit = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
    const theta = goldenAngle * i;
    const r = 0.52 + (rng() - 0.5) * 0.045;
    const x = Math.cos(theta) * rUnit * r;
    const y = yUnit * r;
    const z = Math.sin(theta) * rUnit * r;
    const sig = rng() < 0.04 ? 1 : 0;
    b.push(x, y, z, x, y, z, sig, sig ? 0.9 : 0.62);
  }

  const struts: readonly [number, number, number][] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];
  for (const [dx, dy, dz] of struts) {
    b.addSegment(dx * 0.54, dy * 0.54, dz * 0.54, dx * 1.42, dy * 1.42, dz * 1.42, 100, rng, 0.018, 0.08, 0.64);
  }

  return b.finalize('nexhr', 0.46, [0.42, 0.18, 0.25], rng);
}

// -----------------------------------------------------------------------------
// 02. CHAMNONG — Khmer Kbach Lotus Mandala & Braided Torus-Knot Filigree
// -----------------------------------------------------------------------------
function buildChamnongShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(2002);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // 1) 8-fold symmetrical 3-tier Khmer Kbach lotus blossom
  const tiers: readonly {
    petals: number;
    count: number;
    baseRadius: number;
    petalLength: number;
    baseY: number;
    pitch: number;
    widthScale: number;
    phaseOffset: number;
    tipSignals: boolean;
  }[] = [
    {
      petals: 8,
      count: 2500,
      baseRadius: 0.36,
      petalLength: 1.24,
      baseY: -0.58,
      pitch: 0.28,
      widthScale: 0.42,
      phaseOffset: 0,
      tipSignals: true,
    },
    {
      petals: 8,
      count: 2300,
      baseRadius: 0.28,
      petalLength: 1.04,
      baseY: -0.32,
      pitch: 0.72,
      widthScale: 0.36,
      phaseOffset: Math.PI / 8,
      tipSignals: true,
    },
    {
      petals: 8,
      count: 1600,
      baseRadius: 0.18,
      petalLength: 0.82,
      baseY: 0.02,
      pitch: 1.18,
      widthScale: 0.28,
      phaseOffset: 0,
      tipSignals: false,
    },
  ];

  for (const tier of tiers) {
    const perPetal = Math.floor(tier.count / tier.petals);
    for (let p = 0; p < tier.petals; p++) {
      const baseAngle = (p / tier.petals) * TAU + tier.phaseOffset;
      const cosA = Math.cos(baseAngle);
      const sinA = Math.sin(baseAngle);
      const perpX = -sinA;
      const perpZ = cosA;

      for (let i = 0; i < perPetal; i++) {
        // u along petal length [0..1], v across petal width [-1..1]
        const u = Math.pow(rng(), 0.72);
        const onEdge = rng() < 0.38;
        const v = onEdge ? (rng() > 0.5 ? 1 : -1) * (0.88 + rng() * 0.12) : (rng() * 2 - 1);

        // Pointed Kbach lotus profile: swells at u=0.45, tapers sharply to ceremonial acuminate tip
        const halfWidth = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.42, 0.75) * tier.widthScale;
        const lateral = v * halfWidth;

        // Graceful upward curl & midrib cupping
        const radialReach = tier.baseRadius + u * tier.petalLength * Math.cos(tier.pitch * (1 - u * 0.28));
        const curlLift = Math.sin(u * Math.PI * 0.85) * 0.36 + u * tier.petalLength * Math.sin(tier.pitch) * 0.72;
        const cupDepth = (1 - v * v) * 0.08 * Math.sin(u * Math.PI);

        const x = cosA * radialReach + perpX * lateral;
        const y = tier.baseY + curlLift + cupDepth + (rng() - 0.5) * 0.012;
        const z = sinA * radialReach + perpZ * lateral;

        const nx = cosA * 0.45 + perpX * v * 0.35;
        const ny = 0.82;
        const nz = sinA * 0.45 + perpZ * v * 0.35;

        const isTip = tier.tipSignals && u > 0.87 && Math.abs(v) < 0.48;
        const sig = isTip && rng() < 0.78 ? 1 : 0;
        b.push(x, y, z, nx, ny, nz, sig, sig ? 0.96 : onEdge ? 0.72 : 0.48);
      }
    }
  }

  // 2) Braided (3, 8) torus-knot ceremonial filigree ring orbiting waist
  const knotCount = 5200;
  const pFreq = 3;
  const qFreq = 8;
  for (let i = 0; i < knotCount; i++) {
    const t = (i / knotCount) * TAU;
    const strand = (i % 2 === 0 ? 1 : -1) * 0.045;
    const cosQt = Math.cos(qFreq * t);
    const sinQt = Math.sin(qFreq * t);
    const r = 1.18 + 0.34 * cosQt;

    const cx = r * Math.cos(pFreq * t);
    const cy = 0.36 * sinQt - 0.06;
    const cz = r * Math.sin(pFreq * t);

    // Local micro-tube around knot curve
    const tubeAngle = rng() * TAU;
    const tubeR = 0.038 + rng() * 0.025;
    const tx = cx + Math.cos(tubeAngle) * tubeR + strand * Math.cos(pFreq * t);
    const ty = cy + Math.sin(tubeAngle) * tubeR;
    const tz = cz + Math.sin(tubeAngle) * tubeR + strand * Math.sin(pFreq * t);

    const sig = Math.abs(cosQt) > 0.95 && rng() < 0.28 ? 1 : 0;
    b.push(tx, ty, tz, tx, ty + 0.25, tz, sig, sig ? 0.92 : 0.52);
  }

  // 3) Vertical ceremonial tiered finial spire
  const spireCount = b.remaining;
  for (let i = 0; i < spireCount; i++) {
    const u = i / spireCount;
    const y = -1.16 + u * 2.86;
    const tierStep = 0.5 + 0.5 * Math.cos(u * Math.PI * 18.0);
    const envelope = Math.pow(Math.max(0.02, 1 - u), 1.35) * 0.28 + 0.022;
    const r = envelope * (0.72 + 0.34 * tierStep);
    const theta = rng() * TAU;

    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const isCrown = u > 0.82 && tierStep > 0.78;
    const sig = isCrown && rng() < 0.55 ? 1 : 0;
    b.push(x, y, z, Math.cos(theta), 0.35, Math.sin(theta), sig, sig ? 0.95 : 0.56);
  }

  return b.finalize('chamnong', 0.38, [0.12, 0.4, 0.08], rng);
}

// -----------------------------------------------------------------------------
// 03. HYPER-POS — High-Frequency Voxel Ledger Matrix
// -----------------------------------------------------------------------------
function buildHyperPosShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(3003);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // Subtle isometric architectural tilt so the 3D voxel lattice reads unmistakably in perspective
  const isoQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.38, Math.PI * 0.25, 0.14));
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  const pushIso = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    sig: number,
    size: number
  ) => {
    v.set(x, y, z).applyQuaternion(isoQuat);
    n.set(nx, ny, nz).normalize().applyQuaternion(isoQuat);
    b.push(v.x, v.y, v.z, n.x, n.y, n.z, sig, size);
  };

  // 1) Hollowed 5x5x5 architectural lattice frame (grid lines on outer faces + outer shell voxels)
  const half = 1.05;
  const gridSteps = [-1, -0.5, 0, 0.5, 1];
  const linePts = 64;

  for (const a of gridSteps) {
    for (const c of gridSteps) {
      const onOuterPerimeter = Math.abs(a) === 1 || Math.abs(c) === 1;
      if (!onOuterPerimeter) continue;

      const pa = a * half;
      const pc = c * half;
      for (let i = 0; i < linePts; i++) {
        const t = (i / linePts) * 2 - 1;
        const p = t * half;
        // X-axis rail
        pushIso(p, pa, pc, 0, a, c, Math.abs(t) > 0.92 && rng() < 0.42 ? 1 : 0, 0.52);
        // Y-axis rail
        pushIso(pa, p, pc, a, 0, c, 0, 0.52);
        // Z-axis rail
        pushIso(pa, pc, p, a, c, 0, 0, 0.52);
      }
    }
  }

  // Clustered exterior ledger voxel cubes sitting on lattice intersections
  const voxelShellCount = 3200;
  for (let i = 0; i < voxelShellCount; i++) {
    const face = Math.floor(rng() * 6);
    const gx = Math.floor(rng() * 5) - 2;
    const gy = Math.floor(rng() * 5) - 2;
    // Skip central window cell on each face to keep atrium visibly hollowed
    if (gx === 0 && gy === 0 && rng() < 0.85) continue;

    const cellSpan = half * 0.46;
    const bx = gx * cellSpan + (rng() - 0.5) * 0.17;
    const by = gy * cellSpan + (rng() - 0.5) * 0.17;
    const bz = half + (rng() - 0.5) * 0.14;

    let x = 0;
    let y = 0;
    let z = 0;
    let nx = 0;
    let ny = 0;
    let nz = 0;
    if (face === 0) {
      x = bx; y = by; z = bz; nz = 1;
    } else if (face === 1) {
      x = bx; y = by; z = -bz; nz = -1;
    } else if (face === 2) {
      x = bz; y = by; z = bx; nx = 1;
    } else if (face === 3) {
      x = -bz; y = by; z = bx; nx = -1;
    } else if (face === 4) {
      x = bx; y = bz; z = by; ny = 1;
    } else {
      x = bx; y = -bz; z = by; ny = -1;
    }

    const isCorner = Math.abs(gx) === 2 && Math.abs(gy) === 2;
    const sig = isCorner && rng() < 0.34 ? 1 : 0;
    pushIso(x, y, z, nx, ny, nz, sig, sig ? 0.94 : 0.56);
  }

  // 2) Undulating multi-strata dual-currency ledger waves slicing through the hollowed matrix
  const wavePlanes = 5;
  const waveTotal = b.remaining;
  const perPlane = Math.floor(waveTotal / wavePlanes);
  const gridSide = Math.ceil(Math.sqrt(perPlane));

  for (let layer = 0; layer < wavePlanes; layer++) {
    const baseY = ((layer / (wavePlanes - 1)) * 2 - 1) * 0.82;
    const phase = layer * 0.85;
    for (let ix = 0; ix < gridSide; ix++) {
      for (let iz = 0; iz < gridSide; iz++) {
        if (b.remaining <= 0) break;
        const ux = (ix / (gridSide - 1)) * 2 - 1;
        const uz = (iz / (gridSide - 1)) * 2 - 1;
        const x = ux * (half * 0.92);
        const z = uz * (half * 0.92);
        const wave = Math.sin(x * 2.6 + phase) * Math.cos(z * 2.6 - phase * 0.6) * 0.18;
        const y = baseY + wave;

        const isCrest = wave > 0.13 && rng() < 0.62;
        pushIso(x, y, z, -Math.cos(x * 2.6 + phase) * 0.35, 1, Math.sin(z * 2.6) * 0.35, isCrest ? 1 : 0, isCrest ? 0.96 : 0.46);
      }
    }
  }

  return b.finalize('hyper-pos', 0.44, [0.38, Math.PI * 0.25, 0.14], rng);
}

// -----------------------------------------------------------------------------
// 04. SEPAKAM-JL — Geodesic FinOps Vault Polyhedron
// -----------------------------------------------------------------------------
function buildSepakamShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(4004);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // 1) Exact geodesic subdivided icosahedral vault shell (R = 1.54)
  const icoGeo = new THREE.IcosahedronGeometry(1.54, 1);
  const posAttr = icoGeo.getAttribute('position');
  const a = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const triNormal = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();

  const triCount = posAttr.count / 3;
  const edgePtsPerEdge = 17;
  const facePtsPerTri = 28;
  const seenEdges = new Set<string>();
  const seenVertices = new Set<string>();

  const keyFor = (vec: THREE.Vector3) =>
    `${Math.round(vec.x * 100)},${Math.round(vec.y * 100)},${Math.round(vec.z * 100)}`;

  for (let t = 0; t < triCount; t++) {
    a.fromBufferAttribute(posAttr, t * 3);
    c.fromBufferAttribute(posAttr, t * 3 + 1);
    d.fromBufferAttribute(posAttr, t * 3 + 2);

    ab.subVectors(c, a);
    ac.subVectors(d, a);
    triNormal.crossVectors(ab, ac).normalize();

    const triVerts = [a, c, d];
    for (let e = 0; e < 3; e++) {
      const v0 = triVerts[e];
      const v1 = triVerts[(e + 1) % 3];
      const k0 = keyFor(v0);
      const k1 = keyFor(v1);
      const edgeKey = k0 < k1 ? `${k0}|${k1}` : `${k1}|${k0}`;

      if (!seenEdges.has(edgeKey)) {
        seenEdges.add(edgeKey);
        b.addSegment(v0.x, v0.y, v0.z, v1.x, v1.y, v1.z, edgePtsPerEdge, rng, 0.014, 0.02, 0.64);
      }

      if (!seenVertices.has(k0)) {
        seenVertices.add(k0);
        // Vault lock beacon cluster at geodesic vertices
        for (let k = 0; k < 6; k++) {
          b.push(
            v0.x + (rng() - 0.5) * 0.045,
            v0.y + (rng() - 0.5) * 0.045,
            v0.z + (rng() - 0.5) * 0.045,
            v0.x,
            v0.y,
            v0.z,
            1,
            0.96
          );
        }
      }
    }

    // Recessed armor facet surface dots (slightly inset from geodesic struts)
    for (let f = 0; f < facePtsPerTri; f++) {
      let r1 = rng();
      let r2 = rng();
      if (r1 + r2 > 1) {
        r1 = 1 - r1;
        r2 = 1 - r2;
      }
      const r0 = 1 - r1 - r2;
      const px = (a.x * r0 + c.x * r1 + d.x * r2) * 0.965;
      const py = (a.y * r0 + c.y * r1 + d.y * r2) * 0.965;
      const pz = (a.z * r0 + c.z * r1 + d.z * r2) * 0.965;
      b.push(px, py, pz, triNormal.x, triNormal.y, triNormal.z, 0, 0.42);
    }
  }
  icoGeo.dispose();

  // 2) 7 stacked horizontal precision FinOps ledger discs inside the vault
  const discCount = 7;
  const ptsPerDisc = 700;
  for (let layer = 0; layer < discCount; layer++) {
    const frac = layer / (discCount - 1);
    const y = (frac * 2 - 1) * 0.94;
    const maxR = Math.sqrt(Math.max(0.28, 1 - Math.pow((frac * 2 - 1) * 0.85, 2))) * 1.12;
    const innerR = 0.34;

    for (let i = 0; i < ptsPerDisc; i++) {
      const onRim = rng() < 0.42;
      const r = onRim
        ? maxR - rng() * 0.05
        : innerR + Math.sqrt(rng()) * (maxR - innerR);
      const angle = rng() * TAU;
      const notch = Math.abs(Math.sin(angle * 6)) > 0.95;

      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const sig = onRim && notch && rng() < 0.25 ? 1 : 0;
      b.push(
        x,
        y + (rng() - 0.5) * 0.018,
        z,
        onRim ? Math.cos(angle) : 0,
        onRim ? 0.35 : 1,
        onRim ? Math.sin(angle) : 0,
        sig,
        sig ? 0.92 : onRim ? 0.65 : 0.44
      );
    }
  }

  // 3) Central vertical encrypted hexagonal core pillar
  const pillarPts = b.remaining;
  for (let i = 0; i < pillarPts; i++) {
    const u = i / pillarPts;
    const y = (u * 2 - 1) * 1.24;
    const side = Math.floor(rng() * 6);
    const a0 = (side / 6) * TAU;
    const a1 = ((side + 1) / 6) * TAU;
    const t = rng();
    const r = 0.28 + 0.03 * Math.sin(y * 12.0);
    const x = (Math.cos(a0) * (1 - t) + Math.cos(a1) * t) * r;
    const z = (Math.sin(a0) * (1 - t) + Math.sin(a1) * t) * r;
    const sig = Math.abs(Math.sin(y * 6.0)) > 0.96 && rng() < 0.2 ? 1 : 0;
    b.push(x, y, z, x, 0.15, z, sig, sig ? 0.9 : 0.58);
  }

  return b.finalize('sepakam-jl', 0.48, [0.22, -0.35, 0.16], rng);
}

// -----------------------------------------------------------------------------
// 05. BAYON-SOLUTION — Stepped Temple Pavilion & 6-Tower Colonnade
// -----------------------------------------------------------------------------
function buildBayonShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(5005);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  const addArchitecturalBox = (
    cx: number,
    cy: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    count: number,
    signalTopCorners = false
  ) => {
    const hx = sx * 0.5;
    const hy = sy * 0.5;
    const hz = sz * 0.5;

    for (let i = 0; i < count; i++) {
      const edgeBias = rng() < 0.45;
      let x = cx;
      let y = cy;
      let z = cz;
      let nx = 0;
      let ny = 1;
      let nz = 0;

      if (edgeBias) {
        const edgeIdx = Math.floor(rng() * 12);
        const t = rng() * 2 - 1;
        const s1 = edgeIdx % 2 === 0 ? 1 : -1;
        const s2 = Math.floor(edgeIdx / 2) % 2 === 0 ? 1 : -1;
        if (edgeIdx < 4) {
          x += t * hx; y += s1 * hy; z += s2 * hz; ny = s1; nz = s2;
        } else if (edgeIdx < 8) {
          x += s1 * hx; y += t * hy; z += s2 * hz; nx = s1; nz = s2;
        } else {
          x += s1 * hx; y += s2 * hy; z += t * hz; nx = s1; ny = s2;
        }
      } else {
        const face = Math.floor(rng() * 6);
        const u = rng() * 2 - 1;
        const w = rng() * 2 - 1;
        if (face === 0) { x += u * hx; y += hy; z += w * hz; ny = 1; }
        else if (face === 1) { x += u * hx; y -= hy; z += w * hz; ny = -1; }
        else if (face === 2) { x += hx; y += u * hy; z += w * hz; nx = 1; ny = 0; }
        else if (face === 3) { x -= hx; y += u * hy; z += w * hz; nx = -1; ny = 0; }
        else if (face === 4) { x += u * hx; y += w * hy; z += hz; nz = 1; ny = 0; }
        else { x += u * hx; y += w * hy; z -= hz; nz = -1; ny = 0; }
      }

      const nearTopCorner =
        signalTopCorners &&
        Math.abs(y - (cy + hy)) < 0.045 &&
        Math.abs(Math.abs(x - cx) - hx) < 0.08 &&
        Math.abs(Math.abs(z - cz) - hz) < 0.08;
      const sig = nearTopCorner && rng() < 0.55 ? 1 : 0;
      b.push(x, y, z, nx, ny, nz, sig, sig ? 0.94 : edgeBias ? 0.64 : 0.45);
    }
  };

  // 1) 3-tier stepped brutalist architectural monolith plinth
  addArchitecturalBox(0, -1.20, 0, 2.42, 0.22, 2.42, 1750, true);
  addArchitecturalBox(0, -0.96, 0, 2.02, 0.22, 2.02, 1500, true);
  addArchitecturalBox(0, -0.73, 0, 1.66, 0.20, 1.66, 1250, true);

  // 2) 6 fluted vertical monolith towers symbolizing the 6 B2B design systems
  const towerCount = 6;
  const ptsPerTower = 1120;
  const colonnadeRadius = 0.88;
  const plinthTopY = -0.63;

  for (let t = 0; t < towerCount; t++) {
    const angle = (t / towerCount) * TAU + Math.PI / 6;
    const tx = Math.cos(angle) * colonnadeRadius;
    const tz = Math.sin(angle) * colonnadeRadius;
    const towerHeight = t % 2 === 0 ? 1.68 : 1.44;
    const baseR = 0.20;

    for (let i = 0; i < ptsPerTower; i++) {
      const u = i / ptsPerTower;
      const y = plinthTopY + u * towerHeight;

      // Stepped Khmer prasat cornice taper in upper 30% + architectural fluting along shaft
      const theta = rng() * TAU;
      const fluting = 1 + 0.08 * Math.cos(theta * 8.0);
      const crownTaper = u > 0.68 ? 1 - Math.floor(((u - 0.68) / 0.32) * 3.5) * 0.22 : 1;
      const capFlare = u > 0.64 && u < 0.70 ? 1.18 : 1;
      const r = baseR * fluting * Math.max(0.22, crownTaper) * capFlare;

      const x = tx + Math.cos(theta) * r;
      const z = tz + Math.sin(theta) * r;

      const isCrownApex = u > 0.91;
      const sig = isCrownApex && rng() < 0.58 ? 1 : 0;
      b.push(x, y, z, Math.cos(theta), u > 0.68 ? 0.55 : 0.12, Math.sin(theta), sig, sig ? 0.96 : 0.56);
    }
  }

  // 3) Upper hexagonal colonnade architrave ring linking the 6 towers
  for (let t = 0; t < towerCount; t++) {
    const a0 = (t / towerCount) * TAU + Math.PI / 6;
    const a1 = ((t + 1) / towerCount) * TAU + Math.PI / 6;
    const x0 = Math.cos(a0) * colonnadeRadius;
    const z0 = Math.sin(a0) * colonnadeRadius;
    const x1 = Math.cos(a1) * colonnadeRadius;
    const z1 = Math.sin(a1) * colonnadeRadius;
    b.addSegment(x0, 0.52, z0, x1, 0.52, z1, 145, rng, 0.032, 0.04, 0.62);
    b.addSegment(x0, 0.64, z0, x1, 0.64, z1, 115, rng, 0.025, 0.02, 0.58);
  }

  // 4) Elevated central sanctuary prasat spire
  const spirePts = b.remaining;
  for (let i = 0; i < spirePts; i++) {
    const u = i / spirePts;
    const y = plinthTopY + u * 2.28;
    const tierIdx = Math.floor(u * 6);
    const tierFrac = (u * 6) % 1;
    const tierWidth = 0.48 * Math.pow(0.76, tierIdx) * (tierFrac < 0.18 ? 1.12 : 0.96);

    const side = Math.floor(rng() * 4);
    const along = rng() * 2 - 1;
    let x = 0;
    let z = 0;
    let nx = 0;
    let nz = 0;
    if (side === 0) { x = along * tierWidth; z = tierWidth; nz = 1; }
    else if (side === 1) { x = along * tierWidth; z = -tierWidth; nz = -1; }
    else if (side === 2) { x = tierWidth; z = along * tierWidth; nx = 1; }
    else { x = -tierWidth; z = along * tierWidth; nx = -1; }

    const sig = u > 0.93 && rng() < 0.5 ? 1 : 0;
    b.push(x, y, z, nx, 0.35, nz, sig, sig ? 0.98 : 0.56);
  }

  return b.finalize('bayon-solution', 0.36, [0, Math.PI / 6, 0], rng);
}

// -----------------------------------------------------------------------------
// 06. MARKETING-HUB — Orbital Broadcast Constellation
// -----------------------------------------------------------------------------
function buildMarketingHubShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(6006);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // 1) Central faceted broadcast hub octahedron prism + vertical transmitter axis
  const octGeo = new THREE.OctahedronGeometry(0.58, 0);
  const posAttr = octGeo.getAttribute('position');
  const a = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const triN = new THREE.Vector3();

  const triCount = posAttr.count / 3;
  const ptsPerTri = 290;
  for (let t = 0; t < triCount; t++) {
    a.fromBufferAttribute(posAttr, t * 3);
    c.fromBufferAttribute(posAttr, t * 3 + 1);
    d.fromBufferAttribute(posAttr, t * 3 + 2);
    ab.subVectors(c, a);
    ac.subVectors(d, a);
    triN.crossVectors(ab, ac).normalize();

    for (let i = 0; i < ptsPerTri; i++) {
      let r1 = rng();
      let r2 = rng();
      if (r1 + r2 > 1) {
        r1 = 1 - r1;
        r2 = 1 - r2;
      }
      const r0 = 1 - r1 - r2;
      const px = a.x * r0 + c.x * r1 + d.x * r2;
      const py = (a.y * r0 + c.y * r1 + d.y * r2) * 1.24;
      const pz = a.z * r0 + c.z * r1 + d.z * r2;
      const nearApex = Math.abs(py) > 0.66;
      const sig = nearApex && rng() < 0.2 ? 1 : 0;
      b.push(px, py, pz, triN.x, triN.y, triN.z, sig, sig ? 0.96 : 0.56);
    }
  }
  octGeo.dispose();

  // Vertical broadcast transmitter spine
  b.addSegment(0, -1.16, 0, 0, 1.26, 0, 460, rng, 0.02, 0.04, 0.62);

  // 2) 4 tilted intersecting orbital channel rings (Meta, TikTok, YouTube, Telegram)
  const channelRings: readonly {
    radius: number;
    euler: THREE.Euler;
    count: number;
    signalNotches: boolean;
  }[] = [
    { radius: 1.18, euler: new THREE.Euler(0.32, 0.0, 0.44), count: 1650, signalNotches: true },
    { radius: 1.38, euler: new THREE.Euler(-0.62, 0.45, -0.34), count: 1750, signalNotches: false },
    { radius: 1.56, euler: new THREE.Euler(1.08, -0.52, 0.62), count: 1800, signalNotches: true },
    { radius: 1.72, euler: new THREE.Euler(-0.24, 0.88, 1.18), count: 1800, signalNotches: false },
  ];

  for (const ring of channelRings) {
    b.addTiltedRing(ring.radius, 0.052, 0.028, ring.euler, ring.count, rng, 12, ring.signalNotches);
  }

  // 3) 6 orbital satellite relay nodes + curved directional broadcast arcs from central hub
  const satellites: readonly THREE.Vector3[] = [
    new THREE.Vector3(1.32, 0.52, 0.48),
    new THREE.Vector3(-1.26, 0.68, -0.42),
    new THREE.Vector3(0.55, -0.84, 1.18),
    new THREE.Vector3(-0.68, -0.72, -1.16),
    new THREE.Vector3(1.06, -0.22, -1.04),
    new THREE.Vector3(-1.12, 0.14, 1.02),
  ];

  const remaining = b.remaining;
  const perSatellite = Math.floor(remaining / satellites.length);

  for (const sat of satellites) {
    const clusterPts = Math.floor(perSatellite * 0.42);
    const streamPts = perSatellite - clusterPts;

    // Satellite geodesic relay cluster
    for (let i = 0; i < clusterPts; i++) {
      const theta = rng() * TAU;
      const phi = Math.acos(2 * rng() - 1);
      const r = 0.11 + rng() * 0.06;
      const ox = Math.sin(phi) * Math.cos(theta) * r;
      const oy = Math.cos(phi) * r;
      const oz = Math.sin(phi) * Math.sin(theta) * r;
      const sig = rng() < 0.14 ? 1 : 0;
      b.push(sat.x + ox, sat.y + oy, sat.z + oz, ox, oy, oz, sig, sig ? 0.98 : 0.58);
    }

    // Parabolic directional signal packet stream from central hub out to satellite
    const midControl = sat
      .clone()
      .multiplyScalar(0.52)
      .add(new THREE.Vector3(0, 0.34, 0));

    for (let i = 0; i < streamPts; i++) {
      const t = i / streamPts;
      const omt = 1 - t;
      const px = 2 * omt * t * midControl.x + t * t * sat.x + (rng() - 0.5) * 0.032;
      const py = 2 * omt * t * midControl.y + t * t * sat.y + (rng() - 0.5) * 0.032;
      const pz = 2 * omt * t * midControl.z + t * t * sat.z + (rng() - 0.5) * 0.032;
      // Pulsed directional signal packets along the arc
      const packetPulse = Math.sin(t * Math.PI * 10.0) > 0.92;
      const sig = packetPulse && rng() < 0.14 ? 1 : 0;
      b.push(px, py, pz, px, py + 0.4, pz, sig, sig ? 0.92 : 0.45);
    }
  }

  return b.finalize('marketing-hub', 0.44, [0.32, 0.45, -0.34], rng);
}

// -----------------------------------------------------------------------------
// 07. MOTION-PIPELINES — Harmonic DSP Waveform Sculpture
// -----------------------------------------------------------------------------
function buildMotionPipelinesShape(): ArtifactShapeGeometryData {
  const rng = createSeededRng(7007);
  const b = new PointCloudBuilder(ARTIFACT_POINT_COUNT);

  // Subtle architectural diagonal poise so the acoustic ribbon has dramatic 3D depth
  const poise = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.18, -0.32, 0.24));
  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  const pushPoised = (
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    sig: number,
    size: number
  ) => {
    v.set(x, y, z).applyQuaternion(poise);
    n.set(nx, ny, nz).normalize().applyQuaternion(poise);
    b.push(v.x, v.y, v.z, n.x, n.y, n.z, sig, size);
  };

  // 1) 3D Double-Helix Sinusoidal Acoustic Ribbon + DSP sample ribs
  const ribbonCount = 6800;
  for (let i = 0; i < ribbonCount; i++) {
    const u = (i / ribbonCount) * 2 - 1; // [-1..1]
    const x = u * 1.72;
    const env = Math.exp(-1.15 * u * u);
    const harmonic = 0.72 * Math.sin(u * Math.PI * 4.5) + 0.28 * Math.cos(u * Math.PI * 9.0);
    const amp = (0.28 + 0.84 * env) * (0.65 + 0.35 * Math.abs(harmonic));

    const twist = u * Math.PI * 3.2;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const phase = twist + strand;

    const isCrossRib = rng() < 0.26;
    if (isCrossRib) {
      // Vertical acoustic DSP sample bar spanning between the twin helix ribbons
      const span = rng() * 2 - 1;
      const py = Math.sin(twist) * amp * span;
      const pz = Math.cos(twist) * amp * span;
      pushPoised(x, py, pz, 0, Math.sin(twist), Math.cos(twist), 0, 0.42);
    } else {
      // Ribbon band width across each helix edge
      const ribbonWidth = (rng() - 0.5) * 0.16;
      const py = Math.sin(phase) * (amp + ribbonWidth);
      const pz = Math.cos(phase) * (amp + ribbonWidth);
      const isPeak = env > 0.52 && Math.abs(harmonic) > 0.72 && rng() < 0.36;
      pushPoised(
        x,
        py,
        pz,
        0.15,
        Math.sin(phase),
        Math.cos(phase),
        isPeak ? 1 : 0,
        isPeak ? 0.96 : 0.56
      );
    }
  }

  // 2) 6 beat-synced harmonic interference standing-wave rings along the waveform axis
  const ringPositions = [-1.20, -0.72, -0.24, 0.24, 0.72, 1.20];
  const ptsPerRing = 800;
  for (let rIdx = 0; rIdx < ringPositions.length; rIdx++) {
    const rx = ringPositions[rIdx];
    const u = rx / 1.72;
    const env = Math.exp(-1.05 * u * u);
    const baseRadius = 0.50 + env * 0.64;
    const lobes = rIdx % 2 === 0 ? 6 : 8;

    for (let i = 0; i < ptsPerRing; i++) {
      const theta = (i / ptsPerRing) * TAU + (rng() - 0.5) * 0.02;
      const standingWave = 0.085 * Math.cos(theta * lobes + rIdx * 0.5);
      const r = baseRadius + standingWave + (rng() - 0.5) * 0.032;
      const px = rx + Math.sin(theta * lobes) * 0.04;
      const py = Math.sin(theta) * r;
      const pz = Math.cos(theta) * r;

      const isBeatMarker = Math.abs(Math.cos(theta * lobes)) > 0.94 && rng() < 0.34;
      pushPoised(px, py, pz, 0.2, Math.sin(theta), Math.cos(theta), isBeatMarker ? 1 : 0, isBeatMarker ? 0.94 : 0.48);
    }
  }

  // 3) Precision central timecode spine & 60fps frame-gate caliper markers
  const spinePts = Math.min(1200, b.remaining);
  for (let i = 0; i < spinePts; i++) {
    const u = (i / spinePts) * 2 - 1;
    const px = u * 1.82;
    const tick = Math.abs(Math.sin(u * Math.PI * 16.0)) > 0.96;
    const tickLen = tick ? (rng() * 2 - 1) * 0.14 : (rng() - 0.5) * 0.02;
    const sig = tick && rng() < 0.3 ? 1 : 0;
    pushPoised(px, tickLen, (rng() - 0.5) * 0.02, 0, 1, 0, sig, sig ? 0.92 : 0.54);
  }

  // Remaining points form delicate outer harmonic aura particles around the center beat
  while (b.remaining > 0) {
    const u = (rng() * 2 - 1) * 1.45;
    const theta = rng() * TAU;
    const r = 1.05 + rng() * 0.42;
    pushPoised(u, Math.sin(theta) * r, Math.cos(theta) * r, 0, Math.sin(theta), Math.cos(theta), 0, 0.36);
  }

  return b.finalize('motion-pipelines', 0.40, [0.18, -0.32, 0.24], rng);
}

function buildAllShapes(): Record<ArtifactShapeId, ArtifactShapeGeometryData> {
  return {
    nexhr: buildNexhrShape(),
    chamnong: buildChamnongShape(),
    'hyper-pos': buildHyperPosShape(),
    'sepakam-jl': buildSepakamShape(),
    'bayon-solution': buildBayonShape(),
    'marketing-hub': buildMarketingHubShape(),
    'motion-pipelines': buildMotionPipelinesShape(),
  };
}

export function createArtifactSculpture(
  initialShapeId: ArtifactShapeId,
  initialAccentHex: string,
  pixelRatio: number
): ArtifactSculptureHandle {
  const shapes = buildAllShapes();
  const initialShape = shapes[initialShapeId];

  // Outer anchor group floats & gently tilts; inner spinGroup rotates continuously so the
  // upper-right SVG callout socket stays stably positioned on the sculpture's right silhouette.
  const group = new THREE.Group();
  group.name = 'ArtifactSculptureRoot';
  group.position.set(0, 0.18, 0);

  const spinGroup = new THREE.Group();
  spinGroup.name = 'ArtifactSpinStage';
  group.add(spinGroup);

  // Scratch buffers for seamless zero-pop mid-morph retargeting
  const fromPosArr = new Float32Array(initialShape.positions);
  const toPosArr = new Float32Array(initialShape.positions);
  const fromNormArr = new Float32Array(initialShape.normals);
  const toNormArr = new Float32Array(initialShape.normals);
  const fromSigArr = new Float32Array(initialShape.signalMask);
  const toSigArr = new Float32Array(initialShape.signalMask);
  const fromSizeArr = new Float32Array(initialShape.sizeWeights);
  const toSizeArr = new Float32Array(initialShape.sizeWeights);

  const randomArr = new Float32Array(ARTIFACT_POINT_COUNT * 3);
  const rng = createSeededRng(9090);
  for (let i = 0; i < ARTIFACT_POINT_COUNT; i++) {
    randomArr[i * 3] = rng();
    randomArr[i * 3 + 1] = rng();
    randomArr[i * 3 + 2] = rng();
  }

  const pointsGeo = new THREE.BufferGeometry();
  const aPositionFrom = new THREE.BufferAttribute(fromPosArr, 3);
  const aPositionTo = new THREE.BufferAttribute(toPosArr, 3);
  const aNormalFrom = new THREE.BufferAttribute(fromNormArr, 3);
  const aNormalTo = new THREE.BufferAttribute(toNormArr, 3);
  const aSignalFrom = new THREE.BufferAttribute(fromSigArr, 1);
  const aSignalTo = new THREE.BufferAttribute(toSigArr, 1);
  const aSizeFrom = new THREE.BufferAttribute(fromSizeArr, 1);
  const aSizeTo = new THREE.BufferAttribute(toSizeArr, 1);

  pointsGeo.setAttribute('position', aPositionTo);
  pointsGeo.setAttribute('aPositionFrom', aPositionFrom);
  pointsGeo.setAttribute('aPositionTo', aPositionTo);
  pointsGeo.setAttribute('aNormalFrom', aNormalFrom);
  pointsGeo.setAttribute('aNormalTo', aNormalTo);
  pointsGeo.setAttribute('aSignalFrom', aSignalFrom);
  pointsGeo.setAttribute('aSignalTo', aSignalTo);
  pointsGeo.setAttribute('aSizeFrom', aSizeFrom);
  pointsGeo.setAttribute('aSizeTo', aSizeTo);
  pointsGeo.setAttribute('aRandom', new THREE.BufferAttribute(randomArr, 3));
  pointsGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 2.4);

  const particleMat = createArtifactParticleMaterial(initialAccentHex, pixelRatio);
  const pointsMesh = new THREE.Points(pointsGeo, particleMat);
  pointsMesh.frustumCulled = false;
  pointsMesh.renderOrder = 1;
  spinGroup.add(pointsMesh);

  // ---------------------------------------------------------------------------
  // Subtle Rotating Inner Physical Armature (Dark-Chrome Core + Hairline Cage)
  // ---------------------------------------------------------------------------
  const armatureGroup = new THREE.Group();
  spinGroup.add(armatureGroup);

  const coreGeo = new THREE.IcosahedronGeometry(1.0, 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#131820'),
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 0.95,
    clearcoatRoughness: 0.14,
    reflectivity: 0.95,
    envMapIntensity: 1.5,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.scale.setScalar(initialShape.coreScale);
  armatureGroup.add(coreMesh);

  const cageBaseGeo = new THREE.OctahedronGeometry(0.84, 1);
  const cageEdgesGeo = new THREE.EdgesGeometry(cageBaseGeo, 1);
  cageBaseGeo.dispose();

  const cageMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#7c93b0'),
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
  });
  const cageLines = new THREE.LineSegments(cageEdgesGeo, cageMat);
  armatureGroup.add(cageLines);

  // Two precision hairline equatorial calibration circles inside the cloud
  const makeCircleLineGeo = (radius: number, segments: number): THREE.BufferGeometry => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * TAU;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };

  const innerRingGeo = makeCircleLineGeo(1.06, 96);
  const outerRingGeo = makeCircleLineGeo(1.26, 112);
  const ringMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#cad7e6'),
    transparent: true,
    opacity: 0.11,
    depthWrite: false,
  });

  const innerRing = new THREE.Line(innerRingGeo, ringMat);
  innerRing.rotation.set(initialShape.ringTilt[0], initialShape.ringTilt[1], initialShape.ringTilt[2]);
  armatureGroup.add(innerRing);

  const outerRing = new THREE.Line(outerRingGeo, ringMat);
  outerRing.rotation.set(
    initialShape.ringTilt[0] + Math.PI * 0.42,
    initialShape.ringTilt[1] - 0.5,
    initialShape.ringTilt[2] + 0.35
  );
  armatureGroup.add(outerRing);

  // Morph & color state
  let currentShapeId: ArtifactShapeId = initialShapeId;
  let morphProgress = 1;
  let morphElapsed = MORPH_DURATION_SECONDS;

  const currentAccent = new THREE.Color(initialAccentHex);
  const targetAccent = new THREE.Color(initialAccentHex);
  const targetCoreTilt = new THREE.Euler(
    initialShape.ringTilt[0],
    initialShape.ringTilt[1],
    initialShape.ringTilt[2]
  );
  let targetCoreScale = initialShape.coreScale;
  let currentCoreScale = initialShape.coreScale;

  let spinYaw = 0;
  let smoothedPitch = 0;

  const anchorLocalPoint = new THREE.Vector3(1.15, 0.72, 0.35);
  const invSpinMatrix = new THREE.Matrix4();
  const localPointer = new THREE.Vector3();

  const easeCubicInOut = (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - 0.5 * Math.pow(-2 * t + 2, 3);

  const setTargetShape = (nextId: ArtifactShapeId, immediate = false): void => {
    const nextShape = shapes[nextId];
    if (!nextShape) return;

    if (immediate) {
      fromPosArr.set(nextShape.positions);
      toPosArr.set(nextShape.positions);
      fromNormArr.set(nextShape.normals);
      toNormArr.set(nextShape.normals);
      fromSigArr.set(nextShape.signalMask);
      toSigArr.set(nextShape.signalMask);
      fromSizeArr.set(nextShape.sizeWeights);
      toSizeArr.set(nextShape.sizeWeights);

      aPositionFrom.needsUpdate = true;
      aPositionTo.needsUpdate = true;
      aNormalFrom.needsUpdate = true;
      aNormalTo.needsUpdate = true;
      aSignalFrom.needsUpdate = true;
      aSignalTo.needsUpdate = true;
      aSizeFrom.needsUpdate = true;
      aSizeTo.needsUpdate = true;

      currentShapeId = nextId;
      morphProgress = 1;
      morphElapsed = MORPH_DURATION_SECONDS;
      particleMat.uniforms.uMorph.value = 1;
      targetCoreScale = nextShape.coreScale;
      currentCoreScale = nextShape.coreScale;
      coreMesh.scale.setScalar(currentCoreScale);
      targetCoreTilt.set(nextShape.ringTilt[0], nextShape.ringTilt[1], nextShape.ringTilt[2]);
      return;
    }

    if (nextId === currentShapeId && morphProgress >= 0.999) {
      return;
    }

    // Snapshot exact mid-morph state into 'From' attributes to prevent visual pops on rapid clicks
    if (morphProgress < 0.999) {
      const k = easeCubicInOut(morphProgress);
      const omt = 1 - k;
      for (let i = 0; i < ARTIFACT_POINT_COUNT; i++) {
        const i3 = i * 3;
        fromPosArr[i3] = fromPosArr[i3] * omt + toPosArr[i3] * k;
        fromPosArr[i3 + 1] = fromPosArr[i3 + 1] * omt + toPosArr[i3 + 1] * k;
        fromPosArr[i3 + 2] = fromPosArr[i3 + 2] * omt + toPosArr[i3 + 2] * k;

        fromNormArr[i3] = fromNormArr[i3] * omt + toNormArr[i3] * k;
        fromNormArr[i3 + 1] = fromNormArr[i3 + 1] * omt + toNormArr[i3 + 1] * k;
        fromNormArr[i3 + 2] = fromNormArr[i3 + 2] * omt + toNormArr[i3 + 2] * k;

        fromSigArr[i] = fromSigArr[i] * omt + toSigArr[i] * k;
        fromSizeArr[i] = fromSizeArr[i] * omt + toSizeArr[i] * k;
      }
    } else {
      fromPosArr.set(toPosArr);
      fromNormArr.set(toNormArr);
      fromSigArr.set(toSigArr);
      fromSizeArr.set(toSizeArr);
    }

    toPosArr.set(nextShape.positions);
    toNormArr.set(nextShape.normals);
    toSigArr.set(nextShape.signalMask);
    toSizeArr.set(nextShape.sizeWeights);

    aPositionFrom.needsUpdate = true;
    aPositionTo.needsUpdate = true;
    aNormalFrom.needsUpdate = true;
    aNormalTo.needsUpdate = true;
    aSignalFrom.needsUpdate = true;
    aSignalTo.needsUpdate = true;
    aSizeFrom.needsUpdate = true;
    aSizeTo.needsUpdate = true;

    currentShapeId = nextId;
    morphProgress = 0;
    morphElapsed = 0;
    particleMat.uniforms.uMorph.value = 0;
    targetCoreScale = nextShape.coreScale;
    targetCoreTilt.set(nextShape.ringTilt[0], nextShape.ringTilt[1], nextShape.ringTilt[2]);
  };

  const setAccentColor = (hex: string, immediate = false): void => {
    targetAccent.set(hex);
    if (immediate) {
      currentAccent.copy(targetAccent);
      (particleMat.uniforms.uAccentColor.value as THREE.Color).copy(currentAccent);
    }
  };

  return {
    group,
    anchorLocalPoint,
    setTargetShape,
    setAccentColor,
    getAccentColor: () => currentAccent,
    update(params: ArtifactSculptureUpdateParams): { morphProgress: number } {
      const {
        elapsed,
        delta,
        pointer3D,
        pointerStrength,
        dragYawImpulse,
        dragPitchOffset,
        scrollProgress,
        pixelRatio,
        fogDensity,
      } = params;

      const dampFactor = 1 - Math.exp(-5.2 * delta);

      // Advance GPU morph timeline smoothly over ~1.12s
      if (morphProgress < 1) {
        morphElapsed = Math.min(MORPH_DURATION_SECONDS, morphElapsed + delta);
        morphProgress = Math.min(1, morphElapsed / MORPH_DURATION_SECONDS);
      }

      // Smooth accent tint interpolation
      currentAccent.lerp(targetAccent, 1 - Math.exp(-3.8 * delta));

      // Gentle meditative hover float + subtle architectural pitch coupling
      const floatY = 0.18 + Math.sin(elapsed * 0.72) * 0.065 - scrollProgress * 0.25;
      group.position.y = floatY;
      smoothedPitch += (dragPitchOffset - smoothedPitch) * dampFactor;
      group.rotation.x = smoothedPitch * 0.45;
      group.rotation.z = Math.sin(elapsed * 0.36) * 0.025;

      // Continuous sculptural rotation + user horizontal drag-to-rotate momentum
      const baseSpinRate = 0.14 + Math.sin(morphProgress * Math.PI) * 0.42;
      spinYaw += (baseSpinRate + dragYawImpulse) * delta;
      spinGroup.rotation.y = spinYaw;
      spinGroup.rotation.x = smoothedPitch * 0.55;

      // Counter-rotate inner dark-chrome physical armature inside the cloud
      const morphPulse = Math.sin(morphProgress * Math.PI);
      currentCoreScale += (targetCoreScale - currentCoreScale) * dampFactor;
      coreMesh.scale.setScalar(currentCoreScale * (1 - morphPulse * 0.14));
      coreMesh.rotation.y = -spinYaw * 1.45;
      coreMesh.rotation.x = elapsed * 0.22;

      cageLines.rotation.y = -spinYaw * 0.75;
      cageLines.rotation.z = elapsed * 0.11;

      innerRing.rotation.x += (targetCoreTilt.x - innerRing.rotation.x) * dampFactor;
      innerRing.rotation.y += 0.18 * delta;
      innerRing.rotation.z += (targetCoreTilt.z - innerRing.rotation.z) * dampFactor;

      outerRing.rotation.x += (targetCoreTilt.x + Math.PI * 0.42 - outerRing.rotation.x) * dampFactor;
      outerRing.rotation.y -= 0.14 * delta;

      // Subtle breathing orbit on the upper-right anchor socket so the SVG leader line feels alive
      anchorLocalPoint.set(
        1.15 + Math.cos(elapsed * 0.8) * 0.045,
        0.72 + Math.sin(elapsed * 0.95) * 0.035,
        0.35 + Math.sin(elapsed * 0.65) * 0.04
      );

      // Transform world pointer coordinate into spinGroup local space for exact GLSL magnetic ripple
      spinGroup.updateMatrixWorld(true);
      invSpinMatrix.copy(spinGroup.matrixWorld).invert();
      localPointer.copy(pointer3D).applyMatrix4(invSpinMatrix);

      const scrollFade = THREE.MathUtils.clamp(1 - Math.max(0, scrollProgress - 0.08) * 0.65, 0.45, 1);

      particleMat.uniforms.uTime.value = elapsed;
      particleMat.uniforms.uMorph.value = morphProgress;
      particleMat.uniforms.uPixelRatio.value = pixelRatio;
      particleMat.uniforms.uFogDensity.value = fogDensity;
      (particleMat.uniforms.uAccentColor.value as THREE.Color).copy(currentAccent);
      (particleMat.uniforms.uPointer3D.value as THREE.Vector3).copy(localPointer);
      particleMat.uniforms.uPointerStrength.value = pointerStrength * scrollFade;
      particleMat.uniforms.uOpacity.value = scrollFade;

      cageMat.opacity = 0.15 * scrollFade;
      ringMat.opacity = 0.11 * scrollFade;

      return { morphProgress };
    },
    dispose(): void {
      pointsGeo.dispose();
      particleMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageEdgesGeo.dispose();
      cageMat.dispose();
      innerRingGeo.dispose();
      outerRingGeo.dispose();
      ringMat.dispose();
    },
  };
}
