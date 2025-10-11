<template>
  <div class="admin-page py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold">管理后台</h1>
          <p class="text-sm text-gray-600 mt-1">欢迎回来，{{ adminUsername }}</p>
        </div>
        <div class="flex gap-2">
          <button @click="refreshData" class="btn btn-secondary">
            🔄 刷新数据
          </button>
          <button @click="handleLogout" class="btn bg-red-500 hover:bg-red-600 text-white">
            🚪 退出登录
          </button>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div class="card">
          <div class="text-sm text-gray-600 mb-1">总商品数</div>
          <div class="text-2xl font-bold text-primary-600">{{ statistics.totalProducts }}</div>
        </div>
        <div class="card">
          <div class="text-sm text-gray-600 mb-1">总订单数</div>
          <div class="text-2xl font-bold text-blue-600">{{ statistics.totalOrders }}</div>
        </div>
        <div class="card">
          <div class="text-sm text-gray-600 mb-1">待处理订单</div>
          <div class="text-2xl font-bold text-orange-600">{{ statistics.pendingOrders }}</div>
        </div>
        <div class="card">
          <div class="text-sm text-gray-600 mb-1">总营业额</div>
          <div class="text-2xl font-bold text-green-600">¥{{ statistics.totalRevenue.toFixed(2) }}</div>
        </div>
      </div>

      <!-- Tab 切换 -->
      <div class="card mb-8">
        <div class="flex gap-4 border-b">
          <button
            @click="switchTab('orders')"
            :class="['px-4 py-2 font-medium transition-colors', activeTab === 'orders' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-600 hover:text-primary-600']"
          >
            订单管理
          </button>
          <button
            @click="switchTab('products')"
            :class="['px-4 py-2 font-medium transition-colors', activeTab === 'products' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-600 hover:text-primary-600']"
          >
            商品管理
          </button>
        </div>
      </div>

      <!-- 订单管理 -->
      <div v-if="activeTab === 'orders'">
        <div v-if="loadingOrders" class="card text-center py-12">
          <div class="text-4xl mb-2">⏳</div>
          <p class="text-gray-600">加载订单中...</p>
        </div>
        
        <div v-else-if="ordersError" class="card text-center py-12">
          <div class="text-4xl mb-2">❌</div>
          <p class="text-red-600 mb-4">{{ ordersError }}</p>
          <button @click="fetchOrders" class="btn btn-primary">重试</button>
        </div>

        <div v-else-if="orders.length === 0" class="card text-center py-12">
          <div class="text-4xl mb-2">📋</div>
          <p class="text-gray-600">暂无订单</p>
        </div>

        <div v-else class="space-y-4">
          <div v-for="order in orders" :key="order.id" class="card">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-lg font-bold">{{ order.order_number }}</p>
                <p class="text-sm text-gray-600 mt-1">
                  <span class="font-medium">房间号:</span> {{ order.room_number }}
                  <span v-if="order.customer_name" class="ml-4">
                    <span class="font-medium">姓名:</span> {{ order.customer_name }}
                  </span>
                </p>
                <p class="text-sm text-gray-600">
                  <span class="font-medium">下单时间:</span> {{ formatDate(order.created_at) }}
                </p>
                <p v-if="order.notes" class="text-sm text-gray-600 mt-1">
                  <span class="font-medium">备注:</span> {{ order.notes }}
                </p>
              </div>
              <div class="text-right">
                <select
                  :value="order.status"
                  @change="updateOrderStatus(order.id, $event.target.value)"
                  class="badge cursor-pointer mb-2"
                  :class="getStatusClass(order.status)"
                >
                  <option value="pending">待处理</option>
                  <option value="preparing">制作中</option>
                  <option value="completed">已完成</option>
                  <option value="cancelled">已取消</option>
                </select>
                <p class="text-xl font-bold text-primary-600">
                  ¥{{ order.total_amount.toFixed(2) }}
                </p>
              </div>
            </div>
            
            <!-- 订单详情按钮 -->
            <button
              @click="toggleOrderDetails(order.id)"
              class="text-sm text-primary-600 hover:underline"
            >
              {{ expandedOrders.includes(order.id) ? '收起详情 ▲' : '展开详情 ▼' }}
            </button>

            <!-- 订单商品明细 -->
            <div v-if="expandedOrders.includes(order.id)" class="mt-4 pt-4 border-t">
              <div v-if="loadingOrderDetails[order.id]" class="text-center py-4">
                <span class="text-gray-600">加载中...</span>
              </div>
              <div v-else-if="orderDetails[order.id]">
                <h4 class="font-semibold mb-2">商品明细:</h4>
                <div class="space-y-2">
                  <div
                    v-for="item in orderDetails[order.id].items"
                    :key="item.id"
                    class="flex justify-between items-center py-2 border-b last:border-b-0"
                  >
                    <div>
                      <span class="font-medium">{{ item.product_name }}</span>
                      <span class="text-gray-600 ml-2">x {{ item.quantity }}</span>
                    </div>
                    <div class="text-right">
                      <div class="text-sm text-gray-600">单价: ¥{{ item.price.toFixed(2) }}</div>
                      <div class="font-semibold">小计: ¥{{ item.subtotal.toFixed(2) }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 商品管理 -->
      <div v-if="activeTab === 'products'">
        <div v-if="loadingProducts" class="card text-center py-12">
          <div class="text-4xl mb-2">⏳</div>
          <p class="text-gray-600">加载商品中...</p>
        </div>

        <div v-else-if="productsError" class="card text-center py-12">
          <div class="text-4xl mb-2">❌</div>
          <p class="text-red-600 mb-4">{{ productsError }}</p>
          <button @click="fetchProducts" class="btn btn-primary">重试</button>
        </div>

        <div v-else class="card">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold">商品列表 (共 {{ products.length }} 个)</h2>
            <button @click="openProductModal()" class="btn btn-primary">
              ➕ 新增商品
            </button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-2 text-left">ID</th>
                  <th class="px-4 py-2 text-left">名称</th>
                  <th class="px-4 py-2 text-left">分类</th>
                  <th class="px-4 py-2 text-left">价格</th>
                  <th class="px-4 py-2 text-left">库存</th>
                  <th class="px-4 py-2 text-left">状态</th>
                  <th class="px-4 py-2 text-left">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in products" :key="product.id" class="border-b hover:bg-gray-50">
                  <td class="px-4 py-2">{{ product.id }}</td>
                  <td class="px-4 py-2">
                    <div class="font-medium">{{ product.name }}</div>
                    <div class="text-sm text-gray-600 truncate max-w-xs">{{ product.description }}</div>
                  </td>
                  <td class="px-4 py-2">
                    <span class="badge badge-secondary">{{ getCategoryName(product.category) }}</span>
                  </td>
                  <td class="px-4 py-2 font-semibold">¥{{ product.price.toFixed(2) }}</td>
                  <td class="px-4 py-2">
                    <div class="flex items-center gap-2">
                      <button @click="adjustStock(product, -1)" class="text-gray-600 hover:text-red-600 px-2 py-1 border rounded">-</button>
                      <span :class="product.stock <= 10 ? 'text-red-600 font-bold' : ''">
                        {{ product.stock }}
                      </span>
                      <button @click="adjustStock(product, 1)" class="text-gray-600 hover:text-green-600 px-2 py-1 border rounded">+</button>
                    </div>
                  </td>
                  <td class="px-4 py-2">
                    <span :class="['badge', product.is_available ? 'badge-completed' : 'badge-cancelled']">
                      {{ product.is_available ? '可用' : '下架' }}
                    </span>
                  </td>
                  <td class="px-4 py-2">
                    <div class="flex gap-2">
                      <button @click="openProductModal(product)" class="text-blue-600 hover:text-blue-800 text-sm">
                        编辑
                      </button>
                      <button @click="deleteProduct(product)" class="text-red-600 hover:text-red-800 text-sm">
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 产品编辑/新增模态框 -->
      <div v-if="showProductModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="p-6">
            <h3 class="text-2xl font-bold mb-6">{{ editingProduct?.id ? '编辑商品' : '新增商品' }}</h3>
            
            <form @submit.prevent="saveProduct" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">商品名称 *</label>
                <input v-model="productForm.name" type="text" required class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">分类 *</label>
                <select v-model="productForm.category" required class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="cocktail">🍸 鸡尾酒</option>
                  <option value="beer">🍺 啤酒</option>
                  <option value="wine">🍷 红酒</option>
                  <option value="drink">🥤 饮料</option>
                  <option value="snack">🍟 小食</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">价格 (¥) *</label>
                <input v-model.number="productForm.price" type="number" step="0.01" min="0" required class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">库存数量 *</label>
                <input v-model.number="productForm.stock" type="number" min="0" required class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">商品描述/配方 *</label>
                <textarea v-model="productForm.description" rows="4" required class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"></textarea>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">图片URL</label>
                <input v-model="productForm.image_url" type="url" placeholder="https://..." class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label class="flex items-center gap-2">
                  <input v-model="productForm.is_available" type="checkbox" class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                  <span class="text-sm font-medium text-gray-700">商品可用（上架）</span>
                </label>
              </div>

              <div class="flex gap-4 pt-4">
                <button type="submit" :disabled="savingProduct" class="flex-1 btn btn-primary">
                  {{ savingProduct ? '保存中...' : '保存' }}
                </button>
                <button type="button" @click="closeProductModal" class="flex-1 btn btn-secondary">
                  取消
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>


    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { productAPI, orderAPI } from '@/api';

const router = useRouter();
const activeTab = ref('orders');
const products = ref([]);
const orders = ref([]);
const expandedOrders = ref([]);
const orderDetails = ref({});
const loadingOrderDetails = ref({});
const adminUsername = ref(localStorage.getItem('adminUsername') || 'Admin');

// 加载状态
const loadingProducts = ref(false);
const loadingOrders = ref(false);
const productsError = ref('');
const ordersError = ref('');

// 产品管理相关状态
const showProductModal = ref(false);
const editingProduct = ref(null);
const savingProduct = ref(false);
const productForm = ref({
  name: '',
  category: 'cocktail',
  price: 0,
  description: '',
  image_url: '',
  stock: 0,
  is_available: true
});

// 退出登录
function handleLogout() {
  if (confirm('确定要退出登录吗？')) {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    router.push('/admin/login');
  }
}

// 统计数据
const statistics = computed(() => {
  const stats = {
    totalProducts: products.value.length,
    totalOrders: orders.value.length,
    pendingOrders: orders.value.filter(o => o.status === 'pending').length,
    totalRevenue: orders.value
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.total_amount, 0)
  };
  return stats;
});

