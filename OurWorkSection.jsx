import React from 'react';
import { Reveal } from '../components/Reveal';
import { WorkCard } from '../components/WorkCard';
import { WORK_PRODUCTS } from '../data/workData';
import './OurWorkSection.css';

export function OurWorkSection() {
  return (
    <section id="our-work" className="section our-work">
      <div className="container">
        <Reveal>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Our Work
            </span>
            <h2 className="section-title">
              Products &amp; Brands{' '}
              <span className="text-gradient">Associated With APPNSTRUCT</span>
            </h2>
            <p className="section-subtitle">
              Explore the brands and digital storefronts featured in our portfolio.
            </p>
          </div>
        </Reveal>

        <div className="our-work__grid">
          {WORK_PRODUCTS.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <WorkCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
