import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="cd-chapter cd-chap-about">
      <div
        ref={ref}
        className={`cd-wrap cd-about-layout reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div>
          <h2 className="cd-h2">
            Built as a product company.
            <br />
            Trusted for <em>custom engineering.</em>
          </h2>
          <p className="cd-about-statement">
            From Nagpur, India, we design and engineer reliable software for daily institutional and
            commercial operations.
          </p>
          <div className="cd-about-facts">
            <div>
              <h3>Flagship Products</h3>
              <p>
                CampusOne ERP for schools and colleges, and FitCore OS for modern gyms and fitness
                clubs.
              </p>
            </div>
            <div>
              <h3>Custom Engineering</h3>
              <p>
                Web, mobile, backend APIs, and connected IoT systems scoped around your exact
                workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Architectural A + N Brand Monolith */}
        <div className="cd-brand-stage">
          <svg
            className="cd-brand-stage-svg"
            viewBox="0 0 300 300"
            fill="none"
            aria-label="NexCoreGen A and N orbital brand emblem"
          >
            <defs>
              <linearGradient id="cdAnRing" x1="30" y1="40" x2="270" y2="260">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <g className="cd-an-orbit-slow">
              <ellipse
                cx="150"
                cy="150"
                rx="122"
                ry="48"
                transform="rotate(-32 150 150)"
                stroke="url(#cdAnRing)"
                strokeWidth="1.6"
                opacity="0.65"
              />
              <circle cx="252" cy="84" r="3.8" fill="#38BDF8" />
            </g>
            <g className="cd-an-orbit-rev">
              <ellipse
                cx="150"
                cy="150"
                rx="122"
                ry="48"
                transform="rotate(32 150 150)"
                stroke="url(#cdAnRing)"
                strokeWidth="1.4"
                opacity="0.45"
              />
              <circle cx="50" cy="214" r="3.5" fill="#60A5FA" />
            </g>
            <polygon
              points="150,76 214,113 214,187 150,224 86,187 86,113"
              fill="#09152E"
              stroke="rgba(96,165,250,0.48)"
              strokeWidth="1.6"
            />
            <path
              d="M110 184 L131 118 L152 184 M118 162 H144"
              stroke="#FFFFFF"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M158 184 V118 L192 184 V118"
              stroke="#38BDF8"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="cd-brand-stage-foot">
            <span>NEXCOREGEN TECHNOLOGY</span>
            <span>NAGPUR, INDIA</span>
          </div>
        </div>
      </div>
    </section>
  );
};
