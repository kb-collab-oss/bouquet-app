import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  { img: '/images/b1.jpg', title: 'Bouquet du moment', text: 'Roses rouges et gypsophile' },
  { img: '/images/b2.jpg', title: 'Bouquet printanier', text: 'Lys blancs et tulipes' },
  { img: '/images/b1.jpg', title: 'Création florale',   text: 'Composé par nos fleuristes' },
  { img: '/images/b2.jpg', title: 'Livraison à domicile', text: 'À l’adresse de votre choix' }
];

const cards = [
  {
    title: 'Bouquet Romantique',
    text: 'Roses rouges et fleurs blanches pour les grandes occasions.',
    footer: 'À partir de 25 €'
  },
  {
    title: 'Bouquet Printanier',
    text: 'Lys et tulipes aux couleurs douces du printemps.',
    footer: 'À partir de 30 €'
  },
  {
    title: 'Bouquet Mariage',
    text: 'Composition sur mesure pour les mariés et leurs invités.',
    footer: 'Sur devis'
  },
  {
    title: 'Bouquet Express',
    text: 'Livré en moins de 2 heures dans votre ville.',
    footer: 'Livraison rapide'
  }
];

export default function HomeTailwind() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bouquetsOpen, setBouquetsOpen] = useState(false);
  const [compteOpen, setCompteOpen] = useState(false);

  // Auto-advance carousel every 4s
  useEffect(() => {
    const id = setInterval(() => {
      setSlide(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const prevSlide = () => setSlide(s => (s - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlide(s => (s + 1) % slides.length);

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      {/* Fixed Tailwind navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Spinner warning as brand */}
          <Link to="/home-tailwind" className="flex items-center">
            <span
              className="inline-block w-6 h-6 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"
              aria-label="Chargement"
            />
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-700 focus:outline-none"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop menu */}
          <ul className="hidden lg:flex items-center gap-6">
            <li>
              <Link to="/home-tailwind" className="hover:text-blue-200 font-medium">Accueil</Link>
            </li>

            {/* Dropdown 1: Bouquets */}
            <li className="relative">
              <button
                onClick={() => { setBouquetsOpen(v => !v); setCompteOpen(false); }}
                className="inline-flex items-center gap-1 hover:text-blue-200 font-medium"
              >
                Bouquets
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {bouquetsOpen && (
                <ul className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 py-2">
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/bouquets">Tous les bouquets</Link></li>
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/bouquets">Romantiques</Link></li>
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/bouquets">Printaniers</Link></li>
                </ul>
              )}
            </li>

            {/* Dropdown 2: Mon Compte */}
            <li className="relative">
              <button
                onClick={() => { setCompteOpen(v => !v); setBouquetsOpen(false); }}
                className="inline-flex items-center gap-1 hover:text-blue-200 font-medium"
              >
                Mon Compte
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {compteOpen && (
                <ul className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 py-2">
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/login">Se connecter</Link></li>
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/panier">Panier</Link></li>
                  <li><Link className="block px-4 py-2 hover:bg-gray-100" to="/mes-achats">Mes achats</Link></li>
                </ul>
              )}
            </li>
          </ul>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-blue-700 px-4 pb-4 space-y-2">
            <Link to="/home-tailwind" className="block py-2">Accueil</Link>
            <div>
              <button onClick={() => setBouquetsOpen(v => !v)} className="w-full text-left py-2 flex justify-between">
                <span>Bouquets</span><span>▾</span>
              </button>
              {bouquetsOpen && (
                <div className="pl-4 space-y-1 text-blue-100">
                  <Link to="/bouquets" className="block py-1">Tous les bouquets</Link>
                  <Link to="/bouquets" className="block py-1">Romantiques</Link>
                  <Link to="/bouquets" className="block py-1">Printaniers</Link>
                </div>
              )}
            </div>
            <div>
              <button onClick={() => setCompteOpen(v => !v)} className="w-full text-left py-2 flex justify-between">
                <span>Mon Compte</span><span>▾</span>
              </button>
              {compteOpen && (
                <div className="pl-4 space-y-1 text-blue-100">
                  <Link to="/login" className="block py-1">Se connecter</Link>
                  <Link to="/panier" className="block py-1">Panier</Link>
                  <Link to="/mes-achats" className="block py-1">Mes achats</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow-1 pt-16">
        {/* Tailwind carousel / slider */}
        <section className="relative h-[420px] overflow-hidden">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-x-0 bottom-10 text-center text-white px-4">
                <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">{s.title}</h2>
                <p className="text-lg md:text-xl drop-shadow-md mt-2">{s.text}</p>
              </div>
            </div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center"
            aria-label="Précédent"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center"
            aria-label="Suivant"
          >
            ›
          </button>

          <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === slide ? 'bg-white' : 'bg-white/50'
                }`}
                aria-label={`Aller au slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* 4 responsive Tailwind cards with header / body / footer */}
        <section className="max-w-7xl mx-auto px-4 mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((c, i) => (
              <article key={i} className="flex flex-col bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
                <header className="bg-gray-50 px-4 py-3 font-semibold border-b border-gray-200">
                  {c.title}
                </header>
                <div className="px-4 py-4 flex-1 text-gray-700 text-sm">
                  {c.text}
                </div>
                <footer className="bg-gray-50 px-4 py-3 text-xs text-gray-500 border-t border-gray-200">
                  {c.footer}
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* Jumbotron in Tailwind — note rounded-3xl (TP utility example) + shadow-xl */}
        <section className="max-w-7xl mx-auto px-4 mt-8">
          <div className="p-10 bg-gray-100 rounded-3xl shadow-xl">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
              Offrez des fleurs, livrées chez vous
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <Link
              to="/bouquets"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl shadow transition"
            >
              Voir les bouquets
            </Link>
          </div>
        </section>
      </main>

      {/* Tailwind footer, harmonized with navbar */}
      <footer className="mt-12 bg-blue-100 text-blue-900 border-t border-blue-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <span className="text-sm">© 2025 Bouquets Express — Lorem ipsum dolor sit amet.</span>
          <a href="/droits" className="underline hover:text-blue-700 text-sm">
            Droits des utilisateurs
          </a>
        </div>
      </footer>
    </div>
  );
}