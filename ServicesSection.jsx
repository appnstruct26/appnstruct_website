import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Cpu,
  Globe,
  Smartphone,
  TrendingUp,
  X,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { CORE_SERVICES } from '../data/companyData';
import './ServicesSection.css';

const SERVICE_ICONS = {
  TrendingUp,
  Cpu,
  Smartphone,
  Globe,
  CalendarSparkles: CalendarDays,
};

export function ServicesSection({
  selectedService,
  onSelectService,
  onStartProjectForService,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && selectedService) {
        onSelectService(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService, onSelectService]);

  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              What We Do — Our Core Services
            </span>
            <h2 className="section-title">
              Five Specialized Pillars,{' '}
              <span className="text-gradient">One Unified Digital Engine</span>
            </h2>
            <p className="section-subtitle">
              From growth-driven marketing and custom business software to Android mobile
              apps, high-converting websites, and strategic events — explore how Appnstruct
              delivers end-to-end digital transformation.
            </p>
          </div>
        </Reveal>

        <div className="services__grid">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            const isFeatured = idx === 0;
            return (
              <Reveal
                key={service.id}
                delay={idx * 0.06}
                className={isFeatured ? 'services__item--wide' : ''}
              >
                <article
                  className={`glass-card service-card service-card--${service.accent} ${
                    isFeatured ? 'service-card--featured' : ''
                  }`}
                >
                  <div className="service-card__head">
                    <span className="service-card__icon">
                      <Icon size={22} />
                    </span>
                    <span className="service-card__num">{service.number}</span>
                  </div>

                  <div className="service-card__body">
                    <span className="service-card__tagline">{service.tagline}</span>
                    <h3 className="service-card__title">{service.title}</h3>
                    <p className="service-card__desc">{service.shortDescription}</p>

                    <ul className="service-card__list">
                      {service.deliverables.map((item) => (
                        <li key={item} className="service-card__list-item">
                          <CheckCircle2 size={15} className="service-card__check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-card__footer">
                    <button
                      type="button"
                      className="btn btn--ghost service-card__btn"
                      onClick={() => onSelectService(service)}
                    >
                      <span>Learn More</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="service-modal__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectService(null)}
          >
            <motion.div
              className="service-modal glass-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="service-modal__top">
                <div className="service-modal__badge-wrap">
                  <span className="service-modal__num">
                    Service {selectedService.number}
                  </span>
                  <span className="service-modal__tagline">
                    {selectedService.tagline}
                  </span>
                </div>
                <button
                  type="button"
                  className="service-modal__close"
                  aria-label="Close service details"
                  onClick={() => onSelectService(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <h3 id="service-modal-title" className="service-modal__title">
                {selectedService.title}
              </h3>
              <p className="service-modal__desc">
                {selectedService.extendedDescription}
              </p>

              <div className="service-modal__section">
                <h4>Key Capabilities &amp; Deliverables</h4>
                <ul className="service-modal__grid">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="service-modal__item">
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-modal__approach">
                <h4>Our Strategic Approach</h4>
                <p>{selectedService.approach}</p>
              </div>

              <div className="service-modal__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onStartProjectForService(selectedService)}
                >
                  <span>Inquire About {selectedService.title}</span>
                  <ArrowUpRight size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => onSelectService(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
