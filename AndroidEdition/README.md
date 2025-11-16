# Android Edition - Инструкция по созданию Android приложения

Этот каталог содержит инструкции и файлы для создания Android версии веб-приложения ЛСВ-ТРАНС.

## Технология

Для создания Android приложения используется **Capacitor** - современная платформа для создания нативных приложений из веб-приложений.

## Предварительные требования

1. **Node.js** версии 18 или выше
2. **Android Studio** с установленным Android SDK
3. **Java JDK** 11 или выше
4. **Gradle** (устанавливается автоматически с Android Studio)

## Важно! Решение проблем

Если вы видите ошибку о том, что не найден файл `capacitor.settings.gradle`:
- **НЕ открывайте папку `android` из места `C:\Users\...\android\`**
- Android проект должен быть в `D:\LCV-DEMO\android\`
- См. `FIX_ANDROID.md` для подробного решения проблемы

## Установка Capacitor

1. Установите зависимости (они уже добавлены в package.json):
```bash
cd D:\LCV-DEMO
npm install
```

2. Убедитесь, что `capacitor.config.json` существует в корне проекта (`D:\LCV-DEMO\`)

3. Соберите веб-приложение:
```bash
npm run build
```

4. Инициализируйте Capacitor (если еще не сделано):
```bash
npx cap init
```

При инициализации укажите:
- App name: `ЛСВ-ТРАНС Ремонт форсунок`
- App ID: `ru.lcvtrans.app`
- Web dir: `dist`

## Настройка проекта

1. **Соберите веб-приложение для продакшена:**
```bash
npm run build
```

2. **Добавьте Android платформу:**
```bash
npx cap add android
```

3. **Синхронизируйте файлы:**
```bash
npx cap sync
```

## Открытие проекта в Android Studio

**ВАЖНО:** Используйте команду для открытия проекта:

```bash
npx cap open android
```

Эта команда откроет правильную папку `D:\LCV-DEMO\android\` в Android Studio.

**НЕ открывайте папку android вручную из другого места!**

Альтернативный способ (если команда не работает):
1. Откройте Android Studio
2. Выберите "Open an Existing Project"
3. Перейдите в папку `D:\LCV-DEMO\android\` (НЕ `C:\Users\...\android\`)
4. Дождитесь синхронизации Gradle

## Настройка приложения

### 1. Настройка иконки приложения

Замените иконки в папке:
```
android/app/src/main/res/
```

Поместите иконки разных размеров:
- `mipmap-mdpi/ic_launcher.png` (48x48)
- `mipmap-hdpi/ic_launcher.png` (72x72)
- `mipmap-xhdpi/ic_launcher.png` (96x96)
- `mipmap-xxhdpi/ic_launcher.png` (144x144)
- `mipmap-xxxhdpi/ic_launcher.png` (192x192)

### 2. Настройка имени приложения

Откройте файл `android/app/src/main/res/values/strings.xml` и измените:
```xml
<string name="app_name">ЛСВ-ТРАНС Ремонт форсунок</string>
```

### 3. Настройка версии

Откройте файл `android/app/build.gradle` и найдите секцию `defaultConfig`:
```gradle
versionCode 1
versionName "1.0.0"
```

## Сборка APK

### Debug версия

В Android Studio:
1. Выберите Build → Build Bundle(s) / APK(s) → Build APK(s)
2. APK будет создан в `android/app/build/outputs/apk/debug/`

### Release версия

1. Создайте ключ для подписи:
```bash
keytool -genkey -v -keystore lcv-trans-release-key.keystore -alias lcv-trans -keyalg RSA -keysize 2048 -validity 10000
```

2. Создайте файл `android/keystore.properties`:
```properties
storePassword=ваш_пароль
keyPassword=ваш_пароль
keyAlias=lcv-trans
storeFile=../lcv-trans-release-key.keystore
```

3. Откройте `android/app/build.gradle` и найдите секцию `android`, добавьте перед `buildTypes`:
```gradle
signingConfigs {
    release {
        def keystorePropertiesFile = rootProject.file("keystore.properties")
        def keystoreProperties = new Properties()
        if (keystorePropertiesFile.exists()) {
            keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
        }
        storeFile file(keystoreProperties['storeFile'])
        storePassword keystoreProperties['storePassword']
        keyAlias keystoreProperties['keyAlias']
        keyPassword keystoreProperties['keyPassword']
    }
}
```

4. В секции `buildTypes` измените `release`:
```gradle
release {
    signingConfig signingConfigs.release
    minifyEnabled false
    proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
}
```

5. Соберите release APK в Android Studio

## Обновление приложения

После изменений в веб-приложении:

1. Соберите проект:
```bash
npm run build
```

2. Синхронизируйте с Android:
```bash
npx cap sync android
```

3. Откройте Android Studio и пересоберите APK

## Запуск на эмуляторе или устройстве

### Эмулятор

1. В Android Studio создайте или выберите виртуальное устройство
2. Нажмите Run (зеленая стрелка) или `Shift+F10`

### Физическое устройство

1. Включите режим разработчика на Android устройстве
2. Подключите устройство к компьютеру через USB
3. Включите отладку по USB
4. Нажмите Run в Android Studio

## Публикация в Google Play

1. Соберите AAB (Android App Bundle):
   - Build → Generate Signed Bundle / APK
   - Выберите Android App Bundle
   - Выберите ключ и создайте AAB

2. Загрузите AAB в Google Play Console:
   - Перейдите на https://play.google.com/console
   - Создайте новое приложение
   - Загрузите AAB файл
   - Заполните информацию о приложении
   - Отправьте на модерацию

## Дополнительные настройки

### Настройка разрешений

Откройте `android/app/src/main/AndroidManifest.xml` и при необходимости добавьте разрешения:
```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

### Настройка URL схемы

Для глубоких ссылок добавьте в `AndroidManifest.xml`:
```xml
<intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="lcvtrans" />
</intent-filter>
```

## Структура файлов

```
android/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       ├── res/
│   │       └── AndroidManifest.xml
│   └── build.gradle
├── build.gradle
└── settings.gradle
```

## Полезные команды

```bash
# Синхронизация после изменений
npx cap sync android

# Открытие проекта в Android Studio
npx cap open android

# Проверка статуса
npx cap doctor

# Обновление Capacitor
npx cap update
```

## Решение проблем

### Проблема: "SDK location not found"

Решение: Установите переменную окружения `ANDROID_HOME`:
```bash
# Windows
setx ANDROID_HOME "C:\Users\YourUser\AppData\Local\Android\Sdk"
```

### Проблема: Gradle синхронизация не работает

Решение:
1. File → Invalidate Caches / Restart
2. Build → Clean Project
3. Build → Rebuild Project

### Проблема: Приложение не открывается

Решение:
1. Проверьте логи в Logcat
2. Убедитесь, что `dist` папка существует и содержит собранные файлы
3. Выполните `npx cap sync android` снова

## Поддержка

Для получения помощи:
- Документация Capacitor: https://capacitorjs.com/docs
- Документация Android: https://developer.android.com

