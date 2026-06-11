import { CategoryProfit, MemberRepurchase, DailySummary, SalesTrend } from '@/types';

export const categoryProfits: CategoryProfit[] = [
  {
    category: '饮料',
    sales: 4580,
    cost: 2850,
    profit: 1730,
    profitRate: 37.8,
    orderCount: 286
  },
  {
    category: '休闲食品',
    sales: 3260,
    cost: 1980,
    profit: 1280,
    profitRate: 39.3,
    orderCount: 198
  },
  {
    category: '乳制品',
    sales: 2180,
    cost: 1560,
    profit: 620,
    profitRate: 28.4,
    orderCount: 156
  },
  {
    category: '方便食品',
    sales: 1520,
    cost: 980,
    profit: 540,
    profitRate: 35.5,
    orderCount: 89
  },
  {
    category: '糖果巧克力',
    sales: 1860,
    cost: 1120,
    profit: 740,
    profitRate: 39.8,
    orderCount: 124
  },
  {
    category: '烘焙食品',
    sales: 1280,
    cost: 820,
    profit: 460,
    profitRate: 35.9,
    orderCount: 78
  }
];

export const memberRepurchases: MemberRepurchase[] = [
  {
    period: '本周',
    memberCount: 328,
    repurchaseCount: 156,
    repurchaseRate: 47.6,
    avgOrderAmount: 52.8
  },
  {
    period: '本月',
    memberCount: 856,
    repurchaseCount: 428,
    repurchaseRate: 50.0,
    avgOrderAmount: 48.5
  },
  {
    period: '上月',
    memberCount: 720,
    repurchaseCount: 336,
    repurchaseRate: 46.7,
    avgOrderAmount: 45.2
  }
];

export const dailySummary: DailySummary = {
  date: '2024年6月10日',
  totalSales: 12680,
  orderCount: 156,
  avgOrderAmount: 81.3,
  traffic: 328,
  conversionRate: 47.6,
  memberSales: 5680,
  memberCount: 86,
  profit: 4280,
  profitRate: 33.8
};

export const weekSalesTrend: SalesTrend[] = [
  { date: '周一', sales: 9800, orders: 120 },
  { date: '周二', sales: 10500, orders: 132 },
  { date: '周三', sales: 11200, orders: 140 },
  { date: '周四', sales: 9600, orders: 118 },
  { date: '周五', sales: 12800, orders: 158 },
  { date: '周六', sales: 15600, orders: 192 },
  { date: '周日', sales: 14200, orders: 175 }
];
