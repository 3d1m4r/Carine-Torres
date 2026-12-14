import { useCallback, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { initHomeAnimations } from './animations/gsapAnimations';

export default function App() {
  const homeMainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanup = initHomeAnimations(homeMainRef.current);
    return cleanup;
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#inicio');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigateSection={scrollToSection} />

      <main ref={homeMainRef} className="flex-1">
        <HeroSection onExploreProjects={() => scrollToSection('projetos')} />
        <ManifestoSection />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <DifferentialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer onNavigateSection={scrollToSection} />
    </div>
  );
}
