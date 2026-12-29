import * as THREE from 'three';

export interface ArtifactParticleUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uMorph: THREE.IUniform<number>;
  uPixelRatio: THREE.IUniform<number>;
  uAccentColor: THREE.IUniform<THREE.Color>;
  uBaseBright: THREE.IUniform<THREE.Color>;
  uBaseMid: THREE.IUniform<THREE.Color>;
  uBaseDark: THREE.IUniform<THREE.Color>;
  uSignalColor: THREE.IUniform<THREE.Color>;
  uFogColor: THREE.IUniform<THREE.Color>;
  uFogDensity: THREE.IUniform<number>;
  uPointer3D: THREE.IUniform<THREE.Vector3>;
  uPointerStrength: THREE.IUniform<number>;
  uOpacity: THREE.IUniform<number>;
}

export interface VolumetricLightUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uBaseColor: THREE.IUniform<THREE.Color>;
  uAccentColor: THREE.IUniform<THREE.Color>;
  uOpacity: THREE.IUniform<number>;
}

export interface WaterRippleUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uAccentColor: THREE.IUniform<THREE.Color>;
  uAttenuation: THREE.IUniform<number>;
}

const ARTIFACT_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPositionFrom;
  attribute vec3 aPositionTo;
  attribute vec3 aNormalFrom;
  attribute vec3 aNormalTo;
  attribute float aSignalFrom;
  attribute float aSignalTo;
  attribute float aSizeFrom;
  attribute float aSizeTo;
  attribute vec3 aRandom;

  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uFogDensity;
  uniform vec3 uPointer3D;
  uniform float uPointerStrength;

  varying float vLight;
  varying float vRim;
  varying float vSignal;
  varying float vPointerGlow;
  varying float vMorphGlow;
  varying float vFogFactor;
  varying float vSparkle;

  const float PI = 3.14159265359;

  vec3 safeNormalize(vec3 v) {
    float len = length(v);
    return len > 0.0001 ? v / len : vec3(0.0, 1.0, 0.0);
  }

  mat2 rot2D(float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    // Staggered per-particle architectural transition window (exact 0 at uMorph=0, exact 1 at uMorph=1)
    float staggerWindow = 0.22;
    float stagger = aRandom.x * staggerWindow;
    float localT = clamp((uMorph - stagger) / (1.0 - staggerWindow), 0.0, 1.0);
    float inv = -2.0 * localT + 2.0;
    float easedT = localT < 0.5
      ? 4.0 * localT * localT * localT
      : 1.0 - 0.5 * inv * inv * inv;

    vec3 pos = mix(aPositionFrom, aPositionTo, easedT);
    vec3 norm = safeNormalize(mix(aNormalFrom, aNormalTo, easedT));
    float sig = mix(aSignalFrom, aSignalTo, easedT);
    float sizeWeight = mix(aSizeFrom, aSizeTo, easedT);

    // 3D architectural vortex & divergence-free curl displacement peaking mid-morph
    float swirlEnv = sin(easedT * PI);
    if (swirlEnv > 0.0005) {
      float twistAngle = swirlEnv * (0.68 + aRandom.y * 0.42) * (pos.y * 0.48 + 0.72);
      pos.xz = rot2D(twistAngle) * pos.xz;

      float phase = aRandom.z * 6.2831853;
      vec3 curlOffset = vec3(
        sin(pos.y * 2.15 + uTime * 1.4 + phase),
        cos(pos.z * 2.15 - uTime * 1.15 + phase),
        sin(pos.x * 2.15 + uTime * 0.95 - phase)
      );
      pos += curlOffset * (swirlEnv * 0.30);
      pos += safeNormalize(pos) * (swirlEnv * 0.13);
    }

    // Restrained architectural breathing along local normal
    float breathe = sin(uTime * 0.85 + pos.y * 1.45 + aRandom.z * 6.2831853) * 0.016;
    pos += norm * breathe;

    // Subtle pointer 3D magnetic ripple
    float pointerGlow = 0.0;
    if (uPointerStrength > 0.001) {
      vec3 toPoint = pos - uPointer3D;
      float dist = length(toPoint);
      float influence = smoothstep(1.38, 0.0, dist) * uPointerStrength;
      if (influence > 0.0005) {
        vec3 radialDir = safeNormalize(toPoint);
        vec3 tangentDir = safeNormalize(cross(vec3(0.0, 1.0, 0.0), radialDir));
        float rippleWave = sin(dist * 7.5 - uTime * 3.8) * 0.5 + 0.5;
        pos += (radialDir * 0.095 + tangentDir * 0.065) * influence * (0.45 + 0.55 * rippleWave);
        pointerGlow = influence;
      }
    }

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vec4 mvPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * mvPosition;

    // Overhead lightbox + steel grazing directional illumination
    vec3 worldNormal = safeNormalize(mat3(modelMatrix) * norm);
    vec3 viewDir = safeNormalize(cameraPosition - worldPosition.xyz);

    float overheadKey = max(dot(worldNormal, normalize(vec3(0.05, 0.96, 0.24))), 0.0);
    float leftSteelGraze = max(dot(worldNormal, normalize(vec3(-0.78, 0.36, 0.52))), 0.0);
    float poolBounce = max(dot(worldNormal, vec3(0.0, -1.0, 0.15)), 0.0);
    float fresnelRim = pow(max(1.0 - abs(dot(worldNormal, viewDir)), 0.0001), 2.4);

    // Architectural top-down elevation bias so upper facets catch lightbox glare
    float heightLight = smoothstep(-1.45, 1.45, pos.y) * 0.22;

    vLight = clamp(
      0.16 + overheadKey * 0.62 + leftSteelGraze * 0.26 + poolBounce * 0.12 + heightLight,
      0.0,
      1.15
    );
    vRim = fresnelRim;
    vSignal = sig;
    vPointerGlow = pointerGlow;
    vMorphGlow = swirlEnv;
    vSparkle = 0.85 + 0.15 * sin(uTime * 1.9 + aRandom.x * 31.4159);

    float viewDist = max(-mvPosition.z, 0.1);
    float fogArg = uFogDensity * viewDist;
    vFogFactor = clamp(1.0 - exp(-fogArg * fogArg), 0.0, 0.92);

    float basePointSize = mix(1.45, 2.35, sizeWeight);
    float signalBoost = sig > 0.55 ? 1.38 : 1.0;
    float pointerBoost = 1.0 + pointerGlow * 0.32 + swirlEnv * 0.14;
    float perspectiveSize = (basePointSize * signalBoost * pointerBoost * uPixelRatio) * (16.0 / max(viewDist, 1.8));
    gl_PointSize = clamp(perspectiveSize, 1.35 * uPixelRatio, 8.8 * uPixelRatio);
  }
