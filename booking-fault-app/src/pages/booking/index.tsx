import React, { useState } from 'react';
import { Button, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import FaultPanel from '@/components/FaultPanel';
import { bookingDates, bookingSlots, type BookingDate } from '@/data/booking';
import styles from './index.module.scss';

const bookingLogs = [
  '[BookingSchedule] select date=2026-11-30',
  "TypeError: Cannot read properties of undefined (reading 'timeSlots')",
  'at normalizeSchedule (pages/booking/index.tsx:61)',
  'at handleDateSelect (pages/booking/index.tsx:78)'
];

const BookingPage: React.FC = () => {
  const [faultMode, setFaultMode] = useState(true);
  const [selectedDate, setSelectedDate] = useState('today');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [whiteScreen, setWhiteScreen] = useState(false);
  const [showFault, setShowFault] = useState(false);

  const handleModeChange = (nextFaultMode: boolean) => {
    setFaultMode(nextFaultMode);
    setSelectedDate('today');
    setSelectedSlot('');
    setWhiteScreen(false);
    setShowFault(false);
    console.info('[BookingSchedule] 切换演示模式', { faultMode: nextFaultMode });
  };

  const handleDateSelect = (date: BookingDate) => {
    setSelectedDate(date.id);
    setSelectedSlot('');
    console.info('[BookingSchedule] 选择预约日期', { date: date.fullDate, faultMode });

    if (faultMode && date.id === 'tomorrow') {
      const error = new TypeError("Cannot read properties of undefined (reading 'timeSlots')");
      console.error('[BookingSchedule] 排班数据解析失败', {
        date: date.fullDate,
        schedule: undefined,
        error
      });
      setWhiteScreen(true);
      setShowFault(true);
      return;
    }

    setWhiteScreen(false);
    setShowFault(false);
  };

  const handleRecover = () => {
    console.info('[BookingSchedule] 恢复演示页面');
    setSelectedDate('today');
    setWhiteScreen(false);
  };

  const handleSlotSelect = (slot: string) => {
    setSelectedSlot(slot);
    console.info('[BookingSchedule] 选择预约时段', { date: selectedDate, slot });
  };

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <Text className={styles.eyebrow}>场景 02 · 预约小程序</Text>
        <Text className={styles.title}>选择日期，复现解析白屏</Text>
        <Text className={styles.description}>模拟排班接口缺少日期数据，定位前端直接读取属性导致的渲染异常。</Text>
        <View className={styles.priorityBadge}>
          <Text className={styles.priorityText}>P1 · 核心页面白屏</Text>
        </View>
      </View>

      <View className={styles.modeCard}>
        <View className={styles.modeHeader}>
          <Text className={styles.sectionTitle}>演示模式</Text>
          <Text className={styles.modeHint}>明天日期为故障触发点</Text>
        </View>
        <View className={styles.modeSwitch}>
          <Button
            className={classnames(styles.modeButton, faultMode && styles.modeButtonActive)}
            onClick={() => handleModeChange(true)}
          >
            故障复现
          </Button>
          <Button
            className={classnames(styles.modeButton, !faultMode && styles.modeButtonActive)}
            onClick={() => handleModeChange(false)}
          >
            正常流程
          </Button>
        </View>
      </View>

      <View className={styles.storeCard}>
        <View className={styles.storeHeader}>
          <View className={styles.storeMark}>
            <Text className={styles.storeMarkText}>向上</Text>
          </View>
          <View className={styles.storeInfo}>
            <Text className={styles.storeName}>向上运动康复中心</Text>
            <Text className={styles.storeAddress}>徐汇店 · 距你 1.2 km</Text>
          </View>
          <Text className={styles.openBadge}>营业中</Text>
        </View>
        <View className={styles.serviceBox}>
          <View className={styles.serviceIcon}>
            <Text className={styles.serviceIconText}>30</Text>
            <Text className={styles.serviceUnit}>分钟</Text>
          </View>
          <View className={styles.serviceInfo}>
            <Text className={styles.serviceName}>运动损伤评估</Text>
            <Text className={styles.serviceDescription}>一对一评估 · 康复师初诊</Text>
          </View>
          <Text className={styles.servicePrice}>¥199</Text>
        </View>
      </View>

      {whiteScreen ? (
        <View className={styles.whiteScreen}>
          <Button className={styles.recoverButton} onClick={handleRecover}>恢复演示页面</Button>
        </View>
      ) : (
        <View className={styles.scheduleCard}>
          <Text className={styles.sectionTitle}>选择预约日期</Text>
          <View className={styles.dateList}>
            {bookingDates.map((date) => (
              <Button
                key={date.id}
                className={classnames(styles.dateButton, selectedDate === date.id && styles.dateButtonActive)}
                onClick={() => handleDateSelect(date)}
              >
                <Text className={styles.dateWeek}>{date.weekday}</Text>
                <Text className={styles.dateLabel}>{date.date}</Text>
              </Button>
            ))}
          </View>

          <View className={styles.slotHeader}>
            <Text className={styles.sectionTitle}>可预约时段</Text>
            <Text className={styles.slotCount}>{bookingSlots.length} 个时段</Text>
          </View>
          <View className={styles.slotGrid}>
            {bookingSlots.map((slot) => (
              <Button
                key={slot}
                className={classnames(styles.slotButton, selectedSlot === slot && styles.slotButtonActive)}
                onClick={() => handleSlotSelect(slot)}
              >
                {slot}
              </Button>
            ))}
          </View>
        </View>
      )}

      {!whiteScreen && (
        <Text className={styles.operationTip}>操作：在故障模式下选择“明天 / 11月30日”触发白屏。</Text>
      )}

      {selectedSlot && !whiteScreen && (
        <View className={styles.selectionSummary}>
          <Text className={styles.selectionTitle}>已选择 {selectedSlot}</Text>
          <Text className={styles.selectionText}>演示预约信息已就绪，不会提交真实预约。</Text>
        </View>
      )}

      {showFault && (
        <FaultPanel
          title="预约页面发生白屏"
          summary="选择明天后，排班归一化逻辑读取 undefined.timeSlots，业务区域渲染中断。"
          steps={[
            '保持“故障复现”模式，进入预约日期区域。',
            '选择“明天 / 11月30日”。',
            '观察业务区域白屏并复制控制台错误堆栈。'
          ]}
          expected="正常展示 11月30日的可预约时段，允许继续选择。"
          actual="排班区域白屏，用户无法查看时段或继续预约。"
          logs={bookingLogs}
          materials={['白屏截图', '操作录屏', '错误堆栈', '排班接口响应', '设备与基础库版本']}
        />
      )}

      <Text className={styles.footerNote}>本地 Mock 演示 · 白屏被限制在业务区域内</Text>
    </View>
  );
};

export default BookingPage;
