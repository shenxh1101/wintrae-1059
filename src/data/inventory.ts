import { ProductItem, InventoryRecord, ExpiringProduct, ReplenishmentItem } from '@/types';

export const products: ProductItem[] = [
  {
    id: '1',
    name: '伊利纯牛奶 250ml',
    sku: 'YL-CN-001',
    barcode: '6901234567890',
    category: '乳制品',
    price: 3.5,
    stock: 128,
    minStock: 50,
    unit: '盒'
  },
  {
    id: '2',
    name: '农夫山泉 550ml',
    sku: 'NFSQ-001',
    barcode: '6901234567891',
    category: '饮料',
    price: 2.0,
    stock: 256,
    minStock: 100,
    unit: '瓶'
  },
  {
    id: '3',
    name: '乐事薯片原味 75g',
    sku: 'LS-SP-001',
    barcode: '6901234567892',
    category: '休闲食品',
    price: 8.5,
    stock: 45,
    minStock: 30,
    unit: '袋'
  },
  {
    id: '4',
    name: '康师傅红烧牛肉面',
    sku: 'KSF-NR-001',
    barcode: '6901234567893',
    category: '方便食品',
    price: 5.0,
    stock: 72,
    minStock: 40,
    unit: '桶'
  },
  {
    id: '5',
    name: '双汇火腿肠 35g',
    sku: 'SH-HRC-001',
    barcode: '6901234567894',
    category: '肉制品',
    price: 2.5,
    stock: 8,
    minStock: 30,
    unit: '根'
  },
  {
    id: '6',
    name: '盼盼法式小面包',
    sku: 'PP-MB-001',
    barcode: '6901234567895',
    category: '烘焙食品',
    price: 12.8,
    stock: 23,
    minStock: 20,
    unit: '袋'
  },
  {
    id: '7',
    name: '可口可乐 330ml',
    sku: 'KKL-001',
    barcode: '6901234567896',
    category: '饮料',
    price: 3.0,
    stock: 156,
    minStock: 80,
    unit: '罐'
  },
  {
    id: '8',
    name: '德芙巧克力 43g',
    sku: 'DF-QKL-001',
    barcode: '6901234567897',
    category: '糖果巧克力',
    price: 15.9,
    stock: 15,
    minStock: 25,
    unit: '块'
  },
  {
    id: '9',
    name: '三只松鼠坚果礼盒',
    sku: 'SZSS-JG-001',
    barcode: '6901234567898',
    category: '休闲食品',
    price: 89.0,
    stock: 12,
    minStock: 10,
    unit: '盒'
  },
  {
    id: '10',
    name: '统一冰红茶 500ml',
    sku: 'TY-BHC-001',
    barcode: '6901234567899',
    category: '饮料',
    price: 3.5,
    stock: 89,
    minStock: 60,
    unit: '瓶'
  }
];

export const inventoryRecords: InventoryRecord[] = [
  {
    id: '1',
    productId: '1',
    productName: '伊利纯牛奶 250ml',
    sku: 'YL-CN-001',
    systemStock: 130,
    actualStock: 128,
    diff: -2,
    diffType: 'loss',
    unit: '盒',
    price: 3.5,
    createTime: '2024-06-10 14:30'
  },
  {
    id: '2',
    productId: '3',
    productName: '乐事薯片原味 75g',
    sku: 'LS-SP-001',
    systemStock: 42,
    actualStock: 45,
    diff: 3,
    diffType: 'profit',
    unit: '袋',
    price: 8.5,
    createTime: '2024-06-10 14:35'
  },
  {
    id: '3',
    productId: '7',
    productName: '可口可乐 330ml',
    sku: 'KKL-001',
    systemStock: 156,
    actualStock: 156,
    diff: 0,
    diffType: 'even',
    unit: '罐',
    price: 3.0,
    createTime: '2024-06-10 15:00'
  }
];

export const expiringProducts: ExpiringProduct[] = [
  {
    id: '1',
    productName: '伊利纯牛奶 250ml',
    sku: 'YL-CN-001',
    expireDate: '2024-06-15',
    daysLeft: 4,
    stock: 12,
    unit: '盒',
    originalPrice: 3.5,
    discountPrice: 2.5,
    status: 'warning'
  },
  {
    id: '2',
    productName: '盼盼法式小面包',
    sku: 'PP-MB-001',
    expireDate: '2024-06-12',
    daysLeft: 1,
    stock: 8,
    unit: '袋',
    originalPrice: 12.8,
    discountPrice: 8.0,
    status: 'urgent'
  },
  {
    id: '3',
    productName: '双汇火腿肠 35g',
    sku: 'SH-HRC-001',
    expireDate: '2024-06-10',
    daysLeft: 0,
    stock: 5,
    unit: '根',
    originalPrice: 2.5,
    status: 'expired'
  },
  {
    id: '4',
    productName: '康师傅红烧牛肉面',
    sku: 'KSF-NR-001',
    expireDate: '2024-06-20',
    daysLeft: 9,
    stock: 15,
    unit: '桶',
    originalPrice: 5.0,
    status: 'warning'
  },
  {
    id: '5',
    productName: '德芙巧克力 43g',
    sku: 'DF-QKL-001',
    expireDate: '2024-06-18',
    daysLeft: 7,
    stock: 6,
    unit: '块',
    originalPrice: 15.9,
    discountPrice: 12.0,
    status: 'warning'
  }
];

export const replenishmentList: ReplenishmentItem[] = [
  {
    id: '1',
    productId: '5',
    productName: '双汇火腿肠 35g',
    sku: 'SH-HRC-001',
    category: '肉制品',
    currentStock: 8,
    minStock: 30,
    suggestQty: 50,
    unit: '根',
    price: 2.5,
    supplier: '双汇食品'
  },
  {
    id: '2',
    productId: '8',
    productName: '德芙巧克力 43g',
    sku: 'DF-QKL-001',
    category: '糖果巧克力',
    currentStock: 15,
    minStock: 25,
    suggestQty: 30,
    unit: '块',
    price: 15.9,
    supplier: '玛氏食品'
  },
  {
    id: '3',
    productId: '3',
    productName: '乐事薯片原味 75g',
    sku: 'LS-SP-001',
    category: '休闲食品',
    currentStock: 45,
    minStock: 30,
    suggestQty: 40,
    unit: '袋',
    price: 8.5,
    supplier: '百事食品'
  },
  {
    id: '4',
    productId: '6',
    productName: '盼盼法式小面包',
    sku: 'PP-MB-001',
    category: '烘焙食品',
    currentStock: 23,
    minStock: 20,
    suggestQty: 30,
    unit: '袋',
    price: 12.8,
    supplier: '盼盼食品'
  },
  {
    id: '5',
    productId: '9',
    productName: '三只松鼠坚果礼盒',
    sku: 'SZSS-JG-001',
    category: '休闲食品',
    currentStock: 12,
    minStock: 10,
    suggestQty: 20,
    unit: '盒',
    price: 89.0,
    supplier: '三只松鼠'
  },
  {
    id: '6',
    productId: '10',
    productName: '统一冰红茶 500ml',
    sku: 'TY-BHC-001',
    category: '饮料',
    currentStock: 89,
    minStock: 60,
    suggestQty: 60,
    unit: '瓶',
    price: 3.5,
    supplier: '统一企业'
  }
];
