import { useEffect, useState } from 'react';

export interface PreloaderProps {
  canvasReady: boolean;
  reducedMotion: boolean;
  onComplete?: () => void;
}

export function Preloader({
  canvasReady,
  reducedMotion,
  onComplete,
}: PreloaderProps) {
  const [progress, setProgress] = useState<number>(reducedMotion ? 100 : 12);
  const [fading, setFading] = useState<boolean>(reducedMotion);
  const [dismissed, setDismissed] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion || dismissed) {
      if (reducedMotion) onComplete?.();
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const target = canvasReady ? 100 : Math.min(84, 12 + elapsed * 0.09);
      let done = false;

      setProgress((prev) => {
        if (canvasReady) {
          const next = prev + (100 - prev) * 0.24;
          if (next >= 99.4) {
            done = true;
            return 100;
          }
          return next;
        }
        return Math.max(prev, target);
      });

      if (!done && (!canvasReady || elapsed < 1400)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [canvasReady, reducedMotion, dismissed, onComplete]);

  useEffect(() => {
    if (reducedMotion || dismissed) return;

    const fadeDelay = canvasReady ? 220 : 1050;
    const fadeTimer = window.setTimeout(() => {
      setProgress(100);
      setFading(true);
    }, fadeDelay);

    const unmountTimer = window.setTimeout(() => {
      setDismissed(true);
      onComplete?.();
    }, fadeDelay + 340);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [canvasReady, reducedMotion, dismissed, onComplete]);

  if (dismissed) return null;

  const displayPercent = String(Math.round(progress)).padStart(2, '0');

  return (
    <div
      data-print-hide="true"
      aria-hidden={fading}
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian-950 bg-arch-grid-fine px-6 py-6 sm:px-10 sm:py-8 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top registration bar */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-alabaster-500">
        <span>SA // ARCHITECTURAL STUDIO</span>
        <span>PHNOM PENH · 11.5564° N</span>
      </div>

      {/* Center hairline telemetry block */}
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-baseline justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 bg-signal" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-alabaster-100">
              SA // STUDIO
            </span>
          </div>
          <span className="font-mono font-tabular text-2xl sm:text-3xl font-medium text-alabaster-100">
            {displayPercent}%
          </span>
        </div>

        {/* Hairline signal progress track */}
        <div className="h-[2px] w-full bg-obsidian-700 overflow-hidden">
          <div
            className="h-full bg-signal transition-[width] duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.round(progress))}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-alabaster-500">
          <span>
            {canvasReady ? 'SPATIAL STAGE LOCKED' : 'INITIALIZING SPATIAL STAGE'}
          </span>
          <span className="text-steel-300">BUILD 2026.04</span>
        </div>
      </div>

      {/* Bottom architectural frame markers */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-alabaster-500">
        <span>OBSIDIAN CONCRETE SYSTEM</span>
        <span>SENG SOK ANG</span>
      </div>
    </div>
  );
}
