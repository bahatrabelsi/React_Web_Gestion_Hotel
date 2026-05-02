import { useState } from 'react';

// Données initiales des chambres
const chambresInitiales = [
  { id: 1, numero: '101', type: 'Simple',  etage: 1, vue: 'Jardin', prix: 120, statut: 'Disponible',  client: ''               },
  { id: 2, numero: '102', type: 'Double',  etage: 1, vue: 'Mer',    prix: 200, statut: 'Occupée',     client: 'Sami Hamdi'     },
  { id: 3, numero: '103', type: 'Suite',   etage: 1, vue: 'Mer',    prix: 350, statut: 'Occupée',     client: 'Leila Mansouri' },
  { id: 4, numero: '201', type: 'Double',  etage: 2, vue: 'Jardin', prix: 180, statut: 'Disponible',  client: ''               },
  { id: 5, numero: '202', type: 'Simple',  etage: 2, vue: 'Piscine',prix: 140, statut: 'Maintenance', client: ''               },
  { id: 6, numero: '203', type: 'Suite',   etage: 2, vue: 'Mer',    prix: 380, statut: 'Disponible',  client: ''               },
  { id: 7, numero: '301', type: 'Double',  etage: 3, vue: 'Mer',    prix: 220, statut: 'Occupée',     client: 'Jean Dupont'    },
  { id: 8, numero: '302', type: 'Simple',  etage: 3, vue: 'Jardin', prix: 130, statut: 'Disponible',  client: ''               },
  { id: 9, numero: '303', type: 'Suite',   etage: 3, vue: 'Mer',    prix: 420, statut: 'Disponible',  client: ''               },
];

