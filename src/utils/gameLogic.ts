import { CentralCoin, FloatingText, GameStats, Upgrade, Achievement } from '../types/game';

export const COIN_TYPES = {
  copper: { color: '#CD7F32', multiplier: 1, rarity: 0.4, shapes: ['coin'] },
  silver: { color: '#C0C0C0', multiplier: 2, rarity: 0.25, shapes: ['coin', 'gem'] },
  gold: { color: '#FFD700', multiplier: 5, rarity: 0.2, shapes: ['coin', 'gem'] },
  diamond: { color: '#B9F2FF', multiplier: 10, rarity: 0.08, shapes: ['crystal', 'gem'] },
  ruby: { color: '#E0115F', multiplier: 15, rarity: 0.05, shapes: ['crystal', 'treasure'] },
  emerald: { color: '#50C878', multiplier: 25, rarity: 0.015, shapes: ['treasure', 'artifact'] },
  legendary: { color: '#9400D3', multiplier: 50, rarity: 0.005, shapes: ['artifact', 'relic'] }
};

export const COIN_EMOJIS = {
  copper: ['🪙', '🥉', '⚪', '🔶'],
  silver: ['🥈', '⚪', '💿', '🔘'],
  gold: ['🥇', '🪙', '💰', '✨'],
  diamond: ['💎', '💠', '🔷', '❄️'],
  ruby: ['💎', '🔴', '❤️', '🔥'],
  emerald: ['💚', '🟢', '🍀', '🌿'],
  legendary: ['👑', '🏆', '⭐', '🌟', '💫', '🔮', '🎭']
};

export const createCoin = (canvasWidth: number, canvasHeight: number, rareChanceBonus: number = 0): Coin => {
  const rand = Math.random() + rareChanceBonus;
}
export const createInitialCentralCoin = (): CentralCoin => ({
  level: 1,
  baseValue: 1,
  currentValue: 1,
  type: 'copper',
  clicksToUpgrade: 10,
  totalClicks: 0,
  lastClickTime: 0
});

export const createFloatingText = (x: number, y: number, value: number, isCombo: boolean = false): FloatingText => ({
  id: Math.random().toString(36).substr(2, 9),
  x: x + (Math.random() - 0.5) * 40,
  y: y + (Math.random() - 0.5) * 20,
  text: isCombo ? `+$${value} (x${Math.floor(value/10)})` : `+$${value}`,
  color: isCombo ? '#FFD700' : '#00FF00',
  createdAt: Date.now()
});

export const upgradeCentralCoin = (coin: CentralCoin): CentralCoin => {
  const newLevel = coin.level + 1;
  let newType = coin.type;
  
  // Évolution du type de pièce selon le niveau
  if (newLevel >= 100) newType = 'legendary';
  else if (newLevel >= 75) newType = 'emerald';
  else if (newLevel >= 50) newType = 'ruby';
  else if (newLevel >= 30) newType = 'diamond';
  else if (newLevel >= 15) newType = 'gold';
  else if (newLevel >= 5) newType = 'silver';
  
  return {
    ...coin,
    level: newLevel,
    baseValue: Math.floor(coin.baseValue * 1.5),
    currentValue: Math.floor(coin.baseValue * 1.5),
    type: newType,
    clicksToUpgrade: Math.floor(coin.clicksToUpgrade * 1.2),
    totalClicks: 0
  };
};

export const calculateComboMultiplier = (combo: number): number => {
  return Math.min(1 + (combo * 0.1), 10); // Max 10x multiplier
};

export const calculateLevelProgress = (experience: number): { level: number; experienceToNext: number } => {
  const level = Math.floor(Math.sqrt(experience / 100)) + 1;
  const experienceToNext = Math.pow(level, 2) * 100 - experience;
  return { level, experienceToNext };
};

export const getUpgradeCost = (baseCost: number, level: number): number => {
  return Math.floor(baseCost * Math.pow(1.5, level));
};

export const createInitialUpgrades = (): Upgrade[] => [
  {
    id: 'clickPower',
    name: 'Midas Touch',
    description: 'Augmente la valeur des pièces collectées',
    baseCost: 100,
    currentLevel: 0,
    maxLevel: 50,
    effect: 1,
    type: 'clickPower'
  },
  {
    id: 'coinFrequency',
    name: 'Treasure Rain',
    description: 'Plus de pièces apparaissent fréquemment',
    baseCost: 250,
    currentLevel: 0,
    maxLevel: 25,
    effect: 1,
    type: 'coinFrequency'
  },
  {
    id: 'autoCollector',
    name: 'Magic Magnet',
    description: 'Collecte automatiquement les pièces',
    baseCost: 500,
    currentLevel: 0,
    maxLevel: 20,
    effect: 0,
    type: 'autoCollector'
  },
  {
    id: 'comboMultiplier',
    name: 'Treasure Hunter',
    description: 'Améliore les bonus de combo',
    baseCost: 1000,
    currentLevel: 0,
    maxLevel: 15,
    effect: 1,
    type: 'comboMultiplier'
  },
  {
    id: 'rareChance',
    name: 'Dragon\'s Luck',
    description: 'Plus de chance de trouver des trésors rares',
    baseCost: 2000,
    currentLevel: 0,
    maxLevel: 10,
    effect: 0,
    type: 'rareChance'
  }
];

export const createInitialAchievements = (): Achievement[] => [
  {
    id: 'firstCoin',
    name: 'Premier Trésor',
    description: 'Collecter votre première pièce',
    requirement: 1,
    progress: 0,
    unlocked: false,
    reward: 50,
    type: 'coinsCollected'
  },
  {
    id: 'hundred',
    name: 'Collectionneur',
    description: 'Collecter 100 pièces',
    requirement: 100,
    progress: 0,
    unlocked: false,
    reward: 500,
    type: 'coinsCollected'
  },
  {
    id: 'millionaire',
    name: 'Millionnaire',
    description: 'Gagner 1 million d\'argent',
    requirement: 1000000,
    progress: 0,
    unlocked: false,
    reward: 10000,
    type: 'moneyEarned'
  },
  {
    id: 'comboMaster',
    name: 'Chasseur de Trésors',
    description: 'Atteindre un combo de 50 collectes',
    requirement: 50,
    progress: 0,
    unlocked: false,
    reward: 2000,
    type: 'combo'
  },
  {
    id: 'levelTen',
    name: 'Niveau 10',
    description: 'Atteindre le niveau 10',
    requirement: 10,
    progress: 0,
    unlocked: false,
    reward: 1000,
    type: 'level'
  }
];