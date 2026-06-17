import React from 'react';
import { GameProvider, useGame } from './GameContext';
import { Page } from './types';
import ShopHome from './components/ShopHome';
import MakingPage from './components/MakingPage';
import UpgradeShop from './components/UpgradeShop';
import StatsPage from './components/StatsPage';
import AchievementsPage from './components/AchievementsPage';
import Toast from './components/Toast';
import AchievementToast from './components/AchievementToast';
import { ACHIEVEMENTS } from './constants';

const NAV_ITEMS: { page: Page; icon: string; label: string }[] = [
  { page: 'shop', icon: '🏠', label: '店铺' },
  { page: 'upgrade', icon: '🛒', label: '升级' },
  { page: 'stats', icon: '📊', label: '统计' },
  { page: 'achievements', icon: '🏆', label: '成就' },
];

function AppContent() {
  const { page, setPage, state, goldFlash } = useGame();

  const achievementProgress = state.unlockedAchievements.length;
  const achievementTotal = ACHIEVEMENTS.length;

  return (
    <>
      {/* Header */}
      <div className="app-header">
        <h1>🧋 奶茶店</h1>
        <div className="header-stats">
          <span className={goldFlash ? 'gold-flash' : ''}>
            💰 {state.gold}
          </span>
          <span>📅 第{state.day}天</span>
        </div>
      </div>

      {/* Page Content */}
      <div className="main-content">
        {page === 'shop' && <ShopHome />}
        {page === 'making' && <MakingPage />}
        {page === 'upgrade' && <UpgradeShop />}
        {page === 'stats' && <StatsPage />}
        {page === 'achievements' && <AchievementsPage />}
      </div>

      {/* Navigation (hidden during making) */}
      {page !== 'making' && (
        <nav className="nav-bar">
          {NAV_ITEMS.map(item => (
            <button
              key={item.page}
              className={`nav-item ${page === item.page ? 'active' : ''}`}
              onClick={() => setPage(item.page)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.page === 'achievements' && achievementProgress > 0 && (
                <span className="nav-badge">{achievementProgress}/{achievementTotal}</span>
              )}
            </button>
          ))}
        </nav>
      )}

      <Toast />
      <AchievementToast />
    </>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
