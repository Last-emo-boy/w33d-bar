#!/bin/bash

# W33D Bar - Quick Start Script
# 快速启动脚本

set -e

echo "🍺 W33D Bar - Quick Start"
echo "=========================="
echo ""

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，请先安装 Docker"
    echo "   访问: https://docs.docker.com/get-docker/"
    exit 1
fi

# 检查 Docker Compose 是否安装
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
    echo "   访问: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker 已安装"
echo ""

# 选择环境
echo "请选择启动模式:"
echo "1) 生产环境 (Production)"
echo "2) 开发环境 (Development - 支持热重载)"
echo ""
read -p "请输入选项 (1 或 2): " mode

case $mode in
    1)
        echo ""
        echo "🚀 启动生产环境..."
        docker-compose up -d
        echo ""
        echo "✅ 生产环境启动成功！"
        echo ""
        echo "📱 前端访问: http://localhost"
        echo "🔧 后端 API: http://localhost:3000"
        ;;
    2)
        echo ""
        echo "🔧 启动开发环境..."
        docker-compose -f docker-compose.dev.yml up
        echo ""
        echo "✅ 开发环境启动成功！"
        echo ""
        echo "📱 前端访问: http://localhost:5173"
        echo "🔧 后端 API: http://localhost:3000"
        ;;
    *)
        echo "❌ 无效选项"
        exit 1
        ;;
esac

echo ""
echo "📝 查看日志: docker-compose logs -f"
echo "🛑 停止服务: docker-compose down"
echo ""
