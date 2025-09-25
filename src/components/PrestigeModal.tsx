import React from 'react';
import { GameStats } from '../types/game';
import { Crown, ArrowRight, Gift } from 'lucide-react';

interface PrestigeModalProps {
  isOpen: boolean;
  stats: GameStats;
  onClose: () => void;
  onPrestige: () => void;
}

export const PrestigeModal: React.FC<PrestigeModalProps> = ({ 
  isOpen, 
  stats, 
  onClose, 
  onPrestige 
}) => {
  if (!isOpen) return null;

  const prestigeBonus = Math.floor(stats.level / 10) * 1000;
  const canPrestige = stats.level >= 10;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-600 max-w-md w-full mx-4">
        <div className="text-center">
          <div className="bg-yellow-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Crown className="text-white" size={32} />
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-4">Prestige</h2>
          
          <p className="text-slate-300 mb-6">
            Le prestige vous permet de recommencer avec des bonus permanents.
            Vous perdrez votre progression actuelle mais gagnerez des avantages.
          </p>
          
          <div className="bg-slate-900/50 rounded-lg p-4 mb-6">
            <h3 className="text-yellow-400 font-semibold mb-2">Récompenses:</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Argent de départ:</span>
                <span className="text-green-400 flex items-center gap-1">
                  <Gift size={16} />
                  ${prestigeBonus.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Niveau prestige:</span>
                <span className="text-yellow-400">
                  {stats.prestigeLevel} <ArrowRight size={16} className="inline" /> {stats.prestigeLevel + 1}
                </span>
              </div>
            </div>
          </div>
          
          {!canPrestige && (
            <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4 mb-6">
              <p className="text-red-300 text-sm">
                Vous devez atteindre le niveau 10 pour débloquer le prestige.
                Niveau actuel: {stats.level}
              </p>
            </div>
          )}
          
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={() => {
                onPrestige();
                onClose();
              }}
              disabled={!canPrestige}
              className={`flex-1 px-6 py-3 rounded-lg transition-colors font-semibold ${
                canPrestige
                  ? 'bg-yellow-600 hover:bg-yellow-500 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              Prestige
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};