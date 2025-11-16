import { MapPin, Phone, Mail, Clock } from 'lucide-react'

interface Warehouse {
  city: string
  address: string
  phone: string
  email: string
  hours: string
}

const warehouses: Warehouse[] = [
  {
    city: 'Краснодар',
    address: 'ул. Стадионная, 57 (офис/склад)',
    phone: '+7 918 224-03-72',
    email: 'lcv-trans@yandex.ru',
    hours: 'Пн-Пт: 9:00 - 18:00',
  },
]

function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Контакты</h1>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mb-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900">
                Общая информация
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Телефон</p>
                    <p className="text-gray-600">+7 918 224-03-72</p>
                    <p className="text-gray-600">+7 918 335-97-94</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-5 w-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-gray-600">lcv-trans@yandex.ru</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Часы работы</p>
                    <p className="text-gray-600">Понедельник - Пятница: 9:00 - 18:00</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Юридический адрес</p>
                    <p className="text-gray-600">350087, г. Краснодар, ул. Архитекторов, 39</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warehouse */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Офис и склад</h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {warehouses.map((warehouse, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  {warehouse.city}
                </h3>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{warehouse.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0" />
                    <span>{warehouse.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0" />
                    <span>{warehouse.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0" />
                    <span>{warehouse.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">Как нас найти</h2>
          <div className="rounded-lg overflow-hidden h-96">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=38.992591%2C45.106474&z=18.68"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              style={{ position: 'relative' }}
              title="Расположение офиса и склада"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact


