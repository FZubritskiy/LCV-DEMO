import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ЛСВ-ТРАНС</h3>
            <p className="text-gray-400">
              Ремонт форсунок. Диагностика и ремонт форсунок Common Rail. Запасные части для дизельных двигателей.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Навигация</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Главная</Link>
              </li>
              <li>
                <Link to="/catalog" className="hover:text-white transition-colors">Услуги</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Каталог готовых изделий</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">О компании</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Контакты</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Контакты</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                <span>г. Краснодар, ул. Стадионная, 57</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>+7 918 224-03-72</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 flex-shrink-0" />
                <span>lcv-trans@yandex.ru</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2024 ЛСВ-ТРАНС Ремонт форсунок. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer


