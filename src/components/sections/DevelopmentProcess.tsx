import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const PROCESS_STAGES = [
  {
    num: '01',
    name: 'Discovery',
    title: '01 — Discovery',
    desc: 'We understand your workflows, operational bottlenecks, and goals before writing code.',
    output: 'Scope & Requirements Brief',
  },
  {
    num: '02',
    name: 'Planning',
    title: '02 — Planning',
    desc: 'System architecture, tenant boundaries, API contracts, and sprint milestones.',
    output: 'Technical Blueprint',
  },
  {
    num: '03',
    name: 'Design',
    title: '03 — Design',
    desc: 'Clean visual language, component systems, and interactive prototypes.',
    output: 'Interactive Prototype',
  },
  {
    num: '04',
    name: 'Development',
    title: '04 — Development',
    desc: 'Type-safe frontend, backend APIs, mobile apps, and hardware integrations.',
    output: 'Production Codebase',
  },
  {
    num: '05',
    name: 'Testing',
    title: '05 — Testing',
    desc: 'Automated unit, security, accessibility, and responsive verification.',
    output: 'Verified QA Release',
  },
  {
    num: '06',
    name: 'Deployment',
    title: '06 — Deployment',
    desc: 'Zero-downtime cloud rollout, security headers, SSL setup, and onboarding.',
    output: 'Live Production Launch',
  },
  {
    num: '07',
    name: 'Support',
    title: '07 — Support',
    desc: 'Ongoing monitoring, security updates, and iterative feature upgrades.',
    output: 'Ongoing Engineering Partnership',
  },
];

export const DevelopmentProcess: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const stage = PROCESS_STAGES[activeIdx] || PROCESS_STAGES[0];

  return (
    <section id="process" className="cd-chapter cd-chap-process">
      <div
        ref={ref}
        className={`cd-wrap reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <h2 className="cd-h2">
          From idea to <em>lasting software.</em>
        </h2>

        <div className="cd-proc-rail" role="tablist" aria-label="Software development process stages">
          <div className="cd-proc-line" aria-hidden="true">
            <div
              className="cd-proc-fill"
              style={{ transform: `scaleX(${Math.max(0.08, activeIdx / (PROCESS_STAGES.length - 1))})` }}
            />
          </div>

          {PROCESS_STAGES.map((item, idx) => (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`cd-proc-btn ${idx === activeIdx ? 'on' : ''} ${idx < activeIdx ? 'done' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="cd-proc-circle">{item.num}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="cd-proc-detail" role="tabpanel" aria-live="polite">
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.45rem',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '6px',
              }}
            >
              {stage.title}
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', maxWidth: '620px' }}>
              {stage.desc}
            </p>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--emerald-soft)',
              padding: '9px 16px',
              borderRadius: '999px',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(52,211,153,0.28)',
            }}
          >
            Output: {stage.output}
          </div>
        </div>
      </div>
    </section>
  );
};
