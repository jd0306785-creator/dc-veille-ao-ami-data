// Données de veille AO/AMI BTP — synchronisées automatiquement (routine quotidienne).
// Fichier volontairement allégé : uniquement des faits publics (titre, client, pays,
// type, tier, lien, échéance). Aucune analyse stratégique interne DC n'est publiée ici.
const OFFRES_WEB_META = {
  derniereMiseAJour: '2026-12-18',
  modeMiseAJour: 'automatique (routine quotidienne 7h)'
};

const OFFRES_WEB = [
  {
    id: 'ao_mrt_dpef_technopole_darnaim_2026',
    titre: "Mauritanie : Construction du technopôle de Dar Naïm (Lot 1) — Projet PAFPEJ",
    client: "DPEF (Délégation à la Promotion de l'Emploi des Jeunes) pour le compte de l'État mauritanien",
    type: 'AO',
    secteur: "Bâtiment — construction d'un technopôle de formation professionnelle",
    pays: 'Mauritanie',
    tier: 'A',
    quickWin: false,
    quickWinNote: "Délai d'exécution de 24 mois, au-delà du seuil quick-win (≤12-18 mois)",
    source: 'Banque islamique de développement (BIsD) — avis de passation de marché, projet MRT 1056',
    lien: 'https://www.isdb.org/project-procurement/fr/node/4329',
    deadline: '2026-12-22'
  },
  {
    id: 'ao_mrt_dpef_centreformation_almina_2026',
    titre: "Mauritanie : Construction du centre de formation professionnelle d'Al Mina (Lot 2) — Projet PAFPEJ",
    client: "DPEF (Délégation à la Promotion de l'Emploi des Jeunes) pour le compte de l'État mauritanien",
    type: 'AO',
    secteur: "Bâtiment — construction d'un centre de formation professionnelle",
    pays: 'Mauritanie',
    tier: 'A',
    quickWin: true,
    quickWinNote: "Délai d'exécution de 18 mois, lot unique, corps de métier bâtiment cœur de métier DC",
    source: 'Banque islamique de développement (BIsD) — avis de passation de marché, projet MRT 1056',
    lien: 'https://www.isdb.org/project-procurement/fr/node/4329',
    deadline: '2026-12-22'
  }
];
