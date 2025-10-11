import { createRouter, createWebHistory } from 'vue-router';
import axios from 'axios';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
      meta: { title: '首页' }
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('../views/ProductList.vue'),
      meta: { title: '商品列表' }
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/Cart.vue'),
      meta: { title: '购物车' }
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../views/Checkout.vue'),
      meta: { title: '订单确认' }
    },
    {
      path: '/orders',
      name: 'order-tracking',
      component: () => import('../views/OrderTracking.vue'),
      meta: { title: '订单查询' }
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: () => import('../views/AdminLogin.vue'),
      meta: { title: '管理员登录' }
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/Admin.vue'),
      meta: { title: '管理后台', requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
      meta: { title: '页面未找到' }
    }
  ]
});

// 验证管理员 token
async function verifyAdminToken(token) {
  try {
    const response = await axios.get('http://localhost:3000/api/admin/verify', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data.success;
  } catch (error) {
    return false;
  }
}

// 路由守卫 - 检查认证和更新页面标题
router.beforeEach(async (to, from, next) => {
  // 更新页面标题
  document.title = to.meta.title ? `${to.meta.title} - W33D Bar` : 'W33D Bar';

  // 检查是否需要认证
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      // 没有 token，跳转到登录页
      next('/admin/login');
      return;
    }

    // 验证 token 是否有效
    const isValid = await verifyAdminToken(token);
    if (!isValid) {
      // token 无效，清除并跳转到登录页
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUsername');
      next('/admin/login');
      return;
    }
  }

  next();
});

export default router;
