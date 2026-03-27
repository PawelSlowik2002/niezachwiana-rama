import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Article() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3001/articles/${id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="pt-40 text-center min-h-screen text-text-muted">Szukanie w zasobach...</div>;
  }

  if (!article || Object.keys(article).length === 0) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <h1 className="text-4xl text-text-primary font-bold">404</h1>
        <p className="text-text-muted mt-4">Taka refleksja nigdy tu nie trafiła.</p>
        <Link to="/artykuly" className="text-accent-crimson mt-8 inline-block font-bold">Wróć do archiwum</Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-24 px-6 lg:px-8 max-w-3xl mx-auto min-h-screen">
      <Link to="/artykuly" className="text-text-muted hover:text-accent-crimson transition-colors uppercase tracking-widest text-xs font-bold mb-12 inline-flex items-center gap-2">
        <span>←</span> Wróć do spisu
      </Link>
      
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-crimson">
            {article.category}
          </span>
          <span className="w-1.5 h-1.5 bg-surface-dark rounded-full"></span>
          <span className="text-sm text-text-muted">{article.date}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary uppercase tracking-tight leading-tight">
          {article.title}
        </h1>
      </header>

      <div className="prose prose-invert prose-lg max-w-none text-text-muted prose-headings:font-heading prose-headings:text-text-primary prose-a:text-accent-crimson font-light">
        {article.content ? article.content.split('\\n').map((paragraph, index) => {
          if (!paragraph.trim()) return <br key={index} />;
          return <p key={index} className="mb-6 leading-relaxed bg-black/0">{paragraph}</p>;
        }) : <p>Brak treści.</p>}
      </div>
      
      <footer className="mt-20 pt-10 border-t border-surface-dark">
        <div className="flex justify-between items-center">
            <p className="text-text-primary font-bold tracking-widest uppercase text-sm">Trzymając Ramę</p>
            <p className="text-text-muted text-sm">Design Intelektualny</p>
        </div>
      </footer>
    </article>
  );
}
