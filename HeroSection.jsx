import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Globe,
  MapPin,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '../data/companyData';
import './HeroSection.css';

const PILLAR_ICONS = {
  TrendingUp,
  Cpu,
  Smartphone,
  Globe,
  CalendarSparkles: Sparkles,
};

export function HeroSection({ onNavigate, onSelectService }) {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 90]);
  const orbY = useTransform(scrollY, [0, 600], [0, -60]);

  return (
    <section id="home" className="hero">
      {/* Subtle Parallax Background Layers */}
      <motion.div className="hero__backdrop" style={{ y: bgY }} aria-hidden="true">
        <div className="bg-tech-grid" />
        <div className="hero__glow hero__glow--blue" />
        <div className="hero__glow hero__glow--cyan" />
        <div className="hero__glow hero__glow--purple" />
      </motion.div>

      <motion.div className="hero__orbit" style={{ y: orbY }} aria-hidden="true">
        <div className="hero__orbit-ring hero__orbit-ring--outer" />
        <div className="hero__orbit-ring hero__orbit-ring--inner" />
      </motion.div>

      <div className="container hero__container">
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero__badge-pulse" />
            <span className="hero__badge-brand">{COMPANY_INFO.fullTitle}</span>
            <span className="hero__badge-sep">•</span>
            <span className="hero__badge-location">
              <MapPin size={13} />
              {COMPANY_INFO.locationShort}
            </span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            Transforming Businesses Through{' '}
            <span className="text-gradient">Digital Innovation</span>
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            APPNSTRUCT is a full-spectrum digital agency built to accelerate business growth
            in the modern era — uniting data-backed marketing, custom software engineering,
            sleek mobile apps, high-converting websites, and strategic event experiences under
            one unified brand.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#services"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
            >
              <span>Explore Our Services</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="btn btn--secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              <span>Contact Us</span>
            </a>
          </motion.div>

          <motion.div
            className="hero__meta-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
          >
            <div className="hero__meta-item">
              <span className="hero__meta-label">Headquarters</span>
              <span className="hero__meta-value">Coimbatore, Tamil Nadu</span>
            </div>
            <div className="hero__meta-divider" />
            <div className="hero__meta-item">
              <span className="hero__meta-label">Capabilities</span>
              <span className="hero__meta-value">Marketing • Software • Mobile • Web • Events</span>
            </div>
          </motion.div>
        </div>

        {/* Futuristic Digital Solutions Matrix Panel */}
        <motion.aside
          className="hero__panel glass-card"
          aria-label="Appnstruct Core Capabilities Matrix"
          initial={{ opacity: 0, x: 28, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__panel-header">
            <div className="hero__panel-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="hero__panel-code">APPNSTRUCT // ECOSYSTEM</span>
          </div>

          <div className="hero__panel-subhead">
            <p className="hero__panel-quote">
              &ldquo;{COMPANY_INFO.missionQuote}&rdquo;
            </p>
          </div>

          <div className="hero__pillars">
            {CORE_SERVICES.map((service) => {
              const Icon = PILLAR_ICONS[service.iconName] || Globe;
              return (
                <button
                  key={service.id}
                  type="button"
                  className="hero__pillar-row"
                  onClick={() => {
                    onNavigate('services');
                    onSelectService(service);
                  }}
                >
                  <span className="hero__pillar-num">{service.number}</span>
                  <span className="hero__pillar-icon">
                    <Icon size={17} />
                  </span>
                  <span className="hero__pillar-text">
                    <span className="hero__pillar-title">{service.title}</span>
                    <span className="hero__pillar-tag">{service.tagline}</span>
                  </span>
                  <ChevronRight size={16} className="hero__pillar-arrow" />
                </button>
              );
            })}
          </div>

          <div className="hero__panel-footer">
            <span>{COMPANY_INFO.websiteDisplay}</span>
            <span>5 Core Pillars</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
