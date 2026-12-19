import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  Layers,
  Cpu,
  GraduationCap,
  Database,
  Calculator,
  CheckCircle2,
  Building2,
  FileText,
  Award,
  PhoneCall,
  School,
  ChevronRight,
  MessageCircle,
  Activity,
  Lock,
  Mail,
  Clock,
  BarChart3
} from 'lucide-react';
import { Logo } from './Logo';

interface CampusOnePageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

export const CampusOnePage: React.FC<CampusOnePageProps> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'modules' | 'ledger' | 'compliance' | 'srs'>('architecture');
  const [previewRole, setPreviewRole] = useState<'principal' | 'accounts' | 'iqac'>('principal');

  // Ledger Simulator State (Strictly in Paise)
  const [studentStrength, setStudentStrength] = useState<number>(3500);
  const [tuitionFeeRupees, setTuitionFeeRupees] = useState<number>(125000); // 1.25 Lakh INR
  const [scholarshipPercent, setScholarshipPercent] = useState<number>(15); // 15% TFW / Gov Scholarship

  // Calculations in Paise (64-bit integer simulation: 1 INR = 100 Paise)
  const totalTuitionPaise = BigInt(studentStrength) * BigInt(tuitionFeeRupees) * 100n;
  const scholarshipDiscountPaise = (totalTuitionPaise * BigInt(scholarshipPercent)) / 100n;
  const netFeeCollectionPaise = totalTuitionPaise - scholarshipDiscountPaise;

  const formatPaiseToINR = (paise: bigint): string => {
    const rupees = Number(paise / 100n);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(rupees);
  };

  // Demo Inquiry Form State
  const [institutionForm, setInstitutionForm] = useState({
    instituteName: '',
    pocName: '',
    email: '',
    phone: '',
    category: 'Autonomous Engineering College',
    studentCount: '2500 - 5000'
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = encodeURIComponent(
      `*New CampusOne Enterprise Demo Request* 🎓\n\n` +
      `🏛️ *Institution:* ${institutionForm.instituteName}\n` +
      `👤 *Contact Person:* ${institutionForm.pocName}\n` +
      `📱 *Phone:* ${institutionForm.phone}\n` +
      `✉️ *Email:* ${institutionForm.email}\n` +
      `🏷️ *Category:* ${institutionForm.category}\n` +
      `👥 *Student Count:* ${institutionForm.studentCount}\n\n` +
      `Please schedule an executive presentation with our Dean / Principal office.`
    );
    const waUrl = `https://wa.me/919209282289?text=${whatsappMessage}`;

    try {
      await fetch('https://formsubmit.co/ajax/Ankitmpatil1999@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `🎓 New CampusOne Demo Request: ${institutionForm.instituteName}`,
          _cc: 'nexcoregen@ankitpatil1999.online',
          _template: 'table',
          Institution: institutionForm.instituteName,
          ContactPerson: institutionForm.pocName,
          Phone: institutionForm.phone,
          Email: institutionForm.email,
          Category: institutionForm.category,
          StudentCount: institutionForm.studentCount,
          SubmissionTime: new Date().toLocaleString()
        })
      });
    } catch (err) {
      console.warn('FormSubmit notification error:', err);
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
      try {
        window.open(waUrl, '_blank');
      } catch {
        // popup fallback
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', color: '#0F172A', fontFamily: 'inherit', width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      {/* 1. TOP STICKY ENTERPRISE HEADER */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255, 255, 255, 0.97)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid #E2E8F0',
          padding: '0.65rem 0'
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onBackToHome}
              className="btn btn-secondary"
              style={{
                padding: '0.42rem 0.75rem',
                fontSize: '0.82rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                borderRadius: '8px',
                whiteSpace: 'nowrap'
              }}
            >
              <ArrowLeft size={15} /> <span>Back</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #1E40AF, #3B82F6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  flexShrink: 0
                }}
              >
                <GraduationCap size={18} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0F172A', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
                    CampusOne
                  </span>
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '0.12rem 0.45rem',
                      borderRadius: '6px',
                      background: '#DBEAFE',
                      color: '#1D4ED8',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    College ERP OS
                  </span>
                </div>
                <div className="co-hide-mobile" style={{ fontSize: '0.68rem', color: '#64748B', fontWeight: 600 }}>
                  By NexCoreGen Technology Pvt Ltd
                </div>
              </div>
            </div>
          </div>

          <nav className="desktop-nav-links" style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }}>
            <a href="#erp-preview" className="nav-link-item" style={{ fontSize: '0.84rem' }}>Live ERP Console</a>
            <a href="#erp-specs" className="nav-link-item" style={{ fontSize: '0.84rem' }}>20+ Modules</a>
            <a href="#demo-request" className="nav-link-item" style={{ fontSize: '0.84rem' }}>Institutional Demo</a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <a
              href="tel:+919209282289"
              style={{
                padding: '0.42rem 0.78rem',
                fontSize: '0.78rem',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                color: '#0F172A',
                background: '#F1F5F9',
                border: '1px solid #CBD5E1',
                textDecoration: 'none'
              }}
              title="Call for CampusOne College ERP Demo"
            >
              <PhoneCall size={14} color="#1D4ED8" />
              <span className="co-hide-xs">+91 9209282289</span>
            </a>
            <a
              href="#demo-request"
              className="btn btn-primary"
              style={{
                padding: '0.45rem 0.85rem',
                fontSize: '0.8rem',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 700,
                whiteSpace: 'nowrap'
              }}
            >
              <span>Book Demo</span> <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section
        style={{
          padding: 'clamp(3rem, 5.5vw, 4.75rem) 0 3.5rem 0',
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, #DBEAFE 0%, #F8FAFC 65%)',
          borderBottom: '1px solid #E2E8F0',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '1080px' }}>
          {/* Statutory Tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              background: '#FFFFFF',
              border: '1px solid #BFDBFE',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#1D4ED8',
              marginBottom: '1.35rem',
              letterSpacing: '0.04em',
              boxShadow: '0 2px 10px rgba(29, 78, 216, 0.08)'
            }}
          >
            <Shield size={14} color="#1D4ED8" /> COLLEGE ERP • AICTE • UGC • NBA • NAAC • NEP 2020 READY
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.25rem, 4.6vw, 3.65rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              color: '#071A3A',
              marginBottom: '1.2rem',
              maxWidth: '940px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Enterprise College ERP & Smart Campus OS for{' '}
            <span style={{ background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 50%, #0284C7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Engineering Colleges & Universities.
            </span>
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 1.9vw, 1.14rem)', color: '#475569', lineHeight: 1.65, maxWidth: '800px', margin: '0 auto 2rem auto' }}>
            CampusOne Enterprise unifies <strong>Admissions-to-Alumni College ERP</strong>, <strong>Dual-Database Multi-Tenant Isolation</strong>, an <strong>Immutable 64-bit Paise Financial Ledger</strong>, <strong>Biometric/RFID IoT Turnstiles</strong>, and <strong>Automated NBA/NAAC Accreditation</strong> into one institutional platform.
          </p>

          <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <a
              href="#demo-request"
              className="btn btn-primary"
              style={{
                padding: '0.9rem 1.85rem',
                fontSize: '0.96rem',
                fontWeight: 700,
                borderRadius: '10px',
                boxShadow: '0 8px 24px rgba(29, 78, 216, 0.28)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Book Live College ERP Demo <ArrowRight size={17} />
            </a>

            <a
              href="tel:+919209282289"
              className="btn btn-secondary"
              style={{
                padding: '0.9rem 1.5rem',
                fontSize: '0.96rem',
                fontWeight: 700,
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: '#071A3A',
                borderColor: '#CBD5E1'
              }}
            >
              <PhoneCall size={17} color="#1D4ED8" /> Call Demo Desk: +91 9209282289
            </a>

            <a
              href="https://wa.me/919209282289?text=Hello%20Ankit,%20I%20would%20like%20a%20live%20demo%20of%20CampusOne%20College%20ERP%20for%20our%20institution."
              target="_blank"
              rel="noreferrer"
              className="btn"
              style={{
                background: '#16A34A',
                color: '#fff',
                padding: '0.9rem 1.5rem',
                fontSize: '0.96rem',
                fontWeight: 700,
                borderRadius: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 18px rgba(22, 163, 74, 0.24)'
              }}
            >
              <MessageCircle size={17} /> WhatsApp Demo
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.8rem', color: '#64748B', fontWeight: 600, marginBottom: '2.75rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={14} color="#16A34A" /> On-Premise or Dedicated Cloud</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={14} color="#16A34A" /> DPDP Act 2023 Compliant</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={14} color="#16A34A" /> Zero-Downtime Migration from Legacy ERP</span>
          </div>

          {/* LIVE INTERACTIVE COLLEGE ERP CONSOLE PREVIEW */}
          <div
            id="erp-preview"
            style={{
              background: '#0B132B',
              borderRadius: '20px',
              border: '1px solid #1E293B',
              boxShadow: '0 28px 60px -15px rgba(7, 26, 58, 0.32)',
              overflow: 'hidden',
              marginBottom: '2.5rem',
              textAlign: 'left'
            }}
          >
            {/* Browser Top Chrome */}
            <div style={{ background: '#0F172A', padding: '0.75rem 1.15rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', padding: '0.25rem 0.7rem', fontSize: '0.74rem', color: '#CBD5E1', fontFamily: 'var(--font-mono)' }}>
                  <Lock size={11} color="#22C55E" /> erp.campusone.edu.in/console/{previewRole}
                </div>
              </div>

              {/* Interactive Role Switcher */}
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {[
                  { id: 'principal' as const, label: 'Principal / Dean' },
                  { id: 'accounts' as const, label: 'Accounts & Fee Ledger' },
                  { id: 'iqac' as const, label: 'NBA / NAAC IQAC' }
                ].map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setPreviewRole(role.id)}
                    style={{
                      padding: '0.3rem 0.7rem',
                      borderRadius: '6px',
                      border: previewRole === role.id ? '1px solid #38BDF8' : '1px solid rgba(255,255,255,0.12)',
                      background: previewRole === role.id ? 'rgba(56, 189, 248, 0.18)' : 'transparent',
                      color: previewRole === role.id ? '#FFFFFF' : '#94A3B8',
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dashboard Body */}
            <div style={{ padding: 'clamp(1rem, 2.5vw, 1.75rem)', color: '#F8FAFC' }}>
              {/* Top KPI Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: '0.9rem', marginBottom: '1.25rem' }}>
                {previewRole === 'principal' && (
                  <>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Active Students (AY 2026-27)</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#FFFFFF', margin: '0.2rem 0' }}>4,820</div>
                      <div style={{ fontSize: '0.73rem', color: '#4ADE80', fontWeight: 600 }}>● 93.4% Biometric Attendance Today</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Tuition Reconciled (Paise Ledger)</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#38BDF8', margin: '0.2rem 0' }}>₹14.62 Cr</div>
                      <div style={{ fontSize: '0.73rem', color: '#93C5FD', fontWeight: 600 }}>0.00 Paise Audit Variance</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>NBA CO-PO Attainment</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#C084FC', margin: '0.2rem 0' }}>84.6%</div>
                      <div style={{ fontSize: '0.73rem', color: '#D8B4FE', fontWeight: 600 }}>6 Accredited B.Tech Programs</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Campus IoT Turnstiles</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#4ADE80', margin: '0.2rem 0' }}>12 / 12</div>
                      <div style={{ fontSize: '0.73rem', color: '#94A3B8', fontWeight: 600 }}>Avg Gate Unlock: 158ms</div>
                    </div>
                  </>
                )}

                {previewRole === 'accounts' && (
                  <>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Today's Fee Receipts</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#4ADE80', margin: '0.2rem 0' }}>₹18,45,000</div>
                      <div style={{ fontSize: '0.73rem', color: '#86EFAC', fontWeight: 600 }}>UPI + NEFT Auto-Reconciled</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Govt Scholarship / TFW Queue</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#FBBF24', margin: '0.2rem 0' }}>612 Claims</div>
                      <div style={{ fontSize: '0.73rem', color: '#FDE68A', fontWeight: 600 }}>MahaDBT / NSP Mapped</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Hostel & Mess Rebates</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#38BDF8', margin: '0.2rem 0' }}>₹2,14,800</div>
                      <div style={{ fontSize: '0.73rem', color: '#93C5FD', fontWeight: 600 }}>Auto-credited on Leave Approval</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Double-Entry Integrity</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#4ADE80', margin: '0.2rem 0' }}>100% BALANCED</div>
                      <div style={{ fontSize: '0.73rem', color: '#94A3B8', fontWeight: 600 }}>64-bit BIGINT Paise Vouchers</div>
                    </div>
                  </>
                )}

                {previewRole === 'iqac' && (
                  <>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>NAAC SSR Readiness</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#4ADE80', margin: '0.2rem 0' }}>96.2%</div>
                      <div style={{ fontSize: '0.73rem', color: '#86EFAC', fontWeight: 600 }}>7 Criteria QnM Evidence Hashed</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>CO-PO Direct Attainment</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#38BDF8', margin: '0.2rem 0' }}>2.74 / 3.0</div>
                      <div style={{ fontSize: '0.73rem', color: '#93C5FD', fontWeight: 600 }}>Bloom's Taxonomy Auto-Tagged</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>NEP 2020 ABC Credits</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#C084FC', margin: '0.2rem 0' }}>4,791 Synced</div>
                      <div style={{ fontSize: '0.73rem', color: '#D8B4FE', fontWeight: 600 }}>DigiLocker NAD Verified</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase' }}>Faculty PBAS / API Score</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#FBBF24', margin: '0.2rem 0' }}>218 Scopus</div>
                      <div style={{ fontSize: '0.73rem', color: '#FDE68A', fontWeight: 600 }}>Publications & Patents Indexed</div>
                    </div>
                  </>
                )}
              </div>

              {/* Lower Split: Live Telemetry & Schema Isolation Indicator */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '0.9rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Activity size={15} color="#38BDF8" /> Live Institutional Activity Stream
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', padding: '0.45rem 0.65rem', background: 'rgba(34,197,94,0.08)', borderRadius: '6px', borderLeft: '3px solid #22C55E', flexWrap: 'wrap' }}>
                      <span><strong>Exam Cell:</strong> Sem-VI Hall Tickets Generated (Fee-Cleared)</span>
                      <span style={{ color: '#4ADE80', fontWeight: 700 }}>1,140 QR Issued</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', padding: '0.45rem 0.65rem', background: 'rgba(56,189,248,0.08)', borderRadius: '6px', borderLeft: '3px solid #38BDF8', flexWrap: 'wrap' }}>
                      <span><strong>TPO Drive:</strong> TCS / Infosys Eligibility Filter Executed</span>
                      <span style={{ color: '#38BDF8', fontWeight: 700 }}>342 Shortlisted</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', padding: '0.45rem 0.65rem', background: 'rgba(250,204,21,0.08)', borderRadius: '6px', borderLeft: '3px solid #FACC15', flexWrap: 'wrap' }}>
                      <span><strong>Main Gate IoT:</strong> RFID Turnstile Batch Sync</span>
                      <span style={{ color: '#FDE047', fontWeight: 700 }}>154ms Avg</span>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#E2E8F0', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <BarChart3 size={15} color="#C084FC" /> Active Tenant Health & Compliance
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.76rem', color: '#CBD5E1' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Physical Tenant Schema</span>
                        <code style={{ color: '#4ADE80' }}>campusone_cug (Isolated)</code>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Outbox Notification Queue</span>
                        <span style={{ color: '#38BDF8', fontWeight: 700 }}>0 Pending • 99.98% SLA</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Statutory Audit Trail</span>
                        <span style={{ color: '#FDE047', fontWeight: 700 }}>SHA-256 Immutable</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '0.85rem', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.74rem', color: '#94A3B8' }}>Want to see this live with your college data?</span>
                    <a href="tel:+919209282289" style={{ fontSize: '0.76rem', fontWeight: 800, color: '#38BDF8', textDecoration: 'none' }}>
                      Call +91 9209282289 →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Architectural Metrics */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
              gap: '0.85rem',
              padding: 'clamp(0.85rem, 2.5vw, 1.5rem)',
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
              width: '100%',
              boxSizing: 'border-box'
            }}
          >
            <div style={{ textAlign: 'left', padding: '0.5rem 0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1D4ED8', fontWeight: 800, fontSize: '1.25rem' }}>
                <Database size={20} /> Dual-DB Multi-Tenant
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>
                Physical Control Plane vs CUG Tenant schema isolation
              </div>
            </div>

            <div style={{ textAlign: 'left', padding: '0.5rem 0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontWeight: 800, fontSize: '1.25rem' }}>
                <Calculator size={20} /> 64-bit Paise Precision
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>
                Zero-leakage double-entry financial ledger logic
              </div>
            </div>

            <div style={{ textAlign: 'left', padding: '0.5rem 0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#7C3AED', fontWeight: 800, fontSize: '1.25rem' }}>
                <Award size={20} /> NBA & NAAC Automation
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>
                Automated CO-PO-PSO direct/indirect attainment matrices
              </div>
            </div>

            <div style={{ textAlign: 'left', padding: '0.5rem 0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#D97706', fontWeight: 800, fontSize: '1.25rem' }}>
                <Cpu size={20} /> IoT Gate Telemetry
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.25rem' }}>
                Sub-200ms RFID smart cards & biometric turnstiles
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TABBED SPECIFICATION EXPLORER */}
      <section id="erp-specs" style={{ padding: '4.5rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
            <div style={{ color: '#1D4ED8', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              • ENTERPRISE SPECIFICATION MATRIX
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.6rem)', color: '#071A3A', fontWeight: 800 }}>
              Deep Institutional Engineering
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '0.4rem' }}>
              Inspect the architectural building blocks, 20+ production modules, zero-leakage financial ledger, and statutory accreditation frameworks.
            </p>
          </div>

          {/* Accessible Tabs Header with fade masks */}
          <div
            style={{
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
              borderBottom: '2px solid #E2E8F0',
              marginBottom: '2rem',
              scrollbarWidth: 'thin',
              WebkitOverflowScrolling: 'touch',
              width: '100%',
              maxWidth: '100%',
              boxSizing: 'border-box'
            }}
            role="tablist"
            aria-label="CampusOne System Capabilities"
          >
            {[
              { id: 'architecture' as const, label: '1. Architecture & Dual-DB', icon: Layers },
              { id: 'modules' as const, label: '2. 20+ Production Modules', icon: School },
              { id: 'ledger' as const, label: '3. Zero-Leakage Paise Ledger', icon: Calculator },
              { id: 'compliance' as const, label: '4. NBA, NAAC & AICTE', icon: Award },
              { id: 'srs' as const, label: '5. IEEE SRS Documentation', icon: FileText }
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    position: 'relative',
                    padding: '0.65rem 1rem',
                    background: isSelected ? '#EFF6FF' : 'transparent',
                    border: 'none',
                    borderRadius: '8px 8px 0 0',
                    color: isSelected ? '#1D4ED8' : '#64748B',
                    fontWeight: isSelected ? 800 : 600,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Icon size={16} color={isSelected ? '#1D4ED8' : '#94A3B8'} />
                  <span>{tab.label}</span>
                  {isSelected && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: '#1D4ED8',
                        borderRadius: '3px 3px 0 0'
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* TAB PANEL 1: ARCHITECTURE & DUAL-DB */}
          {activeTab === 'architecture' && (
            <div role="tabpanel" id="panel-architecture" aria-labelledby="tab-architecture">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: '#DBEAFE', color: '#1E40AF', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    DATA SOVEREIGNTY & ISOLATION
                  </div>
                  <h3 style={{ fontSize: '1.8rem', color: '#071A3A', fontWeight: 800, marginBottom: '1rem' }}>
                    Dual-Database Multi-Tenant Architecture
                  </h3>
                  <p style={{ color: '#475569', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                    CampusOne implements strict physical schema isolation to comply with the <strong>Digital Personal Data Protection (DPDP) Act 2023</strong> and educational privacy standards:
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.75rem' }}>
                    <div style={{ padding: '0.85rem 1rem', background: '#F8FAFC', borderRadius: '10px', borderLeft: '4px solid #1E40AF' }}>
                      <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                        1. Control Plane Database (`campusone`)
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.2rem' }}>
                        Manages tenant onboarding, subscription license keys, domain routing, unified master identities, and global platform health probes.
                      </div>
                    </div>

                    <div style={{ padding: '0.85rem 1rem', background: '#F8FAFC', borderRadius: '10px', borderLeft: '4px solid #059669' }}>
                      <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem' }}>
                        2. Dedicated Institutional Database (`campusone_cug`)
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.2rem' }}>
                        Physical schema housing student marks, biometric timestamps, double-entry financial ledgers, POS transactions, and faculty appraisals. Zero chance of cross-institution data bleed.
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['Node.js 24 LTS', 'Express 5', 'TypeScript 6', 'Kysely Query Builder', 'Angular 22', 'Tauri Desktop', 'React Native'].map((t, idx) => (
                      <span key={idx} style={{ padding: '0.3rem 0.75rem', background: '#F1F5F9', color: '#334155', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 700 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architecture Visual Card */}
                <div style={{ background: '#0B132B', borderRadius: '20px', padding: '2rem', border: '1px solid #1E293B', color: '#F8FAFC', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22C55E' }} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#38BDF8' }}>CampusOne System Topology</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>90+ Production Migrations</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#A5B4FC', marginBottom: '0.35rem' }}>
                        API Engine & Outbox Worker Pattern
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#94A3B8', lineHeight: 1.5 }}>
                        REST API with sub-100ms response targets. Asynchronous outbox worker queues dispatching transactional emails, SMS alerts, and turnstile gate commands without blocking the HTTP loop.
                      </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#6EE7B7', marginBottom: '0.35rem' }}>
                        Cross-Platform Client Fleet
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#94A3B8', lineHeight: 1.5 }}>
                        Angular 22 web admin portal with Tauri native desktop encapsulation for offline registrar operations + React Native mobile application with biometric gate unlock.
                      </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FDE047', marginBottom: '0.35rem' }}>
                        IoT Edge Gateway Hub
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#94A3B8', lineHeight: 1.5 }}>
                        Hardware listeners for RFID cards, biometric fingerprint readers, and turnstiles with local buffer sync during campus internet blackouts.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB PANEL 2: 20+ PRODUCTION MODULES */}
          {activeTab === 'modules' && (
            <div role="tabpanel" id="panel-modules" aria-labelledby="tab-modules">
              <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.75rem', color: '#071A3A', fontWeight: 800 }}>
                  20+ Production Institutional Modules
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.92rem' }}>
                  Engineered specifically to solve the operational intricacies of Indian engineering institutes, deemed universities, and polytechnics.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
                {[
                  {
                    title: 'Outcome-Based Education (OBE)',
                    desc: 'Automated CO-PO-PSO direct/indirect attainment matrices, course articulation mapping, and Bloom’s Taxonomy assessment tracking.',
                    tag: 'NBA Accreditation',
                    color: '#1D4ED8'
                  },
                  {
                    title: 'NAAC RAF & IQAC Engine',
                    desc: 'One-click automated compilation of Self Study Report (SSR) and Annual Quality Assurance Report (AQAR) with cryptographic evidence hashing.',
                    tag: 'NAAC Compliance',
                    color: '#059669'
                  },
                  {
                    title: 'Training & Placement Cell (TPO)',
                    desc: 'CTC analytics, automated eligibility filtering (backlog check, CGPA criteria), company drive scheduling, and offer letter vaults.',
                    tag: 'Career Services',
                    color: '#7C3AED'
                  },
                  {
                    title: 'Dynamic No-Code Approvals',
                    desc: 'Configurable approval DAGs (`Template` -> `StepTemplate` -> `Application` -> `ApprovalStep`) with SLA escalation rules.',
                    tag: 'Workflow Engine',
                    color: '#D97706'
                  },
                  {
                    title: 'Immutable 64-bit Paise Ledger',
                    desc: 'Zero-leakage double-entry accounting strictly in Paise. Manages tuition fees, fine receipts, concessions, and refunds with automated GST.',
                    tag: 'Finance & Accounts',
                    color: '#0284C7'
                  },
                  {
                    title: 'Digital Exam Cell & Hall Tickets',
                    desc: 'Fee-clearance and attendance-governed exam hall tickets with anti-tamper QR code verification and semester grade cards.',
                    tag: 'Examination',
                    color: '#E11D48'
                  },
                  {
                    title: 'Hostel & Dynamic Mess Rebate',
                    desc: 'Room allocation matrix, daily mess check-in tracking, and automated rebate billing calculation on sanctioned student leave.',
                    tag: 'Hostel Administration',
                    color: '#4F46E5'
                  },
                  {
                    title: 'Research & Innovation Vault',
                    desc: 'Scopus and Web of Science publication repository, patent filing milestones, consultancy projects, and seed money utilization.',
                    tag: 'R&D Cell',
                    color: '#0D9488'
                  },
                  {
                    title: 'Anti-Ragging & POSH Redressal',
                    desc: 'Statutory compliance portals for UGC Anti-Ragging affidavits and POSH Internal Complaints Committee (ICC) grievance escalation.',
                    tag: 'Statutory Mandate',
                    color: '#DC2626'
                  },
                  {
                    title: 'IoT Turnstiles & Bus GPS',
                    desc: 'Sub-200ms biometric & RFID flap barrier check-in, real-time campus student headcounts, and live transit fleet tracking.',
                    tag: 'Campus IoT',
                    color: '#9333EA'
                  },
                  {
                    title: 'NEP 2020 Multi-Entry & ABC',
                    desc: 'Academic Bank of Credits (ABC) ID integration, DigiLocker verified credential issuance, and multidisciplinary elective choice baskets.',
                    tag: 'NEP 2020',
                    color: '#EA580C'
                  },
                  {
                    title: 'Faculty Appraisal (PBAS / API)',
                    desc: 'Performance-Based Appraisal System tracking teaching hours, peer reviews, research scores, and automated promotion eligibility.',
                    tag: 'HR & Faculty',
                    color: '#2563EB'
                  }
                ].map((mod, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#FFFFFF',
                      padding: '1.4rem',
                      borderRadius: '14px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: mod.color,
                          background: `${mod.color}15`,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          marginBottom: '0.75rem',
                          textTransform: 'uppercase'
                        }}
                      >
                        {mod.tag}
                      </span>
                      <h4 style={{ fontSize: '1.05rem', color: '#0F172A', fontWeight: 800, marginBottom: '0.45rem' }}>
                        {mod.title}
                      </h4>
                      <p style={{ fontSize: '0.84rem', color: '#64748B', lineHeight: 1.55 }}>
                        {mod.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB PANEL 3: ZERO-LEAKAGE FInANCIAL LEDGER SIMULATOR */}
          {activeTab === 'ledger' && (
            <div role="tabpanel" id="panel-ledger" aria-labelledby="tab-ledger">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: '#DCFCE7', color: '#166534', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    FINANCIAL INTEGRITY & ZERO LEAKAGE
                  </div>
                  <h3 style={{ fontSize: '1.8rem', color: '#071A3A', fontWeight: 800, marginBottom: '1rem' }}>
                    Double-Entry Ledger Strictly in 64-bit Paise
                  </h3>
                  <p style={{ color: '#475569', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                    Traditional college ERPs store money as floating point numbers (`FLOAT`/`DOUBLE`), introducing micro-rounding discrepancies that cause audits to fail. CampusOne calculates all financial balances strictly in <strong>64-bit unsigned integer Paise</strong> (`BIGINT UNSIGNED`), eliminating rounding errors completely.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', background: '#F8FAFC', padding: '1.5rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        <span>Student Enrollment Strength</span>
                        <strong style={{ color: '#1D4ED8' }}>{studentStrength} Students</strong>
                      </div>
                      <input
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
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        <span>Average Annual Tuition Fee (INR)</span>
                        <strong style={{ color: '#059669' }}>₹{tuitionFeeRupees.toLocaleString('en-IN')}</strong>
                      </div>
                      <input
                        type="range"
                        min="50000"
                        max="350000"
                        step="5000"
                        value={tuitionFeeRupees}
                        onChange={(e) => setTuitionFeeRupees(Number(e.target.value))}
                        style={{ width: '100%', accentColor: '#059669' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                        <span>Government Scholarship / Fee Waiver (TFW)</span>
                        <strong style={{ color: '#D97706' }}>{scholarshipPercent}%</strong>
                      </div>
                      <input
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

                {/* Live Simulation Output Card */}
                <div style={{ background: '#0F172A', borderRadius: '20px', padding: '2rem', color: '#F8FAFC', border: '1px solid #1E293B', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.85rem', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#38BDF8' }}>
                      AUDIT-GRADE LEDGER BALANCING
                    </div>
                    <span style={{ fontSize: '0.72rem', color: '#22C55E', background: 'rgba(34,197,94,0.15)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      Zero Leakage
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Gross Projected Tuition (Paise)</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                        {formatPaiseToINR(totalTuitionPaise)}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748B', fontFamily: 'monospace' }}>
                        Exact: {totalTuitionPaise.toString()} Paise
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Disbursed Concessions & Scholarships</div>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F87171' }}>
                        - {formatPaiseToINR(scholarshipDiscountPaise)}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748B', fontFamily: 'monospace' }}>
                        Exact: {scholarshipDiscountPaise.toString()} Paise
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                      <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Net Institutional Reconciliation</div>
                      <div style={{ fontSize: '1.9rem', fontWeight: 900, color: '#4ADE80' }}>
                        {formatPaiseToINR(netFeeCollectionPaise)}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#38BDF8', marginTop: '0.35rem' }}>
                        ✓ Automated Double-Entry debit/credit vouchers generated with zero rounding loss
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB PANEL 4: STATUTORY COMPLIANCE & ACCREDITATIONS */}
          {activeTab === 'compliance' && (
            <div role="tabpanel" id="panel-compliance" aria-labelledby="tab-compliance">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
                <div style={{ background: '#F8FAFC', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#DBEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: '#1E40AF' }}>
                    <Award size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: '#071A3A', fontWeight: 800, marginBottom: '0.5rem' }}>
                    NBA Tier-I & Tier-II (Washington Accord)
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Automates Course Outcomes (CO) to Program Outcomes (PO) and Program Specific Outcomes (PSO) mapping. Calculates both direct (internal exams, semester tests) and indirect (exit surveys) attainment levels.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: '#334155' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Bloom's Taxonomy Question Paper Tagging
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Automated Articulation Matrices
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Continuous Quality Improvement (CQI) Reports
                    </li>
                  </ul>
                </div>

                <div style={{ background: '#F8FAFC', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: '#166534' }}>
                    <Shield size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: '#071A3A', fontWeight: 800, marginBottom: '0.5rem' }}>
                    NAAC Revised Assessment (RAF) & IQAC
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Centralizes institutional data across 7 criteria for NAAC accreditation. The Internal Quality Assurance Cell (IQAC) compiles Annual Quality Assurance Reports (AQAR) with live evidence tracking.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: '#334155' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> One-Click SSR (Self Study Report) Generation
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Quantitative Metrics (QnM) Auto-Verification
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Data Validation & Verification (DVV) Audit Trail
                    </li>
                  </ul>
                </div>

                <div style={{ background: '#F8FAFC', padding: '1.75rem', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: '#B45309' }}>
                    <Building2 size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: '#071A3A', fontWeight: 800, marginBottom: '0.5rem' }}>
                    AICTE, UGC, NEP 2020 & DPDP Act
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: '#64748B', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Mandatory regulatory compliance pipelines: UGC anti-ragging affidavit tracking, POSH Internal Complaints Committee (ICC), NEP 2020 Academic Bank of Credits (ABC), and DPDP 2023 data sovereignty.
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: '#334155' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> Confidential POSH Grievance Vault
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> DigiLocker & ABC ID Synchronization
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle2 size={15} color="#16A34A" /> AICTE Approval Process Handbook (APH) Format
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB PANEL 5: IEEE SRS SPECIFICATION DOCUMENTATION */}
          {activeTab === 'srs' && (
            <div role="tabpanel" id="panel-srs" aria-labelledby="tab-srs">
              <div style={{ background: '#F8FAFC', borderRadius: '16px', padding: '2rem', border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.3rem', color: '#071A3A', fontWeight: 800 }}>
                      IEEE Std 830-1998 & ISO/IEC/IEEE 29148:2018 Standards Compliance
                    </h4>
                    <div style={{ fontSize: '0.82rem', color: '#64748B', marginTop: '0.2rem' }}>
                      Full Software Requirements Specification (SRS) Document Version 4.0.0
                    </div>
                  </div>
                  <span style={{ fontSize: '0.78rem', padding: '0.3rem 0.8rem', background: '#DBEAFE', color: '#1D4ED8', borderRadius: '999px', fontWeight: 700 }}>
                    Official Engineering Spec
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem', marginBottom: '0.35rem' }}>
                      Dual-Database Multi-Tenant Model
                    </div>
                    <p style={{ fontSize: '0.84rem', color: '#64748B', lineHeight: 1.5 }}>
                      Strict separation between master control plane and tenant CUG schemas. Automated migration rollback guards and schema version tracking across 90+ DDL scripts.
                    </p>
                  </div>

                  <div>
                    <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem', marginBottom: '0.35rem' }}>
                      Process Model & Schedulers
                    </div>
                    <p style={{ fontSize: '0.84rem', color: '#64748B', lineHeight: 1.5 }}>
                      Independent Node.js API servers paired with dedicated transactional outbox processors and distributed cron worker tasks for report batch generation.
                    </p>
                  </div>

                  <div>
                    <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.92rem', marginBottom: '0.35rem' }}>
                      Zero-Trust Role-Based Access (RBAC)
                    </div>
                    <p style={{ fontSize: '0.84rem', color: '#64748B', lineHeight: 1.5 }}>
                      Scoped tokens for Registrar, Deans, HODs, Faculty, Parents, and Students with granular row-level tenancy enforcement in every SQL execution.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', background: '#FFFFFF', padding: '1rem 1.25rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#071A3A' }}>
                    Need the complete 1,750+ line technical SRS or College Presentation Deck?
                  </div>
                  <a
                    href="#demo-request"
                    className="btn btn-primary"
                    style={{ padding: '0.45rem 1rem', fontSize: '0.82rem', borderRadius: '6px' }}
                  >
                    Request SRS Copy
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. INSTITUTIONAL ONBOARDING & DEMO REQUEST */}
      <section id="demo-request" style={{ padding: 'clamp(3.5rem, 6vw, 5.5rem) 0', background: '#F8FAFC' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ color: '#1D4ED8', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              • INSTITUTIONAL PARTNERSHIP & LIVE DEMO
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)', color: '#071A3A', fontWeight: 900 }}>
              Deploy CampusOne College ERP at Your Institution
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '0.5rem', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto' }}>
              Schedule a 45-minute executive demo with our Lead Systems Architect. Tailored for Deans, Principals, Registrars, Trustees, and IT Directors.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: '1.75rem', alignItems: 'stretch' }}>
            {/* Left Column: Direct Demo Hotline Card */}
            <div
              style={{
                background: 'linear-gradient(160deg, #071A3A 0%, #0F295C 100%)',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 20px 45px rgba(7, 26, 58, 0.18)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.3rem 0.75rem', borderRadius: '999px', background: 'rgba(56, 189, 248, 0.16)', color: '#38BDF8', fontSize: '0.74rem', fontWeight: 800, marginBottom: '1rem' }}>
                  <Clock size={13} /> DIRECT DEMO HOTLINE • FAST RESPONSE
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.6rem', lineHeight: 1.25 }}>
                  Speak Directly with the Architect Desk
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Skip generic sales calls. Call or WhatsApp directly to schedule an on-campus or online walkthrough of CampusOne College ERP.
                </p>

                {/* Direct Contact Number Box */}
                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '14px', padding: '1.1rem', marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                    Direct Call & WhatsApp (Demo Booking)
                  </div>
                  <a
                    href="tel:+919209282289"
                    style={{ fontSize: 'clamp(1.35rem, 3vw, 1.65rem)', fontWeight: 900, color: '#FFFFFF', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '0.01em' }}
                  >
                    <PhoneCall size={22} color="#38BDF8" /> +91 9209282289
                  </a>
                  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.9rem' }}>
                    <a
                      href="tel:+919209282289"
                      className="btn"
                      style={{ background: '#1D4ED8', color: '#FFFFFF', padding: '0.55rem 1rem', fontSize: '0.82rem', borderRadius: '8px', flex: 1, minWidth: '120px' }}
                    >
                      <PhoneCall size={15} /> Call Now
                    </a>
                    <a
                      href="https://wa.me/919209282289?text=Hello%20Ankit,%20please%20schedule%20a%20CampusOne%20College%20ERP%20Demo%20for%20our%20college."
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                      style={{ background: '#25D366', color: '#FFFFFF', padding: '0.55rem 1rem', fontSize: '0.82rem', borderRadius: '8px', flex: 1, minWidth: '120px' }}
                    >
                      <MessageCircle size={15} /> WhatsApp
                    </a>
                  </div>
                </div>

                {/* What's covered */}
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#93C5FD', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.65rem' }}>
                  Included in Your 45-Min Live Demo:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.84rem', color: '#E2E8F0' }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="#4ADE80" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Complete College ERP flow (Admissions, Attendance, Exam Cell & Hall Tickets)</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="#4ADE80" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>64-bit Paise Fee Ledger, Scholarship & Hostel Mess Rebate audit demo</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="#4ADE80" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>One-click NBA CO-PO Matrices & NAAC SSR / AQAR report compilation</span>
                  </li>
                </ul>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#94A3B8' }}>
                <Mail size={15} color="#38BDF8" />
                <span>nexcoregen@ankitpatil1999.online</span>
              </div>
            </div>

            {/* Right Column: Institutional Form */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                border: '1px solid #E2E8F0',
                boxShadow: '0 12px 36px rgba(0,0,0,0.06)'
              }}
            >
            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#DCFCE7', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.6rem)', color: '#071A3A', fontWeight: 800, marginBottom: '0.5rem' }}>
                  Institutional Demo Request Received!
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.92rem', maxWidth: '520px', margin: '0 auto 1.5rem auto', lineHeight: 1.6 }}>
                  Thank you <strong>{institutionForm.pocName || 'Sir/Madam'}</strong>. Your consultation request for <strong>{institutionForm.instituteName}</strong> has been logged and dispatched to our engineering desk.
                </p>

                {/* Instant WhatsApp Priority Button */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '440px', margin: '0 auto 1.5rem auto' }}>
                  <a
                    href={`https://wa.me/919209282289?text=${encodeURIComponent(
                      `*CampusOne Institutional Demo Confirmation*\n\n🏛️ Institute: ${institutionForm.instituteName}\n👤 Contact: ${institutionForm.pocName}\n📱 Phone: ${institutionForm.phone}\n✉️ Email: ${institutionForm.email}\n🏷️ Category: ${institutionForm.category}\n👥 Students: ${institutionForm.studentCount}\n\nPlease confirm our demo schedule.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    style={{
                      background: '#25D366',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      fontWeight: 700,
                      padding: '0.85rem 1.25rem',
                      borderRadius: '10px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(37, 211, 102, 0.35)',
                      fontSize: '0.95rem'
                    }}
                  >
                    <MessageCircle size={20} /> Connect with Ankit on WhatsApp (+91 9209282289)
                  </a>
                  <div style={{ fontSize: '0.76rem', color: '#64748B' }}>
                    ⚡ Tap to send pre-filled details directly on WhatsApp for 1-hour priority confirmation.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setInstitutionForm({
                      instituteName: '',
                      pocName: '',
                      email: '',
                      phone: '',
                      category: 'Autonomous Engineering College',
                      studentCount: '2500 - 5000'
                    });
                  }}
                  className="btn btn-secondary"
                  style={{ borderRadius: '8px', padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Institution / University Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Government Engineering College / MIT Pune"
                      value={institutionForm.instituteName}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, instituteName: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Your Name & Designation *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Rajesh Sharma (Dean Academics)"
                      value={institutionForm.pocName}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, pocName: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Official Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. registrar@institute.edu.in"
                      value={institutionForm.email}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, email: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Phone / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={institutionForm.phone}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, phone: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Institution Type
                    </label>
                    <select
                      value={institutionForm.category}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, category: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem', background: '#FFFFFF' }}
                    >
                      <option value="Autonomous Engineering College">Autonomous Engineering College</option>
                      <option value="Private / Deemed University">Private / Deemed University</option>
                      <option value="State Technical University Affiliated">State Technical University Affiliated</option>
                      <option value="Polytechnic / Diploma Institute">Polytechnic / Diploma Institute</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                      Estimated Student Strength
                    </label>
                    <select
                      value={institutionForm.studentCount}
                      onChange={(e) => setInstitutionForm({ ...institutionForm, studentCount: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.9rem', background: '#FFFFFF' }}
                    >
                      <option value="Under 1,500">Under 1,500 Students</option>
                      <option value="1,500 - 3,500">1,500 - 3,500 Students</option>
                      <option value="3,500 - 7,500">3,500 - 7,500 Students</option>
                      <option value="7,500 - 20,000+">7,500 - 20,000+ Students</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{
                    padding: '0.95rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 700,
                    borderRadius: '10px',
                    marginTop: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    opacity: isSubmitting ? 0.8 : 1
                  }}
                >
                  {isSubmitting ? (
                    <span>Submitting Request to Systems Architect...</span>
                  ) : (
                    <>Confirm & Schedule Institutional Presentation <ArrowRight size={18} /></>
                  )}
                </button>
              </form>
            )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer style={{ background: '#071A3A', color: '#94A3B8', padding: '3.5rem 0 2rem 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <Logo variant="dark" size="sm" />
              <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '1rem' }}>CampusOne College ERP</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#CBD5E1', marginBottom: '0.35rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="tel:+919209282289" style={{ color: '#38BDF8', textDecoration: 'none', fontWeight: 700 }}>
                📞 Demo Desk: +91 9209282289
              </a>
              <a href="https://wa.me/919209282289" target="_blank" rel="noreferrer" style={{ color: '#4ADE80', textDecoration: 'none', fontWeight: 700 }}>
                💬 WhatsApp Support
              </a>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
              Corporate Technology Provider: NexCoreGen Technology Pvt Ltd. All Rights Reserved © 2026.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="tel:+919209282289"
              className="btn btn-primary"
              style={{ fontSize: '0.82rem', padding: '0.45rem 0.95rem', borderRadius: '6px' }}
            >
              <PhoneCall size={14} /> Call +91 9209282289
            </a>
            <button
              type="button"
              onClick={onBackToHome}
              className="btn btn-secondary"
              style={{ fontSize: '0.82rem', padding: '0.45rem 0.95rem', borderRadius: '6px' }}
            >
              Return to NexCoreGen Home
            </button>
          </div>
        </div>
      </footer>

      {/* Responsive helper for CampusOne */}
      <style>{`
        @media (max-width: 640px) {
          .co-hide-mobile { display: none !important; }
        }
        @media (max-width: 440px) {
          .co-hide-xs { display: none !important; }
        }
      `}</style>
    </div>
  );
};
