import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Button, Modal, Form, Select, Input, message, Tag, Card, Descriptions } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchShopBindings, addShopBinding, deleteShopBinding } from '../../../services/api';
import { shops } from '../../../mock/data';

const ShopBindAccount: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const loadData = async () => {
    const res = await fetchShopBindings();
    setData(res.data);
  };

  useEffect(() => { loadData(); }, []);

  const handleAdd = async () => {
    const values = await form.validateFields();
    await addShopBinding(values);
    message.success('绑定成功');
    setModalVisible(false);
    form.resetFields();
    loadData();
  };

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认解绑',
      content: '解绑后该账号将无法操作该商铺的商品和查看数据，确认解绑？',
      onOk: async () => {
        await deleteShopBinding(id);
        message.success('解绑成功');
        loadData();
      },
    });
  };

  const columns = [
    { title: '绑定ID', dataIndex: 'id', width: 100 },
    { title: '账号名称', dataIndex: 'accountName', width: 120 },
    { title: '账号ID', dataIndex: 'accountId', width: 100 },
    { title: '商铺名称', dataIndex: 'shopName', width: 180 },
    { title: '商铺ID', dataIndex: 'shopId', width: 100 },
    { title: '绑定时间', dataIndex: 'bindTime', width: 180 },
    {
      title: '操作', width: 100,
      render: (_: any, record: any) => (
        <Button type="link" danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>解绑</Button>
      ),
    },
  ];

  return (
    <>
      <Card style={{ marginBottom: 16 }}>
        <Descriptions title="功能说明" column={1}>
          <Descriptions.Item label="商品管理权限">管理端账号必须与商铺绑定后，才能登录并访问该商铺的商品中心功能</Descriptions.Item>
          <Descriptions.Item label="数据查看隔离">绑定后，账号仅能查看自己商铺的核销记录和订单记录，无法跨商铺查看</Descriptions.Item>
          <Descriptions.Item label="无绑定限制">若管理端账号未绑定任何商铺，则无法进行商品上架操作，也无法查看任何商铺的核销及订单数据</Descriptions.Item>
        </Descriptions>
      </Card>

      <ProTable
        headerTitle="商铺账号绑定管理"
        rowKey="id"
        dataSource={data}
        columns={columns}
        search={false}
        toolBarRender={() => [
          <Button key="add" type="primary" icon={<PlusOutlined />} onClick={() => setModalVisible(true)}>新增绑定</Button>,
        ]}
        pagination={false}
      />

      <Modal
        title="新增绑定"
        open={modalVisible}
        onOk={handleAdd}
        onCancel={() => { setModalVisible(false); form.resetFields(); }}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="accountName" label="账号名称" rules={[{ required: true, message: '请输入账号名称' }]}>
            <Input placeholder="输入管理端账号名称" />
          </Form.Item>
          <Form.Item name="accountId" label="账号ID" rules={[{ required: true, message: '请输入账号ID' }]}>
            <Input placeholder="输入账号唯一标识" />
          </Form.Item>
          <Form.Item name="shopId" label="选择商铺" rules={[{ required: true, message: '请选择商铺' }]}>
            <Select placeholder="请选择要绑定的商铺">
              {shops.map(s => (
                <Select.Option key={s.id} value={s.id}>{s.name}（{s.id}）</Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ShopBindAccount;
