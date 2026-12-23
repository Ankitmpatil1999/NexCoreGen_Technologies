import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { ROUTES } from '../../config/site';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ProductsShowcaseProps {
  onNavigateRoute: (route: string, hash?: string) => void;
  onOpenFitCoreVideo: () => void;
}

type CampusTabKey = 'admissions' | 'attendance' | 'fees' | 'exams';

const CAMPUS_TABS: Record<
  CampusTabKey,
  {
    label: string;
    metricLabel: string;
    metricValue: string;
    metricSub: string;
    sideALabel: string;
    sideAValue: string;
    sideASub: string;
    sideBLabel: string;
    sideBValue: string;
    sideBSub: string;
    bars: number[];
  }
> = {
  admissions: {
    label: 'Admissions',
    metricLabel: 'Admissions Cycle Overview',
    metricValue: '2,420 Students',
    metricSub: 'Multi-department tracking across verified cohorts',
    sideALabel: 'Precision Accounting',
    sideAValue: 'Zero-Drift Paise',
    sideASub: '64-bit integer ledgers for tuition and scholarships',
    sideBLabel: 'Connected Portals',
    sideBValue: '7 Institutional Roles',
    sideBSub: 'Owner, Principal, Admin, Faculty, Accountant, Student & Parent',
    bars: [40, 58, 48, 76, 68, 94],
  },
  attendance: {
    label: 'Attendance',
    metricLabel: 'Daily Institutional Attendance',
    metricValue: '93.4% Present',
    metricSub: 'Live faculty roll calls synced with parent notifications',
    sideALabel: 'Hardware Integration',
    sideAValue: 'Biometric Ready',
    sideASub: 'RFID and turnstile telemetry synced per department',
    sideBLabel: 'Guardian Visibility',
    sideBValue: 'Instant Alerts',
    sideBSub: 'Automated absence notifications for parents and deans',
    bars: [82, 88, 86, 91, 93, 95],
  },
  fees: {
    label: 'Fee Ledger',
    metricLabel: '64-Bit Integer Fee Accounting',
    metricValue: '100% Balanced',
    metricSub: 'Exact paise calculation for tuition, waivers, and receipts',
    sideALabel: 'Financial Integrity',
    sideAValue: '0.00 Rounding Drift',
    sideASub: 'Immutable double-entry audit trail across academic terms',
    sideBLabel: 'Compliance Exports',
    sideBValue: 'Audit Export Ready',
    sideBSub: 'Instant reconciliation statements for institutional finance',
    bars: [54, 66, 72, 84, 90, 96],
  },
  exams: {
    label: 'Examinations',
    metricLabel: 'Examination & Grade Cell',
    metricValue: 'Hall Tickets Live',
    metricSub: 'Timetables, internal marks, and automated grade cards',
    sideALabel: 'Outcome-Based Ed',
    sideAValue: 'CO-PO Mapping',
    sideASub: 'Direct and indirect attainment tracking per subject',
    sideBLabel: 'Accreditation',
    sideBValue: 'NAAC / NBA Ready',
    sideBSub: 'Structured academic reporting across departments',
    bars: [45, 62, 74, 80, 88, 92],
  },
};

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  onNavigateRoute,
  onOpenFitCoreVideo,
}) => {
  const [campusTab, setCampusTab] = useState<CampusTabKey>('admissions');
  const [fcCheckIns, setFcCheckIns] = useState(124);
  const [nfcVerified, setNfcVerified] = useState(false);
  const [nfcPulsing, setNfcPulsing] = useState(false);
  const nfcTimerRef = useRef<number | null>(null);

  const { ref: campusRef, isVisible: campusVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: fitcoreRef, isVisible: fitcoreVisible } = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    return () => {
      if (nfcTimerRef.current !== null) {
        window.clearTimeout(nfcTimerRef.current);
      }
    };
  }, []);

  const handleSimulateCheckIn = () => {
    if (nfcTimerRef.current !== null) {
      window.clearTimeout(nfcTimerRef.current);
    }
    setFcCheckIns((n) => n + 1);
    setNfcVerified(true);
    setNfcPulsing(false);
    window.requestAnimationFrame(() => setNfcPulsing(true));
    nfcTimerRef.current = window.setTimeout(() => {
      setNfcVerified(false);
      setNfcPulsing(false);
    }, 1800);
  };

  const activeCampus = CAMPUS_TABS[campusTab];

  return (
    <div id="products">
      {/* 4. CAMPUSONE — DEDICATED PRODUCT CHAPTER */}
      <section id="campusone" className="cd-chapter cd-chap-campus">
        <div
          ref={campusRef}
          className={`cd-wrap reveal-ready ${campusVisible ? 'is-visible' : ''}`}
        >
          <div className="cd-prod-center">
            <span className="cd-kicker-blue">Flagship Product &bull; School &amp; College ERP</span>
            <h2 className="cd-h2">
              CampusOne.
              <br />
              Every department, <em>in harmony.</em>
            </h2>
            <p className="cd-lead" style={{ margin: '0 auto' }}>
              One connected ERP platform for admissions, academics, attendance, exact fee ledgers,
              and examinations.
            </p>
          </div>

          <div className="cd-macbook">
            <div className="cd-mac-bezel">
              <div className="cd-mac-screen">
                <div className="cd-mac-top">
                  <div className="cd-mac-tabs" role="tablist" aria-label="CampusOne preview modules">
                    {(Object.keys(CAMPUS_TABS) as CampusTabKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={campusTab === key}
                        className={`cd-mac-tab ${campusTab === key ? 'on' : ''}`}
                        onClick={() => setCampusTab(key)}
                      >
                        {CAMPUS_TABS[key].label}
                      </button>
                    ))}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#CBD5E1' }}>
                    SAMPLE PREVIEW
                  </span>
                </div>

                <div className="cd-mac-content">
                  <div className="cd-mac-panel">
                    <div style={{ fontSize: '0.8rem', color: '#93C5FD' }}>
                      {activeCampus.metricLabel}
                    </div>
                    <div className="cd-mac-big-num">{activeCampus.metricValue}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      {activeCampus.metricSub}
                    </div>
                    <div className="cd-mac-bars" aria-hidden="true">
                      {activeCampus.bars.map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div className="cd-mac-panel" style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.78rem', color: '#7DD3FC' }}>
                        {activeCampus.sideALabel}
                      </div>
                      <div className="cd-mac-big-num" style={{ fontSize: '1.55rem', color: '#38BDF8' }}>
                        {activeCampus.sideAValue}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                        {activeCampus.sideASub}
                      </div>
                    </div>

                    <div className="cd-mac-panel" style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.78rem', color: '#6EE7B7' }}>
                        {activeCampus.sideBLabel}
                      </div>
                      <div className="cd-mac-big-num" style={{ fontSize: '1.55rem', color: '#34D399' }}>
                        {activeCampus.sideBValue}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                        {activeCampus.sideBSub}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="cd-mac-base" aria-hidden="true" />
          </div>

          <div className="cd-prod-actions">
            <button
              type="button"
              className="cd-btn-main"
              onClick={() => onNavigateRoute(ROUTES.CAMPUSONE)}
            >
              Explore CampusOne &rarr;
            </button>
            <button
              type="button"
              className="cd-btn-subtle"
              onClick={() => onNavigateRoute(ROUTES.CAMPUSONE, '#demo-request')}
            >
              Request Demo
            </button>
          </div>
        </div>
      </section>

      {/* 5. FITCORE — DEDICATED DUAL-DEVICE CHAPTER */}
      <section id="fitcore" className="cd-chapter cd-chap-fitcore">
        <div
          ref={fitcoreRef}
          className={`cd-wrap reveal-ready ${fitcoreVisible ? 'is-visible' : ''}`}
        >
          <div className="cd-prod-center">
            <span className="cd-kicker-green">Flagship Product &bull; Gym &amp; Fitness SaaS</span>
            <h2 className="cd-h2">
              FitCore.
              <br />
              Built for modern <em style={{ color: 'var(--emerald-soft)' }}>fitness clubs.</em>
            </h2>
            <p className="cd-lead" style={{ margin: '0 auto' }}>
              Manage members, trainers, memberships, and QR or NFC gate attendance from one cloud
              and mobile suite.
            </p>
          </div>

          <div className="cd-fitcore-showcase">
            <div className="cd-fc-desktop">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid rgba(52,211,153,0.16)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    color: '#FFFFFF',
                  }}
                >
                  FitCore Club Operations
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#CBD5E1' }}>
                  SAMPLE PREVIEW
                </span>
              </div>

              <div className="cd-fc-kpis">
                <div className="cd-fc-kpi">
                  <div className="k">Active Members</div>
                  <div className="v">348</div>
                </div>
                <div className="cd-fc-kpi">
                  <div className="k">Today&apos;s Check-Ins</div>
                  <div className="v" style={{ color: 'var(--emerald-soft)' }}>
                    {fcCheckIns}
                  </div>
                </div>
                <div className="cd-fc-kpi">
                  <div className="k">On Floor Now</div>
                  <div className="v" style={{ color: 'var(--cyan)' }}>
                    42
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '15px 16px',
                  borderRadius: '12px',
                  background: 'rgba(16,185,129,0.08)',
                  border: '1px solid rgba(52,211,153,0.2)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px',
                  fontSize: '0.86rem',
                  color: '#D1FAE5',
                }}
              >
                <span>Turnstile Gate &bull; Automated Renewal Reminders &bull; Trainer App</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--emerald-soft)',
                  }}
                >
                  SYNCED
                </span>
              </div>
            </div>

            <div className="cd-fc-mobile">
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF' }}>
                FitCore Pass
              </div>
              <div className={`cd-nfc-wrap ${nfcPulsing ? 'is-pulsing' : ''}`}>
                <span className="cd-nfc-wave" aria-hidden="true" />
                <div className="cd-nfc-core">{nfcVerified ? 'OK' : 'NFC'}</div>
              </div>
              <div
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: nfcVerified ? '#34D399' : '#E2E8F0',
                }}
              >
                {nfcVerified ? 'Check-In Verified' : 'Ready to Check In'}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                Tap card or scan dynamic QR pass
              </div>
              <button type="button" className="cd-nfc-btn" onClick={handleSimulateCheckIn}>
                Simulate Check-In
              </button>
            </div>
          </div>

          <div className="cd-prod-actions">
            <button
              type="button"
              className="cd-btn-main cd-btn-emerald"
              onClick={() => onNavigateRoute(ROUTES.FITCORE)}
            >
              Explore FitCore &rarr;
            </button>
            <button
              type="button"
              className="cd-btn-subtle"
              onClick={() => onNavigateRoute(ROUTES.FITCORE, '#book-demo')}
            >
              Request Demo
            </button>
            <button
              type="button"
              className="cd-btn-subtle"
              onClick={onOpenFitCoreVideo}
            >
              <Play size={15} /> Watch Demo Reel
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
