import { useEffect, useState } from 'react';
import { CampaignEssentials } from './components/CampaignEssentials';
import { CampaignSection } from './components/CampaignSection';
import { ChatbotWidget } from './components/ChatbotWidget';
import { EducationHub } from './components/EducationHub';
import { Footer } from './components/Footer';
import { GuideReaderModal } from './components/GuideReaderModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { EducationGuide, WebhookStatus } from './types';

const OWNED_STORAGE_KEY = 'lingkar_bumi_owned_essentials_v1';

function loadOwnedEssentials(): string[] {
  try {
    const raw = window.localStorage.getItem(OWNED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export default function App() {
  const [ownedIds, setOwnedIds] = useState<string[]>(() => loadOwnedEssentials());
  const [activeGuide, setActiveGuide] = useState<EducationGuide | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<WebhookStatus>('idle');

  useEffect(() => {
    try {
      window.localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(ownedIds));
    } catch {
      // ignore storage errors
    }
  }, [ownedIds]);

  const handleToggleOwned = (id: string) => {
    setOwnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetOwned = () => {
    setOwnedIds([]);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#1A1A18]">
      <Navbar
        webhookStatus={webhookStatus}
        onOpenChatbot={() => setChatOpen(true)}
      />

      <main>
        <HeroSection />
        <CampaignSection />
        <EducationHub onSelectGuide={(guide) => setActiveGuide(guide)} />
        <CampaignEssentials
          ownedIds={ownedIds}
          onToggleOwned={handleToggleOwned}
          onResetOwned={handleResetOwned}
        />
      </main>

      <Footer />

      <GuideReaderModal
        guide={activeGuide}
        onClose={() => setActiveGuide(null)}
      />

      <ChatbotWidget
        isOpen={chatOpen}
        onToggleOpen={setChatOpen}
        webhookStatus={webhookStatus}
        onWebhookStatusChange={setWebhookStatus}
      />
    </div>
  );
}
