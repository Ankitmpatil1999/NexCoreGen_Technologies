import React from 'react';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { Logo } from '../Logo';
import { ROUTES, SITE_CONFIG } from '../../config/site';
import { SERVICES_DATA } from '../../data/services';

interface FooterProps {
  onNavigateRoute: (route: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const footerLinkStyle: React.CSSProperties = {
  color: '#CBD5E1',
  textDecoration: 'none',
  fontSize: '0.86rem',
  lineHeight: 1.6,
  transition: 'color 150ms ease',
};

const footerHeadingStyle: React.CSSProperties = {
  color: '#FFFFFF',
  fontSize: '0.82rem',
  fontWeight: 700,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  marginBottom: '0.9rem',
};

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute, onScrollToSection }) => {
  return (
    <footer
      style={{
        background: '#030816',
        borderTop: '1px solid rgba(56, 189, 248, 0.16)',
        color: '#CBD5E1',
        padding: '4rem 0 2rem 0',
      }}
    >
      <div className="container">
        <div className="corporate-footer-grid" style={{ paddingBottom: '2.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          {/* Column 1: Brand Identity */}
          <div>
            <div
              onClick={() => {
                onNavigateRoute(ROUTES.HOME);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ display: 'inline-flex', cursor: 'pointer', marginBottom: '0.9rem' }}
            >
              <Logo variant="dark" size="md" />
            </div>
            <p style={{ fontSize: '0.86rem', color: '#94A3B8', lineHeight: 1.65, maxWidth: '300px', marginBottom: '1.1rem' }}>
              Software product development and custom IT engineering company building scalable enterprise platforms,
              higher education ERPs, and connected IoT systems.
            </p>
            <div style={{ fontSize: '0.78rem', color: '#38BDF8', fontWeight: 600 }}>
              {SITE_CONFIG.tagline} • Live Since {SITE_CONFIG.establishedDate}
            </div>
            {/* Render social links only when verified URLs are configured */}
            {SITE_CONFIG.socialLinks.length > 0 && (
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                {SITE_CONFIG.socialLinks.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    style={footerLinkStyle}
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Company Navigation */}
          <div>
            <div style={footerHeadingStyle}>Company</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="#home" onClick={(e) => { e.preventDefault(); onScrollToSection('home'); }} style={footerLinkStyle}>Home</a>
              <a href="#about" onClick={(e) => { e.preventDefault(); onScrollToSection('about'); }} style={footerLinkStyle}>About Us</a>
              <a href="#portfolio" onClick={(e) => { e.preventDefault(); onScrollToSection('portfolio'); }} style={footerLinkStyle}>Portfolio</a>
              <a href="#process" onClick={(e) => { e.preventDefault(); onScrollToSection('process'); }} style={footerLinkStyle}>Development Process</a>
              <a href="#faq" onClick={(e) => { e.preventDefault(); onScrollToSection('faq'); }} style={footerLinkStyle}>FAQ</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); onScrollToSection('contact'); }} style={footerLinkStyle}>Contact</a>
            </div>
          </div>

          {/* Column 3: Products & Services */}
          <div>
            <div style={footerHeadingStyle}>Products &amp; Services</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href={ROUTES.CAMPUSONE} onClick={(e) => { e.preventDefault(); onNavigateRoute(ROUTES.CAMPUSONE); }} style={{ ...footerLinkStyle, color: '#93C5FD', fontWeight: 600 }}>
                CampusOne ERP
              </a>
              <a href={ROUTES.FITCORE} onClick={(e) => { e.preventDefault(); onNavigateRoute(ROUTES.FITCORE); }} style={{ ...footerLinkStyle, color: '#86EFAC', fontWeight: 600 }}>
                FitCore OS
              </a>
              <a href={ROUTES.ADMISSIONZEN} onClick={(e) => { e.preventDefault(); onNavigateRoute(ROUTES.ADMISSIONZEN); }} style={{ ...footerLinkStyle, color: '#FDE68A', fontWeight: 600 }}>
                AdmissionZen (Client Project)
              </a>
              {SERVICES_DATA.slice(0, 3).map((srv) => (
                <a
                  key={srv.id}
                  href="#services"
                  onClick={(e) => { e.preventDefault(); onScrollToSection('services'); }}
                  style={footerLinkStyle}
                >
                  {srv.title}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <div style={footerHeadingStyle}>Contact</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.86rem' }}>
              <a
                href={`tel:+${SITE_CONFIG.contact.phoneDigits}`}
                style={{ ...footerLinkStyle, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Phone size={15} color="#00D2FF" /> {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                style={{ ...footerLinkStyle, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', wordBreak: 'break-all' }}
              >
                <Mail size={15} color="#00D2FF" style={{ flexShrink: 0 }} /> {SITE_CONFIG.contact.email}
              </a>
              <div style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.5rem', color: '#94A3B8', lineHeight: 1.55 }}>
                <MapPin size={15} color="#22D3EE" style={{ flexShrink: 0, marginTop: '3px' }} /> {SITE_CONFIG.location}
              </div>
            </div>
          </div>
        </div>

        {/* Registered Company Details */}
        <div className="footer-legal-strip" aria-label="Registered company details">
          <span className="footer-legal-name">{SITE_CONFIG.legalEntityName}</span>
          {SITE_CONFIG.cin && (
            <span>
              CIN: <span className="footer-legal-mono">{SITE_CONFIG.cin}</span>
            </span>
          )}
          <span>Registered Office: {SITE_CONFIG.registeredAddress}</span>
        </div>

        {/* Bottom Legal Bar */}
        <div
          className="footer-bottom-row"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.5rem',
            fontSize: '0.8rem',
            color: '#94A3B8',
          }}
        >
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.legalEntityName}. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onNavigateRoute(ROUTES.PRIVACY)}
              style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigateRoute(ROUTES.TERMS)}
              style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                background: 'none',
                border: 'none',
                color: '#38BDF8',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.8rem',
                padding: 0,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              Back to Top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
