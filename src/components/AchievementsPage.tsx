import React from 'react';
import { useGame } from '../GameContext';
import { ACHIEVEMENTS } from '../constants';
import { AchievementCategory } from '../types';

const CATEGORY_INFO: Record<AchievementCategory, { label: string; icon: string }> = {
  revenue: { label: '累计收入', icon: '💰' },
  topping: { label: '解锁配料', icon: '🧋' },
  shop: { label: '店铺等级', icon: '🏪' },
};

export default function AchievementsPage() {
  const { state } = useGame();

  const unlockedCount = state.unlockedAchievements.length;
  const totalCount = ACHIEVEMENTS.length;
  const progress = Math.round((unlockedCount / totalCount) * 100);

  const categories: AchievementCategory[] = ['revenue', 'topping', 'shop'];

  return (
    <div>
      <div className="card">
        <div className="card-title">🏆 成就</div>
        <div className="achievement-overview">
          <div className="achievement-progress-ring">
            <div className="achievement-progress-value">
              <div style={{ fontSize: 24, fontWeight: 700 }}>{unlockedCount}/{totalCount}</div>
              <div style={{ fontSize: 12, color: '#999' }}>已解锁</div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>
              完成度 {progress}%
            </div>
            <div className="achievement-progress-bar">
              <div
                className="achievement-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
              已获得奖励：{ACHIEVEMENTS
                .filter(a => state.unlockedAchievements.includes(a.id))
                .reduce((s, a) => s + a.reward, 0)} 金币
            </div>
          </div>
        </div>
      </div>

      {categories.map(cat => {
        const catAchievements = ACHIEVEMENTS.filter(a => a.category === cat);
        const catUnlocked = catAchievements.filter(a => state.unlockedAchievements.includes(a.id)).length;

        return (
          <div key={cat} className="card">
            <div className="card-title">
              {CATEGORY_INFO[cat].icon} {CATEGORY_INFO[cat].label}
              <span style={{ fontSize: 12, color: '#999', fontWeight: 400, marginLeft: 8 }}>
                ({catUnlocked}/{catAchievements.length})
              </span>
            </div>
            <div className="achievement-list">
              {catAchievements.map(ach => {
                const unlocked = state.unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`achievement-item ${unlocked ? 'unlocked' : 'locked'}`}
                  >
                    <div className="achievement-icon">
                      {unlocked ? ach.icon : '🔒'}
                    </div>
                    <div className="achievement-info">
                      <div className="achievement-name">
                        {ach.name}
                        {unlocked && <span className="achievement-badge">已达成</span>}
                      </div>
                      <div className="achievement-desc">{ach.description}</div>
                      <div className="achievement-reward">
                        🎁 奖励: {ach.reward} 金币
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
