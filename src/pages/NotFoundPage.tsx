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
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link
            to={ROUTES.HOME}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
            }}
          >
            <Logo variant="dark" size="sm" showTagline={false} />
          </Link>
          <Link to={ROUTES.HOME} className="ui-btn ui-btn-secondary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}>
            <ArrowLeft size={15} /> Back to Home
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
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 3rem)',
            textAlign: 'center',
          }}
        >
          <div className="cosmic-eyebrow" style={{ marginBottom: '1rem' }}>
            404 • PAGE NOT FOUND
          </div>

          <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', color: '#FFFFFF', marginBottom: '0.75rem' }}>
            We couldn&apos;t find that page
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            The link you followed may be outdated or moved. Use the links below to return to the homepage or explore
            our flagship platforms.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link to={ROUTES.HOME} className="ui-btn btn-cyan" style={{ borderRadius: '12px', padding: '0.8rem 1.5rem' }}>
              <Home size={16} /> Return to Homepage
            </Link>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(56, 189, 248, 0.16)',
              paddingTop: '1.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
              gap: '0.75rem',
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
                borderRadius: '12px',
                background: 'rgba(37, 99, 235, 0.16)',
                border: '1px solid rgba(59, 130, 246, 0.32)',
                color: '#93C5FD',
                fontWeight: 700,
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
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.32)',
                color: '#6EE7B7',
                fontWeight: 700,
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
                borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.14)',
                border: '1px solid rgba(245, 158, 11, 0.32)',
                color: '#FCD34D',
                fontWeight: 700,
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
