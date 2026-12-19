import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Layers, Server, Cpu, ShieldCheck, Activity, Database } from 'lucide-react';
import {
  detectBrowserWebGLEnvironment,
  shouldEnable3D,
  type ThreeDDecision,
} from '../../lib/webglSupport';

const HeroCore3D = lazy(() =>
  import('../visuals/HeroCore3D').then((m) => ({ default: m.HeroCore3D }))
);

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreProducts: () => void;
}

const HeroSvgTopology: React.FC = () => (
  <svg
    viewBox="0 0 520 210"
    role="img"
    aria-label="Connected cloud, multi-tenant ERP, and IoT architecture nodes"
    style={{ width: '100%', height: 'auto', display: 'block' }}
  >
    <defs>
      <linearGradient id="ncgLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1769E0" stopOpacity="0.45" />
        <stop offset="50%" stopColor="#00D2FF" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#1769E0" stopOpacity="0.45" />
      </linearGradient>
    </defs>

    <rect
      x="14"
      y="14"
      width="492"
      height="182"
      rx="14"
      fill="rgba(255,255,255,0.02)"
      stroke="rgba(255,255,255,0.07)"
    />
    <line x1="178" y1="14" x2="178" y2="196" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
    <line x1="342" y1="14" x2="342" y2="196" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />

    <path d="M126 68 C190 68, 195 105, 250 105" fill="none" stroke="url(#ncgLineGrad)" strokeWidth="2" />
    <path d="M126 144 C190 144, 195 105, 250 105" fill="none" stroke="url(#ncgLineGrad)" strokeWidth="2" />
    <path d="M270 105 C325 105, 330 68, 394 68" fill="none" stroke="url(#ncgLineGrad)" strokeWidth="2" />
    <path d="M270 105 C325 105, 330 144, 394 144" fill="none" stroke="url(#ncgLineGrad)" strokeWidth="2" />

    <g>
      <rect x="30" y="46" width="96" height="44" rx="10" fill="#0F172A" stroke="#1E3A8A" strokeWidth="1.2" />
      <text x="78" y="65" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Web &amp; ERP
      </text>
      <text x="78" y="80" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        React / Angular
      </text>

      <rect x="30" y="122" width="96" height="44" rx="10" fill="#0F172A" stroke="#1E3A8A" strokeWidth="1.2" />
      <text x="78" y="141" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Mobile &amp; IoT
      </text>
      <text x="78" y="156" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        RN / ESP32
      </text>
    </g>

    <g>
      <circle cx="260" cy="105" r="36" fill="rgba(23, 105, 224, 0.16)" stroke="#1769E0" strokeWidth="1.5" className="hero-node-pulse" />
      <circle cx="260" cy="105" r="24" fill="#071A3A" stroke="#00D2FF" strokeWidth="1.5" />
      <text x="260" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
        CORE
      </text>
      <text x="260" y="115" textAnchor="middle" fill="#00D2FF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        API + QUEUE
      </text>
    </g>

    <g>
      <rect x="394" y="46" width="96" height="44" rx="10" fill="#0F172A" stroke="#1E3A8A" strokeWidth="1.2" />
      <text x="442" y="65" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Multi-Tenant
      </text>
      <text x="442" y="80" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Isolated DB
      </text>

      <rect x="394" y="122" width="96" height="44" rx="10" fill="#0F172A" stroke="#1E3A8A" strokeWidth="1.2" />
      <text x="442" y="141" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
        Automation
      </text>
      <text x="442" y="156" textAnchor="middle" fill="#4ADE80" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        BullMQ / Meta
      </text>
    </g>

    <circle cx="126" cy="68" r="3.5" fill="#00D2FF" className="hero-node-pulse" />
    <circle cx="126" cy="144" r="3.5" fill="#00D2FF" className="hero-node-pulse" />
    <circle cx="394" cy="68" r="3.5" fill="#38BDF8" className="hero-node-pulse" />
    <circle cx="394" cy="144" r="3.5" fill="#4ADE80" className="hero-node-pulse" />
  </svg>
);

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreProducts,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [threeDecision, setThreeDecision] = useState<ThreeDDecision>({
    enabled: false,
    reason: 'small-viewport',
    dpr: 1,
  });

  // Defer WebGL probing & lazy 3D chunk mounting until after initial paint to avoid blocking main thread
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const evaluateEnvironment = () => {
      setThreeDecision(shouldEnable3D(detectBrowserWebGLEnvironment()));
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: number | undefined;

    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(evaluateEnvironment, { timeout: 350 });
    } else {
      timerId = window.setTimeout(evaluateEnvironment, 220);
    }

    const mediaQuery = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    window.addEventListener('resize', evaluateEnvironment, { passive: true });
    if (mediaQuery && typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', evaluateEnvironment);
    }

    return () => {
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
      window.removeEventListener('resize', evaluateEnvironment);
      if (mediaQuery && typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', evaluateEnvironment);
      }
    };
  }, []);

  const handleFallback = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const show3D = threeDecision.enabled && !webglFailed;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!threeDecision.enabled) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--mx', mx.toFixed(3));
    el.style.setProperty('--my', my.toFixed(3));
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  return (
    <section id="home" className="hero-surface">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Editorial Headline & CTAs */}
          <div>
            <div
              className="motion-slide-up"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.9rem',
                borderRadius: 'var(--radius-pill)',
                background: '#FFFFFF',
                border: '1px solid var(--border-color)',
                color: 'var(--color-primary)',
                fontSize: 'var(--text-label)',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                boxShadow: 'var(--shadow-xs)',
              }}
            >
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--color-primary)' }} />
              Software Products &amp; Custom Engineering
            </div>

            <h1
              className="motion-slide-up motion-stagger-1"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                color: 'var(--color-navy)',
                marginBottom: '1.25rem',
                letterSpacing: '-0.03em',
              }}
            >
              Engineering Technology.
              <br />
              <span style={{ color: 'var(--color-primary)' }}>Building What&apos;s Next.</span>
            </h1>

            <p
              className="motion-slide-up motion-stagger-2"
              style={{
                fontSize: 'clamp(1.02rem, 1.4vw, 1.16rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                maxWidth: '520px',
                marginBottom: '2rem',
              }}
            >
              We build scalable software products and custom digital solutions for businesses and institutions—from
              multi-tenant ERP platforms and IoT edge systems to high-velocity web and mobile applications.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="motion-slide-up motion-stagger-3"
              style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '2.25rem' }}
            >
              <button
                type="button"
                onClick={onStartProject}
                className="ui-btn ui-btn-primary"
                style={{ padding: '0.85rem 1.7rem', fontSize: '0.95rem' }}
              >
                Start a Project <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="ui-btn ui-btn-secondary"
                style={{ padding: '0.85rem 1.65rem', fontSize: '0.95rem' }}
              >
                Explore Our Products
              </button>
            </div>

            {/* Clean Architectural Discipline Row (no emojis, no fake stats) */}
            <div
              className="motion-slide-up motion-stagger-4"
              style={{
                display: 'flex',
                gap: '1.5rem',
                flexWrap: 'wrap',
                paddingTop: '1.35rem',
                borderTop: '1px solid var(--border-color)',
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={15} color="var(--color-primary)" /> Proprietary SaaS Products
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Server size={15} color="var(--color-primary)" /> Custom IT Engineering
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Cpu size={15} color="var(--color-primary)" /> Connected IoT Systems
              </span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Systems Core (lazy WebGL on desktop, crisp SVG fallback on mobile/reduced-motion) */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="hero-visual-stage motion-fade-in"
            aria-label="NexCoreGen interactive software architecture visual"
          >
            <div className="hero-visual-card">
              {/* Top Console Frame */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '0.85rem',
                  marginBottom: '0.9rem',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#475569' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#475569' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#00D2FF' }} />
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: '#94A3B8' }}>
                    nexcoregen://architecture-core
                  </span>
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#38BDF8', fontFamily: 'var(--font-mono)' }}>
                  {show3D ? '3D WEBGL CORE' : 'SYSTEMS TOPOLOGY'}
                </span>
              </div>

              {/* 3D WebGL Scene (Lazy Chunk) or Lightweight SVG Fallback */}
              <div style={{ position: 'relative', marginBottom: '0.95rem' }}>
                {show3D ? (
                  <Suspense fallback={<HeroSvgTopology />}>
                    <HeroCore3D dpr={threeDecision.dpr} onFallback={handleFallback} />
                  </Suspense>
                ) : (
                  <HeroSvgTopology />
                )}
              </div>

              {/* Layered Floating Software Interface Modules */}
              <div
                className="hero-float-layer"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 145px), 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.7rem 0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#93C5FD', fontSize: '0.73rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                    <Database size={13} /> CampusOne ERP
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Dual-DB Higher Ed OS</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.7rem 0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#86EFAC', fontSize: '0.73rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                    <Activity size={13} /> FitCore IoT
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>Turnstile &amp; Club OS</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '0.7rem 0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#FDE68A', fontSize: '0.73rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                    <ShieldCheck size={13} /> AdmissionZen
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>IDOR-Safe Client CRM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
