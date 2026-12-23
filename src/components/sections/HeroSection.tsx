import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Rocket,
  Code2,
  Layers,
  CalendarCheck,
  GraduationCap,
  Dumbbell,
  Users,
  Wallet,
  ShieldCheck,
  Activity,
  Pause,
  Play,
  CheckCircle2,
  Wifi,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/services';
import { AuroraBeamsBackdrop } from '../ui/motion/AuroraBeamsBackdrop';
import { MagneticButton } from '../ui/motion/MagneticButton';
import { TextReveal } from '../ui/motion/TextReveal';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreProducts: () => void;
}

/* Factual company highlights only — zero invented client or project counts. */
const HERO_FACTS = [
  { icon: Rocket, value: '2', label: 'Flagship Products' },
  { icon: Code2, value: String(SERVICES_DATA.length), label: 'Engineering Services' },
  { icon: Layers, value: 'Web & Mobile', label: 'Full-Stack Platforms' },
  { icon: CalendarCheck, value: '2026', label: 'Nagpur, India' },
];

const CAMPUS_BARS = [
  { m: 'Apr', h: 38 },
  { m: 'May', h: 54 },
  { m: 'Jun', h: 46 },
  { m: 'Jul', h: 72 },
  { m: 'Aug', h: 64 },
  { m: 'Sep', h: 92 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject, onExploreProducts }) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activePreview, setActivePreview] = useState<'campusone' | 'fitcore'>('campusone');
  const [motionPaused, setMotionPaused] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', (((e.clientX - rect.left) / rect.width - 0.5) * 2).toFixed(3));
    el.style.setProperty('--my', (((e.clientY - rect.top) / rect.height - 0.5) * 2).toFixed(3));
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  return (
    <section id="home" className="ncg-hero-section section-dark">
      <AuroraBeamsBackdrop paused={motionPaused} variant="hero" />

      <div className="container">
        <div className="ncg-hero-grid">
          {/* Left Column: Kinetic Headline, Value Proposition, Magnetic CTAs, Factual Anchor */}
          <div>
            <div className="ncg-eyebrow-dark motion-slide-up">
              <span className="ncg-eyebrow-dot" />
              Software Products • SaaS • Custom IT Engineering
            </div>

            <h1 className="ncg-hero-title">
              <TextReveal
                text="Engineering Technology That Scales With Your Ambition"
                accentWord="Scales"
              />
            </h1>

            <p className="ncg-hero-lead motion-slide-up motion-stagger-2">
              NexCoreGen builds proprietary SaaS platforms—including CampusOne ERP and FitCore OS—and engineers
              custom web, mobile, and backend software for institutions and modern businesses.
            </p>

            <div className="hero-v2-ctas motion-slide-up motion-stagger-3" style={{ marginBottom: '2.25rem' }}>
              <MagneticButton onClick={onExploreProducts} variant="primary" style={{ padding: '0.88rem 1.65rem' }}>
                Explore Our Products <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton onClick={onStartProject} variant="ghost" style={{ padding: '0.88rem 1.55rem' }}>
                Start a Project
              </MagneticButton>
            </div>

            <div className="hero-v2-facts motion-slide-up motion-stagger-4">
              {HERO_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="hero-fact">
                    <Icon className="hero-fact-icon" />
                    <div>
                      <div className="hero-fact-value">{fact.value}</div>
                      <div className="hero-fact-label">{fact.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Dual-Product Device Stage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ position: 'relative' }}
          >
            <div ref={stageRef} className="ncg-hero-stage-card motion-fade-in">
              {/* Top Window Controls + Live Product Switcher */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                  paddingBottom: '0.85rem',
                  marginBottom: '0.9rem',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                }}
              >
                <div className="ncg-hero-switcher" role="tablist" aria-label="Switch flagship product preview">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'campusone'}
                    onClick={() => setActivePreview('campusone')}
                    className={`ncg-hero-switch-btn ${activePreview === 'campusone' ? 'is-active' : ''}`}
                  >
                    <GraduationCap size={14} /> CampusOne ERP
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'fitcore'}
                    onClick={() => setActivePreview('fitcore')}
                    className={`ncg-hero-switch-btn ${activePreview === 'fitcore' ? 'is-active-emerald' : ''}`}
                  >
                    <Dumbbell size={14} /> FitCore OS
                  </button>
                </div>

                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '0.22rem 0.6rem',
                    borderRadius: '999px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    color: '#FDE68A',
                  }}
                >
                  Sample data
                </span>
              </div>

              {activePreview === 'campusone' ? (
                <div key="campusone" className="motion-tab-panel">
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.65rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.28), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(96, 165, 250, 0.28)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#93C5FD', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <Users size={13} /> Students
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        2,420
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Multi-department</div>
                    </div>

                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(6, 182, 212, 0.22), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(34, 211, 238, 0.28)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#67E8F9', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <ShieldCheck size={13} /> Ledger
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        64-bit
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Zero-drift Paise</div>
                    </div>

                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.22), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(52, 211, 153, 0.28)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#6EE7B7', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <Wallet size={13} /> Fee Sync
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        93.4%
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Term collections</div>
                    </div>
                  </div>

                  {/* Chart + Role Telemetry */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.9fr)',
                      gap: '0.75rem',
                    }}
                  >
                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        borderRadius: '14px',
                        padding: '0.9rem',
                      }}
                    >
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#E2E8F0', marginBottom: '0.75rem' }}>
                        Enrollment &amp; Admissions Pipeline
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '108px' }}>
                        {CAMPUS_BARS.map((bar, idx) => (
                          <div key={bar.m} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: '0.3rem' }}>
                            <div
                              className="motion-bar-grow"
                              style={{
                                width: '100%',
                                height: `${bar.h}%`,
                                borderRadius: '6px 6px 2px 2px',
                                background: 'linear-gradient(180deg, #22D3EE 0%, #2563EB 100%)',
                                animationDelay: `${180 + idx * 65}ms`,
                              }}
                            />
                            <span style={{ fontSize: '0.66rem', color: '#94A3B8' }}>{bar.m}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        borderRadius: '14px',
                        padding: '0.9rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.55rem',
                      }}
                    >
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#E2E8F0' }}>Active Modules</div>
                      {['Role-Based Portals', 'Attendance & Exams', 'Fee Reconciliation', 'NAAC / NBA Reports'].map((m) => (
                        <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#CBD5E1' }}>
                          <CheckCircle2 size={13} color="#22D3EE" style={{ flexShrink: 0 }} />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div key="fitcore" className="motion-tab-panel">
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.65rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.24), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(52, 211, 153, 0.32)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#6EE7B7', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <Users size={13} /> Active Members
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        348
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Synced passes</div>
                    </div>

                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(6, 182, 212, 0.22), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(34, 211, 238, 0.28)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#67E8F9', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <Wifi size={13} /> NFC / QR Gate
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        124
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Today&apos;s check-ins</div>
                    </div>

                    <div
                      style={{
                        borderRadius: '14px',
                        padding: '0.85rem',
                        background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.26), rgba(15, 28, 56, 0.8))',
                        border: '1px solid rgba(96, 165, 250, 0.28)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: '#93C5FD', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.3rem' }}>
                        <Activity size={13} /> Floor Live
                      </div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF' }}>
                        42
                      </div>
                      <div style={{ fontSize: '0.66rem', color: '#94A3B8' }}>Inside facility</div>
                    </div>
                  </div>

                  <div
                    style={{
                      background: 'rgba(16, 185, 129, 0.08)',
                      border: '1px solid rgba(52, 211, 153, 0.26)',
                      borderRadius: '14px',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', fontWeight: 700, color: '#6EE7B7' }}>
                      <span>FitCore IoT Access Stream (Illustrative)</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>ESP32 • MQTT</span>
                    </div>
                    {[
                      { name: 'Member Pass #FC-2041', mode: 'Dynamic QR', status: 'Access Granted' },
                      { name: 'Trainer Badge #TR-014', mode: 'NFC Tap', status: 'Shift Checked-In' },
                      { name: 'Renewal Reminder Queue', mode: 'WhatsApp API', status: '12 Scheduled' },
                    ].map((row) => (
                      <div
                        key={row.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.4rem',
                          padding: '0.5rem 0.7rem',
                          borderRadius: '9px',
                          background: 'rgba(4, 10, 24, 0.65)',
                          fontSize: '0.74rem',
                        }}
                      >
                        <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{row.name}</span>
                        <span style={{ color: '#94A3B8' }}>{row.mode}</span>
                        <span style={{ color: '#34D399', fontWeight: 700 }}>{row.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Status Strip + Accessible Ambient Motion Control */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                  marginTop: '0.9rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                  fontSize: '0.72rem',
                  color: '#94A3B8',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: '#67E8F9' }}>
                  nexcoregen.architecture // interactive preview
                </span>
                <button
                  type="button"
                  onClick={() => setMotionPaused((p) => !p)}
                  className="ncg-motion-pause-btn"
                  aria-label={motionPaused ? 'Resume background motion' : 'Pause background motion'}
                >
                  {motionPaused ? <Play size={12} /> : <Pause size={12} />}
                  <span>{motionPaused ? 'Resume' : 'Pause'} bg</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
