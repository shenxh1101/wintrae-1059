import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import StatCard from '@/components/StatCard';
import SectionHeader from '@/components/SectionHeader';
import QuickEntry from '@/components/QuickEntry';
import { todayStats, quickEntries, notices, todos, salesTrend } from '@/data/dashboard';
import { QuickEntryItem } from '@/types';
import styles from './index.module.scss';

const DashboardPage: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);

  useDidShow(() => {
    console.log('[Dashboard] Page did show');
  });

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Dashboard] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const handleQuickEntry = (item: QuickEntryItem) => {
    console.log('[Dashboard] Quick entry click:', item.key);
    if (item.key === 'scan') {
      Taro.showToast({ title: '扫码功能开发中', icon: 'none' });
    } else if (item.key === 'replenishment') {
      Taro.navigateTo({ url: '/pages/replenishment/index' });
    } else if (item.key === 'inventory') {
      Taro.switchTab({ url: '/pages/inventory/index' });
    } else if (item.key === 'promotion') {
      Taro.switchTab({ url: '/pages/promotion/index' });
    } else if (item.key === 'task') {
      Taro.switchTab({ url: '/pages/tasks/index' });
    } else if (item.key === 'report') {
      Taro.switchTab({ url: '/pages/report/index' });
    } else {
      Taro.showToast({ title: `${item.label}功能开发中`, icon: 'none' });
    }
  };

  const getTodayDate = () => {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekDay = weekDays[now.getDay()];
    return `${month}月${day}日 ${weekDay}`;
  };

  const unreadCount = notices.filter((n) => !n.read).length;

  const maxSales = Math.max(...salesTrend.map((s) => s.sales));

  const handleTodoClick = (todoId: string) => {
    console.log('[Dashboard] Todo click:', todoId);
    Taro.showToast({ title: '待办详情开发中', icon: 'none' });
  };

  const handleNoticeClick = (noticeId: string) => {
    console.log('[Dashboard] Notice click:', noticeId);
    Taro.showToast({ title: '通知详情开发中', icon: 'none' });
  };

  return (
    <ScrollView
      className={styles.container}
      scrollY
      refresherEnabled
      refresherTriggered={refreshing}
      onRefresherRefresh={handleRefresh}
    >
      <View className={styles.header}>
        <View className={styles.headerTop}>
          <View className={styles.storeInfo}>
            <View className={styles.storeIcon}>
              <Text>🏪</Text>
            </View>
            <View>
              <Text className={styles.storeName}>朝阳路店</Text>
              <View className={styles.storeDate}>{getTodayDate()}</View>
            </View>
          </View>
          <View className={styles.noticeBtn}>
            <Text>🔔</Text>
            {unreadCount > 0 && <View className={styles.noticeDot} />}
          </View>
        </View>
      </View>

      <View className={styles.statsGrid}>
        {todayStats.map((stat, index) => (
          <View key={index} className={styles.statItem}>
            <StatCard
              label={stat.label}
              value={stat.value}
              unit={stat.unit}
              trend={stat.trend}
              trendValue={stat.trendValue}
              color={stat.color}
            />
          </View>
        ))}
      </View>

      <View className={styles.section}>
        <SectionHeader title="快速入口" />
        <QuickEntry data={quickEntries} onItemClick={handleQuickEntry} />
      </View>

      <View className={styles.section}>
        <SectionHeader title="销售趋势" tag="近7天" />
        <View className={styles.trendCard}>
          <Text className={styles.trendTitle}>销售额趋势</Text>
          <View className={styles.trendChart}>
            {salesTrend.map((item, index) => {
              const height = (item.sales / maxSales) * 160 + 20;
              return (
                <View key={index} className={styles.trendBar}>
                  <View className={styles.bar} style={{ height: `${height}rpx` }}>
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
      </View>

      <View className={styles.section}>
        <SectionHeader title="待办事项" extra={`${todos.filter(t => t.status === 'pending').length}项待办`} />
        <View className={styles.todoCard}>
          {todos.slice(0, 4).map((todo) => (
            <View
              key={todo.id}
              className={styles.todoItem}
              onClick={() => handleTodoClick(todo.id)}
            >
              <View className={classnames(styles.todoLevel, styles[todo.level])} />
              <View className={styles.todoContent}>
                <Text
                  className={classnames(styles.todoTitle, {
                    [styles.done]: todo.status === 'done'
                  })}
                >
                  {todo.title}
                </Text>
                <Text className={styles.todoDesc}>{todo.desc}</Text>
              </View>
              <View className={styles.todoStatus}>
                <View className={classnames(styles.statusIcon, styles[todo.status])}>
                  {todo.status === 'done' && <Text>✓</Text>}
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <SectionHeader title="总部通知" extra="查看全部" />
        <View className={styles.noticeCard}>
          {notices.slice(0, 3).map((notice) => (
            <View
              key={notice.id}
              className={classnames(styles.noticeItem, {
                [styles.unread]: !notice.read
              })}
              onClick={() => handleNoticeClick(notice.id)}
            >
              <View className={classnames(styles.noticeType, styles[notice.type])}>
                <Text>
                  {notice.type === 'promotion' && '🏷️'}
                  {notice.type === 'system' && '📢'}
                  {notice.type === 'task' && '📋'}
                </Text>
              </View>
              <View className={styles.noticeContent}>
                <Text className={styles.noticeTitle}>{notice.title}</Text>
                <Text className={styles.noticeBody}>{notice.content}</Text>
                <Text className={styles.noticeTime}>{notice.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default DashboardPage;
