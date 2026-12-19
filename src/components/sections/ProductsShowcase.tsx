import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Users,
  CalendarCheck,
  Calculator,
  BookOpen,
  BarChart3,
  Dumbbell,
  QrCode,
  Activity,
  Play,
  Lock,
  Radio,
  CheckCircle2,
} from 'lucide-react';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ProductsShowcaseProps {
  onNavigateRoute: (route: string, hash?: string) => void;
  onOpenFitCoreVideo: () => void;
}

type CampusPreviewLens = 'attendance' | 'fees' | 'academics';

const CAMPUS_LENS_DATA: Record<
  CampusPreviewLens,
  {
    label: string;
    metricLabel: string;
    bars: Array<{ label: string; pct: number; color: string }>;
    footerNote: string;
  }
> = {
  attendance: {
    label: 'Attendance',
    metricLabel: 'Illustrative Department Attendance (%)',
    bars: [
      { label: 'CSE', pct: 94, color: '#38BDF8' },
      { label: 'ECE', pct: 89, color: '#60A5FA' },
      { label: 'ME', pct: 86, color: '#3B82F6' },
      { label: 'IT', pct: 92, color: '#00D2FF' },
      { label: 'MBA', pct: 90, color: '#60A5FA' },
    ],
    footerNote: 'Sample data • Biometric & RFID sync',
  },
  fees: {
    label: 'Fee Ledger',
    metricLabel: 'Illustrative Term Collection Progress (%)',
    bars: [
      { label: 'Sem 1', pct: 96, color: '#4ADE80' },
      { label: 'Sem 3', pct: 88, color: '#38BDF8' },
      { label: 'Sem 5', pct: 91, color: '#60A5FA' },
      { label: 'Sem 7', pct: 95, color: '#4ADE80' },
      { label: 'Hostel', pct: 84, color: '#38BDF8' },
    ],
    footerNote: 'Sample data • 64-bit integer Paise ledger',
  },
  academics: {
    label: 'Academics',
    metricLabel: 'Illustrative NBA CO-PO Attainment (%)',
    bars: [
      { label: 'CO1', pct: 85, color: '#38BDF8' },
      { label: 'CO2', pct: 91, color: '#00D2FF' },
      { label: 'CO3', pct: 79, color: '#60A5FA' },
      { label: 'CO4', pct: 88, color: '#38BDF8' },
      { label: 'CO5', pct: 93, color: '#4ADE80' },
    ],
    footerNote: 'Sample data • Automated accreditation reports',
  },
};

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  onNavigateRoute,
  onOpenFitCoreVideo,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [campusLens, setCampusLens] = useState<CampusPreviewLens>('attendance');
  const [nfcSimulated, setNfcSimulated] = useState<boolean>(false);

  const activeCampusLens = CAMPUS_LENS_DATA[campusLens];

  return (
    <section
      id="products"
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
        {/* Unified Section Heading */}
        <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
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
            Our Products
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.6rem' }}>
            Proprietary Software Platforms Built for Real Operations
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
            Flagship operating systems designed and engineered in-house by NexCoreGen Technologies for higher
            education institutions and fitness businesses.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* ==============================================================
              PRODUCT 1: CAMPUSONE ERP
             ============================================================== */}
          <div id="campusone" className="card-product" style={{ background: 'var(--bg-page)' }}>
            <div className="product-split-grid">
              {/* Left Info */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: '#1D4ED8',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '0.65rem',
                  }}
                >
                  <GraduationCap size={16} /> Higher Education ERP
                </div>

                <h3 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
                  CampusOne ERP
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                  A dual-database multi-tenant College ERP for engineering colleges and universities—unifying student
                  records, attendance, a 64-bit Paise financial ledger, academic workflows, and NBA/NAAC reporting.
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 175px), 1fr))',
                    gap: '0.65rem',
                    marginBottom: '1.75rem',
                  }}
                >
                  {[
                    { icon: Users, label: 'Student Management' },
                    { icon: CalendarCheck, label: 'Attendance Overview' },
                    { icon: Calculator, label: 'Fee & Paise Ledger' },
                    { icon: BookOpen, label: 'Academic Management' },
                    { icon: BarChart3, label: 'NBA / NAAC Reports' },
                  ].map((mod) => {
                    const Icon = mod.icon;
                    return (
                      <div
                        key={mod.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: 'var(--color-navy)',
                        }}
                      >
                        <Icon size={15} color="#1D4ED8" style={{ flexShrink: 0 }} />
                        <span>{mod.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(ROUTES.CAMPUSONE)}
                    className="ui-btn ui-btn-primary"
                    style={{ background: '#1D4ED8' }}
                  >
                    Explore CampusOne <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(ROUTES.CAMPUSONE, '#demo-request')}
                    className="ui-btn ui-btn-secondary"
                  >
                    Request a Demo
                  </button>
                </div>
              </div>

              {/* Right: Layered Illustrative Desktop Dashboard Preview */}
              <div className="card-dashboard product-dashboard-layered">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.7rem 1rem',
                    background: '#0F172A',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#CBD5E1' }}>
                    <Lock size={12} color="#38BDF8" /> campusone.edu.in / erp-console
                  </div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Illustrative Product Preview
                  </span>
                </div>

                <div style={{ padding: '1.15rem' }}>
                  {/* Interactive Lens Switcher */}
                  <div
                    role="tablist"
                    aria-label="CampusOne preview views"
                    style={{
                      display: 'flex',
                      gap: '0.4rem',
                      marginBottom: '0.9rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    {(['attendance', 'fees', 'academics'] as CampusPreviewLens[]).map((lensKey) => {
                      const active = campusLens === lensKey;
                      return (
                        <button
                          key={lensKey}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setCampusLens(lensKey)}
                          style={{
                            padding: '0.3rem 0.72rem',
                            borderRadius: '999px',
                            border: `1px solid ${active ? '#38BDF8' : 'rgba(255,255,255,0.12)'}`,
                            background: active ? 'rgba(56, 189, 248, 0.16)' : 'rgba(255,255,255,0.03)',
                            color: active ? '#FFFFFF' : '#94A3B8',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all 180ms ease',
                          }}
                        >
                          {CAMPUS_LENS_DATA[lensKey].label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Top Illustrative KPI Strip */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 135px), 1fr))',
                      gap: '0.7rem',
                      marginBottom: '0.95rem',
                    }}
                  >
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.75rem' }}>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8', fontWeight: 700 }}>SAMPLE ROSTER</div>
                      <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.18rem' }}>4,820</div>
                      <div style={{ fontSize: '0.67rem', color: '#93C5FD' }}>Multi-Dept Students</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.75rem' }}>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8', fontWeight: 700 }}>FEE LEDGER</div>
                      <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#38BDF8', marginTop: '0.18rem' }}>64-bit Paise</div>
                      <div style={{ fontSize: '0.67rem', color: '#CBD5E1' }}>Zero Rounding Drift</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.75rem' }}>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8', fontWeight: 700 }}>ISOLATION</div>
                      <div style={{ fontSize: '1.18rem', fontWeight: 800, color: '#4ADE80', marginTop: '0.18rem' }}>Dual-DB</div>
                      <div style={{ fontSize: '0.67rem', color: '#86EFAC' }}>Tenant Segregated</div>
                    </div>
                  </div>

                  {/* Animated Sample Bar Chart */}
                  <div
                    key={campusLens}
                    className="motion-tab-panel"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '10px',
                      padding: '0.85rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#CBD5E1', fontWeight: 700, marginBottom: '0.7rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span>{activeCampusLens.metricLabel}</span>
                      <span style={{ color: '#94A3B8', fontWeight: 500 }}>{activeCampusLens.footerNote}</span>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                        gap: '0.55rem',
                        alignItems: 'end',
                        height: '86px',
                      }}
                    >
                      {activeCampusLens.bars.map((bar, idx) => (
                        <div key={bar.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '0.3rem' }}>
                          <span style={{ fontSize: '0.66rem', color: '#CBD5E1', fontFamily: 'var(--font-mono)' }}>
                            {bar.pct}%
                          </span>
                          <div
                            className="motion-bar-grow"
                            style={{
                              width: '100%',
                              height: `${Math.max(bar.pct - 25, 25)}%`,
                              background: bar.color,
                              borderRadius: '4px 4px 2px 2px',
                              opacity: 0.9,
                              animationDelay: `${idx * 55}ms`,
                            }}
                          />
                          <span style={{ fontSize: '0.66rem', color: '#94A3B8', fontWeight: 600 }}>
                            {bar.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==============================================================
              PRODUCT 2: FITCORE OS
             ============================================================== */}
          <div id="fitcore" className="card-product" style={{ background: 'var(--bg-page)' }}>
            <div className="product-split-grid">
              {/* Left: Layered Desktop + Mobile Preview with Animated NFC Signal */}
              <div className="card-dashboard product-dashboard-layered">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.7rem 1rem',
                    background: '#0F172A',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#86EFAC' }}>
                    <Activity size={13} /> fitcore-os / club-console
                  </div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Illustrative Demo • Simulated Hardware
                  </span>
                </div>

                <div
                  style={{
                    padding: '1.15rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                    gap: '1rem',
                    alignItems: 'stretch',
                  }}
                >
                  {/* Desktop Club Analytics */}
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.9rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, marginBottom: '0.6rem' }}>
                        SAMPLE WEEKLY CHECK-INS
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', height: '72px', gap: '6px', marginBottom: '0.85rem' }}>
                        {[42, 68, 56, 84, 72, 95, nfcSimulated ? 98 : 86].map((h, i) => (
                          <div
                            key={i}
                            className="motion-bar-grow"
                            style={{
                              flex: 1,
                              height: `${h}%`,
                              background: i === 6 && nfcSimulated ? '#4ADE80' : '#16A34A',
                              borderRadius: '3px',
                              opacity: 0.92,
                              animationDelay: `${i * 45}ms`,
                              transition: 'height 260ms ease, background-color 260ms ease',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', color: '#CBD5E1', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.6rem' }}>
                      <span>Turnstile Link</span>
                      <strong style={{ color: '#4ADE80' }}>ESP32 MQTT</strong>
                    </div>
                  </div>

                  {/* Mobile Pass Card with Animated NFC Signal Ring */}
                  <div style={{ background: '#071326', border: '1px solid rgba(34, 197, 94, 0.28)', borderRadius: '14px', padding: '0.95rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', textAlign: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#94A3B8', letterSpacing: '0.06em' }}>MEMBER MOBILE PASS</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FFFFFF', marginTop: '0.15rem' }}>
                        QR / NFC Turnstile Access
                      </div>
                    </div>

                    <div style={{ margin: '0.75rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                      <div className="nfc-pulse-shell" aria-hidden="true">
                        <span className="nfc-pulse-ring" />
                        <span className="nfc-pulse-ring is-delayed" />
                        {nfcSimulated ? <CheckCircle2 size={20} color="#4ADE80" /> : <Radio size={20} color="#4ADE80" />}
                      </div>
                      <button
                        type="button"
                        onClick={() => setNfcSimulated((prev) => !prev)}
                        style={{
                          padding: '0.35rem 0.78rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(74, 222, 128, 0.45)',
                          background: nfcSimulated ? '#16A34A' : 'rgba(22, 163, 74, 0.16)',
                          color: '#FFFFFF',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'background-color 180ms ease',
                        }}
                      >
                        {nfcSimulated ? 'Simulated Check-In Logged' : 'Simulate NFC Tap'}
                      </button>
                    </div>

                    <div style={{ width: '100%', fontSize: '0.7rem', color: '#94A3B8', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.5rem' }}>
                      <span>Illustrative only</span>
                      <span style={{ color: '#4ADE80', fontWeight: 700 }}>No live hardware</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Info */}
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: '#15803D',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '0.65rem',
                  }}
                >
                  <Dumbbell size={16} /> Gym &amp; Turnstile IoT OS
                </div>

                <h3 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
                  FitCore OS
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                  A gym management and hardware IoT operating system combining desktop club management, member mobile
                  QR/NFC passes, ESP32 turnstile access control, automated WhatsApp fee billing, and business analytics.
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 175px), 1fr))',
                    gap: '0.65rem',
                    marginBottom: '1.75rem',
                  }}
                >
                  {[
                    { icon: Users, label: 'Member Management' },
                    { icon: QrCode, label: 'Attendance & Turnstile Access' },
                    { icon: BarChart3, label: 'Business Analytics' },
                    { icon: Activity, label: 'Multi-Branch Telemetry' },
                  ].map((mod) => {
                    const Icon = mod.icon;
                    return (
                      <div
                        key={mod.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: 'var(--color-navy)',
                        }}
                      >
                        <Icon size={15} color="#16A34A" style={{ flexShrink: 0 }} />
                        <span>{mod.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(ROUTES.FITCORE)}
                    className="ui-btn ui-btn-primary"
                    style={{ background: '#15803D', boxShadow: '0 4px 12px rgba(21, 128, 61, 0.24)' }}
                  >
                    Explore FitCore <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute(ROUTES.FITCORE, '#book-demo')}
                    className="ui-btn ui-btn-secondary"
                  >
                    Request a Demo
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFitCoreVideo}
                    className="ui-btn ui-btn-text"
                    style={{ color: 'var(--color-navy)', fontWeight: 700, paddingLeft: '0.4rem' }}
                  >
                    <Play size={14} /> Watch Demo Reel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
