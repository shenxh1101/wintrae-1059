import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { QuickEntryItem } from '@/types';
import styles from './index.module.scss';

interface QuickEntryProps {
  data: QuickEntryItem[];
  onItemClick?: (item: QuickEntryItem) => void;
}

const QuickEntry: React.FC<QuickEntryProps> = ({ data, onItemClick }) => {
  const handleClick = (item: QuickEntryItem) => {
    if (onItemClick) {
      onItemClick(item);
    }
    if (item.path) {
      Taro.navigateTo({ url: item.path });
    }
  };

  return (
    <View className={styles.quickEntry}>
      <View className={styles.grid}>
        {data.map((item) => (
          <View
            key={item.key}
            className={styles.item}
            onClick={() => handleClick(item)}
          >
            <View
              className={styles.icon}
              style={{ backgroundColor: item.bgColor || '#f2f3f5' }}
            >
              <Text>{item.icon}</Text>
            </View>
            <Text className={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default QuickEntry;
