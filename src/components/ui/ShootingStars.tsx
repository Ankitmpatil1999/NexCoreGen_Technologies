import React, { useEffect, useId, useRef, useState } from 'react';

interface ActiveShootingStar {
  id: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
}

export interface ShootingStarsProps {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}

const getRandomStartPoint = (width: number, height: number) => {
  const side = Math.floor(Math.random() * 4);
  const offset = Math.random() * (side % 2 === 0 ? width : height);

  switch (side) {
    case 0:
      return { x: offset, y: 0, angle: 42 + Math.random() * 14 };
    case 1:
      return { x: width, y: offset * 0.65, angle: 128 + Math.random() * 14 };
    case 2:
      return { x: offset * 0.75, y: 0, angle: 34 + Math.random() * 16 };
    default:
      return { x: 0, y: offset * 0.55, angle: 28 + Math.random() * 18 };
  }
};

export const ShootingStars: React.FC<ShootingStarsProps> = ({
  minSpeed = 12,
  maxSpeed = 28,
  minDelay = 1200,
  maxDelay = 3600,
  starColor = '#22D3EE',
  trailColor = '#3B82F6',
  starWidth = 14,
  starHeight = 1.6,
  className = '',
}) => {
  const [star, setStar] = useState<ActiveShootingStar | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gradientId = useId();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let spawnTimer: number | null = null;
    let rafId = 0;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    let currentStar: ActiveShootingStar | null = null;
    let disposed = false;

    const clearPending = () => {
      if (spawnTimer !== null) {
        window.clearTimeout(spawnTimer);
        spawnTimer = null;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const scheduleNextStar = () => {
      if (disposed || !isInViewport || !isPageVisible) return;
      const delay = minDelay + Math.random() * (maxDelay - minDelay);
      spawnTimer = window.setTimeout(() => {
        spawnTimer = null;
        if (disposed || !isInViewport || !isPageVisible) return;
        const rect = svg.getBoundingClientRect();
        const w = Math.max(320, rect.width || window.innerWidth);
        const h = Math.max(320, rect.height || window.innerHeight);
        const { x, y, angle } = getRandomStartPoint(w, h);
        currentStar = {
          id: Date.now(),
          x,
          y,
          angle,
          scale: 1,
          speed: minSpeed + Math.random() * (maxSpeed - minSpeed),
          distance: 0,
        };
        setStar(currentStar);
        animateStar();
      }, delay);
    };

    const animateStar = () => {
      if (disposed || !currentStar || !isInViewport || !isPageVisible) return;
      const rect = svg.getBoundingClientRect();
      const w = Math.max(320, rect.width || window.innerWidth);
      const h = Math.max(320, rect.height || window.innerHeight);

      const radians = (currentStar.angle * Math.PI) / 180;
      const nextX = currentStar.x + currentStar.speed * Math.cos(radians);
      const nextY = currentStar.y + currentStar.speed * Math.sin(radians);
      const nextDistance = currentStar.distance + currentStar.speed;

      if (nextX < -40 || nextX > w + 40 || nextY < -40 || nextY > h + 40) {
        currentStar = null;
        setStar(null);
        scheduleNextStar();
        return;
      }

      currentStar = {
        ...currentStar,
        x: nextX,
        y: nextY,
        distance: nextDistance,
        scale: 1 + nextDistance / 110,
      };
      setStar(currentStar);
      rafId = requestAnimationFrame(animateStar);
    };

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInViewport = entries[0]?.isIntersecting ?? true;
              if (isInViewport && isPageVisible) {
                if (currentStar) {
                  rafId = requestAnimationFrame(animateStar);
                } else if (spawnTimer === null) {
                  scheduleNextStar();
                }
              } else {
                clearPending();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(svg);

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && isInViewport) {
        if (currentStar) {
          rafId = requestAnimationFrame(animateStar);
        } else if (spawnTimer === null) {
          scheduleNextStar();
        }
      } else {
        clearPending();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    scheduleNextStar();

    return () => {
      disposed = true;
      clearPending();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [minSpeed, maxSpeed, minDelay, maxDelay]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className={`hero-shooting-stars ${className}`.trim()}
    >
      {star && (
        <rect
          key={star.id}
          x={star.x}
          y={star.y}
          width={starWidth * star.scale}
          height={starHeight}
          rx={starHeight / 2}
          fill={`url(#${gradientId})`}
          transform={`rotate(${star.angle}, ${star.x + (starWidth * star.scale) / 2}, ${star.y + starHeight / 2})`}
        />
      )}
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: starColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
    </svg>
  );
};
