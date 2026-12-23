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
        background: '#040812',
        color: '#94A3B8',
        padding: '3.25rem 0 2.25rem 0',
        borderTop: '1px solid var(--hair)',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
            <Logo variant="dark" size="sm" showTagline={false} />
            <span style={{ color: '#FFFFFF', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem' }}>
              {productTitle}
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#CBD5E1', marginBottom: '0.55rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
              style={{ color: '#34D399', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
          <div style={{ fontSize: '0.76rem', color: '#64748B' }}>
            {subtitle} &bull; &copy; {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}.
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="cd-btn-subtle"
          style={{ fontSize: '0.84rem', padding: '0.58rem 1.2rem' }}
        >
          Return to NexCoreGen Home
        </button>
      </div>
    </footer>
  );
};
