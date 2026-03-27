export default function Contact() {
  return (
    <section className="pt-40 pb-24 px-6 lg:px-8 max-w-3xl mx-auto min-h-[70vh] flex flex-col justify-center text-center">
      <h1 className="text-5xl md:text-6xl font-heading font-bold text-text-primary uppercase tracking-tight mb-8">
        Baza Kontaktowa
      </h1>
      <div className="w-24 h-1 bg-accent-crimson mx-auto mb-10"></div>
      
      <p className="text-text-muted text-lg font-light leading-relaxed mb-12 max-w-xl mx-auto">
        Masz pytanie dotyczące moich przemyśleń, treningu lub chcesz nawiązać współpracę? 
        Utrzymanie żelaznej dyscypliny to także wymiana odpowiednich poglądów z odpowiednimi ludźmi.
      </p>

      <div className="bg-surface-dark p-8 shadow-2xl border border-white/5 inline-block mx-auto rounded-sm group relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bg-deep via-accent-crimson to-bg-deep opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <h3 className="text-2xl font-bold text-text-primary mb-4">Napisz do mnie bezpośrednio:</h3>
        <a href="mailto:kontakt@twojadomena.pl" className="text-accent-crimson text-xl tracking-widest font-bold hover:text-white transition-colors">
          kontakt@twojadomena.pl
        </a>
      </div>
    </section>
  );
}
