import { useState } from 'react';

function Parametres({ user }) {
  const [profil, setProfil]   = useState({
    prenom:  'Admin',
    nom:     'TUI Blue',
    email:   user?.email || '',
    telephone: '+216 70 000 000',
    poste:   'Réceptionniste',
  });

  const [hotel, setHotel] = useState({
    nom:       'TUI Blue Palm Beach',
    ville:     'Hammamet',
    pays:      'Tunisie',
    telephone: '+216 72 000 000',
    email:     'contact@tuiblue-hammamet.tn',
    etoiles:   '5',
    chambresTotal: '248',
  });

  const [motDePasse, setMotDePasse] = useState({
    ancien: '', nouveau: '', confirmer: '',
  });

  const [notifs, setNotifs] = useState({
    newReservation: true,
    checkout:       true,
    maintenance:    false,
    rapportHebdo:   true,
  });

  const [onglet, setOnglet]     = useState('profil');
  const [succes, setSucces]     = useState('');
  const [erreur, setErreur]     = useState('');

  const afficherSucces = (msg) => {
    setSucces(msg); setErreur('');
    setTimeout(() => setSucces(''), 3000);
  };

  const sauvegarderProfil = () => {
    if (!profil.prenom || !profil.email) { setErreur('Champs obligatoires manquants.'); return; }
    afficherSucces('Profil mis à jour avec succès !');
  };

  const sauvegarderHotel = () => {
    afficherSucces('Informations de l\'hôtel mises à jour !');
  };

  const changerMotDePasse = () => {
    if (!motDePasse.ancien || !motDePasse.nouveau) { setErreur('Remplis tous les champs.'); return; }
    if (motDePasse.nouveau.length < 6) { setErreur('Mot de passe trop court (min. 6 caractères).'); return; }
    if (motDePasse.nouveau !== motDePasse.confirmer) { setErreur('Les mots de passe ne correspondent pas.'); return; }
    setMotDePasse({ ancien: '', nouveau: '', confirmer: '' });
    afficherSucces('Mot de passe changé avec succès !');
  };

  const onglets = [
    { id: 'profil',   label: '👤 Mon profil'   },
    { id: 'hotel',    label: '🏨 Hôtel'         },
    { id: 'securite', label: '🔒 Sécurité'      },
    { id: 'notifs',   label: '🔔 Notifications' },
  ];

  return (
    <div>
      {/* En-tête */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={p.titre}>Paramètres</h1>
        <p style={p.sous}>Gérez votre compte et les préférences de l'hôtel</p>
      </div>

      {/* Alertes */}
      {succes && <div style={p.alertSucces}>✅ {succes}</div>}
      {erreur && <div style={p.alertErreur}>⚠️ {erreur}</div>}

      <div style={p.layout}>

        {/* Menu latéral des onglets */}
        <div style={p.menu}>
          {onglets.map(o => (
            <button
              key={o.id}
              style={{ ...p.menuItem, ...(onglet === o.id ? p.menuActif : {}) }}
              onClick={() => { setOnglet(o.id); setErreur(''); setSucces(''); }}
            >
              {o.label}
            </button>
          ))}
        </div>

        {/* Contenu de l'onglet */}
        <div style={p.contenu}>

          {/* ===== PROFIL ===== */}
          {onglet === 'profil' && (
            <div style={p.card}>
              <div style={p.cardTitre}>👤 Informations personnelles</div>

              {/* Avatar */}
              <div style={p.avatarWrap}>
                <div style={p.avatar}>
                  {(profil.prenom[0] + profil.nom[0]).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#003B6F', fontSize: '1.1rem' }}>
                    {profil.prenom} {profil.nom}
                  </div>
                  <div style={{ color: '#888', fontSize: '0.85rem' }}>{profil.poste}</div>
                  <div style={{ color: '#888', fontSize: '0.85rem' }}>{profil.email}</div>
                </div>
              </div>

              <div style={p.divider} />

              <div style={p.formRow}>
                <div>
                  <label style={p.label}>Prénom *</label>
                  <input style={p.input} value={profil.prenom}
                    onChange={e => setProfil({ ...profil, prenom: e.target.value })} />
                </div>
                <div>
                  <label style={p.label}>Nom *</label>
                  <input style={p.input} value={profil.nom}
                    onChange={e => setProfil({ ...profil, nom: e.target.value })} />
                </div>
              </div>
              <div>
                <label style={p.label}>Email *</label>
                <input style={p.input} type="email" value={profil.email}
                  onChange={e => setProfil({ ...profil, email: e.target.value })} />
              </div>
              <div style={p.formRow}>
                <div>
                  <label style={p.label}>Téléphone</label>
                  <input style={p.input} value={profil.telephone}
                    onChange={e => setProfil({ ...profil, telephone: e.target.value })} />
                </div>
                <div>
                  <label style={p.label}>Poste</label>
                  <select style={p.input} value={profil.poste}
                    onChange={e => setProfil({ ...profil, poste: e.target.value })}>
                    <option>Réceptionniste</option>
                    <option>Manager</option>
                    <option>Directeur</option>
                    <option>Administrateur</option>
                  </select>
                </div>
              </div>
              <button style={p.btnSauvegarder} onClick={sauvegarderProfil}>
                💾 Sauvegarder le profil
              </button>
            </div>
          )}

          {/* ===== HÔTEL ===== */}
          {onglet === 'hotel' && (
            <div style={p.card}>
              <div style={p.cardTitre}>🏨 Informations de l'hôtel</div>
              <div style={p.formRow}>
                <div>
                  <label style={p.label}>Nom de l'hôtel</label>
                  <input style={p.input} value={hotel.nom}
                    onChange={e => setHotel({ ...hotel, nom: e.target.value })} />
                </div>
                <div>
                  <label style={p.label}>Nombre d'étoiles</label>
                  <select style={p.input} value={hotel.etoiles}
                    onChange={e => setHotel({ ...hotel, etoiles: e.target.value })}>
                    {[3,4,5].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div style={p.formRow}>
                <div>
                  <label style={p.label}>Ville</label>
                  <input style={p.input} value={hotel.ville}
                    onChange={e => setHotel({ ...hotel, ville: e.target.value })} />
                </div>
                <div>
                  <label style={p.label}>Pays</label>
                  <input style={p.input} value={hotel.pays}
                    onChange={e => setHotel({ ...hotel, pays: e.target.value })} />
                </div>
              </div>
              <div style={p.formRow}>
                <div>
                  <label style={p.label}>Téléphone hôtel</label>
                  <input style={p.input} value={hotel.telephone}
                    onChange={e => setHotel({ ...hotel, telephone: e.target.value })} />
                </div>
                <div>
                  <label style={p.label}>Email hôtel</label>
                  <input style={p.input} value={hotel.email}
                    onChange={e => setHotel({ ...hotel, email: e.target.value })} />
                </div>
              </div>
              <div>
                <label style={p.label}>Nombre total de chambres</label>
                <input style={{ ...p.input, maxWidth: '180px' }} type="number" value={hotel.chambresTotal}
                  onChange={e => setHotel({ ...hotel, chambresTotal: e.target.value })} />
              </div>
              <button style={p.btnSauvegarder} onClick={sauvegarderHotel}>
                💾 Sauvegarder les infos hôtel
              </button>
            </div>
          )}

          {/* ===== SÉCURITÉ ===== */}
          {onglet === 'securite' && (
            <div style={p.card}>
              <div style={p.cardTitre}>🔒 Changer le mot de passe</div>
              <p style={{ color: '#888', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                Choisissez un mot de passe fort d'au moins 6 caractères.
              </p>
              <div>
                <label style={p.label}>Ancien mot de passe</label>
                <input style={p.input} type="password" placeholder="••••••••"
                  value={motDePasse.ancien}
                  onChange={e => setMotDePasse({ ...motDePasse, ancien: e.target.value })} />
              </div>
              <div>
                <label style={p.label}>Nouveau mot de passe</label>
                <input style={p.input} type="password" placeholder="Min. 6 caractères"
                  value={motDePasse.nouveau}
                  onChange={e => setMotDePasse({ ...motDePasse, nouveau: e.target.value })} />
              </div>
              <div>
                <label style={p.label}>Confirmer le nouveau mot de passe</label>
                <input style={p.input} type="password" placeholder="Répète le mot de passe"
                  value={motDePasse.confirmer}
                  onChange={e => setMotDePasse({ ...motDePasse, confirmer: e.target.value })} />
              </div>

              {/* Indicateur de force */}
              {motDePasse.nouveau && (
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.78rem', color: '#888', marginBottom: '0.3rem' }}>Force du mot de passe :</div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[1,2,3,4].map(n => (
                      <div key={n} style={{
                        height: '5px', flex: 1, borderRadius: '3px',
                        background: motDePasse.nouveau.length >= n * 2
                          ? n <= 2 ? '#e74c3c' : n === 3 ? '#f39c12' : '#2e7d32'
                          : '#e2e8f0'
                      }} />
                    ))}
                  </div>
                </div>
              )}

              <button style={p.btnSauvegarder} onClick={changerMotDePasse}>
                🔒 Changer le mot de passe
              </button>
            </div>
          )}

          {/* ===== NOTIFICATIONS ===== */}
          {onglet === 'notifs' && (
            <div style={p.card}>
              <div style={p.cardTitre}>🔔 Préférences de notifications</div>
              <p style={{ color: '#888', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                Choisissez les événements pour lesquels vous voulez être notifié.
              </p>
              {[
                { id: 'newReservation', label: 'Nouvelle réservation',    desc: 'Recevoir une alerte à chaque nouvelle réservation' },
                { id: 'checkout',       label: 'Rappel check-out',        desc: 'Rappel 1h avant le départ d\'un client'           },
                { id: 'maintenance',    label: 'Alerte maintenance',      desc: 'Notification quand une chambre est en maintenance' },
                { id: 'rapportHebdo',   label: 'Rapport hebdomadaire',    desc: 'Résumé des stats envoyé chaque lundi matin'       },
              ].map(n => (
                <div key={n.id} style={p.notifLigne}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: '#003B6F', fontSize: '0.9rem' }}>{n.label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.2rem' }}>{n.desc}</div>
                  </div>
                  {/* Toggle switch CSS */}
                  <div
                    style={{
                      ...p.toggle,
                      background: notifs[n.id] ? '#006B9F' : '#ddd',
                    }}
                    onClick={() => setNotifs({ ...notifs, [n.id]: !notifs[n.id] })}
                  >
                    <div style={{
                      ...p.toggleBall,
                      transform: notifs[n.id] ? 'translateX(22px)' : 'translateX(0)',
                    }} />
                  </div>
                </div>
              ))}
              <button style={{ ...p.btnSauvegarder, marginTop: '1rem' }}
                onClick={() => afficherSucces('Préférences de notifications sauvegardées !')}>
                💾 Sauvegarder les préférences
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const p = {
  titre:        { fontSize: '1.6rem', fontWeight: 700, color: '#003B6F', fontFamily: 'Georgia', margin: 0 },
  sous:         { color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' },
  alertSucces:  { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.85rem 1rem', marginBottom: '1rem', fontSize: '0.875rem' },
  alertErreur:  { background: '#fef2f2', color: '#c0392b', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.85rem 1rem', marginBottom: '1rem', fontSize: '0.875rem' },
  layout:       { display: 'flex', gap: '1.5rem', flexWrap: 'wrap' },
  menu:         { display: 'flex', flexDirection: 'column', gap: '0.25rem', minWidth: '200px' },
  menuItem:     { padding: '0.75rem 1rem', border: 'none', background: 'white', borderRadius: '10px', textAlign: 'left', cursor: 'pointer', fontSize: '0.875rem', color: '#555', fontWeight: 500, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' },
  menuActif:    { background: 'linear-gradient(135deg, #003B6F, #006B9F)', color: 'white' },
  contenu:      { flex: 1, minWidth: '300px' },
  card:         { background: 'white', borderRadius: '14px', padding: '1.75rem', boxShadow: '0 2px 10px rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column', gap: '1rem' },
  cardTitre:    { fontWeight: 700, color: '#003B6F', fontSize: '1.05rem', marginBottom: '0.25rem' },
  avatarWrap:   { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f5f8fb', borderRadius: '10px' },
  avatar:       { width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #006B9F, #00A9A5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.2rem', flexShrink: 0 },
  divider:      { height: '1px', background: '#f0f4f8' },
  formRow:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  label:        { display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#003B6F', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.4rem' },
  input:        { width: '100%', padding: '0.7rem 0.9rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box', marginBottom: '0.25rem' },
  btnSauvegarder:{ padding: '0.75rem 1.5rem', background: 'linear-gradient(135deg, #006B9F, #00A9A5)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, alignSelf: 'flex-start', marginTop: '0.5rem' },
  notifLigne:   { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f9fbfd', borderRadius: '10px', border: '1px solid #f0f4f8' },
  toggle:       { width: '48px', height: '26px', borderRadius: '13px', cursor: 'pointer', position: 'relative', flexShrink: 0, transition: 'background 0.25s' },
  toggleBall:   { position: 'absolute', top: '3px', left: '3px', width: '20px', height: '20px', borderRadius: '50%', background: 'white', transition: 'transform 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' },
};

export default Parametres;