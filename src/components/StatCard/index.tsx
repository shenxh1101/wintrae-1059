import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'flat';
  trendValue?: string;
  icon?: string;
  color?: string;
  bgColor?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  trend,
  trendValue,
  icon,
  color,
  bgColor
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  return (
    <View className={styles.statCard}>
      <Text className={styles.label}>{label}</Text>
      <View className={styles.valueRow}>
        <Text className={styles.value} style={{ color }}>{value}</Text>
        {unit && <Text className={styles.unit}>{unit}</Text>}
      </View>
      {trend && trendValue && (
        <View className={styles.trendRow}>
          <Text className={styles.trendIcon}>{getTrendIcon()}</Text>
          <Text className={classnames(styles.trendValue, styles[trend])}>
            {trendValue}
          </Text>
        </View>
      )}
      {icon && bgColor && (
        <View className={styles.iconBg} style={{ backgroundColor: bgColor }}>
          <Text>{icon}</Text>
        </View>
      )}
    </View>
  );
};

export default StatCard;
