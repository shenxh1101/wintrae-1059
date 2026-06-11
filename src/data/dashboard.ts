import { StatItem, QuickEntryItem, NoticeItem, TodoItem, SalesTrend } from '@/types';

export const todayStats: StatItem[] = [
  {
    label: '今日销售额',
    value: '12,680',
    unit: '元',
    trend: 'up',
    trendValue: '+12.5%',
    color: '#ff7d00'
  },
  {
    label: '今日客流',
    value: '328',
    unit: '人',
    trend: 'up',
    trendValue: '+8.3%',
    color: '#165dff'
  },
  {
    label: '客单价',
    value: '38.7',
    unit: '元',
    trend: 'up',
    trendValue: '+3.8%',
    color: '#00b42a'
  },
  {
    label: '订单数',
    value: '156',
    unit: '单',
    trend: 'flat',
    trendValue: '+0.5%',
    color: '#722ed1'
  }
];

export const quickEntries: QuickEntryItem[] = [
  {
    key: 'scan',
    label: '扫码查库存',
    icon: '📱',
    color: '#165dff',
    bgColor: '#e8f3ff'
  },
  {
    key: 'inventory',
    label: '商品盘点',
    icon: '📋',
    color: '#ff7d00',
    bgColor: '#fff7e6'
  },
  {
    key: 'replenishment',
    label: '补货建议',
    icon: '📦',
    color: '#00b42a',
    bgColor: '#e8ffea'
  },
  {
    key: 'promotion',
    label: '促销执行',
    icon: '🏷️',
    color: '#f53f3f',
    bgColor: '#ffece8'
  },
  {
    key: 'task',
    label: '任务分配',
    icon: '📝',
    color: '#722ed1',
    bgColor: '#f9f0ff'
  },
  {
    key: 'report',
    label: '日结摘要',
    icon: '📊',
    color: '#13c2c2',
    bgColor: '#e6fffb'
  },
  {
    key: 'expiring',
    label: '临期商品',
    icon: '⏰',
    color: '#fa8c16',
    bgColor: '#fff7e6'
  },
  {
    key: 'member',
    label: '会员复购',
    icon: '👥',
    color: '#eb2f96',
    bgColor: '#fff0f6'
  }
];

export const notices: NoticeItem[] = [
  {
    id: '1',
    title: '618年中大促活动通知',
    content: '总部发布618促销活动，请各门店于6月15日前完成陈列布置并拍照回传。',
    time: '10分钟前',
    type: 'promotion',
    read: false
  },
  {
    id: '2',
    title: '夏季新品到货通知',
    content: '夏季新品饮料已发货，预计明日上午送达，请安排收货验收。',
    time: '1小时前',
    type: 'system',
    read: false
  },
  {
    id: '3',
    title: '本月盘点任务提醒',
    content: '请于本月底前完成全店商品盘点工作，确保账实相符。',
    time: '2小时前',
    type: 'task',
    read: true
  },
  {
    id: '4',
    title: '会员日活动预告',
    content: '每周三会员日，全场商品8.8折，请做好活动准备。',
    time: '昨天',
    type: 'promotion',
    read: true
  }
];

export const todos: TodoItem[] = [
  {
    id: '1',
    title: '确认618促销陈列',
    desc: '端架、堆头陈列位置确认',
    level: 'high',
    status: 'pending'
  },
  {
    id: '2',
    title: '处理临期商品',
    desc: '牛奶面包类共8个SKU',
    level: 'high',
    status: 'pending'
  },
  {
    id: '3',
    title: '分配今日导购任务',
    desc: '3名员工任务分配',
    level: 'medium',
    status: 'pending'
  },
  {
    id: '4',
    title: '查看补货建议',
    desc: '生成今日补货清单',
    level: 'medium',
    status: 'done'
  },
  {
    id: '5',
    title: '交接班记录',
    desc: '晚班交接事项确认',
    level: 'low',
    status: 'done'
  }
];

export const salesTrend: SalesTrend[] = [
  { date: '周一', sales: 9800, orders: 120 },
  { date: '周二', sales: 10500, orders: 132 },
  { date: '周三', sales: 11200, orders: 140 },
  { date: '周四', sales: 9600, orders: 118 },
  { date: '周五', sales: 12800, orders: 158 },
  { date: '周六', sales: 15600, orders: 192 },
  { date: '周日', sales: 14200, orders: 175 }
];
