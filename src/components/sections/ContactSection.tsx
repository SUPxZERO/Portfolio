import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { profile } from '../../data/profile';

export interface ContactSectionProps {
  onOpenCv: () => void;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
    }

    window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 pointer-events-auto border-t border-obsidian-700/70 bg-obsidian-900/95 backdrop-blur-md py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Closing Architectural CTA Banner */}
        <div className="border border-obsidian-700 bg-obsidian-850/90 p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-alabaster-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
                </span>
                <span>{profile.availability.status}</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-alabaster-100 leading-[1.04]"
              >
                OPEN FOR FULL-STACK &amp; SYSTEMS ENGINEERING
              </h2>

              <p className="mt-4 text-sm sm:text-base text-alabaster-300 leading-relaxed max-w-2xl">
                {profile.availability.note}
              </p>

              <div className="mt-5 inline-flex flex-wrap items-center gap-3 font-mono text-xs text-alabaster-500">
                <span className="inline-flex items-center gap-1.5 text-steel-300">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.location}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular">{profile.coordinates}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.timezone}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 border border-alabaster-300/50 bg-obsidian-950 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-alabaster-100 hover:border-signal hover:bg-obsidian-800 transition-colors"
              >
                <FileText className="h-4 w-4 text-signal" aria-hidden="true" />
                <span>OPEN PRINTABLE CV</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Crisp Direct Channel Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Email Card with Copy + Mailto */}
          <div className="flex flex-col justify-between border border-obsidian-700/90 bg-obsidian-850/80 p-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
                <span>01 // DIRECT EMAIL</span>
                <Mail className="h-4 w-4 text-steel-500" aria-hidden="true" />
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="mt-4 block break-all font-mono text-sm sm:text-[15px] font-medium text-alabaster-100 hover:text-signal transition-colors"
              >
                {profile.email}
              </a>
              <p className="mt-2 text-xs text-alabaster-500">
                Architecture briefs, full-stack roles, and technical consulting.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-obsidian-700/80 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                    <span className="text-signal">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-1 border border-obsidian-700 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-300 hover:border-alabaster-300/60 hover:text-alabaster-100 transition-colors"
              >
                <span>SEND</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="flex flex-col justify-between border border-obsidian-700/90 bg-obsidian-850/80 p-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
                <span>02 // GITHUB</span>
                <Github className="h-4 w-4 text-steel-500" aria-hidden="true" />
              </div>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block font-mono text-base font-medium text-alabaster-100 hover:text-signal transition-colors"
              >
                {profile.handle}
              </a>
              <p className="mt-2 text-xs text-alabaster-500">
                Public systems repositories: NEXHR, Chamnong, Bayon Solution,
                Mart 2500, Myboo, and Web_Radar.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-obsidian-700/80">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between border border-obsidian-700 bg-obsidian-900 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
              >
                <span>OPEN GITHUB PROFILE</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="flex flex-col justify-between border border-obsidian-700/90 bg-obsidian-850/80 p-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-steel-300">
                <span>03 // DIRECT LINE</span>
                <Phone className="h-4 w-4 text-steel-500" aria-hidden="true" />
              </div>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="mt-4 block font-mono font-tabular text-base font-medium text-alabaster-100 hover:text-signal transition-colors"
              >
                {profile.phone}
              </a>
              <p className="mt-2 text-xs text-alabaster-500">
                Available during Phnom Penh business hours ({profile.timezone}).
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-obsidian-700/80">
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="w-full inline-flex items-center justify-between border border-obsidian-700 bg-obsidian-900 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal transition-colors"
              >
                <span>CALL / DIRECT LINE</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
