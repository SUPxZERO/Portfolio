import { skillGroups } from '../../data/skills';

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative z-10 pointer-events-auto border-t border-obsidian-700/70 bg-obsidian-900/92 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-obsidian-700/80">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              [ 03 // TECHNICAL CAPABILITY MATRIX ]
            </div>
            <h2
              id="stack-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-alabaster-100 leading-[1.06]"
            >
              Systems Stack &amp; Tooling
            </h2>
            <p className="mt-3 text-sm sm:text-base text-alabaster-300 leading-relaxed">
              Verified production languages, databases, WebGL/motion engines,
              cloud workflows, and bilingual Khmer/Latin design-system standards.
            </p>
          </div>

          <span className="font-mono font-tabular text-xs uppercase tracking-[0.14em] text-alabaster-500">
            04 ARCHITECTURAL DOMAINS
          </span>
        </div>

        {/* Clean 2x2 Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="flex flex-col border border-obsidian-700/90 bg-obsidian-850/85 p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-obsidian-700/80">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.16em] text-steel-300">
                    [ {group.indexLabel} // DOMAIN ]
                  </div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-alabaster-100 leading-tight">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-alabaster-300 leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>
                <span className="shrink-0 border border-obsidian-700 bg-obsidian-950 px-2.5 py-1 font-mono font-tabular text-[11px] text-alabaster-300">
                  {String(group.skills.length).padStart(2, '0')}
                </span>
              </div>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="border border-obsidian-700/75 bg-obsidian-900/85 px-3 py-2.5 hover:border-steel-500/60 transition-colors"
                  >
                    <div className="font-mono text-xs font-medium text-alabaster-100 leading-snug">
                      {skill.name}
                    </div>
                    {skill.detail && (
                      <div className="mt-1 text-[11.5px] text-alabaster-500 leading-snug">
                        {skill.detail}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
