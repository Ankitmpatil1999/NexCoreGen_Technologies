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
            className="cd-btn-subtle"
            style={{ padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}
          >
            <ArrowLeft size={14} /> <span>NexCoreGen</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '9px',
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  color: '#FFFFFF',
                }}
              >
                {productName}
              </span>
              <span
                className="product-hide-xs"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  fontWeight: 600,
                  padding: '0.16rem 0.55rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--hair-strong)',
                  color: '#CBD5E1',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {badgeLabel}
              </span>
            </div>
          </div>
        </div>

        <nav className="product-header-nav" aria-label={`${productName} sections`}>
          {anchors.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="cd-nav-link" style={{ fontSize: '0.82rem', padding: '6px 11px' }}>
              {a.label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <a
            href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
            className="cd-btn-subtle"
            style={{ padding: '0.44rem 0.82rem', fontSize: '0.78rem' }}
            title={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          >
            <PhoneCall size={14} color={accentColor} />
            <span className="product-hide-xs">{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <a
            href={ctaHref}
            className="cd-btn-main"
            style={{ padding: '0.48rem 0.95rem', fontSize: '0.8rem', background: accentColor, borderColor: 'transparent', boxShadow: 'none' }}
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
                padding: '0.32rem 0.72rem',
                borderRadius: '999px',
                background: '#0C1528',
                border: '1px solid var(--hair)',
                color: '#CBD5E1',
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
