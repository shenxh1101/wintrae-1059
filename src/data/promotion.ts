import { PromotionItem } from '@/types';

export const promotions: PromotionItem[] = [
  {
    id: '1',
    title: '618年中大促',
    type: '满减活动',
    startTime: '2024-06-15',
    endTime: '2024-06-20',
    status: 'pending',
    confirmed: false
  },
  {
    id: '2',
    title: '夏季饮料特惠',
    type: '折扣活动',
    startTime: '2024-06-01',
    endTime: '2024-06-30',
    status: 'ongoing',
    confirmed: true,
    photoUrl: 'https://picsum.photos/id/292/400/300'
  },
  {
    id: '3',
    title: '会员专享价',
    type: '会员活动',
    startTime: '2024-06-01',
    endTime: '2024-06-30',
    status: 'ongoing',
    confirmed: true,
    photoUrl: 'https://picsum.photos/id/431/400/300'
  },
  {
    id: '4',
    title: '端午礼盒促销',
    type: '节日活动',
    startTime: '2024-06-01',
    endTime: '2024-06-10',
    status: 'ended',
    confirmed: true,
    photoUrl: 'https://picsum.photos/id/225/400/300',
    remark: '活动已结束，销售情况良好'
  },
  {
    id: '5',
    title: '新品上市体验',
    type: '新品活动',
    startTime: '2024-06-08',
    endTime: '2024-06-22',
    status: 'ongoing',
    confirmed: false
  }
];
