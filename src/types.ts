export type TeaBase = '红茶' | '绿茶' | '乌龙';
export type Topping = '珍珠' | '椰果' | '布丁' | '仙草' | '芋圆' | '红豆';

export interface Order {
  id: string;
  customerName: string;
  desiredTea: TeaBase;
  desiredToppings: Topping[];
  desiredSweetness: number;   // 0-100
  desiredIce: number;         // 0-100
  baseReward: number;
  timeLimit: number;          // seconds
  createdAt: number;          // timestamp
}

export interface MadeDrink {
  tea: TeaBase;
  toppings: Topping[];
  sweetness: number;
  ice: number;
}

export interface OrderResult {
  order: Order;
  drink: MadeDrink;
  satisfaction: number;       // 0-100
  tip: number;
  totalReward: number;
  review: string;
  stars: number;              // 1-5
}

export interface DailyRecord {
  day: number;
  revenue: number;
  ordersCompleted: number;
  avgSatisfaction: number;
}

export type AchievementCategory = 'revenue' | 'topping' | 'shop';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  target: number;
  reward: number;
  icon: string;
}

export interface GameState {
  gold: number;
  day: number;
  ordersCompletedToday: number;
  dailyRevenue: number;
  totalEarned: number;
  shopLevel: number;          // 1-5
  unlockedToppings: Topping[];
  currentOrders: Order[];
  history: DailyRecord[];
  reviews: OrderResult[];
  lastPlayTime: number;
  unlockedAchievements: string[];
}

export type Page = 'shop' | 'making' | 'upgrade' | 'stats' | 'achievements';
