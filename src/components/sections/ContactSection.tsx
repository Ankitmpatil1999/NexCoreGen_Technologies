import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone, MapPin, Send, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../../config/site';
import { SERVICES_DATA } from '../../data/services';
import {
  BUDGET_OPTIONS,
  validateContactPayload,
  type InquiryType,
} from '../../lib/contactValidation';
import { submitContactInquiry } from '../../lib/contactApi';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface ContactSectionProps {
  onOpenEmailModal: () => void;
  preselectedService?: string;
}

const formLabel: React.CSSProperties = {
  display: 'block',
  fontSize: '0.76rem',
  fontWeight: 700,
  color: '#334155',
  marginBottom: '0.35rem',
  letterSpacing: '0.02em',
};

const formInput: React.CSSProperties = {
  width: '100%',
  padding: '0.72rem 0.95rem',
  background: '#FFFFFF',
  border: '1px solid var(--border-strong)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text-dark)',
  fontSize: '0.9rem',
  outline: 'none',
  fontFamily: 'inherit',
};

const fieldErrorStyle: React.CSSProperties = {
  color: '#DC2626',
  fontSize: '0.74rem',
  marginTop: '0.28rem',
  fontWeight: 600,
};

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.title),
  'CampusOne College ERP',
  'FitCore OS (Gym & IoT)',
  'AdmissionZen (Admission CRM)',
  'General Business Inquiry',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenEmailModal,
  preselectedService,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string | undefined>(undefined);
  const [formIsSubmitting, setFormIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    phone: '',
    email: '',
    service: '',
    budget: '',
    description: '',
    privacyConsent: false,
    website: '', // honeypot
  });

  const [lastPreselected, setLastPreselected] = useState<string | undefined>(preselectedService);
  if (preselectedService && preselectedService !== lastPreselected) {
    setLastPreselected(preselectedService);
    setFormData((prev) => ({ ...prev, service: preselectedService }));
    if (fieldErrors.service) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formIsSubmitting) return;

    setSubmitError(null);

    const inquiryType: InquiryType =
      formData.service === 'General Business Inquiry'
        ? 'General Business Inquiry'
        : 'Software Development Inquiry';

    const payload = {
      inquiryType,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      organization: formData.organization,
      service: formData.service,
      budget: formData.budget,
      description: formData.description,
      privacyConsent: formData.privacyConsent,
      website: formData.website,
    };

    const validation = validateContactPayload(payload, {
      requireServiceAndBudget: true,
      requireDescription: true,
    });

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitError('Please review the highlighted fields and correct any errors.');
      return;
    }

    setFieldErrors({});
    setFormIsSubmitting(true);

    const result = await submitContactInquiry(payload);
    setFormIsSubmitting(false);

    if (result.ok) {
      setReferenceId(result.referenceId);
      setFormSubmitted(true);
    } else {
      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }
      setSubmitError(
        result.error ||
          'We could not submit your inquiry right now. Your details are preserved — please try again or use WhatsApp/phone.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="section-dark-elevated ncg-pad-y"
      style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.14)' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(1.75rem, 4vw, 2.75rem)',
            alignItems: 'stretch',
          }}
        >
          {/* Left Column: Deep Navy Executive Contact Panel */}
          <div
            className="cosmic-glass"
            style={{
              borderRadius: '24px',
              padding: 'clamp(1.75rem, 3.8vw, 2.5rem)',
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              background:
                'radial-gradient(ellipse 80% 60% at 95% 5%, rgba(34, 211, 238, 0.14) 0%, transparent 62%), linear-gradient(160deg, rgba(13, 25, 52, 0.85) 0%, rgba(6, 13, 30, 0.94) 100%)',
              borderColor: 'rgba(56, 189, 248, 0.24)',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="ncg-eyebrow-dark">
                <span className="ncg-eyebrow-dot" /> Business &amp; Technical Inquiries
              </div>

              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.45rem)',
                  color: '#FFFFFF',
                  marginBottom: '0.9rem',
                  lineHeight: 1.15,
                }}
              >
                Start a Conversation About Your{' '}
                <span className="ncg-gradient-text-dark">Next System</span>
              </h2>

              <p style={{ color: '#CBD5E1', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '2rem' }}>
                Share your product or custom engineering requirements. You will connect directly with our engineering
                team—whether for a custom software build, CampusOne ERP, FitCore OS, or AdmissionZen.
              </p>

              {/* Direct Contact Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                <a
                  href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.9rem',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(56, 189, 248, 0.16)',
                  }}
                >
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(34, 211, 238, 0.14)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Phone size={17} color="#22D3EE" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Phone</div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{SITE_CONFIG.contact.phoneDisplay}</div>
                  </div>
                </a>

                <button
                  id="quick-contact-email"
                  type="button"
                  onClick={onOpenEmailModal}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.9rem',
                    color: '#FFFFFF',
                    textAlign: 'left',
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(56, 189, 248, 0.16)',
                    cursor: 'pointer',
                    width: '100%',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(34, 211, 238, 0.14)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Mail size={17} color="#22D3EE" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Email</div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', wordBreak: 'break-all', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                      {SITE_CONFIG.contact.email}
                    </div>
                  </div>
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.9rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(56, 189, 248, 0.16)',
                  }}
                >
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(34, 211, 238, 0.14)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <MapPin size={17} color="#22D3EE" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Location</div>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{SITE_CONFIG.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Consultation & WhatsApp Actions */}
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={SITE_CONFIG.contact.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="ui-btn"
                style={{ background: '#059669', color: '#FFFFFF', flex: 1, minWidth: '150px', borderRadius: '12px' }}
              >
                <MessageCircle size={16} /> WhatsApp Direct
              </a>
              <button
                id="btn-send-email"
                type="button"
                onClick={onOpenEmailModal}
                className="ui-btn btn-ghost-light"
                style={{ flex: 1, minWidth: '150px', borderRadius: '12px' }}
              >
                Schedule Consultation <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Right Column: High-Contrast Crisp White Corporate Inquiry Form */}
          <div id="contact-form" className="ncg-light-form-card">
            {formSubmitted ? (
              <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '2rem 0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.85rem' }}>
                  <CheckCircle2 size={44} color="#16A34A" />
                </div>
                <h3 style={{ fontSize: '1.45rem', color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                  Thank You, {formData.fullName}!
                </h3>
                {referenceId && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '0.75rem' }}>
                    Reference ID: {referenceId}
                  </div>
                )}
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Your project inquiry has been confirmed and received by our engineering team. If you prefer an
                  optional quick chat, you can also reach us on WhatsApp below.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '360px', margin: '0 auto 1.25rem auto' }}>
                  <a
                    href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(
                      `Project Inquiry (${referenceId || 'Website'})\nName: ${formData.fullName}\nService: ${formData.service}\nBudget: ${formData.budget}\nPhone: ${formData.phone}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ui-btn"
                    style={{ background: '#16A34A', color: '#FFFFFF' }}
                  >
                    <MessageCircle size={17} /> Optional: Message on WhatsApp
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setReferenceId(undefined);
                    setFormData({
                      fullName: '',
                      organization: '',
                      phone: '',
                      email: '',
                      service: '',
                      budget: '',
                      description: '',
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
              <form onSubmit={handleFormSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--color-navy)', marginBottom: '0.25rem' }}>
                    Project &amp; Demo Inquiry Form
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                    Fill in your details below and we will respond promptly.
                  </p>
                </div>

                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />

                {submitError && (
                  <div
                    role="alert"
                    style={{
                      background: 'var(--color-danger-light)',
                      border: '1px solid #FECACA',
                      color: '#991B1B',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.8rem 1rem',
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      lineHeight: 1.5,
                    }}
                  >
                    <AlertCircle size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="contact-fullName" style={formLabel}>Full Name *</label>
                    <input
                      id="contact-fullName"
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      style={formInput}
                    />
                    {fieldErrors.fullName && <div style={fieldErrorStyle}>{fieldErrors.fullName}</div>}
                  </div>
                  <div>
                    <label htmlFor="contact-org" style={formLabel}>Company / Institution</label>
                    <input
                      id="contact-org"
                      type="text"
                      placeholder="Organization name"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      style={formInput}
                    />
                  </div>
                </div>

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="contact-phone" style={formLabel}>Phone Number *</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder={SITE_CONFIG.contact.phoneDisplay}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={formInput}
                    />
                    {fieldErrors.phone && <div style={fieldErrorStyle}>{fieldErrors.phone}</div>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" style={formLabel}>Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={formInput}
                    />
                    {fieldErrors.email && <div style={fieldErrorStyle}>{fieldErrors.email}</div>}
                  </div>
                </div>

                <div className="contact-form-grid">
                  <div>
                    <label htmlFor="contact-service" style={formLabel}>Required Service *</label>
                    <select
                      id="contact-service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      style={formInput}
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.service && <div style={fieldErrorStyle}>{fieldErrors.service}</div>}
                  </div>
                  <div>
                    <label htmlFor="contact-budget" style={formLabel}>Estimated Budget *</label>
                    <select
                      id="contact-budget"
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      style={formInput}
                    >
                      <option value="">Select estimated budget...</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.budget && <div style={fieldErrorStyle}>{fieldErrors.budget}</div>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-description" style={formLabel}>Project Description *</label>
                  <textarea
                    id="contact-description"
                    rows={3}
                    required
                    placeholder="Briefly describe your goals, timeline, or product demo requirements..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    style={{ ...formInput, resize: 'vertical' }}
                  />
                  {fieldErrors.description && <div style={fieldErrorStyle}>{fieldErrors.description}</div>}
                </div>

                <div>
                  <label
                    htmlFor="contact-consent"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      lineHeight: 1.45,
                    }}
                  >
                    <input
                      id="contact-consent"
                      type="checkbox"
                      checked={formData.privacyConsent}
                      onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                      style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
                    />
                    <span>
                      I agree to the{' '}
                      <Link to={ROUTES.PRIVACY} style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{' '}
                      and consent to {SITE_CONFIG.brandName} processing my inquiry details to respond to my request. *
                    </span>
                  </label>
                  {fieldErrors.privacyConsent && <div style={fieldErrorStyle}>{fieldErrors.privacyConsent}</div>}
                </div>

                <button
                  type="submit"
                  disabled={formIsSubmitting}
                  className="ui-btn ui-btn-primary"
                  style={{ width: '100%', padding: '0.92rem', fontSize: '0.95rem', borderRadius: '12px' }}
                >
                  {formIsSubmitting ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <Send size={15} /> Submit Project Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
