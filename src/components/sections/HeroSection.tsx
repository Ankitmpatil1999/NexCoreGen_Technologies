import React from 'react';
import { NexusCore3DCanvas } from '../visuals/NexusCore3DCanvas';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreProducts: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartProject,
  onExploreProducts,
}) => {
  return (
    <section id="home" className="cd-hero">
      <div className="cd-wrap cd-hero-grid">
        <div>
          <div className="cd-eyebrow">Software Products &bull; Custom Engineering</div>
          <h1>
            <span className="cd-word-wrap">
              <span className="cd-word-in" style={{ animationDelay: '40ms' }}>
                Engineering
              </span>
            </span>{' '}
            <span className="cd-word-wrap">
              <span className="cd-word-in" style={{ animationDelay: '110ms' }}>
                software
              </span>
            </span>{' '}
            <span className="cd-word-wrap">
              <span className="cd-word-in" style={{ animationDelay: '180ms' }}>
                that
              </span>
            </span>{' '}
            <span className="cd-word-wrap">
              <span className="cd-word-in" style={{ animationDelay: '250ms' }}>
                <em>moves</em>
              </span>
            </span>{' '}
            <span className="cd-word-wrap">
              <span className="cd-word-in" style={{ animationDelay: '320ms' }}>
                <em>industries.</em>
              </span>
            </span>
          </h1>
          <p className="cd-hero-lead">
            NexCoreGen develops enterprise SaaS products and custom software platforms for schools,
            colleges, fitness clubs, and growing organizations.
          </p>
          <div className="cd-cta-row">
            <button
              type="button"
              className="cd-btn-main"
              onClick={onExploreProducts}
            >
              Explore Products &rarr;
            </button>
            <button
              type="button"
              className="cd-btn-subtle"
              onClick={onStartProject}
            >
              Start a Project
            </button>
          </div>
        </div>

        <NexusCore3DCanvas />
      </div>
    </section>
  );
};
