import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Building2,
  CloudCog,
  Handshake,
  TabletSmartphone,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ROADMAP_ITEMS } from '../data/companyData';
import './RoadmapSection.css';

const ROADMAP_ICONS = {
  CloudCog,
  Bot,
  TabletSmartphone,
  Building2,
  Handshake,
};

export function RoadmapSection() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <section id="roadmap" className="section roadmap">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              The Road Ahead — Future Expansion Plans
            </span>
            <h2 className="section-title">
              Scaling Toward{' '}
              <span className="text-gradient">Next-Generation Capabilities</span>
            </h2>
            <p className="section-subtitle">
              Our strategic roadmap outlines how Appnstruct is expanding across SaaS
              platforms, AI-enabled marketing, cross-platform mobile ecosystems,
              enterprise campaigns, and global technology alliances.
            </p>
          </div>
        </Reveal>

        <div className="roadmap__layout">
          <div className="roadmap__timeline" role="list" aria-label="Future Expansion Roadmap">
            <div className="roadmap__rail" aria-hidden="true">
              <motion.div
                className="roadmap__rail-progress"
                animate={{
                  height: `${((activePhase + 1) / ROADMAP_ITEMS.length) * 100}%`,
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {ROADMAP_ITEMS.map((item, idx) => {
              const Icon = ROADMAP_ICONS[item.iconName] || CloudCog;
              const isActive = activePhase === idx;
              return (
                <Reveal key={item.phase} delay={idx * 0.07}>
                  <button
                    type="button"
                    role="listitem"
                    className={`glass-card roadmap-node ${
                      isActive ? 'roadmap-node--active' : ''
                    }`}
                    onClick={() => setActivePhase(idx)}
                    aria-pressed={isActive}
                  >
                    <div className="roadmap-node__marker" aria-hidden="true">
                      <span>{item.phase}</span>
                    </div>

                    <div className="roadmap-node__content">
                      <div className="roadmap-node__meta">
                        <span className="roadmap-node__category">{item.category}</span>
                        <span className="roadmap-node__phase-tag">Phase {item.phase}</span>
                      </div>
                      <h3 className="roadmap-node__title">{item.title}</h3>
                      <p className="roadmap-node__desc">{item.description}</p>
                    </div>

                    <span className="roadmap-node__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive Focus Spotlight */}
          <Reveal delay={0.14}>
            <aside className="glass-card roadmap__spotlight" aria-live="polite">
              <div className="roadmap__spotlight-top">
                <span className="roadmap__spotlight-code">
                  EXPANSION VECTOR // {ROADMAP_ITEMS[activePhase].phase}
                </span>
                <span className="roadmap__spotlight-pill">
                  {ROADMAP_ITEMS[activePhase].category}
                </span>
              </div>

              <motion.div
                key={ROADMAP_ITEMS[activePhase].phase}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="roadmap__spotlight-icon">
                  {(() => {
                    const ActiveIcon =
                      ROADMAP_ICONS[ROADMAP_ITEMS[activePhase].iconName] || CloudCog;
                    return <ActiveIcon size={28} />;
                  })()}
                </div>

                <h3 className="roadmap__spotlight-title">
                  {ROADMAP_ITEMS[activePhase].title}
                </h3>
                <p className="roadmap__spotlight-desc">
                  {ROADMAP_ITEMS[activePhase].description}
                </p>
              </motion.div>

              <div className="roadmap__spotlight-steps">
                {ROADMAP_ITEMS.map((step, idx) => (
                  <button
                    key={step.phase}
                    type="button"
                    className={`roadmap__step-dot ${
                      activePhase === idx ? 'roadmap__step-dot--active' : ''
                    }`}
                    aria-label={`Select Phase ${step.phase}: ${step.title}`}
                    onClick={() => setActivePhase(idx)}
                  >
                    {step.phase}
                  </button>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
