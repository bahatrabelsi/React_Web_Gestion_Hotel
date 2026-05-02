import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login({ onLogin }) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur]     = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérifie juste que les champs ne sont pas vides
    if (!email || !password) {
      setErreur('Merci de remplir tous les champs.');
      return;
    }

    // Connecte directement sans vérifier email/mot de passe
    onLogin({ email });
    navigate('/dashboard');
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Logo hôtel */}
        <div style={styles.logo}>🏨</div>
        <h1 style={styles.titre}>TUI Blue Palm Beach</h1>
        <p style={styles.sous}>Espace de gestion — Hammamet</p>

        {/* Affiche l'erreur si les champs sont vides */}
        {erreur && <p style={styles.erreur}>{erreur}</p>}

        {/* Formulaire */}
        <form onSubmit={handleSubmit} style={styles.form}>

          <label style={styles.label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@mail.com"
            style={styles.input}
          />

          <label style={styles.label}>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={styles.input}
          />

          <button type="submit" style={styles.bouton}>
            Se connecter
          </button>

        </form>

        <p style={styles.lien}>
          Pas encore de compte ?{' '}
          <Link to="/register">S'inscrire</Link>
        </p>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f4f8',
  },
  card: {
    backgroundColor: 'white',
    padding: '2.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
  },
  logo:  { fontSize: '3rem', marginBottom: '0.5rem' },
  titre: { color: '#0a2540', fontFamily: 'Georgia', marginBottom: '0.25rem' },
  sous:  { color: '#888', fontSize: '0.85rem', marginBottom: '1.5rem' },
  erreur:{ backgroundColor: '#fef2f2', color: '#c0392b', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' },
  form:  { display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' },
  label: { fontSize: '0.8rem', fontWeight: '600', color: '#0a2540', textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { padding: '0.75rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.9rem', marginBottom: '0.75rem', outline: 'none', width: '100%' },
  bouton:{ padding: '0.85rem', backgroundColor: '#0a2540', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', marginTop: '0.5rem' },
  lien:  { marginTop: '1.25rem', fontSize: '0.85rem', color: '#888' },
};

export default Login;