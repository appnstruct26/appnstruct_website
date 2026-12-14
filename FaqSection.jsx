import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, Minus, Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { FAQ_ITEMS } from '../data/companyData';
import './FaqSection.css';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="section section--alt faq">
      <div className="container">
        <div className="faq__layout">
          <Reveal>
            <div className="faq__intro">
              <span className="section-eyebrow">
                <span className="section-eyebrow-dot" />
                Got Questions?
              </span>
              <h2 className="section-title">
                Frequently Asked{' '}
                <span className="text-gradient">Questions</span>
              </h2>
              <p className="section-subtitle">
                Clear answers about our services, customized engagement models, startup
                support, and how to begin working with Appnstruct.
              </p>
              <div className="glass-card faq__note">
                <HelpCircle size={20} className="faq__note-icon" />
                <p>
                  Have a specific project scope in mind? Share your requirements in the
                  Contact section below to start a tailored conversation.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="faq__list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;
              return (
                <Reveal key={item.question} delay={idx * 0.06}>
                  <div
                    className={`glass-card faq-item ${
                      isOpen ? 'faq-item--open' : ''
                    }`}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                    >
                      <span className="faq-item__question">{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="faq-item__collapse"
                        >
                          <div className="faq-item__answer-wrap">
                            <p className="faq-item__answer">{item.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
