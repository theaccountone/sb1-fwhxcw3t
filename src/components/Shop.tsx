import React from 'react';
import { Upgrade } from '../types/game';
import { getUpgradeCost } from '../utils/gameLogic';
import { ShoppingCart, Zap, Target, Bot, Sparkles, Clover } from 'lucide-react';

interface ShopProps {
  upgrades: Upgrade[];
  money: number;
  onPurchase: (upgradeId: string) => void;
}

const upgradeIcons = {
  clickPower: Zap,
  coinFrequency: Target,
  autoCollector: Bot,
  comboMultiplier: Sparkles,
  rareChance: Clover
};

export const Shop: React.FC<ShopProps> = ({ upgrades, money, onPurchase }) => {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center gap-2 mb-6">
        <ShoppingCart className="text-yellow-400" size={24} />
        <h2 className="text-2xl font-bold text-white">Shop</h2>
      </div>
      
      <div className="space-y-4">
        {upgrades.map(upgrade => {
          const cost = getUpgradeCost(upgrade.baseCost, upgrade.currentLevel);
          const canAfford = money >= cost;
          const isMaxLevel = upgrade.currentLevel >= upgrade.maxLevel;
          const Icon = upgradeIcons[upgrade.type];
          
          return (
            <div
              key={upgrade.id}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                isMaxLevel 
                  ? 'bg-green-900/20 border-green-500/30'
                  : canAfford
                    ? 'bg-blue-900/20 border-blue-500/30 hover:border-blue-400/50 cursor-pointer hover:bg-blue-800/30'
                    : 'bg-slate-900/20 border-slate-600/30 opacity-60'
              }`}
              onClick={() => canAfford && !isMaxLevel && onPurchase(upgrade.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    isMaxLevel ? 'bg-green-600' : canAfford ? 'bg-blue-600' : 'bg-slate-600'
                  }`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{upgrade.name}</h3>
                    <p className="text-slate-400 text-sm mb-2">{upgrade.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-blue-400">
                        Niveau: {upgrade.currentLevel}/{upgrade.maxLevel}
                      </span>
                      {upgrade.type === 'clickPower' && (
                        <span className="text-green-400">
                          +{(upgrade.currentLevel * 50)}% gains
                        </span>
                      )}
                      {upgrade.type === 'coinFrequency' && (
                        <span className="text-green-400">
                          -{upgrade.currentLevel * 50}ms spawn
                        </span>
                      )}
                      {upgrade.type === 'comboMultiplier' && (
                        <span className="text-green-400">
                          +{(upgrade.currentLevel * 20)}% combo
                        </span>
                      )}
                      {upgrade.type === 'rareChance' && (
                        <span className="text-green-400">
                          +{(upgrade.currentLevel * 2)}% rare
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  {isMaxLevel ? (
                    <div className="bg-green-600 px-3 py-1 rounded-full text-white text-sm font-semibold">
                      MAX
                    </div>
                  ) : (
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      canAfford ? 'bg-yellow-600 text-white' : 'bg-slate-600 text-slate-400'
                    }`}>
                      ${cost.toLocaleString()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};