import { Award, Users, Target, TrendingUp, Globe } from 'lucide-react'

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">О компании</h1>
          <p className="text-xl text-primary-100">
            ООО «ЛСВ-Транс» — диагностика и ремонт дизельных форсунок
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">О компании</h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                ООО «ЛСВ-Транс» производит диагностику и ремонт дизельных форсунок (инжекторов) для 
                легковых и грузовых автомобилей, микроавтобусов, тракторов и спецтехники как оснащенных 
                системой впрыска Common Rail таких производителей как BOSCH, DELPHI, DENSO, VDO, так и 
                классическими системами впрыска.
              </p>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Все работы по диагностике и ремонту форсунок Common Rail проводят специалисты, которые 
                имеют высокую квалификацию, что подтверждено сертификатами.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Мы предлагаем диагностику индуктивных и пьезофорсунок, ремонт форсунок Common Rail, 
                экспресс-диагностику, а также поставляем запасные части для дизельных двигателей.
              </p>
              <div className="flex items-center mt-6">
                <Globe className="h-5 w-5 text-primary-600 mr-2" />
                <span className="text-gray-600 text-lg">
                  Сайт: <a 
                    href="https://lcv-deisel.ru" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                  >
                    lcv-deisel.ru
                  </a>
                </span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-semibold mb-6 text-gray-900">Наши ценности</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Award className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Качество</h4>
                    <p className="text-gray-600">Мы работаем только с проверенными поставщиками и гарантируем качество всей продукции</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Users className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Клиентоориентированность</h4>
                    <p className="text-gray-600">Клиент всегда в центре нашего внимания. Мы стремимся максимально удовлетворить ваши потребности</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Target className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Надежность</h4>
                    <p className="text-gray-600">Мы выполняем свои обязательства и всегда соблюдаем договоренности</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <TrendingUp className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Развитие</h4>
                    <p className="text-gray-600">Мы постоянно развиваемся, расширяем ассортимент и улучшаем сервис</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">1</div>
              <div className="text-gray-600">Офис и склад</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">13+</div>
              <div className="text-gray-600">Видов оборудования</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">Довольных клиентов</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">10+</div>
              <div className="text-gray-600">Лет на рынке</div>
            </div>
          </div>

          {/* Advantages */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Преимущества</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностическое и ремонтное оборудование от производителя</h3>
                <p className="text-gray-600">
                  Мы используем профессиональное оборудование от ведущих производителей для точной диагностики и качественного ремонта форсунок.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Сертифицированный персонал</h3>
                <p className="text-gray-600">
                  Все работы выполняют высококвалифицированные специалисты, имеющие соответствующие сертификаты и большой опыт работы.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Работа с юридическими лицами</h3>
                <p className="text-gray-600">
                  Мы работаем с автосервисами, станциями технического обслуживания и другими юридическими лицами, предоставляя полный пакет документов.
                </p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Диагностика и ремонт форсунок</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностика и ремонт форсунки Common Rail BOSCH (индуктивной)</h3>
                <p className="text-gray-600">
                  Полная диагностика и ремонт индуктивных форсунок BOSCH для систем Common Rail
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностика пьезофорсунки Common Rail BOSCH</h3>
                <p className="text-gray-600">
                  Профессиональная диагностика пьезоэлектрических форсунок BOSCH
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностика и ремонт форсунки Common Rail DELPHI (индуктивной)</h3>
                <p className="text-gray-600">
                  Диагностика и ремонт индуктивных форсунок DELPHI для систем Common Rail
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностика пьезофорсунки Common Rail VDO CONTINENTAL</h3>
                <p className="text-gray-600">
                  Диагностика пьезоэлектрических форсунок VDO CONTINENTAL
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Диагностика форсунки Common Rail DENSO</h3>
                <p className="text-gray-600">
                  Диагностика и ремонт форсунок DENSO для систем Common Rail
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Экспресс-диагностика форсунки Common Rail</h3>
                <p className="text-gray-600">
                  Быстрая диагностика форсунок Common Rail для оперативного определения неисправностей
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">ЗАПАСНЫЕ ЧАСТИ</h3>
                <p className="text-gray-600">
                  Поставка запасных частей для дизельных форсунок всех производителей
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About


