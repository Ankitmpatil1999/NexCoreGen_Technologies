import React from 'react';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ServiceCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-service ${className}`.trim()} style={style}>
    {children}
  </div>
);

export const FeatureCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-bento ${className}`.trim()} style={style}>
    {children}
  </div>
);

export const ProductCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-product ${className}`.trim()} style={style}>
    {children}
  </div>
);

export const CaseStudyCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-case-study ${className}`.trim()} style={style}>
    {children}
  </div>
);

export const CapabilityCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-capability ${className}`.trim()} style={style}>
    {children}
  </div>
);

export const DashboardPreviewCard: React.FC<BaseCardProps> = ({ children, className = '', style }) => (
  <div className={`card-dashboard ${className}`.trim()} style={style}>
    {children}
  </div>
);
