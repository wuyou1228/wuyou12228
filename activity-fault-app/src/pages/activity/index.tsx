import React, { useState } from 'react';
import { Button, Image, Input, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import FaultPanel from '@/components/FaultPanel';
import { activityHighlights } from '@/data/activity';
import styles from './index.module.scss';

const activityLogs = [
  '[ActivityApply] submit activityId=PHOTO-2026-1206',
  'payload: { name: "演示用户", imageUrl: undefined }',
  'POST /api/activity/apply 400 Bad Request',
  'response: { code: 40012, message: "imageUrl is required" }'
];

const ActivityPage: React.FC = () => {
  const [faultMode, setFaultMode] = useState(true);
  const [name, setName] = useState('演示用户');
  const [phone, setPhone] = useState('13800000000');
  const [imagePath, setImagePath] = useState('');
  const [demoImageSelected, setDemoImageSelected] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showFault, setShowFault] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hasImage = Boolean(imagePath) || demoImageSelected;

  const handleModeChange = (nextFaultMode: boolean) => {
    setFaultMode(nextFaultMode);
    setShowFault(false);
    setSubmitted(false);
    console.info('[ActivityApply] 切换演示模式', { faultMode: nextFaultMode });
  };

  const handleChooseImage = async () => {
    try {
      const result = await Taro.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      });
      const path = result.tempFilePaths[0];
      if (path) {
        setImagePath(path);
        setDemoImageSelected(false);
        setShowFault(false);
        setSubmitted(false);
        console.info('[ActivityApply] 本地图片选择成功', { size: result.tempFiles[0]?.size });
      }
    } catch (error) {
      const errMsg = (error as { errMsg?: string }).errMsg || '';
      if (errMsg.includes('cancel')) return;
      console.error('[ActivityApply] 选择图片失败', error);
      Taro.showToast({ title: '图片选择失败', icon: 'none' });
    }
  };

  const handleUseDemoImage = () => {
    setImagePath('');
    setDemoImageSelected(true);
    setShowFault(false);
    setSubmitted(false);
    console.info('[ActivityApply] 已使用内置演示素材');
  };

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim()) {
      Taro.showToast({ title: '请填写姓名和联系方式', icon: 'none' });
      return;
    }
    if (!hasImage) {
      Taro.showToast({ title: '请先选择报名图片', icon: 'none' });
      return;
    }
    if (submitting) return;

    setSubmitting(true);
    setShowFault(false);
    setSubmitted(false);
    console.info('[ActivityApply] 开始提交报名', { activityId: 'PHOTO-2026-1206', faultMode });

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 600);
    });
    setSubmitting(false);

    if (faultMode) {
      console.error('[ActivityApply] 报名参数校验失败', {
        status: 400,
        code: 40012,
        field: 'imageUrl',
        hasLocalPreview: hasImage
      });
      setShowFault(true);
      Taro.showToast({ title: '报名参数错误', icon: 'none' });
      return;
    }

    console.info('[ActivityApply] 演示报名成功', { applyNo: 'APPLY20261129001' });
    setSubmitted(true);
    Taro.showToast({ title: '报名提交成功', icon: 'success' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <Text className={styles.eyebrow}>场景 03 · 活动小程序</Text>
        <Text className={styles.title}>上传图片，定位参数缺失</Text>
        <Text className={styles.description}>复现图片已预览但提交字段丢失的问题，对照本地状态与接口载荷。</Text>
        <View className={styles.priorityBadge}>
          <Text className={styles.priorityText}>P2 · 表单提交受阻</Text>
        </View>
      </View>

      <View className={styles.modeCard}>
        <View className={styles.modeHeader}>
          <Text className={styles.sectionTitle}>演示模式</Text>
          <Text className={styles.modeHint}>支持无素材一键复现</Text>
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

      <View className={styles.eventCard}>
        <View className={styles.eventVisual}>
          <Text className={styles.eventCategory}>城市摄影计划</Text>
          <Text className={styles.eventTitle}>街头光影征集</Text>
          <Text className={styles.eventMeta}>2026.12.06 · 上海</Text>
        </View>
        <View className={styles.highlightList}>
          {activityHighlights.map((highlight) => (
            <Text className={styles.highlightTag} key={highlight}>{highlight}</Text>
          ))}
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.sectionTitle}>报名信息</Text>
        <View className={styles.field}>
          <Text className={styles.fieldLabel}>姓名</Text>
          <Input
            className={styles.input}
            value={name}
            onInput={(event) => setName(event.detail.value)}
            placeholder="请输入姓名"
          />
        </View>
        <View className={styles.field}>
          <Text className={styles.fieldLabel}>联系方式</Text>
          <Input
            className={styles.input}
            type="number"
            value={phone}
            onInput={(event) => setPhone(event.detail.value)}
            placeholder="请输入手机号"
          />
        </View>

        <View className={styles.uploadHeader}>
          <Text className={styles.fieldLabel}>报名图片</Text>
          <Text className={styles.uploadHint}>仅本地预览</Text>
        </View>
        <View className={styles.uploadBox}>
          {imagePath ? (
            <Image
              className={styles.previewImage}
              src={imagePath}
              mode="aspectFill"
              onError={(event) => console.error('[ActivityApply] 图片预览失败', event)}
            />
          ) : demoImageSelected ? (
            <View className={styles.demoPreview}>
              <View className={styles.demoSun} />
              <View className={styles.demoMountainLarge} />
              <View className={styles.demoMountainSmall} />
              <Text className={styles.demoImageName}>街头光影-01.jpg</Text>
            </View>
          ) : (
            <View className={styles.uploadPlaceholder}>
              <View className={styles.plusIcon}>
                <Text className={styles.plusText}>+</Text>
              </View>
              <Text className={styles.placeholderTitle}>选择一张 JPG 或 PNG 图片</Text>
              <Text className={styles.placeholderText}>也可以直接使用演示素材</Text>
            </View>
          )}
        </View>
        <View className={styles.imageActions}>
          <Button className={styles.imageButton} onClick={handleChooseImage}>选择本地图片</Button>
          <Button className={styles.imageButton} onClick={handleUseDemoImage}>使用演示素材</Button>
        </View>
      </View>

      <Text className={styles.operationTip}>操作：使用演示素材，再点击“提交报名”触发参数错误。</Text>
      <Button className={styles.submitButton} disabled={submitting} onClick={handleSubmit}>
        {submitting ? '正在提交报名…' : '提交报名'}
      </Button>

      {submitted && (
        <View className={styles.successBox}>
          <Text className={styles.successTitle}>正常路径验证通过</Text>
          <Text className={styles.successText}>演示报名 APPLY20261129001 已提交，不会上传真实图片或个人信息。</Text>
        </View>
      )}

      {showFault && (
        <FaultPanel
          title="报名参数错误：imageUrl is required"
          summary="图片已在页面预览，但提交载荷缺少 imageUrl 字段，服务端返回 400。"
          steps={[
            '保持“故障复现”模式，保留默认姓名和联系方式。',
            '点击“使用演示素材”或选择一张本地图片。',
            '点击“提交报名”，记录接口载荷和错误响应。'
          ]}
          expected="图片字段随表单完整提交，报名成功后展示确认状态。"
          actual="页面已有图片预览，但接口因缺少 imageUrl 返回 400，报名失败。"
          logs={activityLogs}
          materials={['测试图片', '报错截图', '操作录屏', '上传与提交日志', '脱敏后的表单内容']}
        />
      )}

      <Text className={styles.footerNote}>本地 Mock 演示 · 不上传图片或个人信息</Text>
    </View>
  );
};

export default ActivityPage;
