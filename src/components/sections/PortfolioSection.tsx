import React, { useState } from 'react';
import { PORTFOLIO_DATA, type CaseStudy } from '../../data/portfolio';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface PortfolioSectionProps {
  onNavigateRoute: (route: string) => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const AZ_STEPS = [
  { label: '01 Lead', detail: 'Bulk CSV and web inquiries imported and deduplicated in seconds.' },
  { label: '02 Scope', detail: 'Each counselor sees only assigned leads via backend IDOR protection.' },
  {
    label: '03 Queue',
    detail: 'BullMQ queues rate-limited WhatsApp templates cleanly without API throttling (illustrative preview).',
  },
  { label: '04 Counsel', detail: 'Counselors track document verification and campus visits in one view.' },
  { label: '05 Enroll', detail: 'Confirmed admissions hand off smoothly to enrollment records.' },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onNavigateRoute,
  onSelectCaseStudy,
}) => {
  const [azStage, setAzStage] = useState(2);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const admissionZenStudy = PORTFOLIO_DATA.find((c) => c.id === 'admissionzen');
  const bhishiPeStudy = PORTFOLIO_DATA.find((c) => c.id === 'bhishipe');

  return (
    <section id="portfolio" className="cd-chapter cd-chap-projects">
      <div
        ref={ref}
        className={`cd-wrap reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <h2 className="cd-h2">
          Selected <em>client &amp; fintech</em> work.
        </h2>
        <p className="cd-lead">
          Real software engineered to solve operational challenges—presented clearly without
          inflated claims.
        </p>

        <div className="cd-proj-grid">
          {/* AdmissionZen Interactive Card */}
          <article className="cd-proj-stage">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: '#FBBF24',
                  marginBottom: '8px',
                }}
              >
                ACTIVE CLIENT PROJECT
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                AdmissionZen
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.62,
                  color: 'var(--ink-muted)',
                  marginBottom: '18px',
                }}
              >
                Commissioned admission CRM replacing spreadsheet follow-ups with fast lead import,
                counselor isolation, and rate-limited WhatsApp outreach.
              </p>

              <div className="cd-proj-interactive">
                <div className="cd-stage-pills" role="tablist" aria-label="AdmissionZen workflow preview">
                  {AZ_STEPS.map((step, idx) => (
                    <button
                      key={step.label}
                      type="button"
                      role="tab"
                      aria-selected={azStage === idx}
                      className={`cd-stage-pill ${azStage === idx ? 'on' : ''}`}
                      onClick={() => setAzStage(idx)}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#FDE68A', lineHeight: 1.55 }}>
                  {AZ_STEPS[azStage].detail}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                paddingTop: '14px',
                borderTop: '1px solid var(--hair)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                React &bull; Node.js &bull; MongoDB &bull; BullMQ
              </span>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                {admissionZenStudy && (
                  <button
                    type="button"
                    className="cd-foot-btn"
                    style={{ fontWeight: 600, color: 'var(--ink-soft)', fontSize: '0.84rem', lineHeight: 1.4 }}
                    onClick={() => onSelectCaseStudy(admissionZenStudy)}
                  >
                    View Case Study
                  </button>
                )}
                <button
                  type="button"
                  className="cd-foot-btn"
                  style={{ fontWeight: 700, color: '#FBBF24', fontSize: '0.88rem', lineHeight: 1.4 }}
                  onClick={() => onNavigateRoute(ROUTES.ADMISSIONZEN)}
                >
                  Explore Project &rarr;
                </button>
              </div>
            </div>
          </article>

          {/* BhishiPe Card */}
          <article className="cd-proj-stage">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: 'var(--cyan)',
                  marginBottom: '8px',
                }}
              >
                PROPRIETARY FINTECH PLATFORM
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                BhishiPe
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.62,
                  color: 'var(--ink-muted)',
                  marginBottom: '18px',
                }}
              >
                Digitizes traditional community savings groups with transparent auction bidding,
                automated double-entry ledgers, and UPI settlement tracking.
              </p>

              <div className="cd-proj-interactive">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '10px',
                    fontSize: '0.83rem',
                    color: '#E2E8F0',
                  }}
                >
                  <div style={{ padding: '11px', borderRadius: '9px', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)' }}>
                    Live Group Bidding
                  </div>
                  <div style={{ padding: '11px', borderRadius: '9px', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(96,165,250,0.2)' }}>
                    Double-Entry Ledger
                  </div>
                  <div style={{ padding: '11px', borderRadius: '9px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
                    Automated Payouts
                  </div>
                  <div style={{ padding: '11px', borderRadius: '9px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--hair)' }}>
                    UPI Audit Trail
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                paddingTop: '14px',
                borderTop: '1px solid var(--hair)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                React Native &bull; Node.js &bull; PostgreSQL &bull; Prisma
              </span>
              {bhishiPeStudy && (
                <button
                  type="button"
                  className="cd-foot-btn"
                  style={{ fontWeight: 700, color: 'var(--cyan)', fontSize: '0.88rem', lineHeight: 1.4 }}
                  onClick={() => onSelectCaseStudy(bhishiPeStudy)}
                >
                  View Case Study &rarr;
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
