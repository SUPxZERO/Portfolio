import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MutableRefObject,
} from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { flagshipProjects } from '../../data/projects';
import type { ArtifactShapeId, FlagshipProject } from '../../data/types';
import type { StudioAnchorUpdate } from '../canvas/ThreeStudioCanvas';

export interface HeroFrameSyncPayload {
  anchor: StudioAnchorUpdate;
  pointerX: number;
  pointerY: number;
  morphProgress: number;
}

export interface HeroStudioProps {
  activeProject: FlagshipProject;
  liteMode: boolean;
  heroSyncRef: MutableRefObject<((frame: HeroFrameSyncPayload) => void) | null>;
  onSelectArtifact: (artifactId: ArtifactShapeId) => void;
  onInspectProject: (project: FlagshipProject) => void;
  onNavigate: (sectionId: string) => void;
  onOpenCv: () => void;
}

const SHORT_TITLES: Record<ArtifactShapeId, string> = {
  nexhr: 'NEXHR',
  chamnong: 'CHAMNONG',
  'hyper-pos': 'HYPER-POS',
  'sepakam-jl': 'SEPAKAM JL',
  'bayon-solution': 'BAYON SOLUTION',
  'marketing-hub': 'MARKETING HUB',
  'motion-pipelines': 'MOTION PIPELINES',
};

function formatPhnomPenhTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Phnom_Penh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ict = new Date(utcMs + 7 * 3600000);
    return ict.toTimeString().slice(0, 8);
  }
}

function getShortCategory(category: string): string {
  return category.split('·')[0]?.trim() ?? category;
}

