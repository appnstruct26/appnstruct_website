import React from 'react';
import { Layers, Rocket, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { WHY_CHOOSE_ITEMS } from '../data/companyData';
import './WhyChooseSection.css';

const EDGE_ICONS = {
  Layers,
  Sparkles,
  Rocket,
  SlidersHorizontal,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose-us" className="section section--alt why-choose">
      <div className="container">
        <Reveal>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Our Competitive Edge
            </span>
            <h2 className="section-title">
              Why Choose <span className="text-gradient">APPNSTRUCT?</span>
            </h2>
            <p className="section-subtitle">
              We bridge creative brand growth and modern software engineering in an agile,
              transparent partnership built around your business stage.
            </p>
          </div>
        </Reveal>

        <div className="why-choose__grid">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = EDGE_ICONS[item.iconName] || Layers;
            return (
              <Reveal key={item.title} delay={idx * 0.08}>
                <article className="glass-card why-card">
                  <div className="why-card__header">
                    <span className="why-card__icon">
                      <Icon size={22} />
                    </span>
                    <span className="why-card__num">{item.number}</span>
                  </div>
                  <h3 className="why-card__title">{item.title}</h3>
                  <p className="why-card__desc">{item.description}</p>
                  <div className="why-card__bar" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
