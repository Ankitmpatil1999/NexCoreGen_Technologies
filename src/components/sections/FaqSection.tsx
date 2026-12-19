import React from 'react';
import { FAQ_ITEMS } from '../../data/faq';
import { Accordion } from '../ui';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="faq"
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--bg-white)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
          }}
        >
          <div>
            <div
              style={{
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: 'var(--text-label)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              Frequently Asked Questions
            </div>
            <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
              Common Questions Before Starting a Project
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
              Clear answers about our engineering services, product demos, scoping process, and post-launch support.
            </p>
          </div>

          <div>
            <Accordion items={FAQ_ITEMS} />
          </div>
        </div>
      </div>
    </section>
  );
};
