import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'rama2026') {
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-surface-dark p-10 max-w-md w-full border border-accent-crimson/20 shadow-2xl shadow-black/80">
        <h2 className="text-3xl font-heading text-text-primary uppercase tracking-widest font-bold text-center mb-2">Dostęp Specjalny</h2>
        <p className="text-text-muted text-center text-sm mb-8">Wpisz hasło operacyjne (rama2026)</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              placeholder="Hasło autoryzacyjne..."
              className="w-full bg-bg-deep border border-white/10 p-3 text-white focus:outline-none focus:border-accent-crimson transition-colors"
            />
            {error && <p className="text-red-500 text-xs mt-2 uppercase tracking-wide font-bold">Odmowa dostępu.</p>}
          </div>
          <button type="submit" className="w-full bg-accent-crimson text-white font-bold uppercase tracking-widest py-3 hover:bg-red-700 transition-colors">
            Zaloguj do bazy
          </button>
        </form>
      </div>
    </div>
  );
}
