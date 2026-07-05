import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Form, Input, Select, Switch, InputNumber, Button, Radio, Space, Upload, message, Tag, Cascader } from 'antd';
import { PlusOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { fetchShops, addShop, updateShop, fetchShopTags } from '../../../services/api';
import { shopTypes, shopCategories } from '../../../mock/data';

const { TextArea } = Input;

const ShopCreate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [isEdit] = useState(!!id);
  const [cascaderOptions, setCascaderOptions] = useState<any[]>([]);
  const [pointModeValue, setPointModeValue] = useState<string>('');

  useEffect(() => {
    // 加载标签树 - 用于级联选择器
    fetchShopTags().then(res => {
      const tags = res.data;
      const map: Record<string, any> = {};
      const roots: any[] = [];

      tags.forEach((t: any) => {
        map[t.id] = {
          value: t.id,
          label: t.name,
          children: [],
        };
      });

      tags.forEach((t: any) => {
        if (t.parentId && map[t.parentId]) {
          map[t.parentId].children.push(map[t.id]);
        } else {
          roots.push(map[t.id]);
        }
      });

      // 清理空的children
      const cleanEmpty = (nodes: any[]) => {
        nodes.forEach(n => {
          if (n.children && n.children.length === 0) delete n.children;
          else if (n.children) cleanEmpty(n.children);
        });
      };
      cleanEmpty(roots);

      setCascaderOptions(roots);
    });

    if (id) {
      fetchShops().then(res => {
        const shop = res.data.find((s: any) => s.id === id);
        if (shop) {
          form.setFieldsValue({
            ...shop,
            types: shop.types,
            supportDelivery: shop.supportDelivery ? 'yes' : 'no',
            isOnSale: shop.isOnSale,
          });
        }
      });
    }
  }, [id]);

  const handleTypesChange = (_vals: string[]) => {};

  const handlePointModeChange = (e: any) => {
    setPointModeValue(e.target.value);
    if (e.target.value !== 'global') {
      form.setFieldsValue({ pointRate: undefined });
    }
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const shopData = {
      ...values,
      types: values.types || [],
      supportDelivery: values.supportDelivery === 'yes',
      address: values.detailAddress || '',
    };
    if (isEdit && id) {
      await updateShop(id, shopData);
      message.success('更新成功');
    } else {
      await addShop(shopData);
      message.success('创建成功');
    }
    navigate('/shop/list');
  };

  return (
    <div style={{ padding: 24 }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/shop/list')} style={{ marginBottom: 16 }}>
        返回列表
      </Button>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        {/* 基础信息 */}
        <Card title="基础信息" style={{ marginBottom: 16 }}>
          <Form.Item name="name" label="商铺名称" rules={[{ required: true, message: '请输入商铺名称' }]}>
            <Input maxLength={50} placeholder="最多50个字符" />
          </Form.Item>
          <Form.Item name="isOnSale" label="商铺是否上架" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
          <Form.Item name="types" label="商铺类型" rules={[{ required: true, message: '请选择商铺类型' }]}>
            <CheckboxGroup options={shopTypes.map(t => ({ label: t.label, value: t.value }))} onChange={handleTypesChange} />
          </Form.Item>
          <Form.Item name="pointMode" label="积分模式">
            <Radio.Group onChange={handlePointModeChange}>
              <Radio value="global">全局汇率模式</Radio>
              <Radio value="independent">商品独立模式</Radio>
            </Radio.Group>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
              全局汇率模式：统一按兑换规则计算积分与现金关系，商品上架时只需设置现金价格，系统自动根据汇率计算所需积分<br/>
              商品独立模式：不使用店铺级汇率，每个商品独立配置所需积分或"积分+现金"价格
            </div>
          </Form.Item>
          <Form.Item name="pointRate" label="积分价值规则" rules={[{ required: pointModeValue === 'global', message: '请输入积分价值规则' }]}>
            <Space>
              <span>1积分=</span>
              <InputNumber min={0} precision={2} style={{ width: 120 }} placeholder="0.00" />
              <span>元</span>
            </Space>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>此规则用于店铺级全局换算，选择"全局汇率模式"时必填</div>
          </Form.Item>
        </Card>

        {/* 商铺分类与信息（合并原位置与联系+营业与分类） */}
        <Card title="商铺分类与信息" style={{ marginBottom: 16 }}>
          <Form.Item name="category" label="商铺所属类目" rules={[{ required: true, message: '请选择商铺所属类目' }]}>
            <Select placeholder="请选择一级分类">
              {shopCategories.map(c => (
                <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="shopTags" label="商铺所属筛选标签">
            <Cascader
              options={cascaderOptions}
              multiple
              maxTagCount={5}
              placeholder="选择标签（一级→二级→三级）"
              changeOnSelect
              style={{ width: '100%' }}
            />
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>从店铺标签页维护的标签树中选择，支持多选</div>
          </Form.Item>
          <Form.Item name="detailAddress" label="商铺地址" rules={[{ required: true, message: '请输入商铺地址' }]}>
            <Input placeholder="商铺的具体物理地址" />
          </Form.Item>
          <Form.Item name="phone" label="联系方式" rules={[{ required: true, message: '请输入联系方式' }]}>
            <Input placeholder="手机或座机号码" />
          </Form.Item>
          <Form.Item name="mainBusiness" label="主营业务" rules={[{ required: true, message: '请输入主营业务' }]}>
            <Input placeholder="如：咖啡、简餐" />
          </Form.Item>
          <Form.Item name="description" label="商户介绍">
            <TextArea rows={3} placeholder='未填写则前端展示"暂无"' maxLength={500} />
          </Form.Item>
          <Form.Item name="paymentMethods" label="支付方式">
            <Input placeholder="如：微信、支付宝、现金" />
          </Form.Item>
          <Form.Item name="mapUrl" label="地图跳转链接">
            <Input placeholder='用于前端"导航"按钮的链接地址' />
          </Form.Item>
          <Form.Item name="tags" label="商铺文本标签">
            <Select mode="tags" placeholder="输入后回车添加标签，如：新店、网红" maxCount={5} tagRender={({ label, closable, onClose }) => (
              <Tag closable={closable} onClose={onClose} style={{ marginRight: 3 }}>{label}</Tag>
            )} />
          </Form.Item>
          <Form.Item name="headerImg" label="商铺头图" rules={[{ required: true, message: '请上传头图' }]}>
            <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>1张，用于列表页正方形展示</div>
          </Form.Item>
          <Form.Item name="displayImages" label="商铺展示图" rules={[{ required: true, message: '请上传展示图' }]}>
            <Upload listType="picture-card" multiple beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>多张，用于详情页顶部长方形展示，取第一张作为机器人送餐商铺点单页顶部图</div>
          </Form.Item>
          <Form.Item name="businessHours" label="营业时间" rules={[{ required: true, message: '请输入营业时间' }]}>
            <Input placeholder="如：09:00-21:00" />
          </Form.Item>
        </Card>

        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <Space>
            <Button onClick={() => navigate('/shop/list')}>取消</Button>
            <Button type="primary" htmlType="submit">{isEdit ? '更新商铺' : '创建商铺'}</Button>
          </Space>
        </div>
      </Form>
    </div>
  );
};

// Checkbox Group 组件
const CheckboxGroup: React.FC<{ options: { label: string; value: string }[]; value?: string[]; onChange?: (v: string[]) => void }> = ({ options, value = [], onChange }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
    {options.map(opt => (
      <Tag.CheckableTag
        key={opt.value}
        checked={value.includes(opt.value)}
        onChange={checked => {
          const newVal = checked ? [...value, opt.value] : value.filter(v => v !== opt.value);
          onChange?.(newVal);
        }}
        style={{ padding: '4px 12px', border: '1px solid #d9d9d9', borderRadius: 4 }}
      >
        {opt.label}
      </Tag.CheckableTag>
    ))}
  </div>
);

export default ShopCreate;
