import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { createVolumetricLightMaterial, createWaterRippleMaterial } from './shaders';
import type { GalleryRoomHandle } from './types';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ConcreteTextureSet {
  albedoMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

/**
 * Generates procedural architectural cast-concrete / basalt textures on offscreen canvases
 * (board formwork seams, tie-rod recesses, fine mineral grain) with zero external URLs.
 */
function createConcreteTextures(maxAnisotropy: number): ConcreteTextureSet {
  const size = 512;
  const rng = createSeededRng(20260419);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const albedoCtx = albedoCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext('2d');

  if (albedoCtx && roughCtx && bumpCtx) {
    // Base obsidian-basalt cast tone
    albedoCtx.fillStyle = '#191d24';
    albedoCtx.fillRect(0, 0, size, size);

    roughCtx.fillStyle = '#cfcfcf';
    roughCtx.fillRect(0, 0, size, size);

    bumpCtx.fillStyle = '#808080';
    bumpCtx.fillRect(0, 0, size, size);

    // Subtle tonal patches mimicking cured architectural concrete pours
    for (let i = 0; i < 90; i++) {
      const x = rng() * size;
      const y = rng() * size;
      const radius = 24 + rng() * 88;
      const shade = rng() > 0.5 ? 255 : 0;
      const alpha = 0.015 + rng() * 0.028;

      const grad = albedoCtx.createRadialGradient(x, y, 2, x, y, radius);
      grad.addColorStop(0, `rgba(${shade}, ${shade}, ${Math.min(255, shade + 12)}, ${alpha})`);
      grad.addColorStop(1, 'rgba(25, 29, 36, 0)');
      albedoCtx.fillStyle = grad;
      albedoCtx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

      const rVal = Math.floor(175 + rng() * 60);
      roughCtx.fillStyle = `rgba(${rVal}, ${rVal}, ${rVal}, 0.09)`;
      roughCtx.beginPath();
      roughCtx.arc(x, y, radius * 0.75, 0, Math.PI * 2);
      roughCtx.fill();
    }

    // Fine mineral aggregate speckle & micro-pitting
    const albedoImg = albedoCtx.getImageData(0, 0, size, size);
    const roughImg = roughCtx.getImageData(0, 0, size, size);
    const bumpImg = bumpCtx.getImageData(0, 0, size, size);
    const aData = albedoImg.data;
    const rData = roughImg.data;
    const bData = bumpImg.data;

    for (let i = 0; i < size * size; i++) {
      const idx = i * 4;
      const grain = (rng() - 0.5) * 16;
      const microPit = rng() > 0.992 ? -14 : 0;
      const delta = grain + microPit;

      aData[idx] = Math.max(8, Math.min(255, aData[idx] + delta * 0.85));
      aData[idx + 1] = Math.max(10, Math.min(255, aData[idx + 1] + delta * 0.9));
      aData[idx + 2] = Math.max(13, Math.min(255, aData[idx + 2] + delta));

      const roughDelta = (rng() - 0.5) * 28 + (microPit < 0 ? 22 : 0);
      const rVal = Math.max(130, Math.min(248, rData[idx] + roughDelta));
      rData[idx] = rVal;
      rData[idx + 1] = rVal;
      rData[idx + 2] = rVal;

      const bVal = Math.max(24, Math.min(235, bData[idx] + delta * 2.1));
      bData[idx] = bVal;
      bData[idx + 1] = bVal;
      bData[idx + 2] = bVal;
    }

    albedoCtx.putImageData(albedoImg, 0, 0);
    roughCtx.putImageData(roughImg, 0, 0);
    bumpCtx.putImageData(bumpImg, 0, 0);

    // Subtle vertical formwork brush streaks
    for (let i = 0; i < 42; i++) {
      const x = Math.floor(rng() * size);
      const w = 1 + Math.floor(rng() * 3);
      albedoCtx.fillStyle = `rgba(210, 224, 240, ${0.01 + rng() * 0.015})`;
      albedoCtx.fillRect(x, 0, w, size);
    }

    // Architectural concrete formwork seam grid (2x2 panels per tile)
    const drawSeams = (ctx: CanvasRenderingContext2D, stroke: string, lineWidth: number) => {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      for (const pos of [0, size * 0.5]) {
        ctx.beginPath();
        ctx.moveTo(pos + 0.5, 0);
        ctx.lineTo(pos + 0.5, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, pos + 0.5);
        ctx.lineTo(size, pos + 0.5);
        ctx.stroke();
      }
    };

    drawSeams(albedoCtx, 'rgba(6, 8, 11, 0.72)', 2);
    drawSeams(roughCtx, 'rgba(110, 110, 110, 0.55)', 2);
    drawSeams(bumpCtx, 'rgba(22, 22, 22, 0.9)', 2.5);

    // Architectural tie-rod dimples inside each panel quadrant
    const tieOffsets = [size * 0.14, size * 0.36, size * 0.64, size * 0.86];
    const tieRows = [size * 0.25, size * 0.75];
    for (const ty of tieRows) {
      for (const tx of tieOffsets) {
        albedoCtx.fillStyle = 'rgba(7, 9, 13, 0.78)';
        albedoCtx.beginPath();
        albedoCtx.arc(tx, ty, 3.2, 0, Math.PI * 2);
        albedoCtx.fill();

        albedoCtx.strokeStyle = 'rgba(150, 168, 192, 0.14)';
        albedoCtx.lineWidth = 1;
        albedoCtx.beginPath();
        albedoCtx.arc(tx, ty, 4.4, 0, Math.PI * 2);
        albedoCtx.stroke();

        bumpCtx.fillStyle = 'rgba(18, 18, 18, 0.92)';
        bumpCtx.beginPath();
        bumpCtx.arc(tx, ty, 3.6, 0, Math.PI * 2);
        bumpCtx.fill();
      }
    }
  }

  const configure = (canvas: HTMLCanvasElement, isColor: boolean): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.5, 2.5);
    tex.anisotropy = Math.min(4, maxAnisotropy);
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  return {
    albedoMap: configure(albedoCanvas, true),
    roughnessMap: configure(roughCanvas, false),
    bumpMap: configure(bumpCanvas, false),
  };
}

