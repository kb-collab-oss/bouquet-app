import { useState } from 'react';
import { useSelector } from 'react-redux';
import { postData, fetchData, deleteData } from '../api/fetchData';
import BouquetForm from './BouquetForm';

export default function Bouquet({ bouquet, onRefresh }) {
  const user = useSelector(s => s.auth.user);
  const isAuth    = !!user;
  const isEmploye = user?.role === 'employe';
  const [showLikers, setShowLikers] = useState(false);
  const [likers, setLikers]         = useState([]);
  const [editing, setEditing]       = useState(false);

  const toggleLike = async () => {
    if (!isAuth) return;
    await postData(`/like?id=${bouquet.id}`, {});
    onRefresh();
  };

  const loadLikers = async () => {
    const data = await fetchData(`/api/bouquets/${bouquet.id}/likes`);
    setLikers(data);
    setShowLikers(true);
  };

  const remove = async () => {
    if (!window.confirm(`Supprimer « ${bouquet.nom} » ?`)) return;
    await deleteData(`/api/bouquets/${bouquet.id}`);
    onRefresh();
  };

  if (editing) {
    return (
      <BouquetForm
        initial={bouquet}
        method="PUT"
        onDone={() => { setEditing(false); onRefresh(); }}
      />
    );
  }

  return (
    <div className="card h-100">
      <img src={bouquet.image} className="card-img-top" alt={bouquet.nom}
           style={{ height: '220px', objectFit: 'cover' }} />
      <div className="card-body">
        <h5 className="card-title">{bouquet.nom}</h5>
        <p className="card-text">{bouquet.description}</p>
        {isAuth && <p className="card-text"><strong>{bouquet.prix} €</strong></p>}

        <button
          className={`btn ${bouquet.liked ? 'btn-danger' : 'btn-outline-danger'}`}
          disabled={!isAuth}
          onClick={toggleLike}
        >
          ❤ {isAuth ? (bouquet.likesCount ?? 0) : '—'}
        </button>

        {isAuth && (
          <button className="btn btn-link" onClick={loadLikers}>
            Voir les utilisateurs
          </button>
        )}

        {showLikers && (
          <ul className="mt-2">
            {likers.map(u => <li key={u.id}>{u.nomComplet}</li>)}
          </ul>
        )}

        {isEmploye && (
          <div className="mt-3 border-top pt-2">
            <button className="btn btn-warning btn-sm me-2" onClick={() => setEditing(true)}>
              ✏ Modifier
            </button>
            <button className="btn btn-danger btn-sm" onClick={remove}>
              🗑 Supprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}