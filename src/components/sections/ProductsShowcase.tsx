import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Dumbbell,
  Play,
  Users,
  CalendarCheck,
  Wallet,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { MagneticButton } from '../ui/motion/MagneticButton';

interface ProductsShowcaseProps {
  onNavigateRoute: (route: string, hash?: string) => void;
  onOpenFitCoreVideo: () => void;
}

const CAMPUS_PREVIEW_TABS = {
  admissions: {
    label: 'Admissions',
    metricA: { label: 'Inquiries Tracked', value: '1,240' },
    metricB: { label: 'Verified Seats', value: '684' },
    rows: [
      { title: 'B.Tech CSE — Batch 2026', tag: 'Document Check', status: 'In Review' },
      { title: 'Merit Seat Allocation', tag: 'Registrar Queue', status: 'Synced' },
    ],
  },
  attendance: {
    label: 'Attendance',
    metricA: { label: 'Daily Average', value: '92.8%' },
    metricB: { label: 'Departments', value: '8 Active' },
    rows: [
      { title: 'Morning Biometric & Roll Sync', tag: 'Faculty Portal', status: 'Live' },
      { title: 'Parent Absence Alerts', tag: 'Notification Queue', status: 'Ready' },
    ],
  },
  fees: {
    label: 'Fees (64-bit)',
    metricA: { label: 'Precision Engine', value: '0.00 Drift' },
    metricB: { label: 'Collection Rate', value: '93.4%' },
    rows: [
      { title: 'Tuition + Scholarship Ledger', tag: 'Integer Paise', status: 'Balanced' },
      { title: 'Receipt & Audit Export', tag: 'Accountant View', status: 'Verified' },
    ],
  },
  exams: {
    label: 'Examinations',
    metricA: { label: 'Hall Tickets', value: '2,420' },
    metricB: { label: 'CO-PO Mapping', value: 'NBA Ready' },
    rows: [
      { title: 'Semester Grade Card Generation', tag: 'Exam Cell', status: 'Published' },
      { title: 'Internal Marks Verification', tag: 'HOD Approval', status: 'Locked' },
    ],
  },
} as const;

