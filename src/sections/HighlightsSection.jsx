import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Award, Briefcase, Layers, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { COMPANY_HIGHLIGHTS } from '../data/companyData';
import './HighlightsSection.css';

const STAT_ICONS = {
  team: Users,
  services: Layers,
  sectors: Briefcase,
  brand: Award,
};

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="highlight-card__value">
      {displayValue}
      {suffix}
    </span>
  );
}

export function HighlightsSection() {
  return (
    <section className="section section--alt highlights" aria-label="Company Highlights">
      <div className="container">
        <Reveal>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Company Highlights
            </span>
            <h2 className="section-title">
              Built on <span className="text-gradient">Focus & Capability</span>
            </h2>
            <p className="section-subtitle">
              A multidisciplinary digital agency structured to unify strategy, technology,
              and brand growth under a single accountable partner.
            </p>
          </div>
        </Reveal>

        <div className="highlights__grid">
          {COMPANY_HIGHLIGHTS.map((item, idx) => {
            const Icon = STAT_ICONS[item.id] || Layers;
            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="glass-card highlight-card">
                  <div className="highlight-card__top">
                    <span className="highlight-card__icon">
                      <Icon size={22} />
                    </span>
                    <span className="highlight-card__index">0{idx + 1}</span>
                  </div>
                  <div className="highlight-card__number-wrap">
                    <AnimatedCounter value={item.value} suffix={item.suffix} />
                  </div>
                  <h3 className="highlight-card__label">{item.label}</h3>
                  <p className="highlight-card__detail">{item.detail}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
