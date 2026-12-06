export const POLES = [
  {
    id: 'communication',
    number: '01',
    actLabel: 'ACTE 01 — POSER LES FONDATIONS',
    storyLead: 'Avant de parler fort, il faut parler juste.',
    shortTitle: 'Communication',
    title: "Communication d'Entreprise",
    tagline: 'Positionnement fort, discours clair & identité mémorable.',
    description:
      "Nous structurons la voix et l'image de votre entreprise pour transformer votre notoriété en avantage concurrentiel. De la plateforme de marque aux supports corporate, chaque message frappe juste.",
    accentLabel: 'STRATÉGIE & IMAGE',
    dominoOutput: 'Charte éditoriale, kits presse & narration de marque unifiée',
    highlights: [
      'Identité visuelle, charte graphique & direction artistique',
      'Stratégie éditoriale, dossiers de presse & prises de parole',
      'Campagnes de lancement, plaquettes & présentations corporate',
      'Communication interne & accompagnement au changement',
    ],
    idealFor: 'Entreprises en croissance, rebranding, lancements B2B & dirigeants',
    stat: { value: '+360°', label: 'Cohérence de marque sur tous vos canaux' },
  },
  {
    id: 'recrutement',
    number: '02',
    actLabel: 'ACTE 02 — ATTIRER LES BÂTISSEURS',
    storyLead: 'Une marque forte donne envie de la rejoindre.',
    shortTitle: 'Recrutement',
    title: 'Recrutement & Marque Employeur',
    tagline: 'Attirez les meilleurs profils avant même le premier entretien.',
    description:
      "Le recrutement moderne est un enjeu d'image autant que de sourcing. Nous combinons chasse ciblée, contenu immersif et parcours candidat fluide pour convertir les talents rares en ambassadeurs.",
    accentLabel: 'TALENTS & CULTURE',
    dominoOutput: 'Films métiers, sourcing ciblé & candidatures qualifiées',
    highlights: [
      'Campagnes de recrutement ciblées & diffusion multi-plateformes',
      'Sourcing actif, qualification & présélection des profils clés',
      'Films métiers, portraits d’équipes & page carrière immersive',
      'Optimisation de votre marque employeur sur LinkedIn & jobboards',
    ],
    idealFor: 'PME, startups, scale-ups & groupes en phase de structuration',
    stat: { value: '2,4x', label: 'Plus de candidatures qualifiées en moyenne' },
  },
  {
    id: 'evenement',
    number: '03',
    actLabel: 'ACTE 03 — CAPTURER L’INSTANT DÉCISIF',
    storyLead: 'Vos temps forts méritent un rendu cinéma.',
    shortTitle: 'Photo & Vidéo',
    title: 'Couverture Photo & Vidéo Événementielle',
    tagline: "Capturez l'énergie du direct, prolongez l'impact toute l'année.",
    description:
      "Séminaires, conférences, galas, lancements de produits ou salons : nos équipes terrain captent chaque moment décisif avec un rendu cinéma et une livraison ultra-rapide prête à diffuser.",
    accentLabel: 'PRODUCTION LIVE',
    dominoOutput: 'Photos HD, aftermovie 4K & rushs verticaux livrés en 24h',
    highlights: [
      'Reportage photo éditorial & portraits corporate sur site',
      'Aftermovies dynamiques, captation multi-caméras & interviews',
      'Livraison express de formats verticaux pendant l’événement (H+2)',
      'Étalonnage cinéma, sound design & banque d’assets réutilisables',
    ],
    idealFor: 'Conférences, lancements produits, conventions & soirées de gala',
    stat: { value: '24h', label: 'Livraison des premiers visuels prêts à poster' },
  },
  {
    id: 'social',
    number: '04',
    actLabel: 'ACTE 04 — AMPLIFIER CHAQUE JOUR',
    storyLead: 'L’impact se cultive au rythme des algorithmes.',
    shortTitle: 'Réseaux Sociaux',
    title: 'Gestion de Pages & Comptes Sociaux',
    tagline: 'Une présence régulière, créative et orientée conversion.',
    description:
      "Nous prenons les commandes de vos comptes Instagram, LinkedIn, TikTok, YouTube et Facebook : création de contenus natifs, planification rigoureuse, animation de communauté et pilotage par la data.",
    accentLabel: 'CROISSANCE SOCIALE',
    dominoOutput: 'Reels quotidiens, community management & Social Ads ROI',
    highlights: [
      'Calendrier éditorial sur-mesure & production Reels / Shorts / Carrousels',
      'Gestion quotidienne, modération & community management réactif',
      'Campagnes Social Ads (Meta, LinkedIn, TikTok) orientées ROI',
      'Reporting mensuel clair avec KPIs de portée, engagement & leads',
    ],
    idealFor: 'Marques ambitieuses, commerces, dirigeants & réseaux multi-sites',
    stat: { value: '+180%', label: "Croissance d'engagement organique constatée" },
  },
];

