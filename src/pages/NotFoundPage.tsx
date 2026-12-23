import React from 'react';
import { ArrowLeft, Home, GraduationCap, Activity, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { ROUTES } from '../config/site';

export const NotFoundPage: React.FC = () => {
  return (
    <div
      className="notfound-page-root"
      style={{
        minHeight: '100vh',
        background: 'transparent',
        color: '#E2E8F0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <header className="legal-glass-header">
        <div className="cd-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <Link to={ROUTES.HOME} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            <Logo variant="dark" size="sm" showTagline={false} />
          </Link>
          <Link to={ROUTES.HOME} className="cd-btn-subtle" style={{ padding: '0.48rem 1rem', fontSize: '0.84rem' }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 1.25rem',
        }}
      >
        <div
          className="cosmic-glass"
          style={{
            maxWidth: '580px',
            width: '100%',
            borderRadius: '22px',
            padding: 'clamp(2rem, 5vw, 3rem)',
            textAlign: 'center',
          }}
        >
          <div className="cd-eyebrow" style={{ marginBottom: '1rem' }}>
            404 &bull; Page Not Found
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.9rem, 4vw, 2.55rem)',
              color: '#FFFFFF',
              marginBottom: '0.75rem',
            }}
          >
            We couldn&apos;t find that page
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '2rem' }}>
            The link you followed may be outdated or moved. Return to the homepage or open one of
            our platforms below.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link to={ROUTES.HOME} className="cd-btn-main" style={{ padding: '0.82rem 1.6rem' }}>
              <Home size={16} /> Return to Homepage
            </Link>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--hair)',
              paddingTop: '1.4rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
              gap: '0.7rem',
            }}
          >
            <Link
              to={ROUTES.CAMPUSONE}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.68rem 0.85rem',
                borderRadius: '11px',
                background: 'rgba(37, 99, 235, 0.14)',
                border: '1px solid rgba(96, 165, 250, 0.28)',
                color: '#93C5FD',
                fontWeight: 600,
                fontSize: '0.82rem',
                textDecoration: 'none',
              }}
            >
              <GraduationCap size={15} /> CampusOne
            </Link>
            <Link
              to={ROUTES.FITCORE}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.68rem 0.85rem',
                borderRadius: '11px',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.28)',
                color: '#6EE7B7',
                fontWeight: 600,
                fontSize: '0.82rem',
                textDecoration: 'none',
              }}
            >
              <Activity size={15} /> FitCore OS
            </Link>
            <Link
              to={ROUTES.ADMISSIONZEN}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.68rem 0.85rem',
                borderRadius: '11px',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(251, 191, 36, 0.28)',
                color: '#FDE68A',
                fontWeight: 600,
                fontSize: '0.82rem',
                textDecoration: 'none',
              }}
            >
              <Smartphone size={15} /> AdmissionZen
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};