/**
 * Generates an emissive perforated coffered ceiling lightbox grid texture
 * so the suspended studio rig casts crisp perforated light dots and reflects cleanly in the pool.
 */
function createLightboxGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#090b0f';
    ctx.fillRect(0, 0, size, size);

    // Subtle brushed inner diffuser glow bed
    const centerGlow = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.04,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    centerGlow.addColorStop(0, 'rgba(176, 196, 220, 0.22)');
    centerGlow.addColorStop(0.72, 'rgba(116, 138, 165, 0.08)');
    centerGlow.addColorStop(1, 'rgba(9, 11, 15, 0.0)');
    ctx.fillStyle = centerGlow;
    ctx.fillRect(0, 0, size, size);

    const margin = 30;
    const gridCount = 16;
    const span = size - margin * 2;
    const cell = span / gridCount;

    for (let row = 0; row < gridCount; row++) {
      for (let col = 0; col < gridCount; col++) {
        // Leave structural dark coffer cross-ribs dividing into 4 architectural quadrants
        if (row === 7 || row === 8 || col === 7 || col === 8) {
          continue;
        }

        const cx = margin + (col + 0.5) * cell;
        const cy = margin + (row + 0.5) * cell;

        // Slight edge falloff for realistic museum lightbox optics
        const dx = (cx - size * 0.5) / (size * 0.5);
        const dy = (cy - size * 0.5) / (size * 0.5);
        const radialFalloff = Math.max(0.45, 1.0 - (dx * dx + dy * dy) * 0.52);

        const dotRadius = cell * 0.27;
        const grad = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, dotRadius * 1.45);
        grad.addColorStop(0, `rgba(238, 245, 255, ${0.95 * radialFalloff})`);
        grad.addColorStop(0.55, `rgba(202, 218, 238, ${0.65 * radialFalloff})`);
        grad.addColorStop(1, 'rgba(124, 147, 176, 0.0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, dotRadius * 1.45, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Outer recessed steel frame border
    ctx.strokeStyle = '#07080a';
    ctx.lineWidth = 22;
    ctx.strokeRect(11, 11, size - 22, size - 22);

    // Hairline precision perimeter trim
    ctx.strokeStyle = 'rgba(202, 215, 230, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(24, 24, size - 48, size - 48);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function buildGalleryRoom(
  renderer: THREE.WebGLRenderer,
  initialWidth: number,
  initialHeight: number,
  initialAccentHex: string
): GalleryRoomHandle {
  const group = new THREE.Group();
  group.name = 'BrutalistGalleryRoom';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const concrete = createConcreteTextures(maxAnisotropy);
  const lightboxTexture = createLightboxGridTexture(maxAnisotropy);
  textures.push(concrete.albedoMap, concrete.roughnessMap, concrete.bumpMap, lightboxTexture);

  // Clone repeating concrete textures for wide floor planes vs vertical pillars
  const floorAlbedo = concrete.albedoMap.clone();
  floorAlbedo.repeat.set(9, 9);
  floorAlbedo.needsUpdate = true;
  const floorRough = concrete.roughnessMap.clone();
  floorRough.repeat.set(9, 9);
  floorRough.needsUpdate = true;
  const floorBump = concrete.bumpMap.clone();
  floorBump.repeat.set(9, 9);
  floorBump.needsUpdate = true;
  textures.push(floorAlbedo, floorRough, floorBump);

  const concreteFloorMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#212630'),
      map: floorAlbedo,
      roughnessMap: floorRough,
      bumpMap: floorBump,
      bumpScale: 0.018,
      roughness: 0.84,
      metalness: 0.08,
    })
  );

  const concreteWallMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#262c37'),
      map: concrete.albedoMap,
      roughnessMap: concrete.roughnessMap,
      bumpMap: concrete.bumpMap,
      bumpScale: 0.025,
      roughness: 0.86,
      metalness: 0.06,
    })
  );

  const darkBasaltCurbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#141820'),
      roughness: 0.42,
      metalness: 0.35,
    })
  );

  const brushedMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#171c24'),
      roughness: 0.32,
      metalness: 0.86,
    })
  );

  const steelTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#475569'),
      roughness: 0.28,
      metalness: 0.9,
    })
  );

  // ---------------------------------------------------------------------------
  // 1. Recessed Floor Slabs & Specular Dark Reflection Pool (y = -1.95)
  // ---------------------------------------------------------------------------
  const poolSize = 5.4;
  const halfPool = poolSize * 0.5;
  const floorY = -1.89;
  const slabThickness = 0.24;
  const floorSpan = 56;
  const wingDepth = (floorSpan - poolSize) * 0.5;

  const northSouthGeo = trackGeo(new THREE.BoxGeometry(floorSpan, slabThickness, wingDepth));
  const eastWestGeo = trackGeo(new THREE.BoxGeometry(wingDepth, slabThickness, poolSize));

  const northFloor = new THREE.Mesh(northSouthGeo, concreteFloorMat);
  northFloor.position.set(0, floorY - slabThickness * 0.5, -(halfPool + wingDepth * 0.5));
  group.add(northFloor);

  const southFloor = new THREE.Mesh(northSouthGeo, concreteFloorMat);
  southFloor.position.set(0, floorY - slabThickness * 0.5, halfPool + wingDepth * 0.5);
  group.add(southFloor);

  const westFloor = new THREE.Mesh(eastWestGeo, concreteFloorMat);
  westFloor.position.set(-(halfPool + wingDepth * 0.5), floorY - slabThickness * 0.5, 0);
  group.add(westFloor);

  const eastFloor = new THREE.Mesh(eastWestGeo, concreteFloorMat);
  eastFloor.position.set(halfPool + wingDepth * 0.5, floorY - slabThickness * 0.5, 0);
  group.add(eastFloor);

  // Architectural recessed basalt coping curb around the 5.4x5.4 basin
  const curbWidth = 0.18;
  const curbHeight = 0.10;
  const curbNSGeo = trackGeo(new THREE.BoxGeometry(poolSize + curbWidth * 2, curbHeight, curbWidth));
  const curbEWGeo = trackGeo(new THREE.BoxGeometry(curbWidth, curbHeight, poolSize));

  for (const zSign of [-1, 1]) {
    const curb = new THREE.Mesh(curbNSGeo, darkBasaltCurbMat);
    curb.position.set(0, -1.915, zSign * (halfPool + curbWidth * 0.5));
    group.add(curb);
  }
  for (const xSign of [-1, 1]) {
    const curb = new THREE.Mesh(curbEWGeo, darkBasaltCurbMat);
    curb.position.set(xSign * (halfPool + curbWidth * 0.5), -1.915, 0);
    group.add(curb);
  }

  // Precision steel hairline inlay framing the basin rim
  const trimThickness = 0.018;
  const trimNSGeo = trackGeo(new THREE.BoxGeometry(poolSize + 0.04, 0.012, trimThickness));
  const trimEWGeo = trackGeo(new THREE.BoxGeometry(trimThickness, 0.012, poolSize + 0.04));
  for (const zSign of [-1, 1]) {
    const trim = new THREE.Mesh(trimNSGeo, steelTrimMat);
    trim.position.set(0, -1.862, zSign * (halfPool + 0.012));
    group.add(trim);
  }
  for (const xSign of [-1, 1]) {
    const trim = new THREE.Mesh(trimEWGeo, steelTrimMat);
    trim.position.set(xSign * (halfPool + 0.012), -1.862, 0);
    group.add(trim);
  }

  // Real-time half-resolution Reflector inside the basin (y = -1.95)
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const initialReflW = Math.max(256, Math.min(768, Math.floor(initialWidth * dpr * 0.5)));
  const initialReflH = Math.max(256, Math.min(768, Math.floor(initialHeight * dpr * 0.5)));

  const reflectorGeo = trackGeo(new THREE.PlaneGeometry(poolSize - 0.02, poolSize - 0.02));
  const reflector = new Reflector(reflectorGeo, {
    color: 0x222834,
    textureWidth: initialReflW,
    textureHeight: initialReflH,
    clipBias: 0.003,
    multisample: 0,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.set(0, -1.95, 0);
  reflector.name = 'ObsidianReflectionPool';
  group.add(reflector);

  // Subtle dark-water GLSL ripple overlay slightly above Reflector
  const waterOverlayGeo = trackGeo(new THREE.PlaneGeometry(poolSize - 0.01, poolSize - 0.01));
  const waterRippleMat = trackMat(createWaterRippleMaterial(initialAccentHex));
  const waterOverlay = new THREE.Mesh(waterOverlayGeo, waterRippleMat);
  waterOverlay.rotation.x = -Math.PI / 2;
  waterOverlay.position.set(0, -1.943, 0);
  waterOverlay.renderOrder = 2;
  group.add(waterOverlay);

  // ---------------------------------------------------------------------------
  // 2. Stepped Architectural Plinths & Rear Monolithic Brutalist Pillars
  // ---------------------------------------------------------------------------
  const addConcreteBlock = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material = concreteWallMat
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };

  // Left & Right foreground stepped plinths framing the gallery viewport edges cleanly
  for (const xSign of [-1, 1]) {
    // Lower wide concrete terrace plinth
    addConcreteBlock(2.4, 0.52, 4.6, xSign * 5.25, floorY + 0.26, -0.45);
    // Upper recessed architectural step
    addConcreteBlock(1.75, 0.96, 3.1, xSign * 5.65, floorY + 0.52 + 0.48, -1.25);
    // Subtle dark basalt coping cap on top of lower plinth
    addConcreteBlock(2.42, 0.035, 4.62, xSign * 5.25, floorY + 0.535, -0.45, darkBasaltCurbMat);
    // Foreground outer monolithic wing column
    addConcreteBlock(1.45, 7.6, 1.55, xSign * 6.55, floorY + 3.8, -2.95);
  }

  // Rear monolithic concrete colonnade catching steel-silver grazing light
  const pillarPositions: readonly [number, number, number, number][] = [
    [-3.45, -6.4, 1.18, 9.6],
    [3.45, -6.4, 1.18, 9.6],
    [-6.6, -7.8, 1.55, 10.4],
    [6.6, -7.8, 1.55, 10.4],
    [-1.65, -9.6, 0.95, 10.8],
    [1.65, -9.6, 0.95, 10.8],
  ];

  for (const [px, pz, width, height] of pillarPositions) {
    addConcreteBlock(width, height, width * 1.08, px, floorY + height * 0.5, pz);
    // Architectural base reveal collar
    addConcreteBlock(width + 0.14, 0.18, width * 1.08 + 0.14, px, floorY + 0.09, pz, darkBasaltCurbMat);
  }

  // Rear brutalist gallery wall with horizontal lintel soffit fading into FogExp2
  addConcreteBlock(30, 13, 0.8, 0, floorY + 6.5, -12.6);
  addConcreteBlock(16.5, 0.95, 2.2, 0, 4.55, -6.4);

  // ---------------------------------------------------------------------------
  // 3. Suspended Overhead Perforated Lightbox Rig (y ≈ 2.74, crowning hero frame)
  // ---------------------------------------------------------------------------
  const rigGroup = new THREE.Group();
  rigGroup.position.set(0, 2.74, -0.22);
  group.add(rigGroup);

  const rigWidth = 4.4;
  const rigDepth = 4.4;
  const rigHeight = 0.22;

  // Outer brushed dark-anodized housing perimeter (hollow coffered soffit)
  const housingTop = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(rigWidth, 0.08, rigDepth)),
    brushedMetalMat
  );
  housingTop.position.y = rigHeight * 0.5;
  rigGroup.add(housingTop);

  const sideLipThickness = 0.14;
  const lipNSGeo = trackGeo(new THREE.BoxGeometry(rigWidth, rigHeight, sideLipThickness));
  const lipEWGeo = trackGeo(
    new THREE.BoxGeometry(sideLipThickness, rigHeight, rigDepth - sideLipThickness * 2)
  );

  for (const zSign of [-1, 1]) {
    const lip = new THREE.Mesh(lipNSGeo, brushedMetalMat);
    lip.position.set(0, 0, zSign * (rigDepth * 0.5 - sideLipThickness * 0.5));
    rigGroup.add(lip);
  }
  for (const xSign of [-1, 1]) {
    const lip = new THREE.Mesh(lipEWGeo, brushedMetalMat);
    lip.position.set(xSign * (rigWidth * 0.5 - sideLipThickness * 0.5), 0, 0);
    rigGroup.add(lip);
  }

  // Subtle underside steel bezel edge
  const bezelNSGeo = trackGeo(new THREE.BoxGeometry(rigWidth + 0.02, 0.015, 0.02));
  const bezelEWGeo = trackGeo(new THREE.BoxGeometry(0.02, 0.015, rigDepth + 0.02));
  for (const zSign of [-1, 1]) {
    const bezel = new THREE.Mesh(bezelNSGeo, steelTrimMat);
    bezel.position.set(0, -rigHeight * 0.5, zSign * (rigDepth * 0.5));
    rigGroup.add(bezel);
  }
  for (const xSign of [-1, 1]) {
    const bezel = new THREE.Mesh(bezelEWGeo, steelTrimMat);
    bezel.position.set(xSign * (rigWidth * 0.5), -rigHeight * 0.5, 0);
    rigGroup.add(bezel);
  }

  // Emissive perforated light-dot diffuser grid facing down toward centerpiece & reflection pool
  const diffuserMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0c0f14'),
      emissive: new THREE.Color('#dbe7f6'),
      emissiveMap: lightboxTexture,
      emissiveIntensity: 1.38,
      roughness: 0.45,
      metalness: 0.2,
    })
  );
  const diffuserMesh = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(rigWidth - sideLipThickness * 2, rigDepth - sideLipThickness * 2)),
    diffuserMat
  );
  diffuserMesh.rotation.x = Math.PI / 2;
  diffuserMesh.position.y = -rigHeight * 0.22;
  rigGroup.add(diffuserMesh);

  // 4 hairline structural suspension rods rising into the upper ceiling darkness
  const rodGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 4.6, 8));
  for (const xSign of [-1, 1]) {
    for (const zSign of [-1, 1]) {
      const rod = new THREE.Mesh(rodGeo, brushedMetalMat);
      rod.position.set(xSign * (rigWidth * 0.44), rigHeight * 0.5 + 2.3, zSign * (rigDepth * 0.44));
      rigGroup.add(rod);
    }
  }

  // Subtle custom-shader volumetric light haze cone beneath the lightbox
  const coneGeo = trackGeo(new THREE.CylinderGeometry(1.85, 3.55, 4.64, 48, 1, true));
  const volumetricMat = trackMat(createVolumetricLightMaterial(initialAccentHex));
  const volumetricCone = new THREE.Mesh(coneGeo, volumetricMat);
  volumetricCone.position.set(0, 0.37, -0.1);
  volumetricCone.renderOrder = 3;
  group.add(volumetricCone);

  // ---------------------------------------------------------------------------
  // 4. Museum Chiaroscuro Lighting Rig
  // ---------------------------------------------------------------------------
  const hemiLight = new THREE.HemisphereLight(0x4b5b73, 0x090b0f, 0.42);
  group.add(hemiLight);

  const overheadSpot = new THREE.SpotLight(0xd8e5f4, 46, 18, Math.PI * 0.31, 0.88, 1.55);
  overheadSpot.position.set(0, 2.58, 0.05);
  overheadSpot.target.position.set(0, -1.9, 0);
  group.add(overheadSpot);
  group.add(overheadSpot.target);

  const leftGrazingSpot = new THREE.SpotLight(0xa3bad4, 28, 22, Math.PI * 0.27, 0.9, 1.45);
  leftGrazingSpot.position.set(-6.8, 3.6, 4.2);
  leftGrazingSpot.target.position.set(-1.5, -0.8, -3.5);
  group.add(leftGrazingSpot);
  group.add(leftGrazingSpot.target);

  const rightRimSpot = new THREE.SpotLight(0x7c93b0, 24, 22, Math.PI * 0.28, 0.92, 1.5);
  rightRimSpot.position.set(6.4, 2.9, -4.2);
  rightRimSpot.target.position.set(0.6, 0.0, -1.2);
  group.add(rightRimSpot);
  group.add(rightRimSpot.target);

  // Faint cool reflection pool bounce uplight subtly tinted by active project accent
  const poolBounceLight = new THREE.PointLight(0x5d728e, 4.2, 8.5, 1.9);
  poolBounceLight.position.set(0, -1.58, 0.25);
  group.add(poolBounceLight);

  const baseBounceColor = new THREE.Color('#5d728e');
  const blendedBounceColor = new THREE.Color();

  return {
    group,
    reflectorMesh: reflector,
    resizeReflection(width: number, height: number, nextDpr: number): void {
      const rw = Math.max(256, Math.min(768, Math.floor(width * nextDpr * 0.5)));
      const rh = Math.max(256, Math.min(768, Math.floor(height * nextDpr * 0.5)));
      const rt = reflector.getRenderTarget();
      if (rt.width !== rw || rt.height !== rh) {
        rt.setSize(rw, rh);
      }
    },
    update(elapsed: number, accentColor: THREE.Color, scrollAttenuation: number): void {
      const volUniforms = volumetricMat.uniforms;
      volUniforms.uTime.value = elapsed;
      (volUniforms.uAccentColor.value as THREE.Color).copy(accentColor);
      volUniforms.uOpacity.value = 0.056 * scrollAttenuation;

      const waterUniforms = waterRippleMat.uniforms;
      waterUniforms.uTime.value = elapsed;
      (waterUniforms.uAccentColor.value as THREE.Color).copy(accentColor);
      waterUniforms.uAttenuation.value = scrollAttenuation;

      diffuserMat.emissiveIntensity = 1.38 * (0.55 + 0.45 * scrollAttenuation);
      overheadSpot.intensity = 46 * (0.52 + 0.48 * scrollAttenuation);

      blendedBounceColor.copy(baseBounceColor).lerp(accentColor, 0.28);
      poolBounceLight.color.copy(blendedBounceColor);
      poolBounceLight.intensity = (3.8 + 0.45 * Math.sin(elapsed * 0.9)) * scrollAttenuation;
    },
    dispose(): void {
      reflector.dispose();
      for (const geo of geometries) {
        geo.dispose();
      }
      for (const mat of materials) {
        mat.dispose();
      }
      for (const tex of textures) {
        tex.dispose();
      }
    },
  };
}
