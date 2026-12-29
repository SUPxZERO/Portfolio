import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { achievements, education } from '../../data/education';
import { experiences } from '../../data/experience';
import { profile } from '../../data/profile';
import { flagshipProjects } from '../../data/projects';
import { skillGroups } from '../../data/skills';

export interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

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

  if (!isOpen) return null;

  return (
    <div
      data-print-modal-wrapper="cv"
      className="fixed inset-0 z-50 flex flex-col bg-obsidian-950/88 backdrop-blur-md p-2 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-document-title"
      onClick={onClose}
    >
      {/* Non-printing Toolbar */}
      <div
        data-print-hide="true"
        onClick={(event) => event.stopPropagation()}
        className="mx-auto mb-3 flex w-full max-w-[840px] flex-wrap items-center justify-between gap-3 border border-obsidian-700 bg-obsidian-950 px-4 py-3"
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-alabaster-100">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
          <span>CURRICULUM VITAE // A4 PRINT SHEET</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-alabaster-300/50 bg-obsidian-900 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal hover:bg-obsidian-800 transition-colors"
          >
            <Printer className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>PRINT / SAVE PDF</span>
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close Curriculum Vitae"
            className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
          >
            <span>CLOSE</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Printable A4 Engineering CV Document */}
      <article
        data-print-root="cv"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        className="mx-auto w-full max-w-[840px] border border-obsidian-700 bg-obsidian-900 p-6 sm:p-10 text-alabaster-100 shadow-2xl space-y-6"
      >
        {/* Document Header */}
        <header
          data-print-section="true"
          className="border-b border-obsidian-700 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h2
              id="cv-document-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-alabaster-100"
            >
              {profile.name}
            </h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-steel-300">
              {profile.role}
            </p>
          </div>

          <div
            data-print-muted="true"
            className="space-y-0.5 font-mono text-[11px] sm:text-right text-alabaster-300"
          >
            <div>{profile.location}</div>
            <div>
              <a href={`mailto:${profile.email}`} className="hover:underline">
                {profile.email}
              </a>
            </div>
            <div>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
                {profile.phone}
              </a>
            </div>
            <div>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                github.com/SUPxZERO
              </a>
            </div>
          </div>
        </header>

        {/* Engineering Profile Summary */}
        <section data-print-section="true" className="space-y-2">
          <h3
            data-print-muted="true"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
          >
            01 // ENGINEERING PROFILE
          </h3>
          <p className="text-xs sm:text-[13px] text-alabaster-300 leading-relaxed">
            {profile.bio} {profile.thesis}
          </p>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h3
            data-print-muted="true"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
          >
            02 // EXPERIENCE
          </h3>

          <div className="space-y-5">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                data-print-section="true"
                className="space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h4 className="font-display text-base font-semibold text-alabaster-100">
                      {exp.role} — {exp.company}
                    </h4>
                  </div>
                  <div
                    data-print-muted="true"
                    className="font-mono text-[11px] text-alabaster-300 shrink-0"
                  >
                    {exp.periodLabel} · {exp.location}
                  </div>
                </div>

                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-[13px] text-alabaster-300 leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Flagship Systems */}
        <section data-print-section="true" className="space-y-3">
          <h3
            data-print-muted="true"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
          >
            03 // FLAGSHIP SYSTEMS &amp; ARCHITECTURES
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {flagshipProjects.map((project) => (
              <div
                key={project.id}
                className="border border-obsidian-700/80 p-3 space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-alabaster-100">
                    {project.indexLabel}. {project.title}
                  </h4>
                  <span
                    data-print-muted="true"
                    className="font-mono text-[10px] text-alabaster-500 shrink-0"
                  >
                    {project.year}
                  </span>
                </div>
                <div
                  data-print-muted="true"
                  className="font-mono text-[10px] uppercase tracking-wider text-steel-300"
                >
                  {project.ownership} · {project.visibility}
                </div>
                <p className="text-[11.5px] text-alabaster-300 leading-snug">
                  {project.summary}
                </p>
                <div className="pt-1 flex flex-wrap gap-1">
                  {project.metrics.slice(0, 2).map((m) => (
                    <span
                      key={m.label}
                      data-print-badge="true"
                      className="border border-obsidian-700 bg-obsidian-950 px-1.5 py-0.5 font-mono font-tabular text-[9.5px] text-alabaster-300"
                    >
                      {m.value}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section data-print-section="true" className="space-y-3">
          <h3
            data-print-muted="true"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
          >
            04 // TECHNICAL STACK
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skillGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-alabaster-100">
                  {group.indexLabel} · {group.title}
                </div>
                <p className="text-xs text-alabaster-300 leading-relaxed">
                  {group.skills.map((skill) => skill.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education, Honors & Languages */}
        <div
          data-print-section="true"
          className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-1"
        >
          <section className="sm:col-span-7 space-y-2.5">
            <h3
              data-print-muted="true"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
            >
              05 // EDUCATION
            </h3>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-alabaster-100">
                      {edu.institution}
                    </h4>
                    <span
                      data-print-muted="true"
                      className="font-mono text-[10px] text-alabaster-500 shrink-0"
                    >
                      {edu.startDate} — {edu.endDate}
                    </span>
                  </div>
                  <div
                    data-print-muted="true"
                    className="font-mono text-[11px] text-steel-300"
                  >
                    {edu.degree} in {edu.field} ({edu.status})
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="sm:col-span-5 space-y-3">
            <div>
              <h3
                data-print-muted="true"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
              >
                06 // RECOGNITION
              </h3>
              {achievements.map((item) => (
                <div key={item.id} className="mt-2 space-y-0.5">
                  <div className="font-display text-sm font-semibold text-alabaster-100">
                    {item.award} ({item.year})
                  </div>
                  <div
                    data-print-muted="true"
                    className="font-mono text-[10.5px] text-steel-300"
                  >
                    {item.title}
                  </div>
                  <p className="text-[11.5px] text-alabaster-300 leading-snug">
                    {item.theme} · {item.organization}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3
                data-print-muted="true"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 border-b border-obsidian-700/80 pb-1.5"
              >
                07 // LANGUAGES
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {profile.languages.map((lang) => (
                  <span
                    key={lang.code}
                    data-print-badge="true"
                    className="border border-obsidian-700 bg-obsidian-950 px-2 py-0.5 font-mono text-[10.5px] text-alabaster-300"
                  >
                    {lang.name} ({lang.level})
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
