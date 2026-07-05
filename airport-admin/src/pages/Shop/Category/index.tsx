import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Button, Modal, Form, Input, InputNumber, Switch, Upload, message, Tag } from 'antd';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import { fetchShopCategories, addShopCategory, updateShopCategory, deleteShopCategory } from '../../../services/api';

const ShopCategory: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [form] = Form.useForm();

  const loadData = async () => {
    const res = await fetchShopCategories();
    setData(res.data);
  };

  useEffect(() => { loadData(); }, []);

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    form.setFieldsValue({ weight: 0, status: true });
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
      content: '删除后不可恢复，请确认该类目下无商铺使用。',
      onOk: async () => {
        await deleteShopCategory(id);
        message.success('删除成功');
        loadData();
      },
    });
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editingRecord) {
      await updateShopCategory(editingRecord.id, values);
      message.success('编辑成功');
    } else {
      await addShopCategory(values);
      message.success('添加成功');
    }
    setModalVisible(false);
    loadData();
  };

  const columns = [
    { title: '类目ID', dataIndex: 'id', width: 100 },
    { title: '类目名称', dataIndex: 'name', width: 120 },
    {
      title: '类目图标', dataIndex: 'icon', width: 80,
      render: (v: string) => <span style={{ fontSize: 24 }}>{v}</span>,
    },
    { title: '权重', dataIndex: 'weight', width: 80, sorter: (a: any, b: any) => a.weight - b.weight },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: boolean) => v ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag>,
    },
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
      <ProTable
        headerTitle="商铺类目管理"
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
            <Input placeholder="如：美食、饮料、休闲" />
          </Form.Item>
          <Form.Item name="icon" label="类目图标" rules={[{ required: true, message: '请输入或上传图标' }]}>
            <Input placeholder="输入emoji或图标标识" />
          </Form.Item>
          <Form.Item name="weight" label="权重">
            <InputNumber min={0} style={{ width: '100%' }} placeholder="数值越大排序越靠前" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ShopCategory;
