import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Articles() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/articles')
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  return (
    <section className="pt-32 pb-24 px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex items-center gap-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary uppercase tracking-tight">Wszystkie Przemyślenia</h2>
        <div className="h-[2px] w-24 bg-accent-crimson rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...articles].reverse().map((post) => (
          <Link key={post.id} to={`/artykuly/${post.id}`} className="bg-surface-dark p-8 rounded-sm shadow-xl shadow-black/80 border border-white/5 relative group flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bg-deep via-accent-crimson to-bg-deep opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-accent-crimson bg-accent-crimson/10 px-3 py-1 rounded-sm">
                {post.category}
              </span>
              <span className="text-xs text-text-muted">{post.date}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-text-primary group-hover:text-white transition-colors mb-4 border-b border-white/5 pb-4">
              {post.title}
            </h3>
            
            <p className="text-text-muted text-sm font-light leading-relaxed flex-grow">
              {post.excerpt}
            </p>

            <div className="mt-8 text-sm font-bold uppercase tracking-widest text-accent-crimson group-hover:text-white transition-colors flex items-center gap-2">
              <span>Czytaj pełen tekst</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        ))}
        {articles.length === 0 && <p className="text-text-muted uppercase">Brak wpisów.</p>}
      </div>
    </section>
  );
}
