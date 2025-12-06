import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

function BackButtonHandler() {
  const navigate = useNavigate()
  const backButtonListenerRef = useRef<any>(null)

  useEffect(() => {
    // Обработка Mouse 4 (кнопка мыши 4) на ПК
    const handleMouseDown = (event: MouseEvent) => {
      // Mouse 4 соответствует button === 3
      // button: 0 = левая, 1 = средняя, 2 = правая, 3 = кнопка 4, 4 = кнопка 5
      if (event.button === 3) {
        event.preventDefault()
        navigate(-1)
      }
    }

    // Обработка кнопки назад на Android через Capacitor
    const setupAndroidBackButton = async () => {
      try {
        // Динамический импорт для избежания ошибок, если Capacitor не доступен
        const { App } = await import('@capacitor/app')
        
        // Добавляем слушатель для кнопки назад
        backButtonListenerRef.current = await App.addListener('backButton', () => {
          // Пытаемся вернуться назад в истории навигации
          // React Router автоматически обработает это
          navigate(-1)
          
          // Если мы на главной странице и нет истории для возврата,
          // Capacitor может закрыть приложение автоматически
          // или мы можем вызвать App.exitApp() если нужно
        })
      } catch (error) {
        // Capacitor не доступен (веб-версия), игнорируем ошибку
        console.debug('Capacitor App API not available (web version)')
      }
    }

    // Добавляем обработчик для Mouse 4
    window.addEventListener('mousedown', handleMouseDown)

    // Инициализируем обработку кнопки назад на Android
    setupAndroidBackButton()

    // Очистка при размонтировании
    return () => {
      window.removeEventListener('mousedown', handleMouseDown)
      
      // Удаляем слушатель Capacitor при размонтировании
      if (backButtonListenerRef.current) {
        backButtonListenerRef.current.remove().catch(() => {
          // Игнорируем ошибку, если Capacitor не доступен
        })
      }
    }
  }, [navigate])

  return null
}

export default BackButtonHandler

