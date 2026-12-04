export type SectionId =
  | 'overview'
  | 'date-plan'
  | 'steam-games'
  | 'roblox-tycoon'
  | 'ai-projects';

export type PlayMode = 'online-coop' | 'screenshare-copilot' | 'both';

export interface DatePlanMission {
  id: string;
  code: string;
  phase: string;
  title: string;
  tagline: string;
  duration: string;
  energyPower: number;
  antiClicheNote: string;
  p1Role: string;
  p2Role: string;
  steps: string[];
  jarvisPrompt: string;
  tools?: { label: string; url: string }[];
}

export interface SteamGame {
  id: string;
  title: string;
  steamUrl: string;
  ratingSummary: string;
  priceNote: string;
  playMode: PlayMode;
  playModeLabel: string;
  chaosRating: 1 | 2 | 3 | 4 | 5;
  vibeTags: string[];
  whyWeird: string;
  dateChallenge: string;
  estimatedSession: string;
  energyPower: number;
}

export interface RobloxTycoon {
  id: string;
  rank: 'champion' | 'runner-up';
  awardBadge: string;
  title: string;
  creator: string;
  robloxUrl: string;
  isSearchFallbackUrl?: boolean;
  statsLabel: string;
  whyTwoPlayerGreat: string;
  p1Role: string;
  p2Role: string;
  banterRule: string;
  chaosRating: 1 | 2 | 3 | 4 | 5;
  energyPower: number;
}

export interface AiStackLink {
  name: string;
  url: string;
}

export interface NicheAiProject {
  id: string;
  code: string;
  title: string;
  hook: string;
  category: string;
  timeEstimate: string;
  difficulty: 'Plug & Play' | 'Weekend Hack' | 'Unhinged Lab';
  stack: AiStackLink[];
  p1Role: string;
  p2Role: string;
  chaosMode: string;
  outputArtifact: string;
  energyPower: number;
}

export type LoadoutCategory = 'date-plan' | 'steam' | 'roblox' | 'ai-lab';

export interface LoadoutEntry {
  id: string;
  category: LoadoutCategory;
  title: string;
  subtitle: string;
  energyPower: number;
  url?: string;
}

export interface RouletteSelection {
  game:
    | { kind: 'steam'; item: SteamGame }
    | { kind: 'roblox'; item: RobloxTycoon };
  aiLab: NicheAiProject;
  ritual: DatePlanMission;
  spunAt: number;
}
