import React from 'react';
import { PhoneCall, Mail, MessageCircle } from 'lucide-react';
import { Logo } from '../Logo';
import { SITE_CONFIG } from '../../config/site';

interface ProductFooterProps {
  productTitle: string;
  subtitle: string;
  onBackToHome: () => void;
}

export const ProductFooter: React.FC<ProductFooterProps> = ({
  productTitle,
  subtitle,
  onBackToHome,
}) => {
  return (
    <footer
      style={{
        background: 'rgba(4, 9, 23, 0.84)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: '#94A3B8',
        padding: '3rem 0 2rem 0',
        borderTop: '1px solid rgba(56, 189, 248, 0.16)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <Logo variant="dark" size="sm" />
            <span style={{ color: '#FFFFFF', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem' }}>
              {productTitle}
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#CBD5E1', marginBottom: '0.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
              style={{ color: '#38BDF8', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <PhoneCall size={14} /> {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              style={{ color: '#CBD5E1', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Mail size={14} /> {SITE_CONFIG.contact.email}
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#4ADE80', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
          <div style={{ fontSize: '0.76rem', color: '#64748B' }}>
            {subtitle} • © {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}.
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="ui-btn ui-btn-secondary"
          style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}
        >
          Return to NexCoreGen Home
        </button>
      </div>
    </footer>
  );
};
