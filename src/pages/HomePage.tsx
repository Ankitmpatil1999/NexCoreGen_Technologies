import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { IndustriesStrip } from '../components/sections/IndustriesStrip';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ProductsShowcase } from '../components/sections/ProductsShowcase';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { DevelopmentProcess } from '../components/sections/DevelopmentProcess';
import { TechnologyStack } from '../components/sections/TechnologyStack';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { VideoModal } from '../components/modals/VideoModal';
import { CaseStudyModal } from '../components/modals/CaseStudyModal';
import { EmailChooserModal } from '../components/modals/EmailChooserModal';
import { type CaseStudy } from '../data/portfolio';
import { ROUTES } from '../config/site';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.hash]);

  const handleNavigateRoute = (route: string, hash?: string) => {
    navigate(hash ? `${route}${hash}` : route);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    if (location.pathname !== ROUTES.HOME) {
      navigate(`${ROUTES.HOME}#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'transparent', color: 'var(--text-dark)' }}>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <Header
        onNavigateRoute={handleNavigateRoute}
        onScrollToSection={handleScrollToSection}
        onOpenEmailModal={() => setEmailModalOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          onStartProject={() => handleScrollToSection('contact-form')}
          onExploreProducts={() => handleScrollToSection('products')}
        />
        <IndustriesStrip />
        <AboutSection />
        <ServicesSection
          onSelectService={(serviceTitle) => {
            setSelectedService(serviceTitle);
            handleScrollToSection('contact-form');
          }}
        />
        <ProductsShowcase
          onNavigateRoute={handleNavigateRoute}
          onOpenFitCoreVideo={() => setVideoModalOpen(true)}
        />
        <PortfolioSection
          onNavigateRoute={handleNavigateRoute}
          onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
        />
        <WhyChooseUsSection />
        <DevelopmentProcess />
        <TechnologyStack />
        <FaqSection />
        <ContactSection
          onOpenEmailModal={() => setEmailModalOpen(true)}
          preselectedService={selectedService}
        />
      </main>

      <Footer
        onNavigateRoute={handleNavigateRoute}
        onScrollToSection={handleScrollToSection}
      />

      <VideoModal isOpen={videoModalOpen} onClose={() => setVideoModalOpen(false)} />

      <CaseStudyModal
        caseStudy={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onNavigateRoute={handleNavigateRoute}
        onScrollToContact={() => handleScrollToSection('contact')}
      />

      <EmailChooserModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        onScrollToForm={() => handleScrollToSection('contact-form')}
      />
    </div>
  );
};
