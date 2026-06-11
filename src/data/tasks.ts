import { TaskItem, ShiftRecord, Staff } from '@/types';

export const tasks: TaskItem[] = [
  {
    id: '1',
    title: '整理饮料区货架',
    desc: '按照品类整理饮料区货架，确保陈列整齐',
    assignee: '张三',
    assigner: '李店长',
    priority: 'high',
    status: 'pending',
    deadline: '今天 12:00',
    createTime: '今天 08:30'
  },
  {
    id: '2',
    title: '验收新到货商品',
    desc: '夏季新品饮料到货验收，核对数量和品质',
    assignee: '李四',
    assigner: '李店长',
    priority: 'high',
    status: 'doing',
    deadline: '今天 10:00',
    createTime: '今天 08:00'
  },
  {
    id: '3',
    title: '临期商品下架处理',
    desc: '检查并下架临期商品，做好记录',
    assignee: '王五',
    assigner: '李店长',
    priority: 'medium',
    status: 'pending',
    deadline: '今天 18:00',
    createTime: '今天 09:00'
  },
  {
    id: '4',
    title: '清洁收银台区域',
    desc: '保持收银台区域整洁卫生',
    assignee: '张三',
    assigner: '李店长',
    priority: 'low',
    status: 'done',
    deadline: '今天 10:00',
    createTime: '今天 07:30'
  },
  {
    id: '5',
    title: '补货上架',
    desc: '根据补货清单补充货架商品',
    assignee: '李四',
    assigner: '李店长',
    priority: 'medium',
    status: 'done',
    deadline: '今天 09:00',
    createTime: '今天 07:00'
  }
];

export const shiftRecords: ShiftRecord[] = [
  {
    id: '1',
    date: '2024-06-10',
    shift: '晚班',
    handover: '张三',
    takeover: '李四',
    cashAmount: 3580.5,
    remark: '正常交接',
    matters: [
      '今日销售额12680元',
      '饮料区需补货',
      '明天新品到货'
    ],
    createTime: '2024-06-10 22:00'
  },
  {
    id: '2',
    date: '2024-06-10',
    shift: '早班',
    handover: '王五',
    takeover: '张三',
    cashAmount: 1280.0,
    remark: '早班交接',
    matters: [
      '早班客流较少',
      '盘点工作进行中'
    ],
    createTime: '2024-06-10 14:00'
  },
  {
    id: '3',
    date: '2024-06-09',
    shift: '晚班',
    handover: '李四',
    takeover: '王五',
    cashAmount: 4260.0,
    remark: '周末销售较好',
    matters: [
      '今日销售额15600元',
      '促销活动效果良好',
      '库存充足'
    ],
    createTime: '2024-06-09 22:00'
  }
];

export const staffs: Staff[] = [
  {
    id: '1',
    name: '张三',
    role: '导购员',
    status: 'on'
  },
  {
    id: '2',
    name: '李四',
    role: '收银员',
    status: 'on'
  },
  {
    id: '3',
    name: '王五',
    role: '理货员',
    status: 'off'
  },
  {
    id: '4',
    name: '赵六',
    role: '导购员',
    status: 'off'
  }
];
