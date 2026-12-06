import { useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Layers, Maximize2, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  RESUME_PROJECTS,
  WORK_CATEGORIES,
  type PortfolioWork,
  type WorkCategory,
} from '../data/portfolio';
import './SelectedWork.css';

export interface SelectedWorkProps {
  activeCategory: WorkCategory;
  onCategoryChange: (c: WorkCategory) => void;
  onSelectWork: (work: PortfolioWork) => void;
  onRequestCommission?: (serviceTitle: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function SelectedWork({
  activeCategory,
  onCategoryChange,
  onSelectWork,
  onRequestCommission,
}: SelectedWorkProps) {
  const prefersReducedMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts: Record<WorkCategory, number> = {
      all: PORTFOLIO_WORKS.length,
      social: 0,
      events: 0,
      'thumbnails-banners': 0,
      logos: 0,
    };

    for (const work of PORTFOLIO_WORKS) {
      counts[work.category] += 1;
    }

    return counts;
  }, []);

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'all') {
      return PORTFOLIO_WORKS;
    }
    return PORTFOLIO_WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const workById = useMemo(() => {
    const map = new Map<string, PortfolioWork>();
    for (const work of PORTFOLIO_WORKS) {
      map.set(work.id, work);
    }
    return map;
  }, []);

  return (
    <section id="work" className="section-block selected-work">
      <div className="wrap">
        <div className="selected-work__header">
          <div className="selected-work__intro">
            <h2 className="section-heading">
              Selected works, <em>by discipline</em>
            </h2>
            <p className="section-lead">
              Curated posters, high-CTR thumbnails, brand emblems, and social
              campaigns produced across agency retainers and 100+ freelance
              commissions.
            </p>
          </div>

          <div
            className="work-filters"
            role="group"
            aria-label="Filter portfolio works by discipline"
          >
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`work-filter-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => onCategoryChange(category.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="work-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.36, ease: EASE_CINEMATIC }
                      }
                    />
                  )}
                  <span className="work-filter-btn__text">
                    <span>{category.label}</span>
                    <span className="work-filter-btn__count tabular-nums">
                      {categoryCounts[category.id]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className={`work-grid ${
            filteredWorks.length === 3 ? 'work-grid--trio' : 'work-grid--quad'
          }`}
          aria-live="polite"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredWorks.map((work) => {
              const isLandscape = work.aspect === 'landscape';
              return (
                <motion.div
                  key={work.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0.92, scale: 0.985 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: EASE_CINEMATIC,
                  }}
                  className={`work-grid__item work-grid__item--${work.aspect}`}
                >
                  <button
                    type="button"
                    className={`work-plate${isLandscape ? ' work-plate--split' : ''}`}
                    onClick={() => onSelectWork(work)}
                    aria-label={`Inspect ${work.title}, ${work.categoryLabel} for ${work.client}`}
                  >
                    <div className="work-plate__surface">
                      <div
                        className={`work-plate__frame work-plate__frame--${work.aspect}`}
                      >
                        <img
                          src={work.image}
                          alt={work.alt}
                          loading="lazy"
                          className="work-plate__img"
                        />

                        <span className="work-plate__inspect" aria-hidden="true">
                          <Maximize2 size={14} />
                          <span>Inspect Plate</span>
                        </span>
                      </div>

                      <div className="work-plate__meta">
                        <h3 className="work-plate__title">{work.title}</h3>
                        <p className="work-plate__sub">
                          <span>{work.categoryLabel}</span>
                          <span aria-hidden="true" className="work-plate__dot">
                            ·
                          </span>
                          <span>{work.client}</span>
                          <span aria-hidden="true" className="work-plate__dot">
                            ·
                          </span>
                          <span className="tabular-nums">{work.year}</span>
                        </p>

                        {isLandscape && (
                          <p className="work-plate__excerpt">{work.description}</p>
                        )}

                        {work.badge && (
                          <span
                            className={`work-plate__badge work-plate__badge--${work.badge.tone}`}
                          >
                            <Award size={13} aria-hidden="true" />
                            <span>{work.badge.text}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="commissions-band">
          <div className="commissions-band__head">
            <h3 className="commissions-heading">
              Featured agency &amp; event commissions
            </h3>
            <p className="commissions-lead">
              Recent cross-platform retainers including{' '}
              <strong>IEEE PELS Day 2025</strong> technical creatives and{' '}
              <strong>TechDweep Social Campaigns</strong> published across
              Instagram, Facebook &amp; LinkedIn.
            </p>
          </div>

          <div className="commissions-rail">
            {RESUME_PROJECTS.map((project) => {
              const linkedWork = project.linkedWorkId
                ? workById.get(project.linkedWorkId)
                : undefined;
              const isHighlighted =
                project.id === 'ieee-pels' ||
                project.id === 'techdweep-campaigns';

              const cardContent = (
                <>
                  <div className="commission-card__top">
                    <span className="commission-card__icon" aria-hidden="true">
                      {isHighlighted ? (
                        <Sparkles size={16} />
                      ) : (
                        <Layers size={16} />
                      )}
                    </span>
                    {isHighlighted && (
                      <span className="commission-card__spotlight">
                        Spotlight
                      </span>
                    )}
                  </div>

                  <h4 className="commission-card__title">{project.title}</h4>
                  <p className="commission-card__context">{project.context}</p>
                  <p className="commission-card__summary">{project.summary}</p>

                  <ul className="commission-card__tags" aria-label="Highlights">
                    {project.tags.map((tag) => (
                      <li key={tag} className="commission-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <span className="commission-card__action">
                    <span>
                      {linkedWork
                        ? 'Inspect related plate'
                        : 'Request event creatives'}
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </>
              );

              if (linkedWork) {
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`commission-card commission-card--interactive${
                      isHighlighted ? ' commission-card--spotlight' : ''
                    }`}
                    onClick={() => onSelectWork(linkedWork)}
                    aria-label={`${project.title}: open ${linkedWork.title} in Lightroom inspector`}
                  >
                    {cardContent}
                  </button>
                );
              }

              return (
                <button
                  key={project.id}
                  type="button"
                  className={`commission-card commission-card--interactive${
                    isHighlighted ? ' commission-card--spotlight' : ''
                  }`}
                  onClick={() => {
                    onRequestCommission?.('Event Posters & Festival Creatives');
                    window.requestAnimationFrame(() => {
                      document.getElementById('contact')?.scrollIntoView({
                        behavior: prefersReducedMotion ? 'auto' : 'smooth',
                      });
                    });
                  }}
                  aria-label={`${project.title}: request similar event creatives`}
                >
                  {cardContent}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
