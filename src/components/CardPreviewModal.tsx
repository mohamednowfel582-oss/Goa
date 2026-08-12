import React from 'react';
import { BuilderProfile } from '../types';
import { BuilderCard } from './BuilderCard';
import { Download, Share2, X as CloseIcon, Sparkles } from 'lucide-react';

interface CardPreviewModalProps {
  profile: BuilderProfile;
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
  onOpenShare: () => void;
  cardRef: React.RefObject<HTMLDivElement | null>;
  isDownloading: boolean;
}

export const CardPreviewModal: React.FC<CardPreviewModalProps> = ({
  profile,
  isOpen,
  onClose,
  onDownload,
  onOpenShare,
  cardRef,
  isDownloading
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg flex flex-col items-center my-auto py-6">
        {/* Top Header */}
        <div className="w-full flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-base sm:text-lg font-black text-white">HH Goa 2026 Pass Preview</h3>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* CARD CANVAS CONTAINER */}
        <div className="py-2 transform scale-95 sm:scale-100 transition-transform">
          <BuilderCard profile={profile} cardRef={cardRef} isInteractive={false} />
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 w-full max-w-xs sm:max-w-sm flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={onDownload}
            disabled={isDownloading}
            className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>{isDownloading ? 'Saving PNG...' : 'Download PNG'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenShare();
            }}
            className="w-full py-3.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            <Share2 className="w-4 h-4 stroke-[2.5]" />
            <span>Share to X</span>
          </button>
        </div>
      </div>
    </div>
  );
};
