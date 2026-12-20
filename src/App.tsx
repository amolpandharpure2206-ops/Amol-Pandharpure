import { useEffect, useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { EngagementModal } from './components/EngagementModal';
import { EngagementsSection } from './components/EngagementsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { MetricsBand } from './components/MetricsBand';
import {
  ENGAGEMENTS,
  NAV_ITEMS,
  type Engagement,
  type EngagementDomain,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [selectedDomain, setSelectedDomain] = useState<EngagementDomain>('all');
  const [activeEngagement, setActiveEngagement] = useState<Engagement | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 160;
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let current = 'top';
      for (const section of sections) {
        if (section.offsetTop - offset <= scrollY) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openInquiry = (subject?: string) => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        activeSection={activeSection}
        onScheduleClick={() => openInquiry()}
      />

      <main id="top" className="flex-1">
        <HeroSection onGetInTouch={() => openInquiry()} />
        <MetricsBand />
        <EngagementsSection
          selectedDomain={selectedDomain}
          onDomainChange={setSelectedDomain}
          onSelectEngagement={setActiveEngagement}
        />
        <CapabilitiesSection />
        <CredentialsSection />
      </main>

      <ContactFooter onOpenInquiry={() => openInquiry()} />

      <EngagementModal
        engagement={activeEngagement}
        allEngagements={ENGAGEMENTS}
        onClose={() => setActiveEngagement(null)}
        onSelect={setActiveEngagement}
        onInquire={(topic) => openInquiry(topic)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialSubject={inquirySubject}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
