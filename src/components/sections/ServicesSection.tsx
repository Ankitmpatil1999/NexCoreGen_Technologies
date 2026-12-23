import React, { useState } from 'react';
import {
  ArrowRight,
  Code,
  Smartphone,
  Layers,
  Cloud,
  Palette,
  Server,
  Compass,
  Headphones,
  Check,
} from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SpotlightCard } from '../ui/motion/SpotlightCard';
import { MagneticButton } from '../ui/motion/MagneticButton';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const renderServiceIcon = (item: ServiceItem, color: string) => {
  switch (item.iconName) {
    case 'code':
      return <Code size={21} color={color} />;
    case 'smartphone':
      return <Smartphone size={21} color={color} />;
    case 'layers':
      return <Layers size={21} color={color} />;
    case 'cloud':
      return <Cloud size={21} color={color} />;
    case 'palette':
      return <Palette size={21} color={color} />;
    case 'server':
      return <Server size={21} color={color} />;
    case 'compass':
      return <Compass size={21} color={color} />;
    case 'headphones':
      return <Headphones size={21} color={color} />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [expandedId, setExpandedId] = useState<string>('web-development');

  const coreServices = SERVICES_DATA.slice(0, 4);
  const specialistServices = SERVICES_DATA.slice(4);

  return (
    <section
      id="services"
      className="section-dark-elevated ncg-pad-y"
      style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.25rem',
            marginBottom: '2.75rem',
          }}
        >
          <div style={{ maxWidth: '660px' }}>
            <div className="ncg-eyebrow-dark">
              <span className="ncg-eyebrow-dot" /> Technology Services
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: '#FFFFFF', marginBottom: '0.6rem' }}>
              End-to-End Engineering for{' '}
              <span className="ncg-gradient-text-dark">Modern Businesses</span>
            </h2>
            <p style={{ color: '#94A3B8', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
              Hover or select a core capability below to explore deliverables and pre-fill your engineering inquiry.
            </p>
          </div>

          <MagneticButton
            variant="ghost"
            onClick={() => onSelectService('Web Development')}
            style={{ padding: '0.76rem 1.35rem' }}
          >
            Request a Project Quote <ArrowRight size={15} />
          </MagneticButton>
        </div>

        {/* Row 1: Skiper UI `skiper35`-inspired Hover Expand Interactive Deck (Top 4 Core Services) */}
        <div className="ncg-hover-expand-deck">
          {coreServices.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <article
                key={service.id}
                onMouseEnter={() => setExpandedId(service.id)}
                onClick={() => setExpandedId(service.id)}
                className={`ncg-expand-panel ${isExpanded ? 'is-expanded' : ''}`}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.65rem',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '13px',
                        background: service.iconBg,
                        border: `1px solid ${service.iconColor}44`,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {renderServiceIcon(service, service.iconColor)}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: isExpanded ? '#22D3EE' : '#64748B',
                      }}
                    >
                      0{idx + 1} / {service.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.22rem', color: '#FFFFFF', marginBottom: '0.55rem' }}>
                    {service.title}
                  </h3>

                  <p style={{ color: '#CBD5E1', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.1rem' }}>
                    {service.description}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                    }}
                  >
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.8rem',
                          color: isExpanded ? '#E2E8F0' : '#94A3B8',
                        }}
                      >
                        <Check size={14} color={service.iconColor} style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ paddingTop: '0.9rem', borderTop: '1px solid rgba(148, 163, 184, 0.14)' }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.title);
                    }}
                    className="ui-btn ui-btn-text"
                    style={{
                      color: isExpanded ? '#22D3EE' : '#93C5FD',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      padding: 0,
                    }}
                  >
                    Discuss {service.title} <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Row 2: Aceternity Card Spotlight Grid (Specialist Services: UI/UX, API, Consulting, Support) */}
        <div className="ncg-secondary-services-grid">
          {specialistServices.map((service) => (
            <SpotlightCard
              key={service.id}
              as="article"
              tone="dark"
              accentColor={`${service.iconColor}24`}
              style={{
                padding: '1.45rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      background: service.iconBg,
                      border: `1px solid ${service.iconColor}40`,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {renderServiceIcon(service, service.iconColor)}
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: service.iconColor,
                    }}
                  >
                    {service.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.08rem', color: '#FFFFFF', marginBottom: '0.45rem' }}>
                  {service.title}
                </h3>
                <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.58, marginBottom: '0.95rem' }}>
                  {service.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {service.highlights.map((hl) => (
                    <span
                      key={hl}
                      style={{
                        fontSize: '0.72rem',
                        color: '#CBD5E1',
                        padding: '0.2rem 0.52rem',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                      }}
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(148, 163, 184, 0.12)' }}>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="ui-btn ui-btn-text"
                  style={{
                    color: service.iconColor,
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    padding: 0,
                  }}
                >
                  Discuss {service.title} <ArrowRight size={13} />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
