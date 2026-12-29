import type * as THREE from 'three';
import type { ArtifactShapeId } from '../data/types';

export interface StudioAnchorUpdate {
  /** Viewport pixel coordinates of the 3D sculpture callout socket */
  px: number;
  py: number;
  /** Normalized 0..1 viewport coords */
  nx: number;
  ny: number;
  visible: boolean;
}

export interface StudioFrameSyncPayload {
  anchor: StudioAnchorUpdate;
  pointerX: number;
  pointerY: number;
  morphProgress: number;
}

export interface PortfolioSceneEngineOptions {
  container: HTMLElement;
  initialArtifact: ArtifactShapeId;
  initialAccentHex: string;
  scrollProgressRef: { current: number };
  onReady?: () => void;
  onFrameSync?: (frame: StudioFrameSyncPayload) => void;
}

export interface ArtifactShapeGeometryData {
  id: ArtifactShapeId;
  positions: Float32Array;
  normals: Float32Array;
  signalMask: Float32Array;
  sizeWeights: Float32Array;
  /** Inner physical core scale bias per project silhouette */
  coreScale: number;
  /** Inner architectural calibration ring orientation [rx, ry, rz] */
  ringTilt: readonly [number, number, number];
}

export interface GalleryRoomHandle {
  group: THREE.Group;
  reflectorMesh: THREE.Mesh;
  resizeReflection: (width: number, height: number, dpr: number) => void;
  update: (elapsed: number, accentColor: THREE.Color, scrollAttenuation: number) => void;
  dispose: () => void;
}

export interface ArtifactSculptureUpdateParams {
  elapsed: number;
  delta: number;
  pointer3D: THREE.Vector3;
  pointerStrength: number;
  dragYawImpulse: number;
  dragPitchOffset: number;
  scrollProgress: number;
  pixelRatio: number;
  fogDensity: number;
}

export interface ArtifactSculptureHandle {
  group: THREE.Group;
  anchorLocalPoint: THREE.Vector3;
  setTargetShape: (id: ArtifactShapeId, immediate?: boolean) => void;
  setAccentColor: (hex: string, immediate?: boolean) => void;
  getAccentColor: () => THREE.Color;
  update: (params: ArtifactSculptureUpdateParams) => { morphProgress: number };
  dispose: () => void;
}
