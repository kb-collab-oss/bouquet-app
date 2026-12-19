import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navbar        from './components/Navbar';
import Footer        from './components/Footer';
import Home          from './pages/Home';
import Bouquets      from './pages/Bouquets';
import Login         from './components/Login';
import Panier        from './components/Panier';
import MesAchats     from './components/MesAchats';
import ScrollToTop   from './components/ScrollToTop';
import HomeBootstrap from './pages/HomeBootstrap';
import HomeTailwind  from './pages/HomeTailwind';
import { fetchData } from './api/fetchData';
import { setUser, clearUser } from './store';

export default function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const standalone = pathname.startsWith('/tp/');

  useEffect(() => {
    fetchData('/api/user/me')
      .then(u => dispatch(setUser(u)))
      .catch(() => dispatch(clearUser()));
  }, [dispatch]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      {!standalone && <Navbar />}
      <main className="flex-grow-1" style={{ paddingTop: standalone ? 0 : 70 }}>
        <Routes>
          <Route path="/"             element={<Navigate to="/home" />} />
          <Route path="/home"         element={<Home />} />
          <Route path="/bouquets"     element={<Bouquets />} />
          <Route path="/login"        element={<Login />} />
          <Route path="/panier"       element={<Panier />} />
          <Route path="/mes-achats"   element={<MesAchats />} />
          <Route path="/tp/bootstrap" element={<HomeBootstrap />} />
          <Route path="/tp/tailwind"  element={<HomeTailwind />} />
        </Routes>
      </main>
      {!standalone && <Footer />}
    </div>
  );
}