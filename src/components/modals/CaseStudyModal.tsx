import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { type CaseStudy } from '../../data/portfolio';
import { ROUTES } from '../../config/site';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onNavigateRoute: (route: string, hash?: string) => void;
  onScrollToContact: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  onNavigateRoute,
  onScrollToContact,
}) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(Boolean(caseStudy), onClose);

  if (!caseStudy) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-modal-title"
        tabIndex={-1}
        className="motion-modal-panel"
        style={{
          maxWidth: '660px',
          width: '100%',
          background: '#0C1528',
          border: '1px solid var(--hair-strong)',
          borderRadius: '20px',
          padding: 'clamp(1.35rem, 3.5vw, 2.25rem)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
          color: '#E2E8F0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close case study modal"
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

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--cyan)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '0.4rem',
          }}
        >
          {caseStudy.category}
        </div>
        <h3
          id="case-study-modal-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            color: '#FFFFFF',
            marginBottom: '0.45rem',
          }}
        >
          {caseStudy.name}
        </h3>
        <div style={{ color: 'var(--ink-muted)', fontSize: '0.96rem', marginBottom: '1.4rem' }}>
          {caseStudy.tagline}
        </div>

        <div style={{ marginBottom: '1.2rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: '#FCA5A5', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            The Problem
          </div>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.91rem', lineHeight: 1.62 }}>
            {caseStudy.problem}
          </p>
        </div>

        <div style={{ marginBottom: '1.4rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: '#34D399', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            The NexCoreGen Solution
          </div>
          <p style={{ color: 'var(--ink-soft)', fontSize: '0.91rem', lineHeight: 1.62 }}>
            {caseStudy.solution}
          </p>
        </div>

        <div style={{ marginBottom: '1.4rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', marginBottom: '0.55rem' }}>
            Key Implemented Capabilities
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {caseStudy.features.map((feat, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.87rem', color: '#CBD5E1' }}>
                <Check size={15} color="#34D399" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: '#FFFFFF', textTransform: 'uppercase', marginBottom: '0.55rem' }}>
            Technology Stack
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {caseStudy.techStack.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  padding: '0.32rem 0.72rem',
                  background: '#060B17',
                  border: '1px solid var(--hair)',
                  color: '#CBD5E1',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {caseStudy.id === 'campusone' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.CAMPUSONE);
              }}
              className="cd-btn-main"
              style={{ width: '100%' }}
            >
              Open CampusOne Enterprise Page &rarr;
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.CAMPUSONE, '#demo-request');
              }}
              className="cd-btn-subtle"
              style={{ width: '100%' }}
            >
              Schedule Institutional Presentation
            </button>
          </div>
        ) : caseStudy.id === 'fitcore' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.FITCORE);
              }}
              className="cd-btn-main cd-btn-emerald"
              style={{ width: '100%' }}
            >
              Open FitCore Product Page &rarr;
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onScrollToContact();
              }}
              className="cd-btn-subtle"
              style={{ width: '100%' }}
            >
              Discuss Custom Fitness Hardware
            </button>
          </div>
        ) : caseStudy.id === 'admissionzen' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.ADMISSIONZEN);
              }}
              className="cd-btn-main"
              style={{ width: '100%', background: '#D97706', borderColor: 'transparent', boxShadow: 'none' }}
            >
              Open AdmissionZen Project Page &amp; Simulator &rarr;
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onScrollToContact();
              }}
              className="cd-btn-subtle"
              style={{ width: '100%' }}
            >
              Discuss Custom CRM &amp; WhatsApp Workflows
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose();
              onScrollToContact();
            }}
            className="cd-btn-main"
            style={{ width: '100%' }}
          >
            Build a Similar Solution <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
