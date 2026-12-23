import React, { useEffect, useRef } from 'react';

interface AuroraBeamsBackdropProps {
  paused?: boolean;
  variant?: 'hero' | 'section';
}

const BEAM_PATHS = [
  'M -120 140 C 260 40, 560 320, 960 190 C 1220 105, 1440 240, 1740 120',
  'M -80 390 C 280 260, 620 480, 980 340 C 1280 220, 1490 360, 1760 270',
  'M -140 620 C 310 510, 680 700, 1060 540 C 1340 420, 1520 580, 1780 460',
  'M 120 -40 C 420 220, 680 340, 1080 490 C 1320 580, 1540 660, 1720 790',
];

/**
 * Combines an Aceternity-inspired Aurora Mesh + Background Beams + subtle masked tech grid
 * with pointer-reactive spotlight illumination on desktop.
 * GPU-composited and respects both prefers-reduced-motion and explicit user pause state.
 */
export const AuroraBeamsBackdrop: React.FC<AuroraBeamsBackdropProps> = ({
  paused = false,
  variant = 'hero',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !finePointer) return;

    let raf = 0;
    let targetX = 72;
    let targetY = 30;

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetX = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
      targetY = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          host.style.setProperty('--spot-x', `${targetX.toFixed(1)}%`);
          host.style.setProperty('--spot-y', `${targetY.toFixed(1)}%`);
        });
      }
    };

    const parent = host.parentElement;
    parent?.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      parent?.removeEventListener('pointermove', onPointerMove);
    };
  }, [paused]);

  return (
    <div
      ref={hostRef}
      className={`ncg-aurora-backdrop is-${variant} ${paused ? 'is-paused' : ''}`}
      aria-hidden="true"
    >
      <div className="ncg-aurora-layer ncg-aurora-1" />
      <div className="ncg-aurora-layer ncg-aurora-2" />
      <div className="ncg-aurora-grid" />
      <div className="ncg-aurora-spotlight" />

      <svg
        className="ncg-beams-svg"
        viewBox="0 0 1600 840"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={`ncgBeamCyan-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="35%" stopColor="#22D3EE" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        {BEAM_PATHS.map((d, idx) => (
          <g key={idx}>
            <path d={d} stroke="rgba(148, 163, 184, 0.08)" strokeWidth="1" />
            <path
              d={d}
              stroke={`url(#ncgBeamCyan-${variant})`}
              strokeWidth="1.6"
              strokeLinecap="round"
              className={`ncg-beam-stroke ncg-beam-${idx + 1}`}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
