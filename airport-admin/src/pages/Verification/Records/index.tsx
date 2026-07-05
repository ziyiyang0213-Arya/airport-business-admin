import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Input, Select, Button, Space, Tag } from 'antd';
import { SearchOutlined, ExportOutlined } from '@ant-design/icons';
import { fetchVerificationRecords } from '../../../services/api';

const couponTypeColorMap: Record<string, string> = {
  '商业券': 'blue',
  '会员权益券': 'purple',
  '积分券': 'orange',
  '贵宾厅券': 'cyan',
};

const VerificationRecords: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<any>({});

  const loadData = async (params?: any) => {
    setLoading(true);
    const res = await fetchVerificationRecords({ ...filters, ...params });
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '优惠券名称', dataIndex: 'couponName', width: 180 },
    { title: '优惠券批次ID', dataIndex: 'couponBatchId', width: 130 },
    { title: '核销人员', dataIndex: 'verifierName', width: 100 },
    { title: '核销人员UID', dataIndex: 'verifierUid', width: 120 },
    { title: '商铺名称', dataIndex: 'shopName', width: 160 },
    { title: '核销时间', dataIndex: 'verifyTime', width: 170 },
    {
      title: '券类型', dataIndex: 'couponType', width: 100,
      render: (v: string) => <Tag color={couponTypeColorMap[v] || 'default'}>{v}</Tag>,
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Input
          placeholder="核销人员"
          value={filters.verifierName}
          onChange={e => setFilters({ ...filters, verifierName: e.target.value })}
          style={{ width: 140 }}
        />
        <Input
          placeholder="商铺名称"
          value={filters.shopName}
          onChange={e => setFilters({ ...filters, shopName: e.target.value })}
          style={{ width: 160 }}
        />
        <Select
          placeholder="券类型"
          allowClear
          style={{ width: 140 }}
          value={filters.couponType || undefined}
          onChange={v => setFilters({ ...filters, couponType: v })}
        >
          <Select.Option value="商业券">商业券</Select.Option>
          <Select.Option value="会员权益券">会员权益券</Select.Option>
          <Select.Option value="积分券">积分券</Select.Option>
          <Select.Option value="贵宾厅券">贵宾厅券</Select.Option>
        </Select>
        <Button type="primary" icon={<SearchOutlined />} onClick={() => loadData()}>查询</Button>
        <Button onClick={() => { setFilters({}); loadData({}); }}>重置</Button>
        <Button icon={<ExportOutlined />}>导出</Button>
      </div>

      <ProTable
        headerTitle="核销记录"
        rowKey="id"
        dataSource={data}
        columns={columns}
        loading={loading}
        search={false}
        pagination={{ pageSize: 10 }}
      />
    </>
  );
};

export default VerificationRecords;
