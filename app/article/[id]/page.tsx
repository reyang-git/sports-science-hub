import Link from 'next/link';
import { articles } from '@/data/articles';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArticlePage(props: PageProps) {
  const params = await props.params;
  const article = articles.find(a => a.id === params.id);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter(a => a.id !== article.id && 
            (a.sport === article.sport || a.scienceTopic === article.scienceTopic))
    .slice(0, 2);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-black tracking-tighter hover:text-gray-400 transition-colors">
              SPORTS SCIENCE
            </Link>
            <Link href="/" className="text-sm font-medium hover:text-gray-400 transition-colors">
              ← BACK TO ARTICLES
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3 mb-6 flex-wrap">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
              {article.sport}
            </span>
            <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/30 uppercase">
              {article.scienceTopic}
            </span>
            <span className="bg-gray-800 text-gray-300 text-xs font-bold px-3 py-1 rounded-full">
              {article.difficulty}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-8 text-sm text-gray-400 mb-8">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"></path>
              </svg>
              {article.viewCount.toLocaleString()} views
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path>
              </svg>
              {article.likeCount} likes
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
              </svg>
              {article.estimatedReadTime} min read
            </span>
          </div>

          {/* Interaction Buttons */}
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path>
              </svg>
              LIKE ({article.likeCount})
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-full font-bold hover:bg-gray-700 transition-colors border border-gray-700">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
              SAVE
            </button>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        
        {/* What You'll Learn */}
        <section className="mb-12 bg-gradient-to-br from-blue-900/30 to-purple-900/30 p-8 rounded-2xl border border-blue-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl">
              📚
            </div>
            <h2 className="text-3xl font-black">WHAT YOU&apos;LL LEARN</h2>
          </div>
          <ul className="space-y-3">
            {article.content.whatYoullLearn.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <span className="text-gray-300 text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* The Science Explained */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-2xl">
              🔬
            </div>
            <h2 className="text-3xl font-black">THE SCIENCE EXPLAINED</h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed">
            {article.content.scienceExplained}
          </p>
        </section>

        {/* Sport in Action */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl">
              ⚡
            </div>
            <h2 className="text-3xl font-black">SPORT IN ACTION</h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed">
            {article.content.sportInAction}
          </p>
        </section>

        {/* Try It Yourself */}
        <section className="mb-12 bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-8 rounded-2xl border border-green-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl">
              🧪
            </div>
            <h2 className="text-3xl font-black">TRY IT YOURSELF</h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed">
            {article.content.tryItYourself}
          </p>
        </section>

        {/* Quick Fact */}
        <section className="mb-12 bg-gradient-to-r from-orange-500/20 to-red-500/20 p-8 rounded-2xl border-l-4 border-orange-500">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h2 className="text-2xl font-black mb-3">QUICK FACT</h2>
              <p className="text-gray-300 text-lg">
                {article.content.quickFact}
              </p>
            </div>
          </div>
        </section>

        {/* Key Idea */}
        <section className="mb-12 bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-8 rounded-2xl border border-purple-500/20">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🎯</div>
            <div>
              <h2 className="text-2xl font-black mb-3">KEY IDEA TO REMEMBER</h2>
              <p className="text-white text-xl font-bold">
                {article.content.keyIdea}
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="px-6 pb-20 bg-gray-900">
          <div className="max-w-7xl mx-auto pt-16">
            <h2 className="text-4xl font-black mb-8 tracking-tight">RELATED ARTICLES</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedArticles.map((related, index) => {
                const gradients = ['from-blue-600 to-cyan-500', 'from-green-600 to-emerald-500'];
                const gradient = gradients[index % gradients.length];
                
                return (
                  <Link key={related.id} href={`/article/${related.id}`}>
                    <div className="bg-black rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 border border-gray-800">
                      <div className={`h-48 bg-gradient-to-br ${gradient}`}></div>
                      <div className="p-6">
                        <div className="flex gap-2 mb-3">
                          <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded uppercase">
                            {related.sport}
                          </span>
                        </div>
                        <h3 className="font-black text-2xl text-white mb-2">
                          {related.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                          {related.summary}
                        </p>
                        <div className="flex gap-4 text-xs text-gray-500">
                          <span>{related.estimatedReadTime} min read</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-12 bg-black">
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