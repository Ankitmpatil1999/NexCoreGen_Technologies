import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '../Logo';
import { Navigation } from './Navigation';
import { MobileNavigation } from './MobileNavigation';
import { ScrollProgressBar } from '../ui/motion/ScrollProgressBar';
import { MagneticButton } from '../ui/motion/MagneticButton';
import { ROUTES } from '../../config/site';

interface HeaderProps {
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenEmailModal: () => void;
}

const OBSERVED_SECTIONS = ['home', 'about', 'services', 'products', 'portfolio', 'why-us', 'process', 'contact'];

export const Header: React.FC<HeaderProps> = ({
  onNavigateRoute,
  onScrollToSection,
  onOpenEmailModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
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
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div
          className="container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}
        >
          {/* Brand Logo */}
          <a
            href={ROUTES.HOME}
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute(ROUTES.HOME);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <Logo variant="dark" size="sm" showTagline={false} />
          </a>

          {/* Desktop Sliding Pill Navigation */}
          <Navigation
            activeSection={activeSection}
            productsDropdownOpen={productsDropdownOpen}
            setProductsDropdownOpen={setProductsDropdownOpen}
            onNavigateRoute={onNavigateRoute}
            onScrollToSection={onScrollToSection}
          />

          {/* Right Action: Moving Border Magnetic CTA & Mobile Trigger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="desktop-nav-links" style={{ display: 'none' }}>
              <MagneticButton
                href="#contact-form"
                variant="moving-border"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('contact-form');
                }}
                style={{ fontSize: '0.86rem' }}
              >
                Get a Demo <ArrowRight size={15} color="#22D3EE" />
              </MagneticButton>
            </div>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: mobileMenuOpen ? 'rgba(34, 211, 238, 0.18)' : 'rgba(13, 25, 52, 0.9)',
                border: '1px solid rgba(148, 163, 184, 0.28)',
                color: '#F8FAFC',
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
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
