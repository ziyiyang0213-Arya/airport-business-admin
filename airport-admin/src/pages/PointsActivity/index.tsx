import React, { useState } from 'react';
import { Card, Form, Select, InputNumber, Input, Switch, Radio, Upload, Button, message, Space, ColorPicker } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const { TextArea } = Input;

const PointsActivityConfig: React.FC = () => {
  const [activityType, setActivityType] = useState<string>('firstFlight');

  // 首乘配置
  const [firstFlightConfig, setFirstFlightConfig] = useState({
    airports: ['MIG'],
    multiplier: 2,
    noFlightYears: 2,
    gracePeriod: 30,
    popupTitle: '🎉 首乘礼遇',
    popupBody: '尊敬的${memberLevel}会员，您已获得${pointsBonus}积分奖励！',
    popupImage: null as string | null,
    buttonText: '去积分商城',
    buttonLinkType: 'mall' as 'mall' | 'custom',
    buttonCustomUrl: '',
    popupBgColor: '#ffffff',
    popupClosable: true,
  });

  // 生日配置
  const [birthdayConfig, setBirthdayConfig] = useState({
    airports: ['MIG'],
    multiplier: 2,
    timeRange: 'day' as 'day' | 'month',
    tripRequirement: 'required' as 'required' | 'none',
    popupTitle: '🎂 生日快乐！',
    popupBody: '尊敬的${memberLevel}会员，生日${timeRange}乘机可享${pointsBonus}倍积分！',
    popupImage: null as string | null,
    buttonText: '去积分商城',
    buttonLinkType: 'mall' as 'mall' | 'custom',
    buttonCustomUrl: '',
    popupBgColor: '#ffffff',
    popupClosable: true,
  });

  const currentConfig: any = activityType === 'firstFlight' ? firstFlightConfig : birthdayConfig;
  const setCurrentConfig = (val: any) => activityType === 'firstFlight' ? setFirstFlightConfig(val) : setBirthdayConfig(val);

  const handleSave = () => {
    // 校验必填项
    if (!currentConfig.multiplier || currentConfig.multiplier <= 0) {
      message.error('请填写积分倍数');
      return;
    }
    if (activityType === 'firstFlight') {
      if (!currentConfig.noFlightYears || currentConfig.noFlightYears <= 0) {
        message.error('请填写未乘机年限定义');
        return;
      }
      if (!currentConfig.gracePeriod || currentConfig.gracePeriod < 0) {
        message.error('请填写补发宽限期');
        return;
      }
    }
    if (currentConfig.buttonLinkType === 'custom' && !currentConfig.buttonCustomUrl) {
      message.error('请填写自定义跳转链接');
      return;
    }
    // 保存两套配置
    console.log('保存配置:', { firstFlightConfig, birthdayConfig });
    message.success('配置已更新');
  };

  const renderPopupConfig = () => (
    <Card title="弹窗配置" style={{ marginTop: 16 }} size="small">
      <Form layout="vertical">
        <Form.Item label="弹窗标题" required>
          <Input
            value={currentConfig.popupTitle}
            onChange={e => setCurrentConfig({ ...currentConfig, popupTitle: e.target.value })}
            placeholder="弹窗标题"
          />
        </Form.Item>
        <Form.Item label="弹窗正文" required>
          <TextArea
            rows={3}
            value={currentConfig.popupBody}
            onChange={e => setCurrentConfig({ ...currentConfig, popupBody: e.target.value })}
            placeholder="支持变量 ${memberLevel}、${pointsBonus}"
          />
        </Form.Item>
        <Form.Item label="弹窗图片">
          <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
            <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
          </Upload>
        </Form.Item>
        <Form.Item label="按钮文字" required>
          <Input
            value={currentConfig.buttonText}
            onChange={e => setCurrentConfig({ ...currentConfig, buttonText: e.target.value })}
            placeholder="按钮文字"
          />
        </Form.Item>
        <Form.Item label="按钮跳转链接" required>
          <Space direction="vertical" style={{ width: '100%' }}>
            <Radio.Group
              value={currentConfig.buttonLinkType}
              onChange={e => setCurrentConfig({ ...currentConfig, buttonLinkType: e.target.value })}
            >
              <Radio value="mall">积分商城首页</Radio>
              <Radio value="custom">自定义URL</Radio>
            </Radio.Group>
            {currentConfig.buttonLinkType === 'custom' && (
              <Input
                value={currentConfig.buttonCustomUrl}
                onChange={e => setCurrentConfig({ ...currentConfig, buttonCustomUrl: e.target.value })}
                placeholder="请输入自定义跳转URL"
              />
            )}
          </Space>
        </Form.Item>
        <Form.Item label="弹窗背景色">
          <Space>
            <ColorPicker
              value={currentConfig.popupBgColor}
              onChange={(_, hex) => setCurrentConfig({ ...currentConfig, popupBgColor: hex })}
            />
            <span style={{ color: '#999' }}>{currentConfig.popupBgColor}</span>
          </Space>
        </Form.Item>
        <Form.Item label="弹窗可关闭">
          <Switch
            checked={currentConfig.popupClosable}
            onChange={v => setCurrentConfig({ ...currentConfig, popupClosable: v })}
            checkedChildren="开启"
            unCheckedChildren="关闭"
          />
        </Form.Item>
      </Form>
    </Card>
  );

  return (
    <div style={{ padding: 0, maxWidth: 800 }}>
      <Card title="会员积分活动配置">
        <Form layout="vertical">
          <Form.Item label="活动类型" required>
            <Select
              value={activityType}
              onChange={v => setActivityType(v)}
              style={{ width: 240 }}
              options={[
                { label: '首乘旅客2倍积分', value: 'firstFlight' },
                { label: '生日2倍积分', value: 'birthday' },
              ]}
            />
          </Form.Item>
        </Form>
      </Card>

      {activityType === 'firstFlight' && (
        <Card title="首乘旅客2倍积分" style={{ marginTop: 16 }}>
          <Form layout="vertical">
            <Form.Item label="积分倍数" required>
              <InputNumber
                min={0.1}
                step={0.1}
                precision={1}
                value={firstFlightConfig.multiplier}
                onChange={v => setFirstFlightConfig({ ...firstFlightConfig, multiplier: v ?? 2 })}
                style={{ width: 200 }}
                addonAfter="倍"
              />
            </Form.Item>
            <Form.Item label="未乘机年限定义" required>
              <InputNumber
                min={1}
                value={firstFlightConfig.noFlightYears}
                onChange={v => setFirstFlightConfig({ ...firstFlightConfig, noFlightYears: v ?? 2 })}
                style={{ width: 200 }}
                addonAfter="年"
              />
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>近X年内未乘机即为首乘</div>
            </Form.Item>
            <Form.Item label="补发宽限期" required>
              <InputNumber
                min={0}
                value={firstFlightConfig.gracePeriod}
                onChange={v => setFirstFlightConfig({ ...firstFlightConfig, gracePeriod: v ?? 30 })}
                style={{ width: 200 }}
                addonAfter="天"
              />
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>行程完成后X天内注册会员可补发</div>
            </Form.Item>
          </Form>
          {renderPopupConfig()}
        </Card>
      )}

      {activityType === 'birthday' && (
        <Card title="生日2倍积分" style={{ marginTop: 16 }}>
          <Form layout="vertical">
            <Form.Item label="积分倍数" required>
              <InputNumber
                min={0.1}
                step={0.1}
                precision={1}
                value={birthdayConfig.multiplier}
                onChange={v => setBirthdayConfig({ ...birthdayConfig, multiplier: v ?? 2 })}
                style={{ width: 200 }}
                addonAfter="倍"
              />
            </Form.Item>
            <Form.Item label="时间范围" required>
              <Radio.Group
                value={birthdayConfig.timeRange}
                onChange={e => setBirthdayConfig({ ...birthdayConfig, timeRange: e.target.value })}
              >
                <Radio value="day">生日当天</Radio>
                <Radio value="month">生日当月</Radio>
              </Radio.Group>
            </Form.Item>
            <Form.Item label="行程要求" required>
              <Radio.Group
                value={birthdayConfig.tripRequirement}
                onChange={e => setBirthdayConfig({ ...birthdayConfig, tripRequirement: e.target.value })}
              >
                <Radio value="required">必须有已完成行程</Radio>
                <Radio value="none">无需行程</Radio>
              </Radio.Group>
            </Form.Item>
          </Form>
          {renderPopupConfig()}
        </Card>
      )}

      <div style={{ textAlign: 'center', padding: '24px 0' }}>
        <Button type="primary" size="large" onClick={handleSave}>保存</Button>
      </div>
    </div>
  );
};

export default PointsActivityConfig;
