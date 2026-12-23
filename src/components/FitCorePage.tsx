import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Dumbbell,
  QrCode,
  CheckCircle2,
  Activity,
  Calculator,
  PhoneCall,
  MessageCircle,
  AlertCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../config/site';
import { validateContactPayload } from '../lib/contactValidation';
import { submitContactInquiry } from '../lib/contactApi';
import { calculateFitCoreRoi } from '../lib/productCalculators';
import { ProductHeader } from './products/ProductHeader';
import { ProductFooter } from './products/ProductFooter';
import { Accordion, StatusBadge } from './ui';
import {
  FITCORE_FEATURES,
  FITCORE_ROLES,
  NFC_WORKFLOW_STEPS,
  FITCORE_PRICING,
  FITCORE_FAQ,
  type FitCoreRoleId,
} from '../data/products/fitcore';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FitCorePageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

export const FitCorePage: React.FC<FitCorePageProps> = ({ onBackToHome }) => {
  const [selectedRole, setSelectedRole] = useState<FitCoreRoleId>('owner');
  const [gateSimStatus, setGateSimStatus] = useState<'IDLE' | 'SCANNING' | 'GRANTED'>('IDLE');

  // Interactive ROI Calculator State (Illustrative Estimates)
  const [memberCount, setMemberCount] = useState<number>(250);
  const [avgMonthlyFee, setAvgMonthlyFee] = useState<number>(1500);

  const {
    estimatedLeakagePercent,
    estimatedMonthlyRecovery,
    estimatedAnnualRecovery,
    estimatedHoursSaved,
  } = calculateFitCoreRoi(memberCount, avgMonthlyFee);

  const gateTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      gateTimersRef.current.forEach((id) => window.clearTimeout(id));
      gateTimersRef.current = [];
    };
  }, []);

  // FitCore Demo Form State (Preserves Phase 2 POST /api/contact)
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoRefId, setDemoRefId] = useState<string | undefined>(undefined);
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoError, setDemoError] = useState<string | null>(null);
  const [demoFieldErrors, setDemoFieldErrors] = useState<Record<string, string>>({});
  const [demoData, setDemoData] = useState({
    gymName: '',
    ownerName: '',
    email: '',
    phone: '',
    city: '',
    hasTurnstile: 'no',
    privacyConsent: false,
    website: '',
  });

  const activeRole = FITCORE_ROLES.find((r) => r.id === selectedRole) || FITCORE_ROLES[0];
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: nfcRef, isVisible: nfcVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: roiRef, isVisible: roiVisible } = useScrollReveal<HTMLDivElement>();

  const triggerSimulatedTap = () => {
    if (gateSimStatus === 'SCANNING') return;
    gateTimersRef.current.forEach((id) => window.clearTimeout(id));
    gateTimersRef.current = [];
    setGateSimStatus('SCANNING');
    const t1 = window.setTimeout(() => {
      setGateSimStatus('GRANTED');
      const t2 = window.setTimeout(() => setGateSimStatus('IDLE'), 2600);
      gateTimersRef.current.push(t2);
    }, 220);
    gateTimersRef.current.push(t1);
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (demoSubmitting) return;
    setDemoError(null);

    const payload = {
      inquiryType: 'FitCore Demo Request' as const,
      fullName: demoData.ownerName,
      email: demoData.email,
      phone: demoData.phone,
      organization: demoData.gymName,
      privacyConsent: demoData.privacyConsent,
      website: demoData.website,
      metadata: {
        City: demoData.city || 'Not specified',
        TurnstileSetup: demoData.hasTurnstile,
      },
    };

    const validation = validateContactPayload(payload, { requireOrganization: true });
    if (!validation.valid) {
      setDemoFieldErrors(validation.errors);
      setDemoError('Please correct the highlighted fields before submitting.');
      return;
    }

    setDemoFieldErrors({});
    setDemoSubmitting(true);
    const result = await submitContactInquiry(payload);
    setDemoSubmitting(false);

    if (result.ok) {
      setDemoRefId(result.referenceId);
      setDemoSubmitted(true);
    } else {
      if (result.fieldErrors) setDemoFieldErrors(result.fieldErrors);
      setDemoError(
        result.error ||
          'Unable to submit your demo request right now. Your details are preserved — please try again or use WhatsApp/phone.'
      );
    }
  };

  return (
    <div className="product-page-root">
      <ProductHeader
        productName="FitCore OS"
        badgeLabel="Gym & IoT OS"
        accentColor="#16A34A"
        badgeBg="#DCFCE7"
        icon={<Dumbbell size={18} />}
        anchors={[
          { id: 'overview', label: 'Overview' },
          { id: 'features', label: 'Features' },
          { id: 'roles', label: 'Roles' },
          { id: 'nfc-flow', label: 'NFC Attendance' },
          { id: 'roi-calculator', label: 'ROI Calculator' },
          { id: 'pricing', label: 'Pricing' },
        ]}
        ctaLabel="Request Demo"
        ctaHref="#book-demo"
        onBackToHome={onBackToHome}
      />

      {/* A. PRODUCT HERO */}
      <main>
      <section
        id="overview"
        className="product-hero-section"
        style={{ background: 'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(16, 185, 129, 0.16) 0%, transparent 64%), linear-gradient(180deg, #071A1D 0%, #060B17 100%)' }}
      >
        <div className="container">
          <div className="product-hero-grid">
            <div className="motion-slide-up">
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: 'var(--radius-pill)',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(52, 211, 153, 0.42)',
                  color: '#6EE7B7',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  marginBottom: '1.15rem',
                }}
              >
                <Activity size={14} /> Gym Management &amp; Access Control
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-page)', color: '#FFFFFF', marginBottom: '1rem', lineHeight: 1.08, letterSpacing: '-0.035em' }}>
                Run Your Gym.{' '}
                <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: '#34D399' }}>
                  Grow Your Business.
                </em>
              </h1>

              <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '540px' }}>
                Unify member billing, automated WhatsApp fee reminders, NFC/QR turnstile access control, trainer
                workouts, and multi-branch analytics inside one operating system.
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <a href="#book-demo" className="ui-btn ui-btn-primary" style={{ background: '#16A34A', padding: '0.85rem 1.65rem' }}>
                  Request a Demo <ArrowRight size={16} />
                </a>
                <a href="#features" className="ui-btn ui-btn-secondary" style={{ padding: '0.85rem 1.55rem' }}>
                  Explore Features
                </a>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={14} color="#16A34A" /> Cloud Software or Turnstile Bundle
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={14} color="#16A34A" /> NFC &amp; Dynamic QR Passes
                </span>
              </div>
            </div>

            {/* Hero Illustrative Owner Dashboard + Mobile Pass Preview */}
            <div className="card-dashboard motion-fade-in">
              <div
                style={{
                  background: '#0F172A',
                  padding: '0.7rem 1rem',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#86EFAC' }}>
                  fitcore-os / owner-dashboard + mobile-pass
                </span>
                <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
                  Illustrative Preview
                </span>
              </div>

              <div style={{ padding: '1.2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: '1rem', alignItems: 'stretch' }}>
                {/* Owner Telemetry Panel */}
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>SAMPLE BRANCH METRICS</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', margin: '0.25rem 0' }}>348 Members</div>
                    <div style={{ fontSize: '0.74rem', color: '#86EFAC', marginBottom: '0.85rem' }}>294 Active • 38 Due • 16 Blocked</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', height: '54px', gap: '6px' }}>
                    {[45, 70, 60, 88, 76, 94, 82].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: `${h}%`, background: '#16A34A', borderRadius: '3px' }} />
                    ))}
                  </div>
                </div>

                {/* Member Mobile App Preview */}
                <div style={{ background: '#071326', border: '1px solid rgba(34, 197, 94, 0.28)', borderRadius: '16px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ textAlign: 'center', marginBottom: '0.6rem' }}>
                    <div style={{ fontSize: '0.65rem', color: '#94A3B8', letterSpacing: '0.05em' }}>MEMBER MOBILE APP</div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF' }}>FitCore Pass</div>
                  </div>
                  <div style={{ background: '#16A34A', borderRadius: '10px', padding: '0.65rem', textAlign: 'center', marginBottom: '0.65rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 800, color: '#FFFFFF' }}>
                      <QrCode size={15} /> NFC / QR CHECK-IN
                    </div>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#CBD5E1', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Today Workout</span>
                    <span style={{ color: '#4ADE80', fontWeight: 700 }}>Chest &amp; Cardio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. PRODUCT FEATURES */}
      <section id="features" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={featuresRef} className={`container reveal-ready ${featuresVisible ? 'is-visible' : ''}`}>
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div style={{ color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Core Capabilities
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Everything Required to Run Modern Fitness Clubs
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)' }}>
              Built for single studios and multi-branch fitness franchises.
            </p>
          </div>

          <div className="product-three-col">
            {FITCORE_FEATURES.map((feat) => (
              <article key={feat.title} className="card-service" style={{ padding: '1.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
                  <h3 style={{ fontSize: '1.04rem', color: 'var(--color-navy)', margin: 0 }}>{feat.title}</h3>
                  <StatusBadge tone="green">{feat.status}</StatusBadge>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                  {feat.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. ROLE-BASED PRODUCT SHOWCASE */}
      <section id="roles" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '1.75rem' }}>
            <div style={{ color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Role-Based Experience (Illustrative)
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)' }}>
              Dedicated Interfaces for Owners, Trainers &amp; Members
            </h2>
          </div>

          <div className="product-pill-tabs" role="tablist" aria-label="FitCore user roles" style={{ marginBottom: '1.5rem' }}>
            {FITCORE_ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={selectedRole === role.id}
                onClick={() => setSelectedRole(role.id)}
                className="product-pill-tab"
                style={
                  selectedRole === role.id
                    ? { background: '#16A34A', color: '#FFFFFF', borderColor: '#16A34A' }
                    : undefined
                }
              >
                {role.label}
              </button>
            ))}
          </div>

          <div key={activeRole.id} className="card-dashboard product-dashboard-layered motion-tab-panel" style={{ padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', margin: 0 }}>{activeRole.headline}</h3>
              <span style={{ fontSize: '0.72rem', color: '#86EFAC', fontWeight: 700, textTransform: 'uppercase' }}>
                {activeRole.label} View (Demo Data)
              </span>
            </div>

            <p style={{ color: '#CBD5E1', fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              {activeRole.summary}
            </p>

            <div className="product-three-col" style={{ marginBottom: '1.25rem' }}>
              {activeRole.kpis.map((kpi) => (
                <div key={kpi.label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>{kpi.label}</div>
                  <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#FFFFFF', margin: '0.2rem 0' }}>{kpi.value}</div>
                  <div style={{ fontSize: '0.75rem', color: '#86EFAC' }}>{kpi.note}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              {activeRole.highlights.map((h) => (
                <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: '#E2E8F0', background: 'rgba(255,255,255,0.04)', padding: '0.45rem 0.75rem', borderRadius: '8px' }}>
                  <CheckCircle2 size={14} color="#4ADE80" /> {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. NFC ATTENDANCE WORKFLOW & DEMO REEL */}
      <section id="nfc-flow" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={nfcRef} className={`container reveal-ready ${nfcVisible ? 'is-visible' : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.25rem' }}>
            <div style={{ maxWidth: '660px' }}>
              <div style={{ color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                NFC &amp; Turnstile Access Workflow
              </div>
              <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
                Automated Check-In to Live Floor Occupancy
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)' }}>
                Test the simulated check-in flow below (client-side demonstration only).
              </p>
            </div>

            <button
              type="button"
              onClick={triggerSimulatedTap}
              className="ui-btn ui-btn-primary"
              style={{ background: gateSimStatus === 'GRANTED' ? '#15803D' : '#16A34A' }}
            >
              <Zap size={15} />
              {gateSimStatus === 'IDLE' && 'Simulate NFC / QR Tap'}
              {gateSimStatus === 'SCANNING' && 'Verifying Member Pass...'}
              {gateSimStatus === 'GRANTED' && 'Access Granted (Simulated)'}
            </button>
          </div>

          <div className="product-workflow-grid" style={{ marginBottom: '2.5rem' }}>
            {NFC_WORKFLOW_STEPS.map((item, idx) => {
              const highlighted = gateSimStatus === 'GRANTED' || (gateSimStatus === 'SCANNING' && idx <= 1);
              return (
                <div
                  key={item.step}
                  className={`card-bento product-workflow-step ${highlighted ? 'is-active' : ''}`}
                  style={{
                    borderColor: highlighted ? '#16A34A' : 'var(--border-color)',
                    background: highlighted ? '#F0FDF4' : 'var(--bg-page)',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: '#15803D', marginBottom: '0.45rem' }}>
                    STEP {item.step}
                  </div>
                  <h3 style={{ fontSize: '0.98rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{item.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Environment Video Reel (Optimized preload="metadata") */}
          <div style={{ maxWidth: '820px', margin: '0 auto', background: '#071A3A', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid #1E293B' }}>
            <div style={{ padding: '0.8rem 1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#E2E8F0', fontSize: '0.82rem', fontWeight: 700 }}>
              <span>FitCore Environment Demo Reel</span>
              <span style={{ color: '#86EFAC', fontSize: '0.74rem' }}>MP4 • On-Demand Playback</span>
            </div>
            <video
              src="/assets/fitcore-reel.mp4"
              controls
              preload="metadata"
              playsInline
              style={{ width: '100%', maxHeight: '440px', display: 'block', background: '#000' }}
            />
          </div>
        </div>
      </section>

      {/* E. PRESERVED INTERACTIVE ROI CALCULATOR */}
      <section id="roi-calculator" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={roiRef} className={`container reveal-ready ${roiVisible ? 'is-visible' : ''}`} style={{ maxWidth: '960px' }}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.25rem auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              <Calculator size={15} /> Illustrative ROI Estimator
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Estimate Potential Fee Recovery &amp; Admin Time Saved
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Adjust your club size and monthly fee below. Results are illustrative estimates based on a sample 12%
              uncollected/proxy-entry assumption and are not guaranteed business outcomes.
            </p>
          </div>

          <div className="card-product">
            <div className="product-two-col" style={{ marginBottom: '1.75rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                  <label htmlFor="fc-members">Active Gym Members</label>
                  <span style={{ color: '#16A34A' }}>{memberCount} Members</span>
                </div>
                <input
                  id="fc-members"
                  type="range"
                  min="50"
                  max="1000"
                  step="25"
                  value={memberCount}
                  onChange={(e) => setMemberCount(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#16A34A' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                  <label htmlFor="fc-fee">Average Monthly Membership Fee (INR)</label>
                  <span style={{ color: '#1769E0' }}>₹{avgMonthlyFee.toLocaleString('en-IN')}</span>
                </div>
                <input
                  id="fc-fee"
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={avgMonthlyFee}
                  onChange={(e) => setAvgMonthlyFee(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#1769E0' }}
                />
              </div>
            </div>

            <div className="product-three-col">
              <div style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: 'var(--radius-md)', padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#86EFAC', textTransform: 'uppercase' }}>
                  Est. Monthly Recovery
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#4ADE80', margin: '0.25rem 0' }}>
                  ₹{estimatedMonthlyRecovery.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '0.74rem', color: '#86EFAC' }}>Illustrative ({estimatedLeakagePercent}% assumption)</div>
              </div>

              <div style={{ background: 'rgba(59, 130, 246, 0.12)', border: '1px solid rgba(59, 130, 246, 0.32)', borderRadius: 'var(--radius-md)', padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#93C5FD', textTransform: 'uppercase' }}>
                  Est. Annual Impact
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#38BDF8', margin: '0.25rem 0' }}>
                  ₹{estimatedAnnualRecovery.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '0.74rem', color: '#93C5FD' }}>12-month illustrative projection</div>
              </div>

              <div style={{ background: 'var(--bg-page)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                  Est. Admin Time Saved
                </div>
                <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#F8FAFC', margin: '0.25rem 0' }}>
                  {estimatedHoursSaved} hrs/mo
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Automated reminders &amp; check-in</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. PRICING & HARDWARE */}
      <section id="pricing" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
            <div style={{ color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Transparent Setup Options
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Software Subscriptions &amp; Turnstile Hardware Bundles
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Clear separation between annual cloud software, optional turnstile hardware, and enterprise onboarding.
            </p>
          </div>

          <div className="product-three-col" style={{ marginBottom: '3.5rem', alignItems: 'stretch' }}>
            {FITCORE_PRICING.map((tier) => (
              <div
                key={tier.id}
                className="card-service"
                style={{
                  justifyContent: 'space-between',
                  borderColor: tier.featured ? '#16A34A' : 'var(--border-color)',
                  borderWidth: tier.featured ? '2px' : '1px',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: tier.featured ? '#15803D' : 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                    {tier.category}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', color: '#F8FAFC', marginBottom: '0.45rem' }}>{tier.name}</h3>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '0.25rem' }}>
                    {tier.price}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{tier.billing}</div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {tier.summary}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--text-dark)' }}>
                    {tier.items.map((item) => (
                      <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <CheckCircle2 size={15} color="#16A34A" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#book-demo"
                  className={tier.featured ? 'ui-btn ui-btn-primary' : 'ui-btn ui-btn-secondary'}
                  style={tier.featured ? { background: '#16A34A', width: '100%' } : { width: '100%' }}
                >
                  Request Quote &amp; Demo
                </a>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', marginBottom: '1.1rem', textAlign: 'center' }}>
              Frequently Asked Questions
            </h3>
            <Accordion items={FITCORE_FAQ} />
          </div>
        </div>
      </section>

      {/* G. FITCORE DEMO FORM (Preserves POST /api/contact) */}
      <section id="book-demo" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ color: '#15803D', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Book Live Demonstration
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Schedule Your FitCore OS Walkthrough
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              See the owner dashboard, member mobile pass, and turnstile integration tailored to your gym.
            </p>
          </div>

          <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: 'clamp(1.5rem, 3.5vw, 2.25rem)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)' }}>
            {demoSubmitted ? (
              <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <CheckCircle2 size={42} color="#16A34A" style={{ margin: '0 auto 0.75rem auto' }} />
                <h3 style={{ fontSize: '1.4rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                  FitCore Demo Request Confirmed
                </h3>
                {demoRefId && (
                  <div style={{ fontSize: '0.78rem', color: '#15803D', fontWeight: 700, marginBottom: '0.6rem' }}>
                    Reference ID: {demoRefId}
                  </div>
                )}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.35rem' }}>
                  Thank you, <strong>{demoData.ownerName}</strong>. We have logged your FitCore demo request for{' '}
                  <strong>{demoData.gymName}</strong>.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a
                    href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(
                      `FitCore Demo (${demoRefId || 'Request'}) for ${demoData.gymName}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ui-btn"
                    style={{ background: '#16A34A', color: '#FFFFFF' }}
                  >
                    <MessageCircle size={15} /> Optional: WhatsApp Connect
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setDemoSubmitted(false);
                      setDemoRefId(undefined);
                      setDemoData({ gymName: '', ownerName: '', email: '', phone: '', city: '', hasTurnstile: 'no', privacyConsent: false, website: '' });
                    }}
                    className="ui-btn ui-btn-secondary"
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  name="website"
                  value={demoData.website}
                  onChange={(e) => setDemoData({ ...demoData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />

                {demoError && (
                  <div role="alert" style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', borderRadius: '8px', padding: '0.8rem 1rem', fontSize: '0.84rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{demoError}</span>
                  </div>
                )}

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="fc-gym" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Gym / Fitness Club Name *
                    </label>
                    <input id="fc-gym" type="text" required placeholder="e.g. Iron Forge Gym" value={demoData.gymName} onChange={(e) => setDemoData({ ...demoData, gymName: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    {demoFieldErrors.organization && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{demoFieldErrors.organization}</div>}
                  </div>
                  <div>
                    <label htmlFor="fc-owner" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Your Full Name *
                    </label>
                    <input id="fc-owner" type="text" required placeholder="Owner or Manager Name" value={demoData.ownerName} onChange={(e) => setDemoData({ ...demoData, ownerName: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    {demoFieldErrors.fullName && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{demoFieldErrors.fullName}</div>}
                  </div>
                </div>

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="fc-email" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Email Address *
                    </label>
                    <input id="fc-email" type="email" required placeholder="owner@yourgym.com" value={demoData.email} onChange={(e) => setDemoData({ ...demoData, email: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    {demoFieldErrors.email && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{demoFieldErrors.email}</div>}
                  </div>
                  <div>
                    <label htmlFor="fc-phone" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Phone Number *
                    </label>
                    <input id="fc-phone" type="tel" required placeholder={SITE_CONFIG.contact.phoneDisplay} value={demoData.phone} onChange={(e) => setDemoData({ ...demoData, phone: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                    {demoFieldErrors.phone && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{demoFieldErrors.phone}</div>}
                  </div>
                </div>

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="fc-city" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      City / Location
                    </label>
                    <input id="fc-city" type="text" placeholder="e.g. Nagpur, Maharashtra" value={demoData.city} onChange={(e) => setDemoData({ ...demoData, city: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                  </div>
                  <div>
                    <label htmlFor="fc-hardware" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Hardware Preference
                    </label>
                    <select id="fc-hardware" value={demoData.hasTurnstile} onChange={(e) => setDemoData({ ...demoData, hasTurnstile: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}>
                      <option value="no">Turnstile gate + software complete setup</option>
                      <option value="existing">Integrate with existing turnstile / biometric</option>
                      <option value="software-only">Cloud software + mobile QR scanner only</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.45 }}>
                    <input type="checkbox" checked={demoData.privacyConsent} onChange={(e) => setDemoData({ ...demoData, privacyConsent: e.target.checked })} style={{ marginTop: '2px', width: '16px', height: '16px', flexShrink: 0 }} />
                    <span>
                      I agree to the{' '}
                      <Link to={ROUTES.PRIVACY} style={{ color: '#15803D', textDecoration: 'underline', fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{' '}
                      for processing my FitCore demo request. *
                    </span>
                  </label>
                  {demoFieldErrors.privacyConsent && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{demoFieldErrors.privacyConsent}</div>}
                </div>

                <button type="submit" disabled={demoSubmitting} className="ui-btn ui-btn-primary" style={{ background: '#16A34A', width: '100%', padding: '0.88rem' }}>
                  {demoSubmitting ? 'Submitting Demo Request...' : <>Schedule FitCore Demonstration <ArrowRight size={16} /></>}
                </button>
              </form>
            )}

            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={16} color="#16A34A" /> Direct Demo Line:{' '}
                <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} style={{ color: 'var(--color-navy)', fontWeight: 700, textDecoration: 'underline' }}>
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} className="ui-btn ui-btn-secondary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                  <PhoneCall size={14} /> Call
                </a>
                <a href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=Hello%20NexCoreGen%20Team,%20I%20want%20a%20FitCore%20demo.`} target="_blank" rel="noreferrer" className="ui-btn" style={{ background: '#16A34A', color: '#FFFFFF', padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>
      <ProductFooter
        productTitle="FitCore OS"
        subtitle="Gym Management & Turnstile IoT Platform"
        onBackToHome={onBackToHome}
      />
    </div>
  );
};
