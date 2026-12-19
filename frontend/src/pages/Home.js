import { Link } from 'react-router-dom';

const slides = [
  { img: '/images/b1.jpg', title: 'Bouquet du moment', text: 'Roses et tulipes' },
  { img: '/images/b2.jpg', title: 'Bouquet printanier', text: 'Lys et tulipes' }
];

export default function Home() {
  return (
    <>
      <div id="carousel" className="carousel slide" data-bs-ride="carousel">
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
        <button className="carousel-control-prev" data-bs-target="#carousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" />
        </button>
        <button className="carousel-control-next" data-bs-target="#carousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      <div className="container mt-5">
        <div className="p-5 bg-light rounded-3xl shadow-xl">
          <h1 className="display-5">Bienvenue chez Bouquets Express</h1>
          <p className="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <Link to="/bouquets" className="btn btn-primary">Voir les bouquets</Link>
        </div>
      </div>
    </>
  );
}