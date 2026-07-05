import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Table, Button, InputNumber, Switch, Upload, message, Space, Popconfirm, Tag, Input } from 'antd';
import { ArrowLeftOutlined, PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { fetchProducts, updateProduct } from '../../../services/api';

const SKUManage: React.FC = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [skus, setSkus] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const loadData = async () => {
    if (!productId) return;
    setLoading(true);
    const res = await fetchProducts();
    const p = res.data.find((item: any) => item.id === productId);
    if (p) {
      setProduct(p);
      // 如果没有SKU数据，根据规格自动生成
      if (p.skus?.length) {
        setSkus(p.skus);
      } else if (p.specs?.length) {
        const specGroups: Record<string, string[]> = {};
        p.specs.forEach((spec: any) => {
          specGroups[spec.specName] = spec.specValues;
        });
        const groupEntries = Object.entries(specGroups);
        const cartesian = (arr: string[][]): string[][] => {
          return arr.reduce((a, b) => a.flatMap(x => b.map(y => [...x, y])), [[]] as string[][]);
        };
        const names = groupEntries.map(e => e[0]);
        const values = groupEntries.map(e => e[1]);
        const combinations = cartesian(values);
        const newSKUs = combinations.map((combo, i) => ({
          id: `SKU${Date.now()}_${i}`,
          spec: names.map((name, idx) => `${name}:${combo[idx]}`).join(' / '),
          image: '',
          price: 0,
          discountPrice: 0,
          maxPoints: 0,
          cashNeeded: 0,
          stock: 0,
          prepTime: 0,
          isOnSale: true,
        }));
        setSkus(newSKUs);
      } else {
        // 单规格，生成一个默认SKU
        setSkus([{
          id: `SKU${Date.now()}`,
          spec: '默认规格',
          image: '',
          price: 0,
          discountPrice: 0,
          maxPoints: 0,
          cashNeeded: 0,
          stock: 0,
          prepTime: 0,
          isOnSale: true,
        }]);
      }
    }
    setLoading(false);
  };

  useEffect(() => { loadData(); }, [productId]);

  const isPointsProduct = product?.productType === 'points';
  const isCashPoints = product?.purchaseMode === 'cash_points';

  const updateSKU = (index: number, field: string, value: any) => {
    const newSKUs = [...skus];
    newSKUs[index] = { ...newSKUs[index], [field]: value };
    setSkus(newSKUs);
  };

  const removeSKU = (index: number) => {
    setSkus(skus.filter((_, i) => i !== index));
  };

  const addSKU = () => {
    setSkus([...skus, {
      id: `SKU${Date.now()}`,
      spec: '',
      image: '',
      price: 0,
      discountPrice: 0,
      maxPoints: 0,
      cashNeeded: 0,
      stock: 0,
      prepTime: 0,
      isOnSale: true,
    }]);
  };

  const handleSave = async () => {
    if (!product) return;
    await updateProduct(product.id, { ...product, skus });
    message.success('SKU数据已保存');
    loadData();
  };

  const columns: any[] = [
    {
      title: 'SKU编码', dataIndex: 'id', width: 130,
      render: (v: string) => <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{v}</span>,
    },
    {
      title: '商品名称', width: 130,
      render: () => <span>{product?.name || '-'}</span>,
    },
    {
      title: '商品规格', dataIndex: 'spec', width: 160,
      render: (v: string, _: any, i: number) => editingIndex === i ? (
        <Input size="small" value={v} onChange={e => updateSKU(i, 'spec', e.target.value)} />
      ) : <span>{v || '-'}</span>,
    },
    {
      title: '图片', dataIndex: 'image', width: 80,
      render: (v: string, _: any, i: number) => (
        <Upload listType="picture-card" maxCount={1} beforeUpload={() => false} showUploadList={false}>
          {v ? <img src={v} alt="" style={{ width: 40, height: 40 }} /> : <div style={{ fontSize: 12, color: '#999' }}>上传</div>}
        </Upload>
      ),
    },
    {
      title: '销售价格(元)', dataIndex: 'price', width: 120,
      render: (v: number, _: any, i: number) => <InputNumber min={0} precision={2} size="small" value={v} onChange={val => updateSKU(i, 'price', val)} style={{ width: '100%' }} />,
    },
    {
      title: '划线价(元)', dataIndex: 'discountPrice', width: 110,
      render: (v: number, _: any, i: number) => <InputNumber min={0} precision={2} size="small" value={v} onChange={val => updateSKU(i, 'discountPrice', val)} style={{ width: '100%' }} />,
    },
    ...(isPointsProduct ? [{
      title: '所需积分', dataIndex: 'maxPoints', width: 110,
      render: (v: number, _: any, i: number) => <InputNumber min={0} size="small" value={v} onChange={val => updateSKU(i, 'maxPoints', val)} style={{ width: '100%' }} />,
    }] : []),
    ...(isCashPoints ? [{
      title: '还需金额(元)', dataIndex: 'cashNeeded', width: 120,
      render: (v: number, _: any, i: number) => <InputNumber min={0} precision={2} size="small" value={v} onChange={val => updateSKU(i, 'cashNeeded', val)} style={{ width: '100%' }} />,
    }] : []),
    {
      title: '库存', dataIndex: 'stock', width: 90,
      render: (v: number, _: any, i: number) => <InputNumber min={0} size="small" value={v} onChange={val => updateSKU(i, 'stock', val)} style={{ width: '100%' }} />,
    },
    {
      title: '备货时间(分钟)', dataIndex: 'prepTime', width: 120,
      render: (v: number, _: any, i: number) => <InputNumber min={0} size="small" value={v} onChange={val => updateSKU(i, 'prepTime', val)} style={{ width: '100%' }} />,
    },
    {
      title: '状态', dataIndex: 'isOnSale', width: 80,
      render: (v: boolean, _: any, i: number) => <Switch size="small" checked={v} onChange={val => updateSKU(i, 'isOnSale', val)} />,
    },
    {
      title: '操作', width: 120, fixed: 'right' as const,
      render: (_: any, __: any, i: number) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => setEditingIndex(editingIndex === i ? null : i)} />
          <Popconfirm title="确认删除该SKU？" onConfirm={() => removeSKU(i)}>
            <Button type="link" danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/product/sku')}>返回商品列表</Button>
          <span style={{ fontSize: 16, fontWeight: 500 }}>SKU管理 - {product?.name || ''}</span>
          {isPointsProduct && <Tag color="purple">积分商品</Tag>}
          {isCashPoints && <Tag color="orange">积分+现金</Tag>}
        </Space>
        <Space>
          <Button icon={<PlusOutlined />} onClick={addSKU}>新增SKU</Button>
          <Button type="primary" onClick={handleSave}>保存全部</Button>
        </Space>
      </div>

      <Card>
        <Table
          dataSource={skus}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={false}
          scroll={{ x: 1400 }}
          size="small"
        />
      </Card>
    </div>
  );
};

export default SKUManage;