export function HeroStudio({
  activeProject,
  liteMode,
  heroSyncRef,
  onSelectArtifact,
  onInspectProject,
  onNavigate,
  onOpenCv,
}: HeroStudioProps) {
  const [phnomPenhTime, setPhnomPenhTime] = useState<string>(() =>
    formatPhnomPenhTime(),
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const calloutBoxRef = useRef<HTMLDivElement | null>(null);
  const svgGroupRef = useRef<SVGGElement | null>(null);
  const svgLineRef = useRef<SVGPolylineElement | null>(null);
  const svgDotOuterRef = useRef<SVGCircleElement | null>(null);
  const svgDotCoreRef = useRef<SVGCircleElement | null>(null);
  const svgTargetDotRef = useRef<SVGCircleElement | null>(null);
  const coordsTextRef = useRef<HTMLSpanElement | null>(null);
  const morphBarRef = useRef<HTMLDivElement | null>(null);

  // Cached layout geometry so onFrameSync performs zero layout reflows
  const layoutRef = useRef({
    sectionWidth: 1280,
    sectionHeight: 760,
    targetX: 920,
    targetY: 360,
  });

  const activeIndex = flagshipProjects.findIndex(
    (project) => project.artifactId === activeProject.artifactId,
  );

  const stepProject = useCallback(
    (delta: number) => {
      const total = flagshipProjects.length;
      const nextIndex = (activeIndex + delta + total) % total;
      const nextProject = flagshipProjects[nextIndex];
      if (nextProject) {
        onSelectArtifact(nextProject.artifactId);
      }
    },
    [activeIndex, onSelectArtifact],
  );

  const handleRailKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        stepProject(1);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        stepProject(-1);
      }
    },
    [stepProject],
  );

  const paintLeaderLine = useCallback((ax: number, ay: number, visible: boolean) => {
    const group = svgGroupRef.current;
    const line = svgLineRef.current;
    const outer = svgDotOuterRef.current;
    const core = svgDotCoreRef.current;
    const targetDot = svgTargetDotRef.current;

    if (!group || !line || !outer || !core || !targetDot) return;

    const { sectionWidth, sectionHeight, targetX, targetY } = layoutRef.current;
    if (!visible || sectionWidth < 768) {
      group.setAttribute('opacity', '0');
      return;
    }

    const minX = Math.min(targetX - 56, Math.max(200, sectionWidth * 0.24));
    const clampedX = Math.max(minX, Math.min(targetX - 36, ax));
    const clampedY = Math.max(96, Math.min(sectionHeight - 136, ay));
    const kneeX = Math.min(
      targetX - 22,
      Math.max(clampedX + 32, clampedX + (targetX - clampedX) * 0.44),
    );

    line.setAttribute(
      'points',
      `${clampedX.toFixed(1)},${clampedY.toFixed(1)} ${kneeX.toFixed(1)},${targetY.toFixed(1)} ${targetX.toFixed(1)},${targetY.toFixed(1)}`,
    );
    outer.setAttribute('cx', clampedX.toFixed(1));
    outer.setAttribute('cy', clampedY.toFixed(1));
    core.setAttribute('cx', clampedX.toFixed(1));
    core.setAttribute('cy', clampedY.toFixed(1));
    targetDot.setAttribute('cx', targetX.toFixed(1));
    targetDot.setAttribute('cy', targetY.toFixed(1));
    group.setAttribute('opacity', '1');
  }, []);

  // Measure callout port position on resize or project change (never per frame)
  useEffect(() => {
    const measure = () => {
      const section = sectionRef.current;
      const callout = calloutBoxRef.current;
      if (!section) return;

      const sRect = section.getBoundingClientRect();
      const cRect = callout?.getBoundingClientRect();

      layoutRef.current = {
        sectionWidth: sRect.width,
        sectionHeight: sRect.height,
        targetX: cRect ? cRect.left - sRect.left : sRect.width - 344,
        targetY: cRect
          ? cRect.top - sRect.top + Math.min(54, cRect.height * 0.28)
          : sRect.height * 0.46,
      };

      if (liteMode) {
        paintLeaderLine(sRect.width * 0.58, sRect.height * 0.39, true);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (sectionRef.current) ro.observe(sectionRef.current);
    if (calloutBoxRef.current) ro.observe(calloutBoxRef.current);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeProject.id, liteMode, paintLeaderLine]);

  // Register direct-DOM frame sync handler with App/ThreeStudioCanvas (ZERO setState!)
  useEffect(() => {
    heroSyncRef.current = (frame: HeroFrameSyncPayload) => {
      paintLeaderLine(frame.anchor.px, frame.anchor.py, frame.anchor.visible);

      if (coordsTextRef.current) {
        const nx = Math.max(0, Math.min(1, frame.pointerX));
        const ny = Math.max(0, Math.min(1, frame.pointerY));
        coordsTextRef.current.textContent = `X ${nx.toFixed(3)} · Y ${ny.toFixed(3)}`;
      }

      if (morphBarRef.current) {
        const pct = Math.max(0, Math.min(100, frame.morphProgress * 100));
        morphBarRef.current.style.width = `${pct.toFixed(1)}%`;
      }
    };

    return () => {
      heroSyncRef.current = null;
    };
  }, [heroSyncRef, paintLeaderLine]);

  // Live Phnom Penh ICT (UTC+7) clock — 1-second interval
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhnomPenhTime(formatPhnomPenhTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const shortCategory = getShortCategory(activeProject.category);

  return (
    <section
      id="studio"
      ref={sectionRef}
      aria-label="Interactive 3D architectural studio stage"
      className="relative z-10 min-h-[100svh] w-full flex flex-col justify-between pt-[4.5rem] sm:pt-20 pb-3 sm:pb-5 px-4 sm:px-6 lg:px-8 select-none pointer-events-none"
    >
      {/* Desktop Dynamic SVG Elbow Leader-Line Overlay */}
      <svg
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 h-full w-full z-10 overflow-visible"
      >
        <g
          ref={svgGroupRef}
          opacity={liteMode ? '1' : '0'}
          style={{ transition: 'opacity 220ms ease-out' }}
        >
          <polyline
            ref={svgLineRef}
            fill="none"
            stroke="rgba(236, 238, 242, 0.58)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            ref={svgDotOuterRef}
            r="8.5"
            fill="rgba(10, 11, 13, 0.45)"
            stroke="#c8ff00"
            strokeWidth="1.25"
          />
          <circle ref={svgDotCoreRef} r="2.5" fill="#eceef2" />
          <circle ref={svgTargetDotRef} r="2.5" fill="#c8ff00" />
        </g>
      </svg>

      {/* Top Row: Left [ INDEX ] Rail (Desktop) + Mobile Horizontal Index Strip */}
      <div className="relative z-20 flex items-start justify-between gap-4">
        {/* Desktop Vertical [ INDEX ] Rail */}
        <aside
          aria-label="Flagship project index"
          className="hidden md:block pointer-events-auto w-48 lg:w-56 xl:w-60 arch-panel p-3"
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-obsidian-700/80 font-mono text-[10px] uppercase tracking-[0.18em] text-alabaster-500">
            <span>[ INDEX ]</span>
            <span className="font-tabular text-steel-300">
              {activeProject.indexLabel} / 0{flagshipProjects.length}
            </span>
          </div>

          <div
            role="listbox"
            aria-label="Select flagship artifact"
            onKeyDown={handleRailKeyDown}
            className="flex flex-col gap-0.5"
          >
            {flagshipProjects.map((project) => {
              const isActive = project.artifactId === activeProject.artifactId;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => onSelectArtifact(project.artifactId)}
                  className={`group flex items-center justify-between gap-2 px-2.5 py-1.5 text-left font-mono text-[11px] uppercase tracking-[0.12em] border-l-2 transition-colors ${
                    isActive
                      ? 'border-signal bg-obsidian-800/90 text-alabaster-100'
                      : 'border-transparent text-alabaster-300 hover:bg-obsidian-800/50 hover:text-alabaster-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`font-tabular text-[10px] ${
                        isActive ? 'text-signal' : 'text-alabaster-500 group-hover:text-steel-300'
                      }`}
                    >
                      {project.indexLabel}
                    </span>
                    <span className="truncate">
                      {SHORT_TITLES[project.artifactId]}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                      isActive ? 'bg-signal' : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Subtle morph progress hairline */}
          <div className="mt-2.5 pt-2 border-t border-obsidian-700/70">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-alabaster-500 mb-1">
              <span>ARTIFACT MORPH</span>
              <span>↑ / ↓ KEYS</span>
            </div>
            <div className="h-[1.5px] w-full bg-obsidian-700/80 overflow-hidden">
              <div
                ref={morphBarRef}
                className="h-full bg-steel-300"
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </aside>

        {/* Mobile (< md) Horizontal Pill Index Strip */}
        <div
          role="listbox"
          aria-label="Select flagship artifact"
          onKeyDown={handleRailKeyDown}
          className="md:hidden pointer-events-auto flex w-full items-center gap-1.5 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          {flagshipProjects.map((project) => {
            const isActive = project.artifactId === activeProject.artifactId;
            return (
              <button
                key={project.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => onSelectArtifact(project.artifactId)}
                className={`shrink-0 inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'border-alabaster-300/60 bg-obsidian-800/95 text-alabaster-100'
                    : 'border-obsidian-700/80 bg-obsidian-950/85 text-alabaster-300'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-signal' : 'bg-obsidian-700'
                  }`}
                />
                <span className="font-tabular text-alabaster-500">
                  {project.indexLabel}
                </span>
                <span>{SHORT_TITLES[project.artifactId]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Floating Right Callout Card (anchored to SVG elbow leader line) */}
      <div
        ref={calloutBoxRef}
        className="hidden md:block pointer-events-auto absolute right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-[264px] lg:w-[300px] xl:w-[324px] arch-panel p-4 lg:p-5 select-text"
      >
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-signal"
        />

        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
          [ {activeProject.indexLabel} · {shortCategory} · {activeProject.year} ]
        </div>

        <h2 className="mt-2 font-display text-lg lg:text-xl font-semibold text-alabaster-100 leading-tight">
          {activeProject.title}
        </h2>

        <p className="mt-1.5 text-xs lg:text-[13px] text-alabaster-300 leading-relaxed">
          {activeProject.subtitle}
        </p>

        <div className="mt-3 pt-3 border-t border-obsidian-700/80 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
          <span className="text-alabaster-300 truncate">
            {activeProject.ownership}
          </span>
          <span className="shrink-0 text-alabaster-500">
            {activeProject.visibility}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspectProject(activeProject)}
            className="flex-1 inline-flex items-center justify-center gap-2 border border-alabaster-300/45 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-100 hover:border-signal hover:bg-obsidian-800 transition-colors"
          >
            <ArrowRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>INSPECT CASE STUDY</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center border border-obsidian-700 bg-obsidian-900 text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center border border-obsidian-700 bg-obsidian-900 text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Stack: Mobile Docked Callout + Identity Stamp + Live Telemetry */}
      <div className="relative z-20 mt-auto flex flex-col gap-2 sm:gap-3">
        {/* Mobile (< md) Docked Callout above bottom HUD bar */}
        <div className="md:hidden pointer-events-auto arch-panel px-3 py-2.5 select-text">
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.13em] text-steel-300">
            <span className="truncate">
              [ {activeProject.indexLabel} · {shortCategory} · {activeProject.year} ]
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
                className="flex h-6 w-6 items-center justify-center border border-obsidian-700 bg-obsidian-900 text-alabaster-300"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next project"
                className="flex h-6 w-6 items-center justify-center border border-obsidian-700 bg-obsidian-900 text-alabaster-300"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-1 flex items-end justify-between gap-2.5">
            <div className="min-w-0">
              <h2 className="font-display text-[15px] font-semibold text-alabaster-100 leading-tight truncate">
                {activeProject.title}
              </h2>
              <p className="mt-0.5 text-[11.5px] text-alabaster-300 leading-snug line-clamp-1">
                {activeProject.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className="shrink-0 inline-flex items-center gap-1 border border-alabaster-300/45 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-alabaster-100"
            >
              <span>INSPECT</span>
              <ArrowRight className="h-3 w-3 text-signal" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom HUD Bar: Identity Stamp (Left) + Live Telemetry (Right) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 pt-2 sm:pt-3 border-t border-obsidian-700/60">
          {/* Bottom-left Identity Stamp */}
          <div className="pointer-events-auto select-text max-w-xl bg-obsidian-950/75 backdrop-blur-md border border-obsidian-700/80 px-3 py-2.5 sm:px-4 sm:py-3.5">
            <div className="flex items-center gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-alabaster-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
              </span>
              <span>AVAILABLE · PHNOM PENH, KH</span>
            </div>

            <h1 className="mt-1 sm:mt-2 font-display text-xl sm:text-3xl lg:text-[2.1rem] font-semibold tracking-tight text-alabaster-100 leading-[1.06]">
              {profile.name.toUpperCase()}
            </h1>

            <p className="mt-0.5 sm:mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.13em] text-steel-300">
              {profile.role.toUpperCase()}
            </p>

            <p className="hidden sm:block mt-1.5 text-xs sm:text-[13px] text-alabaster-300 leading-relaxed">
              {profile.headline}
            </p>

            <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="inline-flex items-center gap-1.5 border border-alabaster-300/50 bg-obsidian-900 px-2.5 sm:px-3 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal hover:bg-obsidian-800 transition-colors"
              >
                <span>EXPLORE WORKS</span>
                <ArrowDown className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900/90 px-2.5 sm:px-3 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
                <span>PRINT CV</span>
              </button>
            </div>
          </div>

          {/* Bottom-right Live Telemetry & Real-time Phnom Penh ICT Clock */}
          <div className="pointer-events-auto flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 sm:gap-1 bg-obsidian-950/75 backdrop-blur-md border border-obsidian-700/80 px-3 py-1.5 sm:px-3.5 sm:py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em]">
            <div className="flex items-center gap-2 sm:gap-3 text-alabaster-300">
              <span
                ref={coordsTextRef}
                className="font-tabular text-alabaster-100"
              >
                X 0.500 · Y 0.500
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-obsidian-700">
                |
              </span>
              <span className="hidden sm:inline text-alabaster-500">
                {liteMode ? 'LITE MODE' : 'WEBGL STUDIO'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 text-steel-300 font-tabular">
              <span>{phnomPenhTime}</span>
              <span className="text-alabaster-500">
                <span className="sm:hidden">ICT +7</span>
                <span className="hidden sm:inline">PHNOM PENH, KH (UTC+7)</span>
              </span>
            </div>

            {!liteMode && (
              <div className="hidden lg:block text-[9.5px] uppercase tracking-[0.16em] text-alabaster-500 mt-0.5">
                DRAG STAGE TO ORBIT · CLICK INDEX TO MORPH
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
