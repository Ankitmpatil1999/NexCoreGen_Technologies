import React, { useEffect, useState } from 'react';
import { X, ChevronDown, Loader2, AlertCircle, Inbox } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  maxWidth = '580px',
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div
        className="motion-modal-panel"
        style={{
          maxWidth,
          width: '100%',
          background: 'var(--bg-white)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-8)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label={`Close ${title}`}
          onClick={onClose}
          className="ui-btn ui-btn-icon"
          style={{ position: 'absolute', top: '1rem', right: '1rem', borderRadius: '50%' }}
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
};

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export const Accordion: React.FC<{ items: AccordionItem[]; tone?: 'dark' | 'light' }> = ({
  items,
  tone = 'dark',
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isLight = tone === 'light';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`ncg-acc-item ${isLight ? 'is-light' : 'is-dark'} ${isOpen ? 'is-open' : ''}`}
          >
            <h3 style={{ margin: 0, fontSize: 'inherit', fontWeight: 'inherit' }}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`acc-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: '1.1rem 1.3rem',
                  background: 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  fontWeight: 700,
                  fontSize: '0.96rem',
                  fontFamily: 'inherit',
                  color: isLight ? '#071A3A' : '#F8FAFC',
                  cursor: 'pointer',
                }}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={18}
                  color={isOpen ? (isLight ? '#2563EB' : '#22D3EE') : '#64748B'}
                  style={{
                    flexShrink: 0,
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>
            </h3>
            <div
              id={`acc-panel-${item.id}`}
              className="ncg-acc-body-wrap"
              aria-hidden={!isOpen}
            >
              <div className="ncg-acc-body-inner">
                <div
                  style={{
                    padding: '0 1.3rem 1.2rem 1.3rem',
                    color: isLight ? '#475569' : '#CBD5E1',
                    fontSize: '0.92rem',
                    lineHeight: 1.65,
                  }}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
  <div
    role="status"
    aria-live="polite"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.65rem',
      padding: '2rem',
      color: 'var(--text-secondary)',
      fontSize: '0.92rem',
      fontWeight: 600,
    }}
  >
    <Loader2 size={18} className="motion-spinner" color="var(--color-primary)" />
    <span>{label}</span>
  </div>
);

export const EmptyState: React.FC<{ title: string; description?: string }> = ({
  title,
  description,
}) => (
  <div
    style={{
      textAlign: 'center',
      padding: '2.5rem 1.5rem',
      background: 'var(--bg-white)',
      border: '1px dashed var(--border-strong)',
      borderRadius: 'var(--radius-lg)',
    }}
  >
    <Inbox size={28} color="var(--text-light)" style={{ margin: '0 auto 0.65rem auto' }} />
    <div style={{ fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.25rem' }}>{title}</div>
    {description && <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{description}</p>}
  </div>
);

export const ErrorState: React.FC<{ message: string; onRetry?: () => void }> = ({
  message,
  onRetry,
}) => (
  <div
    role="alert"
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: '0.75rem',
      flexWrap: 'wrap',
      padding: '1rem 1.25rem',
      background: 'var(--color-danger-light)',
      border: '1px solid #FECACA',
      borderRadius: 'var(--radius-md)',
      color: '#991B1B',
      fontSize: '0.88rem',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
      <span>{message}</span>
    </div>
    {onRetry && (
      <button type="button" onClick={onRetry} className="ui-btn ui-btn-secondary" style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem' }}>
        Retry
      </button>
    )}
  </div>
);
