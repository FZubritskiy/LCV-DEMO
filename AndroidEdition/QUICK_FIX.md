# Быстрое решение ошибки Android

## Проблема
```
Could not read script 'C:\Users\FZubr\android\capacitor.settings.gradle' as it does not exist.
```

## Решение

### 1. Закройте Android Studio

### 2. Удалите неправильную папку android (если она есть в C:\Users\FZubr\android\)

### 3. Откройте терминал в корне проекта и выполните:

```bash
# Перейдите в корень проекта
cd D:\LCV-DEMO

# Установите зависимости (если еще не установлены)
npm install

# Соберите проект
npm run build

# Инициализируйте Capacitor (если еще не сделано)
npx cap init

# При запросе укажите:
# App name: ЛСВ-ТРАНС Ремонт форсунок
# App ID: ru.lcvtrans.app
# Web dir: dist

# Добавьте Android платформу
npx cap add android

# Синхронизируйте
npx cap sync android

# Откройте правильную папку в Android Studio
npx cap open android
```

### 4. В Android Studio убедитесь, что открыта папка:
`D:\LCV-DEMO\android`

**НЕ** `C:\Users\FZubr\android\`

## Важно!

- Всегда выполняйте команды из корня проекта `D:\LCV-DEMO\`
- Android проект будет создан в `D:\LCV-DEMO\android\`
- Используйте `npx cap open android` для открытия проекта























