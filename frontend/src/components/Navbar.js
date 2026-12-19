import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { postData } from '../api/fetchData';
import { clearUser } from '../store';

export default function Navbar() {
  const user     = useSelector(s => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAuthenticated    = () => !!user;
  const whoIsAuthenticated = () => user ? user.nomComplet : 'Mon Compte';
  const isClient           = user?.role === 'client';

  const logout = async () => {
    await postData('/api/user/logout', {});
    localStorage.removeItem('token');
    dispatch(clearUser());
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <span className="spinner-border text-warning" role="status" aria-hidden="true" />
        </Link>
        <button className="navbar-toggler" type="button"
                data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/home">Accueil</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/bouquets">Bouquets</Link></li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                {whoIsAuthenticated()}
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                {isAuthenticated() ? (
                  <>
                    {isClient && (
                      <>
                        <li><Link className="dropdown-item" to="/panier">Panier</Link></li>
                        <li><Link className="dropdown-item" to="/mes-achats">Mes achats</Link></li>
                      </>
                    )}
                    <li><button className="dropdown-item" onClick={logout}>Logout</button></li>
                  </>
                ) : (
                  <li><Link className="dropdown-item" to="/login">Se connecter</Link></li>
                )}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}