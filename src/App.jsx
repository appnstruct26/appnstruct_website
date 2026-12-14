import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { NAV_LINKS } from './data/companyData';
import {
  AboutSection,
  ContactSection,
  FaqSection,
  Footer,
  HeroSection,
  HighlightsSection,
  OurWorkSection,
  RoadmapSection,
  ServicesSection,
  WhyChooseSection,
} from './sections';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleStartProjectForService = useCallback(
    (service) => {
      setSelectedService(null);
      setPrefilledSubject(service.title);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onNavigate={handleNavigate}
          onSelectService={setSelectedService}
        />

        <AboutSection />

        <HighlightsSection />

        <ServicesSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onStartProjectForService={handleStartProjectForService}
        />

        <OurWorkSection />

        <WhyChooseSection />

        <RoadmapSection />

        <FaqSection />

        <ContactSection prefilledSubject={prefilledSubject} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectService={setSelectedService}
      />
    </div>
  );
}

export default App;
