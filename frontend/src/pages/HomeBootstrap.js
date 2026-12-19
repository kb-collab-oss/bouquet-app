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

export default function HomeBootstrap() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Fixed navbar: navbar-dark bg-primary, spinner warning brand, 2 dropdowns */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div className="container">
          <Link className="navbar-brand" to="/home-bootstrap">
            <span className="spinner-border text-warning" role="status" aria-hidden="true" />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link active" to="/home-bootstrap">Accueil</Link>
              </li>

              {/* Dropdown 1 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="dropdownBouquets"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Bouquets
                </a>
                <ul className="dropdown-menu" aria-labelledby="dropdownBouquets">
                  <li><Link className="dropdown-item" to="/bouquets">Tous les bouquets</Link></li>
                  <li><Link className="dropdown-item" to="/bouquets">Romantiques</Link></li>
                  <li><Link className="dropdown-item" to="/bouquets">Printaniers</Link></li>
                </ul>
              </li>

              {/* Dropdown 2 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="dropdownCompte"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Mon Compte
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownCompte">
                  <li><Link className="dropdown-item" to="/login">Se connecter</Link></li>
                  <li><Link className="dropdown-item" to="/panier">Panier</Link></li>
                  <li><Link className="dropdown-item" to="/mes-achats">Mes achats</Link></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="flex-grow-1" style={{ paddingTop: 70 }}>
        {/* Landing page: carousel slider */}
        <div id="homeCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#homeCarousel"
                data-bs-slide-to={i}
                className={i === 0 ? 'active' : ''}
                aria-current={i === 0 ? 'true' : undefined}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="carousel-inner">
            {slides.map((s, i) => (
              <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={i}>
                <img
                  src={s.img}
                  className="d-block w-100"
                  alt={s.title}
                  style={{ height: '420px', objectFit: 'cover' }}
                />
                <div className="carousel-caption d-none d-md-block">
                  <h5>{s.title}</h5>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Précédent</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Suivant</span>
          </button>
        </div>

        {/* 4 responsive cards: header + body + footer */}
        <div className="container mt-5">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
            {cards.map((c, i) => (
              <div className="col" key={i}>
                <div className="card h-100">
                  <div className="card-header">{c.title}</div>
                  <div className="card-body">
                    <p className="card-text">{c.text}</p>
                  </div>
                  <div className="card-footer text-muted">{c.footer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Jumbotron on a new row (BS5 replacement for .jumbotron) */}
        <div className="container mt-4">
          <div className="p-5 bg-light rounded-3">
            <h1 className="display-5">Offrez des fleurs, livrées chez vous</h1>
            <p className="lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua.
            </p>
            <Link to="/bouquets" className="btn btn-primary btn-lg">Voir les bouquets</Link>
          </div>
        </div>
      </main>

      {/* Footer: alert class, harmonized with navbar */}
      <footer className="alert alert-primary mt-5 mb-0 rounded-0">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
          <span>© 2025 Bouquets Express — Lorem ipsum dolor sit amet.</span>
          <a href="/droits" className="alert-link">Droits des utilisateurs</a>
        </div>
      </footer>
    </div>
  );
}