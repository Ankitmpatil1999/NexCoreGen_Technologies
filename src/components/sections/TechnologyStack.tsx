import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type TechCategory = 'all' | 'fe' | 'be' | 'mob' | 'db' | 'cloud';

const CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: 'all', label: 'All Layers' },
  { id: 'fe', label: 'Frontend' },
  { id: 'be', label: 'Backend' },
  { id: 'mob', label: 'Mobile' },
  { id: 'db', label: 'Database' },
  { id: 'cloud', label: 'Cloud & IoT' },
];

const ORBIT_CHIPS: {
  label: string;
  cat: Exclude<TechCategory, 'all'>;
  style: React.CSSProperties;
}[] = [
  { label: 'React • TypeScript', cat: 'fe', style: { top: '3%', left: '50%', transform: 'translateX(-50%)' } },
  { label: 'Angular • Tauri', cat: 'fe', style: { top: '18%', right: '2%' } },
  { label: 'Node.js • Python', cat: 'be', style: { top: '46%', right: '-2%' } },
  { label: 'Express • BullMQ', cat: 'be', style: { bottom: '18%', right: '2%' } },
  { label: 'PostgreSQL • MongoDB', cat: 'db', style: { bottom: '3%', left: '50%', transform: 'translateX(-50%)' } },
  { label: 'React Native', cat: 'mob', style: { bottom: '18%', left: '2%' } },
  { label: 'Docker • Vercel', cat: 'cloud', style: { top: '46%', left: '-2%' } },
  { label: 'ESP32 MQTT IoT', cat: 'cloud', style: { top: '18%', left: '2%' } },
];

export const TechnologyStack: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<TechCategory>('all');
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="tech" className="cd-chapter cd-chap-tech">
      <div
        ref={ref}
        className={`cd-wrap cd-tech-split reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div>
          <h2 className="cd-h2">
            Built on <em>proven</em> technology.
          </h2>
          <p className="cd-lead">
            Select a layer to inspect the stack powering NexCoreGen web, mobile, cloud API, and IoT
            systems.
          </p>
          <div className="cd-tech-cats" role="tablist" aria-label="Technology layers">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCat === cat.id}
                className={`cd-t-cat ${selectedCat === cat.id ? 'on' : ''}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="cd-orbit-arena" aria-label="NexCoreGen technology stack diagram">
          <div className="cd-o-ring cd-o-r1" aria-hidden="true" />
          <div className="cd-o-ring cd-o-r2" aria-hidden="true" />
          <div className="cd-o-core">
            NexCoreGen
            <br />
            Stack
          </div>
          {ORBIT_CHIPS.map((chip) => {
            const match = selectedCat === 'all' || chip.cat === selectedCat;
            const hi = selectedCat !== 'all' && match;
            return (
              <span
                key={chip.label}
                className={`cd-o-chip ${!match ? 'is-dim' : ''} ${hi ? 'is-hi' : ''}`}
                style={chip.style}
              >
                {chip.label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
