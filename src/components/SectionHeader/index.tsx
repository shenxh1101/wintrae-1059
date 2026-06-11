import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface SectionHeaderProps {
  title: string;
  tag?: string;
  extra?: string;
  onClick?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, tag, extra, onClick }) => {
  return (
    <View className={styles.sectionHeader} onClick={onClick}>
      <View className={styles.left}>
        <Text className={styles.title}>{title}</Text>
        {tag && <Text className={styles.tag}>{tag}</Text>}
      </View>
      {extra && (
        <View className={styles.right}>
          <Text>{extra}</Text>
          <Text className={styles.arrow}>›</Text>
        </View>
      )}
    </View>
  );
};

export default SectionHeader;
