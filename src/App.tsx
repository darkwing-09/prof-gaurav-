import { useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  PORTFOLIO_WORKS,
  type PortfolioWork,
  type WorkCategory,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { ProofRibbon } from './components/ProofRibbon';
import { SelectedWork } from './components/SelectedWork';
import { ServicesShowcase } from './components/ServicesShowcase';
import { AboutExperience } from './components/AboutExperience';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { ContactFooter } from './components/ContactFooter';
import { ArtworkModal } from './components/ArtworkModal';

export function App() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('all');
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);

  const modalWorks = useMemo(() => {
    if (activeCategory === 'all') {
      return PORTFOLIO_WORKS;
    }
    const filtered = PORTFOLIO_WORKS.filter(
      (work) => work.category === activeCategory
    );
    if (selectedWork && !filtered.some((item) => item.id === selectedWork.id)) {
      return PORTFOLIO_WORKS;
    }
    return filtered;
  }, [activeCategory, selectedWork]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroStage onSelectWork={setSelectedWork} />

        <ProofRibbon />

        <SelectedWork
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectWork={setSelectedWork}
          onRequestCommission={setPreselectedService}
        />

        <ServicesShowcase
          onSelectWork={setSelectedWork}
          onRequestService={setPreselectedService}
        />

        <AboutExperience />

        <TestimonialsAndFaq />
      </main>

      <ContactFooter preselectedService={preselectedService} />

      <ArtworkModal
        work={selectedWork}
        works={modalWorks}
        onClose={() => setSelectedWork(null)}
        onNavigate={setSelectedWork}
      />
    </MotionConfig>
  );
}

export default App;
