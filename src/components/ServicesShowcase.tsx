import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  FileText,
  Maximize2,
  PanelTop,
  Play,
  Share2,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  SERVICES,
  type PortfolioWork,
} from '../data/portfolio';
import './ServicesShowcase.css';

export interface ServicesShowcaseProps {
  onSelectWork: (work: PortfolioWork) => void;
  onRequestService: (serviceTitle: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'social-posts': Share2,
  'event-posters': Calendar,
  'youtube-thumbnails': Play,
  'linkedin-banners': PanelTop,
  'flyers-editorial': FileText,
  'company-logos': Sparkles,
};

export function ServicesShowcase({
  onSelectWork,
  onRequestService,
}: ServicesShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeServiceId, setActiveServiceId] = useState<string>(
    SERVICES[0]?.id ?? ''
  );

  const workById = useMemo(() => {
    const map = new Map<string, PortfolioWork>();
    for (const work of PORTFOLIO_WORKS) {
      map.set(work.id, work);
    }
    return map;
  }, []);

  const activeService =
    SERVICES.find((service) => service.id === activeServiceId) ?? SERVICES[0];

  const specimenWork =
    workById.get(activeService.specimenWorkId) ?? PORTFOLIO_WORKS[0];

  const handleRequestBrief = (serviceTitle: string) => {
    onRequestService(serviceTitle);
    window.requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  };

  return (
    <section id="services" className="section-block services-showcase">
      <div className="wrap">
        <div className="services-showcase__header">
          <h2 className="section-heading">
            Craft &amp; capabilities <em>for your brand</em>
          </h2>
          <p className="section-lead">
            Select or hover any discipline below to preview a live project
            specimen, expected deliverables, and typical studio turnaround.
          </p>
        </div>

        <div className="services-split">
          <div
            className="services-list"
            role="group"
            aria-label="Design and social media capabilities"
          >
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              const ServiceIcon = SERVICE_ICONS[service.id] ?? Sparkles;

              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`service-row${isActive ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  onFocus={() => setActiveServiceId(service.id)}
                  onClick={() => setActiveServiceId(service.id)}
                >
                  <span className="service-row__icon" aria-hidden="true">
                    <ServiceIcon size={17} strokeWidth={1.9} />
                  </span>

                  <span className="service-row__content">
                    <span className="service-row__title">{service.title}</span>
                    <span className="service-row__tagline">
                      {service.tagline}
                    </span>
                    <span className="service-row__turnaround">
                      <Clock size={13} aria-hidden="true" />
                      <span>{service.turnaround}</span>
                    </span>
                  </span>

                  <span className="service-row__arrow" aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="specimen-sticky">
            <div className="specimen-panel">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0.65, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0.5 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.14,
                    ease: EASE_CINEMATIC,
                  }}
                  className="specimen-panel__inner"
                >
                  <div className="specimen-stage">
                    <div
                      className={`specimen-frame specimen-frame--${specimenWork.aspect}`}
                    >
                      <img
                        src={specimenWork.image}
                        alt={specimenWork.alt}
                        className="specimen-frame__img"
                      />
                    </div>
                  </div>

                  <div className="specimen-panel__body">
                    <h3 className="specimen-panel__title">
                      {activeService.title}
                    </h3>

                    <div className="specimen-panel__meta">
                      <span className="specimen-panel__turnaround">
                        <Clock size={14} aria-hidden="true" />
                        <span>Turnaround: {activeService.turnaround}</span>
                      </span>
                      <span className="specimen-panel__ref">
                        Specimen: {specimenWork.title}
                      </span>
                    </div>

                    <p className="specimen-panel__desc">
                      {activeService.description}
                    </p>

                    <ul
                      className="specimen-deliverables"
                      aria-label="Included deliverables"
                    >
                      {activeService.deliverables.map((item) => (
                        <li key={item} className="specimen-deliverables__item">
                          <Check size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="specimen-panel__actions">
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => onSelectWork(specimenWork)}
                      >
                        <Maximize2 size={15} aria-hidden="true" />
                        <span>Inspect Full Plate</span>
                      </button>

                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleRequestBrief(activeService.title)}
                      >
                        <span>Start a {activeService.title} Brief</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
