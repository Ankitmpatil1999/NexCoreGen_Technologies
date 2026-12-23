import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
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
    <section id="contact" className="cd-chapter cd-chap-contact">
      <div
        ref={ref}
        className={`cd-wrap cd-contact-split reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Left Column: Direct Engineering Contact */}
        <div>
          <h2 className="cd-h2">
            Let&apos;s build something <em>lasting.</em>
          </h2>
          <p className="cd-lead" style={{ marginBottom: '28px' }}>
            Connect directly with our engineering team for a product walkthrough or custom software
            scope.
          </p>

          <div className="cd-contact-direct">
            <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`} className="cd-c-item">
              <small>Phone</small>
              <strong>{SITE_CONFIG.contact.phoneDisplay}</strong>
            </a>

            <button
              id="quick-contact-email"
              type="button"
              className="cd-c-item"
              onClick={onOpenEmailModal}
            >
              <small>Email (Choose Mail App)</small>
              <strong>{SITE_CONFIG.contact.email}</strong>
            </button>

            <div className="cd-c-item" style={{ cursor: 'default' }}>
              <small>Location</small>
              <strong>{SITE_CONFIG.location}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href={SITE_CONFIG.contact.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="cd-btn-main cd-btn-emerald"
              style={{ padding: '11px 20px', fontSize: '0.86rem' }}
            >
              WhatsApp Direct
            </a>
            <button
              id="btn-send-email"
              type="button"
              onClick={onOpenEmailModal}
              className="cd-btn-subtle"
              style={{ padding: '11px 20px', fontSize: '0.86rem' }}
            >
              Email Options &rarr;
            </button>
          </div>
        </div>

        {/* Right Column: Concept D Dark Inquiry Form */}
        <div id="contact-form" className="cd-c-box">
          {formSubmitted ? (
            <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.85rem' }}>
                <CheckCircle2 size={44} color="#34D399" />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                Thank You, {formData.fullName}!
              </h3>
              {referenceId && (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--cyan)', marginBottom: '0.75rem' }}>
                  Reference ID: {referenceId}
                </div>
              )}
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Your project inquiry has been confirmed and received by our engineering team. You can
                also reach us on WhatsApp if you prefer a quick chat.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '340px', margin: '0 auto 1.25rem auto' }}>
                <a
                  href={`${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(
                    `Project Inquiry (${referenceId || 'Website'})\nName: ${formData.fullName}\nService: ${formData.service}\nBudget: ${formData.budget}\nPhone: ${formData.phone}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="cd-btn-main cd-btn-emerald"
                >
                  <MessageCircle size={16} /> Optional: Message on WhatsApp
                </a>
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
                  className="cd-btn-subtle"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} noValidate className="cd-c-fields">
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
                  className="full"
                  style={{
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(248, 113, 113, 0.35)',
                    color: '#FCA5A5',
                    borderRadius: '10px',
                    padding: '11px 14px',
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

              <div>
                <label htmlFor="contact-fullName" className="cd-f-label">Full Name *</label>
                <input
                  id="contact-fullName"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="cd-f-input"
                />
                {fieldErrors.fullName && <div className="cd-f-err">{fieldErrors.fullName}</div>}
              </div>

              <div>
                <label htmlFor="contact-org" className="cd-f-label">Company / Institution</label>
                <input
                  id="contact-org"
                  type="text"
                  placeholder="Organization name"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="cd-f-input"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="cd-f-label">Phone Number *</label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  placeholder={SITE_CONFIG.contact.phoneDisplay}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="cd-f-input"
                />
                {fieldErrors.phone && <div className="cd-f-err">{fieldErrors.phone}</div>}
              </div>

              <div>
                <label htmlFor="contact-email" className="cd-f-label">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="cd-f-input"
                />
                {fieldErrors.email && <div className="cd-f-err">{fieldErrors.email}</div>}
              </div>

              <div>
                <label htmlFor="contact-service" className="cd-f-label">Required Service *</label>
                <select
                  id="contact-service"
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="cd-f-input"
                >
                  <option value="">Select a service...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.service && <div className="cd-f-err">{fieldErrors.service}</div>}
              </div>

              <div>
                <label htmlFor="contact-budget" className="cd-f-label">Estimated Budget *</label>
                <select
                  id="contact-budget"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="cd-f-input"
                >
                  <option value="">Select estimated budget...</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                {fieldErrors.budget && <div className="cd-f-err">{fieldErrors.budget}</div>}
              </div>

              <div className="full">
                <label htmlFor="contact-description" className="cd-f-label">Project Description *</label>
                <textarea
                  id="contact-description"
                  rows={3}
                  required
                  placeholder="Briefly describe your goals, timeline, or product demo requirements..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="cd-f-input"
                  style={{ resize: 'vertical' }}
                />
                {fieldErrors.description && <div className="cd-f-err">{fieldErrors.description}</div>}
              </div>

              <div className="full">
                <label htmlFor="contact-consent" className="cd-consent-row">
                  <input
                    id="contact-consent"
                    type="checkbox"
                    checked={formData.privacyConsent}
                    onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                  />
                  <span>
                    I agree to the{' '}
                    <Link
                      to={ROUTES.PRIVACY}
                      style={{ color: 'var(--cyan)', textDecoration: 'underline', fontWeight: 600 }}
                    >
                      Privacy Policy
                    </Link>{' '}
                    and consent to {SITE_CONFIG.brandName} processing my inquiry details to respond
                    to my request. *
                  </span>
                </label>
                {fieldErrors.privacyConsent && (
                  <div className="cd-f-err">{fieldErrors.privacyConsent}</div>
                )}
              </div>

              <button
                type="submit"
                disabled={formIsSubmitting}
                className="cd-btn-main full"
              >
                {formIsSubmitting ? 'Submitting Inquiry...' : 'Submit Project Inquiry →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
