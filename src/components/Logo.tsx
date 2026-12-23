import React from 'react';

export interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  iconOnly?: boolean;
  showTagline?: boolean;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
}

const OrbitalANMark: React.FC<{ sizePx: number }> = ({ sizePx }) => (
  <span
    aria-hidden="true"
    style={{
      width: `${sizePx}px`,
      height: `${sizePx}px`,
      borderRadius: `${Math.round(sizePx * 0.26)}px`,
      background: 'linear-gradient(155deg, #10244E 0%, #09152E 100%)',
      border: '1px solid rgba(96, 165, 250, 0.42)',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
    }}
  >
    <svg
      viewBox="0 0 64 64"
      fill="none"
      style={{ width: `${Math.round(sizePx * 0.76)}px`, height: `${Math.round(sizePx * 0.76)}px`, display: 'block' }}
    >
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="11"
        transform="rotate(-34 32 32)"
        stroke="#38BDF8"
        strokeWidth="2"
        opacity="0.82"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="11"
        transform="rotate(34 32 32)"
        stroke="#60A5FA"
        strokeWidth="1.8"
        opacity="0.72"
      />
      <path
        d="M16 44 L24.5 20 L33 44 M19 36 H30"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 44 V20 L48 44 V20"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  iconOnly = false,
  showTagline = false,
  style,
  className = '',
  onClick,
}) => {
  let iconH = 42;
  let titleSize = '1.24rem';
  let subtitleSize = '0.56rem';

  if (typeof size === 'number') {
    iconH = size;
  } else {
    switch (size) {
      case 'sm':
        iconH = 38;
        titleSize = '1.16rem';
        subtitleSize = '0.54rem';
        break;
      case 'md':
        iconH = 42;
        titleSize = '1.24rem';
        subtitleSize = '0.56rem';
        break;
      case 'lg':
        iconH = 48;
        titleSize = '1.52rem';
        subtitleSize = '0.64rem';
        break;
      case 'xl':
        iconH = 60;
        titleSize = '1.95rem';
        subtitleSize = '0.74rem';
        break;
    }
  }

  if (iconOnly) {
    return (
      <span
        className={className}
        onClick={onClick}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: onClick ? 'pointer' : 'default',
          userSelect: 'none',
          ...style,
        }}
      >
        <OrbitalANMark sizePx={iconH} />
      </span>
    );
  }

  const isDark = variant === 'dark';

  return (
    <span
      className={className}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
        lineHeight: 1.08,
        flexShrink: 0,
        ...style,
      }}
    >
      <OrbitalANMark sizePx={iconH} />

      <span
        aria-hidden="true"
        style={{
          width: '1px',
          height: `${Math.round(iconH * 0.68)}px`,
          background: isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.18)',
        }}
      />

      <span style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: titleSize,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: isDark ? '#FFFFFF' : '#060B17',
          }}
        >
          NexCore<span style={{ color: '#38BDF8' }}>Gen</span>
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: subtitleSize,
            fontWeight: 600,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: isDark ? '#CBD5E1' : '#475569',
            marginTop: '2px',
          }}
        >
          TECHNOLOGY
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: '0.52rem',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: '#94A3B8',
              marginTop: '2px',
            }}
          >
            Ideas Today. A Better Tomorrow.
          </span>
        )}
      </span>
    </span>
  );
};

export default Logo;
