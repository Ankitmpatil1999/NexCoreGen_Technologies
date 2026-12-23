import React from 'react';
import { Layers, ShieldCheck, Code2, Box, LifeBuoy, Handshake, CheckCircle2, Lock } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SpotlightCard } from '../ui/motion/SpotlightCard';

export const WhyChooseUsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="why-us"
      className="section-light bg-tech-dots-light ncg-pad-y"
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div style={{ maxWidth: '680px', marginBottom: '2.75rem' }}>
          <div className="ncg-eyebrow-light">
            <span className="ncg-eyebrow-dot" /> Why Choose NexCoreGen
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: '#071A3A', marginBottom: '0.65rem', lineHeight: 1.15 }}>
            Built on Engineering Discipline,{' '}
            <span className="ncg-gradient-text-light">Not Shortcuts</span>
          </h2>
          <p style={{ color: '#475569', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
            Every product and client engagement is architected for security, maintainability, and long-term scale.
          </p>
        </div>

        {/* Aceternity-Inspired Asymmetric 6-Cell Bento Grid with Bespoke Visual Widgets */}
        <div className="ncg-bento-why">
          {/* Cell 1 (Span 7): Scalable Architecture + Mini Topology Visual */}
          <SpotlightCard tone="light" className="ncg-bento-7" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', color: '#2563EB', display: 'grid', placeItems: 'center' }}>
                  <Layers size={21} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>01 / ARCHITECTURE</span>
              </div>
              <h3 style={{ fontSize: '1.22rem', color: '#071A3A', marginBottom: '0.45rem' }}>Scalable Multi-Tenant Architecture</h3>
              <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Modular full-stack systems with tenant isolation, asynchronous BullMQ queues, and clean service boundaries built to grow smoothly.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem', padding: '0.85rem', borderRadius: '14px', background: '#071A3A', color: '#E2E8F0' }}>
              {[
                { label: 'API Layer', sub: 'Typed REST + Auth', dot: '#22D3EE' },
                { label: 'Tenant Isolation', sub: 'Scoped DB Schemas', dot: '#3B82F6' },
                { label: 'Async Workers', sub: 'Rate-Limited Queues', dot: '#10B981' },
              ].map((node) => (
                <div key={node.label} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '0.6rem 0.7rem', border: '1px solid rgba(148,163,184,0.16)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.38rem', fontSize: '0.74rem', fontWeight: 700, color: '#FFFFFF' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: node.dot }} />
                    {node.label}
                  </div>
                  <div style={{ fontSize: '0.66rem', color: '#94A3B8', marginTop: '0.2rem' }}>{node.sub}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Cell 2 (Span 5): Security-Focused Development */}
          <SpotlightCard tone="light" className="ncg-bento-5" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(5, 150, 105, 0.1)', color: '#059669', display: 'grid', placeItems: 'center' }}>
                  <ShieldCheck size={21} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>02 / SECURITY</span>
              </div>
              <h3 style={{ fontSize: '1.22rem', color: '#071A3A', marginBottom: '0.45rem' }}>Secure Development by Default</h3>
              <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Strict role-based access control, backend IDOR shields, server-side input validation, CSP headers, and 64-bit integer financial ledgers.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {['RBAC Permissions', 'IDOR Protection', 'Strict CSP', 'BigInt Ledgers'].map((chip) => (
                <span key={chip} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.74rem', fontWeight: 700, color: '#065F46', background: '#ECFDF5', border: '1px solid #A7F3D0', padding: '0.32rem 0.68rem', borderRadius: '999px' }}>
                  <Lock size={12} /> {chip}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Cell 3 (Span 4): Product-Focused Approach */}
          <SpotlightCard tone="light" className="ncg-bento-4" style={{ padding: '1.65rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(2, 132, 199, 0.1)', color: '#0284C7', display: 'grid', placeItems: 'center' }}>
                  <Box size={21} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>03 / PRODUCT DNA</span>
              </div>
              <h3 style={{ fontSize: '1.15rem', color: '#071A3A', marginBottom: '0.45rem' }}>Product-Focused Mindset</h3>
              <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Because we build and operate our own SaaS products, we engineer client platforms for real daily usability—not one-off handoffs.
              </p>
            </div>
          </SpotlightCard>

          {/* Cell 4 (Span 8): Engineering Quality & Verification */}
          <SpotlightCard tone="light" className="ncg-bento-8" style={{ padding: '1.65rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', color: '#2563EB', display: 'grid', placeItems: 'center' }}>
                  <Code2 size={21} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>04 / ENGINEERING QUALITY</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#071A3A', marginBottom: '0.45rem' }}>Type-Safe Codebases &amp; Automated Verification</h3>
              <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Clean TypeScript architecture, strict lint gates, responsive browser testing, and accessible WCAG-conscious UI components.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {['Strict TypeScript', 'Automated API & UI Tests', 'WCAG AA Accessibility', 'Clean Git Releases'].map((item) => (
                <span key={item} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: '#0F172A' }}>
                  <CheckCircle2 size={15} color="#2563EB" /> {item}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Cell 5 (Span 6): Reliable Support */}
          <SpotlightCard tone="light" className="ncg-bento-6" style={{ padding: '1.65rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(13, 148, 136, 0.1)', color: '#0D9488', display: 'grid', placeItems: 'center' }}>
                <LifeBuoy size={21} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>05 / RELIABILITY</span>
            </div>
            <h3 style={{ fontSize: '1.16rem', color: '#071A3A', marginBottom: '0.4rem' }}>Reliable Post-Launch Support</h3>
            <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
              Direct access to the engineers who built your platform—for monitoring, patching, onboarding, and smooth operational continuity.
            </p>
          </SpotlightCard>

          {/* Cell 6 (Span 6): Long-Term Technology Partnership */}
          <SpotlightCard tone="light" className="ncg-bento-6" style={{ padding: '1.65rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(37, 99, 235, 0.1)', color: '#1D4ED8', display: 'grid', placeItems: 'center' }}>
                <Handshake size={21} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#64748B' }}>06 / PARTNERSHIP</span>
            </div>
            <h3 style={{ fontSize: '1.16rem', color: '#071A3A', marginBottom: '0.4rem' }}>Long-Term Technology Partnership</h3>
            <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
              Transparent milestones, clear documentation, and collaborative roadmaps designed to support your organization across every growth stage.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
