import React from 'react';
import { ArrowLeft, Home, GraduationCap, Activity, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { ROUTES } from '../config/site';

export const NotFoundPage: React.FC = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-page)',
        color: 'var(--text-dark)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <header
        style={{
          background: 'rgba(255, 255, 255, 0.96)',
          borderBottom: '1px solid var(--border-color)',
          padding: '0.85rem 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link
            to={ROUTES.HOME}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              textDecoration: 'none',
              background: '#071A3A',
              padding: '0.4rem 0.95rem',
              borderRadius: '12px',
            }}
          >
            <Logo variant="dark" size="sm" />
          </Link>
          <Link to={ROUTES.HOME} className="btn btn-secondary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}>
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
          style={{
            maxWidth: '580px',
            width: '100%',
            background: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 3rem)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-card)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '0.3rem 0.85rem',
              borderRadius: '9999px',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              fontSize: '0.8rem',
              fontWeight: 800,
              marginBottom: '1rem',
            }}
          >
            404 • PAGE NOT FOUND
          </div>

          <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
            We couldn&apos;t find that page
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            The link you followed may be outdated or moved. Use the links below to return to the homepage or explore
            our flagship platforms.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link to={ROUTES.HOME} className="btn btn-primary">
              <Home size={16} /> Return to Homepage
            </Link>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border-light)',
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
                padding: '0.65rem 0.85rem',
                borderRadius: '10px',
                background: '#EFF6FF',
                color: '#1D4ED8',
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
                padding: '0.65rem 0.85rem',
                borderRadius: '10px',
                background: '#F0FDF4',
                color: '#16A34A',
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
                padding: '0.65rem 0.85rem',
                borderRadius: '10px',
                background: '#FFFBEB',
                color: '#D97706',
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
