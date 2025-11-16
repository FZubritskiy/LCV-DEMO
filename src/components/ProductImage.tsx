import { useState, useEffect } from 'react'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
}

// SVG заглушка для товара
const PlaceholderSVG = ({ alt }: { alt: string }) => {
  const shortAlt = alt.length > 25 ? alt.substring(0, 25) + '...' : alt
  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="400" height="300" fill="#e5e7eb" />
      <rect x="140" y="80" width="120" height="120" rx="8" fill="#d1d5db" stroke="#9ca3af" strokeWidth="2" />
      {/* Иконка форсунки */}
      <rect x="170" y="110" width="60" height="60" rx="4" fill="#9ca3af" opacity="0.3" />
      <circle cx="200" cy="140" r="12" fill="#6b7280" />
      <rect x="195" y="150" width="10" height="15" fill="#6b7280" />
      <text
        x="200"
        y="230"
        fontSize="12"
        fill="#4b5563"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="500"
      >
        {shortAlt}
      </text>
      <text
        x="200"
        y="250"
        fontSize="10"
        fill="#6b7280"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
      >
        Изображение отсутствует
      </text>
    </svg>
  )
}

function ProductImage({ src, alt, className = '' }: ProductImageProps) {
  const [imageError, setImageError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [imageSrc, setImageSrc] = useState(src)

  useEffect(() => {
    setImageSrc(src)
    setImageError(false)
    setIsLoading(true)
  }, [src])

  const handleError = () => {
    setImageError(true)
    setIsLoading(false)
  }

  const handleLoad = () => {
    setIsLoading(false)
    setImageError(false)
  }

  // Если изображение не загрузилось, показываем заглушку
  if (imageError) {
    return (
      <div className={`${className} bg-gray-200 flex items-center justify-center`}>
        <PlaceholderSVG alt={alt} />
      </div>
    )
  }

  return (
    <div className={`${className} bg-gray-200 relative overflow-hidden`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 z-10">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={imageSrc}
        alt={alt}
        className={`w-full h-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onError={handleError}
        onLoad={handleLoad}
        loading="lazy"
      />
    </div>
  )
}

export default ProductImage

