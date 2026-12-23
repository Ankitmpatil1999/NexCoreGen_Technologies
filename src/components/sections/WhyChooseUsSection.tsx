import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type LayerKey = '0' | '1' | '2' | 'all';

const PILLARS: { num: string; layer: LayerKey; title: string; desc: string }[] = [
  {
    num: '01',
    layer: '0',
    title: 'Product-Company Standards',
    desc: 'We maintain our own SaaS products, so we engineer every interface for effortless daily clarity.',
  },
  {
    num: '02',
    layer: '1',
    title: 'Security Built Into the Core',
    desc: 'Role-based permissions, backend IDOR isolation, security headers, and zero-drift integer ledgers.',
  },
  {
    num: '03',
    layer: '2',
    title: 'Multi-Tenant Scalability',
    desc: 'Modular architecture built to expand across branches, departments, and connected hardware.',
  },
  {
    num: '04',
    layer: 'all',
    title: 'Long-Term Engineering Partnership',
    desc: 'Direct senior engineering continuity from discovery through post-launch updates and support.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<LayerKey>('0');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="why-us" className="cd-chapter cd-chap-why">
      <div
        ref={ref}
        className={`cd-wrap reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <h2 className="cd-h2">
          Engineered with <em>discipline.</em>
        </h2>

        <div className="cd-why-split">
          <div className="cd-why-diagram">
            <svg
              viewBox="0 0 420 360"
              width="100%"
              fill="none"
              aria-label="Three-layer software architecture diagram"
            >
              <g
                className={`cd-iso-layer ${activeLayer !== 'all' && activeLayer !== '0' ? 'is-dim' : ''}`}
                onClick={() => setActiveLayer('0')}
              >
                <polygon
                  points="210,18 364,84 210,150 56,84"
                  fill="rgba(56,189,248,0.12)"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                <text
                  x="210"
                  y="88"
                  fill="#FFFFFF"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11.5"
                  textAnchor="middle"
                >
                  PRODUCT INTERFACE &amp; UX
                </text>
              </g>

              <g
                className={`cd-iso-layer ${activeLayer !== 'all' && activeLayer !== '1' ? 'is-dim' : ''}`}
                onClick={() => setActiveLayer('1')}
              >
                <polygon
                  points="210,114 364,180 210,246 56,180"
                  fill="rgba(37,99,235,0.14)"
                  stroke="#60A5FA"
                  strokeWidth="1.4"
                />
                <text
                  x="210"
                  y="184"
                  fill="#BFDBFE"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11.5"
                  textAnchor="middle"
                >
                  SECURITY, RBAC &amp; API CORE
                </text>
              </g>

              <g
                className={`cd-iso-layer ${activeLayer !== 'all' && activeLayer !== '2' ? 'is-dim' : ''}`}
                onClick={() => setActiveLayer('2')}
              >
                <polygon
                  points="210,210 364,276 210,342 56,276"
                  fill="rgba(16,185,129,0.11)"
                  stroke="#34D399"
                  strokeWidth="1.4"
                />
                <text
                  x="210"
                  y="280"
                  fill="#A7F3D0"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11.5"
                  textAnchor="middle"
                >
                  MULTI-TENANT DATA &amp; IOT
                </text>
              </g>
            </svg>
          </div>

          <div className="cd-why-list">
            {PILLARS.map((item) => {
              const isActive = activeLayer === item.layer;
              return (
                <button
                  key={item.num}
                  type="button"
                  className={`cd-why-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveLayer(item.layer)}
                  onClick={() => setActiveLayer(item.layer)}
                >
                  <b>{item.num}</b>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
