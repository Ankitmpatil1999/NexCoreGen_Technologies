import React, { useEffect } from 'react';
import { ArrowLeft, Shield, Lock, Eye, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../config/site';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
  onNavigateToTerms: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBackToHome, onNavigateToTerms }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { id: 'introduction', title: '1. Introduction & Overview' },
    { id: 'data-we-collect', title: '2. Information We Collect' },
    { id: 'how-we-use', title: '3. How We Use Your Information' },
    { id: 'iot-access', title: '4. FitCore IoT & Turnstile Data' },
    { id: 'data-sharing', title: '5. Sharing & Third-Party Processors' },
    { id: 'data-security', title: '6. Data Security & Encryption' },
    { id: 'user-rights', title: '7. Your Rights Under DPDPA' },
    { id: 'cookies', title: '8. Cookies & Telemetry' },
    { id: 'retention', title: '9. Data Retention & Deletion' },
    { id: 'contact', title: '10. Grievance Officer & Contacts' },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="legal-page-root" style={{ minHeight: '100vh', backgroundColor: 'transparent', color: '#E2E8F0' }}>
      {/* Top Navigation Bar */}
      <header className="legal-glass-header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={onBackToHome}
              className="ui-btn ui-btn-secondary"
              style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <ArrowLeft size={16} /> Back to Home
            </button>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                cursor: 'pointer',
              }}
              onClick={onBackToHome}
            >
              <Logo variant="dark" size="sm" showTagline={false} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onNavigateToTerms}
              style={{ background: 'none', border: 'none', color: '#22D3EE', fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer' }}
            >
              Terms &amp; Conditions →
            </button>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <div style={{ background: 'transparent', padding: '4rem 0 3rem 0', borderBottom: '1px solid rgba(56, 189, 248, 0.14)' }}>
        <div className="container">
          <div style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
            <div className="cosmic-eyebrow">
              <Shield size={14} /> LEGAL &amp; COMPLIANCE
            </div>
            <h1 style={{ fontSize: 'clamp(2.4rem, 4vw, 3.4rem)', color: '#FFFFFF', marginBottom: '1rem' }}>
              Privacy Policy
            </h1>
            <p style={{ color: '#CBD5E1', fontSize: '1.08rem', lineHeight: 1.6, maxWidth: '680px', margin: '0 auto 1.5rem auto' }}>
              How <strong style={{ color: '#FFFFFF' }}>{SITE_CONFIG.brandName}</strong> collects, protects, uses, and respects your personal and corporate information across our software, websites, and SaaS products.
            </p>
            <div className="cosmic-glass" style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.85rem', color: '#CBD5E1', padding: '0.55rem 1.35rem', borderRadius: '9999px' }}>
              <span>Effective Date: <strong style={{ color: '#FFFFFF' }}>September 19, 2026</strong></span>
              <span>•</span>
              <span>Compliance: <strong style={{ color: '#22D3EE' }}>DPDPA 2023 &amp; IT Act 2000</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="container" style={{ padding: 'clamp(2rem, 4vw, 4rem) clamp(1rem, 3vw, 1.5rem)' }}>
        <div className="legal-layout-grid">
          {/* Quick Table of Contents Sidebar */}
          <aside
            className="legal-toc-aside legal-glass-card"
            style={{
              padding: '1.5rem',
            }}
          >
            <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#22D3EE', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '1rem' }}>
              TABLE OF CONTENTS
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontSize: '0.85rem',
                    color: '#CBD5E1',
                    padding: '0.42rem 0.65rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    fontWeight: 500
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#22D3EE';
                    e.currentTarget.style.background = 'rgba(34, 211, 238, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#CBD5E1';
                    e.currentTarget.style.background = 'none';
                  }}
                >
                  {s.title}
                </button>
              ))}
            </nav>

            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(56, 189, 248, 0.16)' }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '0.75rem' }}>Need direct assistance?</div>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="ui-btn btn-cyan"
                style={{ width: '100%', fontSize: '0.82rem', padding: '0.65rem 0.85rem', borderRadius: '10px' }}
              >
                <Mail size={14} /> Contact Privacy Team
              </a>
            </div>
          </aside>

          {/* Legal Text Sections */}
          <main style={{ maxWidth: '820px' }}>
            {/* Section 1 */}
            <section id="introduction" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                1. Introduction & Overview
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                Welcome to <strong>{SITE_CONFIG.brandName}</strong>, operated by <strong>{SITE_CONFIG.legalEntityName}</strong> (&quot;NexCoreGen&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), based in {SITE_CONFIG.location}. We engineer custom web and mobile applications, backend systems, and SaaS platforms including <strong>CampusOne College ERP</strong>, <strong>FitCore OS</strong> (Gym Management &amp; Turnstile IoT), <strong>AdmissionZen</strong> (Student Admission CRM &amp; WhatsApp Outreach), and <strong>BhishiPe</strong>.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                This Privacy Policy explains how we collect, store, process, and safeguard information provided through our website contact and product demo forms, optional WhatsApp inquiries, third-party email delivery providers (such as Resend), and our software platforms. Our practices are designed to align with applicable Indian data protection laws, including the <strong>Digital Personal Data Protection Act, 2023 (DPDPA)</strong> and the <strong>Information Technology Act, 2000</strong>.
              </p>
            </section>

            {/* Section 2 */}
            <section id="data-we-collect" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                2. Information We Collect
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Depending on how you interact with our ecosystem, we may collect the following categories of information:
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div className="legal-glass-card" style={{ padding: '1.25rem' }}>
                  <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '0.4rem' }}>
                    A. Information You Voluntarily Provide
                  </strong>
                  <p style={{ color: '#CBD5E1', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    When you submit an enquiry form, schedule a consultation, or register for our products: your Full Name, Corporate Email Address (<code style={{ background: 'rgba(34, 211, 238, 0.12)', color: '#67E8F9', padding: '2px 6px', borderRadius: '4px' }}>name@company.com</code>), Phone / WhatsApp Number, Company / Organization Name, Project Specifications, and estimated budget.
                  </p>
                </div>

                <div className="legal-glass-card" style={{ padding: '1.25rem' }}>
                  <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '0.4rem' }}>
                    B. Subscription & Commercial Billing Data
                  </strong>
                  <p style={{ color: '#CBD5E1', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    For clients utilizing FitCore or our custom services: Billing contact details, GST numbers, and payment transaction metadata. Note: We never store complete credit card or debit card numbers on our servers; payments are processed securely via RBI-authorized payment aggregators (e.g. Razorpay, UPI).
                  </p>
                </div>

                <div className="legal-glass-card" style={{ padding: '1.25rem' }}>
                  <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '0.4rem' }}>
                    C. Technical & Diagnostic Logs
                  </strong>
                  <p style={{ color: '#CBD5E1', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    Browser type, operating system, IP address, referral URLs, access timestamps, and telemetry performance logs generated during platform interaction.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="how-we-use" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                3. How We Use Your Information
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                We use collected data solely for legitimate business and engineering purposes:
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  'To design, architect, develop, and maintain custom software applications contracted by you.',
                  'To authenticate members, process gym check-ins, and manage subscriptions via our FitCore OS platform.',
                  'To respond promptly to queries sent via WhatsApp, Email, or our online enquiry form.',
                  'To prevent fraudulent activity, safeguard turnstile hardware from unauthorized access, and ensure network integrity.',
                  'To dispatch critical service notifications, invoice receipts, and contract milestone updates.',
                  'To satisfy statutory accounting and tax compliance requirements under Indian law.'
                ].map((text, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    <CheckCircle2 size={18} color="var(--color-green)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <div style={{ background: 'rgba(34, 211, 238, 0.1)', padding: '1rem 1.25rem', borderRadius: '12px', borderLeft: '4px solid #22D3EE', fontSize: '0.92rem', color: '#E2E8F0' }}>
                <strong style={{ color: '#22D3EE' }}>Zero Data Selling:</strong> We do not sell, rent, monetize, or trade your personal or business data to data brokers or advertising networks under any circumstances.
              </div>
            </section>

            {/* Section 4 */}
            <section id="iot-access" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                4. FitCore IoT & Turnstile Access Data
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                Our flagship product, <strong>FitCore OS</strong>, connects gym owners' administrative dashboards with physical hardware (turnstiles, flap barriers, RFID/NFC readers, and QR scanners).
              </p>
              <div className="legal-glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <li style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    <strong>Gate Check-In Logs:</strong> When members scan their dynamic QR code or tap an NFC card at a FitCore turnstile, our IoT gateways log the timestamp, member ID, gate ID, and entry status (Granted/Denied). This information belongs strictly to the gym franchise licensee.
                  </li>
                  <li style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    <strong>Biometric Data Handling:</strong> If a gym integrates biometric fingerprint or facial readers with FitCore, biometric templates are encrypted at the edge device and are never transmitted in raw unhashed form.
                  </li>
                  <li style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    <strong>Multi-Branch Isolation:</strong> Data from one fitness center is strictly sandboxed using tenant isolation and cannot be accessed by any other gym client.
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section id="data-sharing" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                5. Sharing & Third-Party Processors
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                We only share data with verified technical service providers essential for software operations:
              </p>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><strong>Cloud Infrastructure Providers:</strong> AWS (Amazon Web Services), Vercel, and Cloudflare for secure hosting, database replication, and DDoS mitigation.</li>
                <li><strong>Payment Processors:</strong> Razorpay, Cashfree, or UPI aggregators for payment settlements and automated invoices.</li>
                <li><strong>Communication Gateways:</strong> WhatsApp Business API and transactional SMS gateways (e.g. Twilio) strictly for sending OTPs, attendance notifications, and payment receipts requested by the user.</li>
                <li><strong>Legal Authorities:</strong> If strictly required by applicable court order, law enforcement investigation, or statutory directive under Indian jurisdiction.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section id="data-security" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                6. Data Security & Encryption Architecture
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                We implement industry-grade technical and physical safeguards to prevent unauthorized access or data breaches:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div className="legal-glass-card" style={{ padding: '1.25rem' }}>
                  <Lock size={22} color="#22D3EE" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 700, color: '#FFFFFF', marginBottom: '0.25rem' }}>Encryption in Transit & Rest</div>
                  <div style={{ fontSize: '0.86rem', color: '#CBD5E1' }}>All network communications enforce TLS 1.3 encryption. Database storage enforces AES-256 encryption.</div>
                </div>

                <div className="legal-glass-card" style={{ padding: '1.25rem' }}>
                  <Eye size={22} color="#34D399" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 700, color: '#FFFFFF', marginBottom: '0.25rem' }}>Role-Based Access Control</div>
                  <div style={{ fontSize: '0.86rem', color: '#CBD5E1' }}>Only authenticated personnel with authorized roles can access client production logs or database instances.</div>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="user-rights" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                7. Your Rights Under DPDPA (India)
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                Under the Indian Digital Personal Data Protection Act (DPDPA 2023), you hold the following rights:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="legal-glass-card" style={{ padding: '0.85rem 1.1rem', borderRadius: '10px', fontSize: '0.92rem', color: '#CBD5E1' }}>
                  <strong style={{ color: '#FFFFFF' }}>Right to Access:</strong> You may request a summary of the personal data we hold about you.
                </div>
                <div className="legal-glass-card" style={{ padding: '0.85rem 1.1rem', borderRadius: '10px', fontSize: '0.92rem', color: '#CBD5E1' }}>
                  <strong style={{ color: '#FFFFFF' }}>Right to Correction & Erasure:</strong> You can ask us to update inaccurate data or erase your information when it is no longer required for legitimate business contracts.
                </div>
                <div className="legal-glass-card" style={{ padding: '0.85rem 1.1rem', borderRadius: '10px', fontSize: '0.92rem', color: '#CBD5E1' }}>
                  <strong style={{ color: '#FFFFFF' }}>Right of Grievance Redressal:</strong> You can contact our designated Grievance Officer regarding any privacy concern.
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section id="cookies" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                8. Cookies & Telemetry
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                Our website uses only essential session cookies and anonymous performance metrics to preserve user preferences (such as language or active tab state). We do not load intrusive third-party cross-site advertising trackers or behavioural profiling cookies. You can manage or disable cookies via your browser settings at any time.
              </p>
            </section>

            {/* Section 9 */}
            <section id="retention" style={{ marginBottom: '3.5rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                9. Data Retention & Deletion
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                We retain client project data and contract records for as long as your service engagement is active or as necessary to fulfill legal obligations. Upon termination of a SaaS subscription (e.g. FitCore), gym owners may export their complete member database in CSV/JSON format, after which production tenant databases are purged within 60 days.
              </p>
            </section>

            {/* Section 10 */}
            <section id="contact" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                10. Grievance Officer & Contacts
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                In accordance with the Information Technology Act 2000 and DPDPA Rules, if you have any questions, feedback, or grievance regarding our privacy practices, please contact our designated office:
              </p>

              <div style={{ background: 'var(--surface-solid)', border: '1px solid var(--hair-strong)', color: '#fff', borderRadius: '18px', padding: '2rem' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.25rem' }}>
                  {SITE_CONFIG.legalEntityName}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', color: '#38BDF8', fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                  ATTN: Data Protection &amp; Grievance Cell
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.92rem' }}>
                  {SITE_CONFIG.authorizedContactPerson && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Shield size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                      <span>Grievance Officer: {SITE_CONFIG.authorizedContactPerson}</span>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Mail size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                    <span>Email: <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: '#fff', textDecoration: 'underline' }}>{SITE_CONFIG.contact.email}</a></span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Phone size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                    <span>Phone: <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} style={{ color: '#fff' }}>{SITE_CONFIG.contact.phoneDisplay}</a></span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <MapPin size={18} color="#38BDF8" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>Location: {SITE_CONFIG.registeredAddress || SITE_CONFIG.location}</span>
                  </div>

                  {SITE_CONFIG.cin && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#CBD5E1' }}>
                      <Lock size={18} color="#38BDF8" style={{ flexShrink: 0 }} />
                      <span>CIN: {SITE_CONFIG.cin}</span>
                    </div>
                  )}
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--hair)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Response time: Usually within 24 to 48 business hours.</span>
                  <button onClick={onBackToHome} className="cd-btn-subtle" style={{ fontSize: '0.82rem', padding: '0.52rem 1.1rem' }}>
                    Return to Homepage
                  </button>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '2.5rem 0', background: 'rgba(4, 9, 23, 0.84)', backdropFilter: 'blur(14px)', borderTop: '1px solid rgba(56, 189, 248, 0.16)', fontSize: '0.85rem', color: '#94A3B8' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Privacy Policy</span>
            <button onClick={onNavigateToTerms} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>Terms & Conditions</button>
            <button onClick={onBackToHome} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>Home</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
