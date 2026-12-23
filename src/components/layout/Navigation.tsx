import React, { useEffect } from 'react';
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
      return <GraduationCap size={20} />;
    case 'fitcore':
      return <Activity size={20} />;
    case 'admissionzen':
      return <Smartphone size={20} />;
  }
};

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  productsDropdownOpen,
  setProductsDropdownOpen,
  onNavigateRoute,
  onScrollToSection,
}) => {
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
    <nav className="desktop-nav-links" aria-label="Main navigation" style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }}>
      <a
        href="#home"
        onClick={(e) => { e.preventDefault(); onScrollToSection('home'); }}
        className={`nav-link-item ${activeSection === 'home' ? 'is-active' : ''}`}
      >
        Home
      </a>
      <a
        href="#about"
        onClick={(e) => { e.preventDefault(); onScrollToSection('about'); }}
        className={`nav-link-item ${activeSection === 'about' ? 'is-active' : ''}`}
      >
        About Us
      </a>
      <a
        href="#services"
        onClick={(e) => { e.preventDefault(); onScrollToSection('services'); }}
        className={`nav-link-item ${activeSection === 'services' ? 'is-active' : ''}`}
      >
        Services
      </a>

      {/* Products Dropdown */}
      <div
        className="products-dropdown-container"
        onMouseEnter={() => setProductsDropdownOpen(true)}
        onMouseLeave={() => setProductsDropdownOpen(false)}
        style={{ position: 'relative' }}
      >
        <button
          type="button"
          onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
          className={`nav-link-item ${activeSection === 'products' ? 'is-active' : ''}`}
          style={{
            background: productsDropdownOpen ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
            gap: '0.3rem',
          }}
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
              top: 'calc(100% + 8px)',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'min(390px, calc(100vw - 2rem))',
              maxWidth: 'calc(100vw - 2rem)',
              background: '#0C162B',
              borderRadius: 'var(--radius-lg)',
              boxShadow: '0 24px 50px -10px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(59, 130, 246, 0.28)',
              padding: '0.75rem',
              zIndex: 'var(--z-dropdown)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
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
                  gap: '0.8rem',
                  padding: '0.7rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  transition: 'background 150ms ease',
                  fontFamily: 'inherit',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: item.iconBg,
                    color: item.iconColor,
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
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#F8FAFC' }}>
                      {item.name}
                    </span>
                    <span
                      style={{
                        background: item.badgeBg,
                        color: item.badgeColor,
                        fontSize: '0.64rem',
                        fontWeight: 700,
                        padding: '0.12rem 0.45rem',
                        borderRadius: '9999px',
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {item.description}
                  </p>
                </div>
              </button>
            ))}

            <div
              style={{
                borderTop: '1px solid var(--border-light)',
                paddingTop: '0.6rem',
                marginTop: '0.2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: '0.5rem',
                paddingRight: '0.5rem',
              }}
            >
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  setProductsDropdownOpen(false);
                  onScrollToSection('products');
                }}
                style={{ fontSize: '0.76rem', color: '#E2E8F0', fontWeight: 600, textDecoration: 'none' }}
              >
                Product Overview
              </a>
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  setProductsDropdownOpen(false);
                  onScrollToSection('portfolio');
                }}
                style={{ fontSize: '0.76rem', color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}
              >
                View Portfolio →
              </a>
            </div>
          </div>
        )}
      </div>

      <a
        href="#portfolio"
        onClick={(e) => { e.preventDefault(); onScrollToSection('portfolio'); }}
        className={`nav-link-item ${activeSection === 'portfolio' ? 'is-active' : ''}`}
      >
        Portfolio
      </a>
      <a
        href="#contact"
        onClick={(e) => { e.preventDefault(); onScrollToSection('contact'); }}
        className={`nav-link-item ${activeSection === 'contact' ? 'is-active' : ''}`}
      >
        Contact
      </a>
    </nav>
  );
};
