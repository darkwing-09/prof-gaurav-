import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  MapPin,
} from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  PROFILE,
  type PortfolioWork,
} from '../data/portfolio';
import { AuroraBackground } from '@/components/ui/aurora-background';
import './HeroStage.css';

const HeroCanvas = lazy(() => import('./HeroCanvas'));

export interface HeroStageProps {
  onSelectWork: (work: PortfolioWork) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function HeroStage({ onSelectWork }: HeroStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const watermarkParallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || PROFILE.roles.length <= 1) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const featuredWorks = useMemo(() => {
    const heroSelection = PORTFOLIO_WORKS.filter((work) => work.featuredInHero);
    return heroSelection.length > 0 ? heroSelection : PORTFOLIO_WORKS.slice(0, 3);
  }, []);

  const [exhibitionIndex, setExhibitionIndex] = useState(0);
  const [isExhibitionPaused, setIsExhibitionPaused] = useState(false);

  const safeExhibitionIndex =
    featuredWorks.length > 0 ? exhibitionIndex % featuredWorks.length : 0;
  const activeWork = featuredWorks[safeExhibitionIndex];

  useEffect(() => {
    if (
      prefersReducedMotion ||
      isExhibitionPaused ||
      featuredWorks.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setExhibitionIndex((prev) => (prev + 1) % featuredWorks.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isExhibitionPaused, featuredWorks.length]);

  const handleStepExhibition = (delta: number) => {
    if (featuredWorks.length === 0) return;
    setExhibitionIndex(
      (prev) => (prev + delta + featuredWorks.length) % featuredWorks.length
    );
  };

  const activeRole = prefersReducedMotion
    ? PROFILE.roles[0]
    : PROFILE.roles[roleIndex % PROFILE.roles.length];

  return (
    <section id="hero" ref={stageRef} className="hero-stage">
      <AuroraBackground className="hero-aurora-shell" showRadialGradient>
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>

        <div className="hero-watermark-wrap" aria-hidden="true">
          <motion.span
            className="hero-watermark"
            style={prefersReducedMotion ? undefined : { y: watermarkParallaxY }}
          >
            {PROFILE.shortName}
          </motion.span>
        </div>

        <div className="wrap hero-grid">
        <div className="hero-portrait-col">
          <div className="hero-portrait-frame">
            <svg
              className="hero-orbit"
              viewBox="0 0 520 620"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                className="hero-orbit-ring hero-orbit-ring--outer"
                cx="260"
                cy="320"
                rx="236"
                ry="268"
                transform="rotate(-13 260 320)"
              />
              <ellipse
                className="hero-orbit-ring hero-orbit-ring--inner"
                cx="260"
                cy="332"
                rx="188"
                ry="222"
                transform="rotate(9 260 332)"
              />
            </svg>

            <picture className="hero-portrait-picture">
              <source srcSet={PROFILE.cutoutWebp} type="image/webp" />
              <img
                src={PROFILE.cutoutPng}
                alt={`${PROFILE.name}, ${PROFILE.title}`}
                width={1200}
                height={1529}
                className="hero-portrait-img"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>

          <div className="hero-credentials">
            <div className="hero-credential-pill">
              <span className="hero-credential-icon hero-credential-icon--teal">
                <Briefcase size={15} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>TechDweep · Social &amp; Design</span>
            </div>

            <div className="hero-credential-pill">
              <span className="hero-credential-icon hero-credential-icon--gold">
                <Award size={15} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>1st Prize · $500 Poster Winner</span>
            </div>
          </div>
        </div>

        <div className="hero-editorial-col">
          <h1 className="hero-headline">
            I&apos;m <em>{PROFILE.name}</em>
          </h1>

          <div className="hero-role-stage" aria-live="polite">
            <motion.span
              key={activeRole}
              className="hero-role-text"
              initial={prefersReducedMotion ? false : { opacity: 0.45, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.22,
                ease: EASE_CINEMATIC,
              }}
            >
              {activeRole}
            </motion.span>
          </div>

          <div className="hero-status-row">
            <span className="hero-status-item">
              <MapPin
                size={15}
                strokeWidth={2}
                className="hero-status-icon"
                aria-hidden="true"
              />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hero-status-item hero-status-item--availability">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Open for Freelance &amp; Agency</span>
            </span>
          </div>

          <p className="hero-summary">{PROFILE.heroSummary}</p>

          <p className="hero-tagline">{PROFILE.tagline}</p>

          <div className="hero-cta-row">
            <a href="#work" className="btn-primary">
              <span>Explore Selected Works</span>
              <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FileText size={16} strokeWidth={2} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {activeWork && (
            <div
              className="exhibition-deck"
              role="region"
              aria-label="On Exhibition featured works preview"
              onMouseEnter={() => setIsExhibitionPaused(true)}
              onMouseLeave={() => setIsExhibitionPaused(false)}
              onFocusCapture={() => setIsExhibitionPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsExhibitionPaused(false);
                }
              }}
            >
              <div className="exhibition-header">
                <span className="exhibition-label">
                  <span className="exhibition-live-dot" aria-hidden="true" />
                  <span>On Exhibition</span>
                </span>

                <div className="exhibition-controls">
                  <span className="exhibition-counter tabular-nums">
                    {safeExhibitionIndex + 1} / {featuredWorks.length}
                  </span>

                  <div className="exhibition-dots" role="group" aria-label="Select featured artwork">
                    {featuredWorks.map((work, index) => {
                      const isCurrent = index === safeExhibitionIndex;
                      return (
                        <button
                          key={work.id}
                          type="button"
                          aria-pressed={isCurrent}
                          aria-label={`Show ${work.title}`}
                          className={`exhibition-dot-btn${isCurrent ? ' is-active' : ''}`}
                          onClick={() => setExhibitionIndex(index)}
                        >
                          <span className="exhibition-dot-bar" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="exhibition-arrow-btn"
                    aria-label="Previous featured artwork"
                    onClick={() => handleStepExhibition(-1)}
                  >
                    <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className="exhibition-arrow-btn"
                    aria-label="Next featured artwork"
                    onClick={() => handleStepExhibition(1)}
                  >
                    <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="exhibition-stage-viewport">
                <motion.button
                  key={activeWork.id}
                  type="button"
                  className="exhibition-stage-btn"
                  onClick={() => onSelectWork(activeWork)}
                  aria-label={`Inspect ${activeWork.title} in lightroom`}
                  initial={prefersReducedMotion ? false : { opacity: 0.55, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.24,
                    ease: EASE_CINEMATIC,
                  }}
                >
                    <div className="exhibition-stage-surface">
                      <div className="exhibition-specimen-tray">
                        <div
                          className={`exhibition-specimen-frame exhibition-specimen-frame--${activeWork.aspect}`}
                        >
                          <img
                            src={activeWork.image}
                            alt={activeWork.alt}
                            className="exhibition-specimen-img"
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      </div>

                      <div className="exhibition-meta">
                        <span className="exhibition-category">
                          {activeWork.categoryLabel} · {activeWork.year}
                        </span>

                        <p className="exhibition-work-title">{activeWork.title}</p>

                        <div className="exhibition-client-row">
                          <span>{activeWork.client}</span>
                          {activeWork.badge && (
                            <span
                              className={`exhibition-badge exhibition-badge--${activeWork.badge.tone}`}
                            >
                              {activeWork.badge.text}
                            </span>
                          )}
                        </div>

                        <span className="exhibition-inspect-cue">
                          <span>Inspect Artwork</span>
                          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
      </AuroraBackground>
    </section>
  );
}

export default HeroStage;
