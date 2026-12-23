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
          maxWidth: '680px',
          width: '100%',
          background: '#0D162B',
          border: '1px solid rgba(59, 130, 246, 0.28)',
          borderRadius: '20px',
          padding: 'clamp(1.35rem, 3.5vw, 2.5rem)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto',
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

        <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
          {caseStudy.category}
        </div>
        <h3 id="case-study-modal-title" style={{ fontSize: '1.8rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
          {caseStudy.name}
        </h3>
        <div style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '1.5rem', fontWeight: 500 }}>
          {caseStudy.tagline}
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#EF4444', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
            The Problem
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {caseStudy.problem}
          </p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-green)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
            The Nexcoregen Solution
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {caseStudy.solution}
          </p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Key Implemented Features
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {caseStudy.features.map((feat, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-dark)' }}>
                <Check size={16} color="var(--color-green)" /> {feat}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Technology Stack
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {caseStudy.techStack.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  padding: '0.3rem 0.75rem',
                  background: '#EFF6FF',
                  color: 'var(--color-primary)',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {caseStudy.id === 'campusone' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.CAMPUSONE);
              }}
              className="btn"
              style={{
                width: '100%',
                background: '#1D4ED8',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontWeight: 700,
              }}
            >
              Open Dedicated CampusOne Enterprise Page →
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.CAMPUSONE, '#demo-request');
              }}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              Schedule Institutional Presentation
            </button>
          </div>
        ) : caseStudy.id === 'fitcore' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.FITCORE);
              }}
              className="btn"
              style={{
                width: '100%',
                background: '#16A34A',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontWeight: 700,
              }}
            >
              Open Dedicated FitCore Product Page →
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onScrollToContact();
              }}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              Discuss Custom Fitness Hardware with Us
            </button>
          </div>
        ) : caseStudy.id === 'admissionzen' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateRoute(ROUTES.ADMISSIONZEN);
              }}
              className="btn"
              style={{
                width: '100%',
                background: '#D97706',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontWeight: 700,
              }}
            >
              Open Dedicated AdmissionZen Client Page &amp; Simulator →
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onScrollToContact();
              }}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              Discuss Custom CRM &amp; WhatsApp Outreach Engine
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose();
              onScrollToContact();
            }}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            Build a Similar Solution with Us <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
