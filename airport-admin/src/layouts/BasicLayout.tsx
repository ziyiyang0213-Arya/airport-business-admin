import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ProLayout } from '@ant-design/pro-components';
import {
  ShopOutlined,
  TagOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

const menuRoutes = {
  routes: [
    {
      path: '/shop',
      name: '商铺中心',
      icon: <ShopOutlined />,
      routes: [
        { path: '/shop/category', name: '商铺类目' },
        { path: '/shop/tags', name: '店铺标签' },
        { path: '/shop/create', name: '商铺上架' },
        { path: '/shop/bind-account', name: '商铺账号绑定管理' },
        { path: '/shop/list', name: '商铺列表' },
      ],
    },
    {
      path: '/product',
      name: '商品中心',
      icon: <AppstoreOutlined />,
      routes: [
        { path: '/product/category', name: '商品类目' },
        { path: '/product/create', name: '商品上架' },
        { path: '/product/sku', name: '商品列表' },
      ],
    },
    {
      path: '/coupon',
      name: '优惠券中心',
      icon: <TagOutlined />,
      routes: [
        { path: '/coupon/list', name: '优惠券列表' },
      ],
    },
    {
      path: '/order',
      name: '订单中心',
      icon: <FileTextOutlined />,
      routes: [
        { path: '/order/list', name: '订单管理' },
      ],
    },
    {
      path: '/points-activity',
      name: '会员积分活动',
      icon: <TrophyOutlined />,
      routes: [
        { path: '/points-activity/config', name: '活动配置' },
      ],
    },
    {
      path: '/verification',
      name: '核销管理',
      icon: <SafetyCertificateOutlined />,
      routes: [
        { path: '/verification/records', name: '核销记录' },
        { path: '/verification/permission', name: '核销权限' },
      ],
    },
  ],
};

const BasicLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <ProLayout
      title="机场商业管理端"
      logo={null}
      layout="mix"
      fixSiderbar
      route={menuRoutes}
      location={{ pathname: location.pathname }}
      menuItemRender={(item, dom) => (
        <div onClick={() => item.path && navigate(item.path)}>{dom}</div>
      )}
      token={{
        header: { colorBgHeader: '#001529', colorHeaderTitle: '#fff', colorTextMenu: '#dfdfdf', colorTextMenuSecondary: '#dfdfdf', colorTextMenuSelected: '#fff', colorBgMenuItemSelected: '#22272b', colorTextMenuActive: 'rgba(255,255,255,0.85)' },
        sider: { colorMenuBackground: '#fff', colorMenuItemDivider: '#dfdfdf', colorTextMenu: '#595959', colorTextMenuSelected: '#1890ff', colorBgMenuItemSelected: '#e6f7ff' },
      }}
    >
      <Outlet />
    </ProLayout>
  );
};

export default BasicLayout;
