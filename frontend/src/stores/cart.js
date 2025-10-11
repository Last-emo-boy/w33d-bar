import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
  // 状态
  const items = ref([]);

  // Getters
  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const totalAmount = computed(() => {
    return items.value.reduce((total, item) => total + item.price * item.quantity, 0);
  });

  const isEmpty = computed(() => items.value.length === 0);

  // Actions
  function addToCart(product, quantity = 1) {
    const existingItem = items.value.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        category: product.category,
        quantity
      });
    }
  }

  function removeFromCart(productId) {
    const index = items.value.findIndex(item => item.id === productId);
    if (index > -1) {
      items.value.splice(index, 1);
    }
  }

  function updateQuantity(productId, quantity) {
    const item = items.value.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        item.quantity = quantity;
      }
    }
  }

  function clearCart() {
    items.value = [];
  }

  function getCartItems() {
    return items.value.map(item => ({
      product_id: item.id,
      quantity: item.quantity
    }));
  }

  return {
    items,
    itemCount,
    totalAmount,
    isEmpty,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItems
  };
});