`;

const ARTIFACT_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uAccentColor;
  uniform vec3 uBaseBright;
  uniform vec3 uBaseMid;
  uniform vec3 uBaseDark;
  uniform vec3 uSignalColor;
  uniform vec3 uFogColor;
  uniform float uOpacity;

  varying float vLight;
  varying float vRim;
  varying float vSignal;
  varying float vPointerGlow;
  varying float vMorphGlow;
  varying float vFogFactor;
  varying float vSparkle;

  void main() {
    // Crisp anti-aliased architectural rounded-diamond micro-node
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float shapeDist = pow(max(abs(p.x), 0.0001), 1.65) + pow(max(abs(p.y), 0.0001), 1.65);
    if (shapeDist > 1.0) discard;

    float coreMask = smoothstep(0.96, 0.24, shapeDist);
    float hotCore = smoothstep(0.45, 0.0, shapeDist);

    // Restrained obsidian-to-steel architectural tonal ramp
    vec3 shadowToMid = mix(uBaseDark, uBaseMid, smoothstep(0.06, 0.58, vLight));
    vec3 litColor = mix(shadowToMid, uBaseBright, smoothstep(0.52, 1.04, vLight));

    // Subtle project-specific architectural tint (never neon)
    litColor = mix(litColor, uAccentColor, 0.18 + 0.16 * smoothstep(0.35, 1.0, vLight));

    // Cool overhead specular rim + faint morph sheen
    litColor += uBaseBright * (vRim * 0.28 + hotCore * 0.16 * smoothstep(0.55, 1.05, vLight));
    litColor += mix(uBaseBright, uAccentColor, 0.45) * (vPointerGlow * 0.35 + vMorphGlow * 0.12);

    // Sparse ~4% acid chartreuse signal nodes (selective HDR peak for subtle UnrealBloom threshold 0.82)
    float signalFactor = smoothstep(0.55, 0.85, vSignal);
    vec3 signalTint = uSignalColor * (1.16 + 0.22 * hotCore) * vSparkle;
    vec3 finalColor = mix(litColor, signalTint, signalFactor);

    // Match gallery exponential depth fog cleanly
    finalColor = mix(finalColor, uFogColor, vFogFactor * 0.85);

    float alpha = coreMask * mix(0.82, 0.96, signalFactor) * uOpacity;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const VOLUMETRIC_LIGHT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const VOLUMETRIC_LIGHT_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;

  void main() {
    // Soft edge dissolution so cone boundaries are completely invisible
    float facing = abs(dot(normalize(vWorldNormal), normalize(vViewDir)));
    float edgeSoftness = pow(max(facing, 0.0001), 1.9);

    // Vertical falloff from overhead perforated lightbox (vUv.y = 1) down to reflection pool (vUv.y = 0)
    float topSeamFade = smoothstep(1.0, 0.86, vUv.y);
    float bottomPoolFade = smoothstep(0.0, 0.28, vUv.y);
    float verticalDecay = pow(max(vUv.y, 0.0001), 1.35) * topSeamFade * bottomPoolFade;

    // Subtle architectural light-shaft striations through perforated louver apertures
    float beamAngle = vUv.x * 6.2831853;
    float shafts = 0.82
      + 0.11 * sin(beamAngle * 8.0 + uTime * 0.12)
      + 0.07 * sin(beamAngle * 16.0 - uTime * 0.08 + vUv.y * 3.0);

    vec3 color = mix(uBaseColor, uAccentColor, 0.12);
    float alpha = edgeSoftness * verticalDecay * shafts * uOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

const WATER_RIPPLE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const WATER_RIPPLE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uAccentColor;
  uniform float uAttenuation;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float rippleField(vec2 p, float t) {
    float r = length(p);
    float w1 = sin(r * 22.0 - t * 1.15) * exp(-r * 1.35);
    float w2 = sin((p.x * 13.0 + p.y * 9.0) + t * 0.72) * 0.35;
    float w3 = cos((p.x * 8.5 - p.y * 14.5) - t * 0.58) * 0.30;
    return (w1 * 0.65 + w2 * 0.22 + w3 * 0.18);
  }

  void main() {
    vec2 centered = vUv * 2.0 - 1.0;
    float eps = 0.012;
    float hC = rippleField(centered, uTime);
    float hX = rippleField(centered + vec2(eps, 0.0), uTime);
    float hY = rippleField(centered + vec2(0.0, eps), uTime);

    vec3 normal = normalize(vec3((hC - hX) * 1.65, 1.0, (hC - hY) * 1.65));
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 lightDir = normalize(vec3(0.0, 5.2, 0.4) - vWorldPos);
    vec3 halfVec = normalize(lightDir + viewDir);

    // Subtle specular shimmer across traveling dark-water micro-ripples
    float spec = pow(max(dot(normal, halfVec), 0.0001), 42.0);
    float microCrest = smoothstep(0.18, 0.78, hC * 0.5 + 0.5) * 0.06;

    // Square basin rim & radial center framing vignette so reflection dissolves softly at curb edges
    float edgeBox = max(abs(centered.x), abs(centered.y));
    float curbVignette = smoothstep(0.58, 0.99, edgeBox);
    float radialCenter = smoothstep(1.18, 0.12, length(centered));

    vec3 deepBasin = vec3(0.028, 0.032, 0.041);
    vec3 steelGlint = mix(vec3(0.76, 0.83, 0.91), uAccentColor, 0.18);

    vec3 col = deepBasin + steelGlint * (spec * 0.34 + microCrest * radialCenter) * uAttenuation;

    // Transparent in center (~0.24) so Reflector shows crisp inverted sculpture & overhead rig;
    // darkens toward ~0.88 near the concrete curb walls for seamless recessed framing.
    float alpha = clamp(0.22 + curbVignette * 0.68 + spec * 0.18, 0.0, 0.94);

    gl_FragColor = vec4(col, alpha);
  }
`;