async function fetchProducts() {
  loadingProducts.value = true;
  productsError.value = '';
  try {
    const response = await productAPI.getProducts({ limit: 100 });
    products.value = response.data.products;
  } catch (error) {
    console.error('获取商品失败:', error);
    productsError.value = error.message || '获取商品列表失败，请重试';
  } finally {
    loadingProducts.value = false;
  }
}

async function fetchOrders() {
  loadingOrders.value = true;
  ordersError.value = '';
  try {
    const response = await orderAPI.getOrders({ limit: 50 });
    orders.value = response.data.orders;
  } catch (error) {
    console.error('获取订单失败:', error);
    ordersError.value = error.message || '获取订单列表失败，请重试';
  } finally {
    loadingOrders.value = false;
  }
}

async function fetchOrderStatistics() {
  try {
    await orderAPI.getStatistics();
  } catch (error) {
    console.error('获取统计失败:', error);
  }
}

async function toggleOrderDetails(orderId) {
  const index = expandedOrders.value.indexOf(orderId);
  if (index > -1) {
    expandedOrders.value.splice(index, 1);
  } else {
    expandedOrders.value.push(orderId);
    if (!orderDetails.value[orderId]) {
      await fetchOrderDetails(orderId);
    }
  }
}

async function fetchOrderDetails(orderId) {
  loadingOrderDetails.value[orderId] = true;
  try {
    const response = await orderAPI.getOrder(orderId);
    orderDetails.value[orderId] = response.data;
  } catch (error) {
    console.error('获取订单详情失败:', error);
  } finally {
    loadingOrderDetails.value[orderId] = false;
  }
}

