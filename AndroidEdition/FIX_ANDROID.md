# Решение проблемы с Android проектом

## Проблема

Если вы видите ошибку:
```
Could not read script 'C:\Users\FZubr\android\capacitor.settings.gradle' as it does not exist.
```

Это означает, что Android проект был создан в неправильном месте или Capacitor не был правильно инициализирован.

## Решение

### Шаг 1: Удалите неправильную папку android (если она есть)

Если у вас есть папка `C:\Users\FZubr\android\` или любая другая папка `android` вне вашего проекта, удалите ее.

### Шаг 2: Убедитесь, что вы находитесь в правильной директории

```bash
cd D:\LCV-DEMO
```

### Шаг 3: Установите Capacitor зависимости

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### Шаг 4: Убедитесь, что capacitor.config.json существует в корне проекта

Файл `capacitor.config.json` должен быть в `D:\LCV-DEMO\capacitor.config.json`

Если его нет, скопируйте содержимое из `AndroidEdition/capacitor.config.json`

### Шаг 5: Соберите веб-приложение

```bash
npm run build
```

### Шаг 6: Инициализируйте Capacitor (если еще не сделано)

```bash
npx cap init
```

Когда спросят:
- App name: `ЛСВ-ТРАНС Ремонт форсунок`
- App ID: `ru.lcvtrans.app`
- Web dir: `dist`

### Шаг 7: Добавьте Android платформу

```bash
npx cap add android
```

Это создаст папку `android` **внутри** вашего проекта (`D:\LCV-DEMO\android\`)

### Шаг 8: Синхронизируйте

```bash
npx cap sync android
```

### Шаг 9: Откройте в Android Studio

```bash
npx cap open android
```

Или откройте папку `D:\LCV-DEMO\android` в Android Studio (НЕ `C:\Users\FZubr\android\`)

## Важно!

- Android проект должен находиться в `D:\LCV-DEMO\android\`
- НЕ открывайте папку `android` из другого места
- Всегда используйте команды из корня проекта (`D:\LCV-DEMO\`)

## Если проблема сохраняется

1. Удалите папку `android` из проекта (если она есть)
2. Убедитесь, что `dist` папка существует и содержит собранные файлы
3. Выполните шаги выше заново