function Chambres() {
  const [chambres, setChambres]   = useState(chambresInitiales);
  const [filtre, setFiltre]       = useState('Tous');
  const [showForm, setShowForm]   = useState(false);
  const [editChambre, setEditChambre] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deletingId, setDeletingId]   = useState(null);
  const [formData, setFormData]   = useState({
    numero: '', type: 'Simple', etage: '1',
    vue: 'Mer', prix: '', statut: 'Disponible', client: '',
  });

  // Filtres
  const filtres    = ['Tous', 'Disponible', 'Occupée', 'Maintenance'];
  const chambresAffichees = filtre === 'Tous'
    ? chambres
    : chambres.filter(c => c.statut === filtre);

  // Stats rapides
  const nbDispo  = chambres.filter(c => c.statut === 'Disponible').length;
  const nbOccup  = chambres.filter(c => c.statut === 'Occupée').length;
  const nbMaint  = chambres.filter(c => c.statut === 'Maintenance').length;
  const tauxOccu = Math.round((nbOccup / chambres.length) * 100);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const ouvrirAjout = () => {
    setEditChambre(null);
    setFormData({ numero: '', type: 'Simple', etage: '1', vue: 'Mer', prix: '', statut: 'Disponible', client: '' });
    setShowForm(true);
  };

  const ouvrirModif = (c) => {
    setEditChambre(c);
    setFormData({ ...c });
    setShowForm(true);
  };

  const sauvegarder = () => {
    if (!formData.numero || !formData.prix) return;
    if (editChambre) {
      setChambres(chambres.map(c =>
        c.id === editChambre.id ? { ...formData, id: editChambre.id, prix: Number(formData.prix) } : c
      ));
    } else {
      setChambres([...chambres, { ...formData, id: Date.now(), prix: Number(formData.prix) }]);
    }
    setShowForm(false);
  };

  const confirmerSuppression = () => {
    setChambres(chambres.filter(c => c.id !== deletingId));
    setShowConfirm(false);
  };

  // Couleurs selon statut
  const couleurStatut = (s) => ({
    Disponible:  { bg: '#e8f5e9', color: '#2e7d32', point: '#4caf50' },
    Occupée:     { bg: '#fff3e0', color: '#e65100', point: '#ff9800' },
    Maintenance: { bg: '#fce4ec', color: '#880e4f', point: '#e91e63' },
  }[s] || {});

  const iconeType = (t) => ({ Suite: '🌟', Double: '🛏', Simple: '🪑' }[t] || '🛏');

  return (
    <div>
      {/* En-tête */}
      <div style={s.header}>
        <div>
          <h1 style={s.titre}>Gestion des chambres</h1>
          <p style={s.sous}>{chambres.length} chambres au total · Hammamet</p>
        </div>
        <button style={s.btnAjouter} onClick={ouvrirAjout}>+ Ajouter chambre</button>
      </div>

      {/* Cartes statistiques */}
      <div style={s.statsGrid}>
        {[
          { label: 'Disponibles', val: nbDispo,  icone: '✅', couleur: '#2e7d32', bg: '#e8f5e9' },
          { label: 'Occupées',    val: nbOccup,  icone: '🔑', couleur: '#e65100', bg: '#fff3e0' },
          { label: 'Maintenance', val: nbMaint,  icone: '🔧', couleur: '#880e4f', bg: '#fce4ec' },
          { label: "Taux d'occupation", val: tauxOccu + '%', icone: '📈', couleur: '#006B9F', bg: '#e3f2fd' },
        ].map((stat, i) => (
          <div key={i} style={{ ...s.statCard, borderTop: `4px solid ${stat.couleur}` }}>
            <div style={s.statIcone}>{stat.icone}</div>
            <div style={{ ...s.statVal, color: stat.couleur }}>{stat.val}</div>
            <div style={s.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div style={s.filtresWrap}>
        {filtres.map(f => (
          <button
            key={f}
            style={{ ...s.btnFiltre, ...(filtre === f ? s.btnFiltreActif : {}) }}
            onClick={() => setFiltre(f)}
          >
            {f} {f !== 'Tous' && `(${chambres.filter(c => c.statut === f).length})`}
          </button>
        ))}
      </div>

      {/* Grille des chambres */}
      <div style={s.grid}>
        {chambresAffichees.map(c => {
          const cs = couleurStatut(c.statut);
          return (
            <div key={c.id} style={s.card}>
              <div style={s.cardHeader}>
                <div style={s.cardNumero}>
                  {iconeType(c.type)} Chambre {c.numero}
                </div>
                <span style={{ ...s.badgeStatut, background: cs.bg, color: cs.color }}>
                  <span style={{ ...s.point, background: cs.point }} />
                  {c.statut}
                </span>
              </div>

              <div style={s.cardBody}>
                <div style={s.ligne}><span style={s.liLabel}>Type</span><span style={s.liVal}>{c.type}</span></div>
                <div style={s.ligne}><span style={s.liLabel}>Étage</span><span style={s.liVal}>{c.etage}</span></div>
                <div style={s.ligne}><span style={s.liLabel}>Vue</span><span style={s.liVal}>🌊 {c.vue}</span></div>
                <div style={s.ligne}><span style={s.liLabel}>Prix/nuit</span><span style={{ ...s.liVal, color: '#006B9F', fontWeight: 700 }}>{c.prix} TND</span></div>
                {c.client && (
                  <div style={s.ligne}><span style={s.liLabel}>Client</span><span style={{ ...s.liVal, color: '#333' }}>👤 {c.client}</span></div>
                )}
              </div>

              <div style={s.cardFooter}>
                <button style={s.btnMod} onClick={() => ouvrirModif(c)}>✏️ Modifier</button>
                <button style={s.btnSup} onClick={() => { setDeletingId(c.id); setShowConfirm(true); }}>🗑</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal formulaire */}
      {showForm && (
        <div style={s.backdrop} onClick={e => e.target === e.currentTarget && setShowForm(false)}>
          <div style={s.modal}>
            <div style={s.modalHeader}>
              <span style={{ color: 'white', fontWeight: 700 }}>
                {editChambre ? '✏️ Modifier la chambre' : '➕ Nouvelle chambre'}
              </span>
              <button style={s.btnX} onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div style={s.modalBody}>
              <div style={s.formRow}>
                <div><label style={s.label}>Numéro *</label><input name="numero" value={formData.numero} onChange={handleChange} placeholder="101" style={s.input} /></div>
                <div><label style={s.label}>Prix/nuit (TND) *</label><input name="prix" type="number" value={formData.prix} onChange={handleChange} placeholder="150" style={s.input} /></div>
              </div>
              <div style={s.formRow}>
                <div>
                  <label style={s.label}>Type</label>
                  <select name="type" value={formData.type} onChange={handleChange} style={s.input}>
                    <option>Simple</option><option>Double</option><option>Suite</option>
                  </select>
                </div>
                <div>
                  <label style={s.label}>Étage</label>
                  <select name="etage" value={formData.etage} onChange={handleChange} style={s.input}>
                    {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div style={s.formRow}>
                <div>
                  <label style={s.label}>Vue</label>
                  <select name="vue" value={formData.vue} onChange={handleChange} style={s.input}>
                    <option>Mer</option><option>Jardin</option><option>Piscine</option>
                  </select>
                </div>
                <div>
                  <label style={s.label}>Statut</label>
                  <select name="statut" value={formData.statut} onChange={handleChange} style={s.input}>
                    <option>Disponible</option><option>Occupée</option><option>Maintenance</option>
                  </select>
                </div>
              </div>
              <div><label style={s.label}>Client (si occupée)</label><input name="client" value={formData.client} onChange={handleChange} placeholder="Nom du client" style={s.input} /></div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnAnn} onClick={() => setShowForm(false)}>Annuler</button>
              <button style={s.btnSav} onClick={sauvegarder}>💾 Sauvegarder</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal confirmation suppression */}
      {showConfirm && (
        <div style={s.backdrop} onClick={e => e.target === e.currentTarget && setShowConfirm(false)}>
          <div style={{ ...s.modal, maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ padding: '2rem' }}>
              <div style={{ fontSize: '3rem' }}>🗑</div>
              <h2 style={{ color: '#003B6F', margin: '1rem 0 0.5rem' }}>Supprimer cette chambre ?</h2>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Cette action est irréversible.</p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                <button style={s.btnAnn} onClick={() => setShowConfirm(false)}>Annuler</button>
                <button style={{ ...s.btnSav, background: '#c0392b' }} onClick={confirmerSuppression}>Supprimer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Styles
const s = {
  header:       { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' },
  titre:        { fontSize: '1.6rem', fontWeight: 700, color: '#003B6F', fontFamily: 'Georgia', margin: 0 },
  sous:         { color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' },
  btnAjouter:   { background: 'linear-gradient(135deg, #006B9F, #00A9A5)', color: 'white', border: 'none', borderRadius: '10px', padding: '0.75rem 1.5rem', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' },
  statsGrid:    { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  statCard:     { background: 'white', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  statIcone:    { fontSize: '1.5rem', marginBottom: '0.5rem' },
  statVal:      { fontSize: '1.8rem', fontWeight: 700, fontFamily: 'Georgia' },
  statLabel:    { fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' },
  filtresWrap:  { display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' },
  btnFiltre:    { padding: '0.5rem 1.1rem', border: '1.5px solid #e2e8f0', borderRadius: '20px', background: 'white', color: '#555', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 500 },
  btnFiltreActif:{ background: '#006B9F', color: 'white', border: '1.5px solid #006B9F' },
  grid:         { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' },
  card:         { background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.07)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  cardHeader:   { padding: '1rem', background: 'linear-gradient(135deg, #003B6F, #006B9F)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardNumero:   { color: 'white', fontWeight: 700, fontSize: '1rem' },
  badgeStatut:  { padding: '0.25rem 0.65rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' },
  point:        { width: '7px', height: '7px', borderRadius: '50%', display: 'inline-block' },
  cardBody:     { padding: '1rem', flex: 1 },
  ligne:        { display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0', borderBottom: '1px solid #f5f5f5' },
  liLabel:      { color: '#999', fontSize: '0.82rem' },
  liVal:        { fontSize: '0.85rem', fontWeight: 500, color: '#444' },
  cardFooter:   { padding: '0.75rem 1rem', borderTop: '1px solid #f0f4f8', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' },
  btnMod:       { background: '#e3f2fd', color: '#1565c0', border: 'none', borderRadius: '6px', padding: '0.4rem 0.75rem', fontSize: '0.78rem', cursor: 'pointer', fontWeight: 500 },
  btnSup:       { background: '#fef2f2', color: '#c0392b', border: 'none', borderRadius: '6px', padding: '0.4rem 0.65rem', fontSize: '0.82rem', cursor: 'pointer' },
  backdrop:     { position: 'fixed', inset: 0, background: 'rgba(0,30,70,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal:        { background: 'white', borderRadius: '16px', width: '100%', maxWidth: '520px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  modalHeader:  { padding: '1.25rem 1.5rem', background: 'linear-gradient(135deg, #003B6F, #006B9F)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  modalBody:    { padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  modalFooter:  { padding: '1rem 1.5rem', borderTop: '1px solid #f0f4f8', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' },
  formRow:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  label:        { display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#003B6F', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.4rem' },
  input:        { width: '100%', padding: '0.7rem 0.9rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box' },
  btnX:         { background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer' },
  btnAnn:       { padding: '0.65rem 1.25rem', border: '1.5px solid #e2e8f0', background: 'white', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem' },
  btnSav:       { padding: '0.65rem 1.5rem', background: 'linear-gradient(135deg, #006B9F, #00A9A5)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 },
};

export default Chambres;