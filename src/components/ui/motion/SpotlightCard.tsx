import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article';
  tone?: 'dark' | 'light';
  accentColor?: string;
  children: React.ReactNode;
}

/**
 * Aceternity Card-Spotlight inspired container with pointer-following radial glow
 * and subtle top-edge illumination. Pure CSS variables + passive pointer tracking.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  as = 'div',
  tone = 'dark',
  accentColor,
  className = '',
  style,
  children,
  onPointerMove,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
      ref.current.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
    }
    onPointerMove?.(e);
  };

  const mergedStyle: React.CSSProperties = {
    ...style,
    ...(accentColor ? ({ '--spot-accent': accentColor } as React.CSSProperties) : {}),
  };

  const cls = `ncg-spotlight-card is-${tone} ${className}`.trim();

  if (as === 'article') {
    return (
      <article
        ref={ref}
        className={cls}
        style={mergedStyle}
        onPointerMove={handlePointerMove}
        {...rest}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={ref}
      className={cls}
      style={mergedStyle}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </div>
  );
};
