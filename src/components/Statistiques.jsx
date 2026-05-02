function Statistiques() {
  // Données pour les graphiques (simulées)
  const reservationsMois = [
    { mois: 'Jan', val: 45 },
    { mois: 'Fév', val: 52 },
    { mois: 'Mar', val: 78 },
    { mois: 'Avr', val: 110 },
    { mois: 'Mai', val: 130 },
    { mois: 'Jun', val: 175 },
    { mois: 'Jul', val: 210 },
    { mois: 'Aoû', val: 198 },
    { mois: 'Sep', val: 145 },
    { mois: 'Oct', val: 98 },
    { mois: 'Nov', val: 67 },
    { mois: 'Déc', val: 88 },
  ];

  const maxVal      = Math.max(...reservationsMois.map(r => r.val));
  const revenus     = [120, 145, 210, 310, 380, 510, 620, 590, 430, 290, 200, 260];
  const maxRevenu   = Math.max(...revenus);

  const repartition = [
    { label: 'Standard', val: 45, couleur: '#006B9F' },
    { label: 'Premium',  val: 30, couleur: '#00A9A5' },
    { label: 'VIP',      val: 25, couleur: '#E87722' },
  ];

  const nationalites = [
    { pays: '🇹🇳 Tunisie',       nb: 120 },
    { pays: '🇫🇷 France',        nb: 95  },
    { pays: '🇩🇪 Allemagne',     nb: 60  },
    { pays: '🇬🇧 Royaume-Uni',   nb: 45  },
    { pays: '🇮🇹 Italie',        nb: 38  },
  ];

  const maxNat = Math.max(...nationalites.map(n => n.nb));

  return (
    <div>
      {/* En-tête */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={t.titre}>Statistiques</h1>
        <p style={t.sous}>Année 2025 · TUI Blue Palm Beach Hammamet</p>
      </div>

      {/* KPIs */}
      <div style={t.kpiGrid}>
        {[
          { label: 'Réservations totales', val: '1 386',  icone: '📅', couleur: '#006B9F', delta: '+12%' },
          { label: 'Revenu annuel',         val: '412 K TND', icone: '💰', couleur: '#2e7d32', delta: '+8%' },
          { label: 'Taux occupation moyen', val: '73%',   icone: '📊', couleur: '#E87722', delta: '+5%' },
          { label: 'Satisfaction clients',  val: '4.7/5', icone: '⭐', couleur: '#b8860b', delta: '+0.2' },
        ].map((k, i) => (
          <div key={i} style={{ ...t.kpiCard, borderLeft: `4px solid ${k.couleur}` }}>
            <div style={t.kpiIcone}>{k.icone}</div>
            <div style={{ ...t.kpiVal, color: k.couleur }}>{k.val}</div>
            <div style={t.kpiLabel}>{k.label}</div>
            <div style={{ ...t.kpiDelta, color: '#2e7d32' }}>↑ {k.delta} vs 2024</div>
          </div>
        ))}
      </div>

      {/* Ligne 1 : Réservations + Répartition */}
      <div style={t.row2}>

        {/* Graphique réservations (barres CSS) */}
        <div style={t.panel}>
          <div style={t.panelTitre}>📅 Réservations par mois</div>
          <div style={t.barChart}>
            {reservationsMois.map((r, i) => (
              <div key={i} style={t.barCol}>
                <div style={t.barValLabel}>{r.val}</div>
                <div style={t.barTrack}>
                  <div style={{
                    ...t.barFill,
                    height: `${(r.val / maxVal) * 100}%`,
                    background: i === 6
                      ? 'linear-gradient(180deg, #E87722, #f4a261)'
                      : 'linear-gradient(180deg, #006B9F, #00A9A5)',
                  }} />
                </div>
                <div style={t.barMois}>{r.mois}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Graphique répartition clients */}
        <div style={{ ...t.panel, minWidth: '240px', maxWidth: '300px' }}>
          <div style={t.panelTitre}>👥 Répartition clients</div>
          <div style={{ marginTop: '1rem' }}>
            {repartition.map((r, i) => (
              <div key={i} style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#333' }}>{r.label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: r.couleur }}>{r.val}%</span>
                </div>
                <div style={t.progressTrack}>
                  <div style={{ ...t.progressFill, width: `${r.val}%`, background: r.couleur }} />
                </div>
              </div>
            ))}
          </div>

          {/* Légende visuelle */}
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f5f8fb', borderRadius: '10px' }}>
            {repartition.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: r.couleur }} />
                <span style={{ fontSize: '0.8rem', color: '#555' }}>{r.label} — {r.val}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ligne 2 : Revenus + Nationalités */}
      <div style={t.row2}>

        {/* Graphique revenus (courbe simulée avec barres fines) */}
        <div style={t.panel}>
          <div style={t.panelTitre}>💰 Revenus mensuels (milliers TND)</div>
          <div style={t.barChart}>
            {revenus.map((r, i) => (
              <div key={i} style={t.barCol}>
                <div style={{ ...t.barValLabel, color: '#2e7d32' }}>{r}</div>
                <div style={t.barTrack}>
                  <div style={{
                    ...t.barFill,
                    height: `${(r / maxRevenu) * 100}%`,
                    background: 'linear-gradient(180deg, #2e7d32, #66bb6a)',
                    borderRadius: '4px 4px 0 0',
                  }} />
                </div>
                <div style={t.barMois}>{reservationsMois[i].mois}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top nationalités */}
        <div style={{ ...t.panel, minWidth: '240px', maxWidth: '300px' }}>
          <div style={t.panelTitre}>🌍 Top nationalités</div>
          <div style={{ marginTop: '1rem' }}>
            {nationalites.map((n, i) => (
              <div key={i} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontSize: '0.875rem', color: '#333' }}>{n.pays}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#006B9F' }}>{n.nb}</span>
                </div>
                <div style={t.progressTrack}>
                  <div style={{
                    ...t.progressFill,
                    width: `${(n.nb / maxNat) * 100}%`,
                    background: `hsl(${200 + i * 15}, 60%, ${45 + i * 5}%)`,
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const t = {
  titre:         { fontSize: '1.6rem', fontWeight: 700, color: '#003B6F', fontFamily: 'Georgia', margin: 0 },
  sous:          { color: '#888', fontSize: '0.85rem', marginTop: '0.25rem' },
  kpiGrid:       { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  kpiCard:       { background: 'white', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  kpiIcone:      { fontSize: '1.5rem', marginBottom: '0.5rem' },
  kpiVal:        { fontSize: '1.6rem', fontWeight: 700, fontFamily: 'Georgia' },
  kpiLabel:      { fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0.2rem 0' },
  kpiDelta:      { fontSize: '0.78rem', fontWeight: 600 },
  row2:          { display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' },
  panel:         { background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', flex: 1, minWidth: '300px' },
  panelTitre:    { fontWeight: 700, color: '#003B6F', fontSize: '0.95rem', marginBottom: '0.5rem' },
  barChart:      { display: 'flex', alignItems: 'flex-end', gap: '6px', height: '180px', marginTop: '1rem' },
  barCol:        { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 },
  barValLabel:   { fontSize: '0.65rem', color: '#888', marginBottom: '4px', fontWeight: 600 },
  barTrack:      { width: '100%', flex: 1, display: 'flex', alignItems: 'flex-end', background: '#f5f8fb', borderRadius: '4px', overflow: 'hidden' },
  barFill:       { width: '100%', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease' },
  barMois:       { fontSize: '0.65rem', color: '#999', marginTop: '4px', textAlign: 'center' },
  progressTrack: { height: '8px', background: '#f0f4f8', borderRadius: '4px', overflow: 'hidden' },
  progressFill:  { height: '100%', borderRadius: '4px', transition: 'width 0.5s ease' },
};

export default Statistiques;