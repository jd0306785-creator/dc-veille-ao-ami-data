// Signaux stratégiques BTP — annonces de financement, projets en préparation, nouveaux
// bailleurs actifs, pas encore des AO/AMI formels. Synchronisé automatiquement (routine
// quotidienne). Faits publics uniquement, résumés factuels.
const SIGNAUX_META = {
  derniereMiseAJour: '2027-01-02',
  modeMiseAJour: 'automatique (routine quotidienne 7h)'
};

const SIGNAUX = [
  {
    id: 'sig_senegal_bad_route_senoba_ziguinchor_mpack_dec2026',
    titre: "Sénégal : la BAD approuve 98,2 M$ pour la réhabilitation de 172 km de la route Sénoba–Ziguinchor–M'Pack",
    bailleurOuSource: 'Banque africaine de développement (BAD), cofinancement BEI/UE/État du Sénégal — presse : Agence Ecofin',
    pays: 'Sénégal',
    secteur: 'Génie civil / VRD — réhabilitation routière',
    dateAnnonce: '2026-12-16',
    resume: "Le Conseil d'administration de la BAD a approuvé le 16 décembre 2026 un financement de 98,2 M$ pour la réhabilitation des 172 km de l'axe Sénoba–Ziguinchor–M'Pack, dans le cadre d'un programme cofinancé avec la Banque européenne d'investissement, l'Union européenne et l'État du Sénégal, pour un coût total estimé à 197,5 M$ — signal amont de futurs marchés de travaux routiers en Casamance, aucun AO de travaux identifié à ce stade.",
    lien: 'https://www.agenceecofin.com/infrastructures/2806-58158-la-bad-alloue-98-2-millions-au-senegal-pour-lamelioration-des-infrastructures-routieres'
  },
  {
    id: 'sig_senegal_deblocage_financements_fmi_bm_bad_dec2026',
    titre: "Sénégal : déblocage quasi simultané de financements du FMI (~2 Md$), de la Banque mondiale (400 M$) et de la BAD (300 M€) fin décembre 2026",
    bailleurOuSource: 'FMI, Banque mondiale, BAD — presse : PressAfrik, Xalima, Seneweb',
    pays: 'Sénégal',
    secteur: 'Macro-financier — appuis budgétaires, conditionne la mobilisation de financements infrastructures en attente',
    dateAnnonce: '2026-12-22',
    resume: "Après l'accord de principe du 1er septembre 2026 (cf. signal FMI FEC déjà suivi), le Conseil d'administration du FMI a approuvé le 21 décembre 2026 un programme de Facilité Élargie de Crédit d'environ 2 Md$ sur 36 mois pour le Sénégal ; dès le lendemain, la Banque mondiale a validé une première tranche de 400 M$ d'appui budgétaire (sur une enveloppe totale envisagée de 1,1 Md$ sur trois ans) et la BAD a approuvé un prêt de 300 M€ (~196,7 Md FCFA) pour l'énergie et l'agriculture — déblocage qui pourrait faciliter la reprise de décaissements sur des projets d'infrastructures existants, aucun AO de travaux identifié directement à ce stade.",
    lien: 'https://www.pressafrik.com/Senegal-la-BAD-accorde-un-pret-de-300-millions-d-euros-pour-soutenir-l-energie-et-l-agriculture_a316572.html'
  },
  {
    id: 'sig_ci_boad_centre_maintenance_aeronautique_aci_dec2026',
    titre: "Côte d'Ivoire : la BOAD finance 35 milliards FCFA (~62 M$) pour un centre de maintenance aéronautique d'Air Côte d'Ivoire à Abidjan",
    bailleurOuSource: 'BOAD — presse : FinancialAfrik, APA News, Afrique-sur7',
    pays: "Côte d'Ivoire",
    secteur: "Génie civil / bâtiment industriel — construction d'un centre régional de maintenance, réparation et révision (MRO) aéronautique",
    dateAnnonce: '2026-12-17',
    resume: "Le Conseil des ministres ivoirien a ratifié par décret, le 16 décembre 2026, un prêt de 35 milliards FCFA (~62 M$) de la BOAD destiné à financer la construction à Abidjan d'un centre régional de maintenance, réparation et révision (MRO) aéronautique pour Air Côte d'Ivoire, dimensionné pour servir aussi d'autres compagnies d'Afrique de l'Ouest et du Centre ; signal amont de futurs travaux de génie civil/bâtiment industriel à Abidjan, aucun AO de travaux identifié à ce stade.",
    lien: 'https://www.financialafrik.com/2026/12/17/air-cote-divoire-35-milliards-de-fcfa-pour-batir-un-centre-de-maintenance-aeronautique-a-abidjan/'
  },
  {
    id: 'sig_ci_afd_mambo_vigiclimm2_dec2026',
    titre: "Côte d'Ivoire : l'AFD mobilise ~60 Md FCFA (90 M€) pour les programmes MAMBO (mobilité urbaine) et VIGICLIMM 2 (résilience climatique)",
    bailleurOuSource: 'Agence Française de Développement (AFD) — presse : Koaci, Sika Finance',
    pays: "Côte d'Ivoire",
    secteur: "Génie civil / VRD — mobilité urbaine (infrastructures de transport) et systèmes de prévision/alerte climatique",
    dateAnnonce: '2026-12-03',
    resume: "L'AFD a signé le 3 décembre 2026 à Abidjan deux conventions totalisant environ 90 M€ (~60 Md FCFA) : le programme MAMBO pour accélérer la mobilité urbaine, et VIGICLIMM 2 (32,8 Md FCFA) pour renforcer la prévision et l'alerte climatiques ; signal amont pour de futurs marchés de travaux liés à la mobilité urbaine à Abidjan, aucun AO identifié à ce stade.",
    lien: 'https://www.koaci.com/article/2026/12/03/cote-divoire/economie/cote-divoire-60-milliards-fcfa-de-lafd-pour-accelerer-la-mobilite-urbaine-et-renforcer-la-securite-climatique_203298.html'
  },
  {
    id: 'sig_ci_eaif_deg_solaire_tongon_2026',
    titre: "Côte d'Ivoire : 27,8 milliards FCFA (42,4 M€) mobilisés pour la centrale solaire de Tongon (52 MWc, région du Poro)",
    bailleurOuSource: 'EAIF (géré par Ninety One) et DEG (filiale de KfW), avec garantie de l\'Union européenne — presse : Koaci',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / énergie — construction d\'une centrale solaire photovoltaïque',
    dateAnnonce: '2026-11-20',
    resume: "Les accords de financement de la centrale solaire de Tongon (52 MWc, promoteur Tongon Solaire SAS), couvrant l'intégralité du besoin sur 18 ans, ont été signés le 20 novembre 2026 à Abidjan ; travaux lancés le 23 octobre 2026, mise en service visée mi-2028.",
    lien: 'https://www.koaci.com/article/2026/11/22/cote-divoire/economie/cote-divoire-energies-renouvelables-278-milliards-fcfa-mobilises-pour-une-centrale-solaire-de-52-mwc-a-tongon_202900.html'
  },
  {
    id: 'sig_ci_autoroute_port_bouet_jacqueville_relance_2026',
    titre: "Côte d'Ivoire : relance de la réflexion sur une autoroute directe Port-Bouët–Jacqueville avec franchissement du canal de Vridi",
    bailleurOuSource: "Déclaration du Premier ministre Robert Beugré Mambé — relayée par Koaci",
    pays: "Côte d'Ivoire",
    secteur: 'Infrastructure routière — autoroute et futur ouvrage de franchissement',
    dateAnnonce: '2026-11-07',
    resume: "Le Premier ministre ivoirien a publiquement relancé la réflexion sur un projet d'autoroute à plusieurs voies reliant directement Port-Bouët à Jacqueville, nécessitant un franchissement du canal de Vridi, présenté comme devant s'inscrire à terme dans la future rocade Y4 de contournement d'Abidjan ; stade de réflexion politique, aucun financement ni bailleur identifié à ce jour.",
    lien: 'https://www.koaci.com/article/2026/11/07/cote-divoire/societe/cote-divoire-le-projet-dautoroute-qui-relie-directement-port-bouet-a-jacqueville-va-t-il-enfin-se-realiser_202371.html'
  },
  {
    id: 'sig_bae_lancement_afreximbank_appo_2026',
    titre: "Lancement officiel de la Banque Africaine de l'Énergie (capital 5 Md$), présidée par le ministre ivoirien des Mines/Pétrole/Énergie",
    bailleurOuSource: 'Afreximbank et APPO (18 pays membres)',
    pays: "Panafricain / Côte d'Ivoire",
    secteur: "Financement énergie — nouveau bailleur potentiel pour des projets énergie-construction dans la zone",
    dateAnnonce: '2026-10-31',
    resume: "Afreximbank et l'APPO ont officiellement lancé la Banque Africaine de l'Énergie, dotée d'un capital autorisé de 5 milliards USD (première tranche de 500 M$, siège à Abuja, démarrage opérationnel prévu le 4 janvier 2027), avec la présidence tournante de l'assemblée générale confiée au ministre ivoirien des Mines, du Pétrole et de l'Énergie — nouvelle institution de financement à surveiller pour de futurs projets énergie-construction dans la zone.",
    lien: 'https://lanouvelletribune.info/2026/10/la-banque-africaine-de-lenergie-est-officiellement-lancee-par-afreximbank-et-lappo/'
  },
  {
    id: 'sig_senegal_plf2027_grands_chantiers_ziguinchor_bargny_ndayane',
    titre: "Sénégal : le projet de loi de finances 2027 annonce un second pont de Ziguinchor, la route Bargny-Sendou-Ndayane, un programme national d'éclairage public et 12 nouveaux lycées",
    bailleurOuSource: "Gouvernement du Sénégal (Ministère de l'Économie, des Finances et du Plan)",
    pays: 'Sénégal',
    secteur: 'Bâtiment / VRD / génie civil — ouvrage d\'art, voirie, éclairage public, construction scolaire',
    dateAnnonce: '2026-10-20',
    resume: "Le projet de loi de finances initiale 2027, présenté à la mi-octobre 2026, prévoit notamment une enveloppe de 27,3 Md FCFA pour un second pont de Ziguinchor (plus 5 Md FCFA pour la réhabilitation du pont Émile Badiane), 5 Md FCFA pour la route Bargny-Sendou-Ndayane, 25 Md FCFA pour le programme national d'éclairage public, ainsi que la construction de 12 lycées « Lynaqe » (nation-armée) — montants présentés comme indicatifs par la presse économique, à confirmer dans le texte définitif du budget.",
    lien: 'https://lesoleil.sn/actualites/economie/plusieurs-projets-structurants-annonces-pour-2027/'
  },
  {
    id: 'sig_ci_ofid_fonds_opep_500m_pnd_2026_2030',
    titre: "Côte d'Ivoire : le Fonds OPEP pour le développement international (OFID) s'engage jusqu'à 500 millions USD pour le PND 2026-2030",
    bailleurOuSource: 'Fonds OPEP pour le développement international (OFID)',
    pays: "Côte d'Ivoire",
    secteur: 'Infrastructures multisectorielles — énergie, eau/assainissement, transport, santé (résilience climatique)',
    dateAnnonce: '2026-10-16',
    resume: "Le président de l'OFID et le ministre ivoirien du Plan et du Développement ont signé le 16 octobre 2026 à Bangkok, en marge des Assemblées annuelles FMI/Banque mondiale, un accord-cadre de partenariat pays prévoyant jusqu'à 500 millions USD (~297 milliards FCFA) de financements sur 2026-2029 pour des projets prioritaires du Plan national de développement 2026-2030, ciblant les infrastructures résilientes au changement climatique (énergie, eau, assainissement, transport, santé), avec en complément une enveloppe de dons pouvant atteindre 3 millions USD pour des études de faisabilité.",
    lien: 'https://www.sikafinance.com/marches/cote-divoire-le-fonds-de-lopep-prevoit-jusqua-500-millions-de-dollars-de-financements-sur-2026-2029_65013'
  },
  {
    id: 'sig_ci_ppp_centrales_electriques_735mw',
    titre: "Côte d'Ivoire : trois conventions PPP validées pour 735 MW de nouvelles capacités électriques (Taboth, Abidjan, Attakro/Abrobakro)",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (Conseil des ministres) — opérateurs privés Genser Energy, Power32, PIPS",
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / énergie — construction de centrales thermiques',
    dateAnnonce: '2026-08-05',
    resume: "Le Conseil des ministres ivoirien a validé trois conventions de concession/PPP totalisant 735 MW : une centrale thermique à cycle combiné de 470 MW à Taboth (Genser Energy), une unité de production flottante de 225 MW à Abidjan (Power32), et une centrale thermique modulaire de 40 MW répartie entre Attakro et Abrobakro (PIPS) — projets impliquant d'importants travaux de génie civil pour la construction des sites.",
    lien: 'https://www.sikafinance.com/marches/cote-d-ivoire-l-etat-valide-3-projets-totalisant-735-mw-pour-renforcer-l-approvisionnement-du-reseau-electrique_63463'
  },
  {
    id: 'sig_senegal_sandiara_zes_agropole_autoroute',
    titre: "Sénégal : trois projets structurants annoncés pour la zone industrielle de Sandiara et Mbour (ZES, agropole, bretelle autoroutière à péage)",
    bailleurOuSource: "Gouvernement du Sénégal (Ministère de l'Industrie et du Commerce)",
    pays: 'Sénégal',
    secteur: 'BTP / VRD — zone économique spéciale, agropole, infrastructure routière',
    dateAnnonce: '2026-08-10',
    resume: "Le ministre de l'Industrie et du Commerce a annoncé trois projets pour Sandiara (Mbour) : clôture de la zone industrielle sous 1 an (7 milliards FCFA, voirie/réseaux/assainissement), un agropole intercommunal (20 milliards FCFA dans une enveloppe nationale de 350 milliards FCFA pour 45 agropoles), et une sortie d'autoroute à péage vers Sandiara avec extension vers Mbour, travaux prévus dès 2027.",
    lien: 'https://aps.sn/sandiara-trois-projets-majeurs-annonces-pour-la-zone-industrielle-et-le-departement-de-mbour/'
  },
  {
    id: 'sig_gambie_connect_gambia_infrastructure',
    titre: "Gambie : lancement du programme routier « Connect Gambia Infrastructure » (360 km, North Bank)",
    bailleurOuSource: 'État gambien (financement public)',
    pays: 'Gambie',
    secteur: 'BTP — infrastructures routières',
    dateAnnonce: '2026-08-10',
    resume: "Le président Adama Barrow a lancé un chantier de construction/réhabilitation routière de plus de 360 km dans la région de North Bank, pour environ 9 milliards de dalasis (~121 M USD), dans le cadre du programme national « Connect Gambia Infrastructure » visant à terme 1 500 km de routes à l'échelle du pays.",
    lien: 'https://www.financialafrik.com/2026/08/10/gambie-le-president-barrow-lance-un-chantier-routier-de-360-km-finance-a-hauteur-de-121-millions-de-dollars/'
  },
  {
    id: 'sig_bad_strategie_senegal_2026_2031',
    titre: "Nouvelle stratégie pays 2026-2031 de la BAD au Sénégal : le financement privé érigé en levier central des projets de transport",
    bailleurOuSource: 'Banque Africaine de Développement (BAD)',
    pays: 'Sénégal',
    secteur: 'Infrastructures / Transport',
    dateAnnonce: '2026-08-06',
    resume: "Le nouveau document de stratégie pays 2026-2031 de la BAD prévoit que les opérations de financement privé représentent 42% du programme indicatif, contre 5% actuellement, pour soutenir les grands projets de transport sénégalais dans un contexte de marge budgétaire réduite.",
    lien: 'https://www.agenceecofin.com/actualites-infrastructures/0806-139085-senegal-face-aux-contraintes-budgetaires-la-bad-fait-du-financement-prive-le-moteur-des-projets-de-transport'
  },
  {
    id: 'sig_boad_cote_ivoire_yabayo_buyo',
    titre: "Côte d'Ivoire : la BOAD finance l'axe routier Yabayo-Buyo (60 km) à hauteur de 30 milliards FCFA",
    bailleurOuSource: 'BOAD',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD (route)',
    dateAnnonce: '2026-07-23',
    resume: "Le gouvernement ivoirien a ratifié un prêt de 30 milliards FCFA accordé par la BOAD pour l'aménagement et le bitumage de l'axe routier Yabayo-Buyo, long de 60 km, dans le Sud-Ouest du pays.",
    lien: 'https://www.financialafrik.com/2026/07/23/la-cote-divoire-ratifie-un-pret-de-30-milliards-fcfa-de-la-boad-pour-laxe-yabayo-buyo/'
  },
  {
    id: 'sig_bm_senegal_220md_routes_rurales',
    titre: "Sénégal : la Banque mondiale débloque 220,71 milliards FCFA pour trois projets incluant la réhabilitation de routes rurales",
    bailleurOuSource: 'Banque mondiale',
    pays: 'Sénégal',
    secteur: 'Infrastructures routières rurales / VRD',
    dateAnnonce: '2026-08-05',
    resume: "Le Sénégal et la Banque mondiale ont signé trois accords de financement totalisant 220,71 milliards FCFA, incluant un volet de réhabilitation de routes rurales et de modernisation de systèmes d'irrigation en Casamance et dans l'est du pays, ainsi qu'un volet de connectivité des zones de production agricole au nord et au centre.",
    lien: 'https://aps.sn/le-senegal-beneficie-de-trois-nouveaux-financements-de-la-banque-mondiale-dun-montant-global-de-22071-milliards-de-francs-cfa/'
  },
  {
    id: 'sig_boad_ci_wassoulou_barrages',
    titre: "Côte d'Ivoire : la BOAD accorde 29,7 milliards FCFA pour le projet Wassoulou (barrages et irrigation)",
    bailleurOuSource: 'BOAD',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / hydraulique',
    dateAnnonce: '2026-08-05',
    resume: "Le Conseil des ministres ivoirien a ratifié un prêt BOAD de 29,7 milliards FCFA pour la consolidation du projet Wassoulou, comprenant la construction de deux barrages et l'aménagement de 800 hectares de terres irriguées.",
    lien: 'https://www.presidence.ci/communiques-ministres/communique-du-conseil-des-ministres-du-mercredi-05-aout-2026/'
  },
  {
    id: 'sig_boad_ci_logements_bouake',
    titre: "Côte d'Ivoire : 42 milliards FCFA de la BOAD pour 840 logements sociaux à Bouaké",
    bailleurOuSource: 'BOAD',
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment / logement social',
    dateAnnonce: '2026-08-05',
    resume: "Le Conseil des ministres ivoirien a ratifié un prêt BOAD de 42 milliards FCFA pour la construction de 840 logements sociaux à Bouaké, dans le cadre d'un programme plus large de 4 300 logements répartis entre Abidjan, Yamoussoukro et Bouaké.",
    lien: 'https://www.presidence.ci/communiques-ministres/communique-du-conseil-des-ministres-du-mercredi-05-aout-2026/'
  },
  {
    id: 'sig_afd_ue_ter_extension_thies',
    titre: "Sénégal : l'AFD et l'Union européenne mobilisent 10 M€ pour les études de l'extension du TER vers Thiès",
    bailleurOuSource: 'AFD / Union européenne',
    pays: 'Sénégal',
    secteur: 'Infrastructure ferroviaire',
    dateAnnonce: '2026-07-24',
    resume: "L'État du Sénégal, l'AFD et l'Union européenne ont signé un mémorandum d'entente mobilisant 10 millions d'euros pour financer les études de faisabilité de la 3e phase du TER (extension Dakar–Thiès), signal amont avant un futur marché de construction ferroviaire.",
    lien: 'https://lesoleil.sn/actualites/economie/extension-du-ter-a-thies-letat-lafd-et-lunion-europeenne-signent-un-memorandum-dentente/'
  },
  {
    id: 'sig_boad_92e_session_aout_2026',
    titre: "BOAD : 185,56 milliards FCFA approuvés lors de la 92e session du Conseil d'administration, dont 119 milliards pour 7 projets routiers",
    bailleurOuSource: 'BOAD',
    pays: 'Zone UEMOA (dont Sénégal, Côte d’Ivoire, Bénin, Togo)',
    secteur: 'Infrastructures routières / multisectorielles',
    dateAnnonce: '2026-08-07',
    resume: "Réunie à Lomé, la 92e session du Conseil d'administration de la BOAD a approuvé 13 nouveaux projets de financement pour un montant total de 185,56 milliards FCFA. Le secteur routier en est le principal bénéficiaire avec 119 milliards FCFA alloués à 7 projets dans la zone UEMOA.",
    lien: 'https://www.agenceecofin.com/banque/2703-18708-boad-13-projets-approuves-pour-pres-de-186-milliards-de-fcfa'
  },
  {
    id: 'sig_senegal_joj_dakar_2026_village_olympique',
    titre: "Sénégal : le Premier ministre fixe des échéances strictes pour livrer le Village olympique et le Centre équestre de Diamniadio avant les JOJ Dakar 2026",
    bailleurOuSource: 'Gouvernement du Sénégal (Primature)',
    pays: 'Sénégal',
    secteur: 'Bâtiment — travaux de finition / second-œuvre',
    dateAnnonce: '2026-08-11',
    resume: "Lors d'un conseil interministériel d'évaluation des préparatifs des JOJ Dakar 2026, le Premier ministre a fixé des échéances strictes pour finaliser le Village olympique (livraison au COJOJ avant le 31 août) et le Centre équestre de Diamniadio, signe d'une pression pour des travaux de finition urgents à très court terme pouvant ouvrir des besoins de sous-traitance BTP locale.",
    lien: 'https://primature.sn/publications/actualites/conseil-interministeriel-devaluation-des-preparatifs-des-joj-dakar-2026'
  },
  {
    id: 'sig_ci_afd_metro_abidjan_agora',
    titre: "Côte d'Ivoire : la France (AFD) finance à hauteur de 23 milliards FCFA le métro d'Abidjan et le programme Agora (infrastructures sportives)",
    bailleurOuSource: 'France (coopération bilatérale) / AFD',
    pays: "Côte d'Ivoire",
    secteur: 'BTP urbain — infrastructures de transport et sportives (génie civil)',
    dateAnnonce: '2026-08-06',
    resume: "Le ministre ivoirien de l'Économie, des Finances et du Budget et l'ambassadeur de France en Côte d'Ivoire ont signé le 6 août 2026 deux conventions de financement totalisant 23 milliards FCFA (35 M€) : l'une pour la déviation d'un collecteur d'eaux usées sur le tracé du métro d'Abidjan, l'autre pour la construction d'infrastructures sportives de proximité du programme « Agora » à Guiglo, Dabou, Boundiali et Dimbokro.",
    lien: 'https://finances.gouv.ci/actualites/la-cote-d-ivoire-et-le-doing-business/65-contenu-dynamique/actualite/1205-financement-des-projets-de-construction-d-agora-et-du-metro-d-abidjan-la-cote-d-ivoire-et-la-france-signent-deux-conventions-de-23-milliards-fcfa'
  },
  {
    id: 'sig_benin_bad_canada_port_cotonou',
    titre: "Bénin : financement canadien de 18,3 M$ (fonds CACF géré par la BAD) pour la modernisation du Port de Cotonou (Terminal 5 et parking Zongo)",
    bailleurOuSource: 'Fonds Canada-Afrique (CACF) géré par la BAD / Canada',
    pays: 'Bénin',
    secteur: 'Infrastructure portuaire / génie civil',
    dateAnnonce: '2026-08-05',
    resume: "À l'occasion de l'ouverture de la première ambassade résidente du Canada à Cotonou, la ministre canadienne des Affaires étrangères a confirmé un financement de 18,3 M$ (fonds CACF géré par la BAD) pour le Port Autonome de Cotonou : création du Terminal 5 (25 ha gagnés sur la mer) et d'un parking tampon « Zongo » de 14 ha pour le trafic de camions, dans le cadre d'un programme plus large de modernisation portuaire soutenu par la BAD.",
    lien: 'https://lanouvelletribune.info/2026/08/benin-le-canada-investit-183-millions-de-dollars-dans-la-modernisation-du-port-de-cotonou/'
  },
  {
    id: 'sig_afd_ci_marches_bouake_yopougon',
    titre: "Côte d'Ivoire : l'AFD débloque 28,3 M€ (~18,6 milliards FCFA) de financement complémentaire pour la construction des marchés de Bouaké et Yopougon",
    bailleurOuSource: 'Agence Française de Développement (AFD)',
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment — infrastructures commerciales (marchés)',
    dateAnnonce: '2026-07-22',
    resume: "Le Conseil des ministres ivoirien du 22 juillet 2026 a approuvé un financement complémentaire de 28,285 millions d'euros de l'AFD pour la construction de marchés modernes à Bouaké et à Yopougon, en complément de financements déjà mobilisés pour ces infrastructures commerciales.",
    lien: 'https://www.fratmat.info/article/2643427/economie/logement-marches-de-bouake-et-de-yopougon-routes-le-gouvernement-mobilise-plus-de-125-milliards-de-fcfa-de-nouveaux-financements'
  },
  {
    id: 'sig_berd_afinhab_logement_abordable_zone',
    titre: "Bénin, Côte d'Ivoire, Sénégal : la BERD mobilise 9,6 M€ pour le logement abordable via AFINHAB",
    bailleurOuSource: 'BERD (Banque européenne pour la reconstruction et le développement)',
    pays: "Bénin, Côte d'Ivoire, Sénégal",
    secteur: 'Bâtiment — logement / financement hypothécaire',
    dateAnnonce: '2026-08-04',
    resume: "La BERD a engagé 9,6 millions d'euros (~6,3 milliards FCFA) dans une émission obligataire sociale de 61 millions d'euros portée par AFINHAB, pour refinancer des crédits hypothécaires accordés par des banques partenaires et élargir l'accès au financement du logement abordable pour les ménages à revenus faibles et moyens au Bénin, en Côte d'Ivoire et au Sénégal — signe de l'entrée active de ce nouveau bailleur dans le secteur du logement en zone UEMOA.",
    lien: 'https://lanouvelletribune.info/2026/08/la-berd-mobilise-96-me-au-benin-en-cote-divoire-et-au-senegal-pour-le-logement-abordable/'
  },
  {
    id: 'sig_badea_ci_renforcement_partenariat_aout2026',
    titre: "Côte d'Ivoire : la BADEA reçoit la ministre des Affaires étrangères à Abidjan pour approfondir son portefeuille (déjà 1,4 Md$ sur 67 opérations)",
    bailleurOuSource: 'BADEA (Banque arabe pour le développement économique en Afrique)',
    pays: "Côte d'Ivoire",
    secteur: 'Infrastructures / énergie / secteur privé (multisectoriel)',
    dateAnnonce: '2026-08-12',
    resume: "Le président de la BADEA, Abdullah Kh. Almusaibeeh, a reçu le 12 août 2026 à Abidjan la ministre d'État ivoirienne des Affaires étrangères pour examiner le renforcement de la coopération financière ; la BADEA a déjà financé 67 opérations pour près de 1,4 milliard de dollars en Côte d'Ivoire et affiche une volonté de renforcer son soutien, notamment sur les infrastructures et l'énergie.",
    lien: 'https://www.capmad.com/post/badea-moves-to-deepen-its-ivorian-portfolio-after-high-level-meeting-in-abidjan'
  },
  {
    id: 'sig_mauritanie_dakhlet_nouadhibou_port_assainissement',
    titre: "Mauritanie : programme de développement 2026-2029 de Dakhlet Nouadhibou (39,6 milliards MRU), avec port en eaux profondes et station d'assainissement",
    bailleurOuSource: 'Gouvernement mauritanien (budget national)',
    pays: 'Mauritanie',
    secteur: 'Infrastructure portuaire / assainissement / VRD',
    dateAnnonce: '2026-07-29',
    resume: "Le Conseil des ministres mauritanien a approuvé le 29 juillet 2026 un programme de développement de la wilaya de Dakhlet Nouadhibou (2026-2029) de 39,64 milliards MRU (~1 Md USD), incluant la construction d'un port en eaux profondes multifonctionnel, une station de traitement des eaux usées de la filière pêche (21 630 m³/jour), ainsi que des enveloppes pour routes/transport, eau/assainissement et modernisation urbaine.",
    lien: 'https://ami.mr/fr/archives/299969'
  },
  {
    id: 'sig_mauritanie_espagne_ico_vallee_fleuve_senegal',
    titre: "Mauritanie : l'Espagne (ICO) accorde un crédit de 50 M€ pour des infrastructures dans la vallée du fleuve Sénégal, zone frontalière",
    bailleurOuSource: "Instituto de Crédito Oficial (ICO), Espagne",
    pays: 'Mauritanie',
    secteur: 'Infrastructures / VRD (zone rurale frontalière)',
    dateAnnonce: '2026-07-29',
    resume: "Le gouvernement mauritanien a approuvé un accord de crédit de 50 M€ (2,28 milliards MRU) avec l'Institut de crédit officiel espagnol pour financer le Projet de résilience et de développement communautaire de la vallée du fleuve Sénégal, visant à améliorer l'accès à des infrastructures intégrées dans les communautés frontalières — signal de l'entrée d'un nouveau bailleur (Espagne/ICO) dans la zone.",
    lien: 'https://fr.madar.mr/actualites/le-gouvernement-approuve-un-pret-espagnol-de-50-millions-deuros/'
  },
  {
    id: 'sig_ci_guemon_bitumage_duekoue_bangolo',
    titre: "Côte d'Ivoire : la préfecture du Guémon annonce de nouveaux axes routiers à bitumer à Duékoué et Bangolo",
    bailleurOuSource: "Préfecture du Guémon (annonce locale, budget/bailleur non précisé)",
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD (route)',
    dateAnnonce: '2026-08-13',
    resume: "À l'occasion du 66e anniversaire de l'indépendance, le préfet du Guémon a annoncé la construction d'environ 15 km de routes à Duékoué et la poursuite du bitumage/réhabilitation de routes à Bangolo et de l'axe Man-Kouibly. Aucun montant ni bailleur précis n'a été communiqué à ce stade — signal amont à confirmer par un futur AO.",
    lien: 'https://www.aip.ci/cote-divoire-aip-independance-2026-le-prefet-du-guemon-annonce-le-bitumage-de-plusieurs-axes-routiers/'
  },
  {
    id: 'sig_senegal_snhlm_bambilor_phase2',
    titre: "Sénégal : SN HLM lance la phase 2 du programme HLM 1 (157 logements) et l'aménagement de Bambilor 2 (20 ha)",
    bailleurOuSource: 'SN HLM (société parapublique, fonds propres)',
    pays: 'Sénégal',
    secteur: 'Bâtiment / logement social',
    dateAnnonce: '2026-08-13',
    resume: "SN HLM a lancé la construction de 157 nouveaux logements (phase 2 du programme HLM 1) ainsi que la viabilisation de 20 hectares dans le cadre du projet Bambilor 2, pour un investissement de 13 milliards FCFA ; travaux de cette phase déjà confiés à Delta, TKM et TKF (achèvement prévu sous 8 mois) — signal de la poursuite d'un programme national de logement social pouvant ouvrir de futurs lots.",
    lien: 'https://www.capmad.com/post/in-bambilor-sn-hlm-relaunches-hlm-1-and-services-bambilor-2-to-boost-social-housing'
  },
  {
    id: 'sig_senegal_autoroute_mbour_fatick_kaolack_inauguration',
    titre: "Sénégal : inauguration de l'autoroute à péage Mbour-Fatick-Kaolack (738 M$, corridor Dakar-Bamako), extension vers Tambacounda à l'étude",
    bailleurOuSource: 'China Exim Bank (~620 M$ sur 738 M$) / Gouvernement du Sénégal',
    pays: 'Sénégal',
    secteur: "Infrastructure routière / VRD associée — voiries de connexion et aménagements urbains à Thiadiaye et Kaolack",
    dateAnnonce: '2026-08-22',
    resume: "Le président Bassirou Diomaye Faye a inauguré le 22 août 2026 à Thiadiaye l'autoroute à péage Mbour-Fatick-Kaolack (100 km + 15 km de bretelles de connexion), d'un coût total de 738 M$ financé à hauteur d'environ 620 M$ par un prêt concessionnel de China Exim Bank, avec une vingtaine d'entreprises et PME sénégalaises impliquées dans les travaux (~3 000 emplois directs, ~60 milliards FCFA de sous-traitance) ; l'ouvrage relie la Petite Côte au bassin arachidier dans le corridor Dakar-Bamako, et un prolongement vers Tambacounda serait à l'étude (information à confirmer), signal d'opportunités à venir sur les voiries de connexion et aménagements urbains le long du corridor.",
    lien: 'https://www.financialafrik.com/2026/08/24/senegal-une-autoroute-de-738-millions-de-dollars-inauguree-pour-renforcer-les-echanges-entre-les-regions/'
  },
  {
    id: 'sig_ci_pnd_2026_2030_tgv_metro_logements_bm',
    titre: "Côte d'Ivoire : le PND 2026-2030 (114 838 Md FCFA) confirme un pipeline BTP majeur (TGV 640 km, métro d'Abidjan, 150 000 logements) — 480 Md FCFA de financement Banque mondiale déjà signés",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire / Banque mondiale (Groupe consultatif du PND)",
    pays: "Côte d'Ivoire",
    secteur: 'BTP / génie civil / bâtiment — infrastructures ferroviaires, transport urbain, logement',
    dateAnnonce: '2026-07-08',
    resume: "Le Plan National de Développement (PND) 2026-2030 de la Côte d'Ivoire, adopté à l'unanimité par l'Assemblée nationale le 14 avril 2026 (investissement global visé de 114 838,5 milliards FCFA, ~206 Md$), porte plusieurs grands chantiers BTP à venir : un TGV de 640 km reliant Abidjan à Yamoussoukro, Bouaké, Korhogo et Ferkessédougou, la mise en service de la ligne 1 du métro d'Abidjan visée pour 2029, et la construction de 150 000 logements. Lors du Groupe consultatif de financement du PND tenu le 8 juillet 2026 à Abidjan, le gouvernement ivoirien et la Banque mondiale ont signé cinq nouveaux accords de financement d'environ 480 milliards FCFA (875 M$), sur un total de 80 milliards $ de promesses annoncées par l'ensemble des partenaires au développement — signal d'un pipeline pluriannuel de futurs marchés de travaux à suivre.",
    lien: 'https://news.abidjan.net/articles/748617/en-marge-des-travaux-du-groupe-consultatif-du-pnd-2026-2030-le-gouvernement-ivoirien-et-la-banque-mondiale-signent-cinq-accords-de-financement-denviron-480-milliards-fcfa'
  },
  {
    id: 'sig_ci_6e_pont_abidjan_abatta_koumassi',
    titre: "Côte d'Ivoire : lancement en préparation du 6e pont d'Abidjan (Abatta-Koumassi-Port-Bouët, 200 milliards FCFA en PPP à péage)",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (PPP) — short-list Socoprim / groupe chinois CCECC",
    pays: "Côte d'Ivoire",
    secteur: "Génie civil — ouvrage d'art (pont à péage), mobilité urbaine",
    dateAnnonce: '2026-08-27',
    resume: "Un nouveau pont de 1,5 km reliant Abatta (Cocody) à l'aéroport de Port-Bouët via Koumassi, estimé à 200 milliards FCFA (~305 M€), est monté en PPP à péage. Mise à jour du 28 août 2026 : l'État ivoirien écarterait le groupe chinois CCECC au profit de Socoprim (Bouygues majoritaire, déjà concessionnaire du pont Riviera-Marcory) pour construire et exploiter l'ouvrage — avancée concrète vers l'attribution formelle et de futurs lots de travaux/sous-traitance.",
    lien: 'https://www.financialafrik.com/2026/08/28/cote-divoire-200-milliards-de-fcfa-pour-le-6e-pont-dabidjan-entre-abatta-koumassi-et-port-bouet/'
  },
  {
    id: 'sig_ci_mcc_300m_reseau_electrique',
    titre: "Côte d'Ivoire : ratification d'un don américain (MCC) de 171 Md FCFA (300 M$) pour la modernisation du réseau électrique régional",
    bailleurOuSource: 'Millennium Challenge Corporation (MCC) — gouvernement des États-Unis',
    pays: "Côte d'Ivoire",
    secteur: 'Énergie — modernisation de réseau électrique (volet génie civil : lignes et postes)',
    dateAnnonce: '2026-08-05',
    resume: "Le Conseil des ministres ivoirien a ratifié le 5 août 2026 un don de 171 milliards FCFA (300 M$) de la Millennium Challenge Corporation américaine, dans le cadre du Programme Compact régional pour l'énergie, destiné à appuyer la phase 2 du West African Power Pool et à moderniser le réseau électrique national pour les échanges transfrontaliers.",
    lien: 'https://news.abidjan.net/articles/748806/financement-du-programme-compact-regional-pour-lenergie-letat-de-cote-divoire-mobilise-171-milliards-fcfa'
  },
  {
    id: 'sig_mauritanie_solaire_eolien_stockage_ppp',
    titre: "Mauritanie : lancement en PPP d'un méga-projet solaire-éolien-stockage de 287 M$ (Nouakchott/Boulenouar)",
    bailleurOuSource: "Ministère de l'Énergie et du Pétrole (Mauritanie) — partenariat public-privé",
    pays: 'Mauritanie',
    secteur: 'Énergie — construction de centrales (génie civil)',
    dateAnnonce: '2026-08-15',
    resume: "Le gouvernement mauritanien a lancé un projet énergétique de 287 M$ en partenariat public-privé sur 15 ans, combinant une centrale solaire de 160 MW à Nouakchott, une centrale éolienne de 60 MW à Boulenouar et un système de stockage par batteries de 370 MWh — chantiers impliquant d'importants travaux de génie civil pour la construction des sites.",
    lien: 'https://fr.apanews.net/news/mauritanie-mega-projet-solaire-eolien-de-287-millions-de-dollars/'
  },
  {
    id: 'sig_senegal_ageroute_extension_autoroute_tambacounda_saintlouis',
    titre: "Sénégal : AGEROUTE annonce un pipeline d'extension autoroutière vers Tambacounda et Saint-Louis (plus de 900 km visés d'ici 2030)",
    bailleurOuSource: 'AGEROUTE Sénégal',
    pays: 'Sénégal',
    secteur: 'Infrastructures routières / autoroutes',
    dateAnnonce: '2026-08-28',
    resume: "Le directeur général d'AGEROUTE a indiqué que l'État vise un réseau autoroutier de plus de 900 km d'ici 2030, avec deux nouveaux tronçons structurants en préparation au-delà des 520 km déjà engagés : Dakar-Tivaouane-Saint-Louis (200 km) et Kaolack-Tambacounda (260 km), en complément de l'axe Mbour-Fatick-Kaolack déjà livré — signal amont sur un pipeline de futurs marchés routiers pas encore mis en appel d'offres.",
    lien: 'https://www.pibusinessinfo.com/reseau-autoroutier-au-senegal-2026-extension-520-km-infrastructures/'
  },
  {
    id: 'sig_benin_deal_room_2026_appel_projets',
    titre: "Bénin : forum d'investissement « Benin Deal Room 2026 » présentant plus de 20 projets publics (2 à 3 Md$), volet infrastructures/logistique inclus",
    bailleurOuSource: "Gouvernement du Bénin (ministères du Tourisme et du Commerce extérieur, Affaires étrangères, APIEx)",
    pays: 'Bénin',
    secteur: 'Infrastructures / logistique-transport / multisectoriel',
    dateAnnonce: '2026-08-21',
    resume: "Le Bénin organise un forum d'investissement à Cotonou (16-18 septembre 2026) présentant plus de 20 projets publics d'une valeur cumulée de 2 à 3 milliards de dollars à des fonds d'investissement et institutions financières, avec un volet infrastructures/logistique/transport explicite ; l'appel à projets était ouvert jusqu'au 28 août 2026 — signal amont sur un pipeline de projets encore en recherche de financement, à confirmer par de futurs AO.",
    lien: 'https://www.kaweru.com/economie/2026/08/21/benin-deal-room-2026-lappel-a-projets-ouvert-jusquau-28-aout/'
  },
  {
    id: 'sig_togo_20000_logements_ami_etudes',
    titre: "Togo : nouvelle étape pour le programme de 20 000 logements à coûts abordables (recrutement d'une firme pour le cahier des charges architecturales et techniques)",
    bailleurOuSource: 'Banque Africaine de Développement (BAD) — maîtrise d\'ouvrage CITAFRIC (Togo), complément BOAD',
    pays: 'Togo',
    secteur: 'Bâtiment / logement social — programme de 20 000 logements',
    dateAnnonce: '2026-07-15',
    resume: "L'Agence de développement urbain et municipal du Togo (CITAFRIC) a lancé un appel à manifestation d'intérêt pour recruter une firme chargée d'élaborer le cahier des charges architecturales et techniques du programme de construction de 20 000 logements à coûts abordables (financé par un prêt de la BAD, complété par la BOAD), déployé principalement sur le site de Kpomé-Dalavé (1 177 ha) ainsi qu'à Sagbado-Avoèmé et Yokoè-Kopegan — signal amont avant de futurs marchés de construction de logements à grande échelle au Togo.",
    lien: 'https://www.togofirst.com/fr/btp/1507-19569-construction-de-20-000-logements-le-togo-amorce-une-nouvelle-etape'
  },
  {
    id: 'sig_senegal_fmi_accord_fec_2026',
    titre: "Sénégal : accord de principe FMI-Sénégal sur un programme de 2,2 Md$ (Facilité Élargie de Crédit), premier retour du FMI depuis la crise des dettes cachées",
    bailleurOuSource: 'Fonds Monétaire International (FMI)',
    pays: 'Sénégal',
    secteur: 'Macro-financier — conditionne la mobilisation de financements infrastructures (Banque mondiale, BAD, autres partenaires)',
    dateAnnonce: '2026-09-01',
    resume: "À l'issue d'une mission à Dakar (19 août - 1er septembre 2026), le FMI et les autorités sénégalaises ont conclu un accord de principe sur un programme de 36 mois au titre de la Facilité Élargie de Crédit (FEC) d'environ 2,2 milliards de dollars (~1 243 milliards FCFA), sous réserve d'approbation du Conseil d'administration du FMI et de l'obtention d'assurances de financement des partenaires ; le FMI indique que ce programme devrait faciliter la mobilisation de financements complémentaires de la Banque mondiale, de la BAD et d'autres bailleurs pour le Sénégal — signal amont sur un possible déblocage de financements d'infrastructures actuellement en attente.",
    lien: 'https://xalimasn.com/2026/09/01/fmi-senegal-un-accord-de-22-milliards-de-dollars-ouvre-une-nouvelle-etape-dans-la-crise-de-la-dette'
  },
  {
    id: 'sig_benin_shelter_afrique_adhesion',
    titre: "Bénin : adhésion à la Shelter Afrique Development Bank, nouveau bailleur panafricain dédié au logement",
    bailleurOuSource: 'Gouvernement du Bénin / Shelter Afrique Development Bank',
    pays: 'Bénin',
    secteur: "Bâtiment / logement — financement de l'habitat et de l'immobilier",
    dateAnnonce: '2026-09-02',
    resume: "Le Conseil des ministres du 2 septembre 2026 a autorisé la transmission à l'Assemblée nationale, pour ratification, de l'adhésion du Bénin à l'accord instituant la Shelter Afrique Development Bank, banque panafricaine dédiée exclusivement au financement de l'habitat et de l'immobilier, ainsi qu'au Fonds pour le développement des exportations en Afrique — signal de l'entrée d'un nouveau bailleur spécialisé logement dans le paysage béninois.",
    lien: 'https://www.nasuba.info/politique-societe/benin-les-grandes-decisions-du-conseil-des-ministres-du-mercredi-2-septembre-2026/'
  },
  {
    id: 'sig_benin_35_centres_integres',
    titre: "Bénin : programme de construction de 35 centres intégrés (services sociaux, La Poste, numérique) dans 26 communes",
    bailleurOuSource: 'Gouvernement du Bénin (Programme des filets sociaux productifs)',
    pays: 'Bénin',
    secteur: 'Bâtiment / infrastructures sociales',
    dateAnnonce: '2026-09-02',
    resume: "Le Conseil des ministres du 2 septembre 2026 a autorisé la construction de 35 centres intégrés dans 26 communes, regroupant guichets uniques de protection sociale, agences de La Poste du Bénin et points numériques communautaires, dans le cadre du Programme des filets sociaux productifs — projet de bâtiment public en amont de futurs appels d'offres.",
    lien: 'https://benin-news.com/2026/09/03/35-centres-integres-benin/'
  },
  {
    id: 'sig_ci_bidc_bhci_logement',
    titre: "Côte d'Ivoire : la BIDC accorde une ligne de financement de 10 milliards FCFA à la BHCI pour le logement",
    bailleurOuSource: "Banque d'Investissement et de Développement de la CEDEAO (BIDC/EBID)",
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment / logement — refinancement de la chaîne de valeur construction-promotion immobilière',
    dateAnnonce: '2026-09-02',
    resume: "La BIDC et la Banque de l'Habitat de Côte d'Ivoire (BHCI) ont signé le 2 septembre 2026 un accord de financement de 10 milliards FCFA destiné à renforcer la capacité de financement du logement et l'accès aux ressources financières des PME/PMI actives dans la construction, la promotion immobilière et les travaux publics.",
    lien: 'https://www.financialafrik.com/2026/09/02/la-bidc-accorde-une-ligne-de-financement-de-10-milliards-de-fcfa-a-la-bhci-pour-soutenir-le-developpement-du-logement-et-renforcer-la-chaine-de-valeur-immobiliere-en-cote-divoire/'
  },
  {
    id: 'sig_togo_centrale_thermique_bifuel_120mw_lome',
    titre: "Togo : avis de mobilisation anticipée de marché pour une centrale thermique bifuel de 120 MW à Lomé (appui Banque mondiale)",
    bailleurOuSource: "Ministère chargé de l'Énergie et des Ressources Minières (Togo) / Banque mondiale",
    pays: 'Togo',
    secteur: 'Génie civil / énergie — construction de centrale thermique',
    dateAnnonce: '2026-08-30',
    resume: "Le ministère togolais chargé de l'Énergie a publié un avis de mobilisation anticipée de marché pour un projet de centrale thermique bifuel de 120 MW sur le site de la centrale thermique de Lomé, avec l'appui financier de la Banque mondiale ; une réunion de consultation des acteurs du marché est prévue le 18 septembre 2026 (inscriptions jusqu'au 14 septembre), en amont d'une sélection de l'opérateur attendue au 4e trimestre 2026 — signal amont avant de futurs marchés de travaux de génie civil liés à la construction du site.",
    lien: 'https://www.agenceecofin.com/actualites-industries/3008-141145-togo-un-projet-de-centrale-thermique-de-120-mw-a-bifuel-annonce-a-lome'
  },
  {
    id: 'sig_togo_club_ppp_rn1_davie_atakpame',
    titre: "Togo : lancement du « Club PPP Togo » et annonce d'une mise en concession de la RN1 Davié-Atakpamé (dédoublement 2x2 voies)",
    bailleurOuSource: 'Gouvernement togolais (Ministère de l\'Économie et du Suivi de l\'action gouvernementale)',
    pays: 'Togo',
    secteur: 'Génie civil routier — dédoublement 2x2 voies, cadre PPP infrastructures',
    dateAnnonce: '2026-09-03',
    resume: "Le Togo a officiellement lancé un « Club PPP » pour accélérer la mobilisation d'investissements privés dans les infrastructures et a annoncé, à cette occasion, la mise en concession/PPP envisagée du dédoublement en 2x2 voies de la RN1 entre Davié et Atakpamé (tronçon Togblécopé-Atakpamé de 145,5 km), pour un coût estimé à environ 600 millions de dollars ; une Task Force a été mise en place pour accélérer le montage du projet.",
    lien: 'https://www.jeuneafrique.com/mag/786011/economie-entreprises/togo-vers-un-partenariat-public-prive-pour-laxe-routier-davie-atakpame/'
  },
  {
    id: 'sig_benin_mcc_route_setto_dassa_zoume',
    titre: "Bénin : compact régional MCC — reconstruction de la route Sètto/Bohicon-Dassa-Zoumè (83 km, corridor Cotonou-Niamey)",
    bailleurOuSource: 'Millennium Challenge Corporation (MCC) / MCA-Bénin Régional — gouvernements des États-Unis et du Bénin',
    pays: 'Bénin',
    secteur: 'Génie civil routier — reconstruction en autoroute 2x2 voies',
    dateAnnonce: '2026-07-16',
    resume: "Le 3e Compact régional du MCC (10e session du Conseil d'administration MCA-Bénin Régional, 16 juillet 2026) prévoit la reconstruction en autoroute 2x2 voies du tronçon Sètto/Bohicon-Dassa-Zoumè (83 km), maillon du corridor Cotonou-Niamey, financée à hauteur de 202 millions $ (don du gouvernement américain) plus 15,15 millions $ de contrepartie béninoise ; les dispositions pour le démarrage des travaux étaient finalisées début septembre 2026.",
    lien: 'https://www.agenceecofin.com/actualites-infrastructures/2007-140329-benin-le-chantier-de-reconstruction-de-laxe-setto-dassa-zoume-est-pret-a-demarrer'
  },
  {
    id: 'sig_senegal_plan_urgence_ponts_ziguinchor',
    titre: "Sénégal : le chef de l'État ordonne un plan d'urgence national pour les ponts et l'accélération des programmes de logement, avec 25 milliards FCFA pour le second pont de Ziguinchor",
    bailleurOuSource: 'Présidence de la République du Sénégal (fonds propres / budget national)',
    pays: 'Sénégal',
    secteur: "Bâtiment / génie civil — ouvrages d'art (ponts), logement social, infrastructures publiques",
    dateAnnonce: '2026-07-17',
    resume: "Lors d'un conseil interministériel, le président Bassirou Diomaye Faye a ordonné l'élaboration d'un plan d'urgence national pour la construction et la réhabilitation de ponts, ainsi que l'accélération des programmes de logement et d'infrastructures publiques ; il a notamment confirmé le financement sur fonds propres à hauteur de 25 milliards FCFA du second pont de Ziguinchor (lancement des travaux annoncé pour 2026) dans le cadre du Plan Diomaye pour la Casamance, en complément d'une enveloppe de 20 milliards FCFA pour le programme des 30 000 logements et de 51 milliards FCFA pour les programmes PUDC/PUMA/PROMOVILLES.",
    lien: 'https://lesoleil.sn/actualites/politique/logements-et-infrastructures-publiques-le-chef-de-letat-ordonne-lacceleration-des-programmes-et-un-plan-durgence-pour-les-ponts/'
  },
  {
    id: 'sig_senegal_dpg_pm_2026_logement_desenclavement',
    titre: "Sénégal : la déclaration de politique générale du Premier ministre chiffre un plan logement (500 000 unités) et désenclavement routier (3 000 km)",
    bailleurOuSource: 'Gouvernement du Sénégal (Primature / Assemblée nationale)',
    pays: 'Sénégal',
    secteur: 'Bâtiment / logement social — routes / désenclavement — santé (hôpitaux)',
    dateAnnonce: '2026-09-08',
    resume: "Lors de sa déclaration de politique générale devant l'Assemblée nationale le 8 septembre 2026, le Premier ministre Ahmadou Al Aminou Lô a annoncé un objectif de 500 000 logements d'ici 2035 (30 000/an), un programme de désenclavement routier de 3 000 km, et la construction de 4 hôpitaux régionaux de 350 lits (Saint-Louis, Ziguinchor, Mbour, Kaolack) ; l'enveloppe logement 2026 (70 Md FCFA) doublerait en 2027 (140 Md FCFA).",
    lien: 'https://aps.sn/un-total-de-30-000-logements-par-an-et-3-000-km-de-desenclavement-annonces/'
  },
  {
    id: 'sig_africa50_20md_pipeline_2026',
    titre: "Afrique de l'Ouest : Africa50 vise plus de 20 Md$ de projets d'infrastructures co-investis d'ici cinq ans",
    bailleurOuSource: 'Africa50',
    pays: "Zone régionale (dont Sénégal, Côte d'Ivoire)",
    secteur: 'Infrastructures multisectorielles — électricité, transport, logistique, numérique',
    dateAnnonce: '2026-09-09',
    resume: "Africa50 annonce viser au moins 20 milliards de dollars de projets d'infrastructures co-investis d'ici cinq ans, contre environ 9 Md$ actuellement sur 36 projets (~500 M$ de fonds propres engagés), avec une priorité affichée aux zones où les besoins de financement restent les plus criants — signal d'une montée en puissance de ce bailleur panafricain dans la région.",
    lien: 'https://www.agenceecofin.com/actualites/0909-141406-africa50-vise-plus-de-20-milliards-de-projets-co-investis-en-afrique-d-ici-cinq-ans'
  },
  {
    id: 'sig_senegal_conseil_ministres_casamance_strategie_portuaire',
    titre: "Sénégal : le Conseil des ministres du 10 septembre demande l'accélération du Plan Diomaye pour la Casamance et rappelle l'échéance de la stratégie portuaire nationale (Ndayane, Bargny-Sendou)",
    bailleurOuSource: 'Présidence de la République du Sénégal (Conseil des ministres)',
    pays: 'Sénégal',
    secteur: 'Infrastructures régionales (Casamance) / infrastructures portuaires — VRD et bâtiments sociaux de base',
    dateAnnonce: '2026-09-10',
    resume: "Lors du Conseil des ministres du 10 septembre 2026, le président Bassirou Diomaye Faye a demandé l'accélération de la mise en œuvre du Plan Diomaye pour la Casamance et le renforcement des moyens de PUMA/ANRAC pour les infrastructures sociales de base en zones frontalières ; le Conseil a aussi rappelé l'échéance de finalisation, avant fin octobre 2026, du projet de loi sur la stratégie portuaire nationale, avec une attention particulière portée aux infrastructures de Ndayane et Bargny-Sendou (livraison de la plateforme de Bargny-Sendou attendue fin 2026).",
    lien: 'https://aps.sn/le-communique-du-conseil-des-ministres-du-jeudi-10-septembre-2026/'
  },
  {
    id: 'sig_benin_aiib_memorandum_2026',
    titre: "Bénin : signature d'un protocole d'accord avec la Banque Asiatique d'Investissement pour les Infrastructures (AIIB), nouveau bailleur actif dans la zone",
    bailleurOuSource: "AIIB (Asian Infrastructure Investment Bank) / Gouvernement du Bénin (Présidence, Ministère de l'Économie et des Finances)",
    pays: 'Bénin',
    secteur: 'Infrastructures multisectorielles — énergie, infrastructures portuaires et routières, transport, aéroports, agriculture durable',
    dateAnnonce: '2026-09-08',
    resume: "La présidente de l'AIIB, Zou Jiayi, en visite officielle à Cotonou (dont le Port Autonome de Cotonou), a rencontré le président Wadagni et signé un mémorandum d'entente formalisant l'intérêt de la banque à investir dans six secteurs prioritaires du Bénin, sans montant chiffré à ce stade — signal de l'entrée active d'un nouveau bailleur asiatique dans la zone, en amont de futurs projets/financements.",
    lien: 'https://beninwebtv.bj/benin-et-aiib-signature-dun-memorandum-dentente-pour-renforcer-la-cooperation-dans-le-financement-des-infrastructures/'
  },
  {
    id: 'sig_gambie_sfd_routes_grand_banjul',
    titre: "Gambie : le Fonds Saoudien pour le Développement (SFD) octroie un financement additionnel de 10 M$ pour les routes du Grand Banjul",
    bailleurOuSource: 'Fonds Saoudien pour le Développement (SFD) / Gouvernement de Gambie (Ministère des Finances)',
    pays: 'Gambie',
    secteur: 'VRD / voirie urbaine — aménagement de routes',
    dateAnnonce: '2026-09-03',
    resume: "La ministre gambienne des Finances, Seedy K.M. Keita, a signé avec le président du SFD un avenant de financement de 10 millions $ pour compléter l'aménagement de 50 km de routes dans la région du Grand Banjul, consolidant la présence de ce bailleur saoudien dans le financement des infrastructures gambiennes.",
    lien: 'https://www.capmad.com/article/la-gambie-obtient-10-millions-de-dollars-additionnels-du-sfd-pour-boucler-les-routes-du-grand-banjul'
  },
  {
    id: 'sig_benin_bad_ouidah_hillacondji_4lots',
    titre: "Bénin : la BAD annonce le lancement effectif du dédoublement de la route Ouidah-Hillacondji (58,5 km), désormais scindé en 4 lots de travaux",
    bailleurOuSource: 'Banque Africaine de Développement (BAD)',
    pays: 'Bénin',
    secteur: 'Génie civil routier / VRD — corridor Abidjan-Lagos (PIDA)',
    dateAnnonce: '2026-09-10',
    resume: "La BAD a annoncé le 10 septembre 2026 que le Bénin, avec son appui financier, a initié le projet de dédoublement de la route Ouidah-Hillacondji (58,5 km, frontière togolaise), désormais scindé en quatre lots de travaux, incluant aussi 35,5 km de voies de desserte Godomey-Ouidah, 21 km de voies vers des sites touristiques, une aire de stationnement poids lourds (6 ha) et des logements de service à la frontière (3 ha) ; composante béninoise de la phase 2 du corridor prioritaire Lomé-Cotonou (PIDA) — signal amont avant de futurs appels d'offres de travaux répartis en lots.",
    lien: 'https://lanouvelletribune.info/2026/09/avec-lappui-de-la-bad-le-benin-initie-le-projet-de-dedoublement-de-la-route-ouidah-hillacondji/'
  },
  {
    id: 'sig_ci_sia2026_investissements_38756md',
    titre: "Côte d'Ivoire : le SIA 2026 annonce 38 756 milliards FCFA d'investissements infrastructures, appel au privé comme concepteur-financier-gestionnaire",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (Ministère des Infrastructures) — 5e Salon des Infrastructures d'Abidjan (SIA 2026)",
    pays: "Côte d'Ivoire",
    secteur: 'BTP / infrastructures — financement et montages PPP',
    dateAnnonce: '2026-09-17',
    resume: "À l'occasion de la 5e édition du Salon des Infrastructures d'Abidjan (17-19 septembre 2026), le ministre des Infrastructures Yacouba Hien Sié a annoncé des investissements estimés à 38 756 milliards FCFA dans le cadre du PND 2026-2030, dont environ 70% attendus du secteur privé ; le Premier ministre Beugré Mambé a appelé les opérateurs privés à devenir concepteurs, financiers et gestionnaires d'infrastructures, le gouvernement disant vouloir accélérer la maturation de projets bancables.",
    lien: 'https://www.fratmat.info/article/2644604/economie/5e-edition-du-siahien-sie-38-756-milliards-fcfa-pour-propulser-la-cote-divoire-dans-une-nouvelle-ere-des-infrastructures'
  },
  {
    id: 'sig_senegal_apurement_dette_entreprises_btp_1400md',
    titre: "Sénégal : l'État annonce un plan d'apurement sur trois ans de plus de 1 400 milliards FCFA de dette envers les entreprises, secteur BTP en première ligne",
    bailleurOuSource: 'Primature du Sénégal (budget national)',
    pays: 'Sénégal',
    secteur: 'BTP / bâtiment / travaux publics — climat de paiement du secteur',
    dateAnnonce: '2026-09-19',
    resume: "Le Premier ministre Ahmadou Al Aminou Lô a confirmé le 19 septembre 2026 un calendrier d'apurement sur trois ans de plus de 1 400 milliards FCFA d'arriérés dus par l'État aux entreprises (300 milliards FCFA d'ici fin 2026, puis deux tranches de 550 milliards en 2027 et 2028) ; le secteur du BTP, en première ligne de ces impayés avec chantiers à l'arrêt et investissements en berne, juge ce délai trop long et réclame un remboursement en deux ans — signal à suivre sur le climat de paiement des marchés publics sénégalais (Tier C).",
    lien: 'https://www.senegal24news.com/economie/dette-entreprises-etat-trois-ans-apurer-1400-milliards-fcfa/'
  },
  {
    id: 'sig_senegal_dakar_olympic_city_closing_financier',
    titre: "Sénégal : lancement du closing financier du projet Dakar Olympic City à Diamniadio (911 M€ de financement, groupe britannique Broughton Capital)",
    bailleurOuSource: 'Broughton Capital Group (Royaume-Uni) / DOC S.A. (ALD & Partners, COREX)',
    pays: 'Sénégal',
    secteur: 'Bâtiment / aménagement urbain — complexe hôtelier, bureaux et résidentiel (487 072 m²)',
    dateAnnonce: '2026-09-09',
    resume: "Les partenaires du projet Dakar Olympic City (DOC S.A., porté par ALD & Partners et COREX) ont lancé le 9 septembre 2026 à Diamniadio le processus de closing financier du projet, adossé à un financement senior global de 911 millions d'euros (~598 milliards FCFA) apporté par le groupe britannique Broughton Capital Group ; cette étape ouvre la voie au premier décaissement et au démarrage imminent des travaux de construction (complexe hôtelier, bureaux et 660 logements sur 487 072 m²), déjà confiés au consortium Axiom-Dost Group.",
    lien: 'https://www.dakaractu.com/DAKAR-OLYMPIC-CITY-Le-closing-financier-lance_a275835.html'
  },
  {
    id: 'sig_senegal_kaolack_sport_city_18md',
    titre: "Sénégal : le Conseil départemental de Kaolack présente le projet « Kaolack Sport City » (18 milliards FCFA — stade, arena, hôtel 5 étoiles)",
    bailleurOuSource: 'Conseil départemental de Kaolack / État / Fédération Sénégalaise de Football / partenaires privés',
    pays: 'Sénégal',
    secteur: 'Bâtiment — infrastructures sportives, hôtelières et commerciales',
    dateAnnonce: '2026-09-05',
    resume: "Le président du Conseil départemental de Kaolack a présenté le 5 septembre 2026 le projet « Kaolack Sport City », un programme évalué à 18 milliards FCFA incluant la modernisation du stade Lamine Coura Guèye (nouvelle tribune), une arena de sports de combat avec centre de formation, une zone commerciale et un hôtel 5 étoiles ; financement prévu via l'État, la Fédération Sénégalaise de Football et des partenaires institutionnels et privés, première réalisation (tribune du stade) visée pour janvier 2027.",
    lien: 'https://lesoleil.sn/actualites/economie/kaolack-lambitieux-projet-a-18-milliards-du-conseil-departemental/'
  },
  {
    id: 'sig_senegal_autoroute_dts_pool_bailleurs_plfr2026',
    titre: "Sénégal : le PLFR 2026 détaille le pool élargi de bailleurs de l'autoroute Dakar-Tivaouane-Saint-Louis (dont l'entrée de l'Arabie Saoudite)",
    bailleurOuSource: 'Pool multi-bailleurs (BAD, BADEA, BID, BIDC, BOAD, Fonds koweïtien, Fonds saoudien, Fonds OPEP) / État du Sénégal',
    pays: 'Sénégal',
    secteur: 'Génie civil — autoroute (200 km) et ouvrages connexes',
    dateAnnonce: '2026-09-18',
    resume: "Le projet de loi de finances rectificative 2026, présenté le 18 septembre 2026 à l'Assemblée nationale, détaille le financement désormais bouclé de l'autoroute à péage Dakar-Tivaouane-Saint-Louis (200 km, ~800 M$ au total) par un pool élargi de bailleurs incluant BAD, BADEA, BID, BIDC, BOAD et des fonds koweïtien et saoudien ; plusieurs lots de construction sont déjà attribués tandis que d'autres sections restent à lancer — corridor à surveiller pour des lots de travaux connexes (raccordements, assainissement, péages).",
    lien: 'https://www.topnews.sn/autoroute-dakar-tivaouane-saint-louis-le-financement-dun-montant-de-156-milliards-acquis/'
  },
  {
    id: 'sig_senegal_muctat_milan_logement_35mdeur',
    titre: "Sénégal : le MUCTAT décroche 3,5 milliards d'euros d'investissements pour le logement et les villes nouvelles (convention signée à Milan)",
    bailleurOuSource: 'MUCTAT (Ministère du Renouveau urbain, de l\'Habitat et du Cadre de vie) / IDA International Group / Fondation THESAN',
    pays: 'Sénégal',
    secteur: 'Bâtiment — logement, écoquartiers, villes nouvelles',
    dateAnnonce: '2026-09-22',
    resume: "À l'issue d'une mission européenne (Milan, Lille, Paris, 9-15 septembre 2026) conduite par le ministre Moussa Bala Fofana, le MUCTAT a signé à Milan une convention d'investissement de 3,5 milliards d'euros sur 7 ans avec IDA International Group et la Fondation THESAN pour le logement, les écoquartiers et les villes nouvelles ; un projet pilote de 50 millions d'euros doit être activé immédiatement, pour un objectif affiché de 110 000 logements sur environ 35 000 hectares.",
    lien: 'https://lesoleil.sn/actualites/economie/senegal-le-muctat-en-europe-pour-attirer-des-milliards-deuros-dans-le-logement-et-les-villes-nouvelles/'
  },
  {
    id: 'sig_ci_bm_open_days_portefeuille_25projets',
    titre: "Côte d'Ivoire-Banque mondiale : portefeuille actif de plusieurs milliards $ pour 25 projets stratégiques, objectif de décaissement 32-40% en 2026-2027",
    bailleurOuSource: "Groupe Banque mondiale (Open Days Abidjan) / Ministre de la Communication Amadou Coulibaly",
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / infrastructures — portefeuille multisectoriel (infrastructures, développement urbain, eau/assainissement, énergie)',
    dateAnnonce: '2026-09-21',
    resume: "Lors de l'ouverture de la 1ère édition des « Open Days » du Groupe Banque mondiale à Abidjan (21 septembre 2026), le gouvernement ivoirien a annoncé un portefeuille actif de 25 projets stratégiques financés par la Banque mondiale (fin exercice 2025-2026), avec un objectif de décaissement de 32 à 40% pour l'exercice 2026-2027, en lien avec le PND 2026-2030 ; le montant cumulé diffère selon les sources (5,3 Md$ chez Financial Afrik, 6,3 Md$ chez Alwihda Info/People's Daily) et reste à confirmer auprès de la source primaire Banque mondiale.",
    lien: 'https://www.alwihdainfo.com/cote-divoire-banque-mondiale-un-portefeuille-actif-de-6-3-milliards-de-dollars-pour-25-projets-strategiques/'
  },
  {
    id: 'sig_senegal_relance_psd_2000km_dubai',
    titre: "Sénégal : relance du Programme Spécial de Désenclavement (PSD) — 2 000 km de routes, mission ministérielle à Dubaï",
    bailleurOuSource: "Ministère des Infrastructures et des Transports terrestres et aériens (Déthié Fall) / groupe Innovo (ex-ASGC, Émirats Arabes Unis)",
    pays: 'Sénégal',
    secteur: 'Génie civil / VRD — désenclavement routier',
    dateAnnonce: '2026-09-23',
    resume: "Le ministre sénégalais des Infrastructures a conduit une délégation à Dubaï pour acter la relance du Programme Spécial de Désenclavement (PSD), portant sur la construction et la réhabilitation de 2 000 km de routes et voiries, avec l'objectif de mobiliser plus de 60 entreprises sénégalaises du BTP et de générer plus de 55 000 emplois directs et indirects ; démarrage des travaux visé pour février 2027, le schéma de financement devant être finalisé lors d'une réunion prévue prochainement à Londres — pas encore d'appel d'offres formel, mais pipeline à fort potentiel pour les entreprises locales de BTP.",
    lien: 'https://www.seneweb.com/fr/news/Diplomatie/relance-du-programme-special-de-desenclavement-le-ministre-dethie-fall-en-mission-a-dubai_n_505010.html'
  },
  {
    id: 'sig_mauritanie_maroc_rn4_nouakchott_nouadhibou',
    titre: "Mauritanie-Maroc : accord-cadre pour la réhabilitation et l'élargissement de la route Nouakchott-Nouadhibou (RN4, 480 km)",
    bailleurOuSource: "Royaume du Maroc (Ministère de l'Équipement et de l'Eau) / Mauritanie (Ministère de l'Équipement et des Transports) — coopération bilatérale",
    pays: 'Mauritanie',
    secteur: 'Génie civil — infrastructure routière',
    dateAnnonce: '2026-09-21',
    resume: "Le Maroc et la Mauritanie ont signé à Rabat un accord-cadre pour la réhabilitation et l'élargissement de la Route Nationale n°4 (480 km) reliant Nouakchott à Nouadhibou, prévoyant développement, entretien et renforcement de la coordination bilatérale sur ce corridor ; projet distinct des programmes Nouakchott phase 2 et Dakhlet Nouadhibou déjà suivis, financement non encore chiffré et pas encore mis en appel d'offres.",
    lien: 'https://www.infomediaire.net/maroc-mauritanie-rehabilitation-route-nouakchott-nouadhibou/'
  },
  {
    id: 'sig_benin_aiib_730m_rolling_pipeline_infrastructure',
    titre: "Bénin : l'AIIB signe un cadre pluriannuel renouvelable de 730 M$ pour accélérer les investissements en infrastructures (énergie, transport, résilience climatique)",
    bailleurOuSource: 'Asian Infrastructure Investment Bank (AIIB) — accord avec le Gouvernement du Bénin',
    pays: 'Bénin',
    secteur: 'Infrastructures — énergie, transport (volet génie civil/bâtiment), résilience climatique',
    dateAnnonce: '2026-09-24',
    resume: "Le 24 septembre 2026 à Pékin, l'AIIB et le Bénin ont signé un cadre pluriannuel renouvelable (« rolling pipeline ») de 730 M$ structurant la coopération sur les investissements prioritaires en infrastructures, mobilisés notamment sur l'énergie, les transports et la résilience climatique ; ce cadre concrétise le protocole d'accord AIIB-Bénin déjà signalé et inclut un projet de mobilité urbaine durable de 200 M$ pour le Grand Nokoué, confirmant l'AIIB comme bailleur désormais pleinement actif dans la zone.",
    lien: 'https://www.aiib.org/en/news-events/news/2026/aiib-and-benin-agree-usd730m-rolling-pipeline-advance-infrastructure-investment.html'
  },
  {
    id: 'sig_ci_bidc_15md_pnd_2026_2030',
    titre: "Côte d'Ivoire : la BIDC (Banque d'investissement et de développement de la CEDEAO) annonce un engagement de 1,5 milliard de dollars pour le financement du PND 2026-2030",
    bailleurOuSource: 'BIDC/EBID (Banque d\'investissement et de développement de la CEDEAO)',
    pays: "Côte d'Ivoire",
    secteur: 'Infrastructures / énergie / numérique / eau — multisectoriel (financement-cadre du PND)',
    dateAnnonce: '2026-10-05',
    resume: "Le vice-président ivoirien Tiémoko Meyliet Koné a reçu le 5 octobre 2026 au Palais présidentiel le président de la BIDC, Dr George Agyekum Donkor, à l'occasion de laquelle un engagement de 1,5 milliard de dollars de la banque a été annoncé pour le financement du Plan National de Développement 2026-2030, en complément d'environ 1,2 milliard de dollars déjà engagés par la BIDC en Côte d'Ivoire sur les infrastructures, l'énergie, le numérique, l'eau, la santé, l'éducation, l'industrie, le tourisme et l'appui aux PME ; annonce d'intention à ce stade, sans détail de projets individuels.",
    lien: 'https://www.fratmat.info/article/2644981/economie/cooperation-multilaterale/cote-divoire---bidc-13-ans-de-cooperation-renforcee-et-15-milliard-de-dollars-annonces-pour-le-pnd-2026-2030'
  },
  {
    id: 'sig_senegal_electrification_table_ronde_998md',
    titre: "Sénégal : table ronde de financement pour l'accès universel à l'électricité 2029 — 998 Md FCFA d'engagements annoncés (besoin estimé à 400 Md FCFA)",
    bailleurOuSource: "Gouvernement du Sénégal (Ministère de l'Énergie et du Pétrole) / partenaires techniques et financiers + secteur privé",
    pays: 'Sénégal',
    secteur: 'Énergie — électrification rurale et extension de réseau (volet génie civil : lignes, postes, raccordements)',
    dateAnnonce: '2026-10-06',
    resume: "Le ministre de l'Énergie et du Pétrole, El Hadji Abdourahmane Diouf, a annoncé le 1er octobre 2026 un programme d'environ 400 Md FCFA pour électrifier les 6 471 localités encore non desservies du Sénégal d'ici 2029. Lors d'une table ronde de financement tenue le 6 octobre 2026, les engagements des partenaires techniques et financiers (181 Md FCFA) et du secteur privé (817 Md FCFA) ont atteint environ 998 Md FCFA, dépassant le besoin initial — signal d'un pipeline important de travaux de construction/extension de réseaux électriques (lignes, postes, raccordements) à venir sur l'ensemble du territoire.",
    lien: 'https://lesoleil.sn/actualites/economie/acces-universel-a-lelectricite-998-milliards-de-fcfa-dengagements-pour-lobjectif-2029/'
  },
  {
    id: 'sig_senegal_investisseurs_italiens_ports_bargny_ndayane_nikine',
    titre: "Sénégal : les opportunités portuaires (Bargny-Sendou, Ndayane, futur port de Nikine) présentées à une délégation d'investisseurs italiens",
    bailleurOuSource: "Mission économique italienne (agence de commerce extérieur et ambassade d'Italie à Dakar) / Ministère sénégalais des Infrastructures",
    pays: 'Sénégal',
    secteur: 'Infrastructures portuaires — génie civil, VRD associée',
    dateAnnonce: '2026-10-01',
    resume: "Le ministre des Infrastructures Déthié Fall a présenté à une délégation d'investisseurs italiens les opportunités portuaires du Sénégal : le port minéralier et vraquier de Bargny-Sendou (ouverture désormais visée au plus tard en juin 2027), le port de Ndayane (mise en service visée octobre 2028) et le futur port en eau profonde de Nikine ; la mission italienne couvre aussi les secteurs de la construction, du transport, de l'énergie et de l'eau/assainissement.",
    lien: 'https://aps.sn/infrastructures-portuaires-les-opportunites-du-senegal-presentees-a-des-investisseurs-italiens/'
  },
  {
    id: 'sig_benin_chantiers_ouidah_tori_djougou_ouake_pistes_rurales',
    titre: "Bénin : le Conseil des ministres autorise la réhabilitation des axes Ouidah-Tori (17 km) et Djougou-Ouaké-frontière du Togo (37 km), et un programme de réfection de 18 000 km de pistes rurales",
    bailleurOuSource: 'Gouvernement du Bénin (Conseil des ministres)',
    pays: 'Bénin',
    secteur: 'Génie civil / VRD — infrastructures routières et pistes rurales',
    dateAnnonce: '2026-10-07',
    resume: "Le Conseil des ministres béninois du 7 octobre 2026 a autorisé la réhabilitation des axes routiers Ouidah-Tori (17 km) et Djougou-Ouaké-frontière du Togo (37 km), ainsi qu'un programme de réfection d'environ 18 000 km de pistes rurales pour la campagne 2026-2027 ; aucun bailleur ni montant précis n'est communiqué à ce stade — signal amont à confirmer par de futurs AO.",
    lien: 'https://www.agenceecofin.com/actualites-infrastructures/0910-142285-le-benin-annonce-de-nouveaux-chantiers-pour-renforcer-le-reseau-routier-et-les-grands-corridors'
  },
  {
    id: 'sig_ci_boad_420_logements_yamoussoukro',
    titre: "Côte d'Ivoire : la BOAD finance la construction de 420 logements sociaux à Yamoussoukro (13,5 Md FCFA)",
    bailleurOuSource: 'BOAD (Banque Ouest Africaine de Développement)',
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment — logement social (21 immeubles R+4, gros œuvre, VRD associée)',
    dateAnnonce: '2026-10-02',
    resume: "Le Premier ministre ivoirien Robert Beugré Mambé a donné le coup d'envoi des travaux de 420 logements sociaux et économiques (21 immeubles R+4, 210 appartements 3 pièces et 210 de 4 pièces) à Morofé Résidentiel, Yamoussoukro, pour plus de 13,5 Md FCFA financés par la BOAD, dans le cadre d'un engagement plus large de la banque de 145 Md FCFA pour 4 300 logements au titre du programme national d'urgence de 25 000 logements.",
    lien: 'https://www.koaci.com/article/2026/10/02/cote-divoire/politique/cote-divoire-yamoussoukro-beugre-mambe-donne-le-coup-denvoi-aux-420-logements-sociaux-la-course-a-la-propriete-est-ouverte_201192.html'
  },
  {
    id: 'sig_benin_500m_eur_financement_fad_bid_2026',
    titre: "Bénin : mobilisation de 500 M€ sur les marchés internationaux avec garantie du Fonds Africain de Développement et assurance seconde perte de la BID",
    bailleurOuSource: 'Fonds Africain de Développement (groupe BAD) / Banque Islamique de Développement (assurance)',
    pays: 'Bénin',
    secteur: 'Financement budgétaire multisectoriel incluant les infrastructures',
    dateAnnonce: '2026-09-18',
    resume: "Le Bénin a conclu un financement bancaire international de 500 M€ (~328 Md FCFA, maturité 12 ans), adossé à une garantie partielle de crédit du Fonds Africain de Développement et une assurance seconde perte de la filiale assurance du groupe BID, destiné à des investissements prioritaires incluant les infrastructures ; deuxième montage de ce type après une opération similaire en 2023.",
    lien: 'https://www.financialafrik.com/2026/09/30/le-benin-obtient-un-financement-bancaire-international-de-500-millions-deuros/'
  },
  {
    id: 'sig_gambie_bm_52m_transport_energie',
    titre: "Gambie : la Banque mondiale approuve 52,6 M$ pour les infrastructures de transport et d'énergie",
    bailleurOuSource: 'Banque Mondiale',
    pays: 'Gambie',
    secteur: "Génie civil / VRD — routes rurales et urbaines climato-résilientes (~60 km) et électrification",
    dateAnnonce: '2026-09-08',
    resume: "La Banque mondiale a approuvé un financement de 52,6 M$ pour améliorer l'accès aux infrastructures de transport et d'énergie en Gambie, incluant l'aménagement d'environ 60 km de routes rurales et urbaines climato-résilientes ; signal distinct des programmes « Connect Gambia » (budget national) et SFD Grand Banjul déjà suivis, bailleur et enveloppe différents.",
    lien: 'https://thepoint.gm/africa/gambia/headlines/wb-approves-52-6m-to-boost-gambias-transport-energy-infrastructure'
  },
  {
    id: 'sig_benin_japon_echangeur_vedoko_phase2',
    titre: "Bénin : le Japon accorde 10,8 milliards FCFA supplémentaires pour la phase 2 de l'échangeur de Vêdoko (Cotonou)",
    bailleurOuSource: 'Japon (coopération bilatérale / JICA) — gouvernement du Bénin',
    pays: 'Bénin',
    secteur: "Génie civil — ouvrage d'art urbain (échangeur / passage supérieur)",
    dateAnnonce: '2026-10-09',
    resume: "Le Bénin et le Japon ont signé le 9 octobre 2026 un accord de don de 10,8 milliards FCFA pour financer la deuxième phase de l'échangeur de Vêdoko à Cotonou, dédiée à la construction du passage supérieur dans le sens Est-Ouest et aux aménagements connexes ; ce nouvel apport porte le financement japonais cumulé du projet à 26,228 milliards FCFA. La première phase est déjà en chantier (lancement officiel en octobre 2025) ; aucun appel d'offres de travaux pour la phase 2 n'a encore été identifié à ce stade.",
    lien: 'https://www.gouv.bj/article/3698/construction-echangeur-vedoko-japon-accorde-nouveau-milliards-fcfa-benin/'
  },
  {
    id: 'sig_gb_boad_route_safim_jugudul',
    titre: "Guinée-Bissau (zone à risque sécuritaire) : la BOAD approuve une première tranche de 30 Md FCFA pour la route Safim-Jugudul (RN1)",
    bailleurOuSource: 'BOAD (Banque Ouest Africaine de Développement)',
    pays: 'Guinée-Bissau (zone à risque sécuritaire)',
    secteur: 'Génie civil — infrastructure routière (bitumage RN1)',
    dateAnnonce: '2026-09-24',
    resume: "Lors de sa 152e session à Lomé, le Conseil d'administration de la BOAD a approuvé 157,5 Md FCFA de nouvelles opérations, dont une première tranche de 30 Md FCFA pour l'aménagement et le bitumage de l'axe Safim-Jugudul (RN1) en Guinée-Bissau, pays hors zone prioritaire DC — signalé à titre informatif.",
    lien: 'https://www.financialafrik.com/2026/09/24/boad-1575-milliards-fcfa-de-nouveaux-financements-approuves-le-portefeuille-global-atteint-10-9916-milliards-fcfa/'
  },
  {
    id: 'sig_senegal_fonds_national_assainissement_inondations_oct2026',
    titre: "Sénégal : suite aux inondations d'octobre 2026, le Conseil des ministres ordonne un audit de la gouvernance de l'assainissement et envisage un Fonds national de l'Assainissement",
    bailleurOuSource: 'Présidence de la République du Sénégal (Conseil des ministres)',
    pays: 'Sénégal',
    secteur: "VRD — assainissement, drainage des eaux pluviales, protection civile",
    dateAnnonce: '2026-10-13',
    resume: "Lors d'une session exceptionnelle du Conseil des ministres le 13 octobre 2026, consécutive à de fortes inondations notamment à Dakar, le président Bassirou Diomaye Faye a ordonné un audit technique rapide de la gouvernance des systèmes d'assainissement et chargé le gouvernement d'étudier la création d'un Fonds national de l'Assainissement alimenté par des ressources durables ; le Premier ministre doit aussi finaliser avant fin novembre 2026 la Stratégie nationale de Protection civile et de Gestion des Risques de Catastrophes et réviser la stratégie de prévention des inondations — signal amont sur un possible renforcement du financement de travaux d'assainissement et de drainage, sujet encore à l'étude et sans décision ni montant arrêtés à ce stade.",
    lien: 'https://www.rts.sn/actualite/detail/presidence/le-communique-du-conseil-des-ministres-du-mardi-13-octobre-2026'
  },
  {
    id: 'sig_benin_bid_badea_249md_route_godomey_ouidah_hillacondji',
    titre: "Bénin : la BID et la BADEA accordent 249,5 Md FCFA, dont 201,3 Md FCFA pour la mise à 2x2 voies de la route Godomey-Ouidah-Hillacondji",
    bailleurOuSource: 'Banque Islamique de Développement (BID/IsDB) et BADEA',
    pays: 'Bénin',
    secteur: "Génie civil — infrastructure routière (corridor Abidjan-Lagos, mise à 2x2 voies ~94 km)",
    dateAnnonce: '2026-10-12',
    resume: "En marge des Assemblées annuelles FMI/Banque mondiale à Bangkok, le Bénin a signé le 12-13 octobre 2026 trois accords de financement avec la BID et la BADEA totalisant 249,5 Md FCFA, dont 201,3 Md FCFA de la BID pour la mise à 2x2 voies de la route Godomey-Ouidah-Hillacondji (~94 km, répartie en lots Godomey-Ouidah, Guézin-Comè et Grand-Popo-Hillacondji) sur le corridor Abidjan-Lagos ; les deux autres accords financent l'agriculture durable et l'extension du réseau électrique. Sur ce même axe, la BOAD a déjà engagé 60 Md FCFA (section Ouidah-Guézin) et la BAD instruit 111,9 Md FCFA (section Comè-Grand-Popo), portant le financement cumulé de l'axe à 373,2 Md FCFA ; accords signés, travaux à suivre.",
    lien: 'https://www.afrik.com/a-bangkok-le-benin-signe-trois-accords-de-financement-avec-la-bid-et-la-badea'
  },
  {
    id: 'sig_benin_afd_ue_bpifrance_paris_oct2026_peder',
    titre: "Bénin : 65,5 Md FCFA mobilisés à Paris (AFD, UE, Bpifrance) dont 52,1 Md FCFA pour l'extension du réseau électrique (projet PEDER+)",
    bailleurOuSource: "Agence Française de Développement (AFD), Union Européenne, Bpifrance",
    pays: 'Bénin',
    secteur: "Énergie — extension/modernisation du réseau électrique (ouvrages associés), agriculture",
    dateAnnonce: '2026-10-05',
    resume: "En marge d'une rencontre entre le président Romuald Wadagni et le président Emmanuel Macron à l'Élysée le 5 octobre 2026, le Bénin a mobilisé environ 65,5 Md FCFA (~100 M€) : deux conventions AFD totalisant 61,9 Md FCFA (dont un prêt souverain de 32,8 Md FCFA et une subvention UE de 19,3 Md FCFA pour le projet PEDER+ visant plus de 120 000 nouveaux raccordements électriques dans 750 localités de 15 communes des départements du Mono, du Couffo et du Borgou, et 9,8 Md FCFA pour l'aquaculture/aviculture), ainsi qu'une lettre de mandat Bpifrance de 3,54 Md FCFA préparant le financement d'un laboratoire national d'expertise ADN.",
    lien: 'https://www.sikafinance.com/marches/benin-pres-de-100-millions-deuros-mobilises-a-paris-pour-lelectricite-lagriculture-et-la-sante_64745'
  },
  {
    id: 'sig_togo_boad_152e_session_irrigation_stockage_petrolier',
    titre: "Togo : la BOAD approuve 82 Md FCFA pour l'aménagement de 530 ha de périmètres irrigués et l'extension du stockage pétrolier à Lomé",
    bailleurOuSource: 'BOAD',
    pays: 'Togo',
    secteur: "Génie civil / VRD — aménagement hydro-agricole (irrigation), ouvrages de stockage pétrolier",
    dateAnnonce: '2026-09-24',
    resume: "Lors de sa 152e session tenue à Lomé le 24 septembre 2026, le conseil d'administration de la BOAD a approuvé pour le Togo deux opérations totalisant 82 Md FCFA sur un paquet global de 157,5 Md FCFA pour l'UEMOA : 45 Md FCFA pour la phase 3 du programme d'appui à la mécanisation agricole et à l'irrigation (aménagement de 530 hectares, objectif de production additionnelle d'au moins 100 000 tonnes de riz/an) et 37 Md FCFA pour l'extension des capacités de stockage de produits pétroliers à Lomé.",
    lien: 'https://www.financialafrik.com/2026/09/24/boad-1575-milliards-fcfa-de-nouveaux-financements-approuves-le-portefeuille-global-atteint-10-9916-milliards-fcfa/'
  },
  {
    id: 'sig_senegal_compact_eau_2026_2030',
    titre: "Sénégal : objectif de 2 631 Md FCFA (~4,5 Md USD) pour le Compact national Eau et Assainissement 2026-2030",
    bailleurOuSource: "Gouvernement du Sénégal (Ministère de l'Eau et de l'Assainissement) / initiative « Water Forward » Banque Mondiale",
    pays: 'Sénégal',
    secteur: 'VRD — eau potable et assainissement',
    dateAnnonce: '2026-10-20',
    resume: "Le ministre de l'Eau et de l'Assainissement, Cheikh Tidiane Dièye, a présenté à Dakar le 20 octobre 2026 le Compact national Eau et Assainissement 2026-2030, avec un objectif de mobilisation d'environ 2 631 Md FCFA (~4,5 Md USD) pour atteindre l'accès universel à l'eau potable et à l'assainissement d'ici 2030 ; initiative présentée en lien avec le programme « Water Forward » de la Banque mondiale, dont une première version avait été esquissée à Washington en avril 2026 — signal amont d'un pipeline de travaux de VRD/eau-assainissement à venir, montants encore à préciser projet par projet.",
    lien: 'https://lesoleil.sn/actualites/conference-de-lonu-sur-leau-2026-le-senegal-veut-mobiliser-2-631-milliards-de-fcfa'
  },
  {
    id: 'sig_ci_plan_mattei_italie_639m',
    titre: "Côte d'Ivoire : 639 M€ mobilisés par l'Italie dans le cadre du Plan Mattei",
    bailleurOuSource: "Gouvernement italien (Plan Mattei)",
    pays: "Côte d'Ivoire",
    secteur: 'Multisectoriel — énergie, agriculture, infrastructures (portée BTP précise à confirmer)',
    dateAnnonce: '2026-10-21',
    resume: "À la suite d'un forum d'investissement italo-ivoirien tenu à Abidjan le 15 octobre 2026, l'Italie a annoncé le 21 octobre 2026 la mobilisation de 639 M€ pour la Côte d'Ivoire dans le cadre de son Plan Mattei, portant sur l'énergie, l'agriculture et les infrastructures ; nouveau bailleur actif à surveiller, répartition précise des financements et volet travaux de construction pas encore détaillés à ce stade.",
    lien: 'https://www.financialafrik.com/2026/10/21/plan-mattei-639-millions-deuros-mobilises-pour-la-cote-divoire/'
  },
  {
    id: 'sig_ci_ue_gares_lagunaires_abidjan_2026',
    titre: "Côte d'Ivoire : l'UE finance la construction de 13 gares lagunaires et l'achat de bateaux-bus à Abidjan (3 M€)",
    bailleurOuSource: 'Union européenne',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD — infrastructures de transport lagunaire (gares/quais)',
    dateAnnonce: '2026-10-20',
    resume: "Le ministre ivoirien des Transports Amadou Koné a annoncé le 20 octobre 2026, à l'ouverture de la CIMDC 2026 à Abidjan, un don de l'UE de 3 M€ (~1,96 Md FCFA) pour relancer le transport lagunaire, incluant la construction de 13 gares lagunaires et l'acquisition de bateaux-bus.",
    lien: 'https://www.koaci.com/article/2026/10/21/cote-divoire/societe/cote-divoire-un-soutien-financier-de-lue-pour-revitaliser-le-secteur-du-transport-lagunaire-avec-la-construction-de-13-stations-lagunaires-et-lachat-de-25-bateaux-bus_201825.html'
  },
  {
    id: 'sig_senegal_pnruhs_renouveau_urbain_2026',
    titre: "Sénégal : lancement du PNRUHS, programme national de renouveau urbain et d'habitat souverain (~3 000 Md FCFA)",
    bailleurOuSource: "Gouvernement du Sénégal (Ministère de l'Urbanisme/Habitat)",
    pays: 'Sénégal',
    secteur: 'Bâtiment — logement social et villes nouvelles',
    dateAnnonce: '2026-10-22',
    resume: "En marge de SENHABITAT 2026 (22-24 octobre, King Fahd Palace, Dakar), le gouvernement a présenté le PNRUHS doté d'environ 3 000 Md FCFA (dont ~1 875 Md pour les villes nouvelles et ~1 100 Md pour la restructuration urbaine), avec un objectif de 50% de logements sociaux/abordables dans les programmes agréés ; détails de mise en œuvre (porteurs, calendrier) encore à préciser.",
    lien: 'https://fr.apanews.net/community/senegal-un-programme-de-renouveau-urbain-de-pres-de-3-000-milliards-fcfa/'
  },
  {
    id: 'sig_ci_centrale_solaire_katiola_2026',
    titre: "Côte d'Ivoire : première pierre de la centrale solaire de Katiola (50 MWc, ~33 Md FCFA)",
    bailleurOuSource: 'Katiola Solar Power (concession privée 25 ans) / gouvernement ivoirien',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / énergie — construction de centrale photovoltaïque',
    dateAnnonce: '2026-10-22',
    resume: "Le ministre Mamadou Sangafowa-Coulibaly a présidé le 22 octobre 2026 la cérémonie de première pierre de la centrale photovoltaïque de 50 MWc à Lonankaha (près de Katiola), chantier estimé à 33 Md FCFA (~56 M$) sur 15 mois, pouvant générer jusqu'à 350 emplois pendant les travaux ; projet distinct des trois PPP de 735 MW déjà suivis (Taboth/Abidjan/Attakro).",
    lien: 'https://www.riotimesonline.com/ivory-coast-katiola-solar-plant-50mw-first-stone-2026/'
  },
  {
    id: 'sig_senegal_rothschild_vinci_financement_paris_nov2026',
    titre: "Sénégal : le président sollicite Rothschild & Co et Vinci pour financer les grands projets d'énergie, de santé et d'aéroports",
    bailleurOuSource: 'Présidence du Sénégal — relayé par APA News et Le Soleil',
    pays: 'Sénégal',
    secteur: 'Bâtiment / infrastructures — énergie, santé, aéroports (recherche de financement privé)',
    dateAnnonce: '2026-11-11',
    resume: "En marge du Forum de Paris sur la Paix, Bassirou Diomaye Faye a reçu des dirigeants de Rothschild & Co et du groupe Vinci pour évoquer des projets concrets dans l'énergie, la santé et les infrastructures aéroportuaires et les conditions de leur financement, dans le cadre de la Vision Sénégal 2050 ; aucun montant ferme annoncé à ce stade.",
    lien: 'https://fr.apanews.net/business/senegal-diomaye-faye-sollicite-rothschild-et-vinci-pour-financer-les-grands-projets/'
  },
  {
    id: 'sig_ci_pirme_38000md_mines_energie_2026',
    titre: "Côte d'Ivoire : lancement de la Politique Intégrée des Ressources Minières et Énergétiques (PIRME), 38 000 Mds FCFA sur 15 ans",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (ministère des Mines, du Pétrole et de l'Énergie)",
    pays: "Côte d'Ivoire",
    secteur: "Génie civil / infrastructures énergétiques et minières — centrales électriques, raffinerie, routes d'accès",
    dateAnnonce: '2026-11-09',
    resume: "Présentée à Abidjan par le ministre Mamadou Sangafowa-Coulibaly, la PIRME prévoit 38 000 milliards FCFA d'investissements sur 15 ans pour porter la capacité électrique installée de 3 360 MW à 11 414 MW d'ici 2040 et construire une nouvelle raffinerie de 6,1 Mt d'ici 2032, impliquant d'importants travaux de génie civil et VRD associés.",
    lien: 'https://www.aip.ci/aip-la-pirme-vise-a-doubler-en-15-ans-la-contribution-des-secteurs-minier-et-energetique-a-leconomie-ivoirienne-ministre/'
  },
  {
    id: 'sig_ci_chpc_pistes_agricoles_tabou_2026',
    titre: "Côte d'Ivoire : lancement des travaux de réhabilitation des pistes agricoles à Tabou (filière palmier à huile/coco)",
    bailleurOuSource: 'Conseil Hévéa, Palmier à huile, Coco (CHPC) — financement public national',
    pays: "Côte d'Ivoire",
    secteur: 'VRD — pistes rurales, ouvrages d\'art (buses, dalots)',
    dateAnnonce: '2026-10-28',
    resume: "Le CHPC a lancé à Tabou des travaux de réhabilitation de pistes agricoles pour faciliter l'évacuation des récoltes en saison des pluies, dans le cadre d'un programme 2026 prévoyant 800 ouvrages d'art et le reprofilage de 100 km de pistes dans les zones de production de palmier à huile ; aucun bailleur externe identifié pour ce volet.",
    lien: 'https://www.koaci.com/article/2026/10/28/cote-divoire/societe/cote-divoire-tabou-le-conseil-hevea-palmier-a-huile-coco-chpc-lance-des-travaux-de-rehabilitation-des-pistes-agricoles_202070.html'
  },
  {
    id: 'sig_mauritanie_afd_eau_potable_nouakchott_nouadhibou_2026',
    titre: "Mauritanie : accord de financement AFD de 41 M€ pour l'eau potable à Nouakchott et Nouadhibou",
    bailleurOuSource: 'Agence Française de Développement (AFD) / État mauritanien — relayé par Capmad',
    pays: 'Mauritanie',
    secteur: "Génie civil / VRD — réseaux et branchements d'eau potable",
    dateAnnonce: '2026-11-11',
    resume: "La Mauritanie et la France ont signé le 11 novembre 2026 à Nouakchott un accord de financement de 41 M€ (prêt souverain et subvention) destiné à l'approvisionnement en eau potable de Nouakchott et Nouadhibou, devant permettre la création de près de 150 000 branchements ; signé par le ministre mauritanien des Affaires économiques et du Développement et l'ambassadeur de France.",
    lien: 'https://www.capmad.com/article/mauritanie-150-000-branchements-prevus-pour-ameliorer-lacces-a-leau'
  },
  {
    id: 'sig_benin_ifc_proparco_30meur_quatre_centrales_solaires',
    titre: "Bénin : 30 M€ mobilisés auprès de l'IFC et de Proparco pour les quatre premières centrales solaires IPP du pays",
    bailleurOuSource: 'IFC (Société financière internationale) et Proparco, avec AXIAN Group et la Caisse des Dépôts et Consignations du Bénin (CDC Bénin)',
    pays: 'Bénin',
    secteur: 'Génie civil / énergie — construction de quatre centrales solaires photovoltaïques',
    dateAnnonce: '2026-10-29',
    resume: "AXIAN Group, la CDC Bénin, l'IFC et Proparco ont signé le 29 octobre 2026 à Cotonou des accords de financement d'environ 30 M€ (avec mobilisation complémentaire du Clean Technology Fund via l'IFC) pour la construction de quatre centrales solaires photovoltaïques à Natitingou, Djougou, Parakou et Bohicon, pour un coût total de projet annoncé à 45 M€ et une mise en service visée en 2028 — montant exact et répartition par bailleur variables selon les sources (28 à 30 M€), à confirmer avant toute analyse d'opportunité de travaux de génie civil.",
    lien: 'https://www.financialafrik.com/2026/10/30/benin-30-millions-deuros-de-financement-pour-le-premier-projet-solaire-ipp-du-pays/'
  },
  {
    id: 'sig_ci_bad_20md_pnd_2026_2030',
    titre: "Côte d'Ivoire : la BAD annonce 20 milliards de dollars pour le financement du PND 2026-2030",
    bailleurOuSource: 'Banque africaine de développement (BAD) — président Sidi Ould Tah',
    pays: "Côte d'Ivoire",
    secteur: 'BTP / infrastructures multisectorielles — financement du Plan national de développement',
    dateAnnonce: '2026-07-08',
    resume: "Lors du Groupe consultatif sur le financement du PND 2026-2030 tenu les 8-9 juillet 2026 à Abidjan (Sofitel Hôtel Ivoire), le président de la BAD a annoncé un engagement de 20 milliards de dollars, dont 8,7 Md$ sur ressources propres de la BAD et 11,3 Md$ à mobiliser auprès d'autres partenaires financiers ; cet engagement s'ajoute aux 480 Md FCFA déjà signés avec la Banque mondiale lors du même événement, portant les intentions de financement totales annoncées par les bailleurs à près de 80 Md$ face à des besoins publics estimés à 66 Md$.",
    lien: 'https://fr.apanews.net/news/bad-20-milliards-annonces-pour-le-pnd-ivoirien/'
  },
  {
    id: 'sig_ci_plan_infrastructures_2030_routes_autoroutes_aeroport',
    titre: "Côte d'Ivoire : le gouvernement détaille son plan infrastructures à l'horizon 2030 (3 000 km de routes bitumées, 300 km d'autoroutes, extension de l'aéroport d'Abidjan, ports et volet ferroviaire)",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (Ministère des Infrastructures et de l'Entretien routier) — échange en ligne organisé par le CICG, relayé par Koaci",
    pays: "Côte d'Ivoire",
    secteur: 'BTP / VRD — routes interurbaines, autoroutes, aéroportuaire, portuaire, ferroviaire',
    dateAnnonce: '2026-11-12',
    resume: "Le ministre des Infrastructures a détaillé le 12-13 novembre 2026 les ambitions du PND 2026-2030 : 3 000 km de routes interurbaines bitumées supplémentaires (réseau bitumé porté à 12 000 km) et 300 km d'autoroutes en plus (réseau porté à 700 km) d'ici 2030, l'extension de l'aéroport international Félix Houphouët-Boigny (capacité visée 8 millions de passagers contre 2,4 millions actuellement), des projets portuaires à Abidjan et San Pedro, et un volet ferroviaire — feuille de route gouvernementale, pas encore d'appel d'offres formel.",
    lien: 'https://www.koaci.com/article/2026/11/13/cote-divoire/societe/cote-divoire-infrastructures-le-gouvernement-ambitionne-de-realiser-3-000-km-de-routes-interurbaines-bitumees-et-300-km-dautoroute-en-plus-dici-2030_202568.html'
  },
  {
    id: 'sig_senegal_relance_ferroviaire_dakar_tambacounda',
    titre: "Sénégal : le gouvernement vise à boucler en 2026 la phase préparatoire de la relance de la ligne ferroviaire Dakar-Tambacounda",
    bailleurOuSource: "Gouvernement du Sénégal (Premier ministre Ousmane Sonko, Conseil des ministres) — Le Soleil",
    pays: 'Sénégal',
    secteur: 'Ferroviaire — infrastructure structurante (volet travaux pas encore lancé)',
    dateAnnonce: '2026-11-20',
    resume: "Le Premier ministre a annoncé le 20 novembre 2026 que le gouvernement finalisera en 2026 la phase préparatoire de la relance de l'axe ferroviaire Dakar-Tambacounda, présenté comme l'une des infrastructures structurantes de l'Agenda « Sénégal 2050 » et un catalyseur de l'intégration territoriale (connexion vers le Mali via Kidira) ; le financement des études préparatoires avait été mobilisé via l'UE/AFD (~6,5 Md FCFA) dans le cadre plus large de l'extension du TER vers Thiès — projet pas encore au stade de l'appel d'offres travaux.",
    lien: 'https://lesoleil.sn/actualites/economie/chemin-de-fer-dakar-tambacounda-relance-dun-axe-strategique-et-catalyseur-de-lintegration-territoriale/'
  },
  {
    id: 'sig_bidc_feuille_route_afrique_ouest_gro_2026_2030',
    titre: "Afrique de l'Ouest : la BIDC réunit investisseurs et partenaires autour d'une feuille de route pour accélérer la transformation régionale (stratégie GRO 2026-2030)",
    bailleurOuSource: "Banque d'Investissement et de Développement de la CEDEAO (BIDC/EBID)",
    pays: "Afrique de l'Ouest (zone CEDEAO, dont Sénégal, Côte d'Ivoire, Bénin, Togo, Gambie, Cap-Vert)",
    secteur: 'Infrastructures multisectorielles — priorité affichée aux investissements en infrastructures et au secteur privé',
    dateAnnonce: '2026-11-12',
    resume: "Le 12 novembre 2026, la BIDC (président Dr George Agyekum Donkor) a réuni investisseurs, institutions financières, partenaires au développement et acteurs du secteur privé pour présenter une feuille de route visant à accélérer la transformation économique de l'Afrique de l'Ouest, dans le cadre de sa stratégie GRO 2026-2030 articulée autour de trois priorités : accroître les investissements en infrastructures et dans le secteur privé, renforcer la résilience face aux chocs climatiques et économiques, et poursuivre la modernisation institutionnelle ; aucun montant ni projet individuel précisé à ce stade — signal de l'intensification du rôle de la BIDC comme bailleur actif dans la zone, à suivre pour de futurs appels à projets.",
    lien: 'https://www.financialafrik.com/2026/11/12/bidc-mobilise-les-investisseurs-et-partenaires-autour-dune-feuille-de-route-pour-accelerer-la-transformation-de-lafrique-de-louest/'
  },
  {
    id: 'sig_ci_aiib_bad_pdzta2_zuenoula_mankono',
    titre: "Côte d'Ivoire : lancement de l'appel d'offres travaux pour l'axe routier Zuénoula-Mankono, premier chantier du PDZTA phase 2 cofinancé par la BAD et l'AIIB",
    bailleurOuSource: "Banque Africaine de Développement (BAD) et Asian Infrastructure Investment Bank (AIIB) — Ministère des Infrastructures et de l'Entretien Routier (maîtrise d'ouvrage déléguée AGEROUTE)",
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD — infrastructure routière (désenclavement de zones transfrontalières et agricoles)',
    dateAnnonce: '2026-10-13',
    resume: "Le Ministère des Infrastructures et de l'Entretien Routier a publié le 13 octobre 2026 l'avis d'appel d'offres international n° IAS T1505/2026 pour les travaux routiers de l'axe Zuénoula-Mankono (2 lots : Zuénoula-PK36/Toubalo et PK36-Mankono), dans le cadre de la phase 2 du Programme de Désenclavement des Zones Transfrontalières et Agricoles (PDZTA2) ; ce programme est cofinancé par un prêt de la BAD d'environ 115,66 M€ et une contribution proposée de l'AIIB d'environ 96,4 M$ (Agricultural Zones Connectivity Project), confirmant l'AIIB comme bailleur désormais actif sur les infrastructures routières ivoiriennes aux côtés de la BAD ; offres attendues à la mi-décembre 2026, hors fenêtre d'action immédiate de 14 jours mais à resuivre.",
    lien: 'https://www.aiib.org/en/projects/details/2025/proposed/cote-d-ivoire-agricultural-zones-connectivity-project-azcp.html'
  },
  {
    id: 'sig_senegal_budget2027_infrastructures_rejete_601md',
    titre: "Sénégal : les députés rejettent en commission le projet de budget 2027 du ministère des Infrastructures, réduit à 601 Md FCFA (-16% par rapport à 2026)",
    bailleurOuSource: "Assemblée nationale du Sénégal (commissions des Finances et de l'Aménagement du territoire et des Infrastructures) / Gouvernement du Sénégal",
    pays: 'Sénégal',
    secteur: "Bâtiment / génie civil / VRD — budget d'investissement du ministère des Infrastructures et des Transports terrestres et aériens (MITTA)",
    dateAnnonce: '2026-11-14',
    resume: "Lors de l'examen conjoint du 14 novembre 2026, les commissions des Finances et de l'Aménagement du territoire et des Infrastructures de l'Assemblée nationale n'ont pas approuvé le projet de budget 2027 du ministère des Infrastructures et des Transports terrestres et aériens, fixé à environ 601,27 Md FCFA (dont ~349,2 Md FCFA pour les routes et le rail, ~163,7 Md FCFA pour les infrastructures sociales et administratives) — soit une baisse d'environ 16% (-114,9 Md FCFA) par rapport à la loi de finances initiale 2026 (716,1 Md FCFA) ; le budget doit encore être examiné en séance plénière, signal de risque sur le rythme de financement des grands chantiers publics en 2027.",
    lien: 'https://emedia.sn/budget-2027-les-deputes-rejettent-le-projet-de-budget-du-ministere-des-infrastructures-fixe-a-601-milliards-fcfa/'
  },
  {
    id: 'sig_ci_japon_echangeurs_abidjan_phase2_2026',
    titre: "Côte d'Ivoire : le Japon accorde un don de 48,4 Md FCFA pour la 2e phase du projet de construction de trois échangeurs dans le Grand Abidjan",
    bailleurOuSource: "Japon / JICA (coopération bilatérale japonaise)",
    pays: "Côte d'Ivoire",
    secteur: "Génie civil urbain — construction d'échangeurs routiers (Grand Abidjan)",
    dateAnnonce: '2026-11-04',
    resume: "La Côte d'Ivoire et le Japon ont signé le 4 novembre 2026 un nouvel accord de financement pour la deuxième phase du projet de construction de trois échangeurs dans le Grand Abidjan, en présence du ministre des Infrastructures ; selon l'AIP (5 novembre 2026), il s'agit d'un don de 48,4 Md FCFA, alors que la presse évoquait en février 2026 plutôt un prêt japonais d'environ 44 Md FCFA pour le même projet — nature exacte du financement (don/prêt) à confirmer dans le communiqué officiel. Le projet, débuté en 2023 sur des carrefours du boulevard Koffi Gadeau, fait suite à un premier prêt japonais d'environ 80,7 Md FCFA accordé en 2018 pour la phase 1.",
    lien: 'https://www.aip.ci/cote-divoire-aip-le-japon-accorde-48-milliards-fcfa-pour-la-construction-de-trois-nouveaux-echangeurs-a-abidjan/'
  },
  {
    id: 'sig_senegal_pres_44projets_633md_2026',
    titre: "Sénégal : le Plan de redressement économique et social (PRES) mobilise 633,7 Md FCFA pour 44 projets structurants en 2026",
    bailleurOuSource: "Gouvernement du Sénégal (loi de finances initiale 2026)",
    pays: 'Sénégal',
    secteur: "Bâtiment / génie civil / VRD / hydraulique — transfert d'eau, électrification rurale, routes, voie ferrée, centres de santé",
    dateAnnonce: '2026-11-27',
    resume: "Le Soleil rapporte que la loi de finances initiale 2026 consacre, dans le cadre du PRES, 633,7 Md FCFA à 44 projets prioritaires couvrant notamment les infrastructures, l'énergie, l'agriculture et la santé : grand transfert d'eau DIAL-GTE (137 Md FCFA, sur une enveloppe de 148 Md FCFA pour le ministère de l'Hydraulique), électrification rurale (252 Md FCFA), routes, ligne ferroviaire Dakar-Kidira et construction de 35 centres de santé ; le financement s'appuie sur la mobilisation fiscale et des montages innovants type PPP plutôt que sur l'endettement classique.",
    lien: 'https://lesoleil.sn/actualites/economie/plan-de-redressement-economique-633-milliards-f-cfa-mobilises-pour-44-projets-denvergure/'
  },
  {
    id: 'sig_ci_bad_cimeci_cimenterie_bas_carbone_2026',
    titre: "Côte d'Ivoire : la BAD finance un complexe cimentier bas carbone de CIMECI à Attingué",
    bailleurOuSource: 'Groupe de la Banque africaine de développement (BAD)',
    pays: "Côte d'Ivoire",
    secteur: "Matériaux de construction / industrie cimentière — construction d'une unité industrielle (génie civil lié)",
    dateAnnonce: '2026-11-18',
    resume: "La BAD a approuvé un financement de 20 millions d'euros (~12 milliards FCFA) en faveur de CIMECI (filiale du groupe YESHI) pour un complexe cimentier à faible empreinte carbone à Attingué, au nord d'Abidjan, utilisant la technologie LC3 (calcaire + argile calcinée) : une unité d'argile calcinée (~0,35 Mt/an) et une unité de broyage (~0,5 Mt/an), afin de réduire la dépendance au clinker importé. La construction du complexe généra des travaux de génie civil industriel à suivre.",
    lien: 'https://globalcement.com/news/21513-african-development-bank-approves-20m-for-low-carbon-cement-complex-in-cote-d-ivoire'
  },
  {
    id: 'sig_ci_paysbas_amuga_mobilite_lagunaire_ebrie_2026',
    titre: "Côte d'Ivoire : les Pays-Bas financent la mobilité sur la lagune Ébrié à Abidjan (AMUGA)",
    bailleurOuSource: 'Invest International (Pays-Bas)',
    pays: "Côte d'Ivoire",
    secteur: "Infrastructures de transport lagunaire / VRD maritime — dragage, balisage, gares lagunaires, chantiers navals",
    dateAnnonce: '2026-11-19',
    resume: "Un don d'environ 27 millions d'euros a été signé en faveur de l'AMUGA pour l'aménagement des voies navigables de la lagune Ébrié (dragage, balisage des chenaux, assistance technique), dans le cadre du Projet de mobilité urbaine lagunaire d'Abidjan (PMULEA) qui comporte 5 composantes dont la construction de 13 gares modernes et 2 chantiers navals ; les Pays-Bas ont aussi confirmé la prolongation de leur enveloppe de coopération de 300 millions d'euros.",
    lien: 'https://www.koaci.com/article/2026/11/19/cote-divoire/politique/cote-divoire-les-pays-bas-debloquent-27-millions-deuros-pour-transformer-la-mobilite-sur-la-lagune-ebrie_202822.html'
  },
  {
    id: 'sig_bad_afd_partenariat_2026_2031',
    titre: "La BAD et l'AFD renouvellent leur partenariat de cofinancement infrastructures pour 2026-2031",
    bailleurOuSource: 'BAD / AFD',
    pays: "Zone régionale Afrique (dont Sénégal, Côte d'Ivoire, Mauritanie, Bénin, Togo, Gambie, Cap-Vert)",
    secteur: "Infrastructures énergétiques, transport, eau/assainissement, connectivité régionale",
    dateAnnonce: '2026-11-10',
    resume: "En marge du Forum de Paris sur la Paix, la BAD et l'AFD ont signé le 10 novembre 2026 un protocole d'accord 2026-2031 prolongeant leur partenariat de cofinancement (17 projets dans 14 pays africains depuis 2021), avec pour priorités déclarées la transition énergétique, le transport, l'eau/assainissement et la connectivité régionale ; aucun montant global n'a été communiqué pour ce nouveau protocole.",
    lien: 'https://www.afd.fr/en/press-releases/african-development-bank-group-and-agence-francaise-de-developpement-renew'
  },
  {
    id: 'sig_senegal_comite_pilotage_infrastructures_maritimes_portuaires_2026',
    titre: 'Sénégal : mise en place annoncée en décembre 2026 d\'un Comité de pilotage pour la stratégie de développement des infrastructures maritimes et portuaires',
    bailleurOuSource: 'Primature du Sénégal (communiqué du Conseil des ministres du 25 novembre 2026)',
    pays: 'Sénégal',
    secteur: 'Génie civil / VRD — infrastructures maritimes et portuaires',
    dateAnnonce: '2026-11-25',
    resume: "Lors du Conseil des ministres du 25 novembre 2026, le Premier ministre a fait le point sur la mise en œuvre des décisions du Conseil interministériel spécial sur les infrastructures maritimes et portuaires et annoncé la mise en place, en décembre 2026, d'un Comité de pilotage chargé de suivre et coordonner les décisions du secteur, avant une soumission au Conseil des ministres avant la fin de l'année ; étape de gouvernance uniquement, aucun projet ni montant précis annoncé à ce stade.",
    lien: 'https://www.ndarinfo.com/Le-communique-du-Conseil-des-ministres-du-mercredi-25-novembre-2026_a47335.html'
  },
  {
    id: 'sig_ci_saint_joseph_innoplaza_plateau_2026',
    titre: "Côte d'Ivoire : l'Archidiocèse d'Abidjan signe un bail de 40 ans pour un complexe mixte de 13 milliards FCFA au Plateau (Saint-Joseph Innoplaza Center)",
    bailleurOuSource: "Archidiocèse d'Abidjan et SCI Innoplaza Center (Innov Immobilier + MD Participations) — presse : Koaci, Fratmat",
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment — construction neuve, complexe mixte (bureaux, aparthôtel, galerie commerciale)',
    dateAnnonce: '2026-11-18',
    resume: "L'Archidiocèse d'Abidjan et la SCI Innoplaza Center ont signé le 18 novembre 2026 un bail emphytéotique de 40 ans sur un terrain de 27 000 m² au Plateau (près de l'Externat Saint-Paul) pour la construction d'un complexe mixte de 13 milliards FCFA (bureaux, aparthôtel de 85 unités, galerie commerciale) ; durée des travaux estimée à environ 2 ans, montage financier (fonds propres/crédit bancaire) non confirmé officiellement à ce stade.",
    lien: 'https://www.koaci.com/index.php/article/2026/11/20/cote-divoire/societe/cote-divoire-leglise-catholique-signe-un-bail-avec-une-societe-pour-la-construction-dun-complexe-hotelier-sur-son-site-du-plateau_202834.html'
  },
  {
    id: 'sig_senegal_budget2026_infrastructures_adopte_7284md',
    titre: "Sénégal : l'Assemblée nationale adopte le budget 2026 du ministère des Infrastructures (728,4 Md FCFA, 98% en investissement)",
    bailleurOuSource: "Assemblée nationale du Sénégal — presse (APS, Le Soleil, Seneweb)",
    pays: 'Sénégal',
    secteur: 'Bâtiment / génie civil / VRD — budget public d\'investissement',
    dateAnnonce: '2026-12-08',
    resume: "L'Assemblée nationale a adopté le 8 décembre 2026 le budget du ministère des Infrastructures (728,4 Md FCFA en autorisations d'engagement, 716,1 Md FCFA en crédits de paiement), dont 98% dédiés à l'investissement ; premier budget de ce ministère créé en septembre 2025, le ministre Déthié Fall ayant annoncé une planification renforcée et des sanctions contre les entreprises défaillantes — signal de niveau d'investissement public BTP pour 2026, sans liste de projets détaillée à ce stade.",
    lien: 'https://fr.allafrica.com/stories/202512090421.html'
  },
  {
    id: 'sig_senegal_ferroviaire_dakar_tambacounda_aps_restitution_dec2026',
    titre: "Sénégal : restitution des études d'avant-projet sommaire (APS) de la ligne ferroviaire Dakar-Tambacounda (467 km, ~1 500 Md FCFA)",
    bailleurOuSource: 'Ministère des Transports terrestres et aériens / CFS (Société nationale des Chemins de fer) — presse (Dakaractu, Le Soleil, APA)',
    pays: 'Sénégal',
    secteur: 'Génie civil — infrastructure ferroviaire',
    dateAnnonce: '2026-12-04',
    resume: "Les études d'APS de la ligne Dakar-Tambacounda (réalisées par le bureau espagnol TYPSA pour la CFS) ont été restituées au ministre des Transports le 3-4 décembre 2026 lors d'un atelier à Dakar : ligne de 467 km, 26 gares/haltes dans 7 régions, coût indicatif ~1 500 Md FCFA, première phase d'un programme national visant 2 000 km de voies ferrées standard, avec des connexions étudiées vers les futurs ports de Ndayane et Bargny ; précise et actualise le signal du 20/11/2026 sur la relance de ce projet, qui restait vague sur le calendrier technique — aucun AO travaux identifié à ce stade.",
    lien: 'https://www.dakaractu.com/CHEMIN-DE-FER-DAKAR-TAMBACOUNDA-LES-ETUDES-DU-PROJET-EN-PHASE-DE-RESTITUTION_a278844.html'
  },
  {
    id: 'sig_togo_boad_plan_routier_500mds_2027_2029',
    titre: "Togo : plan d'investissement routier de plus de 500 Md FCFA (2027-2029) et pistes de financement avec la BOAD à l'étude",
    bailleurOuSource: "Ministère délégué chargé des Travaux publics (Togo) / Banque Ouest-Africaine de Développement (BOAD) — presse (AllAfrica, Republic of Togo)",
    pays: 'Togo',
    secteur: 'Génie civil / VRD — routes nationales',
    dateAnnonce: '2026-12-01',
    resume: "Le président de la BOAD, Serge Ekué, a rencontré fin novembre 2026 le ministre délégué aux Travaux publics, Sani Yaya, pour examiner les chantiers routiers que la banque pourrait appuyer ; le Togo prévoit d'investir plus de 500 Md FCFA dans ses routes nationales entre 2027 et 2029, dont 109 Md FCFA dès 2027. Aucun engagement de financement ferme ni liste de tronçons n'est confirmé à ce stade — simple intention/piste de financement en discussion, aucun AO identifié.",
    lien: 'https://www.republicoftogo.com/toutes-les-rubriques/developpement/des-routes-a-financer-la-boad-a-l-ecoute'
  },
  {
    id: 'sig_togo_boad_port_lome_25mds_2026',
    titre: "Togo : la BOAD annonce 25 milliards FCFA d'investissements liés au Port autonome de Lomé",
    bailleurOuSource: 'Banque Ouest-Africaine de Développement (BOAD) — presse : AllAfrica',
    pays: 'Togo',
    secteur: "Infrastructures portuaires — signal de financement, pas encore d'AO identifié",
    dateAnnonce: '2026-12-03',
    resume: "La BOAD a annoncé le 3 décembre 2026 une enveloppe de 25 milliards FCFA liée à des investissements au Port autonome de Lomé ; la nature exacte des travaux, le calendrier et le maître d'ouvrage n'étaient pas précisés dans les sources consultées à ce stade — aucun AO identifié.",
    lien: 'https://fr.allafrica.com/stories/202612030487.html'
  },
  {
    id: 'sig_mr_bad_electrification_rurale_tranche1_2026',
    titre: "Mauritanie : la BAD approuve la 1ère tranche d'un programme d'électrification rurale (~154 500 bénéficiaires, 55 localités)",
    bailleurOuSource: 'Banque africaine de développement (BAD/AfDB) — presse : AllAfrica, Capmad',
    pays: 'Mauritanie',
    secteur: 'Infrastructures rurales / énergie — signal de financement amont, futurs marchés de travaux (lignes, postes, génie civil) à anticiper',
    dateAnnonce: '2026-11-25',
    resume: "Le Conseil d'administration de la BAD a approuvé le 25 novembre 2026 la première tranche d'un programme d'électrification rurale devant raccorder environ 154 500 personnes dans 55 localités en Mauritanie ; s'inscrit dans un portefeuille BAD-Mauritanie passé de 147 à 659 millions USD en trois ans selon Capmad — aucun AO travaux identifié à ce stade.",
    lien: 'https://fr.allafrica.com/stories/202612010077.html'
  },
  {
    id: 'sig_senegal_plf2027_budget_infrastructures_6013mds',
    titre: "Sénégal : le projet de budget 2027 du Ministère des Infrastructures est estimé à ~601,3 milliards FCFA, dont 58% pour le programme routier/ferroviaire",
    bailleurOuSource: 'Gouvernement du Sénégal — documents budgétaires (vie-publique.sn), relayés par la presse (Le Soleil, AllAfrica)',
    pays: 'Sénégal',
    secteur: "Bâtiment / génie civil / VRD — budget public d'investissement (routes, ferroviaire, bâtiments publics, ports/aéroports)",
    dateAnnonce: '2026-11-21',
    resume: "Les documents de préparation du projet de loi de finances 2027 (novembre 2026) chiffrent le budget du Ministère des Infrastructures à environ 601,3 milliards FCFA, en baisse d'environ 115 Md FCFA par rapport à l'enveloppe 2026 (716 Md FCFA en crédits de paiement) ; 58% de cette enveloppe (~349,2 Md FCFA) serait dédié au seul programme routier/ferroviaire. Complète le signal du 20/10/2026 sur les projets nommés du PLF 2027 (second pont de Ziguinchor, etc.) avec le cadrage budgétaire global — chiffres présentés comme indicatifs avant adoption définitive.",
    lien: 'https://fr.allafrica.com/stories/202511210345.html'
  },
  {
    id: 'sig_ci_4e_pont_abidjan_extension_cocody_dec2026',
    titre: "Côte d'Ivoire : le ministre des Infrastructures sollicite ~130 Md FCFA auprès de la BAD pour prolonger le 4e pont d'Abidjan jusqu'à Cocody",
    bailleurOuSource: "Déclaration du ministre des Infrastructures économiques, Yacouba Hien Sié — presse : Koaci",
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil — ouvrage d\'art (extension de pont), mobilité urbaine à Abidjan',
    dateAnnonce: '2026-12-10',
    resume: "Lors d'une visite de terrain d'une délégation du Conseil d'administration de la BAD sur le Projet de transport urbain d'Abidjan le 10 décembre 2026, le ministre Hien Sié a sollicité environ 130 Md FCFA supplémentaires auprès de la BAD pour prolonger le 4e pont d'Abidjan (déjà financé par la BAD) jusqu'au quartier de Cocody, afin d'assurer une liaison est-ouest alternative vers la zone portuaire ; simple sollicitation à ce stade, aucun accord de financement ni AO identifié.",
    lien: 'https://www.koaci.com/article/2026/12/10/cote-divoire/societe/cote-divoire-infrastructures-routieres-hien-sie-sollicite-130-milliards-fcfa-aupres-de-la-bad-pour-prolonger-le-4e-pont-jusqua-cocody_203538.html'
  },
  {
    id: 'sig_benin_pacte_national_eau_2026_2030_abou_dhabi',
    titre: "Bénin : 875 millions USD d'engagements mobilisés à Abou Dhabi pour le Pacte national pour l'eau 2026-2030 (BOAD, BAD, BADEA, AIIB, FAB)",
    bailleurOuSource: 'BOAD, BAD, BADEA, AIIB, First Abu Dhabi Bank — presse : Afrik.com, La Nouvelle Tribune, Capmad',
    pays: 'Bénin',
    secteur: 'Génie civil / VRD — eau potable et assainissement (réseaux, usines de traitement)',
    dateAnnonce: '2026-12-08',
    resume: "En marge de la Conférence des Nations unies sur l'eau à Abou Dhabi le 8 décembre 2026, le Bénin a sécurisé environ 875 millions USD d'engagements (dont 105 milliards FCFA de lettre d'intention de la BOAD) pour la première phase (2027-2029) de son Pacte national pour l'eau 2026-2030, programme global estimé à 2,69-3,04 milliards USD ; les conventions de financement détaillées restent à négocier — stade de lettres d'intention, aucun AO travaux identifié à ce stade.",
    lien: 'https://www.afrik.com/acces-a-l-eau-potable-le-benin-obtient-875-millions-de-dollars-d-engagements-financiers-a-abou-dhabi'
  },
  {
    id: 'sig_ci_budget_2027_fonds_souverain_infrastructures',
    titre: "Côte d'Ivoire : le budget de l'État 2027 (18 466 Md FCFA), voté par le Sénat, lance un fonds souverain dédié aux infrastructures stratégiques",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (ministre du Budget Adama Coulibaly) — presse : AIP, Koaci",
    pays: "Côte d'Ivoire",
    secteur: 'Infrastructures stratégiques et prioritaires — transversal BTP / génie civil',
    dateAnnonce: '2026-12-07',
    resume: "Le ministre du Budget Adama Coulibaly a défendu devant le Sénat, le 7 décembre 2026, le budget de l'État 2027 arrêté à 18 466,1 Md FCFA (+6,4%), incluant une dotation initiale de 100 Md FCFA pour le lancement d'un fonds souverain destiné à financer des infrastructures stratégiques et prioritaires ; budget-cadre voté, projets d'exécution concrets encore à préciser — aucun AO identifié à ce stade.",
    lien: 'https://www.aip.ci/cote-divoire-aip-le-budget-de-letat-2027-arrete-a-18-466-milliards-fcfa/'
  },
  {
    id: 'sig_ci_budget_2027_urbanisme_logement_198mds',
    titre: "Côte d'Ivoire : le budget 2027 du ministère de l'Urbanisme, du Logement et du Foncier s'élève à 198 milliards FCFA",
    bailleurOuSource: "Gouvernement de Côte d'Ivoire (ministre Moussa Sanogo) — presse : Koaci",
    pays: "Côte d'Ivoire",
    secteur: 'Bâtiment — logement, urbanisme, aménagement foncier',
    dateAnnonce: '2026-12-11',
    resume: "Le ministre de l'Urbanisme, du Logement et du Foncier, Moussa Sanogo, a défendu devant le Sénat le 11 décembre 2026 un budget 2027 de 198,023 Md FCFA réparti sur quatre programmes de la politique du logement, après adoption à l'unanimité par les députés le 16 novembre 2026 ; cadrage budgétaire voté pour une année électorale, programmes d'exécution (construction de logements) encore à détailler — aucun AO identifié à ce stade.",
    lien: 'https://www.koaci.com/index.php/article/2026/12/11/cote-divoire/economie/cote-divoire-budget-2027-moussa-sanogo-convainc-les-senateurs-avec-un-programme-axe-sur-le-foncier-et-le-logement_203567.html'
  },
  {
    id: 'sig_sn_fobis_2026_forum_btp_financement',
    titre: "Sénégal : 2e édition du FOBIS (Forum du BTP et des Infrastructures du Sénégal), 18-19 décembre 2026 à Dakar, discussion sur un modèle de financement avec le ministre des Infrastructures",
    bailleurOuSource: 'SPEBTPS / CNP (Assises de l\'Entreprise 2026) — presse : Dakaractu',
    pays: 'Sénégal',
    secteur: 'BTP / infrastructures — financement du secteur et relance des chantiers',
    dateAnnonce: '2026-12-15',
    resume: "Le FOBIS 2026, forum-salon consacré au BTP et aux infrastructures piloté par le président du SPEBTPS Oumar Ndir, se tient les 18 et 19 décembre 2026 au King Fahd Palace à Dakar dans le cadre des Assises de l'Entreprise du CNP, avec une quarantaine d'exposants et des échanges présidés par le ministre des Infrastructures sur un modèle de financement pour résorber le déficit d'infrastructures ; aucun AO identifié à ce stade, signal amont sur la relance du secteur et un possible 'New Deal' de financement BTP-État.",
    lien: 'https://www.dakaractu.com/Integration-africaine-New-Deal-du-BTP-cyber-risques-Le-CNP-ancre-ses-Assises-2026-dans-l-agenda-du-secteur-prive_a279227.amp.html'
  },
  {
    id: 'sig_senegal_bm_490m_revue_fmi_dec2026',
    titre: "Sénégal : la Banque mondiale prépare environ 490 M$ de nouveaux financements, examen prévu le 22 décembre 2026",
    bailleurOuSource: 'Banque mondiale — presse : Agence Ecofin (relayé par Senego), Reuters',
    pays: 'Sénégal',
    secteur: 'Appui budgétaire et protection sociale — transversal, aucun lien direct travaux à ce stade',
    dateAnnonce: '2026-12-19',
    resume: "Selon Agence Ecofin et Reuters, la Banque mondiale doit examiner le 22 décembre 2026 deux nouvelles opérations pour le Sénégal : une opération d'environ 400 M$ (crédit IDA de 300 M$ et prêt court terme de 100 M$) et une opération de protection sociale d'environ 90 M$ (crédit IDA de 75 M$ et don de 15 M$ du programme sahélien de protection sociale adaptative) ; l'examen coïncide avec celui du programme FMI de 2,2 Md$, et fait suite au règlement début décembre d'arriérés d'environ 60 M$ envers la Banque mondiale — financements non encore approuvés, aucun lien direct avec des travaux BTP identifié à ce stade, à suivre pour un éventuel effet d'entraînement sur les décaissements de projets d'infrastructures existants.",
    lien: 'https://senego.com/banque-mondiale-490-millions-de-dollars-prepares-pour-le-senegal-examen-prevu-le-22-decembre_2035932.html'
  },
  {
    id: 'sig_berd_bureau_abidjan_mou_boad_2026',
    titre: "Côte d'Ivoire : la BERD ouvre un bureau résident à Abidjan et annonce 250 M€ de nouveaux engagements ; protocole d'accord avec la BOAD pour un mécanisme de financement réciproque de 400 M€",
    bailleurOuSource: 'BERD (Banque européenne pour la reconstruction et le développement) et BOAD — presse : Abidjan.net, Sika Finance',
    pays: "Côte d'Ivoire / zone UEMOA",
    secteur: "Financement multisectoriel — nouveau bailleur actif dans la zone, effet d'entraînement possible sur le financement d'infrastructures BTP",
    dateAnnonce: '2026-11-24',
    resume: "La BERD a ouvert le 23 novembre 2026 son bureau résident à Abidjan ; sa présidente Odile Renaud-Basso, en visite jusqu'au 25 novembre, y a annoncé 250 M€ de nouveaux engagements. Le 24 novembre 2026, la BOAD et la BERD ont signé un protocole d'accord prévoyant l'étude d'un mécanisme innovant de financement réciproque en euros et en francs CFA pouvant atteindre 400 M€, visant à réduire le risque de change des entreprises ouest-africaines et à donner à la BOAD des ressources longues en euros — signal de montée en puissance d'un bailleur jusqu'ici peu actif dans la zone, aucun AO identifié à ce stade.",
    lien: 'https://news.abidjan.net/articles/750144/cooperation-la-berd-ouvre-son-bureau-resident-a-abidjan'
  },
  {
    id: 'sig_mauritanie_port_nouadhibou_besix_jandenul_dec2026',
    titre: "Mauritanie : contrat de 260,9 M€ signé avec le consortium belge BESIX/Jan De Nul pour la construction du port en eau profonde de Nouadhibou",
    bailleurOuSource: 'Gouvernement de Mauritanie (montage EPC+F) — presse : BeninWebTV, DredgeWire, Baird Maritime',
    pays: 'Mauritanie',
    secteur: "Génie civil / VRD — infrastructures portuaires (quai, dragage, terre-plein) et travaux routiers/réseaux connexes (voie de contournement, eau, électricité, télécoms)",
    dateAnnonce: '2026-12-17',
    resume: "Le 17 décembre 2026, le gouvernement mauritanien a signé avec le consortium belge BESIX/Jan De Nul un contrat de 260,9 M€ (montage EPC+F) pour la construction du port en eau profonde de Nouadhibou, incluant un quai de 650 m (profondeur jusqu'à 16 m), un terre-plein de 21 ha gagné sur la mer, une voie de contournement de Nouadhibou ainsi que des réseaux d'eau, d'électricité et de télécoms connexes ; contrat principal attribué à un consortium étranger, mais signal de travaux routiers/VRD connexes à suivre localement dans la région de Dakhlet Nouadhibou, distinct du programme de développement régional déjà suivi.",
    lien: 'https://beninwebtv.bj/mauritanie-un-contrat-de-2609-millions-deuros-pour-le-port-en-eau-profonde-de-nouadhibou/'
  },
  {
    id: 'sig_ci_boad_100mds_metro_secteur_prive_dec2026',
    titre: "Côte d'Ivoire : la BOAD approuve un nouveau paquet de 100 Md FCFA, dont 25 Md FCFA pour prolonger son soutien au métro d'Abidjan",
    bailleurOuSource: 'BOAD — presse : Sika Finance, Capmad, Le360 Afrique',
    pays: "Côte d'Ivoire",
    secteur: "Génie civil — financement de la ligne 1 du métro d'Abidjan (facilité de trésorerie) et infrastructures énergétiques",
    dateAnnonce: '2026-12-16',
    resume: "Lors de la session de son conseil d'administration tenue le 16 décembre 2026 sous la présidence de Serge Ekué, la BOAD a approuvé un nouveau paquet de financements de 100 Md FCFA, portant le total validé sur l'année à 1441,74 Md FCFA ; il comprend notamment 25 Md FCFA pour un deuxième renouvellement de facilité de trésorerie sécurisant la construction et l'exploitation de la ligne 1 du métro d'Abidjan (mise en service commerciale visée début 2029) et 35 Md FCFA pour le secteur privé — signal de poursuite du financement du plus grand chantier de transport de la sous-région, aucun nouvel AO de travaux identifié à ce stade.",
    lien: 'https://www.sikafinance.com/marches/uemoa-la-boad-approuve-100-milliards-fcfa-de-nouveaux-financements_66415'
  },
  {
    id: 'sig_ci_bidc_pomaci_agro_industrielle_sinematiali_dec2026',
    titre: "Côte d'Ivoire : la BIDC approuve 9,731 Md FCFA pour une unité agro-industrielle de transformation de noix de cajou à Sinématiali (POMACI)",
    bailleurOuSource: "Banque d'investissement et de développement de la CEDEAO (BIDC) — presse : Financial Afrik, Sika Finance",
    pays: "Côte d'Ivoire",
    secteur: "Bâtiment industriel — construction d'une unité agro-industrielle de transformation de noix de cajou",
    dateAnnonce: '2026-12-22',
    resume: "Lors de sa 102e session ordinaire tenue à Lomé, le conseil d'administration de la BIDC a approuvé le 22 décembre 2026 un financement de 9,731 Md FCFA destiné à POMACI SA pour la réalisation d'une unité industrielle de transformation de noix de cajou à Sinématiali (environ 3000 emplois attendus) ; signal amont de futurs travaux de construction industrielle, aucun AO de travaux identifié à ce stade, durée et calendrier de construction non précisés par la BIDC.",
    lien: 'https://www.financialafrik.com/2026/12/23/la-bidc-stimule-la-transformation-economique-de-lafrique-de-louest-a-travers-de-nouveaux-financements-dans-lenergie-lagro-industrie-et-le-secteur-prive/'
  },
  {
    id: 'sig_ci_jica_carrefours_abidjan_phase2_pret_signature_dec2026',
    titre: "Côte d'Ivoire : signature du prêt JICA pour la phase II du projet d'aménagement de trois carrefours à Abidjan (boulevard Koffi Gadeau)",
    bailleurOuSource: 'JICA (Agence japonaise de coopération internationale) — communiqué JICA',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD — aménagement de carrefours urbains, désengorgement routier à Abidjan',
    dateAnnonce: '2026-12-11',
    resume: "Le 11 décembre 2026 à Abidjan, le ministre de l'Économie, des Finances et du Budget Adama Coulibaly et le représentant résident de la JICA Kato Koichi ont signé l'accord de prêt en yen pour la phase II du projet d'aménagement de trois carrefours dans le Grand Abidjan (boulevard Koffi Gadeau), visant à réduire la congestion routière ; ce financement fait suite à l'annonce du 4 novembre 2026 déjà suivie (nature don/prêt alors à confirmer) et confirme qu'il s'agit bien d'un prêt JICA — montant de cette phase II non précisé dans le communiqué consulté, aucun AO de travaux identifié à ce stade.",
    lien: 'https://www.jica.go.jp/english/information/press/2026/20261124_12.html'
  },
  {
    id: 'sig_ci_bad_corridor_abidjan_lagos_maturation_dec2026',
    titre: "Côte d'Ivoire : accélération de la maturation du tronçon ivoirien du corridor routier régional Abidjan-Lagos",
    bailleurOuSource: 'Banque africaine de développement (BAD) — presse : Koaci',
    pays: "Côte d'Ivoire",
    secteur: 'Génie civil / VRD — corridor routier régional Abidjan-Lagos (1 028 km, 5 pays), tronçon ivoirien',
    dateAnnonce: '2026-12-15',
    resume: "Le 14 décembre 2026, le ministre ivoirien des Infrastructures Hien Yacouba Sié a reçu une délégation de la BAD, qui a confirmé l'inscription du tronçon ivoirien du corridor Abidjan-Lagos à son programme de travail 2027, avec un objectif de présentation au Conseil d'administration avant fin 2027 — signal amont de maturation d'un projet routier régional de grande ampleur, aucun AO de travaux identifié à ce stade.",
    lien: 'https://www.koaci.com/article/2026/12/15/cote-divoire/societe/cote-divoire-infrastructure-routiere-vers-lacceleration-de-la-maturation-du-troncon-ivoirien-du-corridor-abidjan-lagos_203690.html'
  }
];
