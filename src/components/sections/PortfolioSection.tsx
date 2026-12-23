import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Clock, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA, type CaseStudy } from '../../data/portfolio';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';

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

  // Highlight AdmissionZen (active client project) & BhishiPe (FinTech platform)
  // without duplicating the full CampusOne & FitCore showcases shown above
  const featuredPortfolio = PORTFOLIO_DATA.filter(
    (item) => item.id === 'admissionzen' || item.id === 'bhishipe'
  );
  const flagshipCaseStudies = PORTFOLIO_DATA.filter(
    (item) => item.id === 'campusone' || item.id === 'fitcore'
  );

  return (
    <section
      id="portfolio"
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
        <div style={{ maxWidth: '720px', marginBottom: '2.75rem' }}>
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
            Client Projects &amp; Portfolio
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.6rem' }}>
            Active Client Engagements &amp; Engineering Case Studies
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
            Real-world platforms engineered for specific business workflows, clearly distinguishing client-commissioned
            engagements from our own proprietary products.
          </p>
        </div>

        {/* Featured Case Study Cards (AdmissionZen + BhishiPe) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          {featuredPortfolio.map((proj) => {
            const isClient = Boolean(proj.isClientProject);
            return (
              <article
                key={proj.id}
                id={proj.id}
                className="card-case-study"
                style={{
                  borderTop: `3px solid ${isClient ? '#D97706' : '#1769E0'}`,
                }}
              >
                <div>
                  {/* Status & Ownership Row */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-pill)',
                        background: isClient ? '#FEF3C7' : '#EFF6FF',
                        color: isClient ? '#92400E' : '#1D4ED8',
                        border: `1px solid ${isClient ? '#FCD34D' : '#BFDBFE'}`,
                      }}
                    >
                      {isClient ? <Clock size={13} /> : <Layers size={13} />}
                      {isClient ? 'Client-Commissioned • Active Sprint' : 'Proprietary FinTech Platform'}
                    </span>

                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {proj.category}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
                    {proj.name}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {proj.tagline}
                  </p>

                  {/* Compact Problem & Solution Block */}
                  <div
                    style={{
                      background: 'var(--bg-page)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.95rem 1rem',
                      marginBottom: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem',
                    }}
                  >
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong style={{ color: '#F8FAFC' }}>Challenge:</strong> {proj.problem}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong style={{ color: '#38BDF8' }}>Solution:</strong> {proj.solution}
                    </div>
                  </div>

                  {/* Interactive Illustrative Admission Pipeline for AdmissionZen */}
                  {proj.id === 'admissionzen' && (
                    <div
                      style={{
                        background: 'rgba(245, 158, 11, 0.08)',
                        border: '1px solid rgba(245, 158, 11, 0.28)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.85rem',
                        marginBottom: '1.15rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#FCD34D', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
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
                        style={{ fontSize: '0.76rem', color: '#FDE68A', lineHeight: 1.45 }}
                      >
                        {ADMISSION_PIPELINE_PREVIEW[activePipelineIdx].detail}
                      </div>
                    </div>
                  )}

                  {/* Key Capabilities */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    {proj.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', color: 'var(--text-dark)' }}>
                        <CheckCircle2 size={14} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Chips */}
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {proj.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: '0.22rem 0.6rem',
                          background: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                          borderRadius: 'var(--radius-xs)',
                          fontSize: '0.73rem',
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-light)',
                  }}
                >
                  {proj.id === 'admissionzen' && (
                    <button
                      type="button"
                      onClick={() => onNavigateRoute(ROUTES.ADMISSIONZEN)}
                      className="ui-btn ui-btn-primary"
                      style={{ background: '#B45309', boxShadow: '0 4px 12px rgba(180, 83, 9, 0.24)' }}
                    >
                      Inspect Client Project <ArrowRight size={15} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(proj)}
                    className="ui-btn ui-btn-secondary"
                  >
                    View Case Study <ExternalLink size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact Flagship Product Case Study Links (no duplicate product showcase) */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.15rem 1.4rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <ShieldCheck size={18} color="var(--color-primary)" />
            <span>
              Looking for technical case studies on our proprietary products?
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            {flagshipCaseStudies.map((study) => (
              <button
                key={study.id}
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="ui-btn ui-btn-secondary"
                style={{ padding: '0.48rem 0.95rem', fontSize: '0.82rem' }}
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