export function createArtifactParticleMaterial(
  initialAccentHex: string,
  pixelRatio: number
): THREE.ShaderMaterial {
  const uniforms: ArtifactParticleUniforms = {
    uTime: { value: 0 },
    uMorph: { value: 1 },
    uPixelRatio: { value: pixelRatio },
    uAccentColor: { value: new THREE.Color(initialAccentHex) },
    uBaseBright: { value: new THREE.Color('#cad7e6') },
    uBaseMid: { value: new THREE.Color('#6b7e99') },
    uBaseDark: { value: new THREE.Color('#27303e') },
    uSignalColor: { value: new THREE.Color('#c8ff00') },
    uFogColor: { value: new THREE.Color('#0a0b0d') },
    uFogDensity: { value: 0.045 },
    uPointer3D: { value: new THREE.Vector3(0, 0, 0) },
    uPointerStrength: { value: 0 },
    uOpacity: { value: 1 },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: ARTIFACT_VERTEX_SHADER,
    fragmentShader: ARTIFACT_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
  });
}

export function createVolumetricLightMaterial(initialAccentHex: string): THREE.ShaderMaterial {
  const uniforms: VolumetricLightUniforms = {
    uTime: { value: 0 },
    uBaseColor: { value: new THREE.Color('#bfd0e4') },
    uAccentColor: { value: new THREE.Color(initialAccentHex) },
    uOpacity: { value: 0.055 },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VOLUMETRIC_LIGHT_VERTEX_SHADER,
    fragmentShader: VOLUMETRIC_LIGHT_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

export function createWaterRippleMaterial(initialAccentHex: string): THREE.ShaderMaterial {
  const uniforms: WaterRippleUniforms = {
    uTime: { value: 0 },
    uAccentColor: { value: new THREE.Color(initialAccentHex) },
    uAttenuation: { value: 1.0 },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: WATER_RIPPLE_VERTEX_SHADER,
    fragmentShader: WATER_RIPPLE_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
}
