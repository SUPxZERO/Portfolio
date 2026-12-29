import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ThreeStudioCanvas } from './components/canvas/ThreeStudioCanvas';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Preloader } from './components/layout/Preloader';
import { AboutEducationSection } from './components/sections/AboutEducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import {
  HeroStudio,
  type HeroFrameSyncPayload,
} from './components/sections/HeroStudio';
import { StackSection } from './components/sections/StackSection';
import { WorksSection } from './components/sections/WorksSection';
import { CaseStudyModal } from './components/ui/CaseStudyModal';
import { CvModal } from './components/ui/CvModal';
import { flagshipProjects } from './data/projects';
import type { ArtifactShapeId, FlagshipProject } from './data/types';

const SECTION_IDS = [
  'studio',
  'works',
  'experience',
  'stack',
  'about',
  'contact',
] as const;

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    getInitialReducedMotion,
  );
  const [liteMode, setLiteMode] = useState<boolean>(getInitialReducedMotion);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [canvasReady, setCanvasReady] = useState<boolean>(
    getInitialReducedMotion,
  );

  const [activeArtifact, setActiveArtifact] =
    useState<ArtifactShapeId>('nexhr');
  const [activeSection, setActiveSection] = useState<string>('studio');
  const [selectedProject, setSelectedProject] =
    useState<FlagshipProject | null>(null);
  const [cvOpen, setCvOpen] = useState<boolean>(false);

  const scrollProgressRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const modalOpenRef = useRef<boolean>(false);
  const heroSyncCallbackRef = useRef<
    ((frame: HeroFrameSyncPayload) => void) | null
  >(null);

  const activeProject = useMemo(
    () =>
      flagshipProjects.find((item) => item.artifactId === activeArtifact) ??
      flagshipProjects[0],
    [activeArtifact],
  );

  // Sync prefers-reduced-motion media query dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setLiteMode(true);
        setCanvasReady(true);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Initialize direct Lenis smooth scrolling (disabled under prefers-reduced-motion)
  useEffect(() => {
    const updateScrollProgress = (scrollY: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollProgressRef.current = Math.max(0, Math.min(1, scrollY / maxScroll));
    };

    if (reducedMotion) {
      const onNativeScroll = () => updateScrollProgress(window.scrollY);
      onNativeScroll();
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      updateScrollProgress(scroll);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { duration: 1.0 });
      } else {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion],
  );

  // Pause / resume Lenis when modal overlays open or close, and flush any deferred navigation
  useEffect(() => {
    const isModalOpen = selectedProject !== null || cvOpen;
    modalOpenRef.current = isModalOpen;

    const lenis = lenisRef.current;
    if (isModalOpen) {
      lenis?.stop();
      return;
    }

    lenis?.start();

    const pendingSection = pendingSectionRef.current;
    if (pendingSection) {
      pendingSectionRef.current = null;
      const rafId = window.requestAnimationFrame(() => {
        handleNavigate(pendingSection);
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, [selectedProject, cvOpen, handleNavigate]);

  // Track active navigation section via IntersectionObserver (zero scroll setState!)
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestId: string | null = null;
        let bestRatio = 0;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = entry.target.id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleOpenCv = useCallback(() => {
    setCvOpen(true);
  }, []);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);

  const handleStageProject = useCallback(
    (artifactId: ArtifactShapeId) => {
      setActiveArtifact(artifactId);
      if (modalOpenRef.current) {
        pendingSectionRef.current = 'studio';
        setSelectedProject(null);
        setCvOpen(false);
        return;
      }
      handleNavigate('studio');
    },
    [handleNavigate],
  );

  const handleToggleLiteMode = useCallback(() => {
    if (!webglSupported) return;
    setLiteMode((prev) => !prev);
  }, [webglSupported]);

  const handleCanvasReady = useCallback(() => {
    setCanvasReady(true);
  }, []);

  const handleWebGLUnsupported = useCallback(() => {
    setWebglSupported(false);
    setLiteMode(true);
    setCanvasReady(true);
  }, []);

  const handleCanvasFrameSync = useCallback((frame: HeroFrameSyncPayload) => {
    heroSyncCallbackRef.current?.(frame);
  }, []);

  return (
    <>
      {/* Main Interactive Application Shell (hidden cleanly during A4 CV printing) */}
      <div
        data-app-shell="true"
        className="relative min-h-screen bg-obsidian-900 text-alabaster-100 bg-arch-grid"
      >
        <Preloader
          canvasReady={canvasReady || liteMode}
          reducedMotion={reducedMotion}
        />

        {/* Fixed Background Three.js Studio Stage */}
        <div data-print-hide="true">
          <ThreeStudioCanvas
            activeArtifact={activeArtifact}
            activeAccentHex={activeProject.accentHex}
            scrollProgressRef={scrollProgressRef}
            liteMode={liteMode}
            onReady={handleCanvasReady}
            onWebGLUnsupported={handleWebGLUnsupported}
            onFrameSync={handleCanvasFrameSync}
          />
        </div>

        {/* Fixed Corner-Anchored Studio HUD */}
        <Header
          activeSection={activeSection}
          liteMode={liteMode}
          webglSupported={webglSupported}
          onToggleLiteMode={handleToggleLiteMode}
          onOpenCv={handleOpenCv}
          onNavigate={handleNavigate}
        />

        {/* Editorial & Spatial Scroll Flow (pointer-events-none lets Hero #studio pass drags straight to 3D canvas) */}
        <main id="main-content" className="relative z-10 pointer-events-none">
          <HeroStudio
            activeProject={activeProject}
            liteMode={liteMode}
            heroSyncRef={heroSyncCallbackRef}
            onSelectArtifact={setActiveArtifact}
            onInspectProject={setSelectedProject}
            onNavigate={handleNavigate}
            onOpenCv={handleOpenCv}
          />

          <WorksSection
            activeArtifact={activeArtifact}
            onStageProject={handleStageProject}
            onInspectProject={setSelectedProject}
          />

          <ExperienceSection />

          <StackSection />

          <AboutEducationSection />

          <ContactSection onOpenCv={handleOpenCv} />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenCv={handleOpenCv}
        />
      </div>

      {/* Case Study Slide-Over Engineering Dossier */}
      <CaseStudyModal
        project={selectedProject}
        isStaged={
          selectedProject !== null &&
          selectedProject.artifactId === activeArtifact
        }
        onClose={handleCloseProject}
        onStageIn3D={handleStageProject}
      />

      {/* Printable A4 Curriculum Vitae Modal */}
      <CvModal isOpen={cvOpen} onClose={handleCloseCv} />
    </>
  );
}

export default App;
