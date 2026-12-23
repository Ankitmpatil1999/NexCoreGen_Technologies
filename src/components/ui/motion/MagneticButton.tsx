import React, { useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  variant?: 'primary' | 'secondary' | 'ghost' | 'moving-border' | 'emerald';
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  id?: string;
  'aria-label'?: string;
  strength?: number;
}

/**
 * AnimMasterLib-inspired magnetic hover pull paired with an optional Aceternity-style
 * animated Moving Border treatment. Only engages pointer pull on desktop fine pointers
 * and automatically stays static under prefers-reduced-motion.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  style,
  variant = 'primary',
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  onClick,
  id,
  'aria-label': ariaLabel,
  strength = 0.22,
}) => {
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const clampedX = Math.max(-7, Math.min(7, dx));
    const clampedY = Math.max(-5, Math.min(5, dy));
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (elRef.current) {
      elRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const variantClass = `ncg-mag-btn ncg-mag-${variant} ${className}`.trim();

  const inner =
    variant === 'moving-border' ? (
      <>
        <span className="ncg-moving-border-ring" aria-hidden="true" />
        <span className="ncg-moving-border-inner">{children}</span>
      </>
    ) : (
      children
    );

  if (href) {
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        id={id}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={variantClass}
        style={style}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      id={id}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={variantClass}
      style={style}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {inner}
    </button>
  );
};
