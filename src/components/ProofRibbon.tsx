import { useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Layers, Sparkles, Trophy, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './ProofRibbon.css';

interface ProofCredential {
  id: string;
  label: string;
  icon: LucideIcon;
  tone: 'teal' | 'gold';
}

const PROOF_CREDENTIALS: readonly ProofCredential[] = [
  {
    id: 'techdweep',
    label: 'TechDweep · Graphic Designer & Social Media Handler (July 2025 – Dec 2026)',
    icon: Briefcase,
    tone: 'teal',
  },
  {
    id: 'clients',
    label: '100+ Satisfied Clients · 2+ Years Freelance',
    icon: Users,
    tone: 'teal',
  },
  {
    id: 'poster-first',
    label: '1st Place Poster Competition · $500 Prize',
    icon: Trophy,
    tone: 'gold',
  },
  {
    id: 'poster-second',
    label: '2nd Place Digital Poster Competition',
    icon: Award,
    tone: 'gold',
  },
  {
    id: 'ieee-pels',
    label: 'IEEE PELS Day 2025 · Technical Event Creatives',
    icon: Sparkles,
    tone: 'teal',
  },
  {
    id: 'stack',
    label: 'Adobe Photoshop & Canva Specialist',
    icon: Layers,
    tone: 'teal',
  },
];

function CredentialRowContent({
  item,
  withDivider,
}: {
  item: ProofCredential;
  withDivider: boolean;
}) {
  const IconComponent = item.icon;
  return (
    <>
      <span className={`proof-ribbon-icon proof-ribbon-icon--${item.tone}`}>
        <IconComponent size={14} strokeWidth={2} aria-hidden="true" />
      </span>
      <span>{item.label}</span>
      {withDivider && <span className="proof-ribbon-divider" aria-hidden="true" />}
    </>
  );
}

export function ProofRibbon() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section
        className="proof-ribbon"
        aria-label="Verified credentials and creative milestones"
      >
        <div className="wrap proof-ribbon-static-wrap">
          <ul className="proof-ribbon-static-grid">
            {PROOF_CREDENTIALS.map((item) => (
              <li key={item.id} className="proof-ribbon-static-item">
                <CredentialRowContent item={item} withDivider={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      className="proof-ribbon"
      aria-label="Verified credentials and creative milestones"
    >
      <div className="proof-ribbon-viewport">
        <div className="proof-ribbon-track">
          <ul className="proof-ribbon-list">
            {PROOF_CREDENTIALS.map((item) => (
              <li key={item.id} className="proof-ribbon-item">
                <CredentialRowContent item={item} withDivider />
              </li>
            ))}
          </ul>

          <ul
            className="proof-ribbon-list proof-ribbon-list--duplicate"
            aria-hidden="true"
          >
            {PROOF_CREDENTIALS.map((item) => (
              <li key={`${item.id}-dup`} className="proof-ribbon-item">
                <CredentialRowContent item={item} withDivider />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ProofRibbon;
