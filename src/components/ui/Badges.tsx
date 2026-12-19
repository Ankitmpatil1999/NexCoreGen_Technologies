import React from 'react';

export const TechnologyBadge: React.FC<{ label: string; style?: React.CSSProperties }> = ({
  label,
  style,
}) => (
  <span className="ui-tech-badge" style={style}>
    {label}
  </span>
);

export type StatusTone = 'blue' | 'green' | 'amber' | 'neutral';

const toneMap: Record<StatusTone, { bg: string; color: string; border: string }> = {
  blue: { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' },
  green: { bg: '#F0FDF4', color: '#15803D', border: '#BBF7D0' },
  amber: { bg: '#FFFBEB', color: '#B45309', border: '#FDE68A' },
  neutral: { bg: '#F1F5F9', color: '#475569', border: '#CBD5E1' },
};

export const StatusBadge: React.FC<{
  children: React.ReactNode;
  tone?: StatusTone;
  style?: React.CSSProperties;
}> = ({ children, tone = 'blue', style }) => {
  const palette = toneMap[tone];
  return (
    <span
      className="ui-status-badge"
      style={{
        background: palette.bg,
        color: palette.color,
        border: `1px solid ${palette.border}`,
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...style,
      }}
    >
      {children}
    </span>
  );
};
