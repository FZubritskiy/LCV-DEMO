import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Wrench, Phone } from 'lucide-react'
import { services } from './Catalog'
import ProductImage from '../components/ProductImage'

function ServiceDetail() {
  const { id } = useParams<{ id: string }>()
  const service = services.find((item) => item.id === parseInt(id || '0'))

  if (!service) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Услуга не найдена</h1>
            <Link
              to="/catalog"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Вернуться к услугам
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const IconComponent = service.icon

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Кнопка назад */}
        <Link
          to="/catalog"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Вернуться к услугам
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Изображение услуги */}
          <div className="h-96 overflow-hidden">
            <ProductImage
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            {/* Заголовок и иконка */}
            <div className="flex items-start mb-6">
              <div className="bg-primary-100 rounded-full p-4 mr-4 flex-shrink-0">
                <IconComponent className="h-8 w-8 text-primary-600" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h1>
                <p className="text-xl text-gray-600">
                  {service.description}
                </p>
              </div>
            </div>

            {/* Полное описание */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">Описание услуги</h2>
              <div className="text-gray-700 leading-relaxed text-lg">
                <p>{service.fullDescription}</p>
              </div>
            </div>

            {/* Преимущества */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">Преимущества нашей услуги</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <Wrench className="h-4 w-4 text-primary-600" />
                  </div>
                  <span>Профессиональное диагностическое оборудование от производителя</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <Wrench className="h-4 w-4 text-primary-600" />
                  </div>
                  <span>Сертифицированные специалисты с большим опытом работы</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <Wrench className="h-4 w-4 text-primary-600" />
                  </div>
                  <span>Использование оригинальных запасных частей</span>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <Wrench className="h-4 w-4 text-primary-600" />
                  </div>
                  <span>Гарантия на выполненные работы</span>
                </li>
              </ul>
            </div>

            {/* Кнопка заказа */}
            <div className="border-t border-gray-200 pt-6">
              <Link
                to="/contact"
                className="w-full bg-gray-600 text-white py-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
              >
                <Phone className="h-5 w-5" />
                Заказать услугу
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetail







