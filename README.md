# � W33D Bar - 寝室 Homebar 在线订单系统

一个现代化的在线订单管理系统，专为寝室 Homebar 设计。

## ✨ 核心特性

- 🍹 **8种精选鸡尾酒** - 包含完整配方和制作说明
- 🛒 **在线订单** - 浏览商品，购物车，快速下单
- 📦 **订单追踪** - 实时查看订单状态
- 🔐 **管理后台** - 完整的商品CRUD、订单管理、库存调整
- 📱 **响应式设计** - 移动端和桌面端完美支持
- � **生产就绪** - 支持Docker部署和服务器部署

## 🎯 技术栈

- **后端**: Node.js 18 + Express + SQLite
- **前端**: Vue 3 + Vite + Tailwind CSS
- **部署**: PM2 + Nginx + Docker

## 🚀 快速开始

### 本地开发
```bash
# 克隆项目
git clone https://github.com/w33d/w33d-bar.git
cd w33d-bar

# 安装后端依赖
cd backend
npm install
npm run init-db

# 启动后端（端口 3000）
npm run dev

# 新开终端，安装前端依赖
cd frontend
npm install

# 启动前端（端口 5173）
npm run dev
```

## 📚 文档

- [快速参考](./QUICK_REFERENCE.md) - 常用命令速查表 ⭐
- [部署指南](./DEPLOYMENT.md) - 完整的部署说明（Docker、CI/CD、生产环境）
- [项目概览](./PROJECT_OVERVIEW.md) - 项目文件结构和完成度
- [完成总结](./SUMMARY.md) - Docker 和 CI/CD 配置总结
```bash
# 1. 克隆项目
git clone https://github.com/yourusername/w33d-bar.git
cd w33d-bar

# 2. 启动后端
cd backend
npm install
cp .env.example .env
npm run dev

# 3. 启动前端（新终端）
cd frontend
npm install
npm run dev
```

访问 http://localhost:5173

### 服务器部署

详见 [服务器部署指南](./SERVER-DEPLOYMENT.md) 或 [快速部署指南](./QUICK-DEPLOY.md)

## 📋 管理后台

- **地址**: `/admin/login`
- **默认用户名**: `admin`
- **默认密码**: 在 `backend/.env` 中配置

管理功能：
- ✅ 商品管理（新增/编辑/删除）
- ✅ 库存调整（快速+/-按钮）
- ✅ 订单管理（查看/更新状态）
- ✅ 数据统计（营业额/订单数等）

## 🗄️ 数据库说明

- 使用 SQLite，文件位于 `backend/database/w33dbar.db`
- 首次启动自动初始化，包含8个鸡尾酒产品
- 后续启动不会清空数据
- 支持通过管理后台管理所有数据

## 📚 文档

- [服务器部署指南](./SERVER-DEPLOYMENT.md) - 完整的服务器部署文档
- [快速部署](./QUICK-DEPLOY.md) - 快速部署清单

## 🛠️ 技术栈详情

**后端**: Node.js 18 + Express + SQLite + better-sqlite3  
**前端**: Vue 3 + Vite + Vue Router + Pinia + Axios + Tailwind CSS  
**部署**: PM2 + Nginx + Let's Encrypt  
**容器化**: Docker (可选)

## 📝 项目状态

### ✅ 已完成
- 完整的后端API（15个端点）
- 前端7个页面（首页/商品/购物车/订单/管理后台）
- 管理员认证系统
- 产品CRUD功能
- 订单管理功能
- 数据库自动初始化
- 生产环境部署配置

## 🐳 Docker 相关命令

```bash
# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 重新构建
docker-compose build --no-cache

# 开发环境（支持热重载）
docker-compose -f docker-compose.dev.yml up
```

## 🔄 CI/CD

项目配置了 GitHub Actions 自动化工作流：

- **CI/CD Pipeline**: 自动测试、构建、部署
- **Docker Publish**: 自动发布多平台镜像

详见 [部署指南](./DEPLOYMENT.md#cicd-配置)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 开发流程
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

[MIT License](./LICENSE)

## 📞 联系方式

- GitHub: [@w33d](https://github.com/w33d)
- Issues: [提交问题](https://github.com/w33d/w33d-bar/issues)

---

**Made with ❤️ by w33d**

⭐ 如果这个项目对你有帮助，请给一个 Star！

