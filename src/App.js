import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import de tous les composants
import Login        from './components/Login';
import Register     from './components/Register';
import Dashboard    from './components/Dashboard';
import Chambres     from './components/Chambres';
import Statistiques from './components/Statistiques';
import Parametres   from './components/Parametres';

function App() {
  // currentUser = null si non connecté, sinon l'objet { email: '...' }
  const [currentUser, setCurrentUser] = useState(null);

  // activePage = la page active dans la sidebar ('clients', 'chambres', etc.)
  const [activePage, setActivePage]   = useState('clients');

  // -------------------------------------------------------
  // PageActive — retourne le bon composant selon activePage
  // -------------------------------------------------------
  const PageActive = () => {
    switch (activePage) {
      case 'chambres':     return <Chambres />;
      case 'statistiques': return <Statistiques />;
      case 'parametres':   return <Parametres user={currentUser} />;
      default:             return null; // 'clients' est géré dans Dashboard
    }
  };

  // -------------------------------------------------------
  // Fonction de déconnexion
  // -------------------------------------------------------
  const handleLogout = () => {
    setCurrentUser(null);   // efface l'utilisateur
    setActivePage('clients'); // remet la page par défaut
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* ===== PAGE LOGIN ===== */}
        <Route
          path="/login"
          element={<Login onLogin={setCurrentUser} />}
        />

        {/* ===== PAGE REGISTER (inscription) ===== */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* ===== PAGE DASHBOARD (protégée) ===== */}
        {/*
          Si l'utilisateur EST connecté (currentUser existe) → affiche Dashboard
          Si l'utilisateur N'EST PAS connecté → redirige vers /login
        */}
        <Route
          path="/dashboard"
          element={
            currentUser
              ? (
                <Dashboard
                  user={currentUser}
                  onLogout={handleLogout}
                  activePage={activePage}
                  setActivePage={setActivePage}
                  pageActive={<PageActive />}
                />
              )
              : <Navigate to="/login" />
          }
        />

        {/* ===== ROUTE PAR DÉFAUT → redirige vers login ===== */}
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;