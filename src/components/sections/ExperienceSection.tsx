import { experiences } from '../../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 pointer-events-auto border-t border-obsidian-700/70 bg-obsidian-950/94 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-obsidian-700/80">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
              [ 02 // ENGINEERING LEDGER ]
            </div>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-alabaster-100 leading-[1.06]"
            >
              Commercial &amp; Institutional Experience
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-alabaster-500">
            PRODUCTION DELIVERY · PHNOM PENH, CAMBODIA
          </p>
        </div>

        {/* Asymmetric 2-Column Architectural Ledger */}
        <div className="divide-y divide-obsidian-700/80">
          {experiences.map((item, idx) => (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 first:pt-10 last:pb-0"
            >
              {/* Left Sticky Rail: Date, Org, Location & Type */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em]">
                  <span className="font-tabular text-signal">
                    0{idx + 1}
                  </span>
                  <span className="text-obsidian-700">/</span>
                  <span className="text-steel-300">{item.periodLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-alabaster-100 leading-tight">
                  {item.company}
                </h3>

                <div className="mt-2 font-mono text-xs text-alabaster-500">
                  {item.location}
                </div>

                <div className="mt-4 inline-flex items-center gap-2 border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-alabaster-300">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0 ? 'bg-signal' : 'bg-steel-500'
                    }`}
                  />
                  <span>{item.type}</span>
                </div>
              </div>

              {/* Right Column: Role, Summary, Delivered Impact & Stack */}
              <div className="lg:col-span-8">
                <div className="border border-obsidian-700/80 bg-obsidian-850/80 p-6 sm:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
                    ROLE // DELIVERED IMPACT
                  </div>

                  <h4 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-alabaster-100">
                    {item.role}
                  </h4>

                  <p className="mt-3 text-sm sm:text-[15px] text-alabaster-300 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Numbered Highlights */}
                  <ul className="mt-6 space-y-3.5 border-t border-obsidian-700/80 pt-6">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3.5 text-sm text-alabaster-300 leading-relaxed"
                      >
                        <span className="mt-0.5 font-mono font-tabular text-[11px] text-steel-500 shrink-0">
                          {String(hIdx + 1).padStart(2, '0')}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Badges */}
                  <div className="mt-6 pt-5 border-t border-obsidian-700/80 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-obsidian-700 bg-obsidian-950/90 px-2.5 py-1 font-mono text-[11px] text-alabaster-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