async function updateOrderStatus(orderId, newStatus) {
  try {
    await orderAPI.updateOrderStatus(orderId, newStatus);
    // 更新本地订单状态
    const order = orders.value.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
    }
    // 显示成功提示
    alert('订单状态更新成功！');
  } catch (error) {
    console.error('更新订单状态失败:', error);
    alert('更新订单状态失败: ' + error.message);
    // 刷新订单列表以恢复状态
    await fetchOrders();
  }
}

function switchTab(tab) {
  activeTab.value = tab;
  if (tab === 'orders' && orders.value.length === 0) {
    fetchOrders();
  } else if (tab === 'products' && products.value.length === 0) {
    fetchProducts();
  }
}

function refreshData() {
  if (activeTab.value === 'products') {
    fetchProducts();
  } else {
    fetchOrders();
  }
  fetchOrderStatistics();
}

// 产品管理功能
function openProductModal(product = null) {
  editingProduct.value = product;
  if (product) {
    // 编辑模式：填充现有数据
    productForm.value = {
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      image_url: product.image_url || '',
      stock: product.stock,
      is_available: product.is_available === 1
    };
  } else {
    // 新增模式：重置表单
    productForm.value = {
      name: '',
      category: 'cocktail',
      price: 0,
      description: '',
      image_url: '',
      stock: 0,
      is_available: true
    };
  }
  showProductModal.value = true;
}

function closeProductModal() {
  showProductModal.value = false;
  editingProduct.value = null;
}

async function saveProduct() {
  savingProduct.value = true;
  try {
    const productData = {
      ...productForm.value,
      is_available: productForm.value.is_available ? 1 : 0
    };

    if (editingProduct.value) {
      // 更新现有商品
      await productAPI.updateProduct(editingProduct.value.id, productData);
      alert('商品更新成功！');
    } else {
      // 创建新商品
      await productAPI.createProduct(productData);
      alert('商品创建成功！');
    }

    closeProductModal();
    await fetchProducts();
  } catch (error) {
    console.error('保存商品失败:', error);
    alert('保存商品失败: ' + (error.response?.data?.message || error.message));
  } finally {
    savingProduct.value = false;
  }
}

async function adjustStock(product, change) {
  const newStock = Math.max(0, product.stock + change);
  try {
    await productAPI.updateProduct(product.id, {
      stock: newStock
    });
    product.stock = newStock;
  } catch (error) {
    console.error('更新库存失败:', error);
    alert('更新库存失败: ' + (error.response?.data?.message || error.message));
  }
}

async function deleteProduct(product) {
  if (!confirm(`确定要删除商品「${product.name}」吗？此操作不可恢复！`)) {
    return;
  }

  try {
    await productAPI.deleteProduct(product.id);
    alert('商品删除成功！');
    await fetchProducts();
  } catch (error) {
    console.error('删除商品失败:', error);
    alert('删除商品失败: ' + (error.response?.data?.message || error.message));
  }
}

function getStatusClass(status) {
  const classes = {
    pending: 'badge-pending',
    preparing: 'badge-preparing',
    completed: 'badge-completed',
    cancelled: 'badge-cancelled'
  };
  return classes[status] || '';
}

function getCategoryName(category) {
  const names = {
    beer: '啤酒',
    wine: '葡萄酒',
    cocktail: '鸡尾酒',
    drink: '饮料',
    snack: '小吃'
  };
  return names[category] || category;
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

onMounted(() => {
  fetchOrders();
  fetchProducts();
  fetchOrderStatistics();
});
</script>
