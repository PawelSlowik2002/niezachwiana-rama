import { useState, useEffect } from 'react';

export default function Hero() {
  const [subtitle, setSubtitle] = useState("Wczytywanie tła...");

  useEffect(() => {
    fetch('http://localhost:3001/siteData')
      .then(res => res.json())
      .then(data => {
        if(data && data.heroSubtitle) setSubtitle(data.heroSubtitle);
      });
  }, []);

  return (
    <div id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-deep to-bg-deep/90 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-accent-crimson/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-accent-crimson font-bold tracking-[0.3em] uppercase mb-4 text-sm md:text-base animate-fade-in-up">
          Dyscyplina. Intelekt. Spokój.
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-text-primary uppercase tracking-tighter leading-none mb-8">
          Trzymając <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-text-primary to-text-muted">swoją ramę</span>
        </h1>
        
        <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 font-sans font-light leading-relaxed min-h-[60px]">
          {subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#about" className="bg-accent-crimson text-white px-8 py-4 font-bold tracking-wider uppercase text-sm hover:bg-red-700 transition-colors rounded-sm w-full sm:w-auto">
            Poznaj moją drogę
          </a>
          <a href="#minds" className="text-text-primary border-b border-text-muted hover:border-accent-crimson hover:text-accent-crimson pb-1 transition-all uppercase tracking-widest text-sm font-bold w-full sm:w-auto">
            Czytaj przemyślenia
          </a>
        </div>
      </div>
    </div>
  );
}
