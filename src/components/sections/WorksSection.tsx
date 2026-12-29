import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Github,
  Lock,
} from 'lucide-react';
import { archiveProjects, flagshipProjects } from '../../data/projects';
import type { ArtifactShapeId, FlagshipProject } from '../../data/types';
import { ProjectSchematic } from '../ui/ProjectSchematic';

export interface WorksSectionProps {
  activeArtifact: ArtifactShapeId;
  onStageProject: (artifactId: ArtifactShapeId) => void;
  onInspectProject: (project: FlagshipProject) => void;
}

type CategoryFilterId = 'all' | 'systems-saas' | 'pos-finops' | 'design-motion';

const FILTER_BUCKETS: Record<
  Exclude<CategoryFilterId, 'all'>,
  ReadonlyArray<ArtifactShapeId>
> = {
  'systems-saas': ['nexhr', 'chamnong', 'marketing-hub'],
  'pos-finops': ['hyper-pos', 'sepakam-jl'],
  'design-motion': ['bayon-solution', 'motion-pipelines'],
};

const FILTER_TABS: ReadonlyArray<{ id: CategoryFilterId; label: string }> = [
  { id: 'all', label: 'ALL' },
  { id: 'systems-saas', label: 'SYSTEMS & SAAS' },
  { id: 'pos-finops', label: 'POS & FINOPS' },
  { id: 'design-motion', label: 'DESIGN & MOTION' },
];

