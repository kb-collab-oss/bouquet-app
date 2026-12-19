import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { fetchData } from '../api/fetchData';

export default function MesAchats() {
  const user = useSelector(s => s.auth.user);
  const [achats, setAchats] = useState([]);

  useEffect(() => {
    if (!user || user.role !== 'client') return;
    fetchData('/api/achats').then(setAchats).catch(console.error);
  }, [user]);

  if (!user) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">Connectez-vous pour voir vos achats.</div>
      </div>
    );
  }

  if (user.role !== 'client') {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">Réservé aux clients.</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2>Mes achats</h2>
      {achats.length === 0 && <p>Aucun achat.</p>}
      {achats.map(a => (
        <div className="card mb-3" key={a.id}>
          <div className="card-body">
            <h5>{new Date(a.date).toLocaleString()}</h5>
            <ul>{a.bouquets.map(b => <li key={b.id}>{b.nom}</li>)}</ul>
            <p><strong>Total : {a.total} €</strong></p>
          </div>
        </div>
      ))}
    </div>
  );
}