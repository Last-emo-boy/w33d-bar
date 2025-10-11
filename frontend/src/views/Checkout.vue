<template>
  <div class="checkout-page py-8">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">订单确认</h1>

      <div v-if="!orderSubmitted">
        <!-- 订单信息表单 -->
        <form @submit.prevent="submitOrder" class="card mb-8">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                姓名（选填）
              </label>
              <input
                v-model="orderForm.customer_name"
                type="text"
                placeholder="请输入您的姓名"
                class="input"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                房间号/桌号 *
              </label>
              <input
                v-model="orderForm.room_number"
                type="text"
                placeholder="例如: 302"
                required
                class="input"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                备注
              </label>
              <textarea
                v-model="orderForm.notes"
                placeholder="有什么特殊要求吗？"
                rows="3"
                class="input"
              ></textarea>
            </div>
          </div>
        </form>

        <!-- 订单商品列表 -->
        <div class="card mb-8">
          <h2 class="text-xl font-semibold mb-4">商品清单</h2>
          <div class="space-y-2">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="flex justify-between items-center py-2 border-b last:border-b-0"
            >
              <div>
                <span class="font-medium">{{ item.name }}</span>
                <span class="text-gray-600 ml-2">x {{ item.quantity }}</span>
              </div>
              <span class="font-semibold">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="flex justify-between items-center pt-4 border-t-2 text-xl">
            <span class="font-bold">总计:</span>
            <span class="text-primary-600 font-bold">¥{{ cartStore.totalAmount.toFixed(2) }}</span>
          </div>
        </div>

        <!-- 提交按钮 -->
        <div class="flex gap-4">
          <router-link to="/cart" class="btn btn-secondary flex-1 text-center">
            返回购物车
          </router-link>
          <button
            @click="submitOrder"
            :disabled="submitting"
            class="btn btn-primary flex-1"
          >
            {{ submitting ? '提交中...' : '确认订单' }}
          </button>
        </div>

        <!-- 错误提示 -->
        <div v-if="error" class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          {{ error }}
        </div>
      </div>

      <!-- 订单成功 -->
      <div v-else class="card text-center py-12">
        <div class="text-6xl mb-4">✅</div>
        <h2 class="text-2xl font-bold mb-2">订单提交成功！</h2>
        <p class="text-gray-600 mb-4">订单号: {{ createdOrder.order_number }}</p>
        <p class="text-gray-600 mb-8">
          我们将尽快为您配送，请耐心等待
        </p>
        <div class="flex gap-4 justify-center">
          <router-link to="/products" class="btn btn-secondary">
            继续购物
          </router-link>
          <router-link
            :to="`/orders?number=${createdOrder.order_number}`"
            class="btn btn-primary"
          >
            查看订单
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useCartStore } from '@/stores/cart';
import { orderAPI } from '@/api';

const cartStore = useCartStore();

const orderForm = reactive({
  customer_name: '',
  room_number: '',
  notes: ''
});

const submitting = ref(false);
const error = ref('');
const orderSubmitted = ref(false);
const createdOrder = ref(null);

async function submitOrder() {
  if (!orderForm.room_number) {
    error.value = '请输入房间号';
    return;
  }

  if (cartStore.isEmpty) {
    error.value = '购物车是空的';
    return;
  }

  submitting.value = true;
  error.value = '';

  try {
    const orderData = {
      customer_name: orderForm.customer_name,
      room_number: orderForm.room_number,
      notes: orderForm.notes,
      items: cartStore.getCartItems()
    };

    const response = await orderAPI.createOrder(orderData);
    createdOrder.value = response.data;
    orderSubmitted.value = true;
    cartStore.clearCart();
  } catch (err) {
    error.value = err.message || '订单提交失败，请重试';
  } finally {
    submitting.value = false;
  }
}
</script>
