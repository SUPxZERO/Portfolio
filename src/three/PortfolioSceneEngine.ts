import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { ArtifactShapeId } from '../data/types';
import { createArtifactSculpture } from './artifacts';
import { buildGalleryRoom } from './room';
import type {
  ArtifactSculptureHandle,
  GalleryRoomHandle,
  PortfolioSceneEngineOptions,
  StudioFrameSyncPayload,
} from './types';

const BG_COLOR_HEX = 0x0a0b0d;
const BASE_FOG_DENSITY = 0.045;
const MAX_FOG_DENSITY = 0.072;
const BASE_EXPOSURE = 1.06;
const SCROLLED_EXPOSURE = 0.56;

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'button, a, input, textarea, select, label, summary, nav, [role="button"], [role="dialog"], [data-interactive="true"]'
    )
  );
}

export class PortfolioSceneEngine {
  private readonly container: HTMLElement;
  private readonly scrollProgressRef: { current: number };
  private readonly onReady?: () => void;
  private readonly onFrameSync?: (frame: StudioFrameSyncPayload) => void;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly fog: THREE.FogExp2;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly pmremGenerator: THREE.PMREMGenerator;
  private readonly envRenderTarget: THREE.WebGLRenderTarget;
  private readonly composerTarget: THREE.WebGLRenderTarget;
  private readonly composer: EffectComposer;
  private readonly renderPass: RenderPass;
  private readonly bloomPass: UnrealBloomPass;
  private readonly outputPass: OutputPass;
  private readonly room: GalleryRoomHandle;
  private readonly sculpture: ArtifactSculptureHandle;

  private resizeObserver: ResizeObserver | null = null;
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private elapsedSeconds = 0;
  private width = 1;
  private height = 1;
  private dpr = 1;
  private isPaused = false;
  private isDisposed = false;
  private hasSignaledReady = false;

  // Pointer telemetry (normalized 0..1) & smooth parallax/drag physics
  private targetPointerX = 0.5;
  private targetPointerY = 0.5;
  private smoothedPointerX = 0.5;
  private smoothedPointerY = 0.5;
  private targetPointerStrength = 0;
  private smoothedPointerStrength = 0;
  private smoothedScroll = 0;

  private isPointerDown = false;
  private isHorizontalDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private lastDragX = 0;
  private lastDragY = 0;
  private dragYawImpulse = 0;
  private dragPitchOffset = 0;

  // Reusable math scratch objects (zero per-frame GC allocations)
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndcPointer = new THREE.Vector2();
  private readonly focalPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private readonly pointer3D = new THREE.Vector3();
  private readonly lookAtTarget = new THREE.Vector3(0, 0.05, 0);
  private readonly anchorWorld = new THREE.Vector3();
  private readonly anchorProjected = new THREE.Vector3();

  constructor(options: PortfolioSceneEngineOptions) {
    this.container = options.container;
    this.scrollProgressRef = options.scrollProgressRef;
    this.onReady = options.onReady;
    this.onFrameSync = options.onFrameSync;

    this.width = Math.max(1, this.container.clientWidth || window.innerWidth);
    this.height = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 1. WebGLRenderer (throws cleanly if WebGL context unavailable — caught by React wrapper)
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.width, this.height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = BASE_EXPOSURE;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(BG_COLOR_HEX, 1);

    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    this.container.appendChild(canvas);

    // 2. Scene, Fog & Procedural RoomEnvironment via PMREMGenerator
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(BG_COLOR_HEX);
    this.fog = new THREE.FogExp2(BG_COLOR_HEX, BASE_FOG_DENSITY);
    this.scene.fog = this.fog;

    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    this.envRenderTarget = this.pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = 0.85;

    // 3. Architectural Telephoto-Normal Camera
    this.camera = new THREE.PerspectiveCamera(38, this.width / this.height, 0.1, 60);
    this.lookAtTarget.set(0, this.computeBaseLookAtY(), 0);
    this.camera.position.set(0, this.computeBaseCameraY(), this.computeBaseCameraZ());
    this.camera.lookAt(this.lookAtTarget);

    // 4. Concrete Brutalist Gallery Room + GPU-Morphing Artifact Centerpiece
    this.room = buildGalleryRoom(
      this.renderer,
      this.width,
      this.height,
      options.initialAccentHex
    );
    this.scene.add(this.room.group);

    this.sculpture = createArtifactSculpture(
      options.initialArtifact,
      options.initialAccentHex,
      this.dpr
    );
    this.scene.add(this.sculpture.group);

    // 5. Restrained Museum Postprocessing Pipeline (EffectComposer + UnrealBloom + OutputPass)
    this.composerTarget = new THREE.WebGLRenderTarget(
      Math.floor(this.width * this.dpr),
      Math.floor(this.height * this.dpr),
      {
        type: THREE.HalfFloatType,
        samples: 0,
      }
    );
    this.composer = new EffectComposer(this.renderer, this.composerTarget);
    this.composer.setPixelRatio(this.dpr);
    this.composer.setSize(this.width, this.height);

    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      0.32,
      0.42,
      0.82
    );
    this.outputPass = new OutputPass();

    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);

    // 6. Bind Lifecycle, Resize & Non-Blocking Interactive Listeners
    this.bindEvents();
    this.startLoop();
  }

  setActiveArtifact(id: ArtifactShapeId): void {
    if (this.isDisposed) return;
    this.sculpture.setTargetShape(id, false);
  }

  setAccentHex(hex: string): void {
    if (this.isDisposed) return;
    this.sculpture.setAccentColor(hex, false);
  }

  private computePortraitFactor(): number {
    const aspect = this.width / Math.max(1, this.height);
    if (aspect >= 0.85) return 0;
    const t = THREE.MathUtils.clamp((0.85 - aspect) / 0.35, 0, 1);
    return t * t * (3 - 2 * t);
  }

  private computeBaseCameraZ(): number {
    const aspect = this.width / Math.max(1, this.height);
    if (aspect >= 1.05) return 7.6;
    if (aspect >= 0.85) {
      const t = (1.05 - aspect) / 0.2;
      return THREE.MathUtils.lerp(7.6, 8.85, t);
    }
    return THREE.MathUtils.lerp(8.85, 11.55, this.computePortraitFactor());
  }

  private computeBaseCameraY(): number {
    return THREE.MathUtils.lerp(0.45, 0.36, this.computePortraitFactor());
  }

  private computeBaseLookAtY(): number {
    return THREE.MathUtils.lerp(0.05, -0.53, this.computePortraitFactor());
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', this.handlePointerUp, { passive: true });
    window.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    const canvas = this.renderer.domElement;
    canvas.addEventListener('webglcontextlost', this.handleContextLost);
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.handleResize();
      });
      this.resizeObserver.observe(this.container);
    }
  }

  private readonly handleResize = (): void => {
    if (this.isDisposed) return;
    const nextW = Math.max(1, this.container.clientWidth || window.innerWidth);
    const nextH = Math.max(1, this.container.clientHeight || window.innerHeight);
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    if (nextW === this.width && nextH === this.height && nextDpr === this.dpr) {
      return;
    }

    this.width = nextW;
    this.height = nextH;
    this.dpr = nextDpr;

    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();

    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(this.width, this.height, false);

    this.composer.setPixelRatio(this.dpr);
    this.composer.setSize(this.width, this.height);
    this.bloomPass.resolution.set(this.width, this.height);

    this.room.resizeReflection(this.width, this.height, this.dpr);
  };

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    this.targetPointerX = THREE.MathUtils.clamp(e.clientX / vw, 0, 1);
    this.targetPointerY = THREE.MathUtils.clamp(e.clientY / vh, 0, 1);
    this.targetPointerStrength = 1;

    if (!this.isPointerDown) return;

    const totalDx = e.clientX - this.dragStartX;
    const totalDy = e.clientY - this.dragStartY;

    // Activate drag-to-rotate only on deliberate horizontal drag inside hero; never interfere with vertical scroll
    if (!this.isHorizontalDragging) {
      if (Math.abs(totalDx) > 8 && Math.abs(totalDx) > Math.abs(totalDy) * 1.25) {
        this.isHorizontalDragging = true;
      } else if (Math.abs(totalDy) > 14 && Math.abs(totalDy) > Math.abs(totalDx)) {
        this.isPointerDown = false;
        return;
      }
    }

    if (this.isHorizontalDragging) {
      const dx = e.clientX - this.lastDragX;
      const dy = e.clientY - this.lastDragY;
      this.dragYawImpulse = THREE.MathUtils.clamp(this.dragYawImpulse + dx * 0.032, -5.5, 5.5);
      this.dragPitchOffset = THREE.MathUtils.clamp(this.dragPitchOffset + dy * 0.0022, -0.35, 0.35);
    }

    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
  };

  private readonly handlePointerDown = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    if (this.scrollProgressRef.current > 0.14) return;
    if (isInteractiveTarget(e.target)) return;

    this.isPointerDown = true;
    this.isHorizontalDragging = false;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
  };

  private readonly handlePointerUp = (): void => {
    this.isPointerDown = false;
    this.isHorizontalDragging = false;
  };

  private readonly handlePointerLeave = (): void => {
    this.targetPointerStrength = 0;
    this.isPointerDown = false;
    this.isHorizontalDragging = false;
  };

  private readonly handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.pauseLoop();
    } else if (!this.isDisposed) {
      this.resumeLoop();
    }
  };

  private readonly handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.pauseLoop();
  };

  private readonly handleContextRestored = (): void => {
    if (!this.isDisposed && !document.hidden) {
      this.resumeLoop();
    }
  };

  private startLoop(): void {
    if (this.rafId !== null || this.isDisposed) return;
    this.isPaused = false;
    this.lastTimestamp = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private pauseLoop(): void {
    this.isPaused = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private resumeLoop(): void {
    if (!this.isPaused || this.isDisposed) return;
    this.isPaused = false;
    this.lastTimestamp = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number): void => {
    if (this.isDisposed || this.isPaused) return;
    this.rafId = window.requestAnimationFrame(this.tick);

    const rawDelta = (now - this.lastTimestamp) * 0.001;
    this.lastTimestamp = now;
    const delta = Math.min(Math.max(rawDelta, 0.001), 0.05);
    this.elapsedSeconds += delta;

    // 1. Smooth pointer, scroll, and rotational drag decay
    const pointerDamp = 1 - Math.exp(-7.5 * delta);
    const scrollDamp = 1 - Math.exp(-6.2 * delta);
    this.smoothedPointerX += (this.targetPointerX - this.smoothedPointerX) * pointerDamp;
    this.smoothedPointerY += (this.targetPointerY - this.smoothedPointerY) * pointerDamp;
    this.smoothedPointerStrength +=
      (this.targetPointerStrength - this.smoothedPointerStrength) * (1 - Math.exp(-4.0 * delta));

    const targetScroll = THREE.MathUtils.clamp(this.scrollProgressRef.current || 0, 0, 1);
    this.smoothedScroll += (targetScroll - this.smoothedScroll) * scrollDamp;

    this.dragYawImpulse *= Math.exp(-3.1 * delta);
    if (!this.isHorizontalDragging) {
      this.dragPitchOffset *= Math.exp(-2.4 * delta);
    }

    // 2. Scroll Choreography + Pointer Micro-Parallax Camera Framing
    const scrollCurve = Math.min(1, this.smoothedScroll * 1.45);
    const easedScroll = scrollCurve * scrollCurve * (3 - 2 * scrollCurve);
    const parallaxScale = 1 - easedScroll * 0.72;

    const ndcX = this.smoothedPointerX * 2 - 1;
    const ndcY = -(this.smoothedPointerY * 2 - 1);

    const baseZ = this.computeBaseCameraZ();
    const baseCamY = this.computeBaseCameraY();
    const baseLookAtY = this.computeBaseLookAtY();
    const camX = ndcX * 0.44 * parallaxScale - easedScroll * 0.62;
    const camY = baseCamY + ndcY * 0.22 * parallaxScale + easedScroll * 1.18;
    const camZ = baseZ + easedScroll * 3.25;

    this.camera.position.set(camX, camY, camZ);
    this.lookAtTarget.set(
      ndcX * 0.08 * parallaxScale,
      baseLookAtY - easedScroll * 0.42,
      0
    );
    this.camera.lookAt(this.lookAtTarget);
    this.camera.updateMatrixWorld();

    // Attenuate scene exposure & fog smoothly as user scrolls into editorial sections
    const editorialFade = THREE.MathUtils.smoothstep(this.smoothedScroll, 0.05, 0.36);
    const scrollAttenuation = 1 - editorialFade * 0.56;
    this.renderer.toneMappingExposure = THREE.MathUtils.lerp(
      BASE_EXPOSURE,
      SCROLLED_EXPOSURE,
      editorialFade
    );
    this.fog.density = THREE.MathUtils.lerp(BASE_FOG_DENSITY, MAX_FOG_DENSITY, editorialFade);

    // 3. Project cursor ray onto sculpture focal plane (z = 0) for subtle GLSL magnetic ripple
    this.ndcPointer.set(ndcX, ndcY);
    this.raycaster.setFromCamera(this.ndcPointer, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.focalPlane, this.pointer3D);
    const activePointerStrength = hit ? this.smoothedPointerStrength * (1 - editorialFade) : 0;

    // 4. Update Sculpture & Brutalist Gallery Room
    const { morphProgress } = this.sculpture.update({
      elapsed: this.elapsedSeconds,
      delta,
      pointer3D: this.pointer3D,
      pointerStrength: activePointerStrength,
      dragYawImpulse: this.dragYawImpulse,
      dragPitchOffset: this.dragPitchOffset,
      scrollProgress: this.smoothedScroll,
      pixelRatio: this.dpr,
      fogDensity: this.fog.density,
    });

    this.room.update(this.elapsedSeconds, this.sculpture.getAccentColor(), scrollAttenuation);

    // 5. Render via HDR EffectComposer (RenderPass -> UnrealBloomPass -> OutputPass)
    this.composer.render();

    if (!this.hasSignaledReady) {
      this.hasSignaledReady = true;
      this.onReady?.();
    }

    // 6. Project 3D Upper-Right Sculpture Callout Socket to Viewport Pixels & Sync DOM Refs
    if (this.onFrameSync) {
      this.sculpture.group.updateMatrixWorld();
      this.anchorWorld
        .copy(this.sculpture.anchorLocalPoint)
        .applyMatrix4(this.sculpture.group.matrixWorld);
      this.anchorProjected.copy(this.anchorWorld).project(this.camera);

      const inFront = this.anchorProjected.z >= -1 && this.anchorProjected.z <= 1;
      const rawNx = this.anchorProjected.x * 0.5 + 0.5;
      const rawNy = -this.anchorProjected.y * 0.5 + 0.5;
      const nx = THREE.MathUtils.clamp(rawNx, 0.42, 0.72);
      const ny = THREE.MathUtils.clamp(rawNy, 0.22, 0.62);

      this.onFrameSync({
        anchor: {
          px: nx * this.width,
          py: ny * this.height,
          nx,
          ny,
          visible: inFront,
        },
        pointerX: this.smoothedPointerX,
        pointerY: this.smoothedPointerY,
        morphProgress,
      });
    }
  };

  dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    this.pauseLoop();

    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
    window.removeEventListener('pointerleave', this.handlePointerLeave);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    const canvas = this.renderer.domElement;
    canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.sculpture.dispose();
    this.room.dispose();

    this.bloomPass.dispose();
    this.renderPass.dispose();
    this.outputPass.dispose();
    this.composer.dispose();
    this.composerTarget.dispose();

    this.envRenderTarget.dispose();
    this.pmremGenerator.dispose();
    this.renderer.dispose();

    if (canvas.parentElement === this.container) {
      this.container.removeChild(canvas);
    }
  }
}
