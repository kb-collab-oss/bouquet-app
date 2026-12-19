import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { postData } from '../api/fetchData';
import { setUser } from '../store';

export default function Login() {
  const [login, setLogin]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await postData('/api/user', { login, password });
      localStorage.setItem('token', data.token);
      dispatch(setUser(data));
      navigate('/home');
    } catch {
      setError('Identifiants invalides');
    }
  };

  return (
    <form onSubmit={submit} className="container mt-5" style={{ maxWidth: 400 }}>
      <h2>Connexion</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Login</label>
        <input className="form-control" value={login}
               onChange={e => setLogin(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Mot de passe</label>
        <input type="password" className="form-control" value={password}
               onChange={e => setPassword(e.target.value)} required />
      </div>
      <button className="btn btn-primary">Se connecter</button>
    </form>
  );
}