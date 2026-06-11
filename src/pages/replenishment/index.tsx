import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { replenishmentList } from '@/data/inventory';
import { ReplenishmentItem } from '@/types';
import styles from './index.module.scss';

type FilterType = 'all' | 'urgent' | 'normal';

interface ReplenishmentItemWithQty extends ReplenishmentItem {
  selected: boolean;
  qty: number;
}

const ReplenishmentPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [items, setItems] = useState<ReplenishmentItemWithQty[]>(
    replenishmentList.map((item) => ({
      ...item,
      selected: true,
      qty: item.suggestQty
    }))
  );
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Replenishment] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    if (filter === 'urgent') {
      return items.filter((item) => item.currentStock < item.minStock * 0.5);
    }
    return items.filter((item) => item.currentStock >= item.minStock * 0.5);
  }, [items, filter]);

  const selectedItems = items.filter((item) => item.selected);
  const totalQty = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  const allSelected = items.length > 0 && items.every((item) => item.selected);

  const handleQtyChange = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const handleToggleSelect = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, selected: !item.selected };
        }
        return item;
      })
    );
  };

  const handleSelectAll = () => {
    const newSelected = !allSelected;
    setItems((prev) => prev.map((item) => ({ ...item, selected: newSelected })));
  };

  const handleSubmit = () => {
    if (selectedItems.length === 0) {
      Taro.showToast({ title: '请选择补货商品', icon: 'none' });
      return;
    }
    console.log('[Replenishment] Submit replenishment:', {
      count: selectedItems.length,
      totalQty,
      totalAmount
    });
    Taro.showToast({ title: '补货单已提交', icon: 'success' });
  };

  const urgentCount = items.filter(
    (item) => item.currentStock < item.minStock * 0.5
  ).length;

  return (
    <View className={styles.container}>
      <View className={styles.headerCard}>
        <Text className={styles.headerTitle}>智能补货建议</Text>
        <View className={styles.headerStats}>
          <View className={styles.statItem}>
            <Text className={styles.value}>{items.length}</Text>
            <Text className={styles.label}>建议补货SKU</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.value}>{urgentCount}</Text>
            <Text className={styles.label}>紧急补货</Text>
          </View>
        </View>
      </View>

      <View className={styles.filterBar}>
        <View
          className={classnames(styles.filterBtn, {
            [styles.active]: filter === 'all'
          })}
          onClick={() => setFilter('all')}
        >
          <Text>全部</Text>
        </View>
        <View
          className={classnames(styles.filterBtn, {
            [styles.active]: filter === 'urgent'
          })}
          onClick={() => setFilter('urgent')}
        >
          <Text>紧急补货</Text>
        </View>
        <View
          className={classnames(styles.filterBtn, {
            [styles.active]: filter === 'normal'
          })}
          onClick={() => setFilter('normal')}
        >
          <Text>常规补货</Text>
        </View>
      </View>

      <View className={styles.selectAll}>
        <View
          className={classnames(styles.checkbox, {
            [styles.checked]: allSelected
          })}
          onClick={handleSelectAll}
        >
          {allSelected && <Text>✓</Text>}
        </View>
        <Text className={styles.checkboxText}>全选（{selectedItems.length}/{items.length}）</Text>
      </View>

      <ScrollView
        scrollY
        refresherEnabled
        refresherTriggered={refreshing}
        onRefresherRefresh={handleRefresh}
        style={{ height: 'calc(100vh - 460rpx)' }}
      >
        <View className={styles.listContainer}>
          {filteredItems.map((item) => {
            const isLow = item.currentStock < item.minStock * 0.5;
            return (
              <View key={item.id} className={styles.itemCard}>
                <View className={styles.itemHeader}>
                  <Text className={styles.itemName}>{item.productName}</Text>
                  <View className={styles.itemCategory}>{item.category}</View>
                </View>
                <View className={styles.itemInfo}>
                  <View className={styles.stockInfo}>
                    <View
                      className={classnames(styles.stockItem, {
                        [styles.low]: isLow
                      })}
                    >
                      <Text className={styles.label}>当前库存:</Text>
                      <Text className={styles.value}>
                        {item.currentStock} {item.unit}
                      </Text>
                    </View>
                    <View className={styles.stockItem}>
                      <Text className={styles.label}>最低库存:</Text>
                      <Text className={styles.value}>
                        {item.minStock} {item.unit}
                      </Text>
                    </View>
                  </View>
                </View>
                <View className={styles.itemInfo}>
                  <Text className={styles.supplier}>供应商: {item.supplier}</Text>
                  <Text>单价: ¥{item.price.toFixed(2)}</Text>
                </View>
                <View className={styles.suggestSection}>
                  <View>
                    <Text className={styles.suggestLabel}>建议补货量</Text>
                  </View>
                  <View className={styles.suggestQty}>
                    <View
                      className={styles.qtyBtn}
                      onClick={() => handleQtyChange(item.id, -5)}
                    >
                      <Text>-</Text>
                    </View>
                    <Text className={styles.qtyValue}>{item.qty}</Text>
                    <Text className={styles.unit}>{item.unit}</Text>
                    <View
                      className={styles.qtyBtn}
                      onClick={() => handleQtyChange(item.id, 5)}
                    >
                      <Text>+</Text>
                    </View>
                  </View>
                </View>
                <View
                  className={styles.suggestSection}
                  style={{ borderTop: 'none', paddingTop: 0, marginTop: 0 }}
                >
                  <View
                    className={classnames(styles.checkbox, {
                      [styles.checked]: item.selected
                    })}
                    onClick={() => handleToggleSelect(item.id)}
                  >
                    {item.selected && <Text>✓</Text>}
                  </View>
                  <Text style={{ color: '#86909c' }}>
                    小计: ¥{(item.qty * item.price).toFixed(2)}
                  </Text>
                </View>
              </View>
            );
          })}
          {filteredItems.length === 0 && (
            <View style={{ textAlign: 'center', padding: '80rpx 0' }}>
              <Text style={{ fontSize: '64rpx', opacity: 0.5 }}>📦</Text>
              <Text
                style={{
                  marginTop: '16rpx',
                  fontSize: '28rpx',
                  color: '#86909c'
                }}
              >
                暂无补货建议
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.summary}>
          <View className={styles.summaryRow}>
            已选 <Text className={styles.highlight}>{selectedItems.length}</Text> 件商品
          </View>
          <View className={styles.summaryRow}>
            合计: <Text className={styles.highlight}>¥{totalAmount.toFixed(2)}</Text>
          </View>
        </View>
        <View
          className={classnames(styles.submitBtn, {
            [styles.disabled]: selectedItems.length === 0
          })}
          onClick={handleSubmit}
        >
          <Text>生成补货单</Text>
        </View>
      </View>
    </View>
  );
};

export default ReplenishmentPage;
