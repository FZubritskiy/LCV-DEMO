@echo off
chcp 65001 >nul
echo ========================================
echo   Установка и запуск ЛСВ-Транс
echo ========================================
echo.

echo [1/4] Переход в правильную директорию проекта...
cd /d D:\LCV-DEMO
if errorlevel 1 (
    echo [ОШИБКА] Не удалось перейти в директорию D:\LCV-DEMO
    pause
    exit /b 1
)
echo [OK] Директория: %CD%
echo.

echo [2/4] Проверка наличия package.json...
if not exist package.json (
    echo [ОШИБКА] package.json не найден в текущей директории!
    echo Убедитесь, что вы находитесь в директории D:\LCV-DEMO
    pause
    exit /b 1
)
echo [OK] package.json найден!
echo.

echo [3/4] Проверка наличия Node.js и npm...
where npm >nul 2>&1
if errorlevel 1 (
    echo [ОШИБКА] npm не найден в PATH!
    echo.
    echo Установите Node.js с https://nodejs.org/
    echo После установки перезапустите этот скрипт.
    echo.
    pause
    exit /b 1
)
echo [OK] npm найден!
echo.

echo [4/4] Установка зависимостей...
echo Это может занять несколько минут...
call npm install
if errorlevel 1 (
    echo [ОШИБКА] Не удалось установить зависимости
    pause
    exit /b 1
)
echo.
echo ========================================
echo   Установка завершена успешно!
echo ========================================
echo.
echo Запуск dev сервера...
echo Приложение откроется на http://localhost:5173
echo.
echo Для остановки нажмите Ctrl+C
echo.
call npm run dev
pause

