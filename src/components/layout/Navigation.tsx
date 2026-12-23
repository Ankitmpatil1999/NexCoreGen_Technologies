import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, GraduationCap, Activity, Smartphone } from 'lucide-react';
import { PRODUCT_NAV_ITEMS } from '../../data/navigation';

interface NavigationProps {
  activeSection: string;
  productsDropdownOpen: boolean;
  setProductsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const renderProductIcon = (id: 'campusone' | 'fitcore' | 'admissionzen') => {
  switch (id) {
    case 'campusone':
      return <GraduationCap size={18} />;
    case 'fitcore':
      return <Activity size={18} />;
    case 'admissionzen':
      return <Smartphone size={18} />;
  }
};

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  productsDropdownOpen,
  setProductsDropdownOpen,
  onNavigateRoute,
  onScrollToSection,
}) => {
  const navRef = useRef<HTMLElement | null>(null);
  const openedByHoverRef = useRef(false);
  const [slider, setSlider] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const moveSliderTo = (el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!nav || !el) return;
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setSlider({
      left: elRect.left - navRect.left,
      width: elRect.width,
      visible: true,
    });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('.products-dropdown-container')) {
        setProductsDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProductsDropdownOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [setProductsDropdownOpen]);

  return (
    <nav
      ref={navRef}
      className="cd-nav-pill"
      aria-label="Main navigation"
      onMouseLeave={() => setSlider((prev) => ({ ...prev, visible: false }))}
    >
      <span
        className="cd-nav-slider"
        aria-hidden="true"
        style={{
          width: `${slider.width}px`,
          transform: `translate3d(${slider.left}px, 0, 0)`,
          opacity: slider.visible ? 1 : 0,
        }}
      />

      <a
        href="#about"
        onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
        onFocus={(e) => moveSliderTo(e.currentTarget)}
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('about');
        }}
        className={`cd-nav-link ${activeSection === 'about' ? 'is-active' : ''}`}
      >
        About
      </a>

      <a
        href="#services"
        onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
        onFocus={(e) => moveSliderTo(e.currentTarget)}
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('services');
        }}
        className={`cd-nav-link ${activeSection === 'services' ? 'is-active' : ''}`}
      >
        Services
      </a>

      <div
        className="products-dropdown-container"
        onMouseEnter={() => {
          if (!productsDropdownOpen) {
            openedByHoverRef.current = true;
            setProductsDropdownOpen(true);
          }
        }}
        onMouseLeave={() => {
          openedByHoverRef.current = false;
          setProductsDropdownOpen(false);
        }}
        style={{ position: 'relative' }}
      >
        <button
          type="button"
          onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
          onFocus={(e) => moveSliderTo(e.currentTarget)}
          onClick={() => {
            if (productsDropdownOpen && openedByHoverRef.current) {
              openedByHoverRef.current = false;
              return;
            }
            openedByHoverRef.current = false;
            setProductsDropdownOpen((open) => !open);
          }}
          className={`cd-nav-link ${activeSection === 'products' ? 'is-active' : ''}`}
          aria-expanded={productsDropdownOpen}
          aria-haspopup="menu"
        >
          <span>Products</span>
          <ChevronDown
            size={14}
            style={{
              transition: 'transform 180ms ease',
              transform: productsDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              color: '#94A3B8',
            }}
          />
        </button>

        {productsDropdownOpen && (
          <div
            role="menu"
            className="motion-modal-panel"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'min(390px, calc(100vw - 2rem))',
              background: '#0C1528',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              borderRadius: '16px',
              boxShadow: '0 24px 56px -14px rgba(0, 0, 0, 0.78)',
              padding: '0.65rem',
              zIndex: 'var(--z-dropdown)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            {PRODUCT_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                role="menuitem"
                type="button"
                onClick={() => {
                  onNavigateRoute(item.route);
                  setProductsDropdownOpen(false);
                }}
                className="dropdown-item-hover"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '0.7rem',
                  borderRadius: '11px',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  fontFamily: 'inherit',
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '9px',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    color: item.id === 'fitcore' ? '#34D399' : item.id === 'admissionzen' ? '#FBBF24' : '#60A5FA',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {renderProductIcon(item.id)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.15rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#F8FAFC' }}>
                      {item.name}
                    </span>
                    <span
                      style={{
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#CBD5E1',
                        fontSize: '0.64rem',
                        fontWeight: 600,
                        padding: '0.1rem 0.45rem',
                        borderRadius: '9999px',
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#94A3B8', lineHeight: 1.45 }}>
                    {item.description}
                  </p>
                </div>
              </button>
            ))}

            <div
              style={{
                borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                paddingTop: '0.55rem',
                marginTop: '0.2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingInline: '0.5rem',
              }}
            >
              <a
                href="#campusone"
                onClick={(e) => {
                  e.preventDefault();
                  setProductsDropdownOpen(false);
                  onScrollToSection('campusone');
                }}
                style={{ fontSize: '0.76rem', color: '#CBD5E1', fontWeight: 600, textDecoration: 'none' }}
              >
                CampusOne Overview
              </a>
              <a
                href="#fitcore"
                onClick={(e) => {
                  e.preventDefault();
                  setProductsDropdownOpen(false);
                  onScrollToSection('fitcore');
                }}
                style={{ fontSize: '0.76rem', color: '#38BDF8', fontWeight: 600, textDecoration: 'none' }}
              >
                FitCore Overview &rarr;
              </a>
            </div>
          </div>
        )}
      </div>

      <a
        href="#portfolio"
        onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
        onFocus={(e) => moveSliderTo(e.currentTarget)}
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('portfolio');
        }}
        className={`cd-nav-link ${activeSection === 'portfolio' ? 'is-active' : ''}`}
      >
        Projects
      </a>

      <a
        href="#process"
        onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
        onFocus={(e) => moveSliderTo(e.currentTarget)}
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('process');
        }}
        className={`cd-nav-link ${activeSection === 'process' ? 'is-active' : ''}`}
      >
        Process
      </a>

      <a
        href="#faq"
        onMouseEnter={(e) => moveSliderTo(e.currentTarget)}
        onFocus={(e) => moveSliderTo(e.currentTarget)}
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('faq');
        }}
        className={`cd-nav-link ${activeSection === 'faq' ? 'is-active' : ''}`}
      >
        FAQ
      </a>
    </nav>
  );
};
