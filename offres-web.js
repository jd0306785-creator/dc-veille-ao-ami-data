// Données de veille AO/AMI BTP — synchronisées automatiquement (routine quotidienne).
// Fichier volontairement allégé : uniquement des faits publics (titre, client, pays,
// type, tier, lien, échéance). Aucune analyse stratégique interne DC n'est publiée ici.
const OFFRES_WEB_META = {
  derniereMiseAJour: '2026-12-22',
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
    id: 'ao_benin_maep_entrepots_agricoles_pdicva_2026',
    titre: "Bénin : Construction de trois entrepôts de stockage agricole (300 t chacun, 900 t au total) à Alétan, Wéna et Tondikoaria — projet PDI-CVA",
    client: "Ministère de l'Agriculture, de l'Élevage et de la Pêche (MAEP) — projet de développement intégré des chaînes de valeurs agricoles (PDI-CVA), réf. T_PDI-CVA_122215",
    type: 'AO',
    secteur: 'Bâtiment — construction neuve de magasins/entrepôts de stockage agricole (3 lots distincts)',
    pays: 'Bénin',
    tier: 'C',
    quickWin: true,
    quickWinNote: "Petits bâtiments simples (entrepôts de 300 t), 3 lots distincts (pas de groupement lourd), corps de métier bâtiment cœur de DC — mais ce lot serait financé sur le budget national (d'où tier C) alors que le PDI-CVA est globalement financé par la BID ; durée d'exécution, avance et décomptes non confirmés dans les sources consultées, à vérifier dans le DAO",
    source: "Ministère de l'Agriculture, de l'Élevage et de la Pêche (Bénin) — addendum du 16/12/2026 relayé par Beninwebtv",
    lien: 'https://beninwebtv.bj/benin-entrepots-agricoles-appel-offres-29-decembre-2026/',
    deadline: '2026-12-29'
  },
  {
    id: 'ao_niger_bceao_reamenagement_10eetage_niamey_2026',
    titre: "[Zone à risque sécuritaire] Niger : Travaux de réaménagement des locaux du 10e étage de l'Agence principale de la BCEAO à Niamey",
    client: 'BCEAO — Agence principale de Niamey',
    type: 'AO',
    secteur: 'Bâtiment — réaménagement/aménagement intérieur de bureaux (environ 600 m², 12 lots)',
    pays: 'Niger',
    tier: 'A',
    quickWin: false,
    quickWinNote: "Financement Tier A (ressources propres BCEAO) sécurisant et surface réduite (~600 m²), mais marché subdivisé en 12 lots (pas un lot unique/petit nombre) et Niger classé zone à risque sécuritaire par DC — à examiner avec prudence",
    source: "BCEAO — avis d'appel d'offres, visite des lieux tenue le 15/12/2026",
    lien: 'https://www.bceao.int/index.php/fr/appels-offres/travaux-de-reamenagement-des-locaux-du-10-etage-de-lagence-principale-de-la-bceao',
    deadline: '2026-12-24'
  },
  {
    id: 'ao_mali_bceao_renovation_logements_sikasso_2026',
    titre: "[Zone à risque sécuritaire] Mali : Travaux de rénovation des logements de l'Agence auxiliaire de Sikasso (BCEAO)",
    client: 'BCEAO — Agence auxiliaire de Sikasso',
    type: 'AO',
    secteur: "Bâtiment — rénovation de logements de fonction/de passage",
    pays: 'Mali',
    tier: 'A',
    quickWin: false,
    quickWinNote: "Financement Tier A (ressources propres BCEAO) sécurisant et petit ouvrage de rénovation (probablement courte durée), mais Mali classé zone à risque sécuritaire par DC et modalités de paiement (avance, décomptes) non confirmées dans les sources consultées — à examiner avec prudence",
    source: "BCEAO — avis d'appel d'offres",
    lien: 'https://www.bceao.int/fr/appels-offres/travaux-de-renovation-des-logements-de-lagence-auxiliaire-de-sikasso',
    deadline: '2026-12-23'
  }
];
