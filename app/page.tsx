import Link from 'next/link';
import { getArticlesByPopularity, getPopularityScore } from '@/data/articles';

export default function Home() {
  const articles = getArticlesByPopularity();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-blue-600">
            Most Popular Sports Science Articles
          </h1>
          <p className="mt-2 text-gray-600">
            Learn about the science behind your favourite sports - explained for ages 12+
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Sources Disclaimer */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8">
          <p className="text-sm text-gray-700">
            <strong>Sources:</strong> This website uses general scientific knowledge from multiple 
            educational sources, including school science and PE topics. Content is written to be 
            informative and age-appropriate.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article 
              key={article.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
            >
              {/* Rank Badge */}
              <div className="flex items-start justify-between mb-3">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  #{index + 1}
                </span>
                <span className="text-sm text-gray-500">
                  {article.estimatedReadTime} min read
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {article.title}
              </h2>

              {/* Tags */}
              <div className="flex gap-2 mb-3">
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                  {article.sport}
                </span>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                  {article.scienceTopic}
                </span>
              </div>

              {/* Summary */}
              <p className="text-gray-600 text-sm mb-4">
                {article.summary}
              </p>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>👁️ {article.viewCount.toLocaleString()} views</span>
                <span>❤️ {article.likeCount} likes</span>
              </div>

              {/* Popularity Score */}
              <div className="mb-4 pb-4 border-b">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Popularity Score</span>
                  <span className="font-bold text-blue-600">
                    {Math.round(getPopularityScore(article))}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ 
                      width: `${(getPopularityScore(article) / 1500) * 100}%` 
                    }}
                  />
                </div>
              </div>

              {/* Read Button */}
              <Link 
                href={`/article/${article.id}`}
                className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 mt-16 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>
            This website uses general scientific knowledge from multiple educational sources, 
            including school science and PE topics. Content is written to be informative and age-appropriate.
          </p>
          <p className="mt-2">
            © 2025 Sports Science Hub - Educational purposes only
          </p>
        </div>
      </footer>
    </div>
  );
}