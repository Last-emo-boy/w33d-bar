import api from './axios';

/**
 * 商品相关 API
 */
export const productAPI = {
  // 获取商品列表
  getProducts(params = {}) {
    return api.get('/products', { params });
  },

  // 获取单个商品
  getProduct(id) {
    return api.get(`/products/${id}`);
  },

  // 创建商品
  createProduct(data) {
    return api.post('/products', data);
  },

  // 更新商品
  updateProduct(id, data) {
    return api.put(`/products/${id}`, data);
  },

  // 删除商品
  deleteProduct(id) {
    return api.delete(`/products/${id}`);
  },

  // 获取商品分类
  getCategories() {
    return api.get('/products/categories');
  }
};

/**
 * 订单相关 API
 */
export const orderAPI = {
  // 获取订单列表
  getOrders(params = {}) {
    return api.get('/orders', { params });
  },

  // 获取单个订单
  getOrder(id) {
    return api.get(`/orders/${id}`);
  },

  // 根据订单号获取订单
  getOrderByNumber(orderNumber) {
    return api.get(`/orders/number/${orderNumber}`);
  },

  // 创建订单
  createOrder(data) {
    return api.post('/orders', data);
  },

  // 更新订单状态
  updateOrderStatus(id, status) {
    return api.put(`/orders/${id}/status`, { status });
  },

  // 取消订单
  cancelOrder(id) {
    return api.delete(`/orders/${id}`);
  },

  // 获取订单统计
  getStatistics(params = {}) {
    return api.get('/orders/statistics', { params });
  }
};

export default {
  product: productAPI,
  order: orderAPI
};
