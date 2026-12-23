import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Lock,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  Mail,
  Clock,
  Activity,
  Calculator,
  Shield,
  AlertCircle,
} from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../config/site';
import { validateContactPayload } from '../lib/contactValidation';
import { submitContactInquiry } from '../lib/contactApi';
import {
  calculatePaiseLedger,
  filterModulesByStatus,
  formatPaiseToINR,
} from '../lib/productCalculators';
import { ProductHeader } from './products/ProductHeader';
import { ProductFooter } from './products/ProductFooter';
import { Accordion, StatusBadge } from './ui';
import {
  CAMPUSONE_MODULES,
  CAMPUSONE_ROLES,
  CAMPUSONE_BENEFITS,
  CAMPUSONE_FAQ,
  type CampusOneRoleId,
  type ModuleStatus,
} from '../data/products/campusone';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CampusOnePageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

const getStatusTone = (status: ModuleStatus) => {
  if (status === 'Available') return 'green' as const;
  if (status === 'In Development') return 'amber' as const;
  return 'neutral' as const;
};

export const CampusOnePage: React.FC<CampusOnePageProps> = ({ onBackToHome }) => {
  const [selectedRole, setSelectedRole] = useState<CampusOneRoleId>('principal');
  const [moduleFilter, setModuleFilter] = useState<'All' | ModuleStatus>('All');

  // Interactive 64-bit Paise Ledger Simulator State
  const [studentStrength, setStudentStrength] = useState<number>(3500);
  const [tuitionFeeRupees, setTuitionFeeRupees] = useState<number>(125000);
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(15);

  const { totalTuitionPaise, scholarshipDiscountPaise, netFeeCollectionPaise } =
    calculatePaiseLedger(studentStrength, tuitionFeeRupees, scholarshipPercent);

  // Demo Form State (Preserves Phase 2 POST /api/contact)
  const [institutionForm, setInstitutionForm] = useState({
    instituteName: '',
    pocName: '',
    email: '',
    phone: '',
    category: 'Autonomous Engineering College',
    studentCount: '2500 - 5000',
    privacyConsent: false,
    website: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formRefId, setFormRefId] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formFieldErrors, setFormFieldErrors] = useState<Record<string, string>>({});

  const activeRoleData =
    CAMPUSONE_ROLES.find((r) => r.id === selectedRole) || CAMPUSONE_ROLES[0];

  const filteredModules = filterModulesByStatus(CAMPUSONE_MODULES, moduleFilter);

  const { ref: modulesRef, isVisible: modulesVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: rolesRef, isVisible: rolesVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: ledgerRef, isVisible: ledgerVisible } = useScrollReveal<HTMLDivElement>();

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setFormError(null);

    const payload = {
      inquiryType: 'CampusOne Demo Request' as const,
      fullName: institutionForm.pocName,
      email: institutionForm.email,
      phone: institutionForm.phone,
      organization: institutionForm.instituteName,
      privacyConsent: institutionForm.privacyConsent,
      website: institutionForm.website,
      metadata: {
        InstitutionType: institutionForm.category,
        StudentStrength: institutionForm.studentCount,
      },
    };

    const validation = validateContactPayload(payload, { requireOrganization: true });
    if (!validation.valid) {
      setFormFieldErrors(validation.errors);
      setFormError('Please correct the highlighted fields before submitting.');
      return;
    }

    setFormFieldErrors({});
    setIsSubmitting(true);

    const result = await submitContactInquiry(payload);
    setIsSubmitting(false);

    if (result.ok) {
      setFormRefId(result.referenceId);
      setFormSubmitted(true);
    } else {
      if (result.fieldErrors) setFormFieldErrors(result.fieldErrors);
      setFormError(
        result.error ||
          'Unable to submit your demo request right now. Your details are preserved — please try again or call +91 9209282289.'
      );
    }
  };

  return (
    <div className="product-page-root">
      <ProductHeader
        productName="CampusOne ERP"
        badgeLabel="Institution OS"
        accentColor="#1D4ED8"
        badgeBg="#DBEAFE"
        icon={<GraduationCap size={18} />}
        anchors={[
          { id: 'overview', label: 'Overview' },
          { id: 'modules', label: 'Modules' },
          { id: 'roles', label: 'Role Console' },
          { id: 'fee-demo', label: 'Fee Ledger Demo' },
          { id: 'demo-request', label: 'Request Demo' },
        ]}
        ctaLabel="Request Demo"
        ctaHref="#demo-request"
        onBackToHome={onBackToHome}
      />

      {/* A. PRODUCT HERO */}
      <main>
      <section
        id="overview"
        className="product-hero-section"
        style={{ background: 'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(37, 99, 235, 0.2) 0%, transparent 64%), linear-gradient(180deg, #07132B 0%, #060B17 100%)' }}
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
                  background: 'rgba(37, 99, 235, 0.18)',
                  border: '1px solid rgba(96, 165, 250, 0.42)',
                  color: '#93C5FD',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  marginBottom: '1.15rem',
                }}
              >
                <Shield size={14} /> School &amp; College ERP Platform
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-page)',
                  color: '#FFFFFF',
                  marginBottom: '1rem',
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
                }}
              >
                One Platform.{' '}
                <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: '#7DD3FC' }}>
                  Complete Institution Management.
                </em>
              </h1>

              <p
                style={{
                  fontSize: 'var(--text-body-lg)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.65,
                  marginBottom: '1.75rem',
                  maxWidth: '540px',
                }}
              >
                Simplify academic, administrative, and financial operations through one connected ERP platform—built
                with physical per-institution database isolation and a 64-bit Paise financial ledger.
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <a
                  href="#demo-request"
                  className="ui-btn ui-btn-primary"
                  style={{ background: '#1D4ED8', padding: '0.85rem 1.65rem' }}
                >
                  Request a Demo <ArrowRight size={16} />
                </a>
                <a href="#modules" className="ui-btn ui-btn-secondary" style={{ padding: '0.85rem 1.55rem' }}>
                  Explore Features
                </a>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={14} color="#16A34A" /> Dual-DB Multi-Tenancy
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={14} color="#16A34A" /> 64-bit Paise Ledger
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={14} color="#16A34A" /> NBA &amp; NAAC Ready
                </span>
              </div>
            </div>

            {/* Hero Illustrative ERP Console Preview */}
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
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#CBD5E1' }}>
                  <Lock size={12} color="#38BDF8" /> erp.campusone.edu.in / executive
                </span>
                <span style={{ fontSize: '0.67rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>
                  Illustrative Demo Preview
                </span>
              </div>

              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))', gap: '0.8rem', marginBottom: '1rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>SAMPLE ENROLLMENT</div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF', margin: '0.2rem 0' }}>4,820</div>
                    <div style={{ fontSize: '0.7rem', color: '#93C5FD' }}>Isolated Tenant DB</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>FEE LEDGER</div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#38BDF8', margin: '0.2rem 0' }}>0.00 Drift</div>
                    <div style={{ fontSize: '0.7rem', color: '#CBD5E1' }}>64-bit Paise Double-Entry</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700 }}>ACCREDITATION</div>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#4ADE80', margin: '0.2rem 0' }}>NBA / NAAC</div>
                    <div style={{ fontSize: '0.7rem', color: '#86EFAC' }}>CO-PO &amp; SSR Export</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.9rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#E2E8F0', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Activity size={14} color="#38BDF8" /> Institutional Workflow Snapshot (Sample Data)
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.45rem 0.65rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                      <span style={{ color: '#E2E8F0' }}>Exam Cell — Fee-Cleared QR Hall Tickets</span>
                      <span style={{ color: '#4ADE80', fontWeight: 700 }}>Ready</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', padding: '0.45rem 0.65rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                      <span style={{ color: '#E2E8F0' }}>Attendance — Classroom &amp; RFID Gate Sync</span>
                      <span style={{ color: '#38BDF8', fontWeight: 700 }}>Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. PRODUCT MODULES (Transparent Availability Status) */}
      <section id="modules" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={modulesRef} className={`container reveal-ready ${modulesVisible ? 'is-visible' : ''}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2rem' }}>
            <div style={{ maxWidth: '660px' }}>
              <div style={{ color: '#1D4ED8', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
                ERP Modules &amp; Roadmap Transparency
              </div>
              <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
                Connected Modules Across Every Department
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)' }}>
                Each module below is clearly labeled by its current implementation status.
              </p>
            </div>

            <div className="product-pill-tabs" role="tablist" aria-label="Filter CampusOne modules by status">
              {(['All', 'Available', 'In Development', 'Planned'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={moduleFilter === status}
                  onClick={() => setModuleFilter(status)}
                  className="product-pill-tab"
                  style={
                    moduleFilter === status
                      ? { background: '#1D4ED8', color: '#FFFFFF', borderColor: '#1D4ED8' }
                      : undefined
                  }
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div key={moduleFilter} className="product-three-col motion-tab-panel">
            {filteredModules.map((mod) => (
              <article key={mod.title} className="card-service" style={{ padding: '1.35rem', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      {mod.category}
                    </span>
                    <StatusBadge tone={getStatusTone(mod.status)}>{mod.status}</StatusBadge>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                    {mod.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                    {mod.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. INTERACTIVE ROLE-BASED EXPERIENCE (7 Roles) */}
      <section id="roles" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={rolesRef} className={`container reveal-ready ${rolesVisible ? 'is-visible' : ''}`}>
          <div style={{ maxWidth: '720px', marginBottom: '1.75rem' }}>
            <div style={{ color: '#1D4ED8', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Role-Based ERP Console (Illustrative)
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Tailored Workspaces for Every Institutional Role
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)' }}>
              Switch roles below to preview how CampusOne adapts dashboards and permissions. All displayed figures are
              demonstration data and are not connected to a live institution.
            </p>
          </div>

          <div className="product-pill-tabs" role="tablist" aria-label="CampusOne institutional roles" style={{ marginBottom: '1.5rem' }}>
            {CAMPUSONE_ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={selectedRole === role.id}
                onClick={() => setSelectedRole(role.id)}
                className="product-pill-tab"
                style={
                  selectedRole === role.id
                    ? { background: '#071A3A', color: '#FFFFFF', borderColor: '#071A3A' }
                    : undefined
                }
              >
                {role.label}
              </button>
            ))}
          </div>

          <div key={activeRoleData.id} className="card-dashboard product-dashboard-layered motion-tab-panel">
            <div
              style={{
                background: '#0F172A',
                padding: '0.75rem 1.15rem',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: '#93C5FD' }}>
                campusone.edu.in / {activeRoleData.consolePath}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600 }}>
                Role View: <strong style={{ color: '#FFFFFF' }}>{activeRoleData.label}</strong> (Demo Data)
              </span>
            </div>

            <div style={{ padding: 'clamp(1.1rem, 2.8vw, 1.75rem)' }}>
              <p style={{ color: '#CBD5E1', fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: 1.55 }}>
                {activeRoleData.summary}
              </p>

              <div className="product-three-col" style={{ marginBottom: '1.25rem' }}>
                {activeRoleData.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      padding: '1rem',
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>
                      {kpi.label}
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', margin: '0.25rem 0' }}>
                      {kpi.value}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#93C5FD' }}>{kpi.note}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeRoleData.activities.map((act) => (
                  <div
                    key={act.title}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      flexWrap: 'wrap',
                      padding: '0.6rem 0.85rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.03)',
                      borderLeft: '3px solid #38BDF8',
                      fontSize: '0.82rem',
                    }}
                  >
                    <span style={{ color: '#E2E8F0' }}>{act.title}</span>
                    <span style={{ color: '#4ADE80', fontWeight: 700, fontSize: '0.75rem' }}>{act.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. INTERACTIVE 64-BIT PAISE LEDGER SIMULATOR */}
      <section id="fee-demo" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)', borderBottom: '1px solid var(--border-color)' }}>
        <div ref={ledgerRef} className={`container reveal-ready ${ledgerVisible ? 'is-visible' : ''}`}>
          <div className="product-two-col" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#15803D', fontSize: 'var(--text-label)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                <Calculator size={15} /> Interactive Fee Management Demo
              </div>
              <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
                Double-Entry Ledger Strictly in 64-bit Paise
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                CampusOne calculates tuition, concessions, and institutional balances in <strong>64-bit integer Paise</strong>{' '}
                instead of floating-point decimals—eliminating micro-rounding discrepancies during audits. Adjust the
                demonstration sliders below to inspect exact integer Paise reconciliation.
              </p>

              <div className="card-bento" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', padding: '1.35rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    <label htmlFor="co-students">Student Enrollment Strength</label>
                    <span style={{ color: '#1D4ED8' }}>{studentStrength.toLocaleString('en-IN')} Students</span>
                  </div>
                  <input
                    id="co-students"
                    type="range"
                    min="500"
                    max="10000"
                    step="250"
                    value={studentStrength}
                    onChange={(e) => setStudentStrength(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#1D4ED8' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    <label htmlFor="co-tuition">Annual Tuition Fee (INR)</label>
                    <span style={{ color: '#16A34A' }}>₹{tuitionFeeRupees.toLocaleString('en-IN')}</span>
                  </div>
                  <input
                    id="co-tuition"
                    type="range"
                    min="50000"
                    max="350000"
                    step="5000"
                    value={tuitionFeeRupees}
                    onChange={(e) => setTuitionFeeRupees(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#16A34A' }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    <label htmlFor="co-scholarship">Scholarship / Fee Waiver (%)</label>
                    <span style={{ color: '#D97706' }}>{scholarshipPercent}%</span>
                  </div>
                  <input
                    id="co-scholarship"
                    type="range"
                    min="0"
                    max="40"
                    step="1"
                    value={scholarshipPercent}
                    onChange={(e) => setScholarshipPercent(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#D97706' }}
                  />
                </div>
              </div>
            </div>

            <div className="card-dashboard" style={{ padding: 'clamp(1.35rem, 3vw, 2rem)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.85rem', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.04em' }}>
                  INTEGER PAISE LEDGER OUTPUT
                </span>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase' }}>
                  Demonstration Calculation
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                  <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>Gross Projected Tuition</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {formatPaiseToINR(totalTuitionPaise)}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
                    Exact: {totalTuitionPaise.toString()} Paise
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>Scholarship &amp; Concession Offset</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FCA5A5' }}>
                    - {formatPaiseToINR(scholarshipDiscountPaise)}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
                    Exact: {scholarshipDiscountPaise.toString()} Paise
                  </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                  <div style={{ fontSize: '0.76rem', color: '#94A3B8' }}>Net Institutional Balance</div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#4ADE80' }}>
                    {formatPaiseToINR(netFeeCollectionPaise)}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#93C5FD', marginTop: '0.3rem' }}>
                    Illustrative demonstration calculation using exact BigInt Paise arithmetic.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. BUSINESS BENEFITS & FAQ */}
      <section style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
            <div style={{ color: '#1D4ED8', fontWeight: 700, fontSize: 'var(--text-label)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.45rem' }}>
              Institutional Benefits
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)' }}>
              Why Institutions Choose CampusOne
            </h2>
          </div>

          <div className="product-three-col" style={{ marginBottom: '3.5rem' }}>
            {CAMPUSONE_BENEFITS.map((item) => (
              <div key={item.title} className="card-capability" style={{ borderLeftColor: '#1D4ED8' }}>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--color-navy)', marginBottom: '0.4rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', marginBottom: '1.1rem', textAlign: 'center' }}>
              Frequently Asked Questions
            </h3>
            <Accordion items={CAMPUSONE_FAQ} />
          </div>
        </div>
      </section>

      {/* F. INSTITUTIONAL DEMO REQUEST FORM (Preserves POST /api/contact) */}
      <section id="demo-request" style={{ padding: 'var(--space-section-y) 0', background: 'var(--bg-white)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ color: '#1D4ED8', fontWeight: 700, fontSize: 'var(--text-label)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
              Institutional Demo &amp; Consultation
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.45rem' }}>
              Schedule a CampusOne ERP Walkthrough
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', maxWidth: '640px', margin: '0 auto' }}>
              Tailored for Trustees, Principals, Deans, Registrars, and IT Heads.
            </p>
          </div>

          <div className="product-two-col" style={{ alignItems: 'stretch' }}>
            {/* Direct Demo Desk */}
            <div
              style={{
                background: 'var(--color-navy)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#38BDF8', fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                  <Clock size={14} /> Direct Demo Desk
                </div>
                <h3 style={{ fontSize: '1.45rem', color: '#FFFFFF', marginBottom: '0.6rem' }}>
                  Speak Directly with Our Engineering Team
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Call or message directly to arrange an online or on-campus walkthrough of CampusOne ERP.
                </p>

                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 'var(--radius-md)', padding: '1.1rem', marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                    Direct Call &amp; WhatsApp
                  </div>
                  <a
                    href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
                    style={{ fontSize: '1.45rem', fontWeight: 800, color: '#FFFFFF', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <PhoneCall size={20} color="#38BDF8" /> {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.9rem' }}>
                    <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} className="ui-btn ui-btn-primary" style={{ background: '#1D4ED8', flex: 1 }}>
                      <PhoneCall size={14} /> Call Now
                    </a>
                    <a
                      href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=Hello%20NexCoreGen%20Team,%20please%20schedule%20a%20CampusOne%20ERP%20demo.`}
                      target="_blank"
                      rel="noreferrer"
                      className="ui-btn"
                      style={{ background: '#16A34A', color: '#FFFFFF', flex: 1 }}
                    >
                      <MessageCircle size={14} /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                <Mail size={15} color="#38BDF8" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: '#CBD5E1', textDecoration: 'underline' }}>
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            {/* Institutional Demo Form */}
            <div style={{ background: 'var(--bg-page)', borderRadius: 'var(--radius-xl)', padding: 'clamp(1.5rem, 3.5vw, 2.25rem)', border: '1px solid var(--border-color)' }}>
              {formSubmitted ? (
                <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                  <CheckCircle2 size={42} color="#16A34A" style={{ margin: '0 auto 0.85rem auto' }} />
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                    Institutional Demo Request Confirmed
                  </h3>
                  {formRefId && (
                    <div style={{ fontSize: '0.78rem', color: '#1D4ED8', fontWeight: 700, marginBottom: '0.6rem' }}>
                      Reference ID: {formRefId}
                    </div>
                  )}
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.35rem' }}>
                    Thank you, <strong>{institutionForm.pocName}</strong>. Your demo request for{' '}
                    <strong>{institutionForm.instituteName}</strong> has been confirmed by our server.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormRefId(undefined);
                      setInstitutionForm({
                        instituteName: '',
                        pocName: '',
                        email: '',
                        phone: '',
                        category: 'Autonomous Engineering College',
                        studentCount: '2500 - 5000',
                        privacyConsent: false,
                        website: '',
                      });
                    }}
                    className="ui-btn ui-btn-secondary"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <input
                    type="text"
                    name="website"
                    value={institutionForm.website}
                    onChange={(e) => setInstitutionForm({ ...institutionForm, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                  />

                  {formError && (
                    <div role="alert" style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', borderRadius: '8px', padding: '0.8rem 1rem', fontSize: '0.84rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="contact-form-grid">
                    <div>
                      <label htmlFor="c1-inst" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Institution Name *
                      </label>
                      <input
                        id="c1-inst"
                        type="text"
                        required
                        placeholder="e.g. Engineering College / School"
                        value={institutionForm.instituteName}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, instituteName: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      />
                      {formFieldErrors.organization && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{formFieldErrors.organization}</div>}
                    </div>
                    <div>
                      <label htmlFor="c1-poc" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Your Name &amp; Designation *
                      </label>
                      <input
                        id="c1-poc"
                        type="text"
                        required
                        placeholder="e.g. Dr. Rajesh Sharma (Principal)"
                        value={institutionForm.pocName}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, pocName: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      />
                      {formFieldErrors.fullName && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{formFieldErrors.fullName}</div>}
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div>
                      <label htmlFor="c1-email" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Official Email *
                      </label>
                      <input
                        id="c1-email"
                        type="email"
                        required
                        placeholder="registrar@institute.edu.in"
                        value={institutionForm.email}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, email: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      />
                      {formFieldErrors.email && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{formFieldErrors.email}</div>}
                    </div>
                    <div>
                      <label htmlFor="c1-phone" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Phone Number *
                      </label>
                      <input
                        id="c1-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={institutionForm.phone}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, phone: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      />
                      {formFieldErrors.phone && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{formFieldErrors.phone}</div>}
                    </div>
                  </div>

                  <div className="contact-form-grid">
                    <div>
                      <label htmlFor="c1-type" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Institution Type
                      </label>
                      <select
                        id="c1-type"
                        value={institutionForm.category}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, category: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      >
                        <option value="Autonomous Engineering College">Autonomous Engineering College</option>
                        <option value="Private / Deemed University">Private / Deemed University</option>
                        <option value="State Technical University Affiliated">State Technical University Affiliated</option>
                        <option value="Polytechnic / Diploma Institute">Polytechnic / Diploma Institute</option>
                        <option value="School / Junior College">School / Junior College</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c1-strength" style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        Estimated Student Strength
                      </label>
                      <select
                        id="c1-strength"
                        value={institutionForm.studentCount}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, studentCount: e.target.value })}
                        style={{ width: '100%', padding: '0.72rem 0.9rem', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }}
                      >
                        <option value="Under 1,500">Under 1,500 Students</option>
                        <option value="1,500 - 3,500">1,500 - 3,500 Students</option>
                        <option value="3,500 - 7,500">3,500 - 7,500 Students</option>
                        <option value="7,500 - 20,000+">7,500 - 20,000+ Students</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.45 }}>
                      <input
                        type="checkbox"
                        checked={institutionForm.privacyConsent}
                        onChange={(e) => setInstitutionForm({ ...institutionForm, privacyConsent: e.target.checked })}
                        style={{ marginTop: '2px', width: '16px', height: '16px', flexShrink: 0 }}
                      />
                      <span>
                        I agree to the{' '}
                        <Link to={ROUTES.PRIVACY} style={{ color: '#1D4ED8', textDecoration: 'underline', fontWeight: 600 }}>
                          Privacy Policy
                        </Link>{' '}
                        for processing my CampusOne demo request. *
                      </span>
                    </label>
                    {formFieldErrors.privacyConsent && <div style={{ color: '#DC2626', fontSize: '0.74rem', marginTop: '0.25rem' }}>{formFieldErrors.privacyConsent}</div>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ui-btn ui-btn-primary"
                    style={{ background: '#1D4ED8', width: '100%', padding: '0.88rem' }}
                  >
                    {isSubmitting ? 'Submitting Demo Request...' : <>Confirm &amp; Request CampusOne Demo <ArrowRight size={16} /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      </main>
      <ProductFooter
        productTitle="CampusOne ERP"
        subtitle="School & College Operating System"
        onBackToHome={onBackToHome}
      />
    </div>
  );
};
