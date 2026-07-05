import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Form, Input, Select, Switch, Button, Space, Upload, message, Table } from 'antd';
import { PlusOutlined, ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchProducts, addProduct, updateProduct, fetchProductCategories } from '../../../services/api';
import { shops } from '../../../mock/data';

const { TextArea } = Input;

const ProductCreate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form] = Form.useForm();
  const [isEdit] = useState(!!id);
  const [selectedShopId, setSelectedShopId] = useState<string>('');
  const [categories, setCategories] = useState<any[]>([]);
  const [params, setParams] = useState<any[]>([{ key: '1', paramName: '', paramValue: '' }]);
  const [detailImages, setDetailImages] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      fetchProducts().then(res => {
        const product = res.data.find((p: any) => p.id === id);
        if (product) {
          form.setFieldsValue({
            ...product,
            specs: undefined,
            skus: undefined,
          });
          setSelectedShopId(product.shopId);
          loadCategories(product.shopId);
        }
      });
    }
  }, [id]);

  const loadCategories = async (shopId: string) => {
    const res = await fetchProductCategories(shopId);
    setCategories(res.data);
  };

  const handleShopChange = (shopId: string) => {
    setSelectedShopId(shopId);
    loadCategories(shopId);
    form.setFieldValue('category', undefined);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();

    const productData = {
      ...values,
      shopId: selectedShopId,
      shopName: shops.find(s => s.id === selectedShopId)?.name || '',
    };

    if (isEdit && id) {
      await updateProduct(id, productData);
      message.success('更新成功');
    } else {
      await addProduct(productData);
      message.success('创建成功');
    }
    navigate('/product/sku');
  };

  return (
    <div style={{ padding: 24 }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>返回</Button>

      <Form form={form} layout="vertical" onFinish={handleSubmit} initialValues={{ isOnSale: true }}>
        {/* 基本信息 */}
        <Card title="基本信息" style={{ marginBottom: 16 }}>
          <Form.Item name="name" label="商品名称" rules={[{ required: true, message: '请输入商品名称' }]}>
            <Input maxLength={50} placeholder="最多50个字符" />
          </Form.Item>
          <Form.Item name="description" label="商品描述">
            <TextArea rows={3} maxLength={500} placeholder="最多500字，用于商品详情页的描述" />
          </Form.Item>
          <Form.Item name="address" label="商品地址">
            <Input maxLength={200} placeholder="商品的提货地址或服务地址" />
          </Form.Item>
          <Form.Item name="shopId" label="所属店铺" rules={[{ required: true, message: '请选择所属店铺' }]}>
            <Select placeholder="请选择商铺" onChange={handleShopChange} value={selectedShopId || undefined}>
              {shops.map(s => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="mainImage" label="商品主图" rules={[{ required: true, message: '请上传主图' }]}>
            <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
          </Form.Item>
          <Form.Item name="productType" label="商品类型" rules={[{ required: true, message: '请选择商品类型' }]}>
            <Select placeholder="请选择商品类型">
              <Select.Option value="normal">普通商品</Select.Option>
              <Select.Option value="points">积分商品</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="productNature" label="商品性质" rules={[{ required: true, message: '请选择商品性质' }]}>
            <Select placeholder="请选择商品性质">
              <Select.Option value="virtual">虚拟商品</Select.Option>
              <Select.Option value="physical">实体商品</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="category" label="商品分类" rules={[{ required: true, message: '请选择商品分类' }]}>
            <Select placeholder="请先在商品类目页创建类目">
              {categories.map(c => <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="specMode" label="规格模式" rules={[{ required: true, message: '请选择规格模式' }]}>
            <Select placeholder="请选择规格模式">
              <Select.Option value="single">单规格</Select.Option>
              <Select.Option value="multi">多规格</Select.Option>
            </Select>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>该字段决定商品的定价方式，规格和SKU在商品列表页管理</div>
          </Form.Item>
          <Form.Item name="purchaseMode" label="支付类型">
            <Select placeholder="请选择支付类型">
              <Select.Option value="cash">现金</Select.Option>
              <Select.Option value="points">积分</Select.Option>
              <Select.Option value="cash_points">现金+积分</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="memberLevels" label="会员等级要求">
            <Select mode="multiple" placeholder="选择会员等级（可不选）" allowClear>
              <Select.Option value="银卡">银卡</Select.Option>
              <Select.Option value="金卡">金卡</Select.Option>
              <Select.Option value="白金卡">白金卡</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="isOnSale" label="商品状态" valuePropName="checked">
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>
        </Card>

        {/* 详情页展示配置区 */}
        <Card title="详情页展示配置区" style={{ marginBottom: 16 }}>
          <Form.Item name="priceAreaImage" label="价格区底部图片">
            <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>展示在价格区域下方的装饰图（如品牌角标、活动横幅）</div>
          </Form.Item>
          <Form.Item name="marketingImages" label="中部营销图片">
            <Upload listType="picture-card" multiple beforeUpload={() => false}>
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>对应"助力品质生活·省心又省钱"部分的图片，可配置多张</div>
          </Form.Item>
          <Form.Item label="参数列表">
            <Table
              dataSource={params}
              pagination={false}
              size="small"
              rowKey="key"
              columns={[
                { title: '参数名', dataIndex: 'paramName', width: 200, render: (_: any, __: any, i: number) => <Input size="small" value={params[i].paramName} onChange={e => { const n = [...params]; n[i] = { ...n[i], paramName: e.target.value }; setParams(n); }} placeholder="如：品牌" /> },
                { title: '参数值', dataIndex: 'paramValue', width: 200, render: (_: any, __: any, i: number) => <Input size="small" value={params[i].paramValue} onChange={e => { const n = [...params]; n[i] = { ...n[i], paramValue: e.target.value }; setParams(n); }} placeholder="如：娇韵诗" /> },
                {
                  title: '操作', width: 80,
                  render: (_: any, __: any, i: number) => params.length > 1 ? <Button type="link" danger size="small" icon={<DeleteOutlined />} onClick={() => setParams(params.filter((_, idx) => idx !== i))} /> : null,
                },
              ]}
            />
            <Button type="dashed" icon={<PlusOutlined />} onClick={() => setParams([...params, { key: String(Date.now()), paramName: '', paramValue: '' }])} style={{ marginTop: 8 }}>添加参数</Button>
          </Form.Item>
          <Form.Item name="detailImages" label="商品详情图">
            <Upload
              listType="picture-card"
              multiple
              beforeUpload={() => false}
              fileList={detailImages}
              onChange={({ fileList }) => setDetailImages(fileList)}
            >
              <div><PlusOutlined /><div style={{ marginTop: 8 }}>上传</div></div>
            </Upload>
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>支持多图上传，可拖拽排序，用于详情页商品展示、细节说明、场景图等</div>
          </Form.Item>
          <Form.Item name="purchaseNotice" label="购买须知">
            <TextArea rows={6} placeholder="请输入购买须知内容，支持富文本格式" />
          </Form.Item>
        </Card>

        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <Space>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button type="primary" htmlType="submit">{isEdit ? '更新商品' : '创建商品'}</Button>
          </Space>
        </div>
      </Form>
    </div>
  );
};

export default ProductCreate;
