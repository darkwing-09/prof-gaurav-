import { useEffect, useRef, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import type { PortfolioWork } from '../data/portfolio';
import './ArtworkModal.css';

export interface ArtworkModalProps {
  work: PortfolioWork | null;
  works: PortfolioWork[];
  onClose: () => void;
  onNavigate: (work: PortfolioWork) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function ArtworkModal({
  work,
  works,
  onClose,
  onNavigate,
}: ArtworkModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);

  const currentIndex = work
    ? works.findIndex((item) => item.id === work.id)
    : -1;

  const canCycle = works.length > 1 && currentIndex !== -1;

  const goToPrev = () => {
    if (!canCycle) return;
    const prevIndex = (currentIndex - 1 + works.length) % works.length;
    onNavigate(works[prevIndex]);
  };

  const goToNext = () => {
    if (!canCycle) return;
    const nextIndex = (currentIndex + 1) % works.length;
    onNavigate(works[nextIndex]);
  };

  const isOpen = work !== null;

  useEffect(() => {
    if (!isOpen) return;

    skipFocusRestoreRef.current = false;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (!skipFocusRestoreRef.current) {
        previousFocusRef.current?.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft' && canCycle) {
        event.preventDefault();
        const prevIndex = (currentIndex - 1 + works.length) % works.length;
        onNavigate(works[prevIndex]);
        return;
      }

      if (event.key === 'ArrowRight' && canCycle) {
        event.preventDefault();
        const nextIndex = (currentIndex + 1) % works.length;
        onNavigate(works[nextIndex]);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [work, works, currentIndex, canCycle, onClose, onNavigate]);

  const handleCommissionClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    skipFocusRestoreRef.current = true;
    onClose();

    window.requestAnimationFrame(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  };

  const formattedPlateNumber =
    currentIndex >= 0
      ? `${String(currentIndex + 1).padStart(2, '0')} / ${String(works.length).padStart(2, '0')}`
      : '';

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          className="lightroom-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="lightroom-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="artwork-modal-title"
            initial={
              prefersReducedMotion ? false : { opacity: 0.85, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: EASE_CINEMATIC,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightroom-stage">
              <div className="lightroom-stage__mat">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={work.id}
                    src={work.image}
                    alt={work.alt}
                    className="lightroom-stage__img"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0.4, scale: 0.99 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0.35 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: EASE_CINEMATIC,
                    }}
                  />
                </AnimatePresence>
              </div>

              {formattedPlateNumber && (
                <div className="lightroom-stage__counter tabular-nums">
                  Plate {formattedPlateNumber}
                </div>
              )}
            </div>

            <aside className="lightroom-details">
              <div className="lightroom-details__topbar">
                <span className="lightroom-details__category">
                  {work.categoryLabel}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="lightroom-close"
                  onClick={onClose}
                  aria-label="Close artwork inspector"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="lightroom-details__body">
                <h2 id="artwork-modal-title" className="lightroom-details__title">
                  {work.title}
                </h2>

                {work.badge && (
                  <div
                    className={`lightroom-badge lightroom-badge--${work.badge.tone}`}
                  >
                    <Award size={15} aria-hidden="true" />
                    <span>{work.badge.text}</span>
                  </div>
                )}

                <dl className="lightroom-meta">
                  <div className="lightroom-meta__row">
                    <dt>Client</dt>
                    <dd>{work.client}</dd>
                  </div>
                  <div className="lightroom-meta__row">
                    <dt>Year</dt>
                    <dd className="tabular-nums">{work.year}</dd>
                  </div>
                </dl>

                <div className="lightroom-brief">
                  <span className="lightroom-field-label">Project Brief</span>
                  <p className="lightroom-brief__lead">{work.description}</p>
                  <p className="lightroom-brief__note">{work.brief}</p>
                </div>

                <div className="lightroom-tools">
                  <span className="lightroom-field-label">Tools Used</span>
                  <ul className="lightroom-tools__list">
                    {work.tools.map((tool) => (
                      <li key={tool} className="lightroom-tool-chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lightroom-details__footer">
                <div className="lightroom-nav">
                  <button
                    type="button"
                    className="lightroom-nav__btn"
                    onClick={goToPrev}
                    disabled={!canCycle}
                    aria-label="Previous artwork"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="lightroom-nav__btn"
                    onClick={goToNext}
                    disabled={!canCycle}
                    aria-label="Next artwork"
                  >
                    <span>Next</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>

                <a
                  href="#contact"
                  className="btn-primary lightroom-commission-cta"
                  onClick={handleCommissionClick}
                >
                  <span>Commission Similar Work</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
