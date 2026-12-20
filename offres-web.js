// Données de veille AO/AMI BTP — synchronisées automatiquement (routine quotidienne).
// Fichier volontairement allégé : uniquement des faits publics (titre, client, pays,
// type, tier, lien, échéance). Aucune analyse stratégique interne DC n'est publiée ici.
const OFFRES_WEB_META = {
  derniereMiseAJour: '2026-12-20',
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
  },
  {
    id: 'ao_sn_ageroute_pcza_amenagements_connexes_phase2_2026',
    titre: "Sénégal : Construction d'aménagements connexes (salles de classe, poste de santé, marché, PTFM etc.) — Phase 2, projet PCZA",
    client: "AGEROUTE Sénégal pour le compte du Projet d'Amélioration de la Connectivité dans les Zones de production Agricole (PCZA)",
    type: 'AO',
    secteur: 'Bâtiment — petits ouvrages collectifs (salles de classe, poste de santé, marché, plateforme multifonctionnelle)',
    pays: 'Sénégal',
    tier: 'B',
    quickWin: false,
    quickWinNote: "Corps de métier bâtiment cœur de DC, mais durée d'exécution, nombre de sites et modalités de paiement non confirmés dans les sources publiques consultées",
    source: "AGEROUTE Sénégal — réf. SN-AGEROUTE-567712-CW-RFB, projet PCZA financé par la Banque mondiale (IDA)",
    lien: 'https://allbusiness.africa/tenders/construction-damenagements-connexes-salles-de-classe-poste-de-sante-marche-ptfm-etc-phase-2',
    deadline: '2027-01-07'
  }
];
