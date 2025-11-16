export interface NewsItem {
  id: number
  title: string
  date: string
  excerpt: string
  content: string
  category: string
  image: string
}

export const newsItems: NewsItem[] = []

function News() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Новости и обновления</h1>
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">Новости пока отсутствуют</p>
        </div>
      </div>
    </div>
  )
}

export default News
