import React from 'react';
import { DEVELOPMENT_PROCESS_STEPS } from '../../data/techStack';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const DevelopmentProcess: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="process"
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--bg-white)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="container">
        <div style={{ maxWidth: '680px', marginBottom: '3rem' }}>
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
            Development Process
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
            From Discovery to Production Launch
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
            A transparent five-stage workflow designed to keep architecture, timelines, and quality aligned.
          </p>
        </div>

        <div
          ref={ref}
          className={`process-timeline-wrap ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Desktop Progressive Horizontal Connecting Line */}
          <div className="process-timeline-track" aria-hidden="true">
            <div className="process-timeline-progress" />
          </div>

          <div className="process-steps-grid">
            {DEVELOPMENT_PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.stepNumber}
                className={isVisible ? `motion-slide-up motion-stagger-${idx + 1}` : ''}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-navy)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '3px solid var(--bg-white)',
                    boxShadow: '0 6px 16px rgba(7, 26, 58, 0.16)',
                  }}
                >
                  {step.stepNumber}
                </div>

                <h3 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', margin: 0 }}>
                  {step.stepNumber} — {step.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.55, margin: 0 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
