import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import { tasks, staffs, shiftRecords } from '@/data/tasks';
import styles from './index.module.scss';

type TabType = 'tasks' | 'shift';
type TaskFilter = 'all' | 'pending' | 'doing' | 'done';

const TasksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('tasks');
  const [taskFilter, setTaskFilter] = useState<TaskFilter>('all');
  const [selectedStaff, setSelectedStaff] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    console.log('[Tasks] Pull down refresh');
    setTimeout(() => {
      setRefreshing(false);
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  };

  const filteredTasks = useMemo(() => {
    let result = [...tasks];
    if (taskFilter !== 'all') {
      result = result.filter((t) => t.status === taskFilter);
    }
    if (selectedStaff !== 'all') {
      result = result.filter((t) => t.assignee === selectedStaff);
    }
    return result;
  }, [taskFilter, selectedStaff]);

  const handleTaskClick = (taskId: string) => {
    console.log('[Tasks] Task click:', taskId);
    Taro.showToast({ title: '任务详情开发中', icon: 'none' });
  };

  const handleAddTask = () => {
    console.log('[Tasks] Add task');
    Taro.showToast({ title: '新建任务功能开发中', icon: 'none' });
  };

  const handleShiftRecord = () => {
    console.log('[Tasks] Record shift');
    Taro.showToast({ title: '交接班功能开发中', icon: 'none' });
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high':
        return '高优先级';
      case 'medium':
        return '中优先级';
      case 'low':
        return '低优先级';
      default:
        return priority;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return '待执行';
      case 'doing':
        return '进行中';
      case 'done':
        return '已完成';
      default:
        return status;
    }
  };

  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const doingCount = tasks.filter((t) => t.status === 'doing').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  const renderTaskList = () => (
    <>
      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: taskFilter === 'all'
          })}
          onClick={() => setTaskFilter('all')}
        >
          <Text>全部</Text>
          <Text className={styles.count}>({tasks.length})</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: taskFilter === 'pending'
          })}
          onClick={() => setTaskFilter('pending')}
        >
          <Text>待执行</Text>
          <Text className={styles.count}>({pendingCount})</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: taskFilter === 'doing'
          })}
          onClick={() => setTaskFilter('doing')}
        >
          <Text>进行中</Text>
          <Text className={styles.count}>({doingCount})</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: taskFilter === 'done'
          })}
          onClick={() => setTaskFilter('done')}
        >
          <Text>已完成</Text>
          <Text className={styles.count}>({doneCount})</Text>
        </View>
      </View>

      <ScrollView
        scrollY
        refresherEnabled
        refresherTriggered={refreshing}
        onRefresherRefresh={handleRefresh}
        style={{ height: 'calc(100vh - 240rpx)' }}
      >
        <View className={styles.staffBar}>
          <View
            className={classnames(styles.staffItem, {
              [styles.active]: selectedStaff === 'all'
            })}
            onClick={() => setSelectedStaff('all')}
          >
            <View className={styles.staffAvatar}>
              <Text>👥</Text>
            </View>
            <Text className={styles.staffName}>全部</Text>
          </View>
          {staffs.map((staff) => (
            <View
              key={staff.id}
              className={classnames(styles.staffItem, {
                [styles.active]: selectedStaff === staff.name
              })}
              onClick={() => setSelectedStaff(staff.name)}
            >
              <View className={styles.staffAvatar}>
                <Text>👤</Text>
                <View
                  className={classnames(styles.statusDot, styles[staff.status])}
                />
              </View>
              <Text className={styles.staffName}>{staff.name}</Text>
              <Text className={styles.staffRole}>{staff.role}</Text>
            </View>
          ))}
        </View>

        <View className={styles.listContainer}>
          {filteredTasks.map((task) => (
            <View
              key={task.id}
              className={styles.taskCard}
              onClick={() => handleTaskClick(task.id)}
            >
              <View className={styles.taskHeader}>
                <Text className={styles.taskTitle}>{task.title}</Text>
                <View
                  className={classnames(styles.taskPriority, styles[task.priority])}
                >
                  {getPriorityText(task.priority)}
                </View>
              </View>
              <Text className={styles.taskDesc}>{task.desc}</Text>
              <View className={styles.taskMeta}>
                <View className={styles.metaLeft}>
                  <View className={styles.metaItem}>
                    <Text>👤</Text>
                    <Text>{task.assignee}</Text>
                  </View>
                  <View className={styles.metaItem}>
                    <Text>⏰</Text>
                    <Text>{task.deadline}</Text>
                  </View>
                </View>
                <View className={classnames(styles.taskStatus, styles[task.status])}>
                  {getStatusText(task.status)}
                </View>
              </View>
            </View>
          ))}
          {filteredTasks.length === 0 && (
            <View className={styles.empty}>
              <Text className={styles.emptyIcon}>📝</Text>
              <Text className={styles.emptyText}>暂无任务</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={classnames(styles.bottomBtn, styles.secondary)} onClick={handleShiftRecord}>
          <Text>📋 交接班</Text>
        </View>
        <View className={classnames(styles.bottomBtn, styles.primary)} onClick={handleAddTask}>
          <Text>＋ 分配任务</Text>
        </View>
      </View>
    </>
  );

  const renderShiftList = () => (
    <ScrollView
      scrollY
      refresherEnabled
      refresherTriggered={refreshing}
      onRefresherRefresh={handleRefresh}
      style={{ height: 'calc(100vh - 100rpx)' }}
    >
      <View className={styles.sectionHeader}>
        <Text className={styles.sectionTitle}>交接班记录</Text>
        <Text className={styles.sectionMore}>本月共 {shiftRecords.length} 次</Text>
      </View>
      {shiftRecords.map((record) => (
        <View key={record.id} className={styles.shiftCard}>
          <View className={styles.shiftHeader}>
            <Text className={styles.shiftTitle}>
              {record.date} {record.shift}
            </Text>
            <View className={styles.shiftBadge}>已完成</View>
          </View>
          <View className={styles.shiftInfo}>
            <Text>交班: {record.handover}</Text>
            <Text>接班: {record.takeover}</Text>
          </View>
          <View className={styles.shiftInfo}>
            <Text>交接金额</Text>
            <Text style={{ fontWeight: '600', color: '#ff7d00' }}>
              ¥{record.cashAmount.toFixed(2)}
            </Text>
          </View>
          {record.matters && record.matters.length > 0 && (
            <View className={styles.shiftMatters}>
              <Text className={styles.mattersTitle}>交接事项:</Text>
              {record.matters.map((matter, idx) => (
                <View key={idx} className={styles.matterItem}>
                  <Text className={styles.dot}>•</Text>
                  <Text>{matter}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );

  return (
    <View className={styles.container}>
      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'tasks'
          })}
          onClick={() => setActiveTab('tasks')}
        >
          <Text>任务管理</Text>
        </View>
        <View
          className={classnames(styles.tabItem, {
            [styles.active]: activeTab === 'shift'
          })}
          onClick={() => setActiveTab('shift')}
        >
          <Text>交接班</Text>
        </View>
      </View>

      {activeTab === 'tasks' && renderTaskList()}
      {activeTab === 'shift' && renderShiftList()}
    </View>
  );
};

export default TasksPage;
