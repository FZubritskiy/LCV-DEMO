import { useParams, Link } from 'react-router-dom'
import { Calendar, ArrowLeft } from 'lucide-react'
import { newsItems } from './News'

function NewsDetail() {
  const { id } = useParams<{ id: string }>()
  const newsItem = newsItems.find((item) => item.id === parseInt(id || '0'))

  if (!newsItem) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Новость не найдена</h1>
            <Link
              to="/news"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Вернуться к списку новостей
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/news"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Вернуться к новостям
        </Link>

        <article className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="h-96 overflow-hidden">
            <img
              src={newsItem.image}
              alt={newsItem.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  newsItem.category === 'Акции'
                    ? 'bg-blue-100 text-blue-800'
                    : newsItem.category === 'Новости'
                    ? 'bg-blue-100 text-blue-800'
                    : newsItem.category === 'Обновления'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {newsItem.category}
              </span>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="h-4 w-4 mr-1" />
                {formatDate(newsItem.date)}
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-6 text-gray-900">{newsItem.title}</h1>
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {newsItem.content}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default NewsDetail

