// Données de veille AO/AMI BTP — synchronisées automatiquement (routine quotidienne).
// Fichier volontairement allégé : uniquement des faits publics (titre, client, pays,
// type, tier, lien, échéance). Aucune analyse stratégique interne DC n'est publiée ici.
const OFFRES_WEB_META = {
  derniereMiseAJour: '2026-12-26',
  modeMiseAJour: 'automatique (routine quotidienne 7h)'
};

const OFFRES_WEB = [
  {
    id: 'ao_senegal_ageroute_pcza_amenagements_connexes_phase2_2026',
    titre: "Sénégal : Construction d'aménagements connexes (salles de classe, poste de santé, marché, PTFM, etc.) — projet PCZA, phase 2",
    client: "AGEROUTE Sénégal — Projet d'amélioration de la connectivité dans les zones de production agricole du nord et du centre (PCZA), financement Banque mondiale (crédits IDA-70550/70560/73400), réf. SN-AGEROUTE-567712-CW-RFB",
    type: 'AO',
    secteur: "Bâtiment / génie civil rural — construction de petits équipements connexes (salles de classe, poste de santé, marché, plateforme multifonctionnelle)",
    pays: 'Sénégal',
    tier: 'B',
    quickWin: true,
    quickWinNote: "Petits ouvrages ruraux simples (salles de classe, poste de santé, marché), corps de métier bâtiment cœur de DC ; financement Banque mondiale sécurisant via agence d'exécution déléguée AGEROUTE (tier B) ; avance de démarrage et modalités de décompte non confirmées dans les sources consultées, à vérifier dans le DAO",
    source: "AGEROUTE Sénégal — avis publié le 20/11/2026, relayé par l'agrégateur AllBusiness Africa",
    lien: 'https://allbusiness.africa/fr/tenders/construction-damenagements-connexes-salles-de-classe-poste-de-sante-marche-ptfm-etc-phase-2',
    deadline: '2027-01-07'
  },
  {
    id: 'ao_senegal_humanappeal_wash_ecoles_2026',
    titre: "Sénégal : Construction durable d'infrastructures WASH (eau, assainissement, hygiène) dans dix écoles de communautés vulnérables",
    client: "Human Appeal Sénégal, réf. HA-SN/SN26-41501/2026-01",
    type: 'AO',
    secteur: "Bâtiment — construction de blocs sanitaires/points d'eau scolaires (lot combinant possiblement forages et pompage solaire, périmètre exact à confirmer dans le DAO)",
    pays: 'Sénégal',
    tier: 'A',
    quickWin: true,
    quickWinNote: "ONG internationale (ressources propres/donateurs, tier A) ; 10 écoles mais ouvrages simples et répétitifs, exécution probablement courte ; part exacte construction vs. forage/équipement et modalités de paiement non confirmées dans les sources consultées, à vérifier dans le DAO",
    source: "Human Appeal Sénégal — avis relayé par l'agrégateur Biddetail",
    lien: 'https://biddetail.com/latest-tenders/116055093$6919f65d-58c3-4a01-8b22-761b02d1a4ce',
    deadline: '2026-12-28'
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
    id: 'ao_senegal_unesco_goree_barriere_vegetalisee_2026',
    titre: "Sénégal : réalisation d'une barrière végétalisée en bacs béton au Lycée d'Excellence Mariama Bâ (île de Gorée) — mesures d'urgence contre l'érosion côtière",
    client: "UNESCO — Bureau de Dakar, réf. ITB_DAK_CLT_2026_002, projet « Mesures d'urgence pour la protection de l'île de Gorée contre l'érosion côtière »",
    type: 'AO',
    secteur: 'Génie civil / VRD — ouvrage de protection côtière (barrière végétalisée en bacs béton), lot unique',
    pays: 'Sénégal',
    tier: 'A',
    quickWin: true,
    quickWinNote: "Ouvrage simple et de faible ampleur (bacs béton), lot unique, corps de métier génie civil/VRD cœur de DC ; financement UNESCO sur ressources propres (tier A) ; durée d'exécution, avance de démarrage et modalités de décompte non précisées dans l'avis, à vérifier dans le DAO",
    source: "UNESCO Bureau de Dakar — avis publié le 10/12/2026, relayé par UNGM",
    lien: 'https://www.ungm.org/Public/Notice/325361',
    deadline: '2027-01-05'
  }
];