type CampusTabKey = keyof typeof CAMPUS_PREVIEW_TABS;

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  onNavigateRoute,
  onOpenFitCoreVideo,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [campusTab, setCampusTab] = useState<CampusTabKey>('admissions');
  const currentCampus = CAMPUS_PREVIEW_TABS[campusTab];

  return (
    <section
      id="products"
      className="section-light-white bg-tech-grid-light ncg-pad-y"
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div ref={ref} className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 3.25rem auto' }}>
          <div className="ncg-eyebrow-light">
            <span className="ncg-eyebrow-dot" /> Proprietary Software Products
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: '#071A3A', marginBottom: '0.7rem' }}>
            Flagship Platforms Built by{' '}
            <span className="ncg-gradient-text-light">NexCoreGen</span>
          </h2>
          <p style={{ color: '#475569', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
            Purpose-built commercial software products—each engineered with its own domain workflow, security model,
            and interactive operations console.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* 1. CampusOne ERP Showcase (Royal Blue & Electric Cyan Identity) */}
          <article id="campusone" className="ncg-product-feature-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.15rem' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '15px',
                    background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    boxShadow: '0 10px 24px -8px rgba(37, 99, 235, 0.55)',
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={26} />
                </div>
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: '#1D4ED8',
                      marginBottom: '0.15rem',
                    }}
                  >
                    School &amp; College Management ERP
                  </span>
                  <h3 style={{ fontSize: '1.75rem', color: '#071A3A', margin: 0 }}>CampusOne ERP</h3>
                </div>
              </div>

              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: 1.68, marginBottom: '1.35rem' }}>
                A unified institutional operating system bringing admissions, academics, attendance, 64-bit Paise fee
                accounting, and examination workflows into one isolated multi-tenant ERP.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                  marginBottom: '1.65rem',
                }}
              >
                {[
                  'Academic & Timetable Management',
                  'Admissions & Student Lifecycle',
                  '64-Bit Integer Fee Ledger',
                  'Examinations & Role Portals',
                ].map((feat) => (
                  <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', color: '#1E293B', fontWeight: 600 }}>
                    <CheckCircle2 size={15} color="#2563EB" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <MagneticButton
                  variant="primary"
                  onClick={() => onNavigateRoute(ROUTES.CAMPUSONE)}
                  style={{ padding: '0.78rem 1.4rem' }}
                >
                  Explore CampusOne <ArrowRight size={15} />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  onClick={() => onNavigateRoute(ROUTES.CAMPUSONE, '#demo-request')}
                  style={{ padding: '0.78rem 1.3rem' }}
                >
                  Request Demo
                </MagneticButton>
              </div>
            </div>

            {/* Interactive CampusOne Desktop Dashboard Preview */}
            <div className="card-dashboard product-dashboard-layered" style={{ borderRadius: '20px', overflow: 'hidden' }}>
              <div
                style={{
                  padding: '0.8rem 1rem',
                  background: 'rgba(15, 23, 42, 0.9)',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#67E8F9', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ClipboardList size={14} /> campusone.erp / module-console
                </span>
                <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#FDE68A', textTransform: 'uppercase' }}>
                  Illustrative Demo
                </span>
              </div>

              <div style={{ padding: '1.15rem' }}>
                <div
                  role="tablist"
                  aria-label="CampusOne preview modules"
                  style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1rem' }}
                >
                  {(Object.keys(CAMPUS_PREVIEW_TABS) as CampusTabKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={campusTab === key}
                      onClick={() => setCampusTab(key)}
                      className={`ncg-product-tab-btn ${campusTab === key ? 'is-active' : ''}`}
                    >
                      {CAMPUS_PREVIEW_TABS[key].label}
                    </button>
                  ))}
                </div>

                <div key={campusTab} className="motion-tab-panel">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem', marginBottom: '0.85rem' }}>
                    <div style={{ background: 'rgba(37, 99, 235, 0.16)', border: '1px solid rgba(96, 165, 250, 0.28)', borderRadius: '12px', padding: '0.85rem' }}>
                      <div style={{ fontSize: '0.72rem', color: '#93C5FD', marginBottom: '0.2rem' }}>{currentCampus.metricA.label}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>{currentCampus.metricA.value}</div>
                    </div>
                    <div style={{ background: 'rgba(6, 182, 212, 0.14)', border: '1px solid rgba(34, 211, 238, 0.28)', borderRadius: '12px', padding: '0.85rem' }}>
                      <div style={{ fontSize: '0.72rem', color: '#67E8F9', marginBottom: '0.2rem' }}>{currentCampus.metricB.label}</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>{currentCampus.metricB.value}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {currentCampus.rows.map((row) => (
                      <div
                        key={row.title}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.45rem',
                          padding: '0.6rem 0.8rem',
                          borderRadius: '10px',
                          background: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(148, 163, 184, 0.12)',
                          fontSize: '0.78rem',
                        }}
                      >
                        <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{row.title}</span>
                        <span style={{ color: '#94A3B8' }}>{row.tag}</span>
                        <span style={{ color: '#38BDF8', fontWeight: 700 }}>{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 2. FitCore OS Showcase (Emerald Identity — Desktop + Mobile Preview) */}
          <article id="fitcore" className="ncg-product-feature-card is-reversed">
            {/* Desktop & Mobile Dual Preview Stage */}
            <div
              className="card-dashboard product-dashboard-layered"
              style={{
                borderRadius: '20px',
                padding: '1.25rem',
                background:
                  'radial-gradient(ellipse 75% 65% at 0% 0%, rgba(16, 185, 129, 0.2) 0%, transparent 65%), linear-gradient(160deg, #0A182D 0%, #050C1B 100%)',
                borderColor: 'rgba(52, 211, 153, 0.28)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem',
                  fontSize: '0.72rem',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: '#6EE7B7', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Wifi size={14} /> fitcore.os / desktop + mobile pass
                </span>
                <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#FDE68A', textTransform: 'uppercase' }}>
                  Sample Data
                </span>
              </div>

              <div className="ncg-fitcore-stage-grid">
                {/* Gym Owner Mini Dashboard */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(52, 211, 153, 0.2)',
                    borderRadius: '14px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#FFFFFF' }}>
                    Gym Owner Operations
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem' }}>
                    <div style={{ background: 'rgba(16, 185, 129, 0.14)', borderRadius: '10px', padding: '0.6rem' }}>
                      <div style={{ fontSize: '0.66rem', color: '#6EE7B7' }}>Active Members</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF' }}>348</div>
                    </div>
                    <div style={{ background: 'rgba(6, 182, 212, 0.14)', borderRadius: '10px', padding: '0.6rem' }}>
                      <div style={{ fontSize: '0.66rem', color: '#67E8F9' }}>Today&apos;s Taps</div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF' }}>124</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.72rem', color: '#CBD5E1' }}>
                    <ShieldCheck size={14} color="#34D399" /> Turnstile &amp; WhatsApp billing synced
                  </div>
                </div>

                {/* Member Mobile App Frame */}
                <div className="phone-pair" style={{ padding: 0 }}>
                  <div className="phone phone-a" style={{ width: '54%', maxWidth: '132px' }}>
                    <div className="phone-ui">
                      <div className="phone-brand">FitCore</div>
                      <div className="phone-label">Today&apos;s Check-ins</div>
                      <div className="phone-value">124</div>
                      <div className="phone-pill">Check In</div>
                    </div>
                  </div>
                  <div className="phone phone-b" style={{ width: '52%', maxWidth: '126px' }}>
                    <div className="phone-ui">
                      <div className="phone-brand">Pass</div>
                      <div className="phone-label">Member Hub</div>
                      <div className="phone-grid">
                        <span><Users /></span>
                        <span><CalendarCheck /></span>
                        <span><Wallet /></span>
                        <span><BarChart3 /></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.15rem' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '15px',
                    background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    boxShadow: '0 10px 24px -8px rgba(16, 185, 129, 0.55)',
                    flexShrink: 0,
                  }}
                >
                  <Dumbbell size={26} />
                </div>
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: '#047857',
                      marginBottom: '0.15rem',
                    }}
                  >
                    Gym &amp; Fitness Management SaaS
                  </span>
                  <h3 style={{ fontSize: '1.75rem', color: '#071A3A', margin: 0 }}>FitCore OS</h3>
                </div>
              </div>

              <p style={{ color: '#475569', fontSize: '0.98rem', lineHeight: 1.68, marginBottom: '1.35rem' }}>
                A complete cloud and hardware-ready platform for gyms and fitness clubs—connecting member profiles,
                trainers, NFC/QR attendance gates, subscription renewals, and business analytics.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                  marginBottom: '1.65rem',
                }}
              >
                {[
                  'Member & Trainer Management',
                  'QR & NFC Attendance Access',
                  'Plans & Billing Automation',
                  'Owner & Member Mobile Apps',
                ].map((feat) => (
                  <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', color: '#1E293B', fontWeight: 600 }}>
                    <CheckCircle2 size={15} color="#059669" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                <MagneticButton
                  variant="emerald"
                  onClick={() => onNavigateRoute(ROUTES.FITCORE)}
                  style={{ padding: '0.78rem 1.4rem' }}
                >
                  Explore FitCore <ArrowRight size={15} />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  onClick={() => onNavigateRoute(ROUTES.FITCORE, '#book-demo')}
                  style={{ padding: '0.78rem 1.3rem' }}
                >
                  Request Demo
                </MagneticButton>
                <button
                  type="button"
                  onClick={onOpenFitCoreVideo}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                    background: 'none',
                    border: 'none',
                    color: '#047857',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    padding: '0.4rem 0.25rem',
                  }}
                >
                  <Play size={14} /> Watch Demo Reel
                </button>
              </div>
            </div>
          </article>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#64748B', marginTop: '1.75rem' }}>
          Product interface previews above are illustrative demonstrations using sample figures.
        </p>
      </div>
    </section>
  );
};
