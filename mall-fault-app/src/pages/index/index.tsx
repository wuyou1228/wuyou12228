import React, { useState } from 'react';
import { Button, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import FaultPanel from '@/components/FaultPanel';
import styles from './index.module.scss';

const mallLogs = [
  '[MallOrder] submit skuId=SKU-2026-001 quantity=1',
  'POST /api/order/create 500 Internal Server Error',
  'response: { code: 50001, message: "inventory lock failed" }',
  'at submitOrder (pages/index/index.tsx:42)'
];

const MallPage: React.FC = () => {
  const [faultMode, setFaultMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showFault, setShowFault] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleModeChange = (nextFaultMode: boolean) => {
    setFaultMode(nextFaultMode);
    setShowFault(false);
    setSubmitted(false);
    console.info('[MallOrder] 切换演示模式', { faultMode: nextFaultMode });
  };

  const handleSubmit = async () => {
    if (loading) return;

    setLoading(true);
    setShowFault(false);
    setSubmitted(false);
    console.info('[MallOrder] 开始提交订单', { skuId: 'SKU-2026-001', faultMode });

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 600);
    });
    setLoading(false);

    if (faultMode) {
      console.error('[MallOrder] 订单创建失败', {
        status: 500,
        code: 50001,
        message: 'inventory lock failed'
      });
      setShowFault(true);
      Taro.showToast({ title: '订单提交失败', icon: 'none' });
      return;
    }

    console.info('[MallOrder] 订单创建成功', { orderNo: 'DEMO20261129001' });
    setSubmitted(true);
    Taro.showToast({ title: '订单创建成功', icon: 'success' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <Text className={styles.eyebrow}>场景 01 · 商城小程序</Text>
        <Text className={styles.title}>提交订单，定位服务异常</Text>
        <Text className={styles.description}>复现库存锁定失败导致的订单创建异常，采集接口与控制台证据。</Text>
        <View className={styles.priorityBadge}>
          <Text className={styles.priorityText}>P1 · 下单流程阻断</Text>
        </View>
      </View>

      <View className={styles.modeCard}>
        <View className={styles.modeHeader}>
          <Text className={styles.sectionTitle}>演示模式</Text>
          <Text className={styles.modeHint}>可随时切换对照</Text>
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

      <View className={styles.orderCard}>
        <View className={styles.cardHeader}>
          <Text className={styles.sectionTitle}>确认订单</Text>
          <Text className={styles.statusText}>待提交</Text>
        </View>

        <View className={styles.productRow}>
          <View className={styles.productVisual}>
            <Text className={styles.productVisualText}>AUDIO</Text>
          </View>
          <View className={styles.productInfo}>
            <Text className={styles.productName}>静界无线降噪耳机</Text>
            <Text className={styles.productSpec}>深空灰 · 标准版</Text>
            <Text className={styles.productPrice}>¥ 399.00</Text>
          </View>
          <Text className={styles.quantity}>× 1</Text>
        </View>

        <View className={styles.addressBox}>
          <Text className={styles.addressLabel}>收货信息</Text>
          <Text className={styles.addressText}>范先生 138****0000</Text>
          <Text className={styles.addressText}>上海市徐汇区演示路 88 号</Text>
        </View>

        <View className={styles.priceRow}>
          <Text className={styles.priceLabel}>商品合计</Text>
          <Text className={styles.priceValue}>¥ 399.00</Text>
        </View>
        <View className={styles.priceRow}>
          <Text className={styles.priceLabel}>运费</Text>
          <Text className={styles.priceValue}>¥ 0.00</Text>
        </View>
        <View className={classnames(styles.priceRow, styles.totalRow)}>
          <Text className={styles.totalLabel}>应付合计</Text>
          <Text className={styles.totalPrice}>¥ 399.00</Text>
        </View>
      </View>

      <Text className={styles.operationTip}>操作：选择“故障复现”，再点击下方按钮触发异常。</Text>
      <Button className={styles.submitButton} disabled={loading} onClick={handleSubmit}>
        {loading ? '正在提交订单…' : '提交订单'}
      </Button>

      {submitted && (
        <View className={styles.successBox}>
          <Text className={styles.successTitle}>正常路径验证通过</Text>
          <Text className={styles.successText}>演示订单 DEMO20261129001 已创建，不会发起真实支付。</Text>
        </View>
      )}

      {showFault && (
        <FaultPanel
          title="订单提交失败，请稍后重试"
          summary="服务端在锁定库存时返回 500，订单未生成，加载状态已恢复。"
          steps={[
            '保持“故障复现”模式，确认商品及收货信息。',
            '点击“提交订单”，等待加载结束。',
            '记录页面提示、接口状态码和控制台错误。'
          ]}
          expected="订单创建成功，并生成唯一订单号进入后续流程。"
          actual="接口返回 500，页面提示订单提交失败，无法继续后续流程。"
          logs={mallLogs}
          materials={['报错截图', '操作录屏', '接口请求与响应', '控制台日志', '设备与版本信息']}
        />
      )}

      <Text className={styles.footerNote}>本地 Mock 演示 · 不产生真实订单或支付</Text>
    </View>
  );
};

export default MallPage;
