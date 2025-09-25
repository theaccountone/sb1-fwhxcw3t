import React from 'react';
import { GameStats, Achievement } from '../types/game';
import { BarChart3, Trophy, Star, Award, Clock, TrendingUp } from 'lucide-react';

interface StatisticsProps {
  stats: GameStats;
  achievements: Achievement[];
  money: number;
}

export const Statistics: React.FC<StatisticsProps> = ({ stats, achievements, money }) => {
  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const totalRewards = unlockedAchievements.reduce((sum, a) => sum + a.reward, 0);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="text-blue-400" size={24} />
          <h2 className="text-2xl font-bold text-white">Statistiques</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-900/30 rounded-lg p-4 border border-blue-500/30">
            <div className="text-blue-400 text-sm">Argent</div>
            <div className="text-white text-xl font-bold">${money.toLocaleString()}</div>
          </div>
          
          <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/30">
            <div className="text-purple-400 text-sm">Niveau</div>
            <div className="text-white text-xl font-bold">{stats.level}</div>
            <div className="text-purple-300 text-xs">
              EXP: {stats.experience.toLocaleString()}
            </div>
          </div>
          
          <div className="bg-green-900/30 rounded-lg p-4 border border-green-500/30">
            <div className="text-green-400 text-sm">Pièces Collectées</div>
            <div className="text-white text-xl font-bold">{stats.totalCoinsCollected.toLocaleString()}</div>
          </div>
          
          <div className="bg-yellow-900/30 rounded-lg p-4 border border-yellow-500/30">
            <div className="text-yellow-400 text-sm">Meilleur Combo</div>
            <div className="text-white text-xl font-bold">{stats.bestCombo}</div>
          </div>
          
          <div className="bg-red-900/30 rounded-lg p-4 border border-red-500/30">
            <div className="text-red-400 text-sm">Combo Actuel</div>
            <div className="text-white text-xl font-bold">{stats.currentCombo}</div>
          </div>
          
          <div className="bg-indigo-900/30 rounded-lg p-4 border border-indigo-500/30">
            <div className="text-indigo-400 text-sm">Total Gagné</div>
            <div className="text-white text-xl font-bold">${stats.totalMoneyEarned.toLocaleString()}</div>
          </div>
          
          <div className="bg-teal-900/30 rounded-lg p-4 border border-teal-500/30">
            <div className="text-teal-400 text-sm">Prestige</div>
            <div className="text-white text-xl font-bold">{stats.prestigeLevel}</div>
          </div>
          
          <div className="bg-orange-900/30 rounded-lg p-4 border border-orange-500/30">
            <div className="text-orange-400 text-sm">EXP Prochain</div>
            <div className="text-white text-xl font-bold">{stats.experienceToNext.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="text-yellow-400" size={24} />
            <h2 className="text-2xl font-bold text-white">Achievements</h2>
          </div>
          <div className="text-yellow-400">
            {unlockedAchievements.length}/{achievements.length} (+${totalRewards.toLocaleString()})
          </div>
        </div>
        
        <div className="space-y-3">
          {achievements.map(achievement => {
            const progress = Math.min((achievement.progress / achievement.requirement) * 100, 100);
            
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  achievement.unlocked
                    ? 'bg-yellow-900/30 border-yellow-500/50'
                    : 'bg-slate-900/30 border-slate-600/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      achievement.unlocked ? 'bg-yellow-600' : 'bg-slate-600'
                    }`}>
                      {achievement.unlocked ? (
                        <Award size={20} className="text-white" />
                      ) : (
                        <Star size={20} className="text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold ${
                        achievement.unlocked ? 'text-yellow-400' : 'text-white'
                      }`}>
                        {achievement.name}
                      </h3>
                      <p className="text-slate-400 text-sm mb-2">{achievement.description}</p>
                      
                      {!achievement.unlocked && (
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                      
                      <div className="text-sm mt-1 flex items-center justify-between">
                        <span className="text-slate-300">
                          {achievement.progress.toLocaleString()} / {achievement.requirement.toLocaleString()}
                        </span>
                        <span className="text-green-400">+${achievement.reward}</span>
                      </div>
                    </div>
                  </div>
                  
                  {achievement.unlocked && (
                    <div className="text-yellow-400 font-bold">✓</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};