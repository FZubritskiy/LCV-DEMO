import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Package, CheckCircle, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { products } from './Products'
import ProductImage from '../components/ProductImage'

function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = products.find((item) => item.id === parseInt(id || '0'))
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  
  // Все изображения товара (основное + дополнительные)
  const allImages = product ? [product.image, ...(product.images || [])] : []

  if (!product) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h1>
            <Link
              to="/products"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Вернуться к каталогу
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Парсинг описания для извлечения характеристик
  const parseDescription = (desc: string) => {
    const characteristics: { [key: string]: string } = {}
    
    // Доступное количество
    const quantityMatch = desc.match(/Доступное количество\s*-\s*(\d+\s*шт)/i)
    if (quantityMatch) {
      characteristics['Доступное количество'] = quantityMatch[1]
    }
    
    // Применение
    const applicationMatch = desc.match(/Применение(?:\s+на\s+автомобилях)?[:\s]+([^.]+)/i)
    if (applicationMatch) {
      characteristics['Применение'] = applicationMatch[1].trim()
    }
    
    // Двигатель (ДВС)
    const engineMatch = desc.match(/ДВС:\s*([^.]+)/i)
    if (engineMatch) {
      characteristics['Двигатель'] = engineMatch[1].trim()
    }
    
    // Номер по Mercedes/Mitsubishi/Hyundai
    const mercedesMatch = desc.match(/Номер\s+по\s+Mercedes:\s*([^.]+)/i)
    if (mercedesMatch) {
      characteristics['Оригинальный номер (Mercedes)'] = mercedesMatch[1].trim()
    }
    
    const mitsubishiMatch = desc.match(/Номер\s+по\s+MMC:\s*([^.]+)/i)
    if (mitsubishiMatch) {
      characteristics['Оригинальный номер (MMC)'] = mitsubishiMatch[1].trim()
    }
    
    const hyundaiMatch = desc.match(/Номер\s+Hyundai:\s*([^.]+)/i)
    if (hyundaiMatch) {
      characteristics['Оригинальный номер (Hyundai)'] = hyundaiMatch[1].trim()
    }
    
    // Номер Denso
    const densoMatch = desc.match(/Номер\s+Denso[:\s]+([^.]+)/i)
    if (densoMatch) {
      characteristics['Номер Denso'] = densoMatch[1].trim()
    }
    
    // Взаимозаменяемость
    const interchangeMatch = desc.match(/Взаимозаменяема\s+с\s+форсунками[:\s]+([^.]+)/i)
    if (interchangeMatch) {
      characteristics['Взаимозаменяемость'] = interchangeMatch[1].trim()
    }
    
    // Оригинальные номера
    const originalNumbersMatch = desc.match(/Оригинальные?\s+номера?[:\s]+([^.]+)/i)
    if (originalNumbersMatch) {
      characteristics['Оригинальные номера'] = originalNumbersMatch[1].trim()
    }
    
    // Тип инжектора
    if (desc.includes('восстановленный')) {
      characteristics['Тип'] = 'Восстановленный'
    } else if (desc.includes('б/у')) {
      characteristics['Тип'] = 'Б/у'
    } else if (desc.includes('новый')) {
      characteristics['Тип'] = 'Новый'
    }
    
    // Протоколы
    if (desc.includes('Протоколы испытаний')) {
      characteristics['Документация'] = 'Протоколы испытаний'
    }
    if (desc.includes('QR-code')) {
      characteristics['QR-code'] = 'Да'
    }
    
    return characteristics
  }

  const characteristics = parseDescription(product.description)

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Вернуться к каталогу
        </Link>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Изображение и галерея */}
            <div className="space-y-4">
              {/* Главное изображение */}
              <div 
                className="h-96 lg:h-[500px] overflow-hidden rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setIsLightboxOpen(true)}
              >
                <ProductImage
                  src={allImages[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-full"
                />
              </div>
              
              {/* Миниатюры (если есть дополнительные изображения) */}
              {allImages.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {allImages.map((img, index) => (
                    <div
                      key={index}
                      className={`h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                        selectedImageIndex === index
                          ? 'border-gray-600 ring-2 ring-gray-300'
                          : 'border-transparent hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedImageIndex(index)}
                    >
                      <ProductImage
                        src={img}
                        alt={`${product.name} - изображение ${index + 1}`}
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Информация о товаре */}
            <div className="p-8">
              <h1 className="text-3xl font-bold mb-4 text-gray-900">{product.name}</h1>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Артикул</p>
                  <p className="text-lg font-semibold text-gray-900">{product.article}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Цена</p>
                  <p className="text-3xl font-bold text-primary-600">{product.price}</p>
                </div>
              </div>

              {/* Характеристики */}
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-900">Характеристики</h2>
                <div className="space-y-3">
                  {Object.entries(characteristics).map(([key, value]) => (
                    <div key={key} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">{key}:</p>
                        <p className="text-gray-600">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Полное описание */}
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-900">Описание</h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description.split('\n').map((paragraph, index) => {
                    // Проверяем, является ли строка ссылкой на изображение
                    // Формат: [IMAGE:/path/to/image.jpg] или [IMG:/path/to/image.jpg]
                    const imageMatch = paragraph.match(/\[(?:IMAGE|IMG):([^\]]+)\]/i)
                    if (imageMatch) {
                      const imagePath = imageMatch[1].trim()
                      return (
                        <div key={index} className="my-4">
                          <ProductImage
                            src={imagePath}
                            alt={`${product.name} - описание ${index + 1}`}
                            className="w-full max-w-2xl mx-auto rounded-lg shadow-md"
                          />
                        </div>
                      )
                    }
                    // Обычный текст
                    return paragraph ? (
                      <p key={index} className="mb-3">
                        {paragraph}
                      </p>
                    ) : (
                      <br key={index} />
                    )
                  })}
                </div>
              </div>

              {/* Кнопка заказа */}
              <Link
                to="/contact"
                className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
              >
                <Package className="h-5 w-5" />
                Заказать товар
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox для просмотра изображений */}
      {isLightboxOpen && allImages.length > 0 && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <X className="h-8 w-8" />
          </button>
          
          {allImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : allImages.length - 1))
                }}
                className="absolute left-4 text-white hover:text-gray-300 transition-colors z-10 bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImageIndex((prev) => (prev < allImages.length - 1 ? prev + 1 : 0))
                }}
                className="absolute right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black bg-opacity-50 rounded-full p-2"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </>
          )}
          
          <div className="max-w-5xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <ProductImage
              src={allImages[selectedImageIndex]}
              alt={`${product.name} - изображение ${selectedImageIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
            />
            {allImages.length > 1 && (
              <div className="text-white text-center mt-4">
                Изображение {selectedImageIndex + 1} из {allImages.length}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail

