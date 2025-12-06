# Быстрая установка Android версии

## Шаг 1: Установка зависимостей

```bash
# В корневой папке проекта (D:\LCV-DEMO)
npm install @capacitor/core @capacitor/cli @capacitor/android
```

## Шаг 2: Инициализация Capacitor

```bash
npx cap init "ЛСВ-ТРАНС Ремонт форсунок" ru.lcvtrans.app --web-dir=dist
```

## Шаг 3: Сборка веб-приложения

```bash
npm run build
```

## Шаг 4: Добавление Android платформы

```bash
npx cap add android
```

## Шаг 5: Копирование конфигурации

Скопируйте содержимое файла `AndroidEdition/capacitor.config.json` в файл `capacitor.config.json` в корне проекта.

## Шаг 6: Синхронизация

```bash
npx cap sync android
```

## Шаг 7: Открытие в Android Studio

```bash
npx cap open android
```

## Шаг 8: Запуск

В Android Studio:
1. Выберите устройство/эмулятор
2. Нажмите Run (зеленая кнопка)

## После изменений в коде

```bash
npm run build
npx cap sync android
```

Затем пересоберите в Android Studio.























