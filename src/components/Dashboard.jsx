import { useState } from 'react';

// ============================================================
// DONNÉES INITIALES
// ============================================================
const clientsInitiaux = [
  {
    id: 1,
    prenom: 'Sami',
    nom: 'Hamdi',
    email: 'sami.hamdi@gmail.com',
    telephone: '+216 22 334 455',
    chambre: '101',
    checkin: '2025-04-17',
    checkout: '2025-04-24',
    statut: 'VIP',
  },
  {
    id: 2,
    prenom: 'Leila',
    nom: 'Mansouri',
    email: 'leila.m@outlook.com',
    telephone: '+33 6 12 34 56 78',
    chambre: '205',
    checkin: '2025-04-15',
    checkout: '2025-04-20',
    statut: 'Premium',
  },
  {
    id: 3,
    prenom: 'Jean',
    nom: 'Dupont',
    email: 'j.dupont@mail.fr',
    telephone: '+33 6 98 76 54 32',
    chambre: '312',
    checkin: '2025-04-18',
    checkout: '2025-04-22',
    statut: 'Standard',
  },
];

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================
function Dashboard({ user, onLogout, activePage, setActivePage, pageActive }) {
  const [clients, setClients]         = useState(clientsInitiaux);
  const [recherche, setRecherche]     = useState('');
  const [showForm, setShowForm]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [editClient, setEditClient]   = useState(null);
  const [deletingId, setDeletingId]   = useState(null);
  const [formData, setFormData]       = useState({
    prenom: '', nom: '', email: '', telephone: '',
    chambre: '', checkin: '', checkout: '', statut: 'Standard',
  });
  const [formErreur, setFormErreur] = useState('');

  // ---------- STATS ----------
  const totalClients = clients.length;
  const totalVIP     = clients.filter(c => c.statut === 'VIP').length;
  const totalPremium = clients.filter(c => c.statut === 'Premium').length;

  // ---------- RECHERCHE ----------
  const clientsFiltres = clients.filter(c => {
    const q = recherche.toLowerCase();
    return (
      c.prenom.toLowerCase().includes(q) ||
      c.nom.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.chambre.includes(q)
    );
  });

  // ---------- FORMULAIRE ----------
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const ouvrirAjout = () => {
    setEditClient(null);
    setFormData({ prenom: '', nom: '', email: '', telephone: '', chambre: '', checkin: '', checkout: '', statut: 'Standard' });
    setFormErreur('');
    setShowForm(true);
  };

  const ouvrirModification = (client) => {
    setEditClient(client);
    setFormData({ ...client });
    setFormErreur('');
    setShowForm(true);
  };

  const sauvegarder = () => {
    if (!formData.prenom || !formData.nom || !formData.email || !formData.chambre || !formData.checkin || !formData.checkout) {
      setFormErreur('Merci de remplir tous les champs obligatoires (*).');
      return;
    }
    if (editClient) {
      setClients(clients.map(c =>
        c.id === editClient.id ? { ...formData, id: editClient.id } : c
      ));
    } else {
      setClients([...clients, { ...formData, id: Date.now() }]);
    }
    setShowForm(false);
  };

  // ---------- SUPPRESSION ----------
  const ouvrirConfirmation = (id) => {
    setDeletingId(id);
    setShowConfirm(true);
  };

  const confirmerSuppression = () => {
    setClients(clients.filter(c => c.id !== deletingId));
    setShowConfirm(false);
    setDeletingId(null);
  };

  // ---------- HELPERS ----------
  const getInitiales  = (c) => (c.prenom[0] + (c.nom[0] || '')).toUpperCase();
  const formaterDate  = (d) => {
    if (!d) return '—';
    const [y, m, j] = d.split('-');
    return `${j}/${m}/${y}`;
  };
  const badgeStatut   = (statut) => ({
    VIP:      { bg: '#fff8e1', color: '#b8860b', border: '#f9d71c' },
    Premium:  { bg: '#e8f5e9', color: '#2e7d32', border: '#81c784' },
    Standard: { bg: '#e3f2fd', color: '#1565c0', border: '#90caf9' },
  }[statut] || {});
  const avatarCouleur = (id) =>
    ['#006B9F', '#00A9A5', '#E87722', '#8B1A4A', '#2E7D32'][id % 5];

  // ============================================================
  // RENDU
  // ============================================================
  return (
    <div style={styles.page}>

      {/* ===== SIDEBAR — toujours visible ===== */}
      <aside style={styles.sidebar}>

        {/* Logo TUI Blue */}
        <div style={styles.logoWrap}>
          <div style={styles.logoCircle}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="white" fillOpacity="0.15" />
              <text x="18" y="24" textAnchor="middle" fill="white"
                fontSize="16" fontWeight="bold" fontFamily="Georgia">T</text>
            </svg>
          </div>
          <div>
            <div style={styles.logoNom}>TUI Blue</div>
            <div style={styles.logoSous}>Palm Beach</div>
          </div>
        </div>

        <div style={styles.divider} />

        {/* ===== NAVIGATION — clique pour changer de page ===== */}
        <nav style={styles.nav}>
          {[
            { icon: '👥', label: 'Clients',      page: 'clients'      },
            { icon: '🛏',  label: 'Chambres',     page: 'chambres'     },
            { icon: '📊', label: 'Statistiques', page: 'statistiques' },
            { icon: '⚙️', label: 'Paramètres',  page: 'parametres'   },
          ].map(item => (
            <div
              key={item.page}
              style={{
                ...styles.navItem,
                ...(activePage === item.page ? styles.navActif : {}),
              }}
              onClick={() => setActivePage(item.page)}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        <div style={{ flex: 1 }} />

        {/* Utilisateur connecté + déconnexion */}
        <div style={styles.userBox}>
          <div style={styles.userAvatar}>
            {user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={styles.userEmail}>{user?.email}</div>
            <div style={styles.userRole}>Réceptionniste</div>
          </div>
          <button style={styles.btnLogout} onClick={onLogout} title="Déconnexion">↩</button>
        </div>
      </aside>

      {/* ===== CONTENU PRINCIPAL ===== */}
      <main style={styles.main}>

        {/* Si on est sur "clients" → page clients, sinon → autre page */}
        {activePage === 'clients' ? (
          <>
            {/* Header */}
            <header style={styles.header}>
              <div>
                <h1 style={styles.headerTitre}>Gestion des clients</h1>
                <p style={styles.headerSous}>
                  Hammamet, Tunisie —{' '}
                  {new Date().toLocaleDateString('fr-FR', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </p>
              </div>
              <button style={styles.btnAjouter} onClick={ouvrirAjout}>
                + Ajouter un client
              </button>
            </header>

            {/* Cartes statistiques */}
            <div style={styles.statsGrid}>
              <div style={{ ...styles.statCard, borderTop: '4px solid #006B9F' }}>
                <div style={styles.statIcone}>👥</div>
                <div style={styles.statNombre}>{totalClients}</div>
                <div style={styles.statLabel}>Total clients</div>
              </div>
              <div style={{ ...styles.statCard, borderTop: '4px solid #f9d71c' }}>
                <div style={styles.statIcone}>⭐</div>
                <div style={{ ...styles.statNombre, color: '#b8860b' }}>{totalVIP}</div>
                <div style={styles.statLabel}>Clients VIP</div>
              </div>
              <div style={{ ...styles.statCard, borderTop: '4px solid #2e7d32' }}>
                <div style={styles.statIcone}>💎</div>
                <div style={{ ...styles.statNombre, color: '#2e7d32' }}>{totalPremium}</div>
                <div style={styles.statLabel}>Clients Premium</div>
              </div>
              <div style={{ ...styles.statCard, borderTop: '4px solid #00A9A5' }}>
                <div style={styles.statIcone}>🏖</div>
                <div style={{ ...styles.statNombre, color: '#00A9A5' }}>248</div>
                <div style={styles.statLabel}>Chambres total</div>
              </div>
            </div>

            {/* Tableau des clients */}
            <div style={styles.panel}>

              {/* Barre de recherche */}
              <div style={styles.panelHeader}>
                <div style={styles.searchWrap}>
                  <span style={styles.searchIcon}>🔍</span>
                  <input
                    style={styles.searchInput}
                    placeholder="Rechercher par nom, email, chambre..."
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                  />
                </div>
                <div style={styles.compteur}>{clientsFiltres.length} client(s)</div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                  <thead>
                    <tr style={styles.theadRow}>
                      <th style={styles.th}>Client</th>
                      <th style={styles.th}>Contact</th>
                      <th style={styles.th}>Chambre</th>
                      <th style={styles.th}>Check-in</th>
                      <th style={styles.th}>Check-out</th>
                      <th style={styles.th}>Statut</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientsFiltres.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={styles.vide}>
                          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏖</div>
                          <div style={{ fontWeight: 600, color: '#006B9F' }}>Aucun client trouvé</div>
                          <div style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '0.25rem' }}>
                            Modifiez la recherche ou ajoutez un client
                          </div>
                        </td>
                      </tr>
                    ) : (
                      clientsFiltres.map((client, index) => {
                        const badge = badgeStatut(client.statut);
                        return (
                          <tr
                            key={client.id}
                            style={{
                              ...styles.tr,
                              background: index % 2 === 0 ? 'white' : '#f9fbfd',
                            }}
                          >
                            {/* Nom + initiales */}
                            <td style={styles.td}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ ...styles.avatar, background: avatarCouleur(client.id) }}>
                                  {getInitiales(client)}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: '#1a1a2e', fontSize: '0.9rem' }}>
                                    {client.prenom} {client.nom}
                                  </div>
                                  <div style={{ fontSize: '0.75rem', color: '#999' }}>
                                    ID #{client.id}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Contact */}
                            <td style={styles.td}>
                              <div style={{ fontSize: '0.85rem', color: '#444' }}>{client.email}</div>
                              <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '2px' }}>
                                {client.telephone}
                              </div>
                            </td>

                            {/* Chambre */}
                            <td style={styles.td}>
                              <div style={styles.chambreBadge}>🛏 {client.chambre}</div>
                            </td>

                            {/* Dates */}
                            <td style={{ ...styles.td, fontSize: '0.85rem', color: '#555' }}>
                              {formaterDate(client.checkin)}
                            </td>
                            <td style={{ ...styles.td, fontSize: '0.85rem', color: '#555' }}>
                              {formaterDate(client.checkout)}
                            </td>

                            {/* Statut */}
                            <td style={styles.td}>
                              <span style={{
                                ...styles.badge,
                                background: badge.bg,
                                color: badge.color,
                                border: `1px solid ${badge.border}`,
                              }}>
                                {client.statut === 'VIP' ? '⭐ ' : client.statut === 'Premium' ? '💎 ' : ''}
                                {client.statut}
                              </span>
                            </td>

                            {/* Actions */}
                            <td style={styles.td}>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button style={styles.btnModifier} onClick={() => ouvrirModification(client)}>
                                  ✏️ Modifier
                                </button>
                                <button style={styles.btnSupprimer} onClick={() => ouvrirConfirmation(client.id)}>
                                  🗑 Suppr.
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          /* ===== AUTRES PAGES (Chambres / Statistiques / Paramètres) ===== */
          pageActive
        )}
      </main>

      {/* ===== MODAL FORMULAIRE AJOUT / MODIFICATION ===== */}
      {showForm && (
        <div
          style={styles.backdrop}
          onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
        >
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitre}>
                {editClient ? '✏️ Modifier le client' : '➕ Ajouter un client'}
              </div>
              <button style={styles.btnFermer} onClick={() => setShowForm(false)}>✕</button>
            </div>

            <div style={styles.modalBody}>
              {formErreur && <div style={styles.alerte}>{formErreur}</div>}

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Prénom *</label>
                  <input name="prenom" value={formData.prenom} onChange={handleChange}
                    placeholder="Mohamed" style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Nom *</label>
                  <input name="nom" value={formData.nom} onChange={handleChange}
                    placeholder="Trabelsi" style={styles.input} />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email *</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="m.trabelsi@email.com" style={styles.input} />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Téléphone</label>
                <input name="telephone" value={formData.telephone} onChange={handleChange}
                  placeholder="+216 XX XXX XXX" style={styles.input} />
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Numéro chambre *</label>
                  <input name="chambre" value={formData.chambre} onChange={handleChange}
                    placeholder="101" style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Statut</label>
                  <select name="statut" value={formData.statut} onChange={handleChange} style={styles.input}>
                    <option value="Standard">Standard</option>
                    <option value="Premium">Premium</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Date Check-in *</label>
                  <input name="checkin" type="date" value={formData.checkin}
                    onChange={handleChange} style={styles.input} />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Date Check-out *</label>
                  <input name="checkout" type="date" value={formData.checkout}
                    onChange={handleChange} style={styles.input} />
                </div>
              </div>
            </div>

            <div style={styles.modalFooter}>
              <button style={styles.btnAnnuler} onClick={() => setShowForm(false)}>Annuler</button>
              <button style={styles.btnSauvegarder} onClick={sauvegarder}>
                {editClient ? '💾 Sauvegarder' : '➕ Ajouter'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAL CONFIRMATION SUPPRESSION ===== */}
      {showConfirm && (
        <div
          style={styles.backdrop}
          onClick={(e) => e.target === e.currentTarget && setShowConfirm(false)}
        >
          <div style={{ ...styles.modal, maxWidth: '420px', textAlign: 'center' }}>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗑</div>
              <h2 style={{ color: '#1a1a2e', marginBottom: '0.5rem' }}>Supprimer ce client ?</h2>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Cette action est irréversible. Le client sera définitivement supprimé.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                <button style={styles.btnAnnuler} onClick={() => setShowConfirm(false)}>Annuler</button>
                <button
                  style={{ ...styles.btnSauvegarder, background: '#c0392b' }}
                  onClick={confirmerSuppression}
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// ============================================================
// STYLES
// ============================================================
const styles = {
  page:           { display: 'flex', minHeight: '100vh', fontFamily: "'Segoe UI', sans-serif", background: '#f0f4f8' },

  // Sidebar
  sidebar:        { width: '260px', background: 'linear-gradient(180deg, #003B6F 0%, #006B9F 100%)', display: 'flex', flexDirection: 'column', padding: '1.5rem 0', minHeight: '100vh', position: 'sticky', top: 0, flexShrink: 0 },
  logoWrap:       { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 1.25rem', marginBottom: '1.5rem' },
  logoCircle:     { width: '48px', height: '48px', background: 'rgba(255,255,255,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoNom:        { color: 'white', fontWeight: 700, fontSize: '1.1rem', fontFamily: 'Georgia' },
  logoSous:       { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', letterSpacing: '1px' },
  divider:        { height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0 1.25rem 1.25rem' },
  nav:            { display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0 0.75rem' },
  navItem:        { display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '8px', color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', cursor: 'pointer', transition: 'all 0.2s' },
  navActif:       { background: 'rgba(255,255,255,0.15)', color: 'white', fontWeight: 600 },
  navIcon:        { fontSize: '1rem' },
  userBox:        { margin: '0 0.75rem', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.6rem' },
  userAvatar:     { width: '34px', height: '34px', borderRadius: '50%', background: '#00A9A5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 },
  userEmail:      { color: 'white', fontSize: '0.75rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '120px' },
  userRole:       { color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem' },
  btnLogout:      { background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '1rem', padding: '0.25rem' },

  // Contenu principal
  main:           { flex: 1, padding: '2rem', overflowX: 'hidden' },
  header:         { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' },
  headerTitre:    { fontSize: '1.6rem', fontWeight: 700, color: '#003B6F', fontFamily: 'Georgia', margin: 0 },
  headerSous:     { color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' },
  btnAjouter:     { background: 'linear-gradient(135deg, #006B9F, #00A9A5)', color: 'white', border: 'none', borderRadius: '10px', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,107,159,0.3)' },

  // Stats
  statsGrid:      { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem', marginBottom: '1.75rem' },
  statCard:       { background: 'white', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  statIcone:      { fontSize: '1.5rem', marginBottom: '0.25rem' },
  statNombre:     { fontSize: '1.8rem', fontWeight: 700, color: '#003B6F', fontFamily: 'Georgia' },
  statLabel:      { fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' },

  // Tableau
  panel:          { background: 'white', borderRadius: '14px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', overflow: 'hidden' },
  panelHeader:    { padding: '1rem 1.5rem', borderBottom: '1px solid #f0f4f8', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' },
  searchWrap:     { display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, background: '#f5f8fb', borderRadius: '8px', padding: '0.5rem 1rem', border: '1.5px solid #e2e8f0' },
  searchIcon:     { fontSize: '0.9rem' },
  searchInput:    { border: 'none', background: 'none', outline: 'none', flex: 1, fontSize: '0.875rem', color: '#333' },
  compteur:       { fontSize: '0.8rem', color: '#888', whiteSpace: 'nowrap' },
  table:          { width: '100%', borderCollapse: 'collapse' },
  theadRow:       { background: '#f5f8fb' },
  th:             { padding: '0.9rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#006B9F', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #e2e8f0' },
  tr:             { transition: 'background 0.15s' },
  td:             { padding: '0.9rem 1rem', verticalAlign: 'middle', borderBottom: '1px solid #f0f4f8' },
  avatar:         { width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 },
  chambreBadge:   { background: '#e3f2fd', color: '#1565c0', borderRadius: '20px', padding: '0.25rem 0.75rem', fontSize: '0.8rem', fontWeight: 600, display: 'inline-block' },
  badge:          { padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 },
  vide:           { textAlign: 'center', padding: '3rem', color: '#aaa' },
  btnModifier:    { background: '#e3f2fd', color: '#1565c0', border: 'none', borderRadius: '6px', padding: '0.4rem 0.75rem', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 500 },
  btnSupprimer:   { background: '#fef2f2', color: '#c0392b', border: 'none', borderRadius: '6px', padding: '0.4rem 0.75rem', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 500 },

  // Modal
  backdrop:       { position: 'fixed', inset: 0, background: 'rgba(0,30,70,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal:          { background: 'white', borderRadius: '16px', width: '100%', maxWidth: '540px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  modalHeader:    { padding: '1.25rem 1.5rem', background: 'linear-gradient(135deg, #003B6F, #006B9F)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  modalTitre:     { color: 'white', fontWeight: 700, fontSize: '1.05rem' },
  btnFermer:      { background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', fontSize: '0.8rem' },
  modalBody:      { padding: '1.5rem' },
  modalFooter:    { padding: '1rem 1.5rem', borderTop: '1px solid #f0f4f8', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' },
  formRow:        { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  formGroup:      { marginBottom: '1rem' },
  label:          { display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#003B6F', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.4rem' },
  input:          { width: '100%', padding: '0.7rem 0.9rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box', color: '#333' },
  alerte:         { background: '#fef2f2', color: '#c0392b', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem', border: '1px solid #fecaca' },
  btnAnnuler:     { padding: '0.65rem 1.25rem', border: '1.5px solid #e2e8f0', background: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem' },
  btnSauvegarder: { padding: '0.65rem 1.5rem', background: 'linear-gradient(135deg, #006B9F, #00A9A5)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 },
};

export default Dashboard;