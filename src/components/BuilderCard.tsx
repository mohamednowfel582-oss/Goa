import React from 'react';
import { BuilderProfile, CardTheme } from '../types';
import { CARD_THEMES } from '../data/themes';
import { Sparkles, MapPin, Calendar, QrCode, Cpu, ShieldCheck } from 'lucide-react';

// Imported generated assets
import hhGoaLogoAsset from '../assets/images/hh_goa_logo_1786537986194.jpg';
import hhGoaBgAsset from '../assets/images/hh_goa_bg_1786537971638.jpg';

interface BuilderCardProps {
  profile: BuilderProfile;
  cardRef?: React.RefObject<HTMLDivElement | null>;
  isInteractive?: boolean;
}

export const BuilderCard: React.FC<BuilderCardProps> = ({ profile, cardRef, isInteractive = true }) => {
  const theme: CardTheme = CARD_THEMES.find((t) => t.id === profile.themeId) || CARD_THEMES[0];

  // Calculate CSS transform & filter for profile photo adjustments
  const { zoom, offsetX, offsetY, rotation, filter } = profile.imageAdjustments;

  let filterCss = '';
  switch (filter) {
    case 'vibrant':
      filterCss = 'saturate(1.4) contrast(1.1)';
      break;
    case 'cyber':
      filterCss = 'hue-rotate(160deg) saturate(1.3)';
      break;
    case 'sunset':
      filterCss = 'sepia(0.3) saturate(1.5) hue-rotate(-20deg)';
      break;
    case 'bw':
      filterCss = 'grayscale(1) contrast(1.25)';
      break;
    case 'gold':
      filterCss = 'sepia(0.7) saturate(2) hue-rotate(10deg)';
      break;
    default:
      filterCss = 'none';
  }

  const transformStyle = {
    transform: `translate(${offsetX}px, ${offsetY}px) scale(${zoom}) rotate(${rotation}deg)`,
    filter: filterCss,
    transition: isInteractive ? 'transform 0.15s ease-out' : 'none'
  };

  return (
    <div
      ref={cardRef}
      id="hh-goa-builder-card"
      className={`relative w-[340px] xs:w-[380px] sm:w-[420px] rounded-3xl overflow-hidden text-white font-sans border-2 ${theme.cardBorder} ${theme.glowEffect} bg-slate-950 transition-all duration-300 shadow-2xl select-none`}
      style={{
        aspectRatio: '1 / 1.58' // Realistic ID card aspect ratio
      }}
    >
      {/* Background Graphic Asset & Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src={hhGoaBgAsset}
          alt="HH Goa Background"
          className="w-full h-full object-cover opacity-25 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-b ${theme.bgGradient} opacity-95`} />
        {/* Subtle Cyber Grid Lines Pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: '16px 16px'
          }}
        />
      </div>

      {/* Holographic Sheen Shimmer */}
      <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-60" />

      {/* Lanyard Hole Clip / Punch Notch Header */}
      <div className="relative z-20 flex justify-center pt-3 pb-1">
        <div className="w-14 h-3.5 bg-slate-900 border border-slate-700/80 rounded-full flex items-center justify-center shadow-inner">
          <div className="w-9 h-1.5 bg-slate-950 rounded-full border border-slate-800" />
        </div>
      </div>

      {/* CARD CONTENT BODY */}
      <div className="relative z-20 px-5 sm:px-6 pt-1 pb-5 flex flex-col justify-between h-[calc(100%-28px)]">
        {/* TOP BRAND HEADER */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/20 p-0.5 bg-slate-900/80 shadow-md">
                <img
                  src={hhGoaLogoAsset}
                  alt="HH Goa Seal"
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] tracking-widest uppercase font-black bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-rose-300 to-cyan-300">
                    HH GOA 2026
                  </span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <h2 className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                  BUILDER PASS
                </h2>
              </div>
            </div>

            {/* BADGE ID & STATUS */}
            <div className="text-right">
              <span className={`inline-block text-[9px] px-2 py-0.5 rounded-full tracking-wider uppercase mb-1 shadow-sm ${theme.badgeBg} ${theme.badgeText}`}>
                {theme.badgeTag}
              </span>
              <p className="text-[10px] font-mono font-bold text-slate-400 tracking-wider">
                {profile.idNumber || 'GOA-2026-8942'}
              </p>
            </div>
          </div>

          {/* MAIN PHOTO FRAME (MAIN FOCUS OF CARD) */}
          <div className="mt-4 flex flex-col items-center">
            <div className="relative group">
              {/* Decorative Corner Brackets */}
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-cyan-400 z-30" />
              <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-30" />
              <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-rose-400 z-30" />
              <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-rose-400 z-30" />

              {/* Photo Mask Container */}
              <div
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-white/20 bg-slate-900/90 shadow-2xl relative flex items-center justify-center"
              >
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={profile.name || 'Builder Profile'}
                    style={transformStyle}
                    className="w-full h-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-500 p-2 text-center">
                    <Cpu className="w-8 h-8 mb-1 opacity-40 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-wider font-semibold">Upload Photo</span>
                  </div>
                )}

                {/* Subtle Scanline Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent pointer-events-none opacity-40" />
              </div>

              {/* Verified Badge Icon */}
              <div className="absolute -bottom-2 right-2 bg-emerald-500 text-slate-950 p-1 rounded-full border-2 border-slate-950 shadow-lg z-30 flex items-center justify-center" title="Verified Builder">
                <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>

            {/* BUILDER TITLE BADGE */}
            <div className="mt-3 text-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-white/15 backdrop-blur-md shadow-md">
                <Sparkles className="w-3 h-3 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="text-xs font-bold tracking-wide uppercase text-amber-300">
                  {profile.builderTitle || 'THE CODE ARCHITECT'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: BUILDER NAME & ROLE */}
        <div className="my-2 text-center">
          {/* Builder Name */}
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white line-clamp-1 drop-shadow-md">
            {profile.name || 'ANISH SHARMA'}
          </h1>

          {/* Role / Stack Pill */}
          <div className="mt-1 flex items-center justify-center gap-1.5 flex-wrap">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${theme.chipBg}`}>
              {profile.roleOrStack || 'Fullstack & AI'}
            </span>
            <span className="text-[10px] text-slate-400 font-mono uppercase bg-slate-900/80 px-2 py-0.5 rounded border border-white/10">
              {profile.track}
            </span>
          </div>

          {/* Motto / Slogan Quote */}
          {profile.motto && (
            <p className="mt-2 text-[11px] italic text-slate-300 line-clamp-2 px-2 leading-tight">
              "{profile.motto}"
            </p>
          )}

          {/* Selected Skills Pills */}
          {profile.selectedSkills.length > 0 && (
            <div className="mt-2 flex items-center justify-center gap-1 flex-wrap">
              {profile.selectedSkills.slice(0, 3).map((skill, idx) => (
                <span key={idx} className="text-[9px] font-mono text-slate-300 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                  #{skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* BOTTOM EVENT METADATA & BARCODE */}
        <div className="border-t border-white/10 pt-2.5">
          <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-rose-400" />
              <span>Palolem Beach, Goa</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-teal-400" />
              <span>Nov 12-18, 2026</span>
            </div>
          </div>

          {/* Realistic Barcode / QR Code simulation & Hashtag Watermark */}
          <div className="mt-2 flex items-center justify-between bg-slate-900/80 p-1.5 rounded-lg border border-white/10">
            {/* Simulated Barcode */}
            <div className="flex items-center gap-0.5 h-6 opacity-80 px-1">
              {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2].map((w, i) => (
                <div
                  key={i}
                  className="bg-slate-200 h-full rounded-sm"
                  style={{ width: `${w * 1.5}px` }}
                />
              ))}
            </div>

            {/* Hashtag Watermark */}
            <div className="text-right pr-1">
              <span className="text-[10px] font-black tracking-wider text-cyan-400 block uppercase">
                #FrameInGoa
              </span>
              <span className="text-[8px] text-slate-500 font-mono block">
                OFFICIAL BUILDER PASS
              </span>
            </div>

            {/* Mini QR Code Icon */}
            <div className="w-6 h-6 bg-white p-0.5 rounded flex items-center justify-center text-slate-950">
              <QrCode className="w-full h-full stroke-[2.5]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
