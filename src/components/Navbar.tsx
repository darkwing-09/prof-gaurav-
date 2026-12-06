import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import './Navbar.css';

interface NavSectionItem {
  label: string;
  href: string;
  sectionId: 'work' | 'services' | 'about' | 'faq';
}

const SECTION_NAV_ITEMS: readonly NavSectionItem[] = [
  { label: 'Work', href: '#work', sectionId: 'work' },
  { label: 'Services', href: '#services', sectionId: 'services' },
  { label: 'Experience', href: '#about', sectionId: 'about' },
  { label: 'FAQ', href: '#faq', sectionId: 'faq' },
];

const OBSERVED_SECTION_IDS = [
  'hero',
  'work',
  'services',
  'about',
  'faq',
  'contact',
] as const;

type ObservedSectionId = (typeof OBSERVED_SECTION_IDS)[number];

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<ObservedSectionId>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 12);

      if (scrollTop < 100) {
        setActiveSection('hero');
        return;
      }

      const contactEl = document.getElementById('contact');
      const nearBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom && contactEl) {
        setActiveSection('contact');
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const visibleHeights = new Map<ObservedSectionId, number>();
    const observedElements = new Map<ObservedSectionId, Element>();

    const pickActiveSection = () => {
      if (window.scrollY < 100) {
        setActiveSection('hero');
        return;
      }

      let bestId: ObservedSectionId | null = null;
      let bestHeight = 0;

      for (const id of OBSERVED_SECTION_IDS) {
        const height = visibleHeights.get(id) ?? 0;
        if (height > bestHeight) {
          bestHeight = height;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as ObservedSectionId;
          if (OBSERVED_SECTION_IDS.includes(id)) {
            visibleHeights.set(
              id,
              entry.isIntersecting ? entry.intersectionRect.height : 0
            );
          }
        }
        pickActiveSection();
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    const syncObservedSections = () => {
      for (const id of OBSERVED_SECTION_IDS) {
        const currentEl = document.getElementById(id);
        const prevEl = observedElements.get(id);

        if (prevEl && prevEl !== currentEl) {
          observer.unobserve(prevEl);
          observedElements.delete(id);
          visibleHeights.delete(id);
        }

        if (currentEl && currentEl !== prevEl) {
          observer.observe(currentEl);
          observedElements.set(id, currentEl);
        }
      }
    };

    syncObservedSections();

    const mutationObserver = new MutationObserver(() => {
      syncObservedSections();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        headerRef.current?.contains(target) ||
        drawerRef.current?.contains(target)
      ) {
        return;
      }
      setMobileOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 920) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}
      >
        <div className="wrap site-header-inner">
          <a
            href="#hero"
            className="nav-brand"
            onClick={closeMobileMenu}
          >
            <img
              src={PROFILE.portraitPhoto}
              alt=""
              width={38}
              height={38}
              className="nav-brand-avatar"
              aria-hidden="true"
            />
            <span className="nav-brand-name">{PROFILE.name}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link nav-link--resume"
            >
              <FileText size={15} strokeWidth={1.9} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
              aria-label="Let's Talk on WhatsApp"
            >
              <span className="nav-cta-label">Let&apos;s Talk</span>
            </a>
          </nav>

          <button
            ref={toggleButtonRef}
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            className="nav-mobile-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.24,
              ease: EASE_CINEMATIC,
            }}
          >
            <nav className="nav-mobile-list" aria-label="Mobile navigation">
              {SECTION_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    className={`nav-mobile-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={closeMobileMenu}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-mobile-link"
                onClick={closeMobileMenu}
              >
                <span className="nav-mobile-link-inner">
                  <FileText size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </span>
              </a>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-mobile-cta"
                aria-label="Let's Talk on WhatsApp"
                onClick={closeMobileMenu}
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
