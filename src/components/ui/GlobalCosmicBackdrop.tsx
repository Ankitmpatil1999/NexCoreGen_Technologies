import React from 'react';
import { StarsBackground } from './StarsBackground';
import { ShootingStars } from './ShootingStars';

/**
 * Persistent full-viewport cosmic starfield + dual shooting-star backdrop
 * rendered once behind every route (Homepage, Product pages, Legal pages, 404).
 * Automatically respects prefers-reduced-motion, DPR caps, and tab visibility.
 */
export const GlobalCosmicBackdrop: React.FC = () => {
  return (
    <div className="global-cosmic-backdrop" aria-hidden="true">
      <div className="global-cosmic-nebula" />
      <StarsBackground
        starDensity={0.00017}
        allStarsTwinkle={true}
        minTwinkleSpeed={0.65}
        maxTwinkleSpeed={1.55}
      />
      <ShootingStars
        starColor="#22D3EE"
        trailColor="#2563EB"
        minSpeed={13}
        maxSpeed={26}
        minDelay={1100}
        maxDelay={3000}
        starWidth={16}
        starHeight={1.8}
      />
      <ShootingStars
        starColor="#7DD3FC"
        trailColor="#6366F1"
        minSpeed={10}
        maxSpeed={22}
        minDelay={2400}
        maxDelay={4800}
        starWidth={12}
        starHeight={1.4}
      />
    </div>
  );
};
