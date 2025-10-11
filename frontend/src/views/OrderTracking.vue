<template>
  <div class="order-tracking-page py-8">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">订单查询</h1>

      <!-- 查询表单 -->
      <div class="card mb-8">
        <form @submit.prevent="searchOrder" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              订单号
            </label>
            <input
              v-model="orderNumber"
              type="text"
              placeholder="请输入订单号，例如: ORD20251011001"
              required
              class="input"
            />
          </div>
          <button type="submit" :disabled="loading" class="btn btn-primary w-full">
            {{ loading ? '查询中...' : '查询订单' }}
          </button>
        </form>

        <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          {{ error }}
        </div>
      </div>

      <!-- 订单详情 -->
      <div v-if="order" class="card">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="text-xl font-bold mb-2">订单详情</h2>
            <p class="text-gray-600">订单号: {{ order.order_number }}</p>
          </div>
          <span class="badge" :class="getStatusClass(order.status)">
            {{ getStatusText(order.status) }}
          </span>
        </div>

        <div class="space-y-4 mb-6">
          <div class="flex justify-between">
            <span class="text-gray-600">配送地址:</span>
            <span class="font-medium">{{ order.room_number }}</span>
          </div>
          <div class="flex justify-between" v-if="order.customer_name">
            <span class="text-gray-600">收货人:</span>
            <span class="font-medium">{{ order.customer_name }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">下单时间:</span>
            <span class="font-medium">{{ formatDate(order.created_at) }}</span>
          </div>
          <div class="flex justify-between" v-if="order.notes">
            <span class="text-gray-600">备注:</span>
            <span class="font-medium">{{ order.notes }}</span>
          </div>
        </div>

        <div class="border-t pt-4">
          <h3 class="font-semibold mb-3">商品清单</h3>
          <div class="space-y-2">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="flex justify-between items-center py-2"
            >
              <div>
                <span class="font-medium">{{ item.product_name }}</span>
                <span class="text-gray-600 ml-2">x {{ item.quantity }}</span>
              </div>
              <span>¥{{ item.subtotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <div class="flex justify-between items-center pt-4 border-t-2 text-xl">
          <span class="font-bold">总计:</span>
          <span class="text-primary-600 font-bold">¥{{ order.total_amount.toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { orderAPI } from '@/api';

const route = useRoute();

const orderNumber = ref('');
const order = ref(null);
const loading = ref(false);
const error = ref('');

async function searchOrder() {
  if (!orderNumber.value.trim()) {
    error.value = '请输入订单号';
    return;
  }

  loading.value = true;
  error.value = '';
  order.value = null;

  try {
    const response = await orderAPI.getOrderByNumber(orderNumber.value.trim());
    order.value = response.data;
  } catch (err) {
    error.value = err.message || '订单未找到';
  } finally {
    loading.value = false;
  }
}

function getStatusClass(status) {
  const classes = {
    pending: 'badge-pending',
    preparing: 'badge-preparing',
    completed: 'badge-completed',
    cancelled: 'badge-cancelled'
  };
  return classes[status] || 'badge-pending';
}

function getStatusText(status) {
  const texts = {
    pending: '待处理',
    preparing: '制作中',
    completed: '已完成',
    cancelled: '已取消'
  };
  return texts[status] || status;
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString('zh-CN');
}

onMounted(() => {
  if (route.query.number) {
    orderNumber.value = route.query.number;
    searchOrder();
  }
});
</script>
