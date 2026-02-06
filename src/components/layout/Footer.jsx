export default function Footer() {
  return (
    <footer className="bg-luxury-dark border-t border-gold/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-xl text-gold mb-4">TimeTravel Agency</h3>
            <p className="text-cream/60 text-sm leading-relaxed">
              Votre agence de voyage temporel de luxe. Explorez les époques les plus
              fascinantes de l'histoire avec style et sécurité.
            </p>
          </div>
          <div>
            <h4 className="text-cream font-semibold mb-4 text-sm uppercase tracking-widest">
              Destinations
            </h4>
            <ul className="space-y-2 text-cream/60 text-sm">
              <li><a href="#destinations" className="hover:text-gold transition-colors">Paris 1889</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Crétacé -65M</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Florence 1504</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-cream font-semibold mb-4 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-2 text-cream/60 text-sm">
              <li>contact@timetravel.agency</li>
              <li>+33 1 00 00 00 00</li>
              <li>42 Rue du Temps, Paris</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gold/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-xs">
            &copy; 2025 TimeTravel Agency — Projet pédagogique M1/M2 Digital & IA
          </p>
          <p className="text-cream/40 text-xs">
            Réalisé par Giordana & Alexandre
          </p>
        </div>
      </div>
    </footer>
  )
}
