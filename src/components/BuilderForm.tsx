import React, { useState } from 'react';
import { BuilderProfile, ImageAdjustments } from '../types';
import { CARD_THEMES } from '../data/themes';
import { POPULAR_STACKS, BUILDER_TITLES, MOTTOS, DEFAULT_AVATARS, generateTitleForRole, generateIdNumber } from '../data/roles';
import { processImageFile } from '../utils/heic';
import {
  Upload,
  Image as ImageIcon,
  Sparkles,
  Sliders,
  RotateCw,
  Zap,
  Wand2,
  RefreshCw,
  CheckCircle2,
  Tag,
  Palette,
  User,
  Briefcase
} from 'lucide-react';

interface BuilderFormProps {
  profile: BuilderProfile;
  onChange: (updated: Partial<BuilderProfile>) => void;
  onGenerate: () => void;
  isGeneratingAI: boolean;
  onGenerateAITitle: () => void;
}

export const BuilderForm: React.FC<BuilderFormProps> = ({
  profile,
  onChange,
  onGenerate,
  isGeneratingAI,
  onGenerateAITitle
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [showPhotoControls, setShowPhotoControls] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // File upload handler supporting JPG, PNG, and HEIC from iPhone
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      const dataUrl = await processImageFile(file);
      onChange({
        photoUrl: dataUrl,
        imageAdjustments: { ...profile.imageAdjustments, zoom: 1, offsetX: 0, offsetY: 0, rotation: 0 }
      });
      setShowPhotoControls(true);
    } catch (err) {
      console.error('File upload error:', err);
      setUploadError('Failed to process image file. Please try another JPG or PNG.');
    } finally {
      setIsUploading(false);
    }
  };

  // Stack chip click handler
  const handleSelectStack = (stack: string) => {
    const newTitle = generateTitleForRole(stack);
    onChange({
      roleOrStack: stack,
      builderTitle: newTitle
    });
  };

  // Skill toggle
  const handleToggleSkill = (skill: string) => {
    const current = [...profile.selectedSkills];
    const index = current.indexOf(skill);
    if (index > -1) {
      current.splice(index, 1);
    } else if (current.length < 5) {
      current.push(skill);
    }
    onChange({ selectedSkills: current });
  };

  // Update image adjustments
  const updateAdjustment = (field: keyof ImageAdjustments, value: number | string) => {
    onChange({
      imageAdjustments: {
        ...profile.imageAdjustments,
        [field]: value
      }
    });
  };

  // Rotate photo 90 degrees
  const handleRotate = () => {
    const nextRot = (profile.imageAdjustments.rotation + 90) % 360;
    updateAdjustment('rotation', nextRot);
  };

  // Shuffle motto
  const handleShuffleMotto = () => {
    const randomMotto = MOTTOS[Math.floor(Math.random() * MOTTOS.length)];
    onChange({ motto: randomMotto });
  };

  // Shuffle Builder Title
  const handleShuffleTitle = () => {
    const newTitle = generateTitleForRole(profile.roleOrStack);
    onChange({ builderTitle: newTitle });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl backdrop-blur-md space-y-6">
      {/* SECTION HEADER */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">1. Builder Details</h2>
            <p className="text-xs text-slate-400">Fill in your info to customize your HH Goa 2026 Pass</p>
          </div>
        </div>
        <span className="text-xs font-mono text-cyan-400 font-bold px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30">
          Format B
        </span>
      </div>

      {/* 1. PHOTO UPLOAD & SMART FRAMING */}
      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-rose-400" />
            Profile Photo <span className="text-rose-400">*</span>
          </span>
          <span className="text-[10px] text-slate-400 font-normal">Supports JPG, PNG & iPhone HEIC</span>
        </label>

        {/* Upload Box */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-8">
            <label className="relative flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-700 hover:border-cyan-400 rounded-2xl cursor-pointer bg-slate-950/60 hover:bg-slate-900/80 transition-all group">
              <input
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/heic, image/heif, image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="p-2.5 rounded-full bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                  {isUploading ? (
                    <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
                  ) : (
                    <Upload className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-200">
                    {profile.photoUrl ? 'Change Profile Photo' : 'Upload Profile Photo'}
                  </p>
                  <p className="text-[10px] text-slate-400">Drag & drop or tap to select from device</p>
                </div>
              </div>
            </label>
          </div>

          {/* Quick Avatar Presets */}
          <div className="sm:col-span-4 flex flex-col justify-between space-y-1.5">
            <span className="text-[10px] font-medium text-slate-400 uppercase">Or select sample avatar:</span>
            <div className="grid grid-cols-4 sm:grid-cols-2 gap-2">
              {DEFAULT_AVATARS.map((avatar) => (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => onChange({ photoUrl: avatar.url })}
                  className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all relative ${
                    profile.photoUrl === avatar.url ? 'border-cyan-400 scale-105 shadow-lg' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                  title={avatar.name}
                >
                  <img src={avatar.url} alt={avatar.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {uploadError && (
          <p className="text-xs text-rose-400 bg-rose-950/40 p-2 rounded-lg border border-rose-800">{uploadError}</p>
        )}

        {/* PHOTO ADJUSTMENT CONTROLS */}
        {profile.photoUrl && (
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowPhotoControls(!showPhotoControls)}
                className="text-xs font-bold text-cyan-400 flex items-center gap-1.5 hover:underline"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{showPhotoControls ? 'Hide Auto-Framing Controls' : 'Adjust Photo Zoom & Alignment'}</span>
              </button>
              <button
                type="button"
                onClick={handleRotate}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs flex items-center gap-1 border border-slate-800"
                title="Rotate 90 degrees"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="text-[10px] font-mono">{profile.imageAdjustments.rotation}°</span>
              </button>
            </div>

            {showPhotoControls && (
              <div className="pt-2 border-t border-slate-800/80 space-y-3 text-xs">
                {/* Zoom */}
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Photo Zoom</span>
                    <span className="font-mono text-cyan-400">{profile.imageAdjustments.zoom.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.8"
                    max="2.5"
                    step="0.1"
                    value={profile.imageAdjustments.zoom}
                    onChange={(e) => updateAdjustment('zoom', parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Offset X & Y */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>Pan X (Left/Right)</span>
                      <span className="font-mono text-cyan-400">{profile.imageAdjustments.offsetX}px</span>
                    </div>
                    <input
                      type="range"
                      min="-60"
                      max="60"
                      step="2"
                      value={profile.imageAdjustments.offsetX}
                      onChange={(e) => updateAdjustment('offsetX', parseInt(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>Pan Y (Up/Down)</span>
                      <span className="font-mono text-cyan-400">{profile.imageAdjustments.offsetY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-60"
                      max="60"
                      step="2"
                      value={profile.imageAdjustments.offsetY}
                      onChange={(e) => updateAdjustment('offsetY', parseInt(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Filters */}
                <div>
                  <span className="block text-[11px] text-slate-300 mb-1.5">Color Enhancement Filter</span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {[
                      { id: 'normal', label: 'Normal' },
                      { id: 'vibrant', label: 'Vibrant' },
                      { id: 'cyber', label: 'Cyber Teal' },
                      { id: 'sunset', label: 'Sunset' },
                      { id: 'bw', label: 'Monochrome' },
                      { id: 'gold', label: 'Gold Tone' }
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => updateAdjustment('filter', f.id)}
                        className={`px-2 py-1 rounded text-[10px] font-semibold border transition-all ${
                          profile.imageAdjustments.filter === f.id
                            ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. NAME & ROLE INPUTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
            <span>Full Name <span className="text-rose-400">*</span></span>
            <span className="text-[10px] text-slate-400">{profile.name.length}/28</span>
          </label>
          <input
            type="text"
            maxLength={28}
            value={profile.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="e.g. Satoshi Nakamoto"
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white placeholder-slate-600 focus:outline-none transition-colors shadow-inner"
          />
        </div>

        {/* Stack or Role */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
            <span>Stack / Primary Role <span className="text-rose-400">*</span></span>
          </label>
          <input
            type="text"
            value={profile.roleOrStack}
            onChange={(e) => onChange({ roleOrStack: e.target.value })}
            placeholder="e.g. Fullstack & AI"
            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white placeholder-slate-600 focus:outline-none transition-colors shadow-inner"
          />
        </div>
      </div>

      {/* QUICK STACK PRESETS */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
          <Tag className="w-3 h-3 text-cyan-400" />
          Quick Select Stack/Role Preset:
        </span>
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1 scrollbar-thin">
          {POPULAR_STACKS.map((stack) => (
            <button
              key={stack}
              type="button"
              onClick={() => handleSelectStack(stack)}
              className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium transition-all ${
                profile.roleOrStack === stack
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 font-bold scale-105'
                  : 'bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {stack}
            </button>
          ))}
        </div>
      </div>

      {/* 3. GENERATED BUILDER TITLE & MOTTO */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Fun Builder Title & Motto
          </label>

          {/* AI Generator Button */}
          <button
            type="button"
            onClick={onGenerateAITitle}
            disabled={isGeneratingAI}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-lg bg-gradient-to-r from-amber-500/20 to-rose-500/20 text-amber-300 border border-amber-500/40 hover:border-amber-400 transition-all hover:scale-105 active:scale-95"
          >
            <Wand2 className={`w-3.5 h-3.5 text-amber-400 ${isGeneratingAI ? 'animate-spin' : ''}`} />
            <span>{isGeneratingAI ? 'AI Thinking...' : 'AI Magic Title'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Builder Title */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-[11px] text-slate-400">Builder Title</span>
              <button
                type="button"
                onClick={handleShuffleTitle}
                className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
              >
                <RefreshCw className="w-2.5 h-2.5" /> Shuffle
              </button>
            </div>
            <input
              type="text"
              value={profile.builderTitle}
              onChange={(e) => onChange({ builderTitle: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs font-bold text-amber-300 focus:outline-none"
            />
          </div>

          {/* Track Selector */}
          <div>
            <span className="block text-[11px] text-slate-400 mb-1">HH Goa Track</span>
            <select
              value={profile.track}
              onChange={(e) => onChange({ track: e.target.value as any })}
              className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none"
            >
              <option value="Web3 & AI">Web3 & AI Track</option>
              <option value="Solana Ecosystem">Solana Ecosystem</option>
              <option value="DeFi & Infra">DeFi & Infrastructure</option>
              <option value="Consumer & Mobile">Consumer & Mobile</option>
              <option value="Hardware & DePIN">Hardware & DePIN</option>
            </select>
          </div>
        </div>

        {/* Motto / Slogan */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[11px] text-slate-400">Goa Slogan / Motto</span>
            <button
              type="button"
              onClick={handleShuffleMotto}
              className="text-[10px] text-cyan-400 hover:underline flex items-center gap-0.5"
            >
              <RefreshCw className="w-2.5 h-2.5" /> Random Motto
            </button>
          </div>
          <input
            type="text"
            value={profile.motto}
            onChange={(e) => onChange({ motto: e.target.value })}
            placeholder="e.g. Shipping code by the Goa seashore 🌴⚡"
            className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
          />
        </div>
      </div>

      {/* 4. CARD THEME SELECTOR */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
          <Palette className="w-4 h-4 text-purple-400" />
          Choose Badge Visual Theme
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {CARD_THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => onChange({ themeId: theme.id })}
              className={`p-2.5 rounded-xl border flex flex-col items-center text-center transition-all relative overflow-hidden ${
                profile.themeId === theme.id
                  ? 'border-cyan-400 bg-slate-800 shadow-lg scale-105'
                  : 'border-slate-800 bg-slate-950/70 hover:border-slate-700 opacity-80'
              }`}
            >
              <div
                className="w-full h-3 rounded-md mb-1.5"
                style={{ backgroundColor: theme.accentColor }}
              />
              <span className="text-[11px] font-bold text-slate-200 line-clamp-1">{theme.name}</span>
              <span className="text-[9px] font-mono text-slate-400 uppercase">{theme.badgeTag}</span>
            </button>
          ))}
        </div>
      </div>

      {/* GENERATE CARD ACTION BUTTON */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onGenerate}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-400 hover:from-cyan-400 hover:via-rose-400 hover:to-amber-300 text-slate-950 font-black text-base uppercase tracking-wider shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group"
        >
          <Zap className="w-5 h-5 fill-slate-950 group-hover:animate-bounce" />
          <span>Generate HH Goa Builder Card</span>
        </button>
      </div>
    </div>
  );
};
