import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [siteData, setSiteData] = useState({});
  const [activeTab, setActiveTab] = useState('articles'); // 'articles' | 'siteData'
  
  // Stan formularza artykułu
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({ id: '', title: '', date: '', category: '', excerpt: '', content: '' });

  // Stan formularza siteData
  const [siteFormData, setSiteFormData] = useState({});

  useEffect(() => {
    if (sessionStorage.getItem('isAdmin') !== 'true') {
      navigate('/admin/login');
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    const resA = await fetch('http://localhost:3001/articles');
    setArticles(await resA.json());
    const resS = await fetch('http://localhost:3001/siteData');
    const dataS = await resS.json();
    setSiteData(dataS);
    setSiteFormData(dataS);
  };

  const saveSiteData = async () => {
    await fetch('http://localhost:3001/siteData', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(siteFormData)
    });
    alert('Zapisano ustawienia strony!');
    fetchData();
  };

  const handleArticleSave = async (e) => {
    e.preventDefault();
    const method = editingArticle ? 'PUT' : 'POST';
    const url = editingArticle 
      ? `http://localhost:3001/articles/${editingArticle.id}` 
      : 'http://localhost:3001/articles';

    // Generowanie slug'a z tytułu jeśli to nowy post
    const payload = { ...formData };
    if (!editingArticle) {
      payload.id = formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      payload.date = new Date().toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    setEditingArticle(null);
    setFormData({ id: '', title: '', date: '', category: '', excerpt: '', content: '' });
    fetchData();
  };

  const deleteArticle = async (id) => {
    if(!confirm('Na pewno usunąć?')) return;
    await fetch(`http://localhost:3001/articles/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const openEditor = (article) => {
    if(article) {
      setEditingArticle(article);
      setFormData(article);
    } else {
      setEditingArticle(null);
      setFormData({ id: '', title: '', category: '', excerpt: '', content: '' });
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-heading text-accent-crimson font-bold uppercase">Centrum Dowodzenia</h1>
        <button onClick={() => { sessionStorage.removeItem('isAdmin'); navigate('/'); }} className="text-text-muted hover:text-white px-4 py-2 border border-white/5">
          Wyloguj (Powrót)
        </button>
      </div>

      <div className="flex gap-4 mb-8 border-b border-surface-dark pb-4">
        <button onClick={() => setActiveTab('articles')} className={`uppercase font-bold tracking-widest text-sm ${activeTab === 'articles' ? 'text-accent-crimson' : 'text-text-muted'}`}>
          Artykuły
        </button>
        <button onClick={() => setActiveTab('siteData')} className={`uppercase font-bold tracking-widest text-sm ${activeTab === 'siteData' ? 'text-accent-crimson' : 'text-text-muted'}`}>
          Baza tekstów wizytówki
        </button>
      </div>

      {activeTab === 'siteData' && (
        <div className="bg-surface-dark p-6 shadow-xl border border-white/5 space-y-6">
          <h2 className="text-xl text-white font-bold mb-4">Ustawienia opisów na witrynie głównej</h2>
          <div>
            <label className="block text-text-muted text-sm mb-2 uppercase">Podtytuł sekcji Hero</label>
            <textarea className="w-full bg-bg-deep border border-white/10 p-3 text-white h-24" value={siteFormData.heroSubtitle || ''} onChange={e => setSiteFormData({...siteFormData, heroSubtitle: e.target.value})} />
          </div>
          <div>
            <label className="block text-text-muted text-sm mb-2 uppercase">Tekst "O Mnie" - Akapit 1</label>
            <textarea className="w-full bg-bg-deep border border-white/10 p-3 text-white h-24" value={siteFormData.aboutPara1 || ''} onChange={e => setSiteFormData({...siteFormData, aboutPara1: e.target.value})} />
          </div>
          <div>
            <label className="block text-text-muted text-sm mb-2 uppercase">Tekst "O Mnie" - Akapit 2</label>
            <textarea className="w-full bg-bg-deep border border-white/10 p-3 text-white h-24" value={siteFormData.aboutPara2 || ''} onChange={e => setSiteFormData({...siteFormData, aboutPara2: e.target.value})} />
          </div>
          <button onClick={saveSiteData} className="bg-accent-crimson text-white px-6 py-2 uppercase tracking-widest font-bold text-sm">Zapisz ustawienia tła</button>
        </div>
      )}

      {activeTab === 'articles' && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl text-white font-bold">Twoja Baza Wpisów</h2>
              <button onClick={() => openEditor()} className="bg-accent-crimson text-white px-4 py-1 text-xs uppercase tracking-widest font-bold">Nowy Wpis</button>
            </div>
            {articles.map(a => (
              <div key={a.id} className="bg-surface-dark p-4 border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">{a.title}</h4>
                  <p className="text-text-muted text-xs">{a.category} • {a.date}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEditor(a)} className="text-blue-400 hover:text-white px-2 py-1 text-xs uppercase font-bold border border-blue-400/30">Edytuj</button>
                  <button onClick={() => deleteArticle(a.id)} className="text-red-500 hover:text-white px-2 py-1 text-xs uppercase font-bold border border-red-500/30">Usuń</button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-dark p-6 border border-white/5">
            <h2 className="text-xl text-white font-bold mb-6">{editingArticle ? 'Edycja wpisu' : 'Nowy Wpis'}</h2>
            <form onSubmit={handleArticleSave} className="space-y-4">
              <div>
                <label className="block text-text-muted text-xs mb-1 uppercase tracking-widest">Tytuł</label>
                <input required className="w-full bg-bg-deep border border-white/10 p-2 text-white" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-text-muted text-xs mb-1 uppercase tracking-widest">Kategoria</label>
                <input required className="w-full bg-bg-deep border border-white/10 p-2 text-white" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
              </div>
              <div>
                <label className="block text-text-muted text-xs mb-1 uppercase tracking-widest">Krótka zajawka (Excerpt)</label>
                <textarea required className="w-full bg-bg-deep border border-white/10 p-2 text-white h-16" value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} />
              </div>
              <div>
                <label className="block text-text-muted text-xs mb-1 uppercase tracking-widest">Pełna treść (Używany prosty Enter do akapitów)</label>
                <textarea required className="w-full bg-bg-deep border border-white/10 p-2 text-white h-48" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} />
              </div>
              <button type="submit" className="w-full bg-accent-crimson text-white py-3 uppercase tracking-widest font-bold text-sm">
                Zapisz Artykuł
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
