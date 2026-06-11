import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { categoryProfits, memberRepurchases, dailySummary, weekSalesTrend } from '@/data/report';
import styles from './index.module.scss';

type TabType = 'summary' | 'profit' | 'member';
type MemberPeriod = 'week' | 'month' | 'lastMonth';

const ReportPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('summary');
  const [memberPeriod, setMemberPeriod] = useState<MemberPeriod>('month');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Report] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const handleExport = () => {
    console.log('[Report] Export daily summary');
    Taro.showToast({ title: '日结摘要已导出', icon: 'success' });
  };

  const sortedProfits = useMemo(() => {
    return [...categoryProfits].sort((a, b) => b.profit - a.profit);
  }, []);

  const maxSales = Math.max(...weekSalesTrend.map((s) => s.sales));
  const maxOrders = Math.max(...weekSalesTrend.map((s) => s.orders));

  const currentMemberData = useMemo(() => {
    const data = memberRepurchases.find((m) => {
      if (memberPeriod === 'week') return m.period === '本周';
      if (memberPeriod === 'month') return m.period === '本月';
      return m.period === '上月';
    });
    return data || memberRepurchases[0];
  }, [memberPeriod]);

  const getRankClass = (index: number) => {
    if (index === 0) return 'top1';
    if (index === 1) return 'top2';
    if (index === 2) return 'top3';
    return 'normal';
  };

  const renderSummary = () => (
    <View>
      <View className={styles.section}>
        <View className={styles.summaryCard}>
          <View className={styles.summaryHeader}>
            <Text className={styles.summaryDate}>{dailySummary.date}</Text>
            <View className={styles.summaryAction} onClick={handleExport}>
              <Text>导出</Text>
              <Text>📤</Text>
            </View>
          </View>
          <View className={styles.summaryStats}>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>总销售额</Text>
              <View>
                <Text className={styles.value}>¥{dailySummary.totalSales.toLocaleString()}</Text>
              </View>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>订单数</Text>
              <View>
                <Text className={styles.value}>{dailySummary.orderCount}</Text>
                <Text className={styles.unit}>单</Text>
              </View>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>客单价</Text>
              <View>
                <Text className={styles.value}>¥{dailySummary.avgOrderAmount}</Text>
              </View>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>客流量</Text>
              <View>
                <Text className={styles.value}>{dailySummary.traffic}</Text>
                <Text className={styles.unit}>人</Text>
              </View>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>转化率</Text>
              <View>
                <Text className={styles.value}>{dailySummary.conversionRate}%</Text>
              </View>
            </View>
            <View className={styles.summaryItem}>
              <Text className={styles.label}>毛利</Text>
              <View>
                <Text className={styles.value}>¥{dailySummary.profit.toLocaleString()}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>本周销售趋势</Text>
        <View className={styles.card}>
          <View className={styles.chartContainer}>
            <View className={styles.chartBars}>
              {weekSalesTrend.map((item, index) => {
                const salesHeight = (item.sales / maxSales) * 240 + 20;
                return (
                  <View key={index} className={styles.chartBar}>
                    <View
                      className={styles.bar}
                      style={{ height: `${salesHeight}rpx` }}
                    >
                      <Text className={styles.barValue}>
                        {(item.sales / 1000).toFixed(1)}k
                      </Text>
                    </View>
                    <Text className={styles.barLabel}>{item.date}</Text>
                  </View>
                );
              })}
            </View>
          </View>
          <View className={styles.trendLegend}>
            <View className={styles.legendItem}>
              <View className={classnames(styles.dot, styles.sales)} />
              <Text>销售额</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.exportSection}>
        <View className={styles.exportBtn} onClick={handleExport}>
          <Text>📊 导出日结摘要</Text>
        </View>
      </View>
    </View>
  );

  const renderProfit = () => (
    <View>
      <View className={styles.section}>
        <View className={styles.card}>
          <View className={styles.cardHeader}>
            <Text className={styles.cardTitle}>品类毛利排行</Text>
            <Text className={styles.cardExtra}>按毛利降序</Text>
          </View>
          {sortedProfits.map((item, index) => (
            <View key={item.category} className={styles.profitItem}>
              <View className={classnames(styles.profitRank, styles[getRankClass(index)])}>
                {index + 1}
              </View>
              <View className={styles.profitInfo}>
                <Text className={styles.profitName}>{item.category}</Text>
                <Text className={styles.profitSales}>
                  销售额: ¥{item.sales.toLocaleString()} · {item.orderCount}单
                </Text>
              </View>
              <View className={styles.profitRight}>
                <Text className={styles.profitValue}>¥{item.profit.toLocaleString()}</Text>
                <Text className={styles.profitRate}>毛利率 {item.profitRate}%</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const renderMember = () => (
    <View>
      <View className={styles.section}>
        <View className={styles.memberCard}>
          <View className={styles.memberHeader}>
            <Text className={styles.memberTitle}>会员复购分析</Text>
            <View className={styles.memberPeriod}>
              <View
                className={classnames(styles.periodBtn, {
                  [styles.active]: memberPeriod === 'week'
                })}
                onClick={() => setMemberPeriod('week')}
              >
                本周
              </View>
              <View
                className={classnames(styles.periodBtn, {
                  [styles.active]: memberPeriod === 'month'
                })}
                onClick={() => setMemberPeriod('month')}
              >
                本月
              </View>
              <View
                className={classnames(styles.periodBtn, {
                  [styles.active]: memberPeriod === 'lastMonth'
                })}
                onClick={() => setMemberPeriod('lastMonth')}
              >
                上月
              </View>
            </View>
          </View>

          <View className={styles.memberStats}>
            <View className={styles.memberStat}>
              <Text className={styles.value}>{currentMemberData.memberCount}</Text>
              <Text className={styles.label}>会员总数</Text>
            </View>
            <View className={styles.memberStat}>
              <Text className={styles.value}>{currentMemberData.repurchaseCount}</Text>
              <Text className={styles.label}>复购人数</Text>
            </View>
          </View>

          <View className={styles.memberRate}>
            <Text className={styles.rateValue}>{currentMemberData.repurchaseRate}%</Text>
            <Text className={styles.rateLabel}>复购率</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.card}>
          <View className={styles.cardHeader}>
            <Text className={styles.cardTitle}>客单价分析</Text>
          </View>
          <View className={styles.memberStats}>
            <View className={styles.memberStat}>
              <Text className={styles.value} style={{ color: '#ff7d00' }}>
                ¥{currentMemberData.avgOrderAmount}
              </Text>
              <Text className={styles.label}>会员客单价</Text>
            </View>
            <View className={styles.memberStat}>
              <Text className={styles.value} style={{ color: '#165dff' }}>
                ¥{dailySummary.avgOrderAmount}
              </Text>
              <Text className={styles.label}>整体客单价</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View className={styles.container}>
      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'summary'
          })}
          onClick={() => setActiveTab('summary')}
        >
          <Text>日结摘要</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'profit'
          })}
          onClick={() => setActiveTab('profit')}
        >
          <Text>品类毛利</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'member'
          })}
          onClick={() => setActiveTab('member')}
        >
          <Text>会员复购</Text>
        </View>
      </View>

      <ScrollView
        scrollY
        refresherEnabled
        refresherTriggered={refreshing}
        onRefresherRefresh={handleRefresh}
        style={{ height: 'calc(100vh - 100rpx)' }}
      >
        {activeTab === 'summary' && renderSummary()}
        {activeTab === 'profit' && renderProfit()}
        {activeTab === 'member' && renderMember()}
      </ScrollView>
    </View>
  );
};

export default ReportPage;
