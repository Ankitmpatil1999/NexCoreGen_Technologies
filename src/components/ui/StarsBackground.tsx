import React, { useEffect, useRef } from 'react';

interface StarPoint {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number | null;
  tint: string;
}

export interface StarsBackgroundProps {
  starDensity?: number;
  allStarsTwinkle?: boolean;
  twinkleProbability?: number;
  minTwinkleSpeed?: number;
  maxTwinkleSpeed?: number;
  className?: string;
}

const STAR_TINTS = ['255, 255, 255', '224, 242, 254', '186, 230, 253', '199, 210, 254'];

export const StarsBackground: React.FC<StarsBackgroundProps> = ({
  starDensity = 0.00018,
  allStarsTwinkle = true,
  twinkleProbability = 0.72,
  minTwinkleSpeed = 0.6,
  maxTwinkleSpeed = 1.4,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let stars: StarPoint[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;
    let isInViewport = true;
    let isPageVisible = !document.hidden;

    const generateStars = (w: number, h: number): StarPoint[] => {
      const area = w * h;
      const count = Math.min(260, Math.max(36, Math.floor(area * starDensity)));
      return Array.from({ length: count }, (_, idx) => {
        const shouldTwinkle = allStarsTwinkle || Math.random() < twinkleProbability;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius: Math.random() * 1.15 + 0.45,
          opacity: Math.random() * 0.5 + 0.35,
          twinkleSpeed: shouldTwinkle
            ? minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed)
            : null,
          tint: STAR_TINTS[idx % STAR_TINTS.length],
        };
      });
    };

    const drawFrame = (nowMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = nowMs * 0.001;
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const alpha =
          !prefersReducedMotion && star.twinkleSpeed !== null
            ? 0.28 + Math.abs(Math.sin(t / star.twinkleSpeed + i) * 0.65)
            : star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion || animationFrameId || !isInViewport || !isPageVisible) return;
      const tick = (now: number) => {
        drawFrame(now);
        animationFrameId = requestAnimationFrame(tick);
      };
      animationFrameId = requestAnimationFrame(tick);
    };

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = generateStars(width, height);
      drawFrame(performance.now());
    };

    updateSize();
    startLoop();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => updateSize()) : null;
    resizeObserver?.observe(canvas);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInViewport = entries[0]?.isIntersecting ?? true;
              if (isInViewport) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(canvas);

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [starDensity, allStarsTwinkle, twinkleProbability, minTwinkleSpeed, maxTwinkleSpeed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`hero-stars-canvas ${className}`.trim()}
    />
  );
};
