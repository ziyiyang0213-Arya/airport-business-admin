import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProTable } from '@ant-design/pro-components';
import { Select, Tag, Button, Modal, Input, Table, message, Image, Switch, InputNumber, Space, Popconfirm, Form } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { fetchProducts, deleteProduct, updateProduct } from '../../../services/api';
import { shops } from '../../../mock/data';

interface SpecGroup {
  key: string;
  specName: string;
  specValues: { key: string; value: string }[];
}

const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedShopId, setSelectedShopId] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [nameFilter, setNameFilter] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [payTypeFilter, setPayTypeFilter] = useState<string>('');

  // 规格编辑弹窗
  const [specModalOpen, setSpecModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<any>(null);
  const [specGroups, setSpecGroups] = useState<SpecGroup[]>([]);

  // SKU管理弹窗
  const [skuModalOpen, setSkuModalOpen] = useState(false);
  const [skuProduct, setSkuProduct] = useState<any>(null);
  const [skus, setSkus] = useState<any[]>([]);

  // SKU编辑弹窗
  const [skuEditModalOpen, setSkuEditModalOpen] = useState(false);
  const [editingSku, setEditingSku] = useState<any>(null);
  const [skuEditIndex, setSkuEditIndex] = useState<number>(-1);
  const [skuEditForm] = Form.useForm();

  const loadData = async () => {
    setLoading(true);
    const res = await fetchProducts();
    let filtered = res.data;
    if (selectedShopId) filtered = filtered.filter((p: any) => p.shopId === selectedShopId);
    if (statusFilter) filtered = filtered.filter((p: any) => statusFilter === '已上架' ? p.isOnSale : !p.isOnSale);
    if (nameFilter) filtered = filtered.filter((p: any) => p.name?.includes(nameFilter));
    if (typeFilter) filtered = filtered.filter((p: any) => typeFilter === '普通商品' ? p.productType === 'normal' : p.productType === 'points');
    if (payTypeFilter) {
      const modeMap: Record<string, string> = { '纯现金': 'cash', '纯积分': 'points', '积分+现金': 'cash_points' };
      filtered = filtered.filter((p: any) => p.purchaseMode === modeMap[payTypeFilter]);
    }
    setData(filtered);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleToggleSale = async (record: any) => {
    await updateProduct(record.id, { ...record, isOnSale: !record.isOnSale });
    message.success(record.isOnSale ? '已下架' : '已上架');
    loadData();
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
    message.success('删除成功');
    loadData();
  };

  // ========== 规格编辑弹窗 ==========
  const openSpecModal = (record: any) => {
    setCurrentProduct(record);
    if (record.specs?.length) {
      const groups: SpecGroup[] = record.specs.map((spec: any) => ({
        key: String(Date.now()) + Math.random(),
        specName: spec.specName,
        specValues: spec.specValues.map((val: string) => ({
          key: String(Date.now()) + Math.random(),
          value: val,
        })),
      }));
      setSpecGroups(groups.length ? groups : [{ key: '1', specName: '', specValues: [{ key: '1-1', value: '' }] }]);
    } else {
      setSpecGroups([{ key: '1', specName: '', specValues: [{ key: '1-1', value: '' }] }]);
    }
    setSpecModalOpen(true);
  };

  // 新增规格（新增一组规格名+一个空规格值）
  const addNewSpec = () => {
    setSpecGroups([...specGroups, { key: String(Date.now()), specName: '', specValues: [{ key: String(Date.now()) + '-v', value: '' }] }]);
  };

  // 删除整组规格
  const deleteSpecGroup = (groupIndex: number) => {
    const filtered = specGroups.filter((_, i) => i !== groupIndex);
    setSpecGroups(filtered.length ? filtered : [{ key: String(Date.now()), specName: '', specValues: [{ key: String(Date.now()) + '-v', value: '' }] }]);
  };

  // 更新规格名
  const updateSpecName = (groupIndex: number, name: string) => {
    const newGroups = [...specGroups];
    newGroups[groupIndex] = { ...newGroups[groupIndex], specName: name };
    setSpecGroups(newGroups);
  };

  // 新增规格值（在当前组内新增一个规格值输入框）
  const addSpecValue = (groupIndex: number) => {
    const newGroups = [...specGroups];
    newGroups[groupIndex] = {
      ...newGroups[groupIndex],
      specValues: [...newGroups[groupIndex].specValues, { key: String(Date.now()) + '-v', value: '' }],
    };
    setSpecGroups(newGroups);
  };

  // 删除某个规格值
  const deleteSpecValue = (groupIndex: number, valueIndex: number) => {
    const newGroups = [...specGroups];
    const newValues = newGroups[groupIndex].specValues.filter((_, i) => i !== valueIndex);
    if (newValues.length === 0) {
      // 至少保留一个规格值输入框
      newGroups[groupIndex] = { ...newGroups[groupIndex], specValues: [{ key: String(Date.now()) + '-v', value: '' }] };
    } else {
      newGroups[groupIndex] = { ...newGroups[groupIndex], specValues: newValues };
    }
    setSpecGroups(newGroups);
  };

  // 更新规格值
  const updateSpecValue = (groupIndex: number, valueIndex: number, val: string) => {
    const newGroups = [...specGroups];
    const newValues = [...newGroups[groupIndex].specValues];
    newValues[valueIndex] = { ...newValues[valueIndex], value: val };
    newGroups[groupIndex] = { ...newGroups[groupIndex], specValues: newValues };
    setSpecGroups(newGroups);
  };

  const handleSaveSpecs = async () => {
    const specsData = specGroups
      .filter(g => g.specName && g.specValues.some(v => v.value))
      .map(g => ({
        specName: g.specName,
        specValues: g.specValues.filter(v => v.value).map(v => v.value),
      }));

    if (specsData.length === 0) {
      message.warning('请至少填写一组规格');
      return;
    }

    Modal.confirm({
      title: '确认保存规格',
      content: '修改规格将重置已有SKU数据，需要重新填写每个SKU的价格和库存。确认继续？',
      onOk: async () => {
        await updateProduct(currentProduct.id, { ...currentProduct, specs: specsData, skus: [] });
        message.success('规格已保存，请点击SKU按钮填写价格和库存');
        setSpecModalOpen(false);
        loadData();
      },
    });
  };

  // ========== SKU管理弹窗 ==========
  const openSkuModal = (record: any) => {
    setSkuProduct(record);
    if (record.skus?.length) {
      setSkus(record.skus.map((s: any) => ({ ...s })));
    } else if (record.specs?.length) {
      const specGroupsMap: Record<string, string[]> = {};
      record.specs.forEach((spec: any) => { specGroupsMap[spec.specName] = spec.specValues; });
      const groupEntries = Object.entries(specGroupsMap);
      const cartesian = (arr: string[][]): string[][] => arr.reduce((a, b) => a.flatMap(x => b.map(y => [...x, y])), [[]] as string[][]);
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
    setSkuModalOpen(true);
  };

  const toggleSkuStatus = (index: number) => {
    const newSkus = [...skus];
    newSkus[index] = { ...newSkus[index], isOnSale: !newSkus[index].isOnSale };
    setSkus(newSkus);
  };

  const deleteSku = (index: number) => {
    setSkus(skus.filter((_, i) => i !== index));
  };

  const openSkuEditModal = (index: number) => {
    setSkuEditIndex(index);
    setEditingSku({ ...skus[index] });
    skuEditForm.setFieldsValue({
      price: skus[index].price,
      discountPrice: skus[index].discountPrice,
      maxPoints: skus[index].maxPoints,
      cashNeeded: skus[index].cashNeeded,
      stock: skus[index].stock,
      prepTime: skus[index].prepTime,
      isOnSale: skus[index].isOnSale,
    });
    setSkuEditModalOpen(true);
  };

  const handleSaveSkuEdit = async () => {
    const values = await skuEditForm.validateFields();
    const newSkus = [...skus];
    newSkus[skuEditIndex] = { ...newSkus[skuEditIndex], ...values };
    setSkus(newSkus);
    setSkuEditModalOpen(false);
    message.success('SKU已更新');
  };

  const handleSaveAllSkus = async () => {
    if (!skuProduct) return;
    await updateProduct(skuProduct.id, { ...skuProduct, skus });
    message.success('SKU数据已保存');
    setSkuModalOpen(false);
    loadData();
  };

  const typeMap: Record<string, { label: string; color: string }> = {
    normal: { label: '普通商品', color: 'blue' },
    points: { label: '积分商品', color: 'purple' },
  };
  const natureMap: Record<string, { label: string; color: string }> = {
    virtual: { label: '虚拟商品', color: 'cyan' },
    physical: { label: '实体商品', color: 'geekblue' },
  };

  const columns = [
    { title: 'SPU编码', dataIndex: 'id', width: 120 },
    {
      title: '商品主图', dataIndex: 'mainImage', width: 80, search: false,
      render: (v: string) => v ? <Image src={v} width={48} height={48} style={{ borderRadius: 4 }} fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhAPk2iMa1AAAAABJRU5ErkJggg==" /> : '-',
    },
    { title: '商品名称', dataIndex: 'name', width: 160 },
    {
      title: '商品类型', dataIndex: 'productType', width: 100,
      render: (v: string) => { const t = typeMap[v]; return t ? <Tag color={t.color}>{t.label}</Tag> : v || '-'; },
    },
    {
      title: '商品性质', dataIndex: 'productNature', width: 100,
      render: (v: string) => { const n = natureMap[v]; return n ? <Tag color={n.color}>{n.label}</Tag> : v || '-'; },
    },
    { title: '商品分类', dataIndex: 'category', width: 100 },
    {
      title: '规格类型', dataIndex: 'specMode', width: 100,
      render: (v: string) => v === 'multi' ? <Tag color="orange">多规格</Tag> : <Tag>单规格</Tag>,
    },
    {
      title: '状态', dataIndex: 'isOnSale', width: 80,
      render: (v: boolean) => v ? <Tag color="green">上架</Tag> : <Tag color="red">下架</Tag>,
    },
    {
      title: '操作', width: 280, fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => navigate(`/product/create/${record.id}`)}>编辑</Button>
          <Popconfirm title="确认删除该商品？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger size="small">删除</Button>
          </Popconfirm>
          <Button type="link" size="small" onClick={() => handleToggleSale(record)}>
            {record.isOnSale ? '下架' : '上架'}
          </Button>
          <Button type="link" size="small" onClick={() => openSpecModal(record)}>规格</Button>
          <Button type="link" size="small" onClick={() => openSkuModal(record)}>SKU金额</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <span>所属店铺：</span>
        <Select placeholder="全部" style={{ width: 180 }} value={selectedShopId || undefined} onChange={v => { setSelectedShopId(v || ''); }} options={shops.map(s => ({ label: s.name, value: s.id }))} allowClear onClear={() => setSelectedShopId('')} />
        <span>商品状态：</span>
        <Select placeholder="全部" style={{ width: 120 }} value={statusFilter || undefined} onChange={v => setStatusFilter(v || '')} allowClear>
          <Select.Option value="已上架">已上架</Select.Option>
          <Select.Option value="已下架">已下架</Select.Option>
        </Select>
        <span>商品名称：</span>
        <Input placeholder="模糊搜索" style={{ width: 160 }} value={nameFilter} onChange={e => setNameFilter(e.target.value)} allowClear />
        <span>商品类型：</span>
        <Select placeholder="全部" style={{ width: 130 }} value={typeFilter || undefined} onChange={v => setTypeFilter(v || '')} allowClear>
          <Select.Option value="普通商品">普通商品</Select.Option>
          <Select.Option value="积分商品">积分商品</Select.Option>
        </Select>
        <span>支付类型：</span>
        <Select placeholder="全部" style={{ width: 130 }} value={payTypeFilter || undefined} onChange={v => setPayTypeFilter(v || '')} allowClear>
          <Select.Option value="纯现金">纯现金</Select.Option>
          <Select.Option value="纯积分">纯积分</Select.Option>
          <Select.Option value="积分+现金">积分+现金</Select.Option>
        </Select>
        <Button type="primary" onClick={loadData}>查询</Button>
        <Button onClick={() => { setSelectedShopId(''); setStatusFilter(''); setNameFilter(''); setTypeFilter(''); setPayTypeFilter(''); loadData(); }}>重置</Button>
        <Button type="primary" onClick={() => navigate('/product/create')}>新增商品</Button>
      </div>

      <ProTable
        headerTitle="商品列表"
        rowKey="id"
        dataSource={data}
        columns={columns}
        loading={loading}
        search={false}
        scroll={{ x: 1300 }}
        pagination={{ pageSize: 10 }}
      />

      {/* ========== 商品规格编辑弹窗 ========== */}
      <Modal
        title="商品规格编辑"
        open={specModalOpen}
        onCancel={() => setSpecModalOpen(false)}
        onOk={handleSaveSpecs}
        width={750}
        okText="保存规格"
      >
        <Button type="primary" icon={<PlusOutlined />} onClick={addNewSpec} style={{ marginBottom: 12 }}>新增规格</Button>
        <Table
          dataSource={specGroups}
          pagination={false}
          size="small"
          rowKey="key"
          columns={[
            {
              title: '操作', width: 80,
              render: (_: any, __: any, gi: number) => (
                <Button type="link" danger size="small" icon={<MinusCircleOutlined />} onClick={() => deleteSpecGroup(gi)}>
                  删除规格
                </Button>
              ),
            },
            {
              title: '规格名', width: 160,
              render: (_: any, __: any, gi: number) => (
                <Input size="small" value={specGroups[gi].specName} onChange={e => updateSpecName(gi, e.target.value)} placeholder="请输入规格名" />
              ),
            },
            {
              title: '规格值', width: 380,
              render: (_: any, __: any, gi: number) => (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
                  {specGroups[gi].specValues.map((sv, vi) => (
                    <Space key={sv.key} size={2} style={{ marginBottom: 4 }}>
                      <Input
                        size="small"
                        value={sv.value}
                        onChange={e => updateSpecValue(gi, vi, e.target.value)}
                        placeholder="请输入规格值"
                        style={{ width: 100 }}
                      />
                      <Button type="link" danger size="small" icon={<MinusCircleOutlined />} onClick={() => deleteSpecValue(gi, vi)} />
                    </Space>
                  ))}
                  <Button type="link" size="small" icon={<PlusOutlined />} onClick={() => addSpecValue(gi)}>新增规格值</Button>
                </div>
              ),
            },
          ]}
        />
      </Modal>

      {/* ========== SKU管理弹窗 ========== */}
      <Modal
        title={`SKU管理 - ${skuProduct?.name || ''}`}
        open={skuModalOpen}
        onCancel={() => setSkuModalOpen(false)}
        width={1200}
        footer={[
          <Button key="cancel" onClick={() => setSkuModalOpen(false)}>取消</Button>,
          <Button key="save" type="primary" onClick={handleSaveAllSkus}>保存</Button>,
        ]}
      >
        <Table
          dataSource={skus}
          pagination={{ pageSize: 20 }}
          size="small"
          rowKey="id"
          scroll={{ x: 1200 }}
          columns={[
            {
              title: 'SKU编码', dataIndex: 'id', width: 120,
              render: (v: string) => <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{v}</span>,
            },
            {
              title: '商品名称', width: 120,
              render: () => <span>{skuProduct?.name || '-'}</span>,
            },
            {
              title: '商品规格', dataIndex: 'spec', width: 160,
            },
            {
              title: '销售价格(元)', dataIndex: 'price', width: 110,
              render: (v: number) => v > 0 ? `¥${v.toFixed(2)}` : '-',
            },
            {
              title: '划线价(元)', dataIndex: 'discountPrice', width: 100,
              render: (v: number) => v > 0 ? `¥${v.toFixed(2)}` : '-',
            },
            {
              title: '所需积分', dataIndex: 'maxPoints', width: 100,
              render: (v: number) => v > 0 ? `${v}积分` : '-',
            },
            {
              title: '还需金额(元)', dataIndex: 'cashNeeded', width: 110,
              render: (v: number) => v > 0 ? `¥${v}` : '-',
            },
            {
              title: '库存', dataIndex: 'stock', width: 70,
            },
            {
              title: '备货时间', dataIndex: 'prepTime', width: 90,
              render: (v: number) => v > 0 ? `${v}分钟` : '-',
            },
            {
              title: '状态', dataIndex: 'isOnSale', width: 70,
              render: (v: boolean) => v ? <Tag color="green">上架</Tag> : <Tag color="red">下架</Tag>,
            },
            {
              title: '操作', width: 160, fixed: 'right' as const,
              render: (_: any, __: any, i: number) => (
                <Space size="small">
                  <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openSkuEditModal(i)}>编辑</Button>
                  <Button type="link" size="small" onClick={() => toggleSkuStatus(i)}>
                    {skus[i].isOnSale ? '下架' : '上架'}
                  </Button>
                  <Popconfirm title="确认删除该SKU？删除后可能导致规格不完整。" onConfirm={() => deleteSku(i)}>
                    <Button type="link" danger size="small">删除</Button>
                  </Popconfirm>
                </Space>
              ),
            },
          ]}
        />
      </Modal>

      {/* ========== SKU编辑弹窗 ========== */}
      <Modal
        title="SKU编辑"
        open={skuEditModalOpen}
        onCancel={() => setSkuEditModalOpen(false)}
        onOk={handleSaveSkuEdit}
        width={500}
        okText="保存"
      >
        <Form form={skuEditForm} layout="vertical">
          <Form.Item label="SKU编码">
            <Input value={editingSku?.id} disabled />
          </Form.Item>
          <Form.Item name="price" label="销售价格(元)" rules={[{ required: true, message: '请输入销售价格' }]}>
            <InputNumber min={0} precision={2} style={{ width: '100%' }} placeholder="0.00" />
          </Form.Item>
          <Form.Item name="discountPrice" label="划线价(元)">
            <InputNumber min={0} precision={2} style={{ width: '100%' }} placeholder="选填" />
          </Form.Item>
          <Form.Item name="maxPoints" label="所需积分">
            <InputNumber min={0} style={{ width: '100%' }} placeholder="积分商品必填" />
          </Form.Item>
          <Form.Item name="cashNeeded" label="还需金额(元)">
            <InputNumber min={0} precision={2} style={{ width: '100%' }} placeholder="积分+现金模式必填" />
          </Form.Item>
          <Form.Item name="stock" label="库存" rules={[{ required: true, message: '请输入库存' }]}>
            <InputNumber min={0} style={{ width: '100%' }} placeholder="整数" />
          </Form.Item>
          <Form.Item name="prepTime" label="备货时间(分钟)">
            <InputNumber min={0} style={{ width: '100%' }} placeholder="选填" />
          </Form.Item>
          <Form.Item name="isOnSale" label="状态" valuePropName="checked">
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ProductList;
