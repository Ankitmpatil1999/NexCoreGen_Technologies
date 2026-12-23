import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DEVELOPMENT_PROCESS_STEPS } from '../../data/techStack';
import { useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * Aceternity Timeline + AnimMasterLib Scroll Progress Beam inspired
 * 7-Stage Interactive Engineering Workflow:
 * Discovery -> Planning -> Design -> Development -> Testing -> Deployment -> Support
 */
export const DevelopmentProcess: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.15 });
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeStep = DEVELOPMENT_PROCESS_STEPS[activeIndex] || DEVELOPMENT_PROCESS_STEPS[0];
  const fillFraction =
    DEVELOPMENT_PROCESS_STEPS.length > 1
      ? activeIndex / (DEVELOPMENT_PROCESS_STEPS.length - 1)
      : 1;

  return (
    <section
      id="process"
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
          <div style={{ maxWidth: '680px' }}>
            <div className="ncg-eyebrow-dark">
              <span className="ncg-eyebrow-dot" /> Development Process
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: '#FFFFFF', marginBottom: '0.6rem' }}>
              Seven Clear Stages From{' '}
              <span className="ncg-gradient-text-dark">Discovery to Support</span>
            </h2>
            <p style={{ color: '#94A3B8', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
              Select any stage along our interactive timeline to inspect milestones and deliverables.
            </p>
          </div>

          <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous workflow stage"
              className="ui-btn ui-btn-secondary"
              style={{ padding: '0.55rem 0.8rem', borderRadius: '10px', opacity: activeIndex === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.min(DEVELOPMENT_PROCESS_STEPS.length - 1, i + 1))}
              disabled={activeIndex === DEVELOPMENT_PROCESS_STEPS.length - 1}
              aria-label="Next workflow stage"
              className="ui-btn ui-btn-secondary"
              style={{ padding: '0.55rem 0.8rem', borderRadius: '10px', opacity: activeIndex === DEVELOPMENT_PROCESS_STEPS.length - 1 ? 0.45 : 1 }}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* 7-Stage Interactive Rail */}
        <div className="ncg-timeline-rail" role="tablist" aria-label="Seven-stage development workflow">
          <div className="ncg-timeline-line" aria-hidden="true">
            <div
              className="ncg-timeline-line-fill"
              style={{ transform: `scaleX(${isVisible ? Math.max(0.08, fillFraction) : 0})` }}
            />
          </div>

          {DEVELOPMENT_PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`ncg-timeline-step-btn ${isActive ? 'is-active' : ''} ${isCompleted ? 'is-completed' : ''}`}
              >
                <span className="ncg-timeline-node">{step.stepNumber}</span>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: isActive ? '#FFFFFF' : '#CBD5E1' }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: isActive ? '#67E8F9' : '#64748B', marginTop: '0.15rem' }}>
                    {step.phase}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Spotlight Panel */}
        <div
          key={activeStep.stepNumber}
          className="cosmic-glass motion-tab-panel"
          style={{
            borderRadius: '22px',
            padding: 'clamp(1.5rem, 3vw, 2.25rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#22D3EE', fontWeight: 700, marginBottom: '0.6rem' }}>
              <span>STAGE {activeStep.stepNumber} OF 07</span>
              <span>•</span>
              <span>{activeStep.phase.toUpperCase()}</span>
            </div>
            <h3 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.75rem)', color: '#FFFFFF', marginBottom: '0.6rem' }}>
              {activeStep.stepNumber} — {activeStep.title}
            </h3>
            <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
              {activeStep.description}
            </p>
          </div>

          <div
            style={{
              background: 'rgba(4, 10, 24, 0.72)',
              border: '1px solid rgba(34, 211, 238, 0.24)',
              borderRadius: '16px',
              padding: '1.25rem 1.4rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94A3B8' }}>
              Key Stage Output
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '1.02rem', fontWeight: 700, color: '#FFFFFF' }}>
              <CheckCircle2 size={18} color="#34D399" />
              <span>{activeStep.deliverable}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.5 }}>
              Reviewed with your stakeholders before moving to the next engineering milestone.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
