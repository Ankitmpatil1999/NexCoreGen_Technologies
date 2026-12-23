import React from 'react';
import { GraduationCap, Landmark, BookOpen, Dumbbell, Building2 } from 'lucide-react';

/* Industries our products and services are engineered for (not a fake client list). */
const INDUSTRIES = [
  { icon: GraduationCap, label: 'Schools' },
  { icon: Landmark, label: 'Colleges' },
  { icon: BookOpen, label: 'Training Institutes' },
  { icon: Dumbbell, label: 'Fitness & Wellness' },
  { icon: Building2, label: 'Businesses' },
];

export const IndustriesStrip: React.FC = () => (
  <section
    id="industries"
    className="section-dark"
    aria-labelledby="industries-heading"
    style={{
      padding: '0 0 clamp(2.5rem, 4vw, 3.5rem)',
      borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
    }}
  >
    <div className="container">
      <div className="industries-card">
        <h2 id="industries-heading" className="industries-heading">
          Engineered for Educational Institutions &amp; Growing Businesses
        </h2>
        <ul className="industries-list">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="industry-item">
                <span className="industry-icon">
                  <Icon size={21} />
                </span>
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);
