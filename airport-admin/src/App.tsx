import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import BasicLayout from './layouts/BasicLayout';
import ShopCategory from './pages/Shop/Category';
import ShopCreate from './pages/Shop/Create';
import ShopBindAccount from './pages/Shop/BindAccount';
import ShopList from './pages/Shop/List';
import ShopTags from './pages/Shop/Tags';
import CouponList from './pages/Coupon/List';
import ProductCategory from './pages/Product/Category';
import ProductCreate from './pages/Product/Create';
import ProductSKUList from './pages/Product/SKUList';
import OrderList from './pages/Order/List';
import VerificationRecords from './pages/Verification/Records';
import VerificationPermission from './pages/Verification/Permission';
import PointsActivityConfig from './pages/PointsActivity';

const App: React.FC = () => (
  <ConfigProvider locale={zhCN}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BasicLayout />}>
          <Route index element={<Navigate to="/shop/category" replace />} />
          <Route path="shop/category" element={<ShopCategory />} />
          <Route path="shop/create" element={<ShopCreate />} />
          <Route path="shop/create/:id" element={<ShopCreate />} />
          <Route path="shop/bind-account" element={<ShopBindAccount />} />
          <Route path="shop/list" element={<ShopList />} />
          <Route path="shop/tags" element={<ShopTags />} />
          <Route path="coupon/list" element={<CouponList />} />
          <Route path="product/category" element={<ProductCategory />} />
          <Route path="product/create" element={<ProductCreate />} />
          <Route path="product/create/:id" element={<ProductCreate />} />
          <Route path="product/sku" element={<ProductSKUList />} />
          <Route path="order/list" element={<OrderList />} />
          <Route path="verification/records" element={<VerificationRecords />} />
          <Route path="verification/permission" element={<VerificationPermission />} />
          <Route path="points-activity/config" element={<PointsActivityConfig />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </ConfigProvider>
);

export default App;
