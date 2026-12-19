import React from 'react';

export interface SectionContainerProps {
  id?: string;
  background?: 'page' | 'white' | 'navy';
  borderTop?: boolean;
  borderBottom?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const bgMap: Record<'page' | 'white' | 'navy', string> = {
  page: 'var(--bg-page)',
  white: 'var(--bg-white)',
  navy: 'var(--color-navy)',
};

const maxWidthMap: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'var(--container-sm)',
  md: 'var(--container-md)',
  lg: 'var(--container-lg)',
  xl: 'var(--container-xl)',
};

export const SectionContainer: React.FC<SectionContainerProps> = ({
  id,
  background = 'page',
  borderTop = false,
  borderBottom = false,
  maxWidth = 'lg',
  style,
  children,
}) => {
  return (
    <section
      id={id}
      style={{
        padding: 'var(--space-section-y) 0',
        background: bgMap[background],
        color: background === 'navy' ? 'var(--text-on-dark)' : 'var(--text-dark)',
        borderTop: borderTop ? '1px solid var(--border-color)' : undefined,
        borderBottom: borderBottom ? '1px solid var(--border-color)' : undefined,
        ...style,
      }}
    >
      <div className="container" style={{ maxWidth: maxWidthMap[maxWidth] }}>
        {children}
      </div>
    </section>
  );
};

export interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === 'center' ? '760px' : '680px',
        margin: align === 'center' ? '0 auto var(--space-10) auto' : '0 0 var(--space-8) 0',
      }}
    >
      {eyebrow && (
        <div
          style={{
            color: light ? 'var(--color-accent)' : 'var(--color-primary)',
            fontWeight: 700,
            fontSize: 'var(--text-label)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2
        style={{
          fontSize: 'var(--text-section)',
          color: light ? 'var(--text-on-dark)' : 'var(--color-navy)',
          marginBottom: subtitle ? '0.65rem' : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: light ? 'var(--text-on-dark-muted)' : 'var(--text-secondary)',
            fontSize: 'var(--text-body-lg)',
            lineHeight: 'var(--leading-normal)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
