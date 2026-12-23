import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Clock,
  CheckCircle2,
  Zap,
  ShieldCheck,
  PhoneCall,
  AlertCircle,
  Send,
  Layers,
} from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../config/site';
import { validateContactPayload } from '../lib/contactValidation';
import { submitContactInquiry } from '../lib/contactApi';
import { ProductHeader } from './products/ProductHeader';
import { ProductFooter } from './products/ProductFooter';
import { Accordion, TechnologyBadge } from './ui';
import {
  ADMISSIONZEN_PROBLEMS,
  ADMISSIONZEN_PIPELINE,
  ADMISSIONZEN_SCOPE,
  ADMISSIONZEN_TECH,
  ADMISSIONZEN_FAQ,
} from '../data/products/admissionzen';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AdmissionZenPageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

export const AdmissionZenPage: React.FC<AdmissionZenPageProps> = ({ onBackToHome }) => {
  // Interactive BullMQ WhatsApp Broadcast Simulator (Client-Side Demonstration Only)
  const [simLeadCount, setSimLeadCount] = useState<number>(5000);
  const [simTargetCourse, setSimTargetCourse] = useState<string>('Class 11 Science (JEE / NEET)');
  const [simRateLimit] = useState<number>(80);
  const [simProgress, setSimProgress] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  // AdmissionZen Project Inquiry Form (Preserves Phase 2 POST /api/contact)
  const [azSubmitted, setAzSubmitted] = useState(false);
  const [azRefId, setAzRefId] = useState<string | undefined>(undefined);
  const [azSubmitting, setAzSubmitting] = useState(false);
  const [azError, setAzError] = useState<string | null>(null);
  const [azFieldErrors, setAzFieldErrors] = useState<Record<string, string>>({});
  const [azForm, setAzForm] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    description: '',
    privacyConsent: false,
    website: '',
  });

  const { ref: problemRef, isVisible: problemVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: solutionRef, isVisible: solutionVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: simRef, isVisible: simVisible } = useScrollReveal<HTMLDivElement>();

  const simIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (simIntervalRef.current !== null) {
        window.clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
      }
    };
  }, []);

  const resetSimulation = () => {
    if (simIntervalRef.current !== null) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsSimulating(false);
    setSimProgress(0);
    setSimLogs([]);
  };

  const startSimulation = () => {
    if (isSimulating) return;
    if (simIntervalRef.current !== null) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsSimulating(true);
    setSimProgress(0);
    setSimLogs([
      `[DEMO] Streaming CSV parser initialized for ${simLeadCount.toLocaleString('en-IN')} sample records (${simTargetCourse}).`,
      `[DEMO] Normalized phone numbers to E.164 and deduplicated against MongoDB index.`,
      `[DEMO] IDOR Privacy Shield applied: leads scoped strictly to assigned counselor groups.`,
      `[DEMO] BullMQ worker queue dispatching at ${simRateLimit} msgs/sec target (simulated — no real messages sent).`,
    ]);

    let current = 0;
    simIntervalRef.current = window.setInterval(() => {
      current += 20;
      if (current >= 100) {
        setSimProgress(100);
        setIsSimulating(false);
        setSimLogs((prev) => [
          ...prev,
          `[DEMO COMPLETE] ${simLeadCount.toLocaleString('en-IN')} simulated dispatches processed in ~${(simLeadCount / simRateLimit).toFixed(1)}s.`,
          `[NOTE] Demonstration run only. No external WhatsApp API calls were triggered.`,
        ]);
        if (simIntervalRef.current !== null) {
          window.clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
      } else {
        setSimProgress(current);
      }
    }, 360);
  };

  const handleAzSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (azSubmitting) return;
    setAzError(null);

    const payload = {
      inquiryType: 'AdmissionZen Inquiry' as const,
      fullName: azForm.fullName,
      email: azForm.email,
      phone: azForm.phone,
      organization: azForm.organization,
      description: azForm.description,
      privacyConsent: azForm.privacyConsent,
      website: azForm.website,
    };

    const validation = validateContactPayload(payload, { requireDescription: true });
    if (!validation.valid) {
      setAzFieldErrors(validation.errors);
      setAzError('Please correct the highlighted fields before submitting.');
      return;
    }

    setAzFieldErrors({});
    setAzSubmitting(true);
    const result = await submitContactInquiry(payload);
    setAzSubmitting(false);

    if (result.ok) {
      setAzRefId(result.referenceId);
      setAzSubmitted(true);
    } else {
      if (result.fieldErrors) setAzFieldErrors(result.fieldErrors);
      setAzError(
        result.error ||
          'Unable to submit your inquiry right now. Your details are preserved — please try again or use WhatsApp/phone.'
      );
    }
  };

  return (
    <div className="product-page-root">
      <ProductHeader
        productName="AdmissionZen"
        badgeLabel="Active Client Project"
        accentColor="#B45309"
        badgeBg="#FEF3C7"
        icon={<MessageCircle size={18} />}
        anchors={[
          { id: 'overview', label: 'Overview' },
          { id: 'problem', label: 'Challenge' },
          { id: 'solution', label: 'Pipeline & Scope' },
          { id: 'simulator', label: 'Simulator' },
          { id: 'architecture', label: 'Architecture' },
        ]}
        ctaLabel="Project Inquiry"
        ctaHref="#contact-lead"
        onBackToHome={onBackToHome}
      />

      {/* A. PROJECT HERO */}
      <main>
      <section
        id="overview"
        className="product-hero-section"
        style={{ background: 'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(245, 158, 11, 0.14) 0%, transparent 64%), linear-gradient(180deg, #111322 0%, #060B17 100%)' }}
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
                  background: 'rgba(245, 158, 11, 0.16)',
                  border: '1px solid rgba(245, 158, 11, 0.42)',
                  color: '#FCD34D',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  marginBottom: '1.15rem',
                }}
              >
                <Clock size={14} /> Client-Commissioned Project • Active Sprint
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-page)', color: '#FFFFFF', marginBottom: '1rem', lineHeight: 1.08, letterSpacing: '-0.035em' }}>
                AdmissionZen{' '}
                <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: '#FBBF24' }}>
                  Admission CRM &amp; WhatsApp Outreach
                </em>
              </h1>

              <p style={{ fontSize: 'var(--text-body-lg)', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.75rem', maxWidth: '540px' }}>
                A custom-engineered admission management CRM commissioned by an educational client—built for fast
                bulk lead ingestion, BullMQ rate-limited WhatsApp outreach, and backend counselor data isolation.
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <a href="#contact-lead" className="ui-btn ui-btn-primary" style={{ background: '#B45309', padding: '0.85rem 1.65rem' }}>
                  Discuss a Similar CRM Build <ArrowRight size={16} />
                </a>
                <a href="#simulator" className="ui-btn ui-btn-secondary" style={{ padding: '0.85rem 1.55rem' }}>
                  Try Broadcast Simulator
                </a>
              </div>
            </div>

            {/* Hero Illustrative CRM Preview */}
            <div className="card-dashboard product-dashboard-layered motion-fade-in">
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
                <span style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#FDE68A' }}>
                  admissionzen / crm-dispatcher
                </span>
                <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
                  Illustrative Project Preview
                </span>
              </div>

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.8rem' }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>BULK INGEST TARGET</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#4ADE80', marginTop: '0.2rem' }}>5,000+ Rows</div>
                    <div style={{ fontSize: '0.7rem', color: '#CBD5E1' }}>Streaming CSV / Excel</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.8rem' }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>QUEUE THROUGHPUT</div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#38BDF8', marginTop: '0.2rem' }}>80 msgs/sec</div>
                    <div style={{ fontSize: '0.7rem', color: '#CBD5E1' }}>BullMQ Rate Limiter</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.85rem', fontSize: '0.78rem', color: '#E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <span>Backend IDOR Counselor Shield</span>
                    <span style={{ color: '#4ADE80', fontWeight: 700 }}>Delivered</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <span>Meta Cloud WhatsApp Webhook</span>
                    <span style={{ color: '#4ADE80', fontWeight: 700 }}>Delivered</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <span>WhatsApp AI Assistant &amp; Fee Flow</span>
                    <span style={{ color: '#FBBF24', fontWeight: 700 }}>Active Sprint</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. BUSINESS PROBLEM */}
      <section id="problem" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={problemRef} className={`container reveal-ready ${problemVisible ? 'is-visible' : ''}`}>
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div style={{ color: '#B45309', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Business Problem
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Operational Challenges Addressed by AdmissionZen
            </h2>
          </div>

          <div className="product-three-col">
            {ADMISSIONZEN_PROBLEMS.map((prob) => (
              <div key={prob.title} className="card-capability" style={{ borderLeftColor: '#D97706' }}>
                <h3 style={{ fontSize: '1.02rem', color: 'var(--color-navy)', marginBottom: '0.4rem' }}>{prob.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{prob.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. SOLUTION OVERVIEW & VISUAL PIPELINE */}
      <section id="solution" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={solutionRef} className={`container reveal-ready ${solutionVisible ? 'is-visible' : ''}`}>
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div style={{ color: '#B45309', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Solution Architecture &amp; Pipeline
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              End-to-End Student Admission Pipeline
            </h2>
          </div>

          <div className="product-workflow-grid" style={{ marginBottom: '2.5rem' }}>
            {ADMISSIONZEN_PIPELINE.map((stage, idx) => {
              const isStageHighlighted = isSimulating && idx <= 2;
              return (
                <div
                  key={stage.step}
                  className={`card-bento product-workflow-step ${isStageHighlighted ? 'is-active' : ''}`}
                  style={{
                    background: isStageHighlighted
                      ? 'linear-gradient(160deg, rgba(245, 158, 11, 0.2) 0%, rgba(11, 22, 46, 0.86) 100%)'
                      : undefined,
                    borderColor: isStageHighlighted ? '#F59E0B' : undefined,
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: '#FBBF24', marginBottom: '0.4rem' }}>
                    STAGE {stage.step}
                  </div>
                  <h3 style={{ fontSize: '0.96rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>{stage.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: 1.5, margin: 0 }}>{stage.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="product-two-col">
            <div className="card-service" style={{ borderTop: '3px solid #16A34A' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#15803D', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                <CheckCircle2 size={16} /> Delivered Core Scope
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.86rem', color: 'var(--text-dark)' }}>
                {ADMISSIONZEN_SCOPE.delivered.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={15} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-service" style={{ borderTop: '3px solid #D97706' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#B45309', fontWeight: 700, fontSize: '0.82rem', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                <Clock size={16} /> Active Ongoing Sprint
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.86rem', color: 'var(--text-dark)' }}>
                {ADMISSIONZEN_SCOPE.inProgress.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <Clock size={15} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* D. PRESERVED INTERACTIVE BULLMQ WHATSAPP SIMULATOR */}
      <section id="simulator" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={simRef} className={`container reveal-ready ${simVisible ? 'is-visible' : ''}`}>
          <div className="product-two-col" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                <Zap size={15} /> Interactive Communication Simulator (Demo Only)
              </div>
              <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.65rem' }}>
                BullMQ Rate-Limited Broadcast Demonstration
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.35rem' }}>
                Preview how AdmissionZen streams bulk student leads, enforces IDOR counselor scoping, and queues
                personalized WhatsApp templates at 80 msgs/sec. This demonstration runs locally in your browser and
                never sends real messages.
              </p>

              <div className="card-bento" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    <label htmlFor="az-leads">Sample Lead Batch Size</label>
                    <span style={{ color: '#D97706' }}>{simLeadCount.toLocaleString('en-IN')} Leads</span>
                  </div>
                  <input
                    id="az-leads"
                    type="range"
                    min="500"
                    max="10000"
                    step="500"
                    value={simLeadCount}
                    onChange={(e) => setSimLeadCount(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#D97706' }}
                  />
                </div>

                <div>
                  <label htmlFor="az-course" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    Sample Program Segment
                  </label>
                  <select
                    id="az-course"
                    value={simTargetCourse}
                    onChange={(e) => setSimTargetCourse(e.target.value)}
                    style={{ width: '100%', padding: '0.68rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                  >
                    <option value="Class 11 Science (JEE / NEET)">Class 11 Science (JEE / NEET)</option>
                    <option value="B.Tech Engineering Counseling">B.Tech Engineering Counseling</option>
                    <option value="MBA / PGDM Admissions">MBA / PGDM Admissions</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={startSimulation}
                    disabled={isSimulating}
                    className="ui-btn ui-btn-primary"
                    style={{ background: '#D97706', flex: '1 1 200px' }}
                  >
                    <Send size={15} /> {isSimulating ? 'Running Demonstration...' : 'Run Broadcast Demonstration'}
                  </button>
                  {(simProgress > 0 || simLogs.length > 0) && (
                    <button
                      type="button"
                      onClick={resetSimulation}
                      className="ui-btn ui-btn-secondary"
                      style={{ flexShrink: 0 }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Simulator Console Output */}
            <div className="card-dashboard" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.7rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#38BDF8', fontFamily: 'var(--font-mono)' }}>
                  bullmq-worker-log (simulated)
                </span>
                <span style={{ fontSize: '0.72rem', color: '#4ADE80', fontWeight: 700 }}>
                  {simProgress}% Complete
                </span>
              </div>

              <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden', marginBottom: '1rem' }}>
                <div
                  style={{
                    width: `${simProgress}%`,
                    height: '100%',
                    background: '#D97706',
                    transition: 'width 300ms ease',
                  }}
                />
              </div>

              <div
                style={{
                  minHeight: '190px',
                  background: '#050B18',
                  borderRadius: '10px',
                  padding: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: '#CBD5E1',
                  lineHeight: 1.6,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                }}
              >
                {simLogs.length === 0 ? (
                  <span style={{ color: '#64748B' }}>
                    Click &quot;Run Broadcast Demonstration&quot; to simulate streaming CSV ingestion, IDOR scoping, and
                    BullMQ queue pacing.
                  </span>
                ) : (
                  simLogs.map((log, i) => (
                    <div key={i} style={{ color: log.includes('COMPLETE') ? '#4ADE80' : log.includes('NOTE') ? '#FDE68A' : '#CBD5E1' }}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. TECHNOLOGY & ARCHITECTURE + FAQ */}
      <section id="architecture" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              <Layers size={15} /> Technology &amp; Architecture
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)' }}>
              Built for Reliability, Privacy &amp; Throughput
            </h2>
          </div>

          <div className="product-three-col" style={{ marginBottom: '3.5rem' }}>
            {ADMISSIONZEN_TECH.map((block) => (
              <div key={block.layer} className="card-service" style={{ gap: '0.85rem' }}>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--color-navy)', margin: 0 }}>{block.layer}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{block.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: 'auto' }}>
                  {block.items.map((tech) => (
                    <TechnologyBadge key={tech} label={tech} style={{ padding: '0.3rem 0.68rem', fontSize: '0.76rem' }} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', marginBottom: '1.1rem', textAlign: 'center' }}>
              Frequently Asked Questions
            </h3>
            <Accordion items={ADMISSIONZEN_FAQ} />
          </div>
        </div>
      </section>

      {/* F. PROJECT INQUIRY FORM (Preserves POST /api/contact) */}
      <section id="contact-lead" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ color: '#B45309', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Custom CRM &amp; Outreach Inquiries
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Need a Custom Admission or Sales CRM?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              Share your lead volume, counselor workflow, or WhatsApp automation goals below.
            </p>
          </div>

          <div style={{ background: 'var(--bg-page)', borderRadius: 'var(--radius-xl)', padding: 'clamp(1.5rem, 3.5vw, 2.25rem)', border: '1px solid var(--border-color)' }}>
            {azSubmitted ? (
              <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <CheckCircle2 size={40} color="#16A34A" style={{ margin: '0 auto 0.75rem auto' }} />
                <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                  AdmissionZen Inquiry Confirmed
                </h3>
                {azRefId && (
                  <div style={{ fontSize: '0.78rem', color: '#B45309', fontWeight: 700, marginBottom: '0.55rem' }}>
                    Reference ID: {azRefId}
                  </div>
                )}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                  Thank you, <strong>{azForm.fullName}</strong>. Our engineering team will review your requirements and
                  follow up directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAzSubmitted(false);
                    setAzRefId(undefined);
                    setAzForm({ fullName: '', organization: '', email: '', phone: '', description: '', privacyConsent: false, website: '' });
                  }}
                  className="ui-btn ui-btn-secondary"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleAzSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  name="website"
                  value={azForm.website}
                  onChange={(e) => setAzForm({ ...azForm, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />

                {azError && (
                  <div role="alert" style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', borderRadius: '8px', padding: '0.8rem 1rem', fontSize: '0.84rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{azError}</span>
                  </div>
                )}

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="az-name" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Full Name *
                    </label>
                    <input id="az-name" type="text" required placeholder="Your full name" value={azForm.fullName} onChange={(e) => setAzForm({ ...azForm, fullName: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
                    {azFieldErrors.fullName && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{azFieldErrors.fullName}</div>}
                  </div>
                  <div>
                    <label htmlFor="az-org" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Institute / Organization
                    </label>
                    <input id="az-org" type="text" placeholder="Coaching / College / Business name" value={azForm.organization} onChange={(e) => setAzForm({ ...azForm, organization: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
                  </div>
                </div>

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="az-email" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Email Address *
                    </label>
                    <input id="az-email" type="email" required placeholder="you@organization.com" value={azForm.email} onChange={(e) => setAzForm({ ...azForm, email: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
                    {azFieldErrors.email && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{azFieldErrors.email}</div>}
                  </div>
                  <div>
                    <label htmlFor="az-phone" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                      Phone Number *
                    </label>
                    <input id="az-phone" type="tel" required placeholder={SITE_CONFIG.contact.phoneDisplay} value={azForm.phone} onChange={(e) => setAzForm({ ...azForm, phone: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
                    {azFieldErrors.phone && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{azFieldErrors.phone}</div>}
                  </div>
                </div>

                <div>
                  <label htmlFor="az-desc" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                    Project Requirements *
                  </label>
                  <textarea id="az-desc" rows={3} required placeholder="Describe your lead volume, counselor team size, or WhatsApp automation needs..." value={azForm.description} onChange={(e) => setAzForm({ ...azForm, description: e.target.value })} style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF', resize: 'vertical' }} />
                  {azFieldErrors.description && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{azFieldErrors.description}</div>}
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.45 }}>
                    <input type="checkbox" checked={azForm.privacyConsent} onChange={(e) => setAzForm({ ...azForm, privacyConsent: e.target.checked })} style={{ marginTop: '2px', width: '16px', height: '16px', flexShrink: 0 }} />
                    <span>
                      I agree to the{' '}
                      <Link to={ROUTES.PRIVACY} style={{ color: '#B45309', textDecoration: 'underline', fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{' '}
                      for processing my AdmissionZen project inquiry. *
                    </span>
                  </label>
                  {azFieldErrors.privacyConsent && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{azFieldErrors.privacyConsent}</div>}
                </div>

                <button type="submit" disabled={azSubmitting} className="ui-btn ui-btn-primary" style={{ background: '#D97706', width: '100%', padding: '0.88rem' }}>
                  {azSubmitting ? 'Submitting Inquiry...' : <>Submit Project Inquiry <ArrowRight size={16} /></>}
                </button>
              </form>
            )}

            <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={16} color="#D97706" /> Direct Consultation:{' '}
                <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} style={{ color: 'var(--color-navy)', fontWeight: 700, textDecoration: 'underline' }}>
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} className="ui-btn ui-btn-secondary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                  <PhoneCall size={14} /> Call
                </a>
                <a href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=Hello%20NexCoreGen%20Team,%20I%20have%20a%20custom%20CRM%20requirement%20similar%20to%20AdmissionZen.`} target="_blank" rel="noreferrer" className="ui-btn" style={{ background: '#16A34A', color: '#FFFFFF', padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>
      <ProductFooter
        productTitle="AdmissionZen"
        subtitle="Active Client-Commissioned CRM Engagement"
        onBackToHome={onBackToHome}
      />
    </div>
  );
};
