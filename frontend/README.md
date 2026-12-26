# W33D Bar Frontend

前端 Vue 3 应用，基于 Vite + Tailwind CSS。

## 功能特性

- ✅ Vue 3 Composition API
- ✅ Vite 快速构建
- ✅ Tailwind CSS 样式
- ✅ Vue Router 路由管理
- ✅ Pinia 状态管理
- ✅ Axios HTTP 客户端
- ✅ 响应式设计

## 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问: http://localhost:5173

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 项目结构

```
frontend/
├── public/              # 静态资源
├── src/
│   ├── api/            # API 接口
│   ├── components/     # 组件
│   ├── router/         # 路由配置
│   ├── stores/         # Pinia 状态管理
│   ├── views/          # 页面
│   ├── App.vue         # 根组件
│   ├── main.js         # 入口文件
│   └── style.css       # 全局样式
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
VITE_API_URL=/api
```

## 页面路由

- `/` - 首页
- `/products` - 商品列表
- `/cart` - 购物车
- `/checkout` - 订单确认
- `/orders` - 订单查询
- `/admin` - 管理后台

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Vue Router** - 官方路由管理器
- **Pinia** - Vue 状态管理库
- **Axios** - HTTP 客户端

## License

[MITNC-1.0](../LICENSE)
