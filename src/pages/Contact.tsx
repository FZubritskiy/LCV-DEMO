import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react'

function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Контакты
          </h1>
          <p className="text-xl text-gray-600">
            Свяжитесь с нами для получения консультации или заказа услуг
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Контактная информация */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Контактная информация</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-primary-100 rounded-full p-3 mr-4 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Адрес</h3>
                  <p className="text-gray-600">
                    г. Краснодар, ул. Стадионная, 57
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-full p-3 mr-4 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Телефон</h3>
                  <p className="text-gray-600">
                    <a href="tel:+79182240372" className="hover:text-primary-600 transition-colors">
                      +7 918 224-03-72
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-full p-3 mr-4 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">
                    <a href="mailto:lcv-trans@yandex.ru" className="hover:text-primary-600 transition-colors">
                      lcv-trans@yandex.ru
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-full p-3 mr-4 flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Режим работы</h3>
                  <p className="text-gray-600">
                    Понедельник - Пятница: 9:00 - 18:00
                  </p>
                  <p className="text-gray-600">
                    Суббота, Воскресенье: Выходной
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 rounded-full p-3 mr-4 flex-shrink-0">
                  <Globe className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Сайт</h3>
                  <p className="text-gray-600">
                    <a 
                      href="https://lcv-deisel.ru" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary-600 transition-colors"
                    >
                      lcv-deisel.ru
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Карта */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-full min-h-[400px]">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=38.992591%2C45.106474&z=18.68"
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                style={{ minHeight: '400px' }}
                title="Расположение офиса"
              />
            </div>
          </div>
        </div>

        {/* Дополнительная информация */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Как нас найти</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Офис и склад</h3>
              <p className="text-gray-600">
                Наш офис и склад расположены по адресу: г. Краснодар, ул. Стадионная, 57.
                Мы работаем с понедельника по пятницу с 9:00 до 18:00.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Работа с клиентами</h3>
              <p className="text-gray-600">
                Мы работаем как с физическими, так и с юридическими лицами. 
                Для автосервисов и станций технического обслуживания предоставляем 
                полный пакет документов.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
