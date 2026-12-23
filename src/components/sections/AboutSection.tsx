import React from 'react';
import { ArrowRight, Layers, Code2, ShieldCheck, MapPin, Calendar } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SITE_CONFIG } from '../../config/site';
import { SpotlightCard } from '../ui/motion/SpotlightCard';
import { MagneticButton } from '../ui/motion/MagneticButton';

const PILLARS = [
  {
    icon: Layers,
    color: '#2563EB',
    bg: 'rgba(37, 99, 235, 0.1)',
    title: 'Software Product Engineering',
    description:
      'We design, own, and evolve multi-tenant SaaS platforms including CampusOne ERP and FitCore OS.',
  },
  {
    icon: Code2,
    color: '#0284C7',
    bg: 'rgba(2, 132, 199, 0.1)',
    title: 'Custom IT & Business Solutions',
    description:
      'Tailored web applications, mobile apps, APIs, and commissioned client platforms like AdmissionZen.',
  },
  {
    icon: ShieldCheck,
    color: '#059669',
    bg: 'rgba(5, 150, 105, 0.1)',
    title: 'Security & Architecture First',
    description:
      'Direct senior architectural governance with tenant isolation, clean TypeScript codebases, and reliable deployments.',
  },
];

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="section-light bg-tech-dots-light ncg-pad-y"
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(2.25rem, 5vw, 4.25rem)',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Crisp Corporate Editorial Story */}
          <div>
            <div className="ncg-eyebrow-light">
              <span className="ncg-eyebrow-dot" /> About NexCoreGen
            </div>

            <h2
              style={{
                fontSize: 'var(--text-section)',
                color: '#071A3A',
                marginBottom: '1.1rem',
                lineHeight: 1.14,
              }}
            >
              A Software Product &amp; Custom IT{' '}
              <span className="ncg-gradient-text-light">Engineering Company</span>
            </h2>

            <p style={{ color: '#475569', fontSize: 'var(--text-body-lg)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Headquartered in {SITE_CONFIG.location} and launched live on{' '}
              <strong style={{ color: '#071A3A' }}>{SITE_CONFIG.establishedDate}</strong>,{' '}
              <strong style={{ color: '#071A3A' }}>{SITE_CONFIG.brandName}</strong> combines the discipline of a
              product company with the agility of a dedicated custom engineering partner.
            </p>

            {/* 3 Structured Editorial Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.85rem' }}>
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <SpotlightCard
                    key={pillar.title}
                    tone="light"
                    style={{
                      padding: '1.05rem 1.2rem',
                      borderRadius: '16px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.95rem',
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: pillar.bg,
                        color: pillar.color,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', color: '#071A3A', margin: '0 0 0.25rem 0' }}>
                        {pillar.title}
                      </h3>
                      <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.55, margin: 0 }}>
                        {pillar.description}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <MagneticButton href="#services" variant="primary" style={{ padding: '0.78rem 1.45rem' }}>
                Explore Services <ArrowRight size={15} />
              </MagneticButton>
              <MagneticButton href="#products" variant="secondary" style={{ padding: '0.78rem 1.35rem' }}>
                See Flagship Products
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: High-Contrast Dark Obsidian Architecture Visual on Crisp Light Canvas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="dark-art-frame">
              <img
                src="/assets/nexcoregen-dark-core.webp"
                alt="NexCoreGen modular crystalline software architecture illustration"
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
                  bottom: '0.95rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  padding: '0.62rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(4, 10, 24, 0.86)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(34, 211, 238, 0.3)',
                  fontSize: '0.74rem',
                  color: '#E2E8F0',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: '#22D3EE', fontWeight: 700 }}>
                  NEXCOREGEN // SYSTEMS ARCHITECTURE
                </span>
                <span style={{ color: '#94A3B8' }}>Multi-Tenant • Cloud • IoT</span>
              </div>
            </div>

            {/* Clean Light Corporate Fact Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                padding: '0.95rem 1.25rem',
                borderRadius: '16px',
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                boxShadow: '0 8px 24px -16px rgba(7, 26, 58, 0.14)',
                fontSize: '0.82rem',
                color: '#334155',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600, color: '#071A3A' }}>
                <Calendar size={15} color="#2563EB" /> Live Since {SITE_CONFIG.establishedDate}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 500 }}>
                <MapPin size={15} color="#0284C7" /> {SITE_CONFIG.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
