import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ChallengeSection } from './components/ChallengeSection';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { InvestmentSection } from './components/InvestmentSection';
import { Navbar } from './components/Navbar';
import { Footer, PartnersSection } from './components/PartnersAndFooter';
import { RegistrationModal } from './components/RegistrationModal';
import { SpeakersAndModulesSection } from './components/SpeakersAndModulesSection';
import { PricingTier } from './data/acebraContent';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<PricingTier['id']>('assoc-1');

  useEffect(() => {
    const sectionIds = ['desafio', 'programa', 'investimento'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openRegistration = useCallback((tierId: PricingTier['id'] = 'assoc-1') => {
    setSelectedTierId(tierId);
    setModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#032219]">
        <Navbar
          activeSection={activeSection}
          onScrollToSection={scrollToSection}
          onOpenRegistration={() => scrollToSection('investimento')}
        />

        <main>
          <HeroSection onEnrollClick={() => scrollToSection('investimento')} />
          <ChallengeSection />
          <SpeakersAndModulesSection />
          <InvestmentSection onSelectTier={openRegistration} />
          <FaqSection />
          <PartnersSection />
        </main>

        <Footer />

        <RegistrationModal
          isOpen={modalOpen}
          initialTierId={selectedTierId}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
