import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { promotions } from '@/data/promotion';
import styles from './index.module.scss';

type TabType = 'all' | 'pending' | 'ongoing' | 'ended';

const PromotionPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Promotion] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const filteredPromotions = useMemo(() => {
    if (activeTab === 'all') return promotions;
    return promotions.filter((p) => p.status === activeTab);
  }, [activeTab]);

  const handleConfirm = (id: string) => {
    console.log('[Promotion] Confirm promotion:', id);
    Taro.showToast({ title: '陈列已确认', icon: 'success' });
  };

  const handlePhoto = (id: string) => {
    console.log('[Promotion] Take photo:', id);
    Taro.showToast({ title: '拍照功能开发中', icon: 'none' });
  };

  const handleViewDetail = (id: string) => {
    console.log('[Promotion] View detail:', id);
    Taro.showToast({ title: '活动详情开发中', icon: 'none' });
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待开始';
      case 'ongoing':
        return '进行中';
      case 'ended':
        return '已结束';
      default:
        return status;
    }
  };

  const pendingCount = promotions.filter((p) => p.status === 'pending').length;
  const ongoingCount = promotions.filter((p) => p.status === 'ongoing').length;

  return (
    <View className={styles.container}>
      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'all'
          })}
          onClick={() => setActiveTab('all')}
        >
          <Text>全部</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'pending'
          })}
          onClick={() => setActiveTab('pending')}
        >
          <Text>待开始</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'ongoing'
          })}
          onClick={() => setActiveTab('ongoing')}
        >
          <Text>进行中</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'ended'
          })}
          onClick={() => setActiveTab('ended')}
        >
          <Text>已结束</Text>
        </View>
      </View>

      <ScrollView
        scrollY
        refresherEnabled
        refresherTriggered={refreshing}
        onRefresherRefresh={handleRefresh}
        style={{ height: 'calc(100vh - 100rpx)' }}
      >
        <View className={styles.listContainer}>
          {filteredPromotions.map((promo) => (
            <View
              key={promo.id}
              className={styles.promoCard}
              onClick={() => handleViewDetail(promo.id)}
            >
              <View className={styles.promoHeader}>
                <Text className={styles.promoTitle}>{promo.title}</Text>
                <View className={styles.promoMeta}>
                  <View className={styles.promoType}>{promo.type}</View>
                  <View className={classnames(styles.promoStatus, styles[promo.status])}>
                    {getStatusText(promo.status)}
                  </View>
                </View>
                {promo.confirmed && (
                  <View className={styles.confirmBadge}>
                    <Text>✓</Text>
                    <Text>陈列已确认</Text>
                  </View>
                )}
              </View>

              <View className={styles.promoPhoto}>
                {promo.photoUrl ? (
                  <>
                    <Image src={promo.photoUrl} mode="aspectFill" />
                    <View className={styles.photoBadge}>已上传照片</View>
                  </>
                ) : (
                  <View className={styles.photoPlaceholder}>
                    <Text className={styles.icon}>📷</Text>
                    <Text className={styles.text}>暂无陈列照片</Text>
                  </View>
                )}
              </View>

              <View className={styles.promoInfo}>
                <View className={styles.infoRow}>
                  <Text className={styles.label}>活动时间</Text>
                  <Text className={styles.value}>
                    {promo.startTime} 至 {promo.endTime}
                  </Text>
                </View>
                {promo.remark && (
                  <View className={styles.infoRow}>
                    <Text className={styles.label}>备注</Text>
                    <Text className={styles.value}>{promo.remark}</Text>
                  </View>
                )}
              </View>

              <View className={styles.promoActions}>
                {promo.status === 'pending' && !promo.confirmed && (
                  <>
                    <View
                      className={classnames(styles.actionBtn, styles.secondary)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetail(promo.id);
                      }}
                    >
                      <Text>查看详情</Text>
                    </View>
                    <View
                      className={classnames(styles.actionBtn, styles.primary)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConfirm(promo.id);
                      }}
                    >
                      <Text>确认陈列</Text>
                    </View>
                  </>
                )}
                {promo.status === 'ongoing' && (
                  <>
                    <View
                      className={classnames(styles.actionBtn, styles.outline)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePhoto(promo.id);
                      }}
                    >
                      <Text>拍照回传</Text>
                    </View>
                    <View
                      className={classnames(styles.actionBtn, styles.primary)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetail(promo.id);
                      }}
                    >
                      <Text>活动详情</Text>
                    </View>
                  </>
                )}
                {promo.status === 'ended' && (
                  <View
                    className={classnames(styles.actionBtn, styles.secondary)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetail(promo.id);
                    }}
                  >
                    <Text>查看复盘</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
          {filteredPromotions.length === 0 && (
            <View className={styles.empty}>
              <Text className={styles.emptyIcon}>🏷️</Text>
              <Text className={styles.emptyText}>暂无促销活动</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default PromotionPage;
