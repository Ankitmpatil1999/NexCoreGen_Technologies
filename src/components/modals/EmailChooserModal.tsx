import React, { useState } from 'react';
import { X, Mail, Check, Copy, ArrowRight, ExternalLink, Inbox, Monitor } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface EmailChooserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollToForm: () => void;
}

export const EmailChooserModal: React.FC<EmailChooserModalProps> = ({
  isOpen,
  onClose,
  onScrollToForm,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const dialogRef = useDialogA11y<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  const email = SITE_CONFIG.contact.email;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 3000);
      }
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Choose an email client"
        tabIndex={-1}
        className="motion-modal-panel"
        style={{
          maxWidth: '520px',
          width: '100%',
          background: '#0D162B',
          border: '1px solid rgba(59, 130, 246, 0.28)',
          borderRadius: '24px',
          padding: 'clamp(1.25rem, 3.5vw, 2rem)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="email-modal-close"
          type="button"
          aria-label="Close email chooser modal"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F1F5F9',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} color="var(--color-navy)" />
        </button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #1769E0, #38BDF8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 4px 14px rgba(23, 105, 224, 0.3)',
            }}
          >
            <Mail size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-navy)', margin: 0 }}>
              Send an Email
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '0.15rem 0 0 0' }}>
              Choose your email client or copy the address below
            </p>
          </div>
        </div>

        {/* Email Address + Copy Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            background: '#F8FAFC',
            border: '1px solid #E2E8F0',
            borderRadius: '12px',
            marginBottom: '1.25rem',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
            <Mail size={15} color="var(--color-primary)" />
            <span
              style={{
                fontWeight: 700,
                fontSize: '0.88rem',
                color: 'var(--color-navy)',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              {email}
            </span>
          </div>
          <button
            id="btn-copy-email"
            type="button"
            onClick={handleCopyEmail}
            style={{
              background: copiedEmail ? '#DCFCE7' : '#FFFFFF',
              border: `1px solid ${copiedEmail ? '#86EFAC' : '#CBD5E1'}`,
              color: copiedEmail ? '#15803D' : 'var(--color-navy)',
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              flexShrink: 0,
            }}
          >
            {copiedEmail ? (
              <>
                <Check size={14} color="#15803D" /> Copied!
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Address
              </>
            )}
          </button>
        </div>

        {/* Options List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.25rem' }}>
          {/* Option 1: Gmail */}
          <a
            id="link-open-gmail"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Project%20Enquiry%20%7C%20Nexcoregen%20Technologies&body=Hello%20Ankit%20%26%20Nexcoregen%20Team,%0A%0AI%20would%20like%20to%20discuss%20a%20project.%0A%0AService%20Needed:%20%0ABudget:%20%0A%0AThanks!`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.9rem 1rem',
              background: '#FFFFFF',
              border: '2px solid #BFDBFE',
              borderRadius: '12px',
              textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(23, 105, 224, 0.08)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#1769E0';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#BFDBFE';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#EFF6FF', color: '#1769E0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={18} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--color-navy)' }}>
                    Google Gmail (Browser)
                  </span>
                  <span style={{ background: '#EFF6FF', color: 'var(--color-primary)', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '999px', border: '1px solid #BFDBFE' }}>
                    RECOMMENDED
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Opens Gmail compose directly in browser — 100% reliable
                </div>
              </div>
            </div>
            <ArrowRight size={16} color="var(--color-primary)" />
          </a>

          {/* Option 2: Outlook Web */}
          <a
            id="link-open-outlook"
            href={`https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=Project%20Enquiry%20%7C%20Nexcoregen%20Technologies`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.9rem 1rem',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#94A3B8';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E2E8F0';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#E0F2FE', color: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Inbox size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-navy)' }}>
                  Microsoft Outlook Web
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Opens Outlook.com webmail in a new tab
                </div>
              </div>
            </div>
            <ExternalLink size={15} color="var(--text-muted)" />
          </a>

          {/* Option 3: Default Desktop Mail App */}
          <a
            id="link-open-mailto"
            href={`mailto:${email}?subject=Project%20Enquiry%20%7C%20Nexcoregen%20Technologies`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.9rem 1rem',
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#94A3B8';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E2E8F0';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#F1F5F9', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Monitor size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--color-navy)' }}>
                  Default Desktop App (Mailto)
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Opens Windows Mail, Mac Mail or Outlook Desktop
                </div>
              </div>
            </div>
            <ExternalLink size={15} color="var(--text-muted)" />
          </a>
        </div>

        {/* Footer Form Shortcut */}
        <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '0.9rem', textAlign: 'center' }}>
          <button
            id="btn-scroll-to-form"
            type="button"
            onClick={() => {
              onClose();
              onScrollToForm();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            Or fill the Project Enquiry form below ↓
          </button>
        </div>
      </div>
    </div>
  );
};
