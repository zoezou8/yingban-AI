@echo off
chcp 65001 >nul
echo ============================================
echo    【影伴】AI作品分享平台 - 启动微信开发者工具
echo ============================================
echo.
echo 正在启动微信开发者工具...
echo.

REM 尝试查找微信开发者工具的安装路径
set CLIPATH=""
if exist "C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat" (
    set CLIPATH="C:\Program Files (x86)\Tencent\微信web开发者工具\cli.bat"
) else if exist "C:\Program Files\Tencent\微信web开发者工具\cli.bat" (
    set CLIPATH="C:\Program Files\Tencent\微信web开发者工具\cli.bat"
) else if exist "%LOCALAPPDATA%\微信web开发者工具\cli.bat" (
    set CLIPATH="%LOCALAPPDATA%\微信web开发者工具\cli.bat"
) else if exist "%USERPROFILE%\AppData\Local\微信web开发者工具\cli.bat" (
    set CLIPATH="%USERPROFILE%\AppData\Local\微信web开发者工具\cli.bat"
)

if %CLIPATH%=="" (
    echo ❌ 错误：未找到微信开发者工具
    echo.
    echo 请先下载并安装微信开发者工具：
    echo https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
    echo.
    echo 安装后，请手动打开项目目录：
    echo %~dp0
    echo.
    pause
    exit /b 1
)

REM 获取项目根目录的绝对路径
set PROJECT_DIR=%~dp0
set PROJECT_DIR=%PROJECT_DIR:~0,-1%

echo ✅ 找到微信开发者工具
echo 📁 项目目录: %PROJECT_DIR%
echo 🆔 AppID: wx198ddac5c46d1344
echo ☁️  环境: cloud1-1gcs61tp64834ac3
echo.

REM 使用命令行打开项目
%CLIPATH% open --project "%PROJECT_DIR%"

if %errorlevel% equ 0 (
    echo.
    echo ✅ 微信开发者工具已启动！
    echo.
    echo 📝 预览步骤：
    echo 1. 等待微信开发者工具加载项目
    echo 2. 点击工具栏的"预览"按钮
    echo 3. 使用微信扫码在手机上预览
    echo.
    echo 🎯 项目信息：
    echo   - AppID: wx198ddac5c46d1344
    echo   - 环境: cloud1-1gcs61tp64834ac3
    echo   - 页面: 首页、创作、发布、发现、我的
    echo.
    echo ⚠️  注意：
    echo   - TabBar配置已暂时注释（需要图标文件）
    echo   - 使用"页面导航"页面测试各功能
    echo   - 图标准备指南: miniprogram/assets/图标准备指南.md
    echo.
) else (
    echo ❌ 启动失败，请手动打开微信开发者工具
    echo 然后打开项目目录：%PROJECT_DIR%
    echo.
)

echo.
echo 按任意键退出...
pause >nul
