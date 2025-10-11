<template>
  <div class="cart-page py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">购物车</h1>

      <!-- 空购物车 -->
      <div v-if="cartStore.isEmpty" class="card text-center py-12">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-gray-600 text-lg mb-4">购物车是空的</p>
        <router-link to="/products" class="btn btn-primary">去选购商品</router-link>
      </div>

      <!-- 购物车列表 -->
      <div v-else>
        <div class="space-y-4 mb-8">
          <div
            v-for="item in cartStore.items"
            :key="item.id"
            class="card flex items-center gap-4"
          >
            <img
              :src="item.image_url"
              :alt="item.name"
              class="w-20 h-20 object-cover rounded-lg"
            />
            <div class="flex-1">
              <h3 class="font-semibold">{{ item.name }}</h3>
              <p class="text-primary-600 font-bold">¥{{ item.price.toFixed(2) }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button
                @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                class="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
              >
                -
              </button>
              <span class="w-12 text-center">{{ item.quantity }}</span>
              <button
                @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                class="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <div class="text-right">
              <p class="font-bold">¥{{ (item.price * item.quantity).toFixed(2) }}</p>
              <button
                @click="cartStore.removeFromCart(item.id)"
                class="text-red-600 text-sm hover:underline"
              >
                删除
              </button>
            </div>
          </div>
        </div>

        <!-- 合计 -->
        <div class="card">
          <div class="flex justify-between items-center mb-4">
            <span class="text-lg">商品总数:</span>
            <span class="font-semibold">{{ cartStore.itemCount }} 件</span>
          </div>
          <div class="flex justify-between items-center mb-6 text-xl">
            <span class="font-bold">总计:</span>
            <span class="text-primary-600 font-bold">¥{{ cartStore.totalAmount.toFixed(2) }}</span>
          </div>
          <div class="flex gap-4">
            <button @click="cartStore.clearCart()" class="btn btn-secondary flex-1">
              清空购物车
            </button>
            <router-link to="/checkout" class="btn btn-primary flex-1 text-center">
              去结算
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();
</script>