export const CASE_STUDIES = [
  {
    id: 'summit-horizon',
    poleId: 'evenement',
    poleLabel: 'Photo & Vidéo',
    title: 'Horizon Tech Summit — Captation & Aftermovie',
    client: 'Horizon Group',
    year: '2026',
    image: `${import.meta.env.BASE_URL}media/evenement-stage.webp`,
    summary:
      'Couverture complète sur 2 jours avec équipe de 3 cadreurs/photographes, interviews VIP et montage express livré le soir même pour LinkedIn et Instagram.',
    metrics: ['450+ photos retouchées', '1 aftermovie 4K + 6 Reels', '120k vues organiques'],
  },
  {
    id: 'nova-rebrand',
    poleId: 'communication',
    poleLabel: 'Communication',
    title: 'Nova Architecture — Identité & Lancement Corporate',
    client: 'Nova Studio',
    year: '2026',
    image: `${import.meta.env.BASE_URL}media/com-studio.webp`,
    summary:
      "Refonte complète du discours de marque, direction artistique des supports de présentation et déploiement d'une campagne B2B multi-canaux.",
    metrics: ['Plateforme de marque', 'Kit presse & plaquette', '+65% demandes entrantes'],
  },
  {
    id: 'kinetik-talents',
    poleId: 'recrutement',
    poleLabel: 'Recrutement',
    title: 'Kinetik Logistics — Campagne Marque Employeur',
    client: 'Kinetik',
    year: '2025',
    image: `${import.meta.env.BASE_URL}media/recrutement-team.webp`,
    summary:
      'Série de vidéos métiers immersives couplée à une campagne de sourcing ciblée pour recruter 18 profils cadres et opérationnels en 6 semaines.',
    metrics: ['18 postes pourvus', '320+ candidatures ciblées', 'Délai réduit de 40%'],
  },
  {
    id: 'maison-vermeil',
    poleId: 'social',
    poleLabel: 'Réseaux Sociaux',
    title: 'Maison Vermeil — Social Media 360° & Reels',
    client: 'Maison Vermeil',
    year: '2026',
    image: `${import.meta.env.BASE_URL}media/social-creator.webp`,
    summary:
      'Direction créative mensuelle, tournages studio trimestriels, gestion quotidienne de 4 comptes et pilotage des campagnes d’acquisition locale.',
    metrics: ['20 contenus / mois', '+14k abonnés en 4 mois', 'ROAS 4,2x sur Meta Ads'],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Immersion & Diagnostic',
    description:
      'Nous analysons vos enjeux business, votre audience et vos actifs existants pour bâtir une feuille de route claire sur 1 ou plusieurs pôles.',
  },
  {
    step: '02',
    title: 'Direction Créative & Production',
    description:
      'Nos stratèges, recruteurs, vidéastes et designers collaborent en circuit court pour produire des contenus et campagnes cohérents.',
  },
  {
    step: '03',
    title: 'Déploiement & Animation',
    description:
      'Lancement des campagnes, gestion active de vos pages sociales, diffusion des offres talents et couverture terrain de vos temps forts.',
  },
  {
    step: '04',
    title: 'Mesure & Accélération',
    description:
      'Tableaux de bord transparents chaque mois : portée, candidatures qualifiées, leads générés et ajustements continus pour maximiser votre ROI.',
  },
];

export const STATS = [
  { numeric: 4, suffix: '', label: 'Pôles intégrés sous un même toit' },
  { numeric: 120, suffix: '+', label: 'Projets & événements accompagnés' },
  { numeric: 48, suffix: 'h', label: 'Délai moyen pour lancer votre plan d’action' },
  { numeric: 96, suffix: '%', label: 'Taux de renouvellement client annuel' },
];
