import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import {
  Button, Card, Row, Col, Tag, Input, Select, DatePicker, Space, Modal, Table, Image, message, Dropdown,
} from 'antd';
import { ExportOutlined, SearchOutlined, UndoOutlined, CopyOutlined } from '@ant-design/icons';
import { fetchOrders } from '../../../services/api';

const { RangePicker } = DatePicker;

const statusColorMap: Record<string, string> = {
  '待处理': 'default',
  '备餐中': 'processing',
  '配送中': 'processing',
  '已到达': 'cyan',
  '已完成': 'success',
  '已取消': 'warning',
  '已退款': 'error',
};

const OrderList: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);

  // 筛选条件
  const [filters, setFilters] = useState<any>({
    orderNo: '',
    dateRange: [],
    userId: '',
    shopName: '',
    status: [],
  });

  // 商品详情弹窗
  const [productModalVisible, setProductModalVisible] = useState(false);
  const [productModalData, setProductModalData] = useState<any>(null);

  const loadData = async (params?: any) => {
    setLoading(true);
    const res = await fetchOrders({ ...filters, ...params });
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleReset = () => {
    setFilters({ orderNo: '', dateRange: [], userId: '', shopName: '', status: [] });
    loadData({ orderNo: '', dateRange: [], userId: '', shopName: '', status: [] });
  };

  const handleSearch = () => {
    loadData();
  };

  const handleExport = (type: 'all' | 'selected') => {
    if (type === 'selected' && selectedRowKeys.length === 0) {
      message.warning('请先选择要导出的订单');
      return;
    }
    message.success(type === 'all' ? '正在导出全部订单...' : `正在导出${selectedRowKeys.length}条订单...`);
  };

  const handleProductDetail = (record: any) => {
    setProductModalData(record);
    setProductModalVisible(true);
  };

  const columns = [
    {
      title: '航旅订单号', dataIndex: 'orderNo', width: 170, fixed: 'left' as const,
      render: (v: string) => (
        <Space size={4}>
          <a onClick={() => { navigator.clipboard?.writeText(v); message.success('已复制'); }}>{v}</a>
          <CopyOutlined style={{ color: '#999', cursor: 'pointer' }} onClick={() => { navigator.clipboard?.writeText(v); message.success('已复制'); }} />
        </Space>
      ),
    },
    { title: '用户ID', dataIndex: 'userId', width: 110 },
    { title: '商铺名称', dataIndex: 'shopName', width: 150 },
    {
      title: '商铺类型', dataIndex: 'shopType', width: 140,
      render: (v: string) => {
        const color = v === '机器人送餐商铺' ? 'blue' : 'purple';
        return <Tag color={color}>{v}</Tag>;
      },
    },
    {
      title: '订单状态', dataIndex: 'status', width: 90,
      render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag>,
    },
    {
      title: '订单类型', dataIndex: 'orderType', width: 120,
      render: (v: string) => <Tag color={v === '预定单' ? 'orange' : 'geekblue'}>{v}</Tag>,
    },
    {
      title: '订单原价', dataIndex: 'originalPrice', width: 110, align: 'right' as const,
      render: (v: number, record: any) => {
        if (record.shopType === '积分商铺') {
          return <Tag color="purple">{record.pointsDeducted || v}积分</Tag>;
        }
        return `¥${v.toFixed(2)}`;
      },
    },
    { title: '优惠金额', dataIndex: 'discountAmount', width: 95, render: (v: number) => v > 0 ? `-¥${v.toFixed(2)}` : '-', align: 'right' as const },
    { title: '支付金额', dataIndex: 'payAmount', width: 95, render: (v: number) => `¥${v.toFixed(2)}`, align: 'right' as const },
    {
      title: '积分抵扣', dataIndex: 'pointsDeducted', width: 95,
      render: (v: number) => v > 0 ? <Tag color="purple">{v}积分</Tag> : '-',
    },
    { title: '创建时间', dataIndex: 'createTime', width: 165 },
    { title: '预计送达时间', dataIndex: 'estimatedDeliveryTime', width: 130 },
    { title: '实际送达时间', dataIndex: 'actualDeliveryTime', width: 130, render: (v: string) => v || '-' },
    {
      title: '是否备餐超时', dataIndex: 'isPrepOvertime', width: 120,
      render: (v: boolean) => <Tag color={v ? 'red' : 'green'}>{v ? '是' : '否'}</Tag>,
    },
    {
      title: '操作', width: 160, fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Space size={4}>
          <Button type="link" size="small" onClick={() => handleProductDetail(record)}>商品详情</Button>
          <Button type="link" size="small" onClick={() => message.info('任务详情功能开发中')}>任务详情</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      {/* 筛选条件区 */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 12]}>
          <Col span={6}>
            <Input
              placeholder="航旅订单号"
              value={filters.orderNo}
              onChange={e => setFilters({ ...filters, orderNo: e.target.value })}
              allowClear
            />
          </Col>
          <Col span={8}>
            <RangePicker
              style={{ width: '100%' }}
              placeholder={['开始日期', '结束日期']}
              onChange={(_, ds) => setFilters({ ...filters, dateRange: ds as string[] })}
            />
          </Col>
          <Col span={5}>
            <Input
              placeholder="用户UID"
              value={filters.userId}
              onChange={e => setFilters({ ...filters, userId: e.target.value })}
              allowClear
            />
          </Col>
          <Col span={5}>
            <Input
              placeholder="商铺名称"
              value={filters.shopName}
              onChange={e => setFilters({ ...filters, shopName: e.target.value })}
              allowClear
            />
          </Col>
          <Col span={8}>
            <Select
              mode="multiple"
              placeholder="订单状态"
              value={filters.status}
              onChange={v => setFilters({ ...filters, status: v })}
              style={{ width: '100%' }}
              allowClear
              options={['待处理', '备餐中', '配送中', '已到达', '已完成', '已取消', '已退款'].map(s => ({ label: s, value: s }))}
            />
          </Col>
          <Col span={16} style={{ textAlign: 'right' }}>
            <Space>
              <Button icon={<UndoOutlined />} onClick={handleReset}>重置</Button>
              <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>查询</Button>
              <Dropdown menu={{
                items: [
                  { key: 'all', label: '导出全部', onClick: () => handleExport('all') },
                  { key: 'selected', label: '导出选中', onClick: () => handleExport('selected') },
                ],
              }}>
                <Button icon={<ExportOutlined />}>导出</Button>
              </Dropdown>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 订单列表 */}
      <ProTable
        headerTitle="订单管理"
        rowKey="orderNo"
        dataSource={data}
        columns={columns}
        loading={loading}
        search={false}
        scroll={{ x: 2000 }}
        pagination={{ pageSize: 10 }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys: any) => setSelectedRowKeys(keys),
        }}
      />

      {/* 商品详情弹窗 */}
      <Modal
        title={`商品详情 - ${productModalData?.orderNo || ''}`}
        open={productModalVisible}
        onCancel={() => setProductModalVisible(false)}
        footer={null}
        width={800}
      >
        <Table
          dataSource={productModalData?.items || []}
          pagination={false}
          size="middle"
          rowKey={(_, idx) => String(idx)}
          columns={[
            { title: '商品名称', dataIndex: 'productName', width: 140 },
            { title: '规格', dataIndex: 'spec', width: 150 },
            {
              title: '原价', dataIndex: 'unitPrice', width: 90,
              render: (v: number) => {
                if (productModalData?.shopType === '积分商铺') {
                  return <Tag color="purple">{v}积分</Tag>;
                }
                return `¥${v.toFixed(2)}`;
              },
            },
            { title: '数量', dataIndex: 'quantity', width: 60 },
            {
              title: '实际支付金额', dataIndex: 'totalPrice', width: 110,
              render: (v: number) => {
                if (productModalData?.shopType === '积分商铺') return '-';
                return `¥${v.toFixed(2)}`;
              },
            },
            {
              title: '抵扣积分', dataIndex: 'pointsDeducted', width: 90,
              render: (v: number) => v > 0 ? <Tag color="purple">{v}积分</Tag> : '-',
            },
            {
              title: '图片', dataIndex: 'productImage', width: 70,
              render: (v: string) => <Image src={v} width={50} height={50} style={{ borderRadius: 4 }} fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhAPk2iMa1AAAAABJRU5ErkJggg==" />,
            },
          ]}
        />
      </Modal>
    </>
  );
};

export default OrderList;
