import React, { useState, useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { Header } from './components/Header';
import { GameArea } from './components/GameArea';
import { Shop } from './components/Shop';
import { Statistics } from './components/Statistics';
import { PrestigeModal } from './components/PrestigeModal';
import { Settings, Crown, BarChart3, ShoppingCart, Play } from 'lucide-react';

type ActiveTab = 'game' | 'shop' | 'stats';

function App() {
  const {
    gameState,
    setCanvasSize,
    handleCoinClick,
    purchaseUpgrade,
    resetCombo,
    prestige,
    saveGame
  } = useGameState();

  const [activeTab, setActiveTab] = useState<ActiveTab>('game');
  const [showPrestigeModal, setShowPrestigeModal] = useState(false);

  // Reset combo after 3 seconds of inactivity
  useEffect(() => {
    const timer = setTimeout(() => {
      if (gameState.stats.currentCombo > 0) {
        resetCombo();
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [gameState.stats.currentCombo, resetCombo]);

  // Auto-save every minute
  useEffect(() => {
    const interval = setInterval(() => {
      saveGame();
    }, 60000);

    return () => clearInterval(interval);
  }, [saveGame]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header money={gameState.money} stats={gameState.stats} />
      
      {/* Navigation */}
      <div className="bg-slate-800/50 border-b border-slate-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex">
              <button
                onClick={() => setActiveTab('game')}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'game'
                    ? 'border-blue-500 text-blue-400 bg-blue-900/20'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <Play size={18} />
                Jeu
              </button>
              <button
                onClick={() => setActiveTab('shop')}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'shop'
                    ? 'border-yellow-500 text-yellow-400 bg-yellow-900/20'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <ShoppingCart size={18} />
                Shop
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'stats'
                    ? 'border-green-500 text-green-400 bg-green-900/20'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <BarChart3 size={18} />
                Stats
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              {gameState.stats.level >= 10 && (
                <button
                  onClick={() => setShowPrestigeModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg transition-colors font-semibold"
                >
                  <Crown size={16} />
                  Prestige
                </button>
              )}
              <button
                onClick={saveGame}
                className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors"
              >
                <Settings size={16} />
                Sauver
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        {activeTab === 'game' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                Collectez les trésors magiques pour gagner de l'argent! 💰
              </h2>
              <p className="text-slate-400">
                Plus vous êtes rapide, plus votre combo augmente. Les trésors rares valent plus d'argent!
              </p>
            </div>
            
            <GameArea
              centralCoin={gameState.centralCoin}
              floatingTexts={gameState.floatingTexts}
              onCoinClick={() => handleCoinClick()}
              onCanvasResize={setCanvasSize}
            />
            
            {gameState.stats.currentCombo > 0 && (
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-purple-900/30 border border-purple-500/50 rounded-full px-4 py-2">
                  <span className="text-purple-400 font-semibold">Combo:</span>
                  <span className="text-white font-bold text-xl">{gameState.stats.currentCombo}</span>
                  <span className="text-purple-300">
                    (x{Math.min(1 + (gameState.stats.currentCombo * 0.1), 10).toFixed(1)})
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'shop' && (
          <Shop
            upgrades={gameState.upgrades}
            money={gameState.money}
            onPurchase={purchaseUpgrade}
          />
        )}

        {activeTab === 'stats' && (
          <Statistics
            stats={gameState.stats}
            achievements={gameState.achievements}
            money={gameState.money}
          />
        )}
      </div>

      <PrestigeModal
        isOpen={showPrestigeModal}
        stats={gameState.stats}
        onClose={() => setShowPrestigeModal(false)}
        onPrestige={prestige}
      />
    </div>
  );
}

export default App;