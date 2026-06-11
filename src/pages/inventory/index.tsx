import React, { useState } from 'react';
import { View, Text, ScrollView, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { products, inventoryRecords, expiringProducts } from '@/data/inventory';
import styles from './index.module.scss';

type TabType = 'products' | 'records' | 'expiring';

const InventoryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('products');
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const handleScan = () => {
    console.log('[Inventory] Scan barcode');
    Taro.showToast({ title: '扫码功能开发中', icon: 'none' });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Inventory] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const handleProductClick = (productId: string) => {
    console.log('[Inventory] Product click:', productId);
    Taro.showToast({ title: '商品详情开发中', icon: 'none' });
  };

  const handleInventoryRecord = (type: 'profit' | 'loss') => {
    console.log('[Inventory] Record inventory:', type);
    Taro.showToast({ title: `${type === 'profit' ? '盘盈' : '盘亏'}录入功能开发中`, icon: 'none' });
  };

  const handleExpiringAction = (action: string, productId: string) => {
    console.log('[Inventory] Expiring action:', action, productId);
    Taro.showToast({ title: '功能开发中', icon: 'none' });
  };

  const handleReplenishment = () => {
    console.log('[Inventory] Go to replenishment');
    Taro.navigateTo({ url: '/pages/replenishment/index' });
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock <= 0) return 'out';
    if (stock < minStock) return 'low';
    return 'normal';
  };

  const getStockStatusText = (status: string) => {
    if (status === 'out') return '缺货';
    if (status === 'low') return '库存低';
    return '库存充足';
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.includes(searchText) ||
      p.sku.includes(searchText) ||
      p.barcode.includes(searchText)
  );

  const totalProfit = inventoryRecords
    .filter((r) => r.diffType === 'profit')
    .reduce((sum, r) => sum + r.diff, 0);

  const totalLoss = inventoryRecords
    .filter((r) => r.diffType === 'loss')
    .reduce((sum, r) => sum + Math.abs(r.diff), 0);

  const expiringCount = expiringProducts.length;

  const renderProducts = () => (
    <View className={styles.productList}>
      {filteredProducts.map((product) => {
        const stockStatus = getStockStatus(product.stock, product.minStock);
        return (
          <View
            key={product.id}
            className={styles.productCard}
            onClick={() => handleProductClick(product.id)}
          >
            <View className={styles.productHeader}>
              <Text className={styles.productName}>{product.name}</Text>
              <View className={classnames(styles.stockBadge, styles[stockStatus])}>
                {getStockStatusText(stockStatus)}
              </View>
            </View>
            <View className={styles.productInfo}>
              <Text className={styles.productSku}>SKU: {product.sku}</Text>
              <Text className={styles.productPrice}>¥{product.price.toFixed(2)}</Text>
            </View>
            <View className={styles.productInfo}>
              <Text className={styles.productSku}>库存: {product.stock} {product.unit}</Text>
              <Text className={styles.productSku}>最低库存: {product.minStock} {product.unit}</Text>
            </View>
            <View className={styles.inventoryActions}>
              <View
                className={classnames(styles.actionBtn, styles.primary)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleInventoryRecord('profit');
                }}
              >
                <Text>盘盈录入</Text>
              </View>
              <View
                className={classnames(styles.actionBtn, styles.danger)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleInventoryRecord('loss');
                }}
              >
                <Text>盘亏录入</Text>
              </View>
            </View>
          </View>
        );
      })}
      {filteredProducts.length === 0 && (
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📦</Text>
          <Text className={styles.emptyText}>暂无商品数据</Text>
        </View>
      )}
    </View>
  );

  const renderRecords = () => (
    <View className={styles.productList}>
      {inventoryRecords.map((record) => (
        <View key={record.id} className={styles.recordCard}>
          <View className={styles.recordHeader}>
            <Text className={styles.recordTitle}>{record.productName}</Text>
            <Text className={classnames(styles.recordDiff, styles[record.diffType])}>
              {record.diff > 0 ? '+' : ''}{record.diff} {record.unit}
            </Text>
          </View>
          <View className={styles.recordDetail}>
            <View className={styles.detailItem}>
              <Text className={styles.label}>系统库存:</Text>
              <Text>{record.systemStock} {record.unit}</Text>
            </View>
            <View className={styles.detailItem}>
              <Text className={styles.label}>实际库存:</Text>
              <Text>{record.actualStock} {record.unit}</Text>
            </View>
          </View>
          <View className={styles.recordDetail}>
            <View className={styles.detailItem}>
              <Text className={styles.label}>SKU:</Text>
              <Text>{record.sku}</Text>
            </View>
            <View className={styles.detailItem}>
              <Text className={styles.label}>单价:</Text>
              <Text>¥{record.price.toFixed(2)}</Text>
            </View>
          </View>
          <View className={styles.recordTime}>
            盘点时间: {record.createTime}
          </View>
        </View>
      ))}
      {inventoryRecords.length === 0 && (
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyText}>暂无盘点记录</Text>
        </View>
      )}
    </View>
  );

  const renderExpiring = () => (
    <View className={styles.productList}>
      {expiringProducts.map((product) => (
        <View
          key={product.id}
          className={classnames(styles.expiringCard, styles[product.status])}
        >
          <View className={styles.expiringHeader}>
            <Text className={styles.expiringName}>{product.productName}</Text>
            <View className={classnames(styles.expiringStatus, styles[product.status])}>
              {product.status === 'urgent' && '紧急'}
              {product.status === 'warning' && '临期'}
              {product.status === 'expired' && '已过期'}
            </View>
          </View>
          <View className={styles.productInfo}>
            <Text className={styles.productSku}>SKU: {product.sku}</Text>
            <Text className={styles.productSku}>库存: {product.stock} {product.unit}</Text>
          </View>
          <View className={styles.expiringInfo}>
            <Text className={styles.expiringDate}>到期: {product.expireDate}</Text>
            <Text className={styles.expiringDays}>
              {product.daysLeft > 0 ? `剩${product.daysLeft}天` : '今天到期'}
            </Text>
          </View>
          <View className={styles.expiringPrices}>
            <Text className={styles.originalPrice}>¥{product.originalPrice.toFixed(2)}</Text>
            {product.discountPrice && (
              <Text className={styles.discountPrice}>¥{product.discountPrice.toFixed(2)}</Text>
            )}
          </View>
          <View className={styles.expiringActions}>
            <View
              className={classnames(styles.actionBtn, styles.primary)}
              onClick={() => handleExpiringAction('discount', product.id)}
            >
              <Text>设置折扣</Text>
            </View>
            <View
              className={classnames(styles.actionBtn, styles.danger)}
              onClick={() => handleExpiringAction('remove', product.id)}
            >
              <Text>下架处理</Text>
            </View>
          </View>
        </View>
      ))}
      {expiringProducts.length === 0 && (
        <View className={styles.empty}>
          <Text className={styles.emptyIcon}>✅</Text>
          <Text className={styles.emptyText}>暂无临期商品</Text>
        </View>
      )}
    </View>
  );

  return (
    <View className={styles.container}>
      <View className={styles.searchBar}>
        <View className={styles.searchInput}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            placeholder="搜索商品名称/SKU/条码"
            value={searchText}
            onInput={(e) => setSearchText(e.detail.value)}
          />
        </View>
        <View className={styles.scanBtn} onClick={handleScan}>
          <Text>📷</Text>
        </View>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'products' })}
          onClick={() => setActiveTab('products')}
        >
          <Text>全部商品</Text>
        </View>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'records' })}
          onClick={() => setActiveTab('records')}
        >
          <Text>盘点记录</Text>
        </View>
        <View
          className={classnames(styles.tabItem, { [styles.active]: activeTab === 'expiring' })}
          onClick={() => setActiveTab('expiring')}
        >
          <Text>临期商品</Text>
        </View>
      </View>

      {activeTab === 'records' && (
        <View className={styles.summaryBar}>
          <View className={classnames(styles.summaryItem, styles.profit)}>
            <Text className={styles.value}>+{totalProfit}</Text>
            <Text className={styles.label}>盘盈数量</Text>
          </View>
          <View className={classnames(styles.summaryItem, styles.loss)}>
            <Text className={styles.value}>-{totalLoss}</Text>
            <Text className={styles.label}>盘亏数量</Text>
          </View>
          <View className={styles.summaryItem}>
            <Text className={styles.value}>{expiringCount}</Text>
            <Text className={styles.label}>临期商品</Text>
          </View>
        </View>
      )}

      <ScrollView
        scrollY
        refresherEnabled
        refresherTriggered={refreshing}
        onRefresherRefresh={handleRefresh}
        style={{ height: 'calc(100vh - 280rpx)' }}
      >
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'records' && renderRecords()}
        {activeTab === 'expiring' && renderExpiring()}
      </ScrollView>

      <View className={styles.fabBtn} onClick={handleReplenishment}>
        <Text className={styles.fabIcon}>📦</Text>
      </View>
    </View>
  );
};

export default InventoryPage;
