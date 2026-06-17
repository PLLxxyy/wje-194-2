import React from 'react';
import { useGame } from '../GameContext';

export default function AchievementToast() {
  const { achievementPopup, dismissAchievement } = useGame();

  if (!achievementPopup) return null;

  return (
    <div className="achievement-toast-overlay" onClick={dismissAchievement}>
      <div className="achievement-toast" onClick={e => e.stopPropagation()}>
        <div className="achievement-toast-icon">
          {achievementPopup.icon}
        </div>
        <div className="achievement-toast-badge">🎉 成就解锁</div>
        <div className="achievement-toast-name">{achievementPopup.name}</div>
        <div className="achievement-toast-desc">{achievementPopup.description}</div>
        <div className="achievement-toast-reward">
          🎁 奖励 +{achievementPopup.reward} 金币
        </div>
        <button className="achievement-toast-btn" onClick={dismissAchievement}>
          太棒了！
        </button>
      </div>
    </div>
  );
}
