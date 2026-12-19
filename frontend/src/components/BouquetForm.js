import { useState, useEffect } from 'react';
import { postData, putData, deleteData, fetchData } from '../api/fetchData';

export default function BouquetForm({ onDone, initial = null, method = 'POST' }) {
  const isEdit = !!initial;
  const isNew  = !isEdit;

  const [nom, setNom]       = useState(initial?.nom || '');
  const [desc, setDesc]     = useState(initial?.description || '');
  const [image, setImage]   = useState(initial?.image || '');
  const [prix, setPrix]     = useState(initial?.prix || 0);
  const [fleurs, setFleurs] = useState(
    initial?.fleurs?.length
      ? initial.fleurs.map(f => ({ fleurId: f.id, quantite: f.BouquetFleur?.quantite || 1 }))
      : [{ fleurId: 1, quantite: 1 }]
  );
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);

  // Load the draft only when creating a new bouquet
  useEffect(() => {
    if (!isNew) { setDraftLoaded(true); return; }
    fetchData('/api/drafts/me')
      .then(d => {
        if (d && (d.nom || (d.fleurs && d.fleurs.length))) {
          setNom(d.nom || '');
          setDesc(d.description || '');
          setImage(d.image || '');
          setPrix(d.prix || 0);
          setFleurs(d.fleurs?.length ? d.fleurs : [{ fleurId: 1, quantite: 1 }]);
          setDraftRestored(true);
        }
        setDraftLoaded(true);
      })
      .catch(() => setDraftLoaded(true));
  }, [isNew]);

  // Debounced save of the draft on every change (new bouquet only)
  useEffect(() => {
    if (!isNew || !draftLoaded) return;
    const id = setTimeout(() => {
      postData('/api/drafts/me', { nom, description: desc, image, prix, fleurs })
        .catch(() => {});
    }, 500);
    return () => clearTimeout(id);
  }, [isNew, draftLoaded, nom, desc, image, prix, fleurs]);

  const addFleur = () => setFleurs(f => [...f, { fleurId: 1, quantite: 1 }]);
  const updateFleur = (i, k, v) =>
    setFleurs(f => f.map((x, j) => j === i ? { ...x, [k]: Number(v) } : x));

  const submit = async (e) => {
    e.preventDefault();
    const payload = { nom, description: desc, image, prix, fleurs };
    if (isEdit) {
      await putData(`/api/bouquets/${initial.id}`, payload);
    } else {
      await postData('/api/bouquets', payload);
      await deleteData('/api/drafts/me').catch(() => {});
    }
    onDone();
  };

  return (
    <form onSubmit={submit} className="border rounded p-3 mb-3 bg-light">
      {draftRestored && (
        <div className="alert alert-info py-1 mb-2">
          Brouillon restauré — continuez la confection.
        </div>
      )}
      <div className="row">
        <div className="col-md-4 mb-2">
          <input className="form-control" placeholder="Nom" value={nom}
                 onChange={e => setNom(e.target.value)} required />
        </div>
        <div className="col-md-4 mb-2">
          <input className="form-control" placeholder="Description" value={desc}
                 onChange={e => setDesc(e.target.value)} />
        </div>
        <div className="col-md-4 mb-2">
          <input className="form-control" placeholder="Image URL" value={image}
                 onChange={e => setImage(e.target.value)} />
        </div>
        <div className="col-md-4 mb-2">
          <input type="number" className="form-control" placeholder="Prix" value={prix}
                 onChange={e => setPrix(Number(e.target.value))} />
        </div>
      </div>

      <h6 className="mt-3">Fleurs</h6>
      {fleurs.map((f, i) => (
        <div className="row mb-2" key={i}>
          <div className="col-md-4">
            <input type="number" className="form-control" value={f.fleurId}
                   onChange={e => updateFleur(i, 'fleurId', e.target.value)} />
          </div>
          <div className="col-md-4">
            <input type="number" className="form-control" value={f.quantite}
                   onChange={e => updateFleur(i, 'quantite', e.target.value)} />
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-secondary btn-sm" onClick={addFleur}>
        + Fleur
      </button>
      <button className="btn btn-primary ms-2">
        {isEdit ? 'Enregistrer les modifications' : 'Finaliser le bouquet'}
      </button>
    </form>
  );
}