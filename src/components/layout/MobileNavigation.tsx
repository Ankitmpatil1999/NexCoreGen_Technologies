import React from 'react';
import { ArrowRight, X, GraduationCap, Activity, Smartphone, MessageCircle, Mail } from 'lucide-react';
import { Logo } from '../Logo';
import { PRODUCT_NAV_ITEMS, MOBILE_SECTION_LINKS } from '../../data/navigation';
import { SITE_CONFIG } from '../../config/site';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenEmailModal: () => void;
}

const renderMobileIcon = (id: 'campusone' | 'fitcore' | 'admissionzen') => {
  switch (id) {
    case 'campusone':
      return <GraduationCap size={18} />;
    case 'fitcore':
      return <Activity size={18} />;
    case 'admissionzen':
      return <Smartphone size={18} />;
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
            paddingBottom: '1.25rem',
            borderBottom: '1px solid #E2E8F0',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ background: '#071A3A', padding: '0.35rem 0.8rem', borderRadius: '10px' }}>
            <Logo variant="dark" size="sm" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#F1F5F9',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--color-navy)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Products Group */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              fontSize: '0.72rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#94A3B8',
              fontWeight: 700,
              marginBottom: '0.5rem',
              paddingLeft: '0.25rem',
            }}
          >
            Flagship Systems & Products
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {PRODUCT_NAV_ITEMS.map((item) => (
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
                  padding: '0.75rem 0.95rem',
                  borderRadius: '12px',
                  background: item.mobileCardBg,
                  border: `1px solid ${item.mobileCardBorder}`,
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      background: item.badgeBg,
                      color: item.iconColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {renderMobileIcon(item.id)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: item.mobileTitleColor }}>
                      {item.mobileName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: item.mobileSubtitleColor }}>
                      {item.mobileSubtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight size={16} color={item.iconColor} />
              </button>
            ))}
          </div>
        </div>

        {/* General Navigation Group */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div
            style={{
              fontSize: '0.72rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#94A3B8',
              fontWeight: 700,
              marginBottom: '0.5rem',
              paddingLeft: '0.25rem',
            }}
          >
            Navigation
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {MOBILE_SECTION_LINKS.map((link) => (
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
                  padding: '0.75rem 0.95rem',
                  borderRadius: '10px',
                  color: 'var(--color-navy)',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  width: '100%',
                }}
              >
                <span>{link.label}</span>
                <ArrowRight size={15} color="#94A3B8" />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Contact & Action CTA */}
        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #E2E8F0' }}>
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
              letterSpacing: '0.04em',
            }}
          >
            Instant Connect
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <a
              href={SITE_CONFIG.contact.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.7rem 0.9rem',
                background: '#F0FDF4',
                border: '1px solid #BBF7D0',
                borderRadius: '10px',
                color: '#15803D',
                textDecoration: 'none',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEmailModal();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.7rem 0.9rem',
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                borderRadius: '10px',
                color: 'var(--color-primary)',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
              }}
            >
              <Mail size={18} /> Send an Email
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onScrollToSection('contact-form');
            }}
            className="ui-btn ui-btn-primary"
            style={{ width: '100%', padding: '0.85rem', borderRadius: '12px' }}
          >
            Start a Project <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
