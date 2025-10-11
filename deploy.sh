#!/bin/bash
# W33D Bar 服务器快速部署脚本

set -e

echo "🍸 W33D Bar 服务器部署脚本"
echo "================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查是否以正确用户运行
if [ "$USER" != "w33dbar" ]; then
    echo -e "${RED}⚠️  请使用 w33dbar 用户运行此脚本${NC}"
    echo "运行: su - w33dbar"
    exit 1
fi

# 步骤1: 拉取最新代码
echo -e "${YELLOW}📥 步骤 1/6: 拉取最新代码...${NC}"
cd ~/w33d-bar
git pull
echo -e "${GREEN}✅ 代码更新完成${NC}"
echo ""

# 步骤2: 安装后端依赖
echo -e "${YELLOW}🔧 步骤 2/6: 安装后端依赖...${NC}"
cd ~/w33d-bar/backend
npm install --production
echo -e "${GREEN}✅ 后端依赖安装完成${NC}"
echo ""

# 步骤3: 检查环境变量
echo -e "${YELLOW}⚙️  步骤 3/6: 检查环境变量...${NC}"
if [ ! -f ~/w33d-bar/backend/.env ]; then
    echo -e "${RED}❌ 未找到 .env 文件${NC}"
    echo "请复制 .env.example 并配置："
    echo "  cd ~/w33d-bar/backend"
    echo "  cp .env.example .env"
    echo "  nano .env"
    exit 1
fi
echo -e "${GREEN}✅ 环境变量配置正常${NC}"
echo ""

# 步骤4: 构建前端
echo -e "${YELLOW}🎨 步骤 4/6: 构建前端...${NC}"
cd ~/w33d-bar/frontend
npm install
npm run build
echo -e "${GREEN}✅ 前端构建完成${NC}"
echo ""

# 步骤5: 重启后端服务
echo -e "${YELLOW}🔄 步骤 5/6: 重启后端服务...${NC}"
cd ~/w33d-bar
pm2 restart ecosystem.config.js
echo -e "${GREEN}✅ 后端服务重启完成${NC}"
echo ""

# 步骤6: 验证部署
echo -e "${YELLOW}🔍 步骤 6/6: 验证部署...${NC}"
sleep 3
pm2 status

echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}🎉 部署完成！${NC}"
echo ""
echo "访问您的应用："
echo "  前端: https://bar.w33d.xyz"
echo "  管理后台: https://bar.w33d.xyz/admin/login"
echo ""
echo "查看日志："
echo "  pm2 logs w33d-bar-backend"
echo ""
echo "查看状态："
echo "  pm2 status"
