<template>
  <div class="product-card card hover:shadow-lg transition-shadow cursor-pointer group">
    <div class="relative overflow-hidden rounded-lg mb-4">
      <img
        :src="product.image_url || placeholderImage"
        :alt="product.name"
        class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        @error="handleImageError"
      />
      <div
        v-if="!product.is_available"
        class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <span class="text-white font-semibold">暂时缺货</span>
      </div>
      <div class="absolute top-2 right-2">
        <span class="badge" :class="categoryClass">
          {{ categoryName }}
        </span>
      </div>
    </div>

    <h3 class="text-lg font-semibold mb-2 group-hover:text-primary-600 transition-colors">
      {{ product.name }}
    </h3>

    <p class="text-gray-600 text-sm mb-3 line-clamp-2">
      {{ product.description || '暂无描述' }}
    </p>

    <div class="flex items-center justify-between">
      <div>
        <span class="text-2xl font-bold text-primary-600">¥{{ product.price.toFixed(2) }}</span>
        <span v-if="product.stock > 0" class="text-xs text-gray-500 ml-2">
          库存: {{ product.stock }}
        </span>
      </div>

      <button
        @click="handleAddToCart"
        :disabled="!product.is_available"
        class="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCartStore } from '@/stores/cart';

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['added']);

const cartStore = useCartStore();

const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="16"%3E暂无图片%3C/text%3E%3C/svg%3E';

const categoryClass = computed(() => {
  const classes = {
    beer: 'bg-yellow-100 text-yellow-800',
    wine: 'bg-purple-100 text-purple-800',
    cocktail: 'bg-pink-100 text-pink-800',
    drink: 'bg-blue-100 text-blue-800',
    snack: 'bg-green-100 text-green-800'
  };
  return classes[props.product.category] || 'bg-gray-100 text-gray-800';
});

const categoryName = computed(() => {
  const names = {
    beer: '啤酒',
    wine: '葡萄酒',
    cocktail: '鸡尾酒',
    drink: '饮料',
    snack: '小食'
  };
  return names[props.product.category] || props.product.category;
});

function handleImageError(e) {
  e.target.src = placeholderImage;
}

function handleAddToCart() {
  cartStore.addToCart(props.product, 1);
  emit('added', props.product);
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
