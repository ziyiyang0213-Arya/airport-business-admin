import { shops, shopCategories, shopBindings, coupons, productCategories, products, orders, verificationRecords, verificationPermissions, shopTags } from '../mock/data';

// 模拟延迟
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// ============ 商铺中心 ============
export async function fetchShopCategories() {
  await delay();
  return { data: shopCategories, success: true };
}

export async function addShopCategory(category: any) {
  await delay();
  const newCat = { ...category, id: `CAT${String(shopCategories.length + 1).padStart(3, '0')}` };
  shopCategories.push(newCat);
  return { data: newCat, success: true };
}

export async function updateShopCategory(id: string, values: any) {
  await delay();
  const idx = shopCategories.findIndex(c => c.id === id);
  if (idx >= 0) Object.assign(shopCategories[idx], values);
  return { success: true };
}

export async function deleteShopCategory(id: string) {
  await delay();
  const idx = shopCategories.findIndex(c => c.id === id);
  if (idx >= 0) shopCategories.splice(idx, 1);
  return { success: true };
}

export async function fetchShops(params?: any) {
  await delay();
  let filtered = [...shops];
  if (params?.name) filtered = filtered.filter(s => s.name.includes(params.name));
  if (params?.type) filtered = filtered.filter(s => s.types.includes(params.type));
  if (params?.isOnSale !== undefined && params?.isOnSale !== 'all') filtered = filtered.filter(s => s.isOnSale === (params.isOnSale === 'true'));
  if (params?.supportDelivery !== undefined && params?.supportDelivery !== 'all') filtered = filtered.filter(s => s.supportDelivery === (params.supportDelivery === 'true'));
  return { data: filtered, success: true, total: filtered.length };
}

export async function addShop(shop: any) {
  await delay();
  const newShop = { ...shop, id: `SHOP${String(shops.length + 1).padStart(3, '0')}` };
  shops.push(newShop);
  return { data: newShop, success: true };
}

export async function updateShop(id: string, values: any) {
  await delay();
  const idx = shops.findIndex(s => s.id === id);
  if (idx >= 0) Object.assign(shops[idx], values);
  return { success: true };
}

export async function toggleShopStatus(id: string) {
  await delay();
  const shop = shops.find(s => s.id === id);
  if (shop) shop.isOnSale = !shop.isOnSale;
  return { success: true };
}

export async function deleteShop(id: string) {
  await delay();
  const idx = shops.findIndex(s => s.id === id);
  if (idx >= 0) shops.splice(idx, 1);
  return { success: true };
}

export async function fetchShopBindings() {
  await delay();
  return { data: shopBindings, success: true };
}

export async function addShopBinding(binding: any) {
  await delay();
  const newBinding = { ...binding, id: `BIND${String(shopBindings.length + 1).padStart(3, '0')}`, bindTime: new Date().toLocaleString() };
  shopBindings.push(newBinding);
  return { data: newBinding, success: true };
}

export async function deleteShopBinding(id: string) {
  await delay();
  const idx = shopBindings.findIndex(b => b.id === id);
  if (idx >= 0) shopBindings.splice(idx, 1);
  return { success: true };
}

// ============ 店铺标签 ============
export async function fetchShopTags() {
  await delay();
  return { data: shopTags, success: true };
}

export async function addShopTag(tag: any) {
  await delay();
  const newTag = { ...tag, id: `TAG${String(shopTags.length + 1).padStart(3, '0')}` };
  shopTags.push(newTag);
  return { data: newTag, success: true };
}

export async function updateShopTag(id: string, values: any) {
  await delay();
  const idx = shopTags.findIndex(t => t.id === id);
  if (idx >= 0) Object.assign(shopTags[idx], values);
  return { success: true };
}

export async function deleteShopTag(id: string) {
  await delay();
  const idx = shopTags.findIndex(t => t.id === id);
  if (idx >= 0) shopTags.splice(idx, 1);
  return { success: true };
}

// ============ 优惠券中心 ============
export async function fetchCoupons(params?: any) {
  await delay();
  let filtered = [...coupons];
  if (params?.batchId) filtered = filtered.filter(c => c.batchId.includes(params.batchId));
  if (params?.name) filtered = filtered.filter(c => c.name.includes(params.name));
  return { data: filtered, success: true, total: filtered.length };
}

// ============ 商品中心 ============
export async function fetchProductCategories(shopId?: string) {
  await delay();
  let filtered = [...productCategories];
  if (shopId) filtered = filtered.filter(c => c.shopId === shopId);
  return { data: filtered, success: true };
}

