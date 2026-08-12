import React, { useState, useRef, useEffect } from 'react';
import { BuilderProfile } from './types';
import { CARD_THEMES } from './data/themes';
import { generateTitleForRole, generateIdNumber, DEFAULT_AVATARS, MOTTOS } from './data/roles';
import { Header } from './components/Header';
import { BuilderForm } from './components/BuilderForm';
import { BuilderCard } from './components/BuilderCard';
import { ShareModal } from './components/ShareModal';
import { CardPreviewModal } from './components/CardPreviewModal';
import { toPng } from 'html-to-image';
import confetti from 'canvas-confetti';
import { Download, Share2, Sparkles, Eye, ShieldCheck, MapPin, CheckCircle, Flame } from 'lucide-react';

export default function App() {
  // Initial sample profile so the app looks vibrant immediately
  const [profile, setProfile] = useState<BuilderProfile>({
    name: 'Anish Sharma',
    roleOrStack: 'Fullstack & AI',
    builderTitle: 'The Code Architect',
    photoUrl: DEFAULT_AVATARS[0].url,
    imageAdjustments: {
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      rotation: 0,
      filter: 'vibrant'
    },
    idNumber: 'GOA-2026-8942',
    themeId: 'sunset-cyber',
    motto: 'Shipping high-impact AI agents at HH Goa 2026 🌴⚡',
    location: 'Palolem Beach, Goa',
    selectedSkills: ['Solana', 'LLMs', 'React', 'TypeScript'],
    track: 'Web3 & AI'
  });

  const [isDownloading, setIsDownloading] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Share URL state
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [isGeneratingShareUrl, setIsGeneratingShareUrl] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  // Load card from URL query parameter if present (e.g., /?card=card-123)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cardId = params.get('card');

    if (cardId) {
      fetch(`/api/cards/${cardId}`)
        .then((res) => {
          if (res.ok) return res.json();
          throw new Error('Card not found');
        })
        .then((data) => {
          if (data.profile) {
            setProfile(data.profile);
            const baseUrl = window.location.origin;
            setShareUrl(`${baseUrl}/share/${data.id}`);
            setShowPreviewModal(true);
          }
        })
        .catch((err) => console.warn('Could not load card from URL:', err));
    }
  }, []);

  // Reset shareUrl when user changes key profile fields
  const handleUpdateProfile = (updated: Partial<BuilderProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
    setShareUrl(null);
  };

  // Generate share URL by rendering PNG and saving to server
  const handleEnsureShareUrl = async (): Promise<string | null> => {
    if (shareUrl) return shareUrl;
    if (!cardRef.current) return null;

    setIsGeneratingShareUrl(true);
    try {
      const imageDataUrl = await toPng(cardRef.current, {
        quality: 0.92,
        pixelRatio: 2,
        cacheBust: true
      });

      const response = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl, profile })
      });

      if (!response.ok) throw new Error('Failed to create share URL');

      const data = await response.json();
      setShareUrl(data.shareUrl);
      return data.shareUrl;
    } catch (err) {
      console.error('Error generating share URL:', err);
      return null;
    } finally {
      setIsGeneratingShareUrl(false);
    }
  };

  // Preset loader
  const handleLoadPreset = () => {
    const randomAvatar = DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)];
    const randomTheme = CARD_THEMES[Math.floor(Math.random() * CARD_THEMES.length)];
    const randomMotto = MOTTOS[Math.floor(Math.random() * MOTTOS.length)];

    setProfile({
      name: 'Rohan Varma',
      roleOrStack: 'Solana & Rust',
      builderTitle: 'Solana Kernel Architect',
      photoUrl: randomAvatar.url,
      imageAdjustments: { zoom: 1.1, offsetX: 0, offsetY: 0, rotation: 0, filter: 'cyber' },
      idNumber: generateIdNumber(),
      themeId: randomTheme.id,
      motto: randomMotto,
      location: 'Palolem Beach, Goa',
      selectedSkills: ['Rust', 'Anchor', 'DeFi', 'ZK'],
      track: 'Solana Ecosystem'
    });
    setShareUrl(null);
  };

  // Reset form
  const handleReset = () => {
    setProfile({
      name: '',
      roleOrStack: '',
      builderTitle: 'The Code Architect',
      photoUrl: '',
      imageAdjustments: { zoom: 1, offsetX: 0, offsetY: 0, rotation: 0, filter: 'normal' },
      idNumber: generateIdNumber(),
      themeId: 'sunset-cyber',
      motto: '',
      location: 'Palolem Beach, Goa',
      selectedSkills: [],
      track: 'Web3 & AI'
    });
    setShareUrl(null);
  };

  // AI Title generation
  const handleGenerateAITitle = async () => {
    setIsGeneratingAI(true);
    try {
      const response = await fetch('/api/ai-builder-title', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          roleOrStack: profile.roleOrStack,
          track: profile.track
        })
      });

      if (!response.ok) throw new Error('AI title call failed');

      const data = await response.json();
      if (data.title) {
        setProfile((prev) => ({
          ...prev,
          builderTitle: data.title,
          motto: data.motto || prev.motto
        }));
        setShareUrl(null);
      }
    } catch (err) {
      console.warn('AI title generation fallback:', err);
      setProfile((prev) => ({
        ...prev,
        builderTitle: generateTitleForRole(prev.roleOrStack)
      }));
      setShareUrl(null);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // Export PNG Card Handler
  const handleDownloadPNG = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true
      });

      const link = document.createElement('a');
      const safeName = (profile.name || 'Builder').trim().replace(/\s+/g, '_');
      link.download = `HH_Goa_2026_Card_${safeName}.png`;
      link.href = dataUrl;
      link.click();

      // Confetti celebrating download success
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (error) {
      console.error('Failed to export card image:', error);
      alert('Unable to generate PNG image automatically. You can also screenshot the preview card!');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleOpenShare = async () => {
    setShowShareModal(true);
    await handleEnsureShareUrl();
  };

  return (
    <div
      className="min-h-screen text-slate-100 font-sans selection:bg-rose-500 selection:text-white pb-24 md:pb-12 bg-[#050505]"
      style={{
        backgroundImage: `radial-gradient(circle at 0% 0%, #312e81 0%, transparent 40%), radial-gradient(circle at 100% 100%, #be123c 0%, transparent 40%)`
      }}
    >
      {/* Top Header Navigation */}
      <Header onLoadPreset={handleLoadPreset} onReset={handleReset} />

      {/* Hero Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-950/80 via-black/80 to-rose-950/80 border-b border-white/10 py-2.5 px-4 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
            </span>
            <span className="text-slate-200">
              Official HH Goa 2026 Shortlisting Tool • <span className="text-orange-400">#FrameInGoa</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-slate-400 font-mono text-[11px]">
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-rose-400" /> Goa, India</span>
            <span>•</span>
            <span>Nov 12-18, 2026</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: BUILDER EDIT FORM */}
          <div className="lg:col-span-7 space-y-6">
            <BuilderForm
              profile={profile}
              onChange={handleUpdateProfile}
              onGenerate={async () => {
                setShowPreviewModal(true);
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
                await handleEnsureShareUrl();
              }}
              isGeneratingAI={isGeneratingAI}
              onGenerateAITitle={handleGenerateAITitle}
            />
          </div>

          {/* RIGHT COLUMN: STICKY CARD LIVE PREVIEW */}
          <div className="lg:col-span-5 sticky top-20 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Eye className="w-4 h-4 text-orange-400" />
                Live Card Preview
              </h3>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Real-time
              </span>
            </div>

            {/* PREVIEW CONTAINER */}
            <div className="flex justify-center p-2 sm:p-4 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl shadow-2xl">
              <BuilderCard profile={profile} cardRef={cardRef} isInteractive={true} />
            </div>

            {/* ACTION BUTTONS (DESKTOP / TABLET) */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadPNG}
                disabled={isDownloading}
                className="py-3.5 px-4 rounded-2xl bg-white text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:bg-orange-50 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>{isDownloading ? 'Exporting...' : 'Download PNG'}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenShare}
                className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-orange-950/40 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Share2 className="w-4 h-4 stroke-[2.5]" />
                <span>Share to X</span>
              </button>
            </div>

            {/* QUICK EVENT RULES FOOTER NOTE */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-[11px] text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                HH Goa 2026 Shortlisting Instructions:
              </p>
              <p>
                1. Generate your Builder ID Card with your photo, name and stack.
                <br />
                2. Share to X with <strong className="text-orange-400">#FrameInGoa</strong> — the card preview displays automatically!
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE BOTTOM STICKY ACTION BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-black/90 border-t border-white/10 backdrop-blur-xl flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowPreviewModal(true)}
          className="flex-1 py-3 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-white/10"
        >
          <Eye className="w-4 h-4 text-orange-400" />
          <span>View Card</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadPNG}
          disabled={isDownloading}
          className="flex-1 py-3 px-3 rounded-xl bg-white text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg"
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
          <span>{isDownloading ? 'Saving...' : 'Download'}</span>
        </button>

        <button
          type="button"
          onClick={handleOpenShare}
          className="py-3 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 text-white font-black text-xs flex items-center justify-center"
          title="Share to X"
        >
          <Share2 className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* MODALS */}
      <ShareModal
        profile={profile}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        onDownload={handleDownloadPNG}
        isDownloading={isDownloading}
        shareUrl={shareUrl}
        isGeneratingShareUrl={isGeneratingShareUrl}
        onEnsureShareUrl={handleEnsureShareUrl}
      />

      <CardPreviewModal
        profile={profile}
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        onDownload={handleDownloadPNG}
        onOpenShare={handleOpenShare}
        cardRef={cardRef}
        isDownloading={isDownloading}
      />
    </div>
  );
}
