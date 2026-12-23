import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '../Logo';
import { Navigation } from './Navigation';
import { MobileNavigation } from './MobileNavigation';
import { ROUTES } from '../../config/site';

interface HeaderProps {
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenEmailModal: () => void;
}

const OBSERVED_SECTIONS = ['home', 'about', 'services', 'products', 'portfolio', 'process', 'faq', 'contact'];

export const Header: React.FC<HeaderProps> = ({
  onNavigateRoute,
  onScrollToSection,
  onOpenEmailModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className="cd-scroll-beam"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <header className={`cd-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="cd-wrap cd-nav-inner">
          <a
            href={ROUTES.HOME}
            aria-label="NexCoreGen Home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute(ROUTES.HOME);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}
          >
            <Logo variant="dark" size="md" showTagline={false} />
          </a>

          <Navigation
            activeSection={activeSection}
            productsDropdownOpen={productsDropdownOpen}
            setProductsDropdownOpen={setProductsDropdownOpen}
            onNavigateRoute={onNavigateRoute}
            onScrollToSection={onScrollToSection}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href="#contact-form"
              className="cd-nav-cta"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('contact-form');
              }}
            >
              Start a Project &rarr;
            </a>

            <button
              type="button"
              className="cd-mob-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigateRoute={onNavigateRoute}
        onScrollToSection={onScrollToSection}
        onOpenEmailModal={onOpenEmailModal}
      />
    </>
  );
};
