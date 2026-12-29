import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import type { ArtifactShapeId } from '../../data/types';
import { PortfolioSceneEngine } from '../../three/PortfolioSceneEngine';
import type { StudioAnchorUpdate } from '../../three/types';

export type { StudioAnchorUpdate };

export interface ThreeStudioCanvasProps {
  activeArtifact: ArtifactShapeId;
  activeAccentHex: string;
  /** Ref holding current page scroll progress (0..1) so scrolling never triggers canvas re-mounts */
  scrollProgressRef: React.MutableRefObject<number>;
  liteMode: boolean;
  onReady?: () => void;
  onWebGLUnsupported?: () => void;
  /** Invoked inside RAF — consumer mutates DOM refs directly (SVG leader line / pointer readout), never React setState */
  onFrameSync?: (frame: {
    anchor: StudioAnchorUpdate;
    pointerX: number;
    pointerY: number;
    morphProgress: number;
  }) => void;
}

const LITE_ANCHOR_NX = 0.58;
const LITE_ANCHOR_NY = 0.39;

export const ThreeStudioCanvas: React.FC<ThreeStudioCanvasProps> = ({
  activeArtifact,
  activeAccentHex,
  scrollProgressRef,
  liteMode,
  onReady,
  onWebGLUnsupported,
  onFrameSync,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<PortfolioSceneEngine | null>(null);

  const [webglFailed, setWebglFailed] = useState(false);

  // Store callbacks & initial values in refs so prop updates never force WebGL teardown/remount
  const onReadyRef = useRef(onReady);
  const onWebGLUnsupportedRef = useRef(onWebGLUnsupported);
  const onFrameSyncRef = useRef(onFrameSync);
  const activeArtifactRef = useRef(activeArtifact);
  const activeAccentHexRef = useRef(activeAccentHex);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    onWebGLUnsupportedRef.current = onWebGLUnsupported;
  }, [onWebGLUnsupported]);

  useEffect(() => {
    onFrameSyncRef.current = onFrameSync;
  }, [onFrameSync]);

  useEffect(() => {
    activeArtifactRef.current = activeArtifact;
    engineRef.current?.setActiveArtifact(activeArtifact);
  }, [activeArtifact]);

  useEffect(() => {
    activeAccentHexRef.current = activeAccentHex;
    engineRef.current?.setAccentHex(activeAccentHex);
  }, [activeAccentHex]);

  const useStaticBackdrop = liteMode || webglFailed;

  // Mount or cleanly dispose the Three.js WebGL studio engine
  useEffect(() => {
    if (useStaticBackdrop) {
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let engine: PortfolioSceneEngine | null = null;
    try {
      engine = new PortfolioSceneEngine({
        container,
        initialArtifact: activeArtifactRef.current,
        initialAccentHex: activeAccentHexRef.current,
        scrollProgressRef,
        onReady: () => {
          onReadyRef.current?.();
        },
        onFrameSync: (frame) => {
          if (veilRef.current) {
            const s = Math.max(0, Math.min(1, scrollProgressRef.current || 0));
            const veilOpacity = Math.max(0, Math.min(0.62, (s - 0.08) * 1.9));
            veilRef.current.style.opacity = veilOpacity.toFixed(3);
          }
          onFrameSyncRef.current?.(frame);
        },
      });
      engineRef.current = engine;
    } catch {
      setWebglFailed(true);
      onWebGLUnsupportedRef.current?.();
    }

    return () => {
      if (engine) {
        engine.dispose();
        if (engineRef.current === engine) {
          engineRef.current = null;
        }
      }
    };
  }, [useStaticBackdrop, scrollProgressRef]);

  // Lite Mode / WebGL fallback lifecycle: signal ready immediately & maintain aligned SVG anchor
  useEffect(() => {
    if (!useStaticBackdrop) return;

    let pointerX = 0.5;
    let pointerY = 0.5;

    const emitStableSync = () => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      onFrameSyncRef.current?.({
        anchor: {
          px: vw * LITE_ANCHOR_NX,
          py: vh * LITE_ANCHOR_NY,
          nx: LITE_ANCHOR_NX,
          ny: LITE_ANCHOR_NY,
          visible: true,
        },
        pointerX,
        pointerY,
        morphProgress: 1,
      });
    };

    const handleResize = () => {
      emitStableSync();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      pointerX = Math.max(0, Math.min(1, e.clientX / vw));
      pointerY = Math.max(0, Math.min(1, e.clientY / vh));
      emitStableSync();
    };

    onReadyRef.current?.();
    emitStableSync();

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [useStaticBackdrop, activeArtifact]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-obsidian-900 pointer-events-none select-none"
      aria-hidden="true"
    >
      {useStaticBackdrop ? (
        <div className="relative h-full w-full bg-obsidian-900 bg-arch-grid">
          {/* Top-down studio lightbox radial vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 52% at 50% 0%, rgba(202, 215, 230, 0.14) 0%, rgba(124, 147, 176, 0.04) 44%, rgba(7, 8, 10, 0.88) 100%)',
            }}
          />

          {/* Subtle architectural horizon & obsidian reflection floor gradient */}
          <div
            className="absolute inset-x-0 bottom-0 h-[34%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(15, 17, 21, 0) 0%, rgba(7, 8, 10, 0.72) 48%, rgba(7, 8, 10, 0.96) 100%)',
            }}
          />

          {/* Centered static architectural reticle framing the Lite Mode anchor */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 420 420"
              className="h-[min(58vw,360px)] w-[min(58vw,360px)] opacity-75"
              fill="none"
            >
              <circle
                cx="210"
                cy="210"
                r="148"
                stroke="#222732"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="210"
                cy="210"
                r="108"
                stroke={activeAccentHex}
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <polygon
                points="210,74 328,142 328,278 210,346 92,278 92,142"
                stroke="#7c93b0"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <line x1="210" y1="36" x2="210" y2="384" stroke="#222732" strokeWidth="1" />
              <line x1="36" y1="210" x2="384" y2="210" stroke="#222732" strokeWidth="1" />
              <circle cx="210" cy="210" r="3.5" stroke="#7c93b0" strokeOpacity="0.65" strokeWidth="1" />
            </svg>
          </div>
        </div>
      ) : (
        <>
          <div ref={containerRef} className="h-full w-full" />
          {/* Atmospheric depth veil modulated directly in RAF during scroll for WCAG AA editorial contrast */}
          <div
            ref={veilRef}
            className="absolute inset-0 bg-obsidian-950 transition-none"
            style={{ opacity: 0 }}
          />
        </>
      )}
    </div>
  );
};
