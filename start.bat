@echo off
REM W33D Bar - Quick Start Script for Windows
REM Windows 快速启动脚本

echo.
echo 🍺 W33D Bar - Quick Start
echo ==========================
echo.

REM 检查 Docker 是否安装
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker 未安装，请先安装 Docker Desktop
    echo    访问: https://docs.docker.com/desktop/install/windows-install/
    pause
    exit /b 1
)

echo ✅ Docker 已安装
echo.

REM 选择环境
echo 请选择启动模式:
echo 1^) 生产环境 ^(Production^)
echo 2^) 开发环境 ^(Development - 支持热重载^)
echo.
set /p mode="请输入选项 (1 或 2): "

if "%mode%"=="1" (
    echo.
    echo 🚀 启动生产环境...
    docker-compose up -d
    echo.
    echo ✅ 生产环境启动成功！
    echo.
    echo 📱 前端访问: http://localhost
    echo 🔧 后端 API: http://localhost:3000
) else if "%mode%"=="2" (
    echo.
    echo 🔧 启动开发环境...
    docker-compose -f docker-compose.dev.yml up
    echo.
    echo ✅ 开发环境启动成功！
    echo.
    echo 📱 前端访问: http://localhost:5173
    echo 🔧 后端 API: http://localhost:3000
) else (
    echo ❌ 无效选项
    pause
    exit /b 1
)

echo.
echo 📝 查看日志: docker-compose logs -f
echo 🛑 停止服务: docker-compose down
echo.
pause
