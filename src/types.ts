export interface ImageAdjustments {
  zoom: number; // 0.8 to 2.5
  offsetX: number; // -100 to 100 px
  offsetY: number; // -100 to 100 px
  rotation: number; // 0, 90, 180, 270
  filter: 'normal' | 'vibrant' | 'cyber' | 'sunset' | 'bw' | 'gold';
}

export interface BuilderProfile {
  name: string;
  roleOrStack: string;
  builderTitle: string; // e.g. "The Code Architect", "AI Prompt Wizard"
  photoUrl: string;
  imageAdjustments: ImageAdjustments;
  idNumber: string; // e.g. "GOA-2026-8942"
  themeId: string;
  motto: string;
  location: string;
  selectedSkills: string[];
  track: 'Web3 & AI' | 'Solana Ecosystem' | 'DeFi & Infra' | 'Consumer & Mobile' | 'Hardware & DePIN';
}

export interface CardTheme {
  id: string;
  name: string;
  badgeTag: string;
  accentColor: string; // Hex or Tailwind color class
  bgGradient: string;
  cardBorder: string;
  glowEffect: string;
  badgeBg: string;
  badgeText: string;
  headerStyle: string;
  textColor: string;
  accentTextColor: string;
  chipBg: string;
}
