import React from 'react';
import { Building2, Compass, Quote, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ABOUT_CONTENT, COMPANY_INFO } from '../data/companyData';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              {ABOUT_CONTENT.eyebrow} — {ABOUT_CONTENT.subtitle}
            </span>
            <h2 className="section-title">
              A Full-Spectrum Digital Agency Built for{' '}
              <span className="text-gradient">Modern Growth</span>
            </h2>
            <p className="section-subtitle">{ABOUT_CONTENT.whoWeAre}</p>
          </div>
        </Reveal>

        <div className="about__grid">
          <div className="about__narrative">
            <Reveal delay={0.05}>
              <article className="glass-card about__card">
                <div className="about__card-head">
                  <span className="about__icon">
                    <Compass size={20} />
                  </span>
                  <h3>Our Story</h3>
                </div>
                <p>{ABOUT_CONTENT.story}</p>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="glass-card about__card">
                <div className="about__card-head">
                  <span className="about__icon">
                    <Building2 size={20} />
                  </span>
                  <h3>Company Overview</h3>
                </div>
                <p>{ABOUT_CONTENT.overview}</p>
              </article>
            </Reveal>

            <Reveal delay={0.15}>
              <article className="glass-card about__mission">
                <div className="about__mission-head">
                  <span className="about__icon about__icon--cyan">
                    <Target size={20} />
                  </span>
                  <div>
                    <span className="about__mission-label">Our Mission</span>
                    <p className="about__mission-sub">Guiding Principle</p>
                  </div>
                </div>
                <blockquote className="about__quote">
                  <Quote size={22} className="about__quote-mark" aria-hidden="true" />
                  <span>&ldquo;{COMPANY_INFO.missionQuote}&rdquo;</span>
                </blockquote>
              </article>
            </Reveal>
          </div>

          {/* Co-Founders Column */}
          <div className="about__founders-wrap">
            <Reveal delay={0.12}>
              <div className="about__founders-header">
                <span className="about__founders-tag">
                  <Sparkles size={14} />
                  Leadership
                </span>
                <h3>Co-Founders</h3>
                <p>
                  Led by visionary entrepreneurs uniting strategic brand growth with
                  disciplined operational execution.
                </p>
              </div>
            </Reveal>

            <div className="about__founders-list">
              {ABOUT_CONTENT.founders.map((founder, idx) => (
                <Reveal key={founder.name} delay={0.16 + idx * 0.08}>
                  <article className="glass-card founder-card">
                    <div className="founder-card__top">
                      <div className="founder-card__monogram" aria-hidden="true">
                        <span>{founder.initials}</span>
                      </div>
                      <div className="founder-card__identity">
                        <span className="founder-card__badge">
                          <ShieldCheck size={13} />
                          Leadership
                        </span>
                        <h4 className="founder-card__name">{founder.name}</h4>
                        <p className="founder-card__role">{founder.role}</p>
                      </div>
                    </div>
                    <div className="founder-card__divider" />
                    <p className="founder-card__desc">{founder.description}</p>
                    <div className="founder-card__focus">
                      <span className="founder-card__focus-label">Core Focus</span>
                      <span className="founder-card__focus-val">{founder.focus}</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
