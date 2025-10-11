@echo off
chcp 65001 >nul
echo ================================
echo 🍺 W33D Bar 开发环境启动
echo ================================
echo.

REM 检查 Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo ❌ 未找到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)

echo ✅ Node.js 已安装
node --version
echo.

REM 启动后端
echo 🔧 启动后端服务器...
start "W33D Bar Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

REM 启动前端
echo 🎨 启动前端服务器...
start "W33D Bar Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 2 /nobreak >nul

echo.
echo ================================
echo ✅ 启动完成！
echo ================================
echo.
echo 📍 访问地址:
echo    后端 API: http://localhost:3000
echo    健康检查: http://localhost:3000/health
echo    前端应用: http://localhost:5173
echo.
echo 💡 提示: 
echo    - 关闭窗口将停止对应的服务
echo    - 后端支持热重载 (nodemon)
echo    - 前端支持热重载 (Vite HMR)
echo.
pause
