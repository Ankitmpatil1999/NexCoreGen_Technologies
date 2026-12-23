import React, { useState } from 'react';
import { SERVICES_DATA, type ServiceItem } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const renderServiceArt = (iconName: ServiceItem['iconName']) => {
  switch (iconName) {
    case 'code':
      return (
        <svg viewBox="0 0 280 176" width="248" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="248" height="144" rx="12" stroke="#38BDF8" strokeWidth="1.4" fill="rgba(37,99,235,0.08)" />
          <line x1="16" y1="46" x2="264" y2="46" stroke="rgba(148,163,184,0.24)" />
          <circle cx="34" cy="31" r="3.5" fill="#60A5FA" />
          <circle cx="46" cy="31" r="3.5" fill="#38BDF8" />
          <rect x="34" y="64" width="118" height="12" rx="4" fill="rgba(255,255,255,0.18)" />
          <rect x="34" y="86" width="88" height="8" rx="4" fill="rgba(148,163,184,0.22)" />
          <rect x="172" y="64" width="74" height="72" rx="9" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg viewBox="0 0 280 176" width="232" fill="none" aria-hidden="true">
          <rect x="92" y="10" width="96" height="156" rx="20" stroke="#34D399" strokeWidth="1.6" fill="rgba(16,185,129,0.08)" />
          <rect x="116" y="24" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
          <circle cx="140" cy="84" r="22" stroke="#38BDF8" strokeWidth="1.5" fill="rgba(56,189,248,0.1)" />
          <rect x="112" y="128" width="56" height="15" rx="7.5" fill="#10B981" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 280 176" width="248" fill="none" aria-hidden="true">
          <rect x="24" y="32" width="76" height="46" rx="9" stroke="#60A5FA" fill="rgba(37,99,235,0.1)" />
          <rect x="180" y="32" width="76" height="46" rx="9" stroke="#38BDF8" fill="rgba(56,189,248,0.1)" />
          <rect x="102" y="104" width="76" height="46" rx="9" stroke="#34D399" fill="rgba(16,185,129,0.1)" />
          <path d="M100 55H180M62 78L120 104M218 78L160 104" stroke="#60A5FA" strokeDasharray="4 4" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 280 176" width="248" fill="none" aria-hidden="true">
          <circle cx="140" cy="88" r="60" stroke="rgba(148,163,184,0.28)" strokeDasharray="4 4" />
          <circle cx="140" cy="88" r="30" fill="rgba(37,99,235,0.18)" stroke="#38BDF8" />
          <circle cx="140" cy="28" r="7" fill="#38BDF8" />
          <circle cx="200" cy="88" r="7" fill="#34D399" />
          <circle cx="80" cy="88" r="7" fill="#60A5FA" />
        </svg>
      );
    case 'palette':
      return (
        <svg viewBox="0 0 280 176" width="248" fill="none" aria-hidden="true">
          <rect x="30" y="22" width="92" height="130" rx="12" stroke="#60A5FA" fill="rgba(37,99,235,0.08)" />
          <rect x="140" y="22" width="110" height="58" rx="12" stroke="#38BDF8" fill="rgba(56,189,248,0.1)" />
          <rect x="140" y="94" width="110" height="58" rx="12" stroke="#34D399" fill="rgba(16,185,129,0.08)" />
        </svg>
      );
    case 'server':
      return (
        <svg viewBox="0 0 280 176" width="248" fill="none" aria-hidden="true">
          <rect x="32" y="32" width="216" height="28" rx="7" stroke="#60A5FA" fill="rgba(37,99,235,0.1)" />
          <rect x="32" y="74" width="216" height="28" rx="7" stroke="#38BDF8" fill="rgba(56,189,248,0.1)" />
          <rect x="32" y="116" width="216" height="28" rx="7" stroke="#34D399" fill="rgba(16,185,129,0.1)" />
        </svg>
      );
    case 'compass':
    case 'headphones':
    default:
      return (
        <svg viewBox="0 0 280 176" width="232" fill="none" aria-hidden="true">
          <path d="M140 18L206 46V98C206 134 176 154 140 162C104 154 74 134 74 98V46L140 18Z" stroke="#34D399" strokeWidth="1.6" fill="rgba(16,185,129,0.08)" />
          <path d="M116 90L132 106L166 72" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const activeService = SERVICES_DATA[activeIndex] || SERVICES_DATA[0];

  return (
    <section id="services" className="cd-chapter cd-chap-services">
      <div
        ref={ref}
        className={`cd-wrap reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <h2 className="cd-h2">
          Capabilities built for <em>real operations.</em>
        </h2>
        <p className="cd-lead">
          Select any service to preview our engineering deliverables and scope your project directly.
        </p>

        <div className="cd-srv-split">
          <div className="cd-srv-index" role="tablist" aria-label="NexCoreGen engineering services">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cd-srv-item ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="cd-srv-head">
                    <div className="cd-srv-head-left">
                      <span className="cd-srv-n">{num}</span>
                      <span className="cd-srv-name">{service.title}</span>
                    </div>
                    <span className="cd-srv-arrow" aria-hidden="true">&rarr;</span>
                  </div>
                  <div className="cd-srv-body">{service.description}</div>
                </button>
              );
            })}
          </div>

          <div className="cd-srv-stage" role="tabpanel" aria-live="polite">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  color: 'var(--cyan)',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                }}
              >
                {String(activeIndex + 1).padStart(2, '0')} / {activeService.badge.toUpperCase()}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                {activeService.title}
              </h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.62, color: 'var(--ink-muted)' }}>
                {activeService.description}
              </p>
            </div>

            <div className="cd-srv-art">{renderServiceArt(activeService.iconName)}</div>

            <div>
              <button
                type="button"
                className="cd-btn-subtle"
                style={{ padding: '10px 20px', fontSize: '0.86rem' }}
                onClick={() => onSelectService(activeService.title)}
              >
                Discuss {activeService.title} &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
