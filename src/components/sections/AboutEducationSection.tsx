import { Award } from 'lucide-react';
import profileImage from '../../assets/profileimage.jpg';
import { achievements, education } from '../../data/education';
import { profile } from '../../data/profile';

export function AboutEducationSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 pointer-events-auto border-t border-obsidian-700/70 bg-obsidian-950/94 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-obsidian-700/80">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-steel-300">
            [ 04 // ARCHITECTURAL DOSSIER &amp; ACADEMIC RECORD ]
          </div>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-alabaster-100 leading-[1.06]"
          >
            Engineering Thesis, Education &amp; Honors
          </h2>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Credential Card, Thesis, Principles, Stats & Languages */}
          <div className="lg:col-span-7 space-y-8">
            {/* Compact Architectural Credential Card with Monochrome Editorial Portrait */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border border-obsidian-700/90 bg-obsidian-850/85 p-5">
              <div className="relative shrink-0 overflow-hidden border border-obsidian-700 bg-obsidian-950 w-24 h-28 sm:w-28 sm:h-32">
                <img
                  src={profileImage}
                  alt="Seng Sok Ang — Full-Stack Systems Architect"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_22%] grayscale contrast-110 brightness-95"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-2 w-2 bg-signal"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-steel-300">
                  DOSSIER // {profile.monogram}-2026
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-alabaster-100">
                  {profile.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-alabaster-300">
                  {profile.role}
                </p>
                <div className="mt-3 pt-3 border-t border-obsidian-700/80 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-alabaster-500">
                  <span>{profile.location}</span>
                  <span>{profile.coordinates}</span>
                  <span>{profile.timezone}</span>
                </div>
              </div>
            </div>

            {/* Grounded Engineering Thesis & Bio */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-alabaster-100 leading-relaxed font-normal">
                {profile.thesis}
              </p>
              <p className="text-sm sm:text-[15px] text-alabaster-300 leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* 3 Engineering Principles */}
            <div className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-steel-300">
                OPERATING PRINCIPLES
              </div>
              <div className="divide-y divide-obsidian-700/80 border border-obsidian-700/85 bg-obsidian-850/75">
                {profile.principles.map((principle) => (
                  <div
                    key={principle.index}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 p-4 sm:p-5"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="font-mono font-tabular text-xs text-signal">
                        {principle.index}
                      </span>
                      <h4 className="font-display text-sm sm:text-base font-semibold text-alabaster-100">
                        {principle.title}
                      </h4>
                    </div>
                    <p className="sm:col-span-8 text-sm text-alabaster-300 leading-relaxed">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-obsidian-700/85 bg-obsidian-900/90 p-4"
                >
                  <div className="font-mono font-tabular text-2xl font-semibold text-alabaster-100">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300">
                    {stat.label}
                  </div>
                  <p className="mt-1.5 text-[11px] text-alabaster-500 leading-snug">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Languages Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-obsidian-700/85 bg-obsidian-850/70 px-4 py-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-alabaster-500">
                LANGUAGES
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {profile.languages.map((lang) => (
                  <span
                    key={lang.code}
                    className="inline-flex items-center gap-2 border border-obsidian-700 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-alabaster-100"
                  >
                    <span className="text-steel-300">{lang.code}</span>
                    <span>{lang.name}</span>
                    <span className="text-alabaster-500">· {lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education Timeline & National STEM Gold Medal Card */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education Timeline */}
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-steel-300 mb-5">
                ACADEMIC TIMELINE
              </div>

              <ol className="relative space-y-6 border-l border-obsidian-700 pl-6">
                {education.map((item) => {
                  const isCurrent = item.status === 'In Progress';
                  return (
                    <li key={item.id} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 border ${
                          isCurrent
                            ? 'border-signal bg-signal'
                            : 'border-steel-500 bg-obsidian-950'
                        }`}
                      />

                      <div className="border border-obsidian-700/85 bg-obsidian-850/80 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                          <span className="font-tabular text-steel-300">
                            {item.startDate} — {item.endDate}
                          </span>
                          <span
                            className={`border px-2 py-0.5 text-[10px] ${
                              isCurrent
                                ? 'border-signal/50 text-signal bg-obsidian-950'
                                : 'border-obsidian-700 text-alabaster-500 bg-obsidian-900'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-semibold text-alabaster-100 leading-snug">
                          {item.institution}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-alabaster-300">
                          {item.degree} · {item.field}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-alabaster-500">
                          {item.location}
                        </p>
                        <p className="mt-3 text-sm text-alabaster-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* National STEM Gold Medal Recognition Card */}
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-steel-300 mb-4">
                NATIONAL RECOGNITION
              </div>

              {achievements.map((award) => (
                <article
                  key={award.id}
                  className="relative border border-obsidian-700 bg-obsidian-850 p-6"
                >
                  {/* Crisp #c8ff00 signal corner marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-signal"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 border border-signal/50 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {award.award} · {award.year}
                      </span>
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-alabaster-500">
                      {award.organization}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-alabaster-100 leading-snug">
                    {award.title}
                  </h3>
                  <div className="mt-1.5 font-mono text-xs text-steel-300">
                    TRACK // {award.theme}
                  </div>
                  <p className="mt-3 text-sm text-alabaster-300 leading-relaxed">
                    {award.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
