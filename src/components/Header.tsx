import React from 'react';
import { Sparkles, RefreshCw, Layers } from 'lucide-react';
import hhGoaLogoAsset from '../assets/images/hh_goa_logo_1786537986194.jpg';

interface HeaderProps {
  onLoadPreset: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoadPreset, onReset }) => {
  return (
    <header className="relative z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl sticky top-0">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-cyan-500/40 p-0.5 bg-slate-900 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
            <img
              src={hhGoaLogoAsset}
              alt="HH Goa 2026 Logo"
              className="w-full h-full object-cover rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-1.5">
                HH GOA <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-rose-400 to-amber-300">2026</span>
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-wide">
                Format B
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <span>Shortlisting Task</span>
              <span className="hidden sm:inline">• Official Builder ID Card Generator</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onLoadPreset}
            type="button"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30 transition-all hover:scale-[1.02] active:scale-95 shadow-sm"
            title="Load sample builder data"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="hidden xs:inline">Sample</span> Preset
          </button>

          <button
            onClick={onReset}
            type="button"
            className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 transition-colors"
            title="Reset form"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
