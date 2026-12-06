import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Quote } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/portfolio';
import './TestimonialsAndFaq.css';

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function TestimonialsAndFaq() {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQS[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <section id="testimonials" className="section-block testimonials-section">
        <div className="wrap">
          <div className="testimonials-header">
            <h2 className="section-heading">
              Proof that <em>design changes everything</em>
            </h2>
            <p className="section-lead">
              Feedback from founders, college fest organizers, and creators
              partnering across social campaigns, posters, and YouTube identity.
            </p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item, index) => (
              <motion.figure
                key={item.id}
                initial={
                  prefersReducedMotion ? false : { opacity: 0.94, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: EASE_CINEMATIC,
                }}
                className={`testimonial-card${
                  index === 1 ? ' testimonial-card--stagger' : ''
                }`}
              >
                <span className="testimonial-card__quote-icon" aria-hidden="true">
                  <Quote size={22} />
                </span>

                <blockquote className="testimonial-card__quote">
                  {item.quote}
                </blockquote>

                <figcaption className="testimonial-card__author">
                  <span
                    className="testimonial-card__avatar"
                    aria-hidden="true"
                  >
                    {item.initial}
                  </span>
                  <div className="testimonial-card__byline">
                    <span className="testimonial-card__name">{item.author}</span>
                    <span className="testimonial-card__role">{item.role}</span>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section-block faq-section">
        <div className="wrap faq-layout">
          <div className="faq-sticky">
            <h2 className="section-heading">
              Frequently asked <em>questions</em>
            </h2>
            <p className="section-lead faq-lead">
              Clear answers on turnaround speed, Adobe Photoshop &amp; Canva
              deliverables, revision rounds, and ongoing social retainers.
            </p>
            <a href="#contact" className="btn-primary faq-cta">
              <span>Let&apos;s Connect</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="faq-accordion">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const buttonId = `faq-button-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="faq-trigger"
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <span className="faq-trigger__question">
                      {faq.question}
                    </span>
                    <motion.span
                      className="faq-trigger__icon"
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: EASE_CINEMATIC,
                      }}
                    >
                      <ChevronDown size={19} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.28,
                          ease: EASE_CINEMATIC,
                        }}
                        className="faq-panel"
                      >
                        <p className="faq-panel__answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
