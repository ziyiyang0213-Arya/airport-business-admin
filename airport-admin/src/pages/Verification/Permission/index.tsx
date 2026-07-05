import React, { useState, useEffect } from 'react';
import { ProTable } from '@ant-design/pro-components';
import { Button, Modal, Form, Input, Select, Tag, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchVerificationPermissions, addVerificationPermission, deleteVerificationPermission } from '../../../services/api';
import { shops } from '../../../mock/data';

const VerificationPermission: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const loadData = async () => {
    const res = await fetchVerificationPermissions();
    setData(res.data);
  };

  useEffect(() => { loadData(); }, []);

  const handleAdd = async () => {
    const values = await form.validateFields();
    await addVerificationPermission({
      ...values,
      couponTypes: values.couponTypes || [],
      couponTemplates: values.couponTemplates || [],
    });
    message.success('授权成功');
    setModalVisible(false);
    form.resetFields();
    loadData();
  };

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后该人员将无法核销对应券，确认删除？',
      onOk: async () => {
        await deleteVerificationPermission(id);
        message.success('删除成功');
        loadData();
      },
    });
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '核销人员', dataIndex: 'verifierName', width: 100 },
    { title: '核销人员UID', dataIndex: 'verifierUid', width: 120 },
    { title: '商铺名称', dataIndex: 'shopName', width: 160 },
    {
      title: '可核销券类型', dataIndex: 'couponTypes', width: 180,
      render: (types: string[]) => types?.map(t => <Tag key={t} color="blue">{t}</Tag>),
    },
    {
      title: '可核销券模板', dataIndex: 'couponTemplates', width: 200,
      render: (templates: string[]) => templates?.map(t => <Tag key={t}>{t}</Tag>),
    },
    { title: '授权时间', dataIndex: 'authorizedTime', width: 170 },
    {
      title: '操作', width: 80,
      render: (_: any, record: any) => (
        <Button type="link" danger size="small" icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)}>删除</Button>
      ),
    },
  ];

  return (
    <>
      <ProTable
        headerTitle="核销权限管理"
        rowKey="id"
        dataSource={data}
        columns={columns}
        search={false}
        toolBarRender={() => [
          <Button key="add" type="primary" icon={<PlusOutlined />} onClick={() => setModalVisible(true)}>新增授权</Button>,
        ]}
        pagination={false}
      />

      <Modal
        title="新增核销授权"
        open={modalVisible}
        onOk={handleAdd}
        onCancel={() => { setModalVisible(false); form.resetFields(); }}
        destroyOnClose
        width={520}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="verifierName" label="核销人员姓名" rules={[{ required: true, message: '请输入' }]}>
            <Input placeholder="机场工作人员姓名" />
          </Form.Item>
          <Form.Item name="verifierUid" label="核销人员UID" rules={[{ required: true, message: '请输入' }]}>
            <Input placeholder="航旅纵横用户UID" />
          </Form.Item>
          <Form.Item name="shopName" label="关联商铺" rules={[{ required: true, message: '请选择' }]}>
            <Select placeholder="选择商铺">
              {shops.map(s => <Select.Option key={s.id} value={s.name}>{s.name}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="couponTypes" label="可核销券类型" rules={[{ required: true, message: '请选择' }]}>
            <Select mode="multiple" placeholder="选择券类型">
              <Select.Option value="商业券">商业券</Select.Option>
              <Select.Option value="会员权益券">会员权益券</Select.Option>
              <Select.Option value="积分券">积分券</Select.Option>
              <Select.Option value="贵宾厅券">贵宾厅券</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="couponTemplates" label="可核销券模板（批次ID）">
            <Select mode="multiple" placeholder="选择券模板批次ID">
              <Select.Option value="BATCH001">BATCH001 - 烟台机场嘉宾卡年卡</Select.Option>
              <Select.Option value="BATCH002">BATCH002 - 满100减20优惠券</Select.Option>
              <Select.Option value="BATCH003">BATCH003 - 新店开业8折券</Select.Option>
              <Select.Option value="BATCH004">BATCH004 - VIP专属9折券</Select.Option>
              <Select.Option value="BATCH005">BATCH005 - 积分兑换5元券</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default VerificationPermission;
