#!/bin/bash

# W33D Bar - 项目管理脚本
# 使用方法: ./manage.sh <command>
# 例如: ./manage.sh dev

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# 显示帮助
show_help() {
    cat << EOF

🍺 W33D Bar - 项目管理工具
==============================

使用方法: ./manage.sh <command>

📦 Docker 命令:
  dev           启动开发环境（支持热重载）
  prod          启动生产环境
  build         重新构建镜像
  stop          停止所有服务
  restart       重启所有服务
  logs          查看日志
  clean         清理容器和镜像
  clean-all     清理所有（包括数据卷）

🔧 开发命令:
  backend       进入后端容器
  frontend      进入前端容器
  db            查看数据库

📊 状态查看:
  status        查看服务状态
  ps            查看运行的容器

💡 其他:
  help          显示此帮助信息

EOF
}

# 启动开发环境
start_dev() {
    echo -e "${GREEN}🔧 启动开发环境...${NC}"
    docker-compose -f docker-compose.dev.yml up
}

# 启动生产环境
start_prod() {
    echo -e "${GREEN}🚀 启动生产环境...${NC}"
    docker-compose up -d
    echo ""
    echo -e "${GREEN}✅ 服务已启动！${NC}"
    echo -e "${CYAN}前端: http://localhost${NC}"
    echo -e "${CYAN}后端: http://localhost:3000${NC}"
}

# 构建镜像
build_images() {
    echo -e "${YELLOW}🔨 重新构建镜像...${NC}"
    docker-compose build --no-cache
}

# 停止服务
stop_services() {
    echo -e "${YELLOW}🛑 停止服务...${NC}"
    docker-compose down
}

# 重启服务
restart_services() {
    echo -e "${YELLOW}🔄 重启服务...${NC}"
    docker-compose restart
}

# 查看日志
show_logs() {
    echo -e "${CYAN}📝 显示日志...${NC}"
    docker-compose logs -f
}

# 清理 Docker
clean_docker() {
    echo -e "${YELLOW}🧹 清理 Docker 容器和镜像...${NC}"
    docker-compose down
    docker system prune -f
}

# 清理所有
clean_all() {
    echo -e "${RED}⚠️  警告: 这将删除所有数据（包括数据库）！${NC}"
    read -p "确认继续？(yes/no): " confirm
    if [ "$confirm" == "yes" ]; then
        docker-compose down -v
        docker system prune -af
        echo -e "${GREEN}✅ 清理完成${NC}"
    else
        echo -e "${YELLOW}❌ 操作已取消${NC}"
    fi
}

# 进入后端容器
enter_backend() {
    echo -e "${CYAN}🔧 进入后端容器...${NC}"
    docker-compose exec backend sh
}

# 进入前端容器
enter_frontend() {
    echo -e "${CYAN}🎨 进入前端容器...${NC}"
    docker-compose exec frontend sh
}

# 查看服务状态
show_status() {
    echo -e "${CYAN}📊 服务状态:${NC}"
    docker-compose ps
}

# 查看数据库
show_db() {
    echo -e "${CYAN}💾 数据库信息:${NC}"
    docker-compose exec backend ls -lh /app/database/
}

# 命令路由
case "${1:-help}" in
    dev)
        start_dev
        ;;
    prod)
        start_prod
        ;;
    build)
        build_images
        ;;
    stop)
        stop_services
        ;;
    restart)
        restart_services
        ;;
    logs)
        show_logs
        ;;
    clean)
        clean_docker
        ;;
    clean-all)
        clean_all
        ;;
    backend)
        enter_backend
        ;;
    frontend)
        enter_frontend
        ;;
    db)
        show_db
        ;;
    status|ps)
        show_status
        ;;
    help)
        show_help
        ;;
    *)
        echo -e "${RED}❌ 未知命令: $1${NC}"
        echo ""
        show_help
        exit 1
        ;;
esac
