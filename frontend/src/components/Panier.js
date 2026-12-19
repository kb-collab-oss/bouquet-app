import { useState } from 'react';
import { useSelector } from 'react-redux';
import { postData } from '../api/fetchData';

export default function Panier() {
  const user = useSelector(s => s.auth.user);
  const [items, setItems]  = useState([]);
  const [bouquetId, setId] = useState('');
  const [msg, setMsg]      = useState('');

  if (user?.role !== 'client') {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">Réservé aux clients.</div>
      </div>
    );
  }

  const add = () => {
    if (!bouquetId) return;
    setItems([...items, { bouquetId: Number(bouquetId), quantite: 1 }]);
    setId('');
  };

  const buy = async () => {
    try {
      await postData('/api/achats', { bouquets: items });
      setMsg('Achat effectué !');
      setItems([]);
    } catch (e) {
      setMsg('Erreur : ' + e.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Panier</h2>
      <div className="input-group mb-3">
        <input className="form-control" placeholder="ID du bouquet"
               value={bouquetId} onChange={e => setId(e.target.value)} />
        <button className="btn btn-secondary" onClick={add}>Ajouter</button>
      </div>
      <ul>{items.map((it, i) => <li key={i}>Bouquet #{it.bouquetId} × {it.quantite}</li>)}</ul>
      <button className="btn btn-primary" onClick={buy}>Acheter</button>
      {msg && <div className="alert alert-info mt-3">{msg}</div>}
    </div>
  );
}