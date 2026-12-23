import React from 'react';
import { FAQ_ITEMS } from '../../data/faq';
import { Accordion } from '../ui';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="faq"
      className="section-light bg-soft-mesh-light ncg-pad-y"
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: 'clamp(2rem, 4.5vw, 4rem)',
            alignItems: 'start',
          }}
        >
          <div>
            <div className="ncg-eyebrow-light">
              <span className="ncg-eyebrow-dot" /> Frequently Asked Questions
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: '#071A3A', marginBottom: '0.75rem', lineHeight: 1.15 }}>
              Common Questions Before{' '}
              <span className="ncg-gradient-text-light">Starting a Project</span>
            </h2>
            <p style={{ color: '#475569', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
              Clear, direct answers on our engineering capabilities, product demos, scoping timelines, and ongoing support.
            </p>
          </div>

          <div>
            <Accordion items={FAQ_ITEMS} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
};