export function WorksSection({
  activeArtifact,
  onStageProject,
  onInspectProject,
}: WorksSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilterId>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return flagshipProjects;
    const allowed = FILTER_BUCKETS[activeFilter];
    return flagshipProjects.filter((project) =>
      allowed.includes(project.artifactId),
    );
  }, [activeFilter]);

  const getFilterCount = (filterId: CategoryFilterId): number => {
    if (filterId === 'all') return flagshipProjects.length;
    return FILTER_BUCKETS[filterId].length;
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative z-10 pointer-events-auto border-t border-obsidian-700/70 bg-obsidian-900/92 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Bar */}
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between pb-10 border-b border-obsidian-700/80">
          <div className="max-w-xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              [ 01 // SELECTED SYSTEMS ]
            </div>
            <h2
              id="works-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-alabaster-100 leading-[1.06]"
            >
              Flagship Systems &amp; Architectures
            </h2>
            <p className="mt-3 text-sm sm:text-base text-alabaster-300 leading-relaxed">
              Seven production-grade architectures across multi-tenant HRIS, offline
              dual-currency POS/ERP, internal FinOps, encrypted automation, and
              deterministic 60fps motion — with explicit solo vs. collaborative
              ownership boundaries.
            </p>
          </div>

          {/* Filter Tabs — guaranteed single crisp horizontal row on md+ / desktop */}
          <div
            role="tablist"
            aria-label="Filter flagship works by domain"
            className="flex flex-wrap md:flex-nowrap items-center gap-2 shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              const count = String(getFilterCount(tab.id)).padStart(2, '0');
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 border px-2.5 xl:px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isSelected
                      ? 'border-alabaster-300/60 bg-obsidian-800 text-alabaster-100'
                      : 'border-obsidian-700 bg-obsidian-950/70 text-alabaster-300 hover:border-obsidian-700 hover:bg-obsidian-850 hover:text-alabaster-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isSelected ? 'bg-signal' : 'bg-obsidian-700'
                    }`}
                  />
                  <span>{tab.label}</span>
                  <span className="font-tabular text-[10px] text-alabaster-500">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => {
            const isStaged = activeArtifact === project.artifactId;
            const isFeaturedLead = activeFilter === 'all' && index === 0;
            const visibleTags = project.techStack.slice(0, 5);
            const remainingTags = Math.max(0, project.techStack.length - 5);

            return (
              <article
                key={project.id}
                className={`group flex flex-col border bg-obsidian-850/90 transition-colors ${
                  isStaged
                    ? 'border-alabaster-300/55'
                    : 'border-obsidian-700/90 hover:border-steel-500/70'
                } ${isFeaturedLead ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''}`}
              >
                {/* Visual Frame (Crisp Full-Color WebP or Technical CAD Schematic) */}
                <div
                  className={`relative overflow-hidden bg-obsidian-950 border-b border-obsidian-700/80 ${
                    isFeaturedLead
                      ? 'lg:col-span-7 lg:border-b-0 lg:border-r aspect-[16/10] lg:aspect-auto lg:min-h-[360px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : project.schematicType ? (
                    <ProjectSchematic type={project.schematicType} />
                  ) : null}

                  {/* Top-left Index & Staged Indicator */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-950/90 backdrop-blur-sm px-2.5 py-1 font-mono font-tabular text-[11px] font-medium text-alabaster-100">
                      {isStaged && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-signal"
                        />
                      )}
                      <span>{project.indexLabel}</span>
                      <span className="text-alabaster-500">/ {project.year}</span>
                    </span>

                    {isStaged && (
                      <span className="border border-signal/50 bg-obsidian-950/90 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                        STAGED IN 3D
                      </span>
                    )}
                  </div>

                  {/* Top-right Visibility Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-950/90 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel-300">
                      {project.visibility === 'Private / Commercial' && (
                        <Lock className="h-3 w-3 text-alabaster-500" aria-hidden="true" />
                      )}
                      <span>{project.visibility}</span>
                    </span>
                  </div>
                </div>

                {/* Architectural Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isFeaturedLead ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    {/* Ownership & Category */}
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-steel-300">{project.ownership}</span>
                      <span className="text-alabaster-500">{project.category}</span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold text-alabaster-100 leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-steel-300 leading-snug">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-alabaster-300 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>

                    {/* Verified Top Metrics Strip */}
                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-obsidian-700/80 py-3">
                      {project.metrics.slice(0, 3).map((metric) => (
                        <div key={metric.label} className="min-w-0">
                          <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-alabaster-500 truncate">
                            {metric.label}
                          </div>
                          <div className="mt-1 font-mono font-tabular text-xs font-medium text-alabaster-100 truncate">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Top 5 Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {visibleTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-obsidian-700/90 bg-obsidian-900/90 px-2 py-0.5 font-mono text-[10.5px] text-alabaster-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {remainingTags > 0 && (
                        <span className="border border-obsidian-700/60 bg-obsidian-950/70 px-2 py-0.5 font-mono font-tabular text-[10.5px] text-alabaster-500">
                          +{remainingTags}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Row */}
                  <div className="mt-6 pt-4 border-t border-obsidian-700/70 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStageProject(project.artifactId)}
                      className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
                    >
                      <Box className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
                      <span>{isStaged ? 'VIEW IN 3D' : 'STAGE IN 3D'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-2 border border-alabaster-300/45 bg-obsidian-900 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-100 hover:border-signal hover:bg-obsidian-800 transition-colors"
                    >
                      <span>CASE STUDY</span>
                      <ArrowRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Earlier Works Archive Ledger (A1 - A3) */}
        <div className="mt-16 pt-12 border-t border-obsidian-700/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
                [ ARCHIVE // EARLIER &amp; EXPERIMENTAL BUILDS ]
              </div>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-alabaster-100">
                Foundational Releases &amp; Experiments
              </h3>
            </div>
            <span className="font-mono font-tabular text-xs uppercase tracking-[0.14em] text-alabaster-500">
              03 VERIFIED REPOSITORIES
            </span>
          </div>

          <div className="divide-y divide-obsidian-700/80 border border-obsidian-700/80 bg-obsidian-850/75">
            {archiveProjects.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 sm:p-5 items-center hover:bg-obsidian-800/40 transition-colors"
              >
                {/* Compact 16:10 Thumbnail or Schematic */}
                <div className="md:col-span-3 aspect-[16/10] overflow-hidden border border-obsidian-700/80 bg-obsidian-950">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : item.schematicType ? (
                    <ProjectSchematic type={item.schematicType} compact />
                  ) : null}
                </div>

                {/* Details */}
                <div className="md:col-span-6 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                    <span className="font-tabular text-signal">
                      {item.indexLabel}
                    </span>
                    <span className="text-alabaster-500">·</span>
                    <span className="text-steel-300">{item.category}</span>
                    <span className="text-alabaster-500">·</span>
                    <span className="font-tabular text-alabaster-500">
                      {item.year}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-alabaster-100">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-alabaster-300 leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-obsidian-700/80 bg-obsidian-900/90 px-2 py-0.5 font-mono text-[10px] text-alabaster-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verified External Links */}
                <div className="md:col-span-3 flex flex-wrap md:flex-col md:items-end justify-start gap-2">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-alabaster-300/45 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-100 hover:border-signal transition-colors"
                    >
                      <span>LIVE SITE</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>SOURCE REPO</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
