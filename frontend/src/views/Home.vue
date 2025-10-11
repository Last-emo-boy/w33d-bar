<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-5xl font-bold mb-4">🍺 欢迎来到 W33D Bar</h1>
        <p class="text-xl mb-8 text-primary-100">
          寝室 Homebar，随时随地享受美酒美食
        </p>
        <router-link to="/products" class="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
          立即选购
        </router-link>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center mb-12">为什么选择我们</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl mb-4">🚀</div>
            <h3 class="text-xl font-semibold mb-2">快速配送</h3>
            <p class="text-gray-600">寝室内配送，最快15分钟送达</p>
          </div>
          <div class="text-center">
            <div class="text-5xl mb-4">💎</div>
            <h3 class="text-xl font-semibold mb-2">品质保证</h3>
            <p class="text-gray-600">精选优质商品，品质有保障</p>
          </div>
          <div class="text-center">
            <div class="text-5xl mb-4">💰</div>
            <h3 class="text-xl font-semibold mb-2">实惠价格</h3>
            <p class="text-gray-600">学生友好价格，性价比超高</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold mb-4">准备好了吗？</h2>
        <p class="text-gray-600 mb-8 text-lg">
          浏览我们的商品，享受便捷的在线订单服务
        </p>
        <div class="flex gap-4 justify-center">
          <router-link to="/products" class="btn btn-primary text-lg px-8 py-3">
            开始选购
          </router-link>
          <router-link to="/orders" class="btn btn-outline text-lg px-8 py-3">
            查询订单
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// 首页组件
</script>
