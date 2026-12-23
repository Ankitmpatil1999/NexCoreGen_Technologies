import React, { useEffect, useRef, useState } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  c: string;
}

const FIBONACCI_POINTS: Point3D[] = (() => {
  const pts: Point3D[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 190; i++) {
    const y = 1 - (i / 189) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = phi * i;
    pts.push({
      x: Math.cos(th) * r,
      y,
      z: Math.sin(th) * r,
      c: i % 5 === 0 ? '#38BDF8' : '#60A5FA',
    });
  }
  return pts;
})();

const CUBE_VERTICES: [number, number, number][] = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
].map(([x, y, z]) => [x * 0.42, y * 0.42, z * 0.42]);

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const projectPoint = (
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  rad: number,
  cY: number,
  sY: number,
  cX: number,
  sX: number
) => {
  const x1 = x * cY - z * sY;
  const z1 = x * sY + z * cY;
  const y2 = y * cX - z1 * sX;
  const z2 = y * sX + z1 * cX;
  const sc = 2.6 / (3.45 - z2);
  return { sx: cx + x1 * rad * sc, sy: cy + y2 * rad * sc, z: z2, sc };
};

export const NexusCore3DCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let sz = 460;
    let rotY = 0.45;
    let rotX = 0.25;
    let targetRY = 0.45;
    let targetRX = 0.25;
    let rafId: number | null = null;
    let inViewport = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      sz = canvas.clientWidth || 420;
      canvas.width = Math.round(sz * dpr);
      canvas.height = Math.round(sz * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, sz, sz);
      if (!pausedRef.current && inViewport && !document.hidden) {
        rotY += 0.0022 + (targetRY - rotY) * 0.0035;
        rotX += (targetRX - rotX) * 0.025;
      }

      const cx = sz / 2;
      const cy = sz / 2;
      const rad = sz * 0.37;
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      const cX = Math.cos(rotX);
      const sX = Math.sin(rotX);

      const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad * 1.05);
      g.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad * 1.05, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad * 1.12, rad * 0.34, 0.5 + rotX * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(96, 165, 250, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad * 1.12, rad * 0.34, -0.5 - rotX * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      const pCube = CUBE_VERTICES.map(([x, y, z]) =>
        projectPoint(x, y, z, cx, cy, rad, Math.cos(rotY * 1.2), Math.sin(rotY * 1.2), cX, sX)
      );
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.62)';
      ctx.lineWidth = 1.35;
      for (const [a, b] of CUBE_EDGES) {
        ctx.beginPath();
        ctx.moveTo(pCube[a].sx, pCube[a].sy);
        ctx.lineTo(pCube[b].sx, pCube[b].sy);
        ctx.stroke();
      }

      const proj = FIBONACCI_POINTS.map((p) => ({
        ...projectPoint(p.x, p.y, p.z, cx, cy, rad, cY, sY, cX, sX),
        c: p.c,
      }));
      ctx.lineWidth = 0.6;
      for (let i = 0; i < proj.length; i += 2) {
        for (let j = i + 1; j < proj.length; j += 7) {
          const dx = proj[i].sx - proj[j].sx;
          const dy = proj[i].sy - proj[j].sy;
          const d = dx * dx + dy * dy;
          if (d < 2000 && proj[i].z > -0.15 && proj[j].z > -0.15) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - d / 2000) * 0.16})`;
            ctx.beginPath();
            ctx.moveTo(proj[i].sx, proj[i].sy);
            ctx.lineTo(proj[j].sx, proj[j].sy);
            ctx.stroke();
          }
        }
      }

      proj.sort((a, b) => a.z - b.z);
      for (const p of proj) {
        ctx.globalAlpha = Math.max(0.16, (p.z + 1.1) / 2.2);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 1.1 + p.sc * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!pausedRef.current && inViewport && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pausedRef.current) return;
      targetRY = (e.clientX / window.innerWidth - 0.5) * 0.85;
      targetRX = (e.clientY / window.innerHeight - 0.5) * 0.55;
    };

    const onVisibility = () => {
      if (!document.hidden && !pausedRef.current && inViewport) {
        startLoop();
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          inViewport = Boolean(entries[0]?.isIntersecting);
          if (inViewport && !pausedRef.current) {
            startLoop();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(wrap);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      io?.disconnect();
    };
  }, [paused]);

  return (
    <div ref={wrapRef} className="cd-hero-3d-wrap">
      <canvas
        ref={canvasRef}
        className="cd-hero-3d-canvas"
        aria-label="Interactive 3D NexCoreGen geometric technology model"
      />
      <button
        type="button"
        className="cd-motion-toggle"
        aria-pressed={paused}
        aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? 'Resume 3D' : 'Pause 3D'}
      </button>
    </div>
  );
};
