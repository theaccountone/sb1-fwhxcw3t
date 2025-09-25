import React from 'react';
import { GameStats } from '../types/game';
import { Coins, Star, Zap, TrendingUp } from 'lucide-react';

interface HeaderProps {
  money: number;
  stats: GameStats;
}

export const Header: React.FC<HeaderProps> = ({ money, stats }) => {
  const comboMultiplier = Math.min(1 + (stats.currentCombo * 0.1), 10);
  
  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 border-b border-slate-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Bubble Collector
        </h1>
        
        <div className="flex items-center gap-4">
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-600">
            <div className="flex items-center gap-2">
              <Coins className="text-yellow-400" size={20} />
              <span className="text-white font-bold text-xl">${money.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-600/50">
          <div className="flex items-center gap-2">
            <Star className="text-blue-400" size={16} />
            <span className="text-slate-300 text-sm">Niveau</span>
          </div>
          <div className="text-white font-bold">{stats.level}</div>
          <div className="text-blue-300 text-xs">
            EXP: {stats.experience.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-600/50">
          <div className="flex items-center gap-2">
            <Zap className="text-purple-400" size={16} />
            <span className="text-slate-300 text-sm">Combo</span>
          </div>
          <div className="text-white font-bold">{stats.currentCombo}</div>
          <div className="text-purple-300 text-xs">
            x{comboMultiplier.toFixed(1)} multiplicateur
          </div>
        </div>
        
        <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-600/50">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-green-400" size={16} />
            <span className="text-slate-300 text-sm">Trésors</span>
          </div>
          <div className="text-white font-bold">{stats.totalCoinsCollected.toLocaleString()}</div>
          <div className="text-green-300 text-xs">
            Record: {stats.bestCombo}
          </div>
        </div>
        
        <div className="bg-slate-800/30 rounded-lg p-3 border border-slate-600/50">
          <div className="flex items-center gap-2">
            <Star className="text-yellow-400" size={16} />
            <span className="text-slate-300 text-sm">Prestige</span>
          </div>
          <div className="text-white font-bold">{stats.prestigeLevel}</div>
          {stats.level >= 10 && (
            <div className="text-yellow-300 text-xs">
              Prestige disponible!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};