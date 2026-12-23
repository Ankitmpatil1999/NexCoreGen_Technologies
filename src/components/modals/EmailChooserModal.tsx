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
          maxWidth: '500px',
          width: '100%',
          background: '#0C1528',
          border: '1px solid var(--hair-strong)',
          borderRadius: '20px',
          padding: 'clamp(1.25rem, 3.5vw, 2rem)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
          color: '#E2E8F0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="email-modal-close"
          type="button"
          aria-label="Close email chooser modal"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--hair)',
            borderRadius: '9px',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#F8FAFC',
          }}
        >
          <X size={17} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '11px',
              background: 'rgba(37, 99, 235, 0.2)',
              border: '1px solid rgba(96, 165, 250, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#38BDF8',
              flexShrink: 0,
            }}
          >
            <Mail size={20} />
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#FFFFFF', margin: 0 }}>
              Send an Email
            </h3>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.82rem', margin: '0.15rem 0 0 0' }}>
              Choose your email client or copy the address below
            </p>
          </div>
        </div>

        {/* Email Copy Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.72rem 0.95rem',
            background: '#060B17',
            border: '1px solid var(--hair)',
            borderRadius: '11px',
            marginBottom: '1.15rem',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#FFFFFF',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            {email}
          </span>
          <button
            id="btn-copy-email"
            type="button"
            onClick={handleCopyEmail}
            style={{
              background: copiedEmail ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255, 255, 255, 0.06)',
              border: `1px solid ${copiedEmail ? 'rgba(52, 211, 153, 0.45)' : 'var(--hair-strong)'}`,
              color: copiedEmail ? '#6EE7B7' : '#FFFFFF',
              padding: '0.38rem 0.78rem',
              borderRadius: '7px',
              fontSize: '0.76rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              flexShrink: 0,
              fontFamily: 'inherit',
            }}
          >
            {copiedEmail ? (
              <>
                <Check size={13} /> Copied
              </>
            ) : (
              <>
                <Copy size={13} /> Copy
              </>
            )}
          </button>
        </div>

        {/* Mail Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.15rem' }}>
          <a
            id="link-open-gmail"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Project%20Enquiry%20%7C%20NexCoreGen`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              background: '#060B17',
              border: '1px solid rgba(56, 189, 248, 0.36)',
              borderRadius: '11px',
              textDecoration: 'none',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <Mail size={18} color="#38BDF8" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Google Gmail (Browser)</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Opens Gmail compose directly</div>
              </div>
            </div>
            <ArrowRight size={15} color="#38BDF8" />
          </a>

          <a
            id="link-open-outlook"
            href={`https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=Project%20Enquiry%20%7C%20NexCoreGen`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              background: '#060B17',
              border: '1px solid var(--hair)',
              borderRadius: '11px',
              textDecoration: 'none',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <Inbox size={18} color="#60A5FA" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Microsoft Outlook Web</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Opens Outlook webmail</div>
              </div>
            </div>
            <ExternalLink size={14} color="#64748B" />
          </a>

          <a
            id="link-open-mailto"
            href={`mailto:${email}?subject=Project%20Enquiry%20%7C%20NexCoreGen`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              background: '#060B17',
              border: '1px solid var(--hair)',
              borderRadius: '11px',
              textDecoration: 'none',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <Monitor size={18} color="#94A3B8" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>Default Mail App</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Uses your device&apos;s default email client</div>
              </div>
            </div>
            <ExternalLink size={14} color="#64748B" />
          </a>
        </div>

        <div style={{ borderTop: '1px solid var(--hair)', paddingTop: '0.85rem', textAlign: 'center' }}>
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
              color: 'var(--cyan)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Or complete the Project Inquiry form below &darr;
          </button>
        </div>
      </div>
    </div>
  );
};
