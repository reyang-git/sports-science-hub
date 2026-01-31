import Link from 'next/link';
import { getArticlesByPopularity, getPopularityScore } from '@/data/articles';

export default function Home() {
  const articles = getArticlesByPopularity();
  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-black tracking-tighter">SPORTS SCIENCE</div>
            <div className="flex gap-8 text-sm font-medium">
              <a href="#" className="hover:text-gray-400 transition-colors">ARTICLES</a>
              <a href="#" className="hover:text-gray-400 transition-colors">TOPICS</a>
              <a href="#" className="hover:text-gray-400 transition-colors">SPORTS</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4">
            <span className="text-sm font-bold tracking-wider text-red-500">MOST POPULAR</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tight">
            THE SCIENCE<br/>
            BEHIND THE<br/>
            <span className="text-red-500">GAME</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-8 font-medium">
            Discover the scientific principles that power elite athletic performance. 
            Educational content for ages 12+
          </p>
          
          {/* Sources Badge */}
          <div className="inline-flex items-center gap-2 bg-gray-900 px-4 py-2 rounded-full border border-gray-800">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span className="text-xs text-gray-400 font-medium">Based on educational science & PE curriculum</span>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="px-6 mb-16">
        <div className="max-w-7xl mx-auto">
          <Link href={`/article/${featuredArticle.id}`}>
            <div className="relative h-[500px] rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-orange-500"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="mb-4 flex gap-3">
                  <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full">#1 RANKED</span>
                  <span className="bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {featuredArticle.sport}
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg text-gray-200 mb-6 max-w-2xl">
                  {featuredArticle.summary}
                </p>
                <div className="flex items-center gap-8 text-sm">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"></path>
                    </svg>
                    {featuredArticle.viewCount.toLocaleString()} views
                  </span>
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path>
                    </svg>
                    {featuredArticle.likeCount} likes
                  </span>
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
                    </svg>
                    {featuredArticle.estimatedReadTime} min read
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Article Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Article 2 - Swimming */}
            {otherArticles[0] && (
              <Link href={`/article/${otherArticles[0].id}`}>
                <div className="bg-gray-900 rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-300 border border-gray-800">
                  <div className="relative h-64 bg-gradient-to-br from-blue-600 to-cyan-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full">#2</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-2 mb-3 flex-wrap">
                      <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded uppercase">
                        {otherArticles[0].sport}
                      </span>
                      <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-1 rounded uppercase">
                        {otherArticles[0].scienceTopic}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                      {otherArticles[0].title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {otherArticles[0].summary}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>👁️ {otherArticles[0].viewCount.toLocaleString()}</span>
                        <span>❤️ {otherArticles[0].likeCount}</span>
                      </div>
                      <span className="text-xs font-bold text-blue-400">{otherArticles[0].estimatedReadTime} MIN READ →</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Article 3 - Football */}
            {otherArticles[1] && (
              <Link href={`/article/${otherArticles[1].id}`}>
                <div className="bg-gray-900 rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-300 border border-gray-800">
                  <div className="relative h-64 bg-gradient-to-br from-green-600 to-emerald-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full">#3</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-2 mb-3 flex-wrap">
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded uppercase">
                        {otherArticles[1].sport}
                      </span>
                      <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-1 rounded uppercase">
                        {otherArticles[1].scienceTopic}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-green-400 transition-colors">
                      {otherArticles[1].title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {otherArticles[1].summary}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>👁️ {otherArticles[1].viewCount.toLocaleString()}</span>
                        <span>❤️ {otherArticles[1].likeCount}</span>
                      </div>
                      <span className="text-xs font-bold text-green-400">{otherArticles[1].estimatedReadTime} MIN READ →</span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-black mb-4">EXPLORE MORE SCIENCE</h2>
            <p className="text-xl mb-8 text-white/90">Filter by sport, topic, or difficulty level</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
                VIEW ALL ARTICLES
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-gray-900 transition-colors">
                FILTER BY SPORT
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="text-2xl font-black tracking-tighter mb-4">SPORTS SCIENCE</div>
            <p className="text-sm text-gray-500 max-w-2xl">
              This website uses general scientific knowledge from multiple educational sources, 
              including school science and PE topics. Content is written to be informative and age-appropriate.
            </p>
          </div>
          <div className="text-xs text-gray-600">
            © 2025 Sports Science Hub - Educational purposes only
          </div>
        </div>
      </footer>
    </div>
  );
}