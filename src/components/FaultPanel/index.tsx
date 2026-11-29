import React, { useState } from 'react';
import { Button, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';

export interface FaultPanelProps {
  title: string;
  summary: string;
  steps: string[];
  expected: string;
  actual: string;
  logs: string[];
  materials: string[];
}

const FaultPanel: React.FC<FaultPanelProps> = ({
  title,
  summary,
  steps,
  expected,
  actual,
  logs,
  materials
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    try {
      await Taro.setClipboardData({ data: logs.join('\n') });
      Taro.showToast({ title: '日志已复制', icon: 'success' });
    } catch (error) {
      console.error('[FaultPanel] 复制日志失败', error);
      Taro.showToast({ title: '复制失败，请重试', icon: 'none' });
    }
  };

  return (
    <View className={styles.panel}>
      <View className={styles.header}>
        <View className={styles.errorIcon}>
          <Text className={styles.errorIconText}>!</Text>
        </View>
        <View className={styles.heading}>
          <Text className={styles.eyebrow}>已捕获异常</Text>
          <Text className={styles.title}>{title}</Text>
        </View>
      </View>
      <Text className={styles.summary}>{summary}</Text>

      <View className={styles.actions}>
        <Button
          className={classnames(styles.actionButton, expanded && styles.activeButton)}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? '收起任务' : '查看任务'}
        </Button>
        <Button className={styles.copyButton} onClick={handleCopy}>复制日志</Button>
      </View>

      {expanded && (
        <View className={styles.detail}>
          <View className={styles.section}>
            <Text className={styles.sectionTitle}>复现步骤</Text>
            {steps.map((step, index) => (
              <View className={styles.stepItem} key={step}>
                <Text className={styles.stepIndex}>{index + 1}</Text>
                <Text className={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>预期与实际</Text>
            <View className={styles.resultRow}>
              <Text className={styles.resultLabel}>预期</Text>
              <Text className={styles.resultText}>{expected}</Text>
            </View>
            <View className={styles.resultRow}>
              <Text className={classnames(styles.resultLabel, styles.actualLabel)}>实际</Text>
              <Text className={styles.resultText}>{actual}</Text>
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>错误日志</Text>
            <View className={styles.logBox}>
              {logs.map((line) => (
                <Text className={styles.logLine} key={line}>{line}</Text>
              ))}
            </View>
          </View>

          <View className={styles.section}>
            <Text className={styles.sectionTitle}>所需素材</Text>
            <View className={styles.materialList}>
              {materials.map((material) => (
                <Text className={styles.materialTag} key={material}>{material}</Text>
              ))}
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default FaultPanel;
