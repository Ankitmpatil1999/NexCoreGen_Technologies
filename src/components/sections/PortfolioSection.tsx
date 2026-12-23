import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Clock, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA, type CaseStudy } from '../../data/portfolio';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { AuroraBeamsBackdrop } from '../ui/motion/AuroraBeamsBackdrop';
import { SpotlightCard } from '../ui/motion/SpotlightCard';

const ADMISSION_PIPELINE_PREVIEW = [
  { id: 'capture', label: '01 Lead', detail: 'Web, walk-in, and portal inquiries captured into counselor queues.' },
  { id: 'assign', label: '02 Assign', detail: 'Scoped counselor assignment with IDOR-protected tenant access.' },
  { id: 'outreach', label: '03 Outreach', detail: 'BullMQ-throttled WhatsApp workflow (illustrative preview, no live send).' },
  { id: 'verify', label: '04 Verify', detail: 'Document checklist and counseling follow-up milestones.' },
  { id: 'enroll', label: '05 Enroll', detail: 'Confirmed seat allocation and admission status handoff.' },
];

interface PortfolioSectionProps {
  onNavigateRoute: (route: string) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onNavigateRoute,
  onSelectCaseStudy,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activePipelineIdx, setActivePipelineIdx] = useState<number>(2);

  const featuredPortfolio = PORTFOLIO_DATA.filter(
    (item) => item.id === 'admissionzen' || item.id === 'bhishipe'
  );
  const flagshipCaseStudies = PORTFOLIO_DATA.filter(
    (item) => item.id === 'campusone' || item.id === 'fitcore'
  );

  return (
    <section
      id="portfolio"
      className="section-dark ncg-pad-y"
      style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}
    >
      <AuroraBeamsBackdrop variant="section" />

      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <div style={{ maxWidth: '720px', marginBottom: '2.75rem' }}>
          <div className="ncg-eyebrow-dark">
            <span className="ncg-eyebrow-dot" /> Client Projects &amp; Case Studies
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: '#FFFFFF', marginBottom: '0.6rem' }}>
            Active Client Engagements &amp;{' '}
            <span className="ncg-gradient-text-dark">Engineering Case Studies</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
            Verified engineering work presented with actual business problems and architectures—clearly distinguishing
            client-commissioned engagements from our proprietary products.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '1.5rem',
            marginBottom: '1.75rem',
          }}
        >
          {featuredPortfolio.map((proj) => {
            const isClient = Boolean(proj.isClientProject);
            const accentColor = isClient ? '#F59E0B' : '#22D3EE';
            return (
              <SpotlightCard
                key={proj.id}
                id={proj.id}
                as="article"
                tone="dark"
                accentColor={isClient ? 'rgba(245, 158, 11, 0.15)' : 'rgba(34, 211, 238, 0.16)'}
                style={{
                  borderRadius: '22px',
                  padding: 'clamp(1.5rem, 2.8vw, 2rem)',
                  borderTop: `3px solid ${accentColor}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '1.15rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.38rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '0.3rem 0.75rem',
                        borderRadius: '999px',
                        background: isClient ? 'rgba(245, 158, 11, 0.14)' : 'rgba(34, 211, 238, 0.14)',
                        color: isClient ? '#FCD34D' : '#67E8F9',
                        border: `1px solid ${isClient ? 'rgba(245, 158, 11, 0.36)' : 'rgba(34, 211, 238, 0.34)'}`,
                      }}
                    >
                      {isClient ? <Clock size={13} /> : <Layers size={13} />}
                      {isClient ? 'Client-Commissioned • Active Sprint' : 'Proprietary FinTech Platform'}
                    </span>

                    <span style={{ fontSize: '0.76rem', fontWeight: 600, color: '#94A3B8' }}>
                      {proj.category}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.55rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>
                    {proj.name}
                  </h3>
                  <p style={{ color: '#CBD5E1', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '1.35rem' }}>
                    {proj.tagline}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
                      gap: '0.75rem',
                      marginBottom: '1.3rem',
                    }}
                  >
                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        borderRadius: '14px',
                        padding: '0.9rem 1rem',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94A3B8', marginBottom: '0.35rem' }}>
                        Business Problem
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: 1.55 }}>
                        {proj.problem}
                      </div>
                    </div>

                    <div
                      style={{
                        background: isClient ? 'rgba(245, 158, 11, 0.06)' : 'rgba(34, 211, 238, 0.06)',
                        border: `1px solid ${isClient ? 'rgba(245, 158, 11, 0.22)' : 'rgba(34, 211, 238, 0.22)'}`,
                        borderRadius: '14px',
                        padding: '0.9rem 1rem',
                      }}
                    >
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: accentColor, marginBottom: '0.35rem' }}>
                        Engineered Solution
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#E2E8F0', lineHeight: 1.55 }}>
                        {proj.solution}
                      </div>
                    </div>
                  </div>

                  {proj.id === 'admissionzen' && (
                    <div
                      style={{
                        background: 'rgba(245, 158, 11, 0.07)',
                        border: '1px solid rgba(245, 158, 11, 0.28)',
                        borderRadius: '14px',
                        padding: '0.95rem 1rem',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#FCD34D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Interactive Admission Workflow Preview
                        </span>
                        <span style={{ fontSize: '0.67rem', color: '#FBBF24' }}>Illustrative Stages</span>
                      </div>
                      <div className="mini-pipeline-strip" role="tablist" aria-label="AdmissionZen workflow stages">
                        {ADMISSION_PIPELINE_PREVIEW.map((stage, idx) => (
                          <button
                            key={stage.id}
                            type="button"
                            role="tab"
                            aria-selected={activePipelineIdx === idx}
                            onClick={() => setActivePipelineIdx(idx)}
                            className={`mini-pipeline-step ${activePipelineIdx === idx ? 'is-active' : ''}`}
                          >
                            {stage.label}
                          </button>
                        ))}
                      </div>
                      <div
                        key={activePipelineIdx}
                        className="motion-tab-panel"
                        style={{ fontSize: '0.78rem', color: '#FDE68A', lineHeight: 1.5 }}
                      >
                        {ADMISSION_PIPELINE_PREVIEW[activePipelineIdx].detail}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
                    {proj.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem', color: '#E2E8F0' }}>
                        <CheckCircle2 size={15} color="#34D399" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {proj.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: '0.26rem 0.68rem',
                          background: 'rgba(15, 30, 62, 0.78)',
                          border: '1px solid rgba(56, 189, 248, 0.18)',
                          color: '#CBD5E1',
                          borderRadius: '8px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                    paddingTop: '1.1rem',
                    borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                  }}
                >
                  {proj.id === 'admissionzen' && (
                    <button
                      type="button"
                      onClick={() => onNavigateRoute(ROUTES.ADMISSIONZEN)}
                      className="ui-btn ui-btn-primary"
                      style={{
                        background: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)',
                        boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.5)',
                        borderRadius: '10px',
                      }}
                    >
                      Inspect Client Project <ArrowRight size={15} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(proj)}
                    className="ui-btn ui-btn-secondary"
                    style={{ borderRadius: '10px' }}
                  >
                    View Case Study <ExternalLink size={14} />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Flagship Product Case Study Links */}
        <div
          className="cosmic-glass"
          style={{
            borderRadius: '18px',
            padding: '1.15rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
            <ShieldCheck size={19} color="#22D3EE" />
            <span>Looking for technical case studies on our proprietary products?</span>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            {flagshipCaseStudies.map((study) => (
              <button
                key={study.id}
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="ui-btn ui-btn-secondary"
                style={{ padding: '0.52rem 1rem', fontSize: '0.82rem', borderRadius: '10px' }}
              >
                {study.name} Case Study <ExternalLink size={13} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
