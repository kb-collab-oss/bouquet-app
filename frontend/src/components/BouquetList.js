import { useEffect, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { fetchData } from '../api/fetchData';
import Bouquet from './Bouquet';
import BouquetForm from './BouquetForm';

export default function BouquetList() {
  const user = useSelector(s => s.auth.user);
  const isEmploye = user?.role === 'employe';
  const [bouquets, setBouquets] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    // 1) Show cache instantly (read-through, satisfies TP2 localStorage)
    const cached = localStorage.getItem('bouquets');
    if (cached) {
      try { setBouquets(JSON.parse(cached)); } catch {}
    }
    // 2) Then fetch fresh from the DB
    try {
      const fresh = await fetchData('/api/bouquets');
      setBouquets(fresh);
      localStorage.setItem('bouquets', JSON.stringify(fresh));
    } catch {
      // network error → keep cache, app still usable
    }
  }, []);

  useEffect(() => { load(); }, [load, user]);

  return (
    <>
      {isEmploye && (
        <div className="mb-3">
          <button className="btn btn-success" onClick={() => setShowForm(v => !v)}>
            ➕ Ajouter un bouquet
          </button>
          {showForm && (
            <div className="mt-3">
              <BouquetForm
                onDone={() => { setShowForm(false); load(); }}
              />
            </div>
          )}
        </div>
      )}

      <div className="row">
        {bouquets.map(b => (
          <div className="col-md-4 mb-4" key={b.id}>
            <Bouquet bouquet={b} onRefresh={load} />
          </div>
        ))}
      </div>
    </>
  );
}