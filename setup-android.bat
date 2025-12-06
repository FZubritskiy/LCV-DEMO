@echo off
chcp 65001 >nul
echo ========================================
echo   Настройка Android проекта
echo ========================================
echo.

echo [1/5] Переход в правильную директорию проекта...
cd /d D:\LCV-DEMO
if errorlevel 1 (
    echo [ОШИБКА] Не удалось перейти в директорию D:\LCV-DEMO
    pause
    exit /b 1
)
echo [OK] Директория: %CD%
echo.

echo [2/5] Установка зависимостей...
call npm install
if errorlevel 1 (
    echo [ОШИБКА] Не удалось установить зависимости
    pause
    exit /b 1
)
echo [OK] Зависимости установлены!
echo.

echo [3/5] Сборка веб-приложения...
call npm run build
if errorlevel 1 (
    echo [ОШИБКА] Не удалось собрать проект
    pause
    exit /b 1
)
echo [OK] Проект собран!
echo.

echo [4/5] Проверка инициализации Capacitor...
if not exist capacitor.config.json (
    echo [ВНИМАНИЕ] capacitor.config.json не найден. Запустите инициализацию:
    echo npx cap init
    echo При запросе укажите:
    echo   App name: ЛСВ-ТРАНС Ремонт форсунок
    echo   App ID: ru.lcvtrans.app
    echo   Web dir: dist
    echo.
    pause
)

if not exist android (
    echo [5/5] Добавление Android платформы...
    call npx cap add android
    if errorlevel 1 (
        echo [ОШИБКА] Не удалось добавить Android платформу
        pause
        exit /b 1
    )
    echo [OK] Android платформа добавлена!
) else (
    echo [5/5] Android платформа уже существует
)

echo.
echo [СИНХРОНИЗАЦИЯ] Синхронизация файлов...
call npx cap sync android
if errorlevel 1 (
    echo [ОШИБКА] Не удалось синхронизировать файлы
    pause
    exit /b 1
)
echo [OK] Синхронизация завершена!
echo.

echo ========================================
echo   Настройка завершена успешно!
echo ========================================
echo.
echo Android проект находится в: %CD%\android
echo.
echo Для открытия проекта в Android Studio выполните:
echo   npx cap open android
echo.
echo ВАЖНО: Открывайте папку android из этой директории (D:\LCV-DEMO\android)
echo НЕ открывайте папку android из другого места!
echo.
pause























