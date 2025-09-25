export interface CentralCoin {
  level: number;
  baseValue: number;
  currentValue: number;
  type: 'copper' | 'silver' | 'gold' | 'diamond' | 'ruby' | 'emerald' | 'legendary';
  clicksToUpgrade: number;
  totalClicks: number;
  lastClickTime: number;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  createdAt: number;
}

export interface GameStats {
  totalCoinsCollected: number;
  totalMoneyEarned: number;
  bestCombo: number;
  currentCombo: number;
  level: number;
  experience: number;
  experienceToNext: number;
  prestigeLevel: number;
  totalPlayTime: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  currentLevel: number;
  maxLevel: number;
  effect: number;
  type: 'clickPower' | 'coinFrequency' | 'autoCollector' | 'comboMultiplier' | 'rareChance';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  requirement: number;
  progress: number;
  unlocked: boolean;
  reward: number;
  type: 'coinsCollected' | 'moneyEarned' | 'combo' | 'level' | 'prestige';
}

export interface GameState {
  money: number;
  stats: GameStats;
  upgrades: Upgrade[];
  achievements: Achievement[];
  centralCoin: CentralCoin;
  floatingTexts: FloatingText[];
  settings: {
    soundEnabled: boolean;
    particlesEnabled: boolean;
    autoSave: boolean;
  };
  lastSaved: number;
}