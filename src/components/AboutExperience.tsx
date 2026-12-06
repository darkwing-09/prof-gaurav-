import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  ExternalLink,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Phone,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SOFTWARE_STACK,
} from '../data/portfolio';
import './AboutExperience.css';

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export function AboutExperience() {
  const prefersReducedMotion = useReducedMotion();

  const renderAchievementIcon = (id: string) => {
    if (id === 'first-place') return <Trophy size={18} aria-hidden="true" />;
    if (id === 'second-place') return <Award size={18} aria-hidden="true" />;
    return <Users size={18} aria-hidden="true" />;
  };

  return (
    <section id="about" className="section-block about-section">
      <div className="wrap about-layout">
        <aside className="dossier-sticky" aria-label="Gaurav Rai profile dossier">
          <div className="dossier-card">
            <div className="dossier-card__photo-frame">
              <img
                src={PROFILE.portraitPhoto}
                alt="Portrait of Gaurav Rai, Graphic Designer and Social Media Manager"
                className="dossier-card__photo"
                decoding="async"
              />
            </div>

            <div className="dossier-card__head">
              <h3 className="dossier-card__name">{PROFILE.name}</h3>
              <p className="dossier-card__role">{PROFILE.title}</p>
              <span className="dossier-status">
                <Briefcase size={13} aria-hidden="true" />
                <span>TechDweep · Part-time</span>
              </span>
            </div>

            <dl className="dossier-meta">
              <div className="dossier-meta__row">
                <dt>
                  <MapPin size={14} aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd>{PROFILE.location}</dd>
              </div>

              <div className="dossier-meta__row">
                <dt>
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>Education</span>
                </dt>
                <dd className="tabular-nums">B.Tech EE (2026) · AKTU</dd>
              </div>

              <div className="dossier-meta__row">
                <dt>
                  <Palette size={14} aria-hidden="true" />
                  <span>Design Software</span>
                </dt>
                <dd>{SOFTWARE_STACK.join(', ')}</dd>
              </div>

              <div className="dossier-meta__row">
                <dt>
                  <Phone size={14} aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd>
                  <a href={PROFILE.phoneHref} className="dossier-meta__link tabular-nums">
                    {PROFILE.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="dossier-meta__row">
                <dt>
                  <Mail size={14} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd>
                  <a href={PROFILE.emailHref} className="dossier-meta__link">
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary dossier-resume-btn"
            >
              <FileDown size={16} aria-hidden="true" />
              <span>View Full Resume (PDF)</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </aside>

        <div className="about-narrative">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.94, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              ease: EASE_CINEMATIC,
            }}
          >
            <h2 className="section-heading">
              Agency discipline meets <em>freelance craft</em>
            </h2>

            <div className="about-bio">
              <p>
                With 1+ year of graphic design and social media experience—including
                my current part-time role at <strong>TechDweep</strong> (July
                2025 – Present)—alongside 2+ years of independent freelance work
                across <strong>100+ satisfied clients</strong>, I pair clean
                editorial typography and punchy visual hierarchy with consistent
                multi-platform publishing across Instagram, Facebook, and
                LinkedIn.
              </p>
              <p>
                Pursuing a B.Tech in Electrical Engineering at{' '}
                <strong>AKTU (Class of 2026)</strong>, I bring structured
                problem-solving to every poster, YouTube thumbnail, promotional
                flyer, and brand identity created in Adobe Photoshop and Canva.
              </p>
            </div>
          </motion.div>

          <div className="about-block">
            <h3 className="about-subhead">Experience &amp; education</h3>

            <ol className="timeline-list">
              {EXPERIENCE.map((item) => (
                <li key={item.id} className="timeline-item">
                  <span className="timeline-item__marker" aria-hidden="true" />
                  <div className="timeline-item__head">
                    <h4 className="timeline-item__role">{item.role}</h4>
                    <span className="timeline-item__period tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="timeline-item__org">
                    <span>{item.organization}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.employmentType}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.location}</span>
                  </p>
                  <ul className="timeline-item__highlights">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}

              <li className="timeline-item">
                <span className="timeline-item__marker" aria-hidden="true" />
                <div className="timeline-item__head">
                  <h4 className="timeline-item__role">
                    {EDUCATION.degree} — {EDUCATION.field}
                  </h4>
                  <span className="timeline-item__period tabular-nums">
                    Class of {EDUCATION.graduationYear}
                  </span>
                </div>
                <p className="timeline-item__org">{EDUCATION.university}</p>
              </li>
            </ol>
          </div>

          <div className="about-block">
            <h3 className="about-subhead">Honors &amp; milestones</h3>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((achievement) => (
                <article key={achievement.id} className="achievement-card">
                  <div className="achievement-card__top">
                    <span className="achievement-card__icon">
                      {renderAchievementIcon(achievement.id)}
                    </span>
                    <span className="achievement-card__badge tabular-nums">
                      {achievement.highlight}
                    </span>
                  </div>
                  <h4 className="achievement-card__title">
                    {achievement.title}
                  </h4>
                  <p className="achievement-card__detail">
                    {achievement.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-block">
            <h3 className="about-subhead">Core skills &amp; software</h3>

            <div className="skills-ledger">
              <div className="skills-group">
                <span className="skills-group__label">Software Stack</span>
                <ul className="skills-pills">
                  {SOFTWARE_STACK.map((tool) => (
                    <li key={tool} className="skills-pill skills-pill--accent">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="skills-group">
                <span className="skills-group__label">Core Disciplines</span>
                <ul className="skills-pills">
                  {CORE_SKILLS.map((skill) => (
                    <li key={skill} className="skills-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