export async function addProductCategory(category: any) {
  await delay();
  const newCat = { ...category, id: `PCAT${String(productCategories.length + 1).padStart(3, '0')}` };
  productCategories.push(newCat);
  return { data: newCat, success: true };
}

export async function updateProductCategory(id: string, values: any) {
  await delay();
  const idx = productCategories.findIndex(c => c.id === id);
  if (idx >= 0) Object.assign(productCategories[idx], values);
  return { success: true };
}

export async function deleteProductCategory(id: string) {
  await delay();
  const idx = productCategories.findIndex(c => c.id === id);
  if (idx >= 0) productCategories.splice(idx, 1);
  return { success: true };
}

export async function fetchProducts(params?: any) {
  await delay();
  let filtered = [...products];
  if (params?.shopId) filtered = filtered.filter(p => p.shopId === params.shopId);
  if (params?.name) filtered = filtered.filter(p => p.name.includes(params.name));
  return { data: filtered, success: true, total: filtered.length };
}

export async function addProduct(product: any) {
  await delay();
  const newProduct = { ...product, id: `PROD${String(products.length + 1).padStart(3, '0')}`, spuCode: `SPU${String(products.length + 1).padStart(3, '0')}` };
  products.push(newProduct);
  return { data: newProduct, success: true };
}

export async function updateProduct(id: string, values: any) {
  await delay();
  const idx = products.findIndex(p => p.id === id);
  if (idx >= 0) Object.assign(products[idx], values);
  return { success: true };
}

export async function deleteProduct(id: string) {
  await delay();
  const idx = products.findIndex(p => p.id === id);
  if (idx >= 0) products.splice(idx, 1);
  return { success: true };
}

export async function fetchSKUs(shopId?: string) {
  await delay();
  let allSKUs: any[] = [];
  let filtered = [...products];
  if (shopId) filtered = filtered.filter(p => p.shopId === shopId);
  filtered.forEach(p => {
    p.skus.forEach((sku: any) => {
      allSKUs.push({ ...sku, productName: p.name, productId: p.id, shopName: p.shopName, purchaseMode: p.purchaseMode });
    });
  });
  return { data: allSKUs, success: true, total: allSKUs.length };
}

// ============ 订单中心 ============
export async function fetchOrders(params?: any) {
  await delay();
  let filtered = [...orders];
  if (params?.orderNo) filtered = filtered.filter(o => o.orderNo.includes(params.orderNo));
  if (params?.userId) filtered = filtered.filter(o => o.userId === params.userId);
  if (params?.status) {
    if (Array.isArray(params.status) && params.status.length > 0) {
      filtered = filtered.filter(o => params.status.includes(o.status));
    } else if (typeof params.status === 'string') {
      filtered = filtered.filter(o => o.status === params.status);
    }
  }
  if (params?.shopType) filtered = filtered.filter(o => o.shopType === params.shopType);
  if (params?.shopName) filtered = filtered.filter(o => o.shopName.includes(params.shopName));
  return { data: filtered, success: true, total: filtered.length };
}

export async function refundOrder(orderNo: string) {
  await delay();
  const order = orders.find(o => o.orderNo === orderNo);
  if (order) order.status = '已退款';
  return { success: true };
}

// ============ 核销管理 ============
export async function fetchVerificationRecords(params?: any) {
  await delay();
  let filtered = [...verificationRecords];
  if (params?.verifierName) filtered = filtered.filter(r => r.verifierName.includes(params.verifierName));
  if (params?.shopName) filtered = filtered.filter(r => r.shopName.includes(params.shopName));
  if (params?.couponType) filtered = filtered.filter(r => r.couponType === params.couponType);
  return { data: filtered, success: true, total: filtered.length };
}

export async function fetchVerificationPermissions() {
  await delay();
  return { data: verificationPermissions, success: true };
}

export async function addVerificationPermission(perm: any) {
  await delay();
  const newPerm = { ...perm, id: `VPERM${String(verificationPermissions.length + 1).padStart(3, '0')}`, authorizedTime: new Date().toLocaleString() };
  verificationPermissions.push(newPerm);
  return { data: newPerm, success: true };
}

export async function deleteVerificationPermission(id: string) {
  await delay();
  const idx = verificationPermissions.findIndex(p => p.id === id);
  if (idx >= 0) verificationPermissions.splice(idx, 1);
  return { success: true };
}
