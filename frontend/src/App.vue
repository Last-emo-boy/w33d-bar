<template>
  <div id="app" class="min-h-screen flex flex-col">
    <!-- 导航栏 -->
    <nav class="bg-white shadow-md sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <router-link to="/" class="flex items-center space-x-2">
            <span class="text-2xl">🍺</span>
            <span class="text-xl font-bold text-primary-600">W33D Bar</span>
          </router-link>

          <!-- 导航链接 -->
          <div class="hidden md:flex space-x-8">
            <router-link
              to="/"
              class="text-gray-700 hover:text-primary-600 transition-colors"
              active-class="text-primary-600 font-semibold"
            >
              首页
            </router-link>
            <router-link
              to="/products"
              class="text-gray-700 hover:text-primary-600 transition-colors"
              active-class="text-primary-600 font-semibold"
            >
              商品
            </router-link>
            <router-link
              to="/orders"
              class="text-gray-700 hover:text-primary-600 transition-colors"
              active-class="text-primary-600 font-semibold"
            >
              订单查询
            </router-link>
            <router-link
              to="/admin"
              class="text-gray-700 hover:text-primary-600 transition-colors"
              active-class="text-primary-600 font-semibold"
            >
              管理后台
            </router-link>
          </div>

          <!-- 购物车图标 -->
          <router-link
            to="/cart"
            class="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg
              class="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span
              v-if="cartStore.itemCount > 0"
              class="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartStore.itemCount }}
            </span>
          </router-link>
        </div>
      </div>

      <!-- 移动端菜单 -->
      <div class="md:hidden border-t border-gray-200">
        <div class="flex justify-around py-2">
          <router-link
            to="/"
            class="flex flex-col items-center px-3 py-2 text-sm"
            active-class="text-primary-600"
          >
            <span>🏠</span>
            <span>首页</span>
          </router-link>
          <router-link
            to="/products"
            class="flex flex-col items-center px-3 py-2 text-sm"
            active-class="text-primary-600"
          >
            <span>🛍️</span>
            <span>商品</span>
          </router-link>
          <router-link
            to="/orders"
            class="flex flex-col items-center px-3 py-2 text-sm"
            active-class="text-primary-600"
          >
            <span>📋</span>
            <span>订单</span>
          </router-link>
          <router-link
            to="/admin"
            class="flex flex-col items-center px-3 py-2 text-sm"
            active-class="text-primary-600"
          >
            <span>⚙️</span>
            <span>管理</span>
          </router-link>
        </div>
      </div>
    </nav>

    <!-- 主内容区 -->
    <main class="flex-1">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="bg-gray-800 text-white py-8 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-lg font-semibold mb-2">🍺 W33D Bar</p>
          <p class="text-gray-400 text-sm">
            寝室 Homebar 在线订单系统
          </p>
          <p class="text-gray-500 text-xs mt-4">
            Made with ❤️ by w33d © 2025
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();
</script>
