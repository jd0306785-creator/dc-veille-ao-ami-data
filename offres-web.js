// Données de veille AO/AMI BTP — synchronisées automatiquement (routine quotidienne).
// Fichier volontairement allégé : uniquement des faits publics (titre, client, pays,
// type, tier, lien, échéance). Aucune analyse stratégique interne DC n'est publiée ici.
const OFFRES_WEB_META = {
  derniereMiseAJour: '2026-12-06',
  modeMiseAJour: 'automatique (routine quotidienne 7h)'
};

const OFFRES_WEB = [
  {
    id: 'sn_pnud_creche_mac_liberte6_2026',
    titre: "Construction d'un bâtiment pour la crèche de la Maison d'Arrêt et de Correction (MAC) de Liberté 6 (Dakar)",
    client: 'PNUD Sénégal (réf. UNDP-SEN-00641)',
    type: 'AO',
    secteur: 'Bâtiment — construction neuve, petit équipement social',
    pays: 'Sénégal',
    tier: 'A',
    quickWin: true,
    quickWinNote: "Lot unique, bâtiment de petite taille, client PNUD (paiement fiable, décomptes/avance habituels) — durée d'exécution exacte non confirmée dans les sources consultées, à vérifier dans le DAO avant engagement",
    source: 'UNGM (avis publié le 24/11/2026)',
    lien: 'https://www.ungm.org/Public/Notice/323524',
    deadline: '2026-12-14'
  },
  {
    id: 'ci_pdzta2_zuenoula_kongasso_mankono_route_pont_2026',
    titre: "Travaux de construction de la route Zuénoula–Kongasso–Mankono (~75 km), d'un pont sur le Béré et de 13 km de voiries urbaines à Zuénoula/Kongasso/Mankono (PDZTA-2, avis AOI n° T 1505/2026)",
    client: "Ministère des Infrastructures et de l'Entretien routier (Côte d'Ivoire) — financement Banque africaine de développement (BAD) et Banque asiatique d'investissement pour les infrastructures (BAII/AIIB, prêt L1002A)",
    type: 'AO',
    secteur: "Génie civil / VRD — construction routière, ouvrage d'art (pont) et voiries urbaines",
    pays: "Côte d'Ivoire",
    tier: 'A',
    quickWin: false,
    quickWinNote: "Financement Tier A (BAD/AIIB) sécurisant pour les paiements, mais lot combiné route + pont + voiries urbaines (pas un lot simple) et durée d'exécution, avance de démarrage et modalités de décompte non confirmées dans les sources consultées — à confirmer dans le DAO avant engagement",
    source: "Banque asiatique d'investissement pour les infrastructures (AIIB) — avis relayé en ligne, lien à revérifier avant usage",
    lien: 'https://www.aiib.org/en/projects/details/2026/_download/Cote/avis-dappel-doffres-dao-travaux-zuenoula-mankonologo.pdf',
    deadline: '2026-12-15'
  },
  {
    id: 'gm_fao_centre_peche_banjul_batiment_2026',
    titre: "Construction d'un bâtiment de bureaux, de magasins d'équipements de pêche et d'un hangar de réparation de filets pour le centre de pêche communautaire de Banjul",
    client: 'FAO Gambie',
    type: 'AO',
    secteur: 'Bâtiment — construction neuve, petit équipement',
    pays: 'Gambie',
    tier: 'A',
    quickWin: true,
    quickWinNote: "Petit bâtiment, client FAO (paiement fiable, décomptes/avance habituels) — durée d'exécution exacte non confirmée dans les sources consultées, à vérifier dans le DAO avant engagement",
    source: 'UNGM (avis publié le 17/11/2026)',
    lien: 'https://www.ungm.org/Public/Notice/322876',
    deadline: '2026-12-15'
  },
  {
    id: 'gm_fao_structures_berge_banjul_2026',
    titre: "Travaux de construction de structures de berge (« Proposed Banjul Shore Structures »)",
    client: 'FAO Gambie (réf. 2026/FRGAM/FRGAM/139107)',
    type: 'AO',
    secteur: 'Génie civil / VRD — ouvrage de berge, infrastructure côtière',
    pays: 'Gambie',
    tier: 'A',
    quickWin: false,
    quickWinNote: "Financement Tier A (FAO) sécurisant, mais nature exacte de l'ouvrage (ampleur, lots, durée, avance de démarrage) non confirmée dans les sources consultées — à vérifier dans le DAO avant engagement",
    source: 'UNGM (avis publié le 20/11/2026)',
    lien: 'https://www.ungm.org/Public/Notice/323197',
    deadline: '2026-12-15'
  }
];
