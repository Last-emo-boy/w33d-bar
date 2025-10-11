# W33D Bar - 项目管理脚本
# 使用方法: .\manage.ps1 <command>
# 例如: .\manage.ps1 dev

param(
    [Parameter(Position=0)]
    [string]$Command = "help"
)

function Show-Help {
    Write-Host @"

🍺 W33D Bar - 项目管理工具
==============================

使用方法: .\manage.ps1 <command>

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

"@
}

function Start-Dev {
    Write-Host "🔧 启动开发环境..." -ForegroundColor Green
    docker-compose -f docker-compose.dev.yml up
}

function Start-Prod {
    Write-Host "🚀 启动生产环境..." -ForegroundColor Green
    docker-compose up -d
    Write-Host ""
    Write-Host "✅ 服务已启动！" -ForegroundColor Green
    Write-Host "前端: http://localhost" -ForegroundColor Cyan
    Write-Host "后端: http://localhost:3000" -ForegroundColor Cyan
}

function Build-Images {
    Write-Host "🔨 重新构建镜像..." -ForegroundColor Yellow
    docker-compose build --no-cache
}

function Stop-Services {
    Write-Host "🛑 停止服务..." -ForegroundColor Yellow
    docker-compose down
}

function Restart-Services {
    Write-Host "🔄 重启服务..." -ForegroundColor Yellow
    docker-compose restart
}

function Show-Logs {
    Write-Host "📝 显示日志..." -ForegroundColor Cyan
    docker-compose logs -f
}

function Clean-Docker {
    Write-Host "🧹 清理 Docker 容器和镜像..." -ForegroundColor Yellow
    docker-compose down
    docker system prune -f
}

function Clean-All {
    Write-Host "⚠️  警告: 这将删除所有数据（包括数据库）！" -ForegroundColor Red
    $confirm = Read-Host "确认继续？(yes/no)"
    if ($confirm -eq "yes") {
        docker-compose down -v
        docker system prune -af
        Write-Host "✅ 清理完成" -ForegroundColor Green
    } else {
        Write-Host "❌ 操作已取消" -ForegroundColor Yellow
    }
}

function Enter-Backend {
    Write-Host "🔧 进入后端容器..." -ForegroundColor Cyan
    docker-compose exec backend sh
}

function Enter-Frontend {
    Write-Host "🎨 进入前端容器..." -ForegroundColor Cyan
    docker-compose exec frontend sh
}

function Show-Status {
    Write-Host "📊 服务状态:" -ForegroundColor Cyan
    docker-compose ps
}

function Show-DB {
    Write-Host "💾 数据库信息:" -ForegroundColor Cyan
    docker-compose exec backend ls -lh /app/database/
}

# 命令路由
switch ($Command.ToLower()) {
    "dev"       { Start-Dev }
    "prod"      { Start-Prod }
    "build"     { Build-Images }
    "stop"      { Stop-Services }
    "restart"   { Restart-Services }
    "logs"      { Show-Logs }
    "clean"     { Clean-Docker }
    "clean-all" { Clean-All }
    "backend"   { Enter-Backend }
    "frontend"  { Enter-Frontend }
    "db"        { Show-DB }
    "status"    { Show-Status }
    "ps"        { Show-Status }
    "help"      { Show-Help }
    default     { 
        Write-Host "❌ 未知命令: $Command" -ForegroundColor Red
        Write-Host ""
        Show-Help 
    }
}
