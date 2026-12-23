import React from 'react';
import { ArrowRight, Layers, Code2, MapPin, UserCheck, Calendar } from 'lucide-react';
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
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.75rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Editorial Company Narrative & Dual Focus */}
          <div>
            <div
              style={{
                color: '#38BDF8',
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
                color: 'var(--text-dark)',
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
                marginBottom: '1rem',
              }}
            >
              Founded by <strong style={{ color: '#F8FAFC' }}>{SITE_CONFIG.founderName}</strong> in {SITE_CONFIG.location} and launched live on{' '}
              <strong style={{ color: '#38BDF8' }}>{SITE_CONFIG.establishedDate}</strong>,{' '}
              <strong style={{ color: '#F8FAFC' }}>{SITE_CONFIG.brandName}</strong> operates with a dual engineering focus: building our own flagship SaaS products and partnering with organizations to engineer bespoke digital platforms.
            </p>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.96rem',
                lineHeight: 1.7,
                marginBottom: '1.5rem',
              }}
            >
              Every system we deliver—whether a multi-tenant higher education ERP, an IoT-connected gym operating system, or a client-commissioned CRM—is built directly under founder-led architectural oversight.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
                gap: '0.85rem',
                marginBottom: '1.65rem',
              }}
            >
              <div
                className="card-bento"
                style={{
                  padding: '1.15rem',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '3px solid #3B82F6',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.4rem' }}>
                  <Layers size={17} color="#38BDF8" />
                  <h3 style={{ fontSize: '0.98rem', margin: 0 }}>Software Products</h3>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                  Proprietary platforms including <strong style={{ color: '#E2E8F0' }}>CampusOne ERP</strong> and{' '}
                  <strong style={{ color: '#E2E8F0' }}>FitCore OS</strong>.
                </p>
              </div>

              <div
                className="card-bento"
                style={{
                  padding: '1.15rem',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '3px solid #00D2FF',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.4rem' }}>
                  <Code2 size={17} color="#00D2FF" />
                  <h3 style={{ fontSize: '0.98rem', margin: 0 }}>Custom Engineering</h3>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                  Tailored web apps, mobile apps, APIs, and client systems like <strong style={{ color: '#E2E8F0' }}>AdmissionZen</strong>.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#services" className="ui-btn ui-btn-primary">
                Explore Services <ArrowRight size={15} />
              </a>
              <a href="#products" className="ui-btn ui-btn-text" style={{ fontWeight: 700 }}>
                See Flagship Products →
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke Animated Dark 3D Architecture Artwork */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="dark-art-frame">
              <img
                src="/assets/nexcoregen-dark-core.webp"
                alt="NexCoreGen Technologies modular crystalline architecture core on dark obsidian grid"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="dark-art-img"
              />
              <div className="dark-art-sheen" aria-hidden="true" />
              <div
                style={{
                  position: 'absolute',
                  left: '1rem',
                  right: '1rem',
                  bottom: '0.9rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  padding: '0.55rem 0.9rem',
                  borderRadius: '10px',
                  background: 'rgba(6, 11, 23, 0.78)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(59, 130, 246, 0.28)',
                  fontSize: '0.74rem',
                  color: '#E2E8F0',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: '#38BDF8', fontWeight: 700 }}>
                  NEXCOREGEN // SYSTEMS ARCHITECTURE
                </span>
                <span style={{ color: '#94A3B8' }}>Multi-Tenant • Cloud • IoT</span>
              </div>
            </div>

            {/* Factual Company Anchor Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                padding: '0.95rem 1.2rem',
                borderRadius: 'var(--radius-md)',
                background: '#081021',
                border: '1px solid rgba(59, 130, 246, 0.24)',
                color: '#FFFFFF',
                fontSize: '0.8rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#E2E8F0' }}>
                <UserCheck size={14} color="#00D2FF" /> {SITE_CONFIG.founderName}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#38BDF8', fontWeight: 600 }}>
                <Calendar size={14} color="#00D2FF" /> Live Since {SITE_CONFIG.establishedDate}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#CBD5E1' }}>
                <MapPin size={14} color="#00D2FF" /> {SITE_CONFIG.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
