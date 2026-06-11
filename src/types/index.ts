// 统计数据
export interface StatItem {
  label: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'flat';
  trendValue?: string;
  color?: string;
}

// 快速入口
export interface QuickEntryItem {
  key: string;
  label: string;
  icon: string;
  color?: string;
  bgColor?: string;
  path?: string;
}

// 通知
export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  time: string;
  type: 'system' | 'promotion' | 'task';
  read: boolean;
}

// 待办事项
export interface TodoItem {
  id: string;
  title: string;
  desc: string;
  level: 'high' | 'medium' | 'low';
  status: 'pending' | 'done';
}

// 商品
export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
  unit: string;
  image?: string;
}

// 盘点记录
export interface InventoryRecord {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  systemStock: number;
  actualStock: number;
  diff: number;
  diffType: 'profit' | 'loss' | 'even';
  unit: string;
  price: number;
  remark?: string;
  createTime: string;
}

// 补货建议
export interface ReplenishmentItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  category: string;
  currentStock: number;
  minStock: number;
  suggestQty: number;
  unit: string;
  price: number;
  supplier?: string;
}

// 临期商品
export interface ExpiringProduct {
  id: string;
  productName: string;
  sku: string;
  expireDate: string;
  daysLeft: number;
  stock: number;
  unit: string;
  originalPrice: number;
  discountPrice?: number;
  status: 'warning' | 'urgent' | 'expired';
}

// 促销活动
export interface PromotionItem {
  id: string;
  title: string;
  type: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'ongoing' | 'ended';
  confirmed: boolean;
  photoUrl?: string;
  remark?: string;
}

// 任务
export interface TaskItem {
  id: string;
  title: string;
  desc: string;
  assignee: string;
  assigner: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'doing' | 'done';
  deadline: string;
  createTime: string;
}

// 交接班记录
export interface ShiftRecord {
  id: string;
  date: string;
  shift: string;
  handover: string;
  takeover: string;
  cashAmount: number;
  remark?: string;
  matters?: string[];
  createTime: string;
}

// 员工
export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  status: 'on' | 'off';
}

// 品类毛利
export interface CategoryProfit {
  category: string;
  sales: number;
  cost: number;
  profit: number;
  profitRate: number;
  orderCount: number;
}

// 会员复购
export interface MemberRepurchase {
  period: string;
  memberCount: number;
  repurchaseCount: number;
  repurchaseRate: number;
  avgOrderAmount: number;
}

// 日结摘要
export interface DailySummary {
  date: string;
  totalSales: number;
  orderCount: number;
  avgOrderAmount: number;
  traffic: number;
  conversionRate: number;
  memberSales: number;
  memberCount: number;
  profit: number;
  profitRate: number;
}

// 销售趋势
export interface SalesTrend {
  date: string;
  sales: number;
  orders: number;
}
