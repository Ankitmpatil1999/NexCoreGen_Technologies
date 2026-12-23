import React from 'react';
import { ArrowRight, Code, Smartphone, Cloud, Palette, Server, Headphones, Check } from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../../data/services';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_HIGHLIGHTS: Record<string, string[]> = {
  'web-development': ['Custom Business Portals', 'Responsive Web Apps', 'Performance-First Architecture'],
  'mobile-app-development': ['Cross-Platform React Native', 'QR / NFC Hardware Flows', 'Offline-Aware UX'],
  'saas-development': ['Multi-Tenant Isolation', 'Role-Based Access Control', 'Billing & Admin Consoles'],
  'ui-ux-design': ['Component Design Systems', 'Interactive Prototypes', 'Accessible Interfaces'],
  'api-backend': ['Node.js & Python Microservices', 'Async Queue Workers', 'Database Schema Design'],
  'maintenance-support': ['Proactive Monitoring', 'Security Patching', 'Iterative Feature Updates'],
};

const BENTO_SPAN_CLASS: Record<string, string> = {
  'web-development': 'bento-span-7',
  'mobile-app-development': 'bento-span-5',
  'saas-development': 'bento-span-5',
  'ui-ux-design': 'bento-span-7',
  'api-backend': 'bento-span-6',
  'maintenance-support': 'bento-span-6',
};

const renderServiceIcon = (item: ServiceItem, isDarkCard: boolean) => {
  const color = isDarkCard ? '#00D2FF' : 'var(--color-primary)';
  switch (item.iconName) {
    case 'code':
      return <Code size={21} color={color} />;
    case 'smartphone':
      return <Smartphone size={21} color={color} />;
    case 'cloud':
      return <Cloud size={21} color={color} />;
    case 'palette':
      return <Palette size={21} color={color} />;
    case 'server':
      return <Server size={21} color={color} />;
    case 'headphones':
      return <Headphones size={21} color={color} />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (((y / rect.height) - 0.5) * -4.2).toFixed(2);
    const ry = (((x / rect.width) - 0.5) * 4.2).toFixed(2);
    el.style.setProperty('--px', `${x.toFixed(0)}px`);
    el.style.setProperty('--py', `${y.toFixed(0)}px`);
    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <section
      id="services"
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--bg-page)',
        borderBottom: '1px solid var(--border-color)',
      }}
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
            marginBottom: '2.5rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div
              style={{
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: 'var(--text-label)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              Technology Services
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
              End-to-End Engineering for Modern Businesses
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
              Select any capability below to discuss requirements directly with our engineering team.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectService('Web Development')}
            className="ui-btn ui-btn-secondary"
          >
            Request a Project Quote <ArrowRight size={15} />
          </button>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="bento-services-grid">
          {SERVICES_DATA.map((service) => {
            const isFeaturedDark = service.id === 'web-development';
            const isSoftTint = service.id === 'saas-development';
            const spanClass = BENTO_SPAN_CLASS[service.id] || 'bento-span-6';
            const highlights = SERVICE_HIGHLIGHTS[service.id] || [];

            return (
              <article
                key={service.id}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                className={`card-service service-interactive-card ${isFeaturedDark ? 'is-dark' : ''} ${spanClass}`}
                style={{
                  background: isFeaturedDark
                    ? 'linear-gradient(155deg, rgba(79, 70, 229, 0.22) 0%, #12121E 100%)'
                    : isSoftTint
                    ? 'rgba(139, 92, 246, 0.1)'
                    : 'var(--bg-card)',
                  borderColor: isFeaturedDark
                    ? 'rgba(139, 92, 246, 0.42)'
                    : isSoftTint
                    ? 'rgba(139, 92, 246, 0.28)'
                    : 'var(--border-color)',
                  color: '#F8FAFC',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.1rem' }}>
                    <div
                      className="service-icon-box"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-md)',
                        background: isFeaturedDark
                          ? 'rgba(0, 210, 255, 0.14)'
                          : isSoftTint
                          ? 'rgba(59, 130, 246, 0.2)'
                          : 'var(--color-primary-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {renderServiceIcon(service, isFeaturedDark)}
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        color: isFeaturedDark ? '#93C5FD' : 'var(--color-primary)',
                      }}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'var(--text-card)',
                      color: isFeaturedDark ? '#FFFFFF' : 'var(--color-navy)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    style={{
                      color: isFeaturedDark ? '#CBD5E1' : 'var(--text-secondary)',
                      fontSize: '0.92rem',
                      lineHeight: 1.6,
                      marginBottom: '1.15rem',
                    }}
                  >
                    {service.description}
                  </p>

                  {highlights.length > 0 && (
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 1.35rem 0',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.45rem 1rem',
                      }}
                    >
                      {highlights.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            color: isFeaturedDark ? '#E2E8F0' : 'var(--text-secondary)',
                          }}
                        >
                          <Check size={14} color={isFeaturedDark ? '#00D2FF' : 'var(--color-primary)'} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="ui-btn ui-btn-text"
                    style={{
                      color: isFeaturedDark ? '#38BDF8' : 'var(--color-primary)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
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
      </div>
    </section>
  );
};
