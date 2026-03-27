import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 left-0 bg-surface-dark/80 backdrop-blur-md border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex-shrink-0 font-heading text-2xl font-bold tracking-wider uppercase">
            <span className="text-text-primary">Niezachwiana </span>
            <span className="text-accent-crimson">Rama</span>
          </Link>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="text-text-primary hover:text-accent-crimson transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wide">
                Start
              </Link>
              <Link to="/artykuly" className="text-text-muted hover:text-text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wide">
                Przemyślenia
              </Link>
              <a href="/#about" className="text-text-muted hover:text-text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wide">
                O Mnie
              </a>
              <Link to="/kontakt" className="border border-accent-crimson text-accent-crimson hover:bg-accent-crimson hover:text-white transition-all px-6 py-2 rounded-sm text-sm font-bold uppercase tracking-wide">
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
