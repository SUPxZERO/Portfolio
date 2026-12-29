import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Check,
  Github,
  Lock,
  X,
} from 'lucide-react';
import type { ArtifactShapeId, FlagshipProject } from '../../data/types';
import { ProjectSchematic } from './ProjectSchematic';

export interface CaseStudyModalProps {
  project: FlagshipProject | null;
  isStaged: boolean;
  onClose: () => void;
  onStageIn3D: (artifactId: ArtifactShapeId) => void;
}

export function CaseStudyModal({
  project,
  isStaged,
  onClose,
  onStageIn3D,
}: CaseStudyModalProps) {
  const [mediaView, setMediaView] = useState<'primary' | 'secondary'>('primary');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const isOpen = project !== null;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setMediaView('primary');
  }, [project?.id]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  if (!project) return null;

  const hasSecondaryImage = Boolean(project.secondaryImageUrl);
  const displayedImage =
    mediaView === 'secondary' && project.secondaryImageUrl
      ? project.secondaryImageUrl
      : project.imageUrl;

  const hasPublicLinks = Boolean(
    project.githubUrl || project.secondaryGithubUrl || project.liveUrl,
  );

  return (
    <div
      data-print-hide="true"
      className="fixed inset-0 z-50 flex items-center justify-end sm:p-4 lg:p-6 bg-obsidian-950/82 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="relative flex h-full w-full max-w-4xl flex-col border border-obsidian-700 bg-obsidian-900 shadow-2xl overflow-hidden"
      >
        {/* Top Sticky Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-700 bg-obsidian-950 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-1.5 text-alabaster-100">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-signal"
              />
              <span>
                CASE STUDY // {project.indexLabel} · {project.year}
              </span>
            </span>
            <span className="text-obsidian-700">|</span>
            <span className="text-steel-300">{project.ownership}</span>
            <span className="border border-obsidian-700 bg-obsidian-900 px-2 py-0.5 text-[10px] text-alabaster-300">
              {project.visibility}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onStageIn3D(project.artifactId)}
              className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
            >
              <Box className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
              <span>{isStaged ? 'STAGED IN 3D' : 'STAGE IN 3D'}</span>
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-100 hover:border-signal transition-colors"
            >
              <span>ESC</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Content */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 space-y-8"
        >
          {/* Title Block */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-steel-300">
              {project.category}
            </p>
            <h2
              id="case-study-title"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-alabaster-100 leading-tight"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-steel-300">{project.subtitle}</p>
            <p className="mt-4 text-sm sm:text-[15px] text-alabaster-300 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Primary / Secondary Visual Frame or CAD Schematic */}
          <div>
            {hasSecondaryImage && (
              <div
                role="tablist"
                aria-label="Project visual views"
                className="mb-3 flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaView === 'primary'}
                  onClick={() => setMediaView('primary')}
                  className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    mediaView === 'primary'
                      ? 'border-alabaster-300/60 bg-obsidian-800 text-alabaster-100'
                      : 'border-obsidian-700 bg-obsidian-950 text-alabaster-300 hover:text-alabaster-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      mediaView === 'primary' ? 'bg-signal' : 'bg-obsidian-700'
                    }`}
                  />
                  01 // INTERFACE CAPTURE
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaView === 'secondary'}
                  onClick={() => setMediaView('secondary')}
                  className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    mediaView === 'secondary'
                      ? 'border-alabaster-300/60 bg-obsidian-800 text-alabaster-100'
                      : 'border-obsidian-700 bg-obsidian-950 text-alabaster-300 hover:text-alabaster-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      mediaView === 'secondary' ? 'bg-signal' : 'bg-obsidian-700'
                    }`}
                  />
                  02 // ARCHITECTURE TOPOLOGY
                </button>
              </div>
            )}

            <div className="aspect-[16/10] w-full overflow-hidden border border-obsidian-700 bg-obsidian-950">
              {displayedImage ? (
                <img
                  src={displayedImage}
                  alt={
                    mediaView === 'secondary'
                      ? `${project.title} — System deployment topology`
                      : `${project.title} — Primary interface`
                  }
                  className="h-full w-full object-contain bg-obsidian-950"
                />
              ) : project.schematicType ? (
                <ProjectSchematic type={project.schematicType} />
              ) : null}
            </div>
          </div>

          {/* Verified KPI Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border border-obsidian-700/90 bg-obsidian-850 p-3.5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster-500">
                  {metric.label}
                </div>
                <div className="mt-1.5 font-mono font-tabular text-sm font-medium text-alabaster-100">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          {/* 01 // Problem Statement */}
          <section className="border-t border-obsidian-700/80 pt-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              01 // PROBLEM STATEMENT
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-alabaster-300 leading-relaxed">
              {project.problem}
            </p>
          </section>

          {/* 02 // System Architecture Checklist */}
          <section className="border-t border-obsidian-700/80 pt-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              02 // SYSTEM ARCHITECTURE
            </h3>
            <ul className="mt-4 space-y-3">
              {project.architecture.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border border-obsidian-700/70 bg-obsidian-850/70 p-3.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-obsidian-700 bg-obsidian-950 font-mono font-tabular text-[10px] text-signal">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-alabaster-300 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* 03 // Verified Outcome */}
          <section className="border-t border-obsidian-700/80 pt-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              03 // VERIFIED OUTCOME
            </h3>
            <div className="mt-3 flex items-start gap-3 border border-obsidian-700 bg-obsidian-850 p-4">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                aria-hidden="true"
              />
              <p className="text-sm sm:text-[15px] text-alabaster-100 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </section>

          {/* 04 // Complete Technology Stack */}
          <section className="border-t border-obsidian-700/80 pt-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              04 // COMPLETE STACK
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-obsidian-700 bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-alabaster-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Repository Links or Honest Commercial Boundary Notice */}
          <section className="border-t border-obsidian-700/80 pt-6 pb-2">
            {hasPublicLinks ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-alabaster-300/50 bg-obsidian-950 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>PRIMARY REPOSITORY</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  </a>
                )}
                {project.secondaryGithubUrl && (
                  <a
                    href={project.secondaryGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-obsidian-700 bg-obsidian-950 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{project.secondaryGithubLabel ?? 'SECONDARY REPO'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-obsidian-700 bg-obsidian-950 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
                  >
                    <span>LIVE DEPLOYMENT</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-3 border border-obsidian-700 bg-obsidian-950/90 p-4">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-steel-300"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-alabaster-100">
                    COMMERCIAL BOUNDARY // PROPRIETARY DEPLOYMENT
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-alabaster-300 leading-relaxed">
                    Source repositories and client operational ledgers for this build
                    are private under commercial engagement with JL Enterprise / Bayon
                    Solution. Architectural topology, schema scale, and engineering
                    outcomes above reflect verified direct contributions.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
