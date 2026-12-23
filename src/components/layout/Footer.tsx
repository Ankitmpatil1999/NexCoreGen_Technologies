import React from 'react';
import { Logo } from '../Logo';
import { ROUTES, SITE_CONFIG } from '../../config/site';

interface FooterProps {
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute, onScrollToSection }) => {
  return (
    <footer className="cd-footer">
      <div className="cd-wrap">
        <div className="cd-foot-grid">
          {/* Column 1: Brand Identity */}
          <div>
            <button
              type="button"
              onClick={() => {
                onNavigateRoute(ROUTES.HOME);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                marginBottom: '14px',
                display: 'inline-flex',
              }}
              aria-label="Return to top of NexCoreGen"
            >
              <Logo variant="dark" size="md" showTagline={false} />
            </button>
            <p style={{ maxWidth: '290px', lineHeight: 1.7 }}>
              {SITE_CONFIG.legalEntityName} — Software product development and custom IT engineering.{' '}
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4>Company</h4>
            <a href="#about" onClick={(e) => { e.preventDefault(); onScrollToSection('about'); }}>
              About Us
            </a>
            <a href="#services" onClick={(e) => { e.preventDefault(); onScrollToSection('services'); }}>
              Services
            </a>
            <a href="#portfolio" onClick={(e) => { e.preventDefault(); onScrollToSection('portfolio'); }}>
              Projects
            </a>
            <a href="#process" onClick={(e) => { e.preventDefault(); onScrollToSection('process'); }}>
              Process
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); onScrollToSection('faq'); }}>
              FAQ
            </a>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4>Products</h4>
            <a
              href={ROUTES.CAMPUSONE}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(ROUTES.CAMPUSONE);
              }}
            >
              CampusOne ERP
            </a>
            <a
              href={ROUTES.FITCORE}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(ROUTES.FITCORE);
              }}
            >
              FitCore OS
            </a>
            <a
              href={ROUTES.ADMISSIONZEN}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(ROUTES.ADMISSIONZEN);
              }}
            >
              AdmissionZen
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('portfolio');
              }}
            >
              BhishiPe
            </a>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div>
            <h4>Contact</h4>
            <a href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}>
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ wordBreak: 'break-word' }}>
              {SITE_CONFIG.contact.email}
            </a>
            <p>{SITE_CONFIG.location}</p>
          </div>
        </div>

        <div className="cd-monument" aria-hidden="true">
          NexCoreGen
        </div>

        <div className="cd-foot-legal">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}. All rights reserved.
          </span>
          <span style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="cd-foot-btn"
              style={{ fontSize: '0.8rem', lineHeight: 1.4 }}
              onClick={() => onNavigateRoute(ROUTES.PRIVACY)}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="cd-foot-btn"
              style={{ fontSize: '0.8rem', lineHeight: 1.4 }}
              onClick={() => onNavigateRoute(ROUTES.TERMS)}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              className="cd-foot-btn"
              style={{ fontSize: '0.8rem', lineHeight: 1.4, color: 'var(--cyan)', fontWeight: 600 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to Top &uarr;
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
};
