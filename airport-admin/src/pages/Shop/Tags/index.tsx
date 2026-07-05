import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Input, Select, Space, message, Popconfirm, Tag, InputNumber } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchShopTags, addShopTag, updateShopTag, deleteShopTag } from '../../../services/api';

interface TagNode {
  id: string;
  name: string;
  parentId: string | null;
  level: number;
  weight: number;
  children?: TagNode[];
}

const ShopTags: React.FC = () => {
  const [tags, setTags] = useState<TagNode[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTag, setEditingTag] = useState<TagNode | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    const res = await fetchShopTags();
    setTags(res.data);
  };

  // 构建树形数据
  const buildTree = (flatTags: TagNode[]): TagNode[] => {
    const map: Record<string, TagNode> = {};
    const roots: TagNode[] = [];

    flatTags.forEach(tag => {
      map[tag.id] = { ...tag, children: [] };
    });

    flatTags.forEach(tag => {
      if (tag.parentId && map[tag.parentId]) {
        map[tag.parentId].children!.push(map[tag.id]);
      } else {
        roots.push(map[tag.id]);
      }
    });

    return roots;
  };

  const treeData = buildTree(tags);

  // 获取某级别的所有标签
  const getTagsByLevel = (level: number) => tags.filter(t => t.level === level);

  // 删除警告信息
  const getDeleteWarning = (tag: TagNode) => {
    const children = tags.filter(t => t.parentId === tag.id);
    if (children.length > 0) {
      return `该标签下有 ${children.length} 个子标签，需先删除所有子标签才能删除。`;
    }
    return '删除后不可恢复，请确认该标签未被店铺使用。';
  };

  // 新增标签
  const handleAdd = () => {
    setEditingTag(null);
    form.resetFields();
    form.setFieldsValue({ level: 1, weight: 0 });
    setModalVisible(true);
  };

  // 编辑标签
  const handleEdit = (tag: TagNode) => {
    setEditingTag(tag);
    form.resetFields();
    form.setFieldsValue({
      name: tag.name,
      level: tag.level,
      parentId: tag.parentId || undefined,
      weight: tag.weight || 0,
    });
    setModalVisible(true);
  };

  // 删除标签
  const handleDelete = async (tag: TagNode) => {
    const children = tags.filter(t => t.parentId === tag.id);
    if (children.length > 0) {
      message.error('该标签下存在子标签，请先删除所有子标签');
      return;
    }
    await deleteShopTag(tag.id);
    message.success('删除成功');
    loadTags();
  };

  // 提交表单
  const handleSubmit = async () => {
    const values = await form.validateFields();
    const levelNum = values.level;
    const parentId = levelNum > 1 ? values.parentId : null;

    if (editingTag) {
      await updateShopTag(editingTag.id, {
        name: values.name,
        level: levelNum,
        parentId,
        weight: values.weight || 0,
      });
      message.success('编辑成功');
    } else {
      await addShopTag({
        name: values.name,
        level: levelNum,
        parentId,
        weight: values.weight || 0,
      });
      message.success('添加成功');
    }
    setModalVisible(false);
    loadTags();
  };

  // 监听级别变化
  const handleLevelChange = () => {
    form.setFieldValue('parentId', undefined);
  };

  // 展开行key
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  const levelMap: Record<number, { label: string; color: string }> = {
    1: { label: '一级标签', color: 'blue' },
    2: { label: '二级标签', color: 'green' },
    3: { label: '三级标签', color: 'orange' },
  };

  const columns = [
    {
      title: '类目名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '级别',
      dataIndex: 'level',
      key: 'level',
      width: 120,
      render: (v: number) => {
        const l = levelMap[v];
        return l ? <Tag color={l.color}>{l.label}</Tag> : '-';
      },
    },
    {
      title: '权重',
      dataIndex: 'weight',
      key: 'weight',
      width: 100,
      render: (v: number) => v ?? 0,
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: TagNode) => (
        <Space size={4}>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除该标签吗？"
            description={getDeleteWarning(record)}
            onConfirm={() => handleDelete(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Card
        title="店铺标签管理"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            新增标签
          </Button>
        }
      >
        <Table
          dataSource={treeData}
          columns={columns}
          rowKey="id"
          pagination={false}
          size="middle"
          expandable={{
            expandedRowKeys: expandedKeys,
            onExpandedRowsChange: (keys) => setExpandedKeys(keys as string[]),
            childrenColumnName: 'children',
            defaultExpandAllRows: false,
          }}
          indentSize={24}
        />
      </Card>

      <Modal
        title={editingTag ? '编辑标签' : '新增标签'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="类目名称" rules={[{ required: true, message: '请输入类目名称' }]}>
            <Input maxLength={20} placeholder="最多20个字符" />
          </Form.Item>
          <Form.Item name="level" label="级别" rules={[{ required: true, message: '请选择级别' }]}>
            <Select placeholder="请选择级别" onChange={handleLevelChange} disabled={!!editingTag}>
              <Select.Option value={1}>一级标签</Select.Option>
              <Select.Option value={2}>二级标签</Select.Option>
              <Select.Option value={3}>三级标签</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            noStyle
            shouldUpdate={(prev, cur) => prev.level !== cur.level}
          >
            {({ getFieldValue }) => {
              const level = getFieldValue('level');
              if (level && level > 1) {
                const parentLevel = level - 1;
                const parentOptions = getTagsByLevel(parentLevel).filter(t => t.id !== editingTag?.id);
                return (
                  <Form.Item name="parentId" label="父节点" rules={[{ required: true, message: '请选择父节点' }]}>
                    <Select placeholder={`请选择${levelMap[parentLevel]?.label || '父标签'}`} showSearch optionFilterProp="children">
                      {parentOptions.map(t => (
                        <Select.Option key={t.id} value={t.id}>{t.name}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                );
              }
              return null;
            }}
          </Form.Item>
          <Form.Item name="weight" label="权重" tooltip="同一商场下权重越大排序越靠前">
            <InputNumber min={0} style={{ width: '100%' }} placeholder="默认0" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ShopTags;
