import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter } from 'lucide-react'

interface Service {
  id: number
  name: string
  category: string
  price: string
  available: boolean
  description: string
  image: string
}

const services: Service[] = [
  {
    id: 1,
    name: 'Диагностика и ремонт форсунки Common Rail BOSCH (индуктивной)',
    category: 'Диагностика и ремонт',
    price: 'По запросу',
    available: true,
    description: 'Профессиональная диагностика и ремонт индуктивных форсунок Common Rail производства BOSCH. Мы выполняем полную диагностику форсунки с использованием современного оборудования, включая проверку герметичности, измерение производительности, тестирование электромагнитной катушки и клапана управления. При необходимости выполняем ремонт с заменой изношенных деталей на оригинальные запчасти BOSCH. Гарантируем восстановление работоспособности форсунки и соответствие всем заводским параметрам.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/0986435519_industrialinjection.3.jpeg?itok=Q8Z_7-dg',
  },
  {
    id: 2,
    name: 'Диагностика пьезофорсунки Common Rail BOSCH',
    category: 'Диагностика',
    price: 'По запросу',
    available: true,
    description: 'Специализированная диагностика пьезофорсунок Common Rail производства BOSCH. Пьезофорсунки отличаются высокой точностью работы и требуют специального оборудования для диагностики. Мы выполняем проверку пьезоэлемента, клапана управления, распылителя и герметичности. Диагностика включает компьютерное тестирование, измерение производительности и проверку всех рабочих параметров форсунки. После диагностики предоставляем подробный отчет о состоянии форсунки и рекомендации по дальнейшим действиям.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/0014027_bd-common-rail-fuel-injector-reman-gm-2011-2015.jpeg?itok=KuS_0hg9',
  },
  {
    id: 3,
    name: 'Диагностика и ремонт форсунки Common Rail DELPHI (индуктивной)',
    category: 'Диагностика и ремонт',
    price: 'По запросу',
    available: true,
    description: 'Диагностика и ремонт индуктивных форсунок Common Rail производства DELPHI. Мы специализируемся на работе с форсунками DELPHI и имеем все необходимое оборудование для их диагностики и ремонта. Диагностика включает проверку электромагнитной катушки, клапана управления, распылителя, герметичности и производительности форсунки. При выявлении неисправностей выполняем качественный ремонт с использованием оригинальных запчастей DELPHI. Все работы выполняются квалифицированными специалистами с многолетним опытом работы.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/313205906_w640_h640_cid253097_pid214015889-b2559341.jpg?itok=-NUFoDh9',
  },
  {
    id: 4,
    name: 'Диагностика пьезофорсунки Common Rail VDO CONTINENTAL',
    category: 'Диагностика',
    price: 'По запросу',
    available: true,
    description: 'Диагностика пьезофорсунок Common Rail производства VDO CONTINENTAL. Пьезофорсунки VDO CONTINENTAL требуют профессионального подхода и специального диагностического оборудования. Мы выполняем полную диагностику пьезоэлемента, проверку клапана управления, тестирование распылителя и проверку герметичности системы. Диагностика проводится на современном оборудовании с компьютерным анализом всех параметров работы форсунки. После диагностики вы получаете подробный отчет с указанием всех выявленных неисправностей и рекомендациями.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/1477288663021_bulletin_0.jpg?itok=hng6xhGw',
  },
  {
    id: 5,
    name: 'Диагностика форсунки Common Rail DENSO',
    category: 'Диагностика',
    price: 'По запросу',
    available: true,
    description: 'Диагностика форсунок Common Rail производства DENSO. Форсунки DENSO широко используются в дизельных двигателях японских и европейских автомобилей. Мы выполняем комплексную диагностику форсунок DENSO, включая проверку электромагнитной катушки (для индуктивных), пьезоэлемента (для пьезофорсунок), клапана управления, распылителя и герметичности. Диагностика проводится с использованием специального оборудования, соответствующего требованиям производителя. После диагностики предоставляем подробную информацию о состоянии форсунки и рекомендации по ремонту при необходимости.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/injectoare_denso.jpg?itok=Ijm5Jw6K',
  },
  {
    id: 6,
    name: 'Экспресс-диагностика форсунки Common Rail',
    category: 'Диагностика',
    price: 'По запросу',
    available: true,
    description: 'Быстрая экспресс-диагностика форсунок Common Rail всех производителей. Экспресс-диагностика предназначена для оперативной проверки основных параметров форсунки и выявления критических неисправностей. Включает проверку герметичности, базовое тестирование производительности и визуальный осмотр. Экспресс-диагностика занимает значительно меньше времени, чем полная диагностика, и позволяет быстро определить состояние форсунки. Идеально подходит для предварительной оценки и принятия решения о необходимости полной диагностики или ремонта. Рекомендуется при подозрении на неисправность форсунки или для профилактической проверки.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/vdo.jpg?itok=Yt-kgd-6',
  },
  {
    id: 7,
    name: 'ЗАПАСНЫЕ ЧАСТИ',
    category: 'Запчасти',
    price: 'По запросу',
    available: true,
    description: 'Продажа оригинальных и качественных запасных частей для форсунок Common Rail всех производителей: BOSCH, DELPHI, DENSO, VDO CONTINENTAL. Мы предлагаем широкий ассортимент запчастей для ремонта форсунок, включая распылители, клапаны управления, пьезоэлементы, электромагнитные катушки, уплотнительные кольца и другие необходимые детали. Все запчасти проходят контроль качества и соответствуют заводским стандартам. Мы работаем напрямую с поставщиками оригинальных запчастей, что позволяет предлагать выгодные цены. Доставка осуществляется по всей России. Консультация по подбору запчастей для вашей модели форсунки.',
    image: 'https://lcv-diesel.ru/sites/default/files/styles/275_200/public/uslugi/313205906_w640_h640_cid253097_pid214015889-b2559341_0.jpg?itok=QRHi1_um',
  },
]

function Catalog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [showFilters, setShowFilters] = useState(false)

  const categories = ['Все', 'Диагностика', 'Диагностика и ремонт', 'Запчасти']

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Все' || service.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Услуги</h1>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Поиск услуг..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              <Filter className="h-5 w-5" />
              Фильтры
            </button>
          </div>

          {/* Filters */}
          <div className={`mt-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Категория
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-gray-600 mb-4">
          Найдено услуг: {filteredServices.length}
        </p>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-4">
                    {service.description}
                  </p>
                  <div className="space-y-2 text-gray-600 mb-4">
                    <p>
                      <span className="font-medium">Категория:</span> {service.category}
                    </p>
                    <p>
                      <span className="font-medium">Стоимость:</span> {service.price}
                    </p>
                    <p>
                      <span className={`font-medium ${service.available ? 'text-green-600' : 'text-red-600'}`}>
                        {service.available ? 'Доступна' : 'Недоступна'}
                      </span>
                    </p>
                  </div>
                  <Link to="/contact" className="mt-4 w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors text-center block">
                    Заказать услугу
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">Услуги не найдены</p>
            <p className="text-gray-500 mt-2">
              Попробуйте изменить параметры поиска или фильтры
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Catalog
