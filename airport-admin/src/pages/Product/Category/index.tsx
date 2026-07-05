import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Button, Modal, Form, Input, InputNumber, Select, message, Tag, Upload, Image } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { fetchProductCategories, addProductCategory, updateProductCategory, deleteProductCategory } from '../../../services/api';
import { shops } from '../../../mock/data';

const ProductCategory: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [selectedShopId, setSelectedShopId] = useState<string>('');
  const [form] = Form.useForm();

  const loadData = async (shopId?: string) => {
    const res = await fetchProductCategories(shopId);
    setData(res.data);
  };

  useEffect(() => { loadData(); }, []);

  const handleShopChange = (shopId: string) => {
    setSelectedShopId(shopId);
    loadData(shopId);
  };

  const handleAdd = () => {
    if (!selectedShopId) {
      message.warning('请先选择商铺');
      return;
    }
    setEditingRecord(null);
    form.resetFields();
    form.setFieldsValue({ weight: 0 });
    setModalVisible(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除前需确认该类目下无商品关联，否则无法删除。',
      onOk: async () => {
        await deleteProductCategory(id);
        message.success('删除成功');
        loadData(selectedShopId);
      },
    });
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const submitData = { ...values, shopId: selectedShopId, shopName: shops.find(s => s.id === selectedShopId)?.name || '' };
    if (editingRecord) {
      await updateProductCategory(editingRecord.id, submitData);
      message.success('编辑成功');
    } else {
      await addProductCategory(submitData);
      message.success('添加成功');
    }
    setModalVisible(false);
    loadData(selectedShopId);
  };

  const columns = [
    { title: '类目ID', dataIndex: 'id', width: 100 },
    { title: '所属商铺', dataIndex: 'shopName', width: 180 },
    { title: '类目名称', dataIndex: 'name', width: 150 },
    {
      title: '类目图标', dataIndex: 'icon', width: 80, search: false,
      render: (v: string) => v ? <Image src={v} width={40} height={40} style={{ borderRadius: 4 }} fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88P/BfwAJhAPk2iMa1AAAAABJRU5ErkJggg==" /> : <span style={{ color: '#ccc' }}>未上传</span>,
    },
    { title: '权重', dataIndex: 'weight', width: 80, sorter: (a: any, b: any) => a.weight - b.weight },
    {
      title: '操作', width: 150,
      render: (_: any, record: any) => (
        <>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
        </>
      ),
    },
  ];

  return (
    <>
      <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
        <span>选择商铺：</span>
        <Select
          placeholder="请选择商铺"
          style={{ width: 250 }}
          value={selectedShopId || undefined}
          onChange={handleShopChange}
          options={shops.map(s => ({ label: s.name, value: s.id }))}
          allowClear
          onClear={() => { setSelectedShopId(''); loadData(); }}
        />
      </div>

      <ProTable
        headerTitle="商品类目管理"
        rowKey="id"
        dataSource={data}
        columns={columns}
        search={false}
        toolBarRender={() => [
          <Button key="add" type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加类目</Button>,
        ]}
        pagination={false}
      />

      <Modal
        title={editingRecord ? '编辑类目' : '添加类目'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="类目名称" rules={[{ required: true, message: '请输入类目名称' }]}>
            <Input placeholder="如：店内爆品、饮品、简餐" />
          </Form.Item>
          <Form.Item name="icon" label="类目图标">
            <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传图标</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>建议尺寸 40x40px 或 64x64px，透明背景</div>
          </Form.Item>
          <Form.Item name="weight" label="权重">
            <InputNumber min={0} style={{ width: '100%' }} placeholder="数值越大排序越靠前" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ProductCategory;
