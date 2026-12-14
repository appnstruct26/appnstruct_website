import React from 'react';
import { ExternalLink, Globe, MapPin } from 'lucide-react';
import logoImg from '../assets/appnstruct-logo.jpg';
import { COMPANY_INFO, CORE_SERVICES, NAV_LINKS } from '../data/companyData';
import './Footer.css';

export function Footer({ onNavigate, onSelectService }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand-col">
            <a
              href="#home"
              className="footer__logo-link"
              aria-label={`${COMPANY_INFO.brandName} Back to top`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <span className="brand-logo-frame brand-logo-frame--footer">
                <img
                  src={logoImg}
                  alt="APPNSTRUCT Digital Solutions Official Logo"
                  className="brand-logo-img"
                />
              </span>
            </a>

            <p className="footer__tagline">{COMPANY_INFO.tagline}</p>
            <p className="footer__desc">
              A full-spectrum digital solutions agency based in Coimbatore, empowering
              businesses across industries with marketing, software engineering, mobile
              applications, websites, and strategic events.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Navigation</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Core Services</h4>
            <ul className="footer__links">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services');
                      onSelectService(service);
                    }}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Website Column */}
          <div className="footer__col">
            <h4 className="footer__heading">Office &amp; Website</h4>
            <div className="footer__info-block">
              <div className="footer__info-row">
                <MapPin size={16} className="footer__info-icon" />
                <address className="footer__address">
                  {COMPANY_INFO.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
              <div className="footer__info-row">
                <Globe size={16} className="footer__info-icon" />
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__website"
                >
                  <span>{COMPANY_INFO.websiteDisplay}</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.brandName}.{' '}
            {COMPANY_INFO.locationShort}. All Rights Reserved.
          </p>
          <p className="footer__brand-note">{COMPANY_INFO.fullTitle}</p>
        </div>
      </div>
    </footer>
  );
}
