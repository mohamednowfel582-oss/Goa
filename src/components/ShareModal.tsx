import React, { useState, useEffect } from 'react';
import { BuilderProfile } from '../types';
import { Download, Share2, Copy, Check, Twitter, Sparkles, X as CloseIcon, Image as ImageIcon, Link as LinkIcon, RefreshCw, ExternalLink } from 'lucide-react';

interface ShareModalProps {
  profile: BuilderProfile;
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
  isDownloading: boolean;
  shareUrl: string | null;
  isGeneratingShareUrl: boolean;
  onEnsureShareUrl: () => Promise<string | null>;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  profile,
  isOpen,
  onClose,
  onDownload,
  isDownloading,
  shareUrl,
  isGeneratingShareUrl,
  onEnsureShareUrl
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [activeShareUrl, setActiveShareUrl] = useState<string | null>(shareUrl);

  useEffect(() => {
    setActiveShareUrl(shareUrl);
  }, [shareUrl]);

  useEffect(() => {
    if (isOpen && !shareUrl) {
      onEnsureShareUrl().then((url) => {
        if (url) setActiveShareUrl(url);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentUrl = activeShareUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const tweetText = `Heading to HH Goa 2026 as a ${profile.roleOrStack || 'Builder'}! 🌴⚡ Check out my official Builder ID card: ${currentUrl}\n\n#FrameInGoa #HHGoa2026`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;

  const handleCopyLink = () => {
    if (!currentUrl) return;
    navigator.clipboard.writeText(currentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(tweetText);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#0c0c0c] border border-white/10 rounded-3xl p-6 shadow-2xl text-white space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-slate-400 hover:text-white hover:bg-white/20 transition-colors"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <div className="inline-flex p-3 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-1">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="text-xl font-black text-white">Share Your Builder Pass</h3>
          <p className="text-xs text-slate-400">Share to X with #FrameInGoa — the post link automatically shows your generated card preview!</p>
        </div>

        {/* Shareable Link Box */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-200">
            <span className="flex items-center gap-1.5">
              <LinkIcon className="w-4 h-4 text-orange-400" />
              Public Card Share Link (With OG Preview)
            </span>
          </div>

          <div className="flex items-center gap-2 bg-black/60 p-2 rounded-xl border border-white/10">
            {isGeneratingShareUrl ? (
              <div className="flex items-center gap-2 text-xs text-orange-400 font-mono py-1 px-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Generating Card Share URL...</span>
              </div>
            ) : (
              <>
                <input
                  type="text"
                  readOnly
                  value={currentUrl}
                  className="w-full bg-transparent text-xs font-mono text-slate-300 focus:outline-none truncate"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs flex items-center gap-1 shrink-0 transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Action 1: Post to X */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-200">
            <span className="flex items-center gap-1.5">
              <Twitter className="w-4 h-4 text-[#1DA1F2]" />
              Share on X (#FrameInGoa)
            </span>
            <span className="text-[10px] text-orange-400 font-mono">OG Preview Enabled</span>
          </div>

          {/* Caption Box */}
          <div className="p-3 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-slate-300 relative group">
            <p className="line-clamp-3 leading-relaxed">{tweetText}</p>
            <button
              onClick={handleCopyCaption}
              type="button"
              className="mt-2 text-[10px] font-sans font-bold text-orange-400 hover:underline flex items-center gap-1"
            >
              {copiedCaption ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCaption ? 'Caption Copied!' : 'Copy Caption'}</span>
            </button>
          </div>

          {/* X Share Button */}
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-400 hover:to-rose-500 text-white font-black text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-orange-950/40"
          >
            <Twitter className="w-4 h-4 fill-white" />
            <span>Post on X with #FrameInGoa</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Action 2: Download Card */}
        <div className="pt-1">
          <button
            onClick={onDownload}
            disabled={isDownloading}
            type="button"
            className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-white/10"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>{isDownloading ? 'Exporting...' : 'Download PNG Image directly'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
