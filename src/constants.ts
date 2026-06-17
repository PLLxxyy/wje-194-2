import { TeaBase, Topping, GameState, Achievement } from './types';

export const TEA_BASES: TeaBase[] = ['红茶', '绿茶', '乌龙'];

export const ALL_TOPPINGS: { name: Topping; cost: number; desc: string }[] = [
  { name: '珍珠', cost: 0,    desc: '经典黑糖珍珠，Q弹有嚼劲' },
  { name: '椰果', cost: 100,  desc: '清爽椰果，增添口感' },
  { name: '布丁', cost: 200,  desc: '滑嫩布丁，入口即化' },
  { name: '仙草', cost: 300,  desc: '清凉仙草，夏日必备' },
  { name: '芋圆', cost: 500,  desc: '手工芋圆，香糯可口' },
  { name: '红豆', cost: 800,  desc: '蜜红豆，甜蜜满分' },
];

export const SHOP_UPGRADES = [
  { level: 1, cost: 0,    name: '路边小摊',   desc: '简陋但温馨的小摊位', bonus: 0 },
  { level: 2, cost: 500,  name: '温馨小店',   desc: '有座位的小店铺', bonus: 0.1 },
  { level: 3, cost: 1500, name: '时尚茶饮店',  desc: '网红风格装修', bonus: 0.2 },
  { level: 4, cost: 3000, name: '精品茶室',   desc: '高端大气的精品店', bonus: 0.35 },
  { level: 5, cost: 6000, name: '旗舰店',    desc: '城市地标级店铺', bonus: 0.5 },
];

export const CUSTOMER_NAMES = [
  '小王', '阿花', '大明', '小红', '阿杰',
  '小美', '老张', '小丽', '阿强', '小芳',
  '大壮', '阿珍', '小龙', '小雪', '阿福',
  '小雨', '阿宝', '大鹏', '小燕', '阿豪',
];

export const SWEETNESS_LABELS = ['无糖', '少糖', '半糖', '多糖', '全糖'];
export const ICE_LABELS = ['去冰', '少冰', '正常冰', '多冰'];

export function getSweetnessLabel(val: number): string {
  if (val <= 12) return SWEETNESS_LABELS[0];
  if (val <= 37) return SWEETNESS_LABELS[1];
  if (val <= 62) return SWEETNESS_LABELS[2];
  if (val <= 87) return SWEETNESS_LABELS[3];
  return SWEETNESS_LABELS[4];
}

export function getIceLabel(val: number): string {
  if (val <= 12) return ICE_LABELS[0];
  if (val <= 37) return ICE_LABELS[1];
  if (val <= 62) return ICE_LABELS[2];
  return ICE_LABELS[3];
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'revenue_100',   name: '初出茅庐',   description: '累计收入达到 100 金币', category: 'revenue', target: 100,   reward: 30,  icon: '💰' },
  { id: 'revenue_500',   name: '小有积蓄',   description: '累计收入达到 500 金币', category: 'revenue', target: 500,   reward: 80,  icon: '💵' },
  { id: 'revenue_2000',  name: '财源广进',   description: '累计收入达到 2000 金币', category: 'revenue', target: 2000, reward: 200, icon: '💎' },
  { id: 'revenue_5000',  name: '富甲一方',   description: '累计收入达到 5000 金币', category: 'revenue', target: 5000, reward: 500, icon: '👑' },
  { id: 'revenue_10000', name: '奶茶大亨',   description: '累计收入达到 10000 金币', category: 'revenue', target: 10000, reward: 1000, icon: '🏆' },

  { id: 'topping_2', name: '配料新手', description: '解锁 2 种配料', category: 'topping', target: 2, reward: 50,  icon: '🧋' },
  { id: 'topping_4', name: '配料达人', description: '解锁 4 种配料', category: 'topping', target: 4, reward: 150, icon: '🍡' },
  { id: 'topping_6', name: '配料大师', description: '解锁全部 6 种配料', category: 'topping', target: 6, reward: 300, icon: '🌟' },

  { id: 'shop_2', name: '温馨小店',  description: '店铺升级到 2 级', category: 'shop', target: 2, reward: 100, icon: '🏪' },
  { id: 'shop_3', name: '时尚茶饮店', description: '店铺升级到 3 级', category: 'shop', target: 3, reward: 250, icon: '🏬' },
  { id: 'shop_4', name: '精品茶室',  description: '店铺升级到 4 级', category: 'shop', target: 4, reward: 500, icon: '🏛️' },
  { id: 'shop_5', name: '旗舰殿堂',  description: '店铺升级到 5 级', category: 'shop', target: 5, reward: 1000, icon: '🏰' },
];

export const DEFAULT_STATE: GameState = {
  gold: 50,
  day: 1,
  ordersCompletedToday: 0,
  dailyRevenue: 0,
  totalEarned: 50,
  shopLevel: 1,
  unlockedToppings: ['珍珠'],
  currentOrders: [],
  history: [],
  reviews: [],
  lastPlayTime: Date.now(),
  unlockedAchievements: [],
};

export const ORDERS_PER_DAY = 6;
export const MAX_ORDERS_VISIBLE = 4;
