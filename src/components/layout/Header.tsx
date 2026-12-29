import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';

export interface HeaderProps {
  activeSection: string;
  liteMode: boolean;
  webglSupported: boolean;
  onToggleLiteMode: () => void;
  onOpenCv: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'studio', label: 'STUDIO' },
  { id: 'works', label: 'WORKS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'stack', label: 'STACK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export function Header({
  activeSection,
  liteMode,
  webglSupported,
  onToggleLiteMode,
  onOpenCv,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const next = window.scrollY > 80;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const showTopScrim = isScrolled || activeSection !== 'studio';

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      {/* Accessible skip link visible on keyboard focus */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-obsidian-950 focus:text-alabaster-100 focus:border focus:border-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>

      <header
        data-print-hide="true"
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          showTopScrim
            ? 'pointer-events-auto bg-obsidian-950/88 backdrop-blur-md border-b border-obsidian-700/60'
            : 'pointer-events-none bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Left Corner Anchor: Monogram + [ NAV ] */}
          <div className="pointer-events-auto flex items-center gap-3 lg:gap-5 bg-obsidian-950/85 backdrop-blur-md border border-obsidian-700/90 px-3 py-2">
            <button
              type="button"
              onClick={() => handleNavClick('studio')}
              className="group flex items-center gap-2.5 text-left"
              aria-label="Seng Sok Ang Studio — Back to top"
            >
              <span className="relative flex h-7 w-7 items-center justify-center border border-obsidian-700 bg-obsidian-900 font-display text-xs font-semibold tracking-tight text-alabaster-100 group-hover:border-alabaster-300/60 transition-colors">
                SA
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-1.5 w-1.5 bg-signal"
                />
              </span>
              <span className="hidden sm:flex flex-col leading-none">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-alabaster-100">
                  SENG SOK ANG
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster-500 mt-1">
                  SYSTEMS STUDIO
                </span>
              </span>
            </button>

            <span
              aria-hidden="true"
              className="hidden lg:inline-block h-4 w-px bg-obsidian-700"
            />

            {/* Desktop [ NAV ] rail */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] text-alabaster-500 mr-1.5 select-none">
                [ NAV ]
              </span>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'text-alabaster-100 bg-obsidian-800/90'
                        : 'text-alabaster-300 hover:text-alabaster-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 transition-colors ${
                        isActive ? 'bg-signal' : 'bg-transparent'
                      }`}
                    />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Corner Anchor: 3D/LITE toggle, CV, [ GET IN TOUCH -> ], Mobile Menu */}
          <div className="pointer-events-auto flex items-center gap-2 bg-obsidian-950/85 backdrop-blur-md border border-obsidian-700/90 px-2.5 py-2">
            {/* 3D / LITE Mode Toggle */}
            <button
              type="button"
              onClick={onToggleLiteMode}
              disabled={!webglSupported}
              aria-pressed={!liteMode && webglSupported}
              title={
                webglSupported
                  ? liteMode
                    ? 'Enable interactive 3D WebGL stage'
                    : 'Switch to low-power Lite mode'
                  : 'WebGL unavailable on this device — running in Lite mode'
              }
              className={`flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                !webglSupported
                  ? 'border-obsidian-700/60 text-alabaster-500 cursor-not-allowed'
                  : !liteMode
                    ? 'border-obsidian-700 bg-obsidian-850 text-alabaster-100 hover:border-alabaster-300/60'
                    : 'border-obsidian-700 bg-obsidian-900 text-alabaster-300 hover:text-alabaster-100 hover:border-alabaster-300/50'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  !liteMode && webglSupported ? 'bg-signal' : 'bg-steel-500'
                }`}
              />
              <span>{!webglSupported ? 'LITE' : liteMode ? 'LITE' : '3D'}</span>
            </button>

            {/* CV Modal Trigger */}
            <button
              type="button"
              onClick={onOpenCv}
              className="flex items-center gap-1.5 border border-obsidian-700 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-alabaster-300/70 hover:bg-obsidian-800 transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
              <span>CV</span>
            </button>

            {/* Dashed [ GET IN TOUCH -> ] CTA */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 border border-dashed border-alabaster-300/45 bg-obsidian-900 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100 hover:border-signal hover:text-alabaster-100 transition-colors"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            </button>

            {/* Mobile Nav Button (< lg) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden flex items-center justify-center border border-obsidian-700 bg-obsidian-900 p-1.5 text-alabaster-100 hover:border-alabaster-300/70 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden pointer-events-auto mx-4 sm:mx-6 mt-1 border border-obsidian-700 bg-obsidian-950/96 backdrop-blur-xl p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-obsidian-700/80 font-mono text-[10px] uppercase tracking-[0.18em] text-alabaster-500">
              <span>[ DIRECTORY ]</span>
              <span>PHNOM PENH · UTC+7</span>
            </div>
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between border px-3 py-2.5 text-left font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-alabaster-300/50 bg-obsidian-800 text-alabaster-100'
                        : 'border-obsidian-700/70 bg-obsidian-900/70 text-alabaster-300 hover:text-alabaster-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${
                          isActive ? 'bg-signal' : 'bg-obsidian-700'
                        }`}
                      />
                      {item.label}
                    </span>
                    <span className="text-[10px] text-alabaster-500">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-obsidian-700/80 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-obsidian-700 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100"
              >
                <FileText className="h-3.5 w-3.5 text-steel-300" aria-hidden="true" />
                PRINTABLE CV
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-dashed border-alabaster-300/45 bg-obsidian-900 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster-100"
              >
                GET IN TOUCH
                <ArrowUpRight className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
