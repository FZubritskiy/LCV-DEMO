import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Package } from 'lucide-react'
import ProductImage from '../components/ProductImage'

export interface Product {
  id: number
  name: string
  article: string
  price: string
  image: string
  description: string
  images?: string[] // Дополнительные изображения для галереи
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Форсунка топливная Denso 095000-5600 (1465A041)',
    article: '095000-5600 / 1465A041 / DСRI105600',
    price: '11 000 руб/шт',
    image: '/denso_095000_5600.jpg',
    description: 'Инжектор CR восстановленный, на обмен. Протоколы испытаний, QR-code. Доступное количество - 3 шт. Применение на автомобилях Mitsubishi: L200, Pajero Sport II, Pajero II, Nativa II, L200/Triton, Challenger II, Montero II. Номер по MMC: 1465А041. Номер Denso: DСRI105600.',
},
  {
    id: 2,
    name: 'Форсунка топливная Denso 095000-5800 (6C1Q-9K546-AC)',
    article: '095000-5800 / 6C1Q-9K546-AC / DCRI105800',
    price: '8 500 руб/шт',
    image: '/denso_095000_5800.jpg',
    description: 'Инжектор CR восстановленный, на обмен. Протоколы испытаний, QR-code. Доступное количество - 2 шт. Применение: Ford Transit 2.2 TDСi, Ford Transit Tourneo 2.2 TDСi, Citroen Jumper 2.2 НDi 100, Peugeot Boxer 2.2 НDi 100. Оригинальные номера: 1980J7, 6C1Q-9K546-AB, 71724128, 71794621 и др. Номера Denso: 0950005800, 0950005801, DCRI105800.',
  },
  {
    id: 3,
    name: 'Форсунка топливная Denso 095000-5550 (33800-45700)',
    article: '095000-5550 / 33800-45700',
    price: '8 000 руб/шт',
    image: '/denso_095000_5550.jpg',
    description: 'Инжектор CR восстановленный, на обмен. Протоколы испытаний. Доступное количество - 3 шт. Применение на автомобилях Hyundai: D45, HD65, HD72, HD78, E Country. Двигатель: D4DD, D4AF Euro III. Номер Hyundai: 33800-45700, 33800-45701. Номер Denso: 095000-5550, 095000-8310, 9709500-555.',
  },
  {
    id: 4,
    name: 'Форсунка топливная Bosch 0445115069',
    article: '0445115069 / 646 070 14 87',
    price: '8 500 руб/шт',
    image: '/bosch_0445115069.jpg',
    description: 'Инжектор CR восстановленный, на обмен. Протоколы испытаний, QR-code. Доступное количество - 4 шт. Применение на автомобилях Mercedes: Sprinter, Vito, Viano. ДВС: ОМ 646. Номер по Mercedes: 646 070 14 87 / А 646 070 14 87. Взаимозаменяема с форсунками: 0445115032, 0445115033, 0445115068, 0445115073, 0445115089, 0445115090, 0986435356, 0986435389 и др.',
  },
  {
    id: 5,
    name: 'Форсунка топливная Delphi 28272472',
    article: '28272472 / A6510702387',
    price: '8 500 руб/шт',
    image: '/delphi_28272472.jpg',
    description: 'Инжектор CR б/у. Протоколы испытаний. Доступное количество - 4 шт. Применение на автомобилях Mercedes: MB W176, MB W246, MB С204, МВ W204, MB С117, МВ Х117, МВ S212, МВ W212, МВ W221, МВ Х204, МВ Х156. ДВС: ОМ 651. Номер по Mercedes: A6510702387.',
  },
  {
    id: 6,
    name: 'Форсунка топливная Delphi EMBR00002D/ 28342997',
    article: 'EMBR00002D / 28342997',
    price: '8 000 руб/шт',
    image: '/delphi_embr00002d.jpg',
    description: 'Инжектор CR б/у, на обмен. Протоколы испытаний. Доступное количество - 2 шт. Применение на автомобилях Mercedes: Sprinter, W212 / W 212, Е212 / Е 212, W204 / W 204 / С204 / C 204 / GLК / Х204. ДВС: ОМ 651. Номер по Mercedes: А6510704987 / А6510700587.',
  },
  {
    id: 7,
    name: 'Форсунка топливная Delphi EMBR00101D (EМВR00101DР)',
    article: 'EMBR00101D / 1980L3',
    price: '20 000 руб/шт',
    image: '/delphi_embr00101d.jpg',
    description: 'Инжектор CR восстановленный. Протокол испытаний. QR-code. Доступное количество - 1 шт. Применение: CITROEN 2.0HDI С4, C5, С8. FORD 2.0TDCI С-МАХ II, FОСUS III, КUGА, МОNDЕО IV, S-МАХ. FIАТ SСUDО 2.0D 2.0 D МULТIJЕТ. Оригинальные номера: 1980L3, 9686191080, 1608902180, 1681997, 1804832, 1809626, 9M5Q9F593BA, 9М5Q9F595BB.',
  },
  {
    id: 8,
    name: 'Форсунка топливная Bosch 0445120217',
    article: '0445120217',
    price: '10 000 руб/шт',
    image: '/bosch_0445120217.jpg',
    description: 'Инжектор CRIN б/у. Протоколы испытаний. Доступное количество - 2 шт. Применение на автомобилях МAN: ТGA / ТGS / ТGX / НОСL / NG / NL / SL / LIОNS CОACH / LIONS CIТY. ДВС: D2066LF. Взаимозаменяема с форсунками: 0445120061, 0445120274, 51101006064, 51101006126, 51101006138, 51101009126.',
  },
  {
    id: 9,
    name: 'Форсунка топливная Bosch 0445120019',
    article: '0445120019',
    price: '27 000 руб/шт',
    image: '/bosch_0445120019.jpg',
    description: 'Инжектор CRIN новый. Доступное количество - 1 шт. Применение на автомобилях RENAULT: Кerах 370/420, Premium Distribution, Рrеmium Lander, Premium Rоutе. ДВС: Renault DСi 11E/ DCi 11C. Взаимозаменяема с форсунками: 0445120020, 0445120084, 5010550956, 5010477874, 503135250.',
  },
]

function Products() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.article.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Каталог готовых изделий</h1>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Поиск по названию, артикулу или описанию..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-gray-600 mb-4">
          Найдено изделий: {filteredProducts.length}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer block"
              >
                <div className="h-48 overflow-hidden">
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 flex-1">
                      {product.name}
                    </h3>
                  </div>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Артикул:</span> {product.article}
                    </p>
                    <p className="text-lg font-bold text-gray-900">
                      <span className="font-medium">Цена:</span> {product.price}
                    </p>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {product.description}
                  </p>
                  <div className="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 pointer-events-none">
                    <Package className="h-4 w-4" />
                    Подробнее
                </div>
              </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">Изделия не найдены</p>
            <p className="text-gray-500 mt-2">
              Попробуйте изменить параметры поиска
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products



