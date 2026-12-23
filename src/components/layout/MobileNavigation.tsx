import React from 'react';
import { ArrowRight, X, GraduationCap, Activity, Smartphone, MessageCircle, Mail } from 'lucide-react';
import { Logo } from '../Logo';
import { PRODUCT_NAV_ITEMS } from '../../data/navigation';
import { SITE_CONFIG } from '../../config/site';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenEmailModal: () => void;
}

const SECTION_ITEMS = [
  { label: 'About Us', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Projects', sectionId: 'portfolio' },
  { label: 'Process', sectionId: 'process' },
  { label: 'FAQ', sectionId: 'faq' },
  { label: 'Contact', sectionId: 'contact' },
];

const renderMobileIcon = (id: 'campusone' | 'fitcore' | 'admissionzen') => {
  switch (id) {
    case 'campusone':
      return <GraduationCap size={17} />;
    case 'fitcore':
      return <Activity size={17} />;
    case 'admissionzen':
      return <Smartphone size={17} />;
  }
};

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  onNavigateRoute,
  onScrollToSection,
  onOpenEmailModal,
}) => {
  const drawerRef = useDialogA11y<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="mobile-drawer-overlay" onClick={onClose}>
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        tabIndex={-1}
        className="mobile-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--hair)',
            marginBottom: '1.25rem',
          }}
        >
          <Logo variant="dark" size="sm" showTagline={false} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--hair)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#F8FAFC',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Dedicated Product Pages */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--ink-dim)',
              marginBottom: '0.6rem',
            }}
          >
            Platforms &amp; Projects
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {PRODUCT_NAV_ITEMS.map((item) => {
              const accent =
                item.id === 'fitcore' ? '#34D399' : item.id === 'admissionzen' ? '#FBBF24' : '#60A5FA';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigateRoute(item.route);
                    onClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.72rem 0.9rem',
                    borderRadius: '11px',
                    background: '#0C1528',
                    border: '1px solid var(--hair)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--hair)',
                        color: accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {renderMobileIcon(item.id)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#F8FAFC' }}>
                        {item.mobileName}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
                        {item.mobileSubtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={15} color={accent} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Homepage Sections */}
        <div style={{ marginBottom: '1.35rem' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--ink-dim)',
              marginBottom: '0.5rem',
            }}
          >
            Navigation
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            {SECTION_ITEMS.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => {
                  onClose();
                  onScrollToSection(link.sectionId);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.72rem 0.65rem',
                  borderRadius: '9px',
                  color: '#E2E8F0',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.08)',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  fontFamily: 'inherit',
                }}
              >
                <span>{link.label}</span>
                <ArrowRight size={14} color="#64748B" />
              </button>
            ))}
          </div>
        </div>

        {/* Direct Contact + Primary CTA */}
        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--hair)' }}>
          <div style={{ display: 'flex', gap: '0.55rem', marginBottom: '0.9rem' }}>
            <a
              href={SITE_CONFIG.contact.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                padding: '0.68rem',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.28)',
                borderRadius: '10px',
                color: '#6EE7B7',
                textDecoration: 'none',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEmailModal();
              }}
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                padding: '0.68rem',
                background: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid var(--hair-strong)',
                borderRadius: '10px',
                color: '#E2E8F0',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <Mail size={15} /> Email
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onScrollToSection('contact-form');
            }}
            className="cd-btn-main"
            style={{ width: '100%' }}
          >
            Start a Project &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
