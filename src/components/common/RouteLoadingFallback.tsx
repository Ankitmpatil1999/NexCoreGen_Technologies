import React from 'react';
import { Logo } from '../Logo';

export const RouteLoadingFallback: React.FC = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-page)',
        gap: '1.25rem',
        padding: '2rem',
      }}
    >
      <div
        style={{
          background: '#071A3A',
          padding: '0.55rem 1.15rem',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(7, 26, 58, 0.14)',
        }}
      >
        <Logo variant="dark" size="sm" />
      </div>
      <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
        Loading page...
      </span>
    </div>
  );
};
