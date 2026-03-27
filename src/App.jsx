import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Articles from './pages/Articles';
import Article from './pages/Article';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-deep font-sans selection:bg-accent-crimson selection:text-white pb-32">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artykuly" element={<Articles />} />
          <Route path="/artykuly/:id" element={<Article />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
