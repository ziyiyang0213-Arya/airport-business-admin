import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProTable } from '@ant-design/pro-components';
import { Button, Image, Tag, Modal, message, InputNumber, Drawer, Form, Select, Input, Upload, Space, Card } from 'antd';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { fetchShops, toggleShopStatus, fetchCoupons } from '../../../services/api';
import { shopTypes } from '../../../mock/data';

const typeMap: Record<string, string> = {};
shopTypes.forEach(t => { typeMap[t.value] = t.label; });

const ShopList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 权重编辑
  const [weightModalVisible, setWeightModalVisible] = useState(false);
  const [weightRecord, setWeightRecord] = useState<any>(null);
  const [weightValue, setWeightValue] = useState<number>(0);

  // 优惠券配置
  const [couponDrawerVisible, setCouponDrawerVisible] = useState(false);
  const [couponRecord, setCouponRecord] = useState<any>(null);
  const [couponList, setCouponList] = useState<any[]>([]);
  const [couponConfigs, setCouponConfigs] = useState<any[]>([{ key: '1' }]);
  const [couponForm] = Form.useForm();

  const loadData = async () => {
    setLoading(true);
    const res = await fetchShops();
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleToggleStatus = (record: any) => {
    const action = record.isOnSale ? '下架' : '上架';
    Modal.confirm({
      title: `确定${action}该商铺吗？`,
      content: `${action}后前端将${record.isOnSale ? '不再' : '重新'}展示该商铺`,
      onOk: async () => {
        await toggleShopStatus(record.id);
        message.success(`${action}成功`);
        loadData();
      },
    });
  };

  // 权重编辑
  const handleWeightClick = (record: any) => {
    setWeightRecord(record);
    setWeightValue(record.weight);
    setWeightModalVisible(true);
  };

  const handleWeightSave = () => {
    if (weightRecord) {
      const newData = data.map(item =>
        item.id === weightRecord.id ? { ...item, weight: weightValue } : item
      );
      setData(newData);
      message.success('权重已更新');
    }
    setWeightModalVisible(false);
  };

  // 优惠券配置
  const handleCouponClick = async (record: any) => {
    setCouponRecord(record);
    const res = await fetchCoupons();
    setCouponList(res.data);
    setCouponConfigs([{ key: '1' }]);
    couponForm.resetFields();
    setCouponDrawerVisible(true);
  };

  const addCouponConfig = () => {
    setCouponConfigs([...couponConfigs, { key: String(Date.now()) }]);
  };

  const removeCouponConfig = (index: number) => {
    setCouponConfigs(couponConfigs.filter((_, i) => i !== index));
  };

  const handleCouponSave = async () => {
    const values = await couponForm.validateFields();
    message.success(`已保存 ${couponRecord.name} 的优惠券配置`);
    setCouponDrawerVisible(false);
  };

  const columns = [
    {
      title: '商铺类型', dataIndex: 'types', width: 150,
      render: (types: string[]) => types?.map(t => <Tag key={t} color="blue">{typeMap[t] || t}</Tag>),
    },
    { title: '商铺ID', dataIndex: 'id', width: 100 },
    {
      title: '商铺头图', dataIndex: 'headerImg', width: 80, search: false,
      render: (v: string) => <Image src={v} width={50} height={50} style={{ borderRadius: 4 }} fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhAPk2iMa1AAAAABJRU5ErkJggg==" />,
    },
    { title: '商铺名称', dataIndex: 'name', width: 150 },
    { title: '商铺类目', dataIndex: 'category', width: 80, search: false },
    { title: '权重', dataIndex: 'weight', width: 60, sorter: (a: any, b: any) => a.weight - b.weight, search: false },
    {
      title: '上架状态', dataIndex: 'isOnSale', width: 80,
      valueEnum: { true: { text: '已上架', status: 'Success' }, false: { text: '已下架', status: 'Error' } },
      render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '已上架' : '已下架'}</Tag>,
    },
    {
      title: '操作', width: 260, fixed: 'right' as const, search: false,
      render: (_: any, record: any) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => navigate(`/shop/create/${record.id}`)}>编辑</Button>
          <Button type="link" size="small" onClick={() => handleToggleStatus(record)}>
            {record.isOnSale ? '下架' : '上架'}
          </Button>
          <Button type="link" size="small" onClick={() => handleWeightClick(record)}>权重</Button>
          <Button type="link" size="small" onClick={() => handleCouponClick(record)}>优惠券</Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <ProTable
        headerTitle="商铺列表"
        rowKey="id"
        dataSource={data}
        columns={columns}
        loading={loading}
        scroll={{ x: 1400 }}
        toolBarRender={() => [
          <Button key="create" type="primary" onClick={() => navigate('/shop/create')}>新建商铺</Button>,
        ]}
        request={async (params) => {
          let filtered = [...data];
          if (params.name) {
            filtered = filtered.filter(s => s.name.includes(params.name));
          }
          if (params.types) {
            filtered = filtered.filter(s => s.types?.includes(params.types));
          }
          if (params.isOnSale !== undefined && params.isOnSale !== '') {
            const val = params.isOnSale === 'true' || params.isOnSale === true;
            filtered = filtered.filter(s => s.isOnSale === val);
          }
          return { data: filtered, success: true, total: filtered.length };
        }}
      />

      {/* 权重编辑弹窗 */}
      <Modal
        title={`设置权重 - ${weightRecord?.name || ''}`}
        open={weightModalVisible}
        onOk={handleWeightSave}
        onCancel={() => setWeightModalVisible(false)}
        okText="保存"
      >
        <div style={{ marginBottom: 16, color: '#666' }}>数值越大排序越靠前</div>
        <InputNumber
          min={0}
          precision={0}
          value={weightValue}
          onChange={v => setWeightValue(v || 0)}
          style={{ width: '100%' }}
          placeholder="请输入权重值"
        />
      </Modal>

      {/* 关联优惠券抽屉 */}
      <Drawer
        title={`关联优惠券 - ${couponRecord?.name || ''}`}
        open={couponDrawerVisible}
        onClose={() => setCouponDrawerVisible(false)}
        width={520}
        extra={
          <Space>
            <Button onClick={() => setCouponDrawerVisible(false)}>取消</Button>
            <Button type="primary" onClick={handleCouponSave}>保存</Button>
          </Space>
        }
      >
        <Form form={couponForm} layout="vertical">
          {couponConfigs.map((config, index) => (
            <Card key={config.key} size="small" style={{ marginBottom: 12 }} extra={
              couponConfigs.length > 1 ? (
                <Button type="link" danger size="small" onClick={() => removeCouponConfig(index)}>删除</Button>
              ) : null
            }>
              <Form.Item name={['coupons', index, 'batchId']} label="选择优惠券批次" rules={[{ required: true, message: '请选择优惠券批次' }]}>
                <Select placeholder="请选择优惠券批次" showSearch optionFilterProp="children">
                  {couponList.map(c => (
                    <Select.Option key={c.batchId} value={c.batchId}>
                      {c.batchId} - {c.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name={['coupons', index, 'icon']} label="优惠券图标">
                <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
                  <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
                </Upload>
              </Form.Item>
              <Form.Item name={['coupons', index, 'desc1']} label="优惠券描述1">
                <Input placeholder="如：满减、5元券" />
              </Form.Item>
              <Form.Item name={['coupons', index, 'desc2']} label="优惠券描述2">
                <Input placeholder="如：满100元可用" />
              </Form.Item>
              <Form.Item name={['coupons', index, 'link']} label="跳转链接">
                <Input placeholder="点击优惠券后跳转的目标URL" />
              </Form.Item>
            </Card>
          ))}
          <Button type="dashed" block icon={<PlusOutlined />} onClick={addCouponConfig}>
            添加优惠券
          </Button>
        </Form>
      </Drawer>
    </>
  );
};

export default ShopList;
