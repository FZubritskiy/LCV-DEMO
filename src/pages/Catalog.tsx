import { Link } from 'react-router-dom'
import { Wrench, CheckCircle, Clock, Package, Phone } from 'lucide-react'
import ProductImage from '../components/ProductImage'

export interface Service {
  id: number
  title: string
  description: string
  fullDescription: string
  image: string
  icon: typeof Wrench
}

export const services: Service[] = [
    {
      id: 1,
      title: 'Диагностика и ремонт форсунки Common Rail BOSCH (индуктивной)',
      description: 'Полная диагностика и ремонт индуктивных форсунок BOSCH для систем Common Rail',
      fullDescription: 'Мы выполняем полную диагностику и ремонт индуктивных форсунок BOSCH для систем Common Rail. Наше профессиональное оборудование позволяет точно определить неисправности и выполнить качественный ремонт. Все работы проводятся сертифицированными специалистами с использованием оригинальных запасных частей.',
      image: '/bosch_0445115069.jpg',
      icon: Wrench,
    },
    {
      id: 2,
      title: 'Диагностика пьезофорсунки Common Rail BOSCH',
      description: 'Профессиональная диагностика пьезоэлектрических форсунок BOSCH',
      fullDescription: 'Специализированная диагностика пьезоэлектрических форсунок BOSCH с использованием современного диагностического оборудования. Пьезофорсунки требуют особого подхода к диагностике из-за своей сложной конструкции. Наши специалисты имеют большой опыт работы с данным типом форсунок и могут точно определить причину неисправности.',
      image: '/bosch_0445120217.jpg',
      icon: CheckCircle,
    },
    {
      id: 3,
      title: 'Диагностика и ремонт форсунки Common Rail DELPHI (индуктивной)',
      description: 'Диагностика и ремонт индуктивных форсунок DELPHI для систем Common Rail',
      fullDescription: 'Диагностика и ремонт индуктивных форсунок DELPHI для систем Common Rail. Мы работаем с форсунками DELPHI всех серий и модификаций. Наше оборудование позволяет провести полный цикл диагностики: проверку герметичности, тестирование производительности, проверку электрических параметров. После диагностики выполняем ремонт с заменой изношенных деталей.',
      image: '/delphi_28272472.jpg',
      icon: Wrench,
    },
    {
      id: 4,
      title: 'Диагностика пьезофорсунки Common Rail VDO CONTINENTAL',
      description: 'Диагностика пьезоэлектрических форсунок VDO CONTINENTAL',
      fullDescription: 'Диагностика пьезоэлектрических форсунок VDO CONTINENTAL с использованием специализированного оборудования. Пьезофорсунки VDO имеют свои особенности конструкции, поэтому требуют профессионального подхода. Наши специалисты проводят комплексную диагностику всех систем форсунки и могут точно определить причину неисправности.',
      image: '/delphi_embr00002d.jpg',
      icon: CheckCircle,
    },
    {
      id: 5,
      title: 'Диагностика форсунки Common Rail DENSO',
      description: 'Диагностика и ремонт форсунок DENSO для систем Common Rail',
      fullDescription: 'Диагностика и ремонт форсунок DENSO для систем Common Rail. Форсунки DENSO широко используются в японских и корейских автомобилях. Мы выполняем полную диагностику с проверкой всех параметров работы форсунки. При необходимости выполняем ремонт с использованием оригинальных запасных частей DENSO.',
      image: '/denso_095000_5600.jpg',
      icon: Wrench,
    },
    {
      id: 6,
      title: 'Экспресс-диагностика форсунки Common Rail',
      description: 'Быстрая диагностика форсунок Common Rail для оперативного определения неисправностей',
      fullDescription: 'Экспресс-диагностика форсунок Common Rail для оперативного определения неисправностей. Эта услуга позволяет быстро выявить основные проблемы с форсункой без полной разборки. Идеально подходит для предварительной оценки состояния форсунок перед ремонтом или для быстрой проверки работоспособности.',
      image: '/denso_095000_5800.jpg',
      icon: Clock,
    },
    {
      id: 7,
      title: 'ЗАПАСНЫЕ ЧАСТИ',
      description: 'Поставка запасных частей для дизельных форсунок всех производителей',
      fullDescription: 'Поставка запасных частей для дизельных форсунок всех производителей: BOSCH, DELPHI, DENSO, VDO CONTINENTAL. Мы поставляем оригинальные и качественные запасные части для ремонта форсунок. В наличии широкий ассортимент запчастей: иглы распылителей, пружины, уплотнительные кольца, фильтры и другие компоненты.',
      image: '/bosch_0445120019.jpg',
      icon: Package,
    },
  ]

function Catalog() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Наши услуги
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ООО «ЛСВ-Транс» предлагает полный спектр услуг по диагностике и ремонту 
            форсунок Common Rail всех производителей
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
              >
                {/* Изображение услуги - кликабельное */}
                <Link to={`/catalog/${service.id}`} className="block">
                  <div className="h-48 overflow-hidden">
                    <ProductImage
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 rounded-full p-3 mr-4">
                      <IconComponent className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <Link 
                    to={`/catalog/${service.id}`}
                    className="block mb-3 hover:text-primary-600 transition-colors"
                  >
                    <h3 className="text-xl font-semibold text-gray-900">
                      {service.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>
                  
                  {/* Кнопки действий */}
                  <div className="space-y-2 mt-auto">
                    <Link
                      to={`/catalog/${service.id}`}
                      className="block w-full bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-center text-sm font-medium"
                    >
                      Подробнее
                    </Link>
                    <Link
                      to="/contact"
                      className="block w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      <Phone className="h-4 w-4" />
                      Заказать услугу
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 text-center">
            Почему выбирают нас?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">13+</div>
              <div className="text-gray-600">Видов диагностического оборудования</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">Довольных клиентов</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">10+</div>
              <div className="text-gray-600">Лет на рынке</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Catalog
