import React from 'react';
import { ArrowLeft, PhoneCall, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export interface ProductNavAnchor {
  id: string;
  label: string;
}

interface ProductHeaderProps {
  productName: string;
  badgeLabel: string;
  accentColor: string;
  badgeBg: string;
  icon: React.ReactNode;
  anchors: ProductNavAnchor[];
  ctaLabel: string;
  ctaHref: string;
  onBackToHome: () => void;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  productName,
  badgeLabel,
  accentColor,
  badgeBg,
  icon,
  anchors,
  ctaLabel,
  ctaHref,
  onBackToHome,
}) => {
  return (
    <header className="product-sticky-header">
      <div className="container product-header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={onBackToHome}
            className="ui-btn ui-btn-secondary"
            style={{ padding: '0.42rem 0.78rem', fontSize: '0.8rem' }}
          >
            <ArrowLeft size={14} /> <span>NexCoreGen</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: accentColor,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {icon}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.98rem', color: 'var(--color-navy)' }}>
                {productName}
              </span>
              <span
                className="product-hide-xs"
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  padding: '0.14rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  background: badgeBg,
                  color: accentColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                }}
              >
                {badgeLabel}
              </span>
            </div>
          </div>
        </div>

        <nav className="product-header-nav" aria-label={`${productName} sections`}>
          {anchors.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="nav-link-item" style={{ fontSize: '0.84rem' }}>
              {a.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <a
            href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
            className="ui-btn ui-btn-secondary"
            style={{ padding: '0.44rem 0.78rem', fontSize: '0.78rem' }}
            title={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          >
            <PhoneCall size={14} color={accentColor} />
            <span className="product-hide-xs">{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <a
            href={ctaHref}
            className="ui-btn ui-btn-primary"
            style={{ padding: '0.46rem 0.9rem', fontSize: '0.8rem', background: accentColor }}
          >
            <span>{ctaLabel}</span> <ChevronRight size={14} />
          </a>
        </div>
      </div>

      {/* Compact scrollable section jump bar on mobile/tablet (< 1024px) */}
      <div className="container">
        <nav className="product-mobile-anchor-bar" aria-label={`${productName} quick section links`}>
          {anchors.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              style={{
                padding: '0.32rem 0.68rem',
                borderRadius: '999px',
                background: '#F8FAFC',
                border: '1px solid var(--border-color)',
                color: 'var(--color-navy)',
                fontSize: '0.74rem',
                fontWeight: 600,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {a.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
