import { Link } from 'react-router-dom'
import { Package, Building2, TrendingUp, Shield } from 'lucide-react'

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-700 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              ЛСВ-ТРАНС Ремонт форсунок
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Диагностика и ремонт форсунок Common Rail
            </p>
            <p className="text-lg mb-10 text-gray-200 max-w-3xl mx-auto">
              ООО "ЛСВ-Транс" специализируется на диагностике и ремонте форсунок Common Rail 
              всех производителей: BOSCH, DELPHI, DENSO, VDO CONTINENTAL.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/catalog"
                className="bg-white text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Наши услуги
              </Link>
              <Link
                to="/contact"
                className="bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors border-2 border-white"
              >
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Наши преимущества
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <Package className="h-12 w-12 text-gray-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Диагностическое и ремонтное оборудование от производителя</h3>
              <p className="text-gray-600">
                Профессиональное оборудование для точной диагностики и качественного ремонта форсунок
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <Building2 className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Сертифицированный персонал</h3>
              <p className="text-gray-600">
                Высококвалифицированные специалисты с подтвержденными сертификатами
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <TrendingUp className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Работа с юридическими лицами</h3>
              <p className="text-gray-600">
                Полный пакет документов для автосервисов и станций технического обслуживания
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Все виды форсунок</h3>
              <p className="text-gray-600">
                BOSCH, DELPHI, DENSO, VDO - индуктивные и пьезофорсунки
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                О компании
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                ООО «ЛСВ-Транс» производит диагностику и ремонт дизельных форсунок (инжекторов) для 
                легковых и грузовых автомобилей, микроавтобусов, тракторов и спецтехники как оснащенных 
                системой впрыска Common Rail таких производителей как BOSCH, DELPHI, DENSO, VDO, так и 
                классическими системами впрыска.
              </p>
              <p className="text-gray-600 mb-4 text-lg">
                Все работы по диагностике и ремонту форсунок Common Rail проводят специалисты, которые 
                имеют высокую квалификацию, что подтверждено сертификатами.
              </p>
              <Link
                to="/about"
                className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Узнать больше
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden h-96 shadow-lg">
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
      </section>
    </div>
  )
}

export default Home


