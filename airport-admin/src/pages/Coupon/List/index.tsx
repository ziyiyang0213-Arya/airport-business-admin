import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Input, Button, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { fetchCoupons } from '../../../services/api';

const CouponList: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState<any>({});

  const loadData = async (params?: any) => {
    setLoading(true);
    const res = await fetchCoupons({ ...searchParams, ...params });
    setData(res.data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { title: '商户号', dataIndex: 'merchantNo', width: 120 },
    { title: '优惠券批次ID', dataIndex: 'batchId', width: 140 },
    { title: '优惠券ID', dataIndex: 'couponId', width: 120 },
    { title: '优惠券名称', dataIndex: 'name', width: 200 },
    { title: '优惠券库存', dataIndex: 'stock', width: 120 },
    { title: '优惠券有效期', dataIndex: 'validPeriod', width: 240 },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
        <Input
          placeholder="优惠券批次ID"
          value={searchParams.batchId}
          onChange={e => setSearchParams({ ...searchParams, batchId: e.target.value })}
          style={{ width: 200 }}
        />
        <Input
          placeholder="优惠券名称"
          value={searchParams.name}
          onChange={e => setSearchParams({ ...searchParams, name: e.target.value })}
          style={{ width: 200 }}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={() => loadData()}>查询</Button>
        <Button onClick={() => { setSearchParams({}); loadData({}); }}>重置</Button>
      </div>

      <ProTable
        headerTitle="优惠券列表（只读）"
        rowKey="id"
        dataSource={data}
        columns={columns}
        loading={loading}
        search={false}
        toolBarRender={false}
        pagination={{ pageSize: 10 }}
        options={{ density: false, fullScreen: false, reload: () => loadData() }}
      />
    </>
  );
};

export default CouponList;
