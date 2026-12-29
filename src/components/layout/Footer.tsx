import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';

export interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenCv: () => void;
}

const FOOTER_LINKS = [
  { id: 'studio', label: 'STUDIO' },
  { id: 'works', label: 'WORKS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'stack', label: 'STACK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export function Footer({ onNavigate, onOpenCv }: FooterProps) {
  return (
    <footer
      data-print-hide="true"
      className="relative z-10 border-t border-obsidian-700/80 bg-obsidian-950/96 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Identity & Coordinates */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-5 w-5 items-center justify-center border border-obsidian-700 bg-obsidian-900 font-display text-[10px] font-semibold text-alabaster-100">
                {profile.monogram}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-alabaster-100">
                {profile.name}
              </span>
              <span className="font-mono text-[11px] text-alabaster-500">
                // 2026
              </span>
            </div>
            <p className="font-mono text-[11px] tracking-wider text-alabaster-500">
              {profile.location.toUpperCase()} · {profile.coordinates} · {profile.timezone}
            </p>
          </div>

          {/* Quick Directory Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="text-alabaster-300 hover:text-alabaster-100 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenCv}
              className="text-steel-300 hover:text-alabaster-100 transition-colors"
            >
              CV
            </button>
          </nav>

          {/* GitHub & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-obsidian-700 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
            >
              <span>{profile.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('studio')}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
