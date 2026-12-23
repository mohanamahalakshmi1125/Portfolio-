import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/portfolio';
import type { CertificationItem, ProjectItem } from './types/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgress } from './components/ScrollProgress';
import { CursorSparkleTrail } from './components/CursorSparkleTrail';
import { ScrollMagicRibbon } from './components/ScrollMagicRibbon';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { EducationSection } from './sections/EducationSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ResearchSection } from './sections/ResearchSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

const AmbientWorldCanvas = lazy(() =>
  import('./components/AmbientWorldCanvas').then((m) => ({ default: m.AmbientWorldCanvas }))
);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds, 'home');

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);

  // Global Ctrl+K / Cmd+K shortcut for command palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {/* Shared GPU-friendly 3D morphing background canvas across all sections */}
        <Suspense fallback={null}>
          <AmbientWorldCanvas
            activeSection={activeSection}
            isDark={theme === 'dark'}
            reducedMotion={reducedMotion}
          />
        </Suspense>

        {/* Subtle fine grain film overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Desktop custom cursor & delicate magic sparkle trail */}
        <CustomCursor />
        <CursorSparkleTrail reducedMotion={reducedMotion} />
        <ScrollMagicRibbon reducedMotion={reducedMotion} />

        {/* Top progress bar & floating back-to-top button */}
        <ScrollProgress />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--deep-burgundy)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeId={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="relative z-10">
          <HeroSection reducedMotion={reducedMotion} />
          <AboutSection isDark={theme === 'dark'} reducedMotion={reducedMotion} />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceSection onPreviewLetter={setSelectedCertificate} />
          <ResearchSection onPreviewCertificate={setSelectedCertificate} />
          <CertificationsSection onSelectCertificate={setSelectedCertificate} />
          <ContactSection />
        </main>

        <Footer />

        {/* Accessible Modals & Palette */}
        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
        />
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
