export const POPULAR_STACKS = [
  'Fullstack & AI',
  'Solana / Rust',
  'Smart Contracts & Solidity',
  'AI Agents & LLMs',
  'Zero Knowledge / ZK Proofs',
  'UI/UX & Product Design',
  'Mobile & Flutter',
  'DevOps & Cloud Native',
  'DeFi & Tokenomics',
  'DePIN & Hardware',
  'Prompt & Context Engineer',
  'Frontend Sorcerer'
];

export const BUILDER_TITLES: Record<string, string[]> = {
  ai: ['AI Agent Architect', 'LLM Whisperer', 'Neural Mesh Designer', 'Prompt Sorcerer', 'Synthetic Mind Engineer'],
  solana: ['Solana Kernel Specialist', 'Rust Memory Wizard', 'High-TPS Alchemist', 'Anchor Framework Pioneer'],
  web3: ['Smart Contract Sentinel', 'DeFi Liquidity Ninja', 'EVM Bytecode Tactician', 'Zero-Knowledge Cryptographer'],
  frontend: ['Pixel Precisionist', 'DOM Orchestrator', 'UI/UX Shader Craftsman', 'Frontend Vanguard'],
  fullstack: ['Full-Stack Catalyst', 'System Synthesizer', 'End-to-End Hacker', 'Code Maverick'],
  design: ['Product Visionary', 'Interface Sculptor', 'Spatial UX Architect', 'Design System Maestro'],
  default: ['The Code Architect', 'Goa Hacker #2026', 'Product Hacker', 'Protocol Engineer', 'Tech Trailblazer']
};

export const MOTTOS = [
  'Shipping code by the Goa seashore 🌴⚡',
  'Building the decentralized future at HH Goa 2026',
  'Turns coffee & coconuts into zero-latency dApps ☕🥥',
  '100x dev mode activated in Palolem Beach',
  'Debugging smart contracts under palm trees 🥥💻',
  'AI Agents + Web3 + Goa Sun = Pure Magic ✨'
];

export const DEFAULT_AVATARS = [
  {
    id: 'cyber-hacker',
    name: 'Cyber Neon Avatar',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tech-builder',
    name: 'Tech Founder',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'creative-dev',
    name: 'Creative Dev',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'future-coder',
    name: 'Future Coder',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600'
  }
];

export function generateTitleForRole(roleOrStack: string): string {
  const normalized = roleOrStack.toLowerCase();
  if (normalized.includes('ai') || normalized.includes('agent') || normalized.includes('llm') || normalized.includes('prompt')) {
    return BUILDER_TITLES.ai[Math.floor(Math.random() * BUILDER_TITLES.ai.length)];
  }
  if (normalized.includes('solana') || normalized.includes('rust') || normalized.includes('anchor')) {
    return BUILDER_TITLES.solana[Math.floor(Math.random() * BUILDER_TITLES.solana.length)];
  }
  if (normalized.includes('contract') || normalized.includes('solidity') || normalized.includes('web3') || normalized.includes('defi') || normalized.includes('zk')) {
    return BUILDER_TITLES.web3[Math.floor(Math.random() * BUILDER_TITLES.web3.length)];
  }
  if (normalized.includes('ui') || normalized.includes('ux') || normalized.includes('design') || normalized.includes('css')) {
    return BUILDER_TITLES.design[Math.floor(Math.random() * BUILDER_TITLES.design.length)];
  }
  if (normalized.includes('front') || normalized.includes('react') || normalized.includes('next')) {
    return BUILDER_TITLES.frontend[Math.floor(Math.random() * BUILDER_TITLES.frontend.length)];
  }
  if (normalized.includes('full') || normalized.includes('stack')) {
    return BUILDER_TITLES.fullstack[Math.floor(Math.random() * BUILDER_TITLES.fullstack.length)];
  }
  return BUILDER_TITLES.default[Math.floor(Math.random() * BUILDER_TITLES.default.length)];
}

export function generateIdNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `GOA-2026-${num}`;
}
