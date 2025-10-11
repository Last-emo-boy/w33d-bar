<template>
  <div class="products-page py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl font-bold mb-8">商品列表</h1>

      <!-- 筛选栏 -->
      <div class="card mb-8">
        <div class="flex flex-wrap gap-4">
          <div class="flex-1 min-w-[200px]">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索商品..."
              class="input"
            />
          </div>
          <select v-model="selectedCategory" class="input max-w-[200px]">
            <option value="">全部分类</option>
            <option value="beer">啤酒</option>
            <option value="wine">葡萄酒</option>
            <option value="cocktail">鸡尾酒</option>
            <option value="drink">饮料</option>
            <option value="snack">小食</option>
          </select>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p class="mt-4 text-gray-600">加载中...</p>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error" class="card text-center py-12">
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button @click="fetchProducts" class="btn btn-primary">重试</button>
      </div>

      <!-- 商品列表 -->
      <div v-else-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @added="handleProductAdded"
        />
      </div>

      <!-- 空状态 -->
      <div v-else class="card text-center py-12">
        <p class="text-gray-600 text-lg">暂无商品</p>
      </div>

      <!-- Toast 通知 -->
      <Transition name="fade">
        <div
          v-if="showToast"
          class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg"
        >
          已添加到购物车！
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { productAPI } from '@/api';
import ProductCard from '@/components/ProductCard.vue';

const products = ref([]);
const loading = ref(false);
const error = ref('');
const searchQuery = ref('');
const selectedCategory = ref('');
const showToast = ref(false);

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesSearch = !searchQuery.value ||
      product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.value.toLowerCase()));
    
    const matchesCategory = !selectedCategory.value || product.category === selectedCategory.value;

    return matchesSearch && matchesCategory;
  });
});

async function fetchProducts() {
  loading.value = true;
  error.value = '';
  
  try {
    const response = await productAPI.getProducts({
      available: true,
      limit: 100
    });
    products.value = response.data.products;
  } catch (err) {
    error.value = err.message || '获取商品列表失败';
  } finally {
    loading.value = false;
  }
}

function handleProductAdded() {
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 2000);
}

onMounted(() => {
  fetchProducts();
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
