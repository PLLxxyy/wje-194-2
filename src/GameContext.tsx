import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { GameState, Order, MadeDrink, OrderResult, Page, Topping, DailyRecord, Achievement } from './types';
import { DEFAULT_STATE, SHOP_UPGRADES, ACHIEVEMENTS } from './constants';
import { generateDayOrders, evaluateDrink, isOrderExpired } from './gameLogic';

const STORAGE_KEY = 'bubble_tea_shop_save';

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as GameState;
      return { ...DEFAULT_STATE, ...parsed };
    }
  } catch {}
  return { ...DEFAULT_STATE };
}

function saveState(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

interface GameContextType {
  state: GameState;
  page: Page;
  setPage: (p: Page) => void;
  activeOrder: Order | null;
  setActiveOrder: (o: Order | null) => void;
  startNewDay: () => void;
  submitDrink: (drink: MadeDrink) => OrderResult;
  removeExpiredOrders: () => void;
  buyTopping: (topping: Topping, cost: number) => boolean;
  upgradeShop: () => boolean;
  showToast: (msg: string) => void;
  toast: string | null;
  goldFlash: boolean;
  lastResult: OrderResult | null;
  setLastResult: (r: OrderResult | null) => void;
  resetGame: () => void;
  achievementPopup: Achievement | null;
  dismissAchievement: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(loadState);
  const [page, setPage] = useState<Page>('shop');
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [goldFlash, setGoldFlash] = useState(false);
  const [lastResult, setLastResult] = useState<OrderResult | null>(null);
  const [achievementPopup, setAchievementPopup] = useState<Achievement | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();
  const achievementQueue = useRef<Achievement[]>([]);
  const isShowingAchievement = useRef(false);

  // Persist state
  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  }, []);

  const flashGold = useCallback(() => {
    setGoldFlash(true);
    setTimeout(() => setGoldFlash(false), 500);
  }, []);

  const showNextAchievement = useCallback(() => {
    if (achievementQueue.current.length === 0) {
      isShowingAchievement.current = false;
      return;
    }
    const next = achievementQueue.current.shift()!;
    setAchievementPopup(next);
    isShowingAchievement.current = true;
  }, []);

  const dismissAchievement = useCallback(() => {
    setAchievementPopup(null);
    setTimeout(showNextAchievement, 300);
  }, [showNextAchievement]);

  const checkAchievements = useCallback((s: GameState): GameState => {
    let newState = s;
    const newlyUnlocked: Achievement[] = [];

    for (const ach of ACHIEVEMENTS) {
      if (newState.unlockedAchievements.includes(ach.id)) continue;

      let unlocked = false;
      switch (ach.category) {
        case 'revenue':
          unlocked = newState.totalEarned >= ach.target;
          break;
        case 'topping':
          unlocked = newState.unlockedToppings.length >= ach.target;
          break;
        case 'shop':
          unlocked = newState.shopLevel >= ach.target;
          break;
      }

      if (unlocked) {
        newlyUnlocked.push(ach);
        newState = {
          ...newState,
          gold: newState.gold + ach.reward,
          unlockedAchievements: [...newState.unlockedAchievements, ach.id],
        };
      }
    }

    if (newlyUnlocked.length > 0) {
      for (const ach of newlyUnlocked) {
        achievementQueue.current.push(ach);
      }
      if (!isShowingAchievement.current) {
        showNextAchievement();
      }
    }

    return newState;
  }, [showNextAchievement]);

  const startNewDay = useCallback(() => {
    setState(prev => {
      const orders = generateDayOrders(prev.unlockedToppings, prev.day);
      return {
        ...prev,
        currentOrders: orders,
        ordersCompletedToday: 0,
        dailyRevenue: 0,
        lastPlayTime: Date.now(),
      };
    });
    showToast('新的一天开始了！');
    setPage('shop');
  }, [showToast]);

  const removeExpiredOrders = useCallback(() => {
    setState(prev => {
      const validOrders = prev.currentOrders.filter(o => !isOrderExpired(o));
      if (validOrders.length === prev.currentOrders.length) return prev;
      return { ...prev, currentOrders: validOrders };
    });
  }, []);

  const submitDrink = useCallback((drink: MadeDrink): OrderResult => {
    if (!activeOrder) throw new Error('No active order');

    const result = evaluateDrink(activeOrder, drink, state.shopLevel);

    setState(prev => {
      const newOrders = prev.currentOrders.filter(o => o.id !== activeOrder.id);
      const completed = prev.ordersCompletedToday + 1;
      const newRevenue = prev.dailyRevenue + result.totalReward;
      const newGold = prev.gold + result.totalReward;

      // Keep last 20 reviews
      const newReviews = [result, ...prev.reviews].slice(0, 20);

      let updatedState = {
        ...prev,
        gold: newGold,
        currentOrders: newOrders,
        ordersCompletedToday: completed,
        dailyRevenue: newRevenue,
        totalEarned: prev.totalEarned + result.totalReward,
        reviews: newReviews,
        lastPlayTime: Date.now(),
      };

      // If all orders done, end the day
      if (newOrders.length === 0) {
        const avgSat = newReviews.length > 0
          ? newReviews.slice(0, completed).reduce((s, r) => s + r.satisfaction, 0) / Math.min(completed, newReviews.length)
          : 0;

        const record: DailyRecord = {
          day: prev.day,
          revenue: newRevenue,
          ordersCompleted: completed,
          avgSatisfaction: Math.round(avgSat),
        };

        updatedState = {
          ...updatedState,
          day: prev.day + 1,
          history: [...prev.history, record],
        };
      }

      return checkAchievements(updatedState);
    });

    flashGold();
    return result;
  }, [activeOrder, state.shopLevel, flashGold, checkAchievements]);

  const buyTopping = useCallback((topping: Topping, cost: number): boolean => {
    if (state.gold < cost) {
      showToast('金币不足！');
      return false;
    }
    if (state.unlockedToppings.includes(topping)) {
      showToast('已经拥有这个配料了');
      return false;
    }
    setState(prev => {
      const newState = {
        ...prev,
        gold: prev.gold - cost,
        unlockedToppings: [...prev.unlockedToppings, topping],
      };
      return checkAchievements(newState);
    });
    flashGold();
    showToast(`解锁了「${topping}」！`);
    return true;
  }, [state.gold, state.unlockedToppings, showToast, flashGold, checkAchievements]);

  const upgradeShop = useCallback((): boolean => {
    const nextLevel = state.shopLevel + 1;
    const upgrade = SHOP_UPGRADES.find(u => u.level === nextLevel);
    if (!upgrade) {
      showToast('已经是最高级了！');
      return false;
    }
    if (state.gold < upgrade.cost) {
      showToast('金币不足！');
      return false;
    }
    setState(prev => {
      const newState = {
        ...prev,
        gold: prev.gold - upgrade.cost,
        shopLevel: nextLevel,
      };
      return checkAchievements(newState);
    });
    flashGold();
    showToast(`店铺升级为「${upgrade.name}」！`);
    return true;
  }, [state.gold, state.shopLevel, showToast, flashGold, checkAchievements]);

  const resetGame = useCallback(() => {
    setState({ ...DEFAULT_STATE, lastPlayTime: Date.now() });
    setPage('shop');
    setActiveOrder(null);
    setLastResult(null);
    setAchievementPopup(null);
    achievementQueue.current = [];
    isShowingAchievement.current = false;
    showToast('游戏已重置');
  }, [showToast]);

  return (
    <GameContext.Provider value={{
      state, page, setPage,
      activeOrder, setActiveOrder,
      startNewDay, submitDrink, removeExpiredOrders,
      buyTopping, upgradeShop,
      showToast, toast, goldFlash,
      lastResult, setLastResult,
      resetGame,
      achievementPopup, dismissAchievement,
    }}>
      {children}
    </GameContext.Provider>
  );
}
