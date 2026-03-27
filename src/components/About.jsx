import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const [articles, setArticles] = useState([]);
  const [aboutPara1, setAboutPara1] = useState("Ładowanie modułu mentalnego...");
  const [aboutPara2, setAboutPara2] = useState("");

  useEffect(() => {
    fetch('http://localhost:3001/articles')
      .then(res => res.json())
      .then(data => setArticles(data));

    fetch('http://localhost:3001/siteData')
      .then(res => res.json())
      .then(data => {
        if(data && data.aboutPara1) {
          setAboutPara1(data.aboutPara1);
          setAboutPara2(data.aboutPara2);
        }
      });
  }, []);

  const recentPosts = [...articles].reverse().slice(0, 3);

  return (
    <section id="about" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-16 relative">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-primary uppercase tracking-tight">O Mnie</h2>
        <div className="h-[2px] w-24 bg-accent-crimson rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8 text-text-muted text-lg font-light leading-relaxed">
          <p>{aboutPara1}</p>
          <p>{aboutPara2}</p>

          <div className="pt-8 grid grid-cols-2 gap-6 border-t border-surface-dark mt-10">
             <div>
                <h4 className="text-accent-crimson font-bold uppercase tracking-wider text-sm mb-2">Trening</h4>
                <p className="text-sm">Boks, siłownia, budowanie silnego i zwartego fundamentu.</p>
             </div>
             <div>
                <h4 className="text-accent-crimson font-bold uppercase tracking-wider text-sm mb-2">Intelekt</h4>
                <p className="text-sm">Studia, analiza stoicyzmu w praktyce dnia powszedniego.</p>
             </div>
          </div>
        </div>

        <div id="minds" className="bg-surface-dark p-8 rounded-sm shadow-2xl shadow-black/50 border border-white/5 relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bg-deep via-accent-crimson to-bg-deep opacity-50 group-hover:opacity-100 transition-opacity"></div>
          
          <h3 className="text-2xl font-heading font-bold text-text-primary uppercase tracking-wide mb-8">
            Najnowsze Zapiski
          </h3>

          <div className="space-y-6">
            {recentPosts.map((post) => (
              <Link key={post.id} to={`/artykuly/${post.id}`} className="block group/post cursor-pointer border-b border-white/5 pb-6 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent-crimson">
                    {post.category}
                  </span>
                  <span className="text-xs text-text-muted">{post.date}</span>
                </div>
                <h4 className="text-xl font-bold text-text-primary group-hover/post:text-accent-crimson transition-colors">
                  {post.title}
                </h4>
              </Link>
            ))}
            {recentPosts.length === 0 && <p className="text-sm text-text-muted uppercase">Brak bazy zapisków.</p>}
          </div>

          <Link to="/artykuly" className="block text-center mt-10 w-full border border-text-muted text-text-primary hover:bg-white hover:text-black transition-all py-3 font-bold uppercase tracking-widest text-sm">
            Wszystkie artykuły
          </Link>
        </div>
      </div>
    </section>
  );
}
