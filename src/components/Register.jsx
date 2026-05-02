// Register.jsx — Page d'inscription
// Pas de props nécessaires ici

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    prenom:   '',
    nom:      '',
    email:    '',
    password: '',
    confirm:  '',
  });
  const [erreur,  setErreur]  = useState('');
  const [succes,  setSucces]  = useState('');

  const navigate = useNavigate();

  // Gère tous les inputs avec un seul handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErreur('');

    // ✅ Validations
    if (!formData.prenom || !formData.nom || !formData.email || !formData.password) {
      setErreur('Tous les champs sont obligatoires.');
      return;
    }
    if (formData.password.length < 6) {
      setErreur('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (formData.password !== formData.confirm) {
      setErreur('Les mots de passe ne correspondent pas.');
      return;
    }

    // ✅ Inscription réussie
    // (Pour l'instant on affiche juste un message, plus tard on sauvegardera en base de données)
    setSucces('Compte créé avec succès ! Redirection...');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <div style={styles.logo}>🏨</div>
        <h1 style={styles.titre}>Créer un compte</h1>
        <p style={styles.sous}>TUI Blue Palm Beach — Hammamet</p>

        {/* Messages */}
        {erreur  && <p style={styles.erreur}>{erreur}</p>}
        {succes  && <p style={styles.succes}>{succes}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Ligne prénom + nom côte à côte */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Prénom</label>
              <input name="prenom" value={formData.prenom} onChange={handleChange}
                placeholder="Aymen" style={styles.input} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Nom</label>
              <input name="nom" value={formData.nom} onChange={handleChange}
                placeholder="Ben Ali" style={styles.input} />
            </div>
          </div>

          <label style={styles.label}>Email</label>
          <input name="email" type="email" value={formData.email} onChange={handleChange}
            placeholder="aymen@tuiblue.tn" style={styles.input} />

          <label style={styles.label}>Mot de passe</label>
          <input name="password" type="password" value={formData.password} onChange={handleChange}
            placeholder="Min. 6 caractères" style={styles.input} />

          <label style={styles.label}>Confirmer le mot de passe</label>
          <input name="confirm" type="password" value={formData.confirm} onChange={handleChange}
            placeholder="Répète le mot de passe" style={styles.input} />

          <button type="submit" style={styles.bouton}>
            Créer mon compte
          </button>
        </form>

        <p style={styles.lien}>
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page:  { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4f8' },
  card:  { backgroundColor: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '100%', maxWidth: '450px', textAlign: 'center' },
  logo:  { fontSize: '3rem', marginBottom: '0.5rem' },
  titre: { color: '#0a2540', fontFamily: 'Georgia', marginBottom: '0.25rem' },
  sous:  { color: '#888', fontSize: '0.85rem', marginBottom: '1.5rem' },
  erreur:{ backgroundColor: '#fef2f2', color: '#c0392b', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' },
  succes:{ backgroundColor: '#f0fdf4', color: '#166534', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem' },
  form:  { display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' },
  label: { fontSize: '0.8rem', fontWeight: '600', color: '#0a2540', textTransform: 'uppercase', letterSpacing: '0.5px' },
  input: { padding: '0.75rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.9rem', marginBottom: '0.75rem', outline: 'none', width: '100%' },
  bouton:{ padding: '0.85rem', backgroundColor: '#0a2540', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', marginTop: '0.5rem' },
  lien:  { marginTop: '1.25rem', fontSize: '0.85rem', color: '#888' },
};

export default Register;