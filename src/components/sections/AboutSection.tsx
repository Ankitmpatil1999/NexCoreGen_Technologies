import React from 'react';
import { ArrowRight, Layers, Code2, MapPin, UserCheck } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SITE_CONFIG } from '../../config/site';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--bg-white)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: 'clamp(2rem, 4.5vw, 4rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Editorial Company Narrative */}
          <div>
            <div
              style={{
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: 'var(--text-label)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.6rem',
              }}
            >
              About NexCoreGen
            </div>

            <h2
              style={{
                fontSize: 'var(--text-section)',
                color: 'var(--color-navy)',
                marginBottom: '1.15rem',
                lineHeight: 1.15,
              }}
            >
              A Software Product &amp; Custom IT Engineering Company
            </h2>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-body-lg)',
                lineHeight: 1.7,
                marginBottom: '1.1rem',
              }}
            >
              Founded by <strong>{SITE_CONFIG.founderName}</strong> in {SITE_CONFIG.location},{' '}
              <strong>{SITE_CONFIG.brandName}</strong> operates with a dual engineering focus: building our own
              flagship SaaS products and partnering with organizations to engineer bespoke digital platforms.
            </p>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.96rem',
                lineHeight: 1.7,
                marginBottom: '1.75rem',
              }}
            >
              Every system we deliver—whether a multi-tenant higher education ERP, an IoT-connected gym operating
              system, or a client-commissioned CRM—is built directly under founder-led architectural oversight.
            </p>

            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#services" className="ui-btn ui-btn-primary">
                Explore Services <ArrowRight size={15} />
              </a>
              <a href="#products" className="ui-btn ui-btn-text" style={{ fontWeight: 700 }}>
                See Flagship Products →
              </a>
            </div>
          </div>

          {/* Right Column: Dual-Identity Corporate Architecture Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              className="card-bento"
              style={{
                background: 'var(--bg-page)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '3px solid var(--color-primary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Layers size={18} />
                </div>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', margin: 0 }}>
                  Software Product Development
                </h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                We conceptualize, architect, and maintain proprietary SaaS platforms including{' '}
                <strong>CampusOne ERP</strong> for colleges and <strong>FitCore OS</strong> for fitness businesses.
              </p>
            </div>

            <div
              className="card-bento"
              style={{
                background: 'var(--bg-page)',
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '3px solid var(--color-navy)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: '#E2E8F0',
                    color: 'var(--color-navy)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Code2 size={18} />
                </div>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', margin: 0 }}>
                  IT Services &amp; Custom Software
                </h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                We partner with businesses and institutions to engineer tailored web apps, mobile apps, backend APIs,
                and automation systems such as the client-commissioned <strong>AdmissionZen CRM</strong>.
              </p>
            </div>

            {/* Factual Company Anchor Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.85rem',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-navy)',
                color: '#FFFFFF',
                fontSize: '0.82rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#E2E8F0' }}>
                <UserCheck size={15} color="#00D2FF" /> Founder-Led Engineering ({SITE_CONFIG.founderName})
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#CBD5E1' }}>
                <MapPin size={15} color="#00D2FF" /> {SITE_CONFIG.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
