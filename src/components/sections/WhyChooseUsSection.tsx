import React from 'react';
import { Layers, ShieldCheck, Code2, Palette, Database, LifeBuoy } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'Scalable Software Architecture',
    description: 'Modular full-stack systems engineered to handle growing user loads, async queues, and complex workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Security-Focused Development',
    description: 'Role-based access control, backend IDOR isolation, input validation, and integer-based financial ledgers.',
  },
  {
    icon: Code2,
    title: 'Modern Engineering Practices',
    description: 'Type-safe TypeScript codebases, clean API contracts, automated verification, and maintainable releases.',
  },
  {
    icon: Palette,
    title: 'User-Centred Design',
    description: 'Structured interfaces tailored for daily institutional staff, business operators, and mobile users.',
  },
  {
    icon: Database,
    title: 'Multi-Tenant Architecture',
    description: 'Logical and physical tenant separation enabling SaaS platforms to onboard multiple organizations safely.',
  },
  {
    icon: LifeBuoy,
    title: 'Long-Term Support',
    description: 'Direct founder-led engineering continuity from initial discovery through post-launch maintenance.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="why-us"
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--color-navy)',
        color: '#FFFFFF',
      }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left Sticky Editorial Column */}
          <div>
            <div
              style={{
                color: '#00D2FF',
                fontWeight: 700,
                fontSize: 'var(--text-label)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              Why NexCoreGen
            </div>
            <h2
              style={{
                fontSize: 'var(--text-section)',
                color: '#FFFFFF',
                marginBottom: '1rem',
                lineHeight: 1.15,
              }}
            >
              Built on Engineering Discipline, Not Shortcuts
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
              We focus on architectural clarity, data integrity, and responsive execution so your software remains
              reliable as your institution or business grows.
            </p>
          </div>

          {/* Right 6-Capability Structured Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '1.1rem',
            }}
          >
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.35rem',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(0, 210, 255, 0.12)',
                      color: '#00D2FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.9rem',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 style={{ fontSize: '1.02rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                    {cap.title}
                  </h3>
                  <p style={{ color: '#CBD5E1', fontSize: '0.84rem', lineHeight: 1.55, margin: 0 }}>
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
