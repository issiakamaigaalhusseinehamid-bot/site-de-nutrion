import type {
  Article,
  NutritionProgram,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '../types/models';

export const MEDIA_ASSETS = {
  heroBowl: '/src/assets/images/hero_african_bowl_1798017353791.jpg',
  nutritionistPortrait: '/src/assets/images/nutritionist_african_portrait_1798017353073.jpg',
  articleEquilibre: '/src/assets/images/article_african_produce_1798017353793.jpg',
  articleSport: '/src/assets/images/article_african_sport_1798017353929.jpg',
  articleFamille: '/src/assets/images/article_african_family_1798017354301.jpg',
  programHydratation: '/src/assets/images/program_african_hydratation_1798017354399.jpg',
};

export const DEFAULT_SETTINGS: SiteSettings = {
  cabinetName: 'Nutrition & Bien-Être',
  tagline: 'Bien manger aujourd’hui pour mieux vivre demain.',
  practitionerName: 'Aïssatou Diallo',
  practitionerTitle: 'Diététicienne-Nutritionniste Diplômée d’État',
  address: 'Avenue Cheikh Anta Diop, Immeuble Les Flamboyants',
  city: 'Dakar, Sénégal',
  phone: '+221 33 824 18 90',
  whatsapp: '+221778241890',
  email: 'contact@nutrition-bien-etre.sn',
  hoursWeek: 'Lundi – Vendredi : 09h00 – 19h00',
  hoursSaturday: 'Samedi : 09h00 – 13h00',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'consultation-individuelle',
    order: 1,
    title: 'Consultation nutritionnelle individuelle',
    shortDescription:
      'Un échange approfondi pour faire le point sur vos habitudes alimentaires, vos plats du quotidien et vos objectifs santé.',
    description:
      'Cette séance d’écoute bienveillante permet d’analyser votre rythme de repas, votre organisation familiale et les aliments locaux que vous consommez déjà. Nous bâtissons ensemble des repères réalistes, accessibles et durables sans renoncer à votre culture culinaire.',
    objectives: [
      'Comprendre vos besoins énergétiques et micronutritionnels',
      'Adapter les plats traditionnels pour plus de légèreté et d’équilibre',
      'Repartir avec un plan d’action simple applicable dès le lendemain',
    ],
    duration: '60 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
  {
    id: 'bilan-personnalise',
    order: 2,
    title: 'Bilan nutritionnel personnalisé',
    shortDescription:
      'Une évaluation complète de votre alimentation, de votre hydratation en climat chaud et de votre mode de vie.',
    description:
      'À partir d’un journal alimentaire, de vos habitudes de boissons (eau, bissap, thé, café), de votre sommeil et de votre activité physique, le bilan identifie vos points forts et les leviers prioritaires pour retrouver vitalité et confort digestif.',
    objectives: [
      'Repérer les excès fréquents en sel, sucres ajoutés ou huiles raffinées',
      'Évaluer la qualité des repas familiaux et des collations',
      'Établir une feuille de route priorisée sur plusieurs semaines',
    ],
    duration: '75 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
  {
    id: 'programme-alimentaire',
    order: 3,
    title: 'Programme alimentaire personnalisé',
    shortDescription:
      'Des menus variés basés sur les produits du marché local (fonio, mil, niébé, légumes-feuilles, poissons) adaptés à votre budget.',
    description:
      'Conçu selon vos goûts, votre budget et les saisons, votre programme rassemble des repères de portions, des idées de plats revisités (thiéboudienne léger, sauce gombo équilibrée, ragoût de niébé), des listes de marché et des astuces d’organisation.',
    objectives: [
      'Valoriser les céréales et légumineuses locales (mil, fonio, sorgho, niébé)',
      'Simplifier l’organisation des courses et des repas en semaine',
      'Préserver pleinement le plaisir de la table en famille',
    ],
    duration: 'Suivi 4 à 12 semaines',
    format: 'Support écrit + rendez-vous',
    active: true,
  },
  {
    id: 'perte-de-poids',
    order: 4,
    title: 'Accompagnement pour la perte de poids',
    shortDescription:
      'Une approche progressive, respectueuse de votre métabolisme et de vos plats habituels, sans régime restrictif.',
    description:
      'Nous travaillons ensemble sur les modes de cuisson plus légers, la gestion des portions de riz, d’igname, de manioc ou de plantain, la réduction des boissons sucrées et l’écoute de la satiété pour une perte de poids durable et sans effet rebond.',
    objectives: [
      'Alléger la cuisson des plats du quotidien sans perdre les saveurs',
      'Remplacer les grignotages et sodas par des alternatives locales saines',
      'Stabiliser durablement votre poids de forme',
    ],
    duration: '45 min (suivi)',
    format: 'Cabinet, visio ou téléphone',
    active: true,
  },
  {
    id: 'prise-de-poids',
    order: 5,
    title: 'Conseils pour la prise de poids',
    shortDescription:
      'Des stratégies nutritionnelles naturelles et denses en énergie pour atteindre un poids de forme harmonieux.',
    description:
      'En cas d’appétit modéré, de métabolisme rapide ou après une fatigue prolongée, nous enrichissons naturellement vos bouillies, plats et collations avec des aliments locaux nutritifs comme l’arachide, le sésame, l’avocat, le niébé et les fruits mûrs.',
    objectives: [
      'Augmenter naturellement la densité énergétique des assiettes',
      'Fractionner les apports selon votre appétit réel',
      'Favoriser la vitalité et la préservation musculaire',
    ],
    duration: '45 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
  {
    id: 'nutrition-sportive',
    order: 6,
    title: 'Nutrition sportive',
    shortDescription:
      'Optimisez votre énergie, votre hydratation et votre récupération grâce à des aliments accessibles et performants.',
    description:
      'Football, course à pied, athlétisme, musculation ou arts martiaux : nous ajustons vos apports en glucides locaux (mil, fonio, patate douce, banane), en protéines (poisson grillé, œufs, volaille, niébé) et en électrolytes avant et après l’effort.',
    objectives: [
      'Prévenir la déshydratation et les crampes lors d’efforts sous forte chaleur',
      'Accélérer la récupération musculaire après les séances intenses',
      'Adapter les repas aux jours d’entraînement et de compétition',
    ],
    duration: '60 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
  {
    id: 'nutrition-familiale-infantile',
    order: 7,
    title: 'Nutrition familiale et infantile',
    shortDescription:
      'Des repères rassurants pour prévenir les carences, équilibrer les bouillies et composer des goûters sains pour les enfants.',
    description:
      'De la diversification alimentaire aux goûters scolaires des enfants et adolescents, nous construisons des menus familiaux simples, riches en fer, vitamines et protéines, compatibles avec le plat commun du foyer.',
    objectives: [
      'Enrichir sainement les bouillies infantiles avec des ingrédients locaux',
      'Limiter l’excès de sucre, de biscuits et de boissons industrielles',
      'Favoriser une croissance harmonieuse et des repas familiaux sereins',
    ],
    duration: '60 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
  {
    id: 'education-nutritionnelle',
    order: 8,
    title: 'Éducation nutritionnelle',
    shortDescription:
      'Apprenez à mieux doser l’huile et le sel, lire les étiquettes et repérer les sucres cachés des produits transformés.',
    description:
      'À travers des conseils pédagogiques clairs et pratiques, vous découvrez comment remplacer les bouillons cubes trop salés par des épices et herbes naturelles, choisir des huiles adaptées et équilibrer facilement le budget alimentation.',
    objectives: [
      'Décrypter les étiquettes des boissons, farines et conserves',
      'Réduire sel, cubes d’assaisonnement et sucres cachés au quotidien',
      'Gagner en autonomie pour toute la famille',
    ],
    duration: '60 min',
    format: 'Individuel ou petit groupe',
    active: true,
  },
  {
    id: 'alimentation-grossesse',
    order: 9,
    title: 'Alimentation saine pendant la grossesse',
    shortDescription:
      'Un accompagnement attentif pour couvrir les besoins en fer, folates et énergie de la maman et du bébé.',
    description:
      'En complément du suivi prénatal, nous valorisons les aliments locaux riches en fer (feuilles vertes, moringa, lentilles, niébé, poissons), en vitamine C (mangue, goyave, agrumes, bouye) et en calcium, tout en veillant à l’hygiène alimentaire.',
    objectives: [
      'Optimiser l’absorption du fer grâce aux associations locales gagnantes',
      'Soulager les nausées, la fatigue et les brûlures d’estomac',
      'Soutenir sereinement le post-partum et l’allaitement maternel',
    ],
    duration: '60 min',
    format: 'Cabinet ou visioconférence',
    active: true,
  },
];

export const DEFAULT_ARTICLES: Article[] = [
  {
    id: 'bases-assiette-equilibree',
    slug: 'les-bases-d-une-assiette-africaine-equilibree',
    title: 'Les bases d’une assiette africaine équilibrée au quotidien',
    category: 'Bases & équilibre',
    excerpt:
      'Comment composer des repas complets avec le fonio, le mil, le niébé, les poissons grillés et les légumes locaux sans perdre en saveur.',
    content: `Notre patrimoine alimentaire regorge d’ingrédients d’une richesse nutritionnelle exceptionnelle : fonio, mil, sorgho, niébé, patate douce, légumes-feuilles, gombo, avocat et poissons frais. L’équilibre alimentaire ne consiste pas à copier des régimes étrangers, mais à mieux organiser les produits de notre quotidien.

## La règle visuelle des trois tiers

Pour composer un déjeuner ou un dîner équilibré, imaginez votre assiette divisée en trois :

- La moitié de légumes variés : gombo, carottes, choux, tomates, concombres, aubergines locales ou légumes-feuilles (moringa, oseille, feuilles de patate douce).
- Un quart de protéines de qualité : poisson grillé ou braisé, volaille sans la peau, œufs, haricots niébé, lentilles ou pois chiches.
- Un quart de féculents et céréales complètes : fonio, mil, riz complet ou local, patate douce, igname ou banane plantain cuite au four ou à la vapeur.

## Maîtriser la cuisson et les assaisonnements

Les excès viennent rarement de l’aliment de base, mais plutôt de la quantité d’huile utilisée lors de la cuisson et des bouillons cubes très riches en sel. Privilégiez les herbes fraîches, l’ail, l’oignon, le gingembre, le poivre et le citron vert pour relever vos plats naturellement.

## Profiter du plat commun avec sérénité

Même autour d’un plat familial partagé, il est tout à fait possible de mieux équilibrer sa portion en se servant davantage de légumes et de poisson, et une quantité modérée de riz ou de sauce.`,
    imageUrl: MEDIA_ASSETS.articleEquilibre,
    imageAlt: 'Produits frais africains : mangue, papaye, gombo, feuilles vertes, fonio, niébé, bissap, gingembre et patate douce',
    authorName: 'Aïssatou Diallo',
    readTime: '5 min',
    published: true,
    featured: true,
    createdAt: '2026-11-18T10:00:00.000Z',
  },
  {
    id: 'nutrition-sportive-recuperation',
    slug: 'que-manger-apres-le-sport-avec-des-aliments-locaux',
    title: 'Que manger après le sport avec des aliments locaux ?',
    category: 'Nutrition sportive',
    excerpt:
      'Poisson grillé, fonio, niébé, patate douce et eau au gingembre : des solutions naturelles et abordables pour bien récupérer.',
    content: `Inutile d’acheter des compléments importés coûteux pour optimiser sa récupération sportive. Les marchés locaux offrent tout ce dont vos muscles ont besoin après l’entraînement, surtout lorsque vous pratiquez sous un climat chaud.

## Recharger l’énergie et réparer les muscles

Dans les deux heures qui suivent une séance intense, associez :

- Des protéines digestes : filet de poisson grillé, deux ou trois œufs, blanc de poulet ou une portion de niébé.
- Des glucides de qualité : bol de fonio ou de mil, patate douce rôtie ou banane mûre.
- Des légumes verts sautés rapidement et un fruit frais (mangue, orange ou papaye) pour les antioxydants et la vitamine C.

## Compenser les pertes en eau et minéraux

Sous la chaleur, la transpiration augmente fortement les pertes hydriques. Buvez régulièrement de l’eau fraîche par petites gorgées. Vous pouvez préparer une boisson de récupération maison avec de l’eau, du jus de citron vert, une tranche de gingembre frais et une très légère pincée de sel.

## La collation simple après l’effort

Si le repas principal est tardif, optez pour une banane avec une petite poignée d’arachides grillées non salées, ou un bol de yaourt nature peu sucré.`,
    imageUrl: MEDIA_ASSETS.articleSport,
    imageAlt: 'Repas sportif équilibré avec poisson grillé, fonio et niébé, patate douce, feuilles vertes, mangue et eau au gingembre',
    authorName: 'Aïssatou Diallo',
    readTime: '6 min',
    published: true,
    featured: true,
    createdAt: '2026-11-29T09:30:00.000Z',
  },
  {
    id: 'gouter-equilibre-enfants',
    slug: 'des-gouters-equilibres-pour-les-enfants-avec-les-produits-du-marche',
    title: 'Composer des goûters équilibrés pour les enfants avec les produits du marché',
    category: 'Nutrition infantile',
    excerpt:
      'Des idées simples, colorées et économiques pour remplacer les biscuits trop sucrés et soutenir l’énergie scolaire des enfants.',
    content: `Les goûters industriels, biscuits fourrés et jus en briquettes apportent beaucoup de sucre rapide et très peu de nutriments essentiels à la croissance. Pourtant, des alternatives locales simples séduisent facilement les enfants.

## Des associations gourmandes et nourrissantes

- Dés de mangue ou de papaye fraîche avec un bol de yaourt nature peu sucré.
- Rondelles de banane accompagnées d’une petite poignée d’arachides grillées (adaptées à l’âge de l’enfant).
- Bâtonnets de carotte et de concombre avec du fromage frais ou une purée de niébé.
- Galette de mil maison ou tranche de pain complet avec une fine couche de pâte d’arachide naturelle.

## Prévenir les carences dès le plus jeune âge

Associer un fruit riche en vitamine C (orange, mangue, goyave, jus de bouye peu sucré) à un repas ou goûter favorise une meilleure absorption du fer végétal indispensable à la concentration à l’école.`,
    imageUrl: MEDIA_ASSETS.articleFamille,
    imageAlt: 'Parent africain préparant une planche de goûter sain avec mangue, papaye, banane, arachides, carottes et yaourt nature',
    authorName: 'Aïssatou Diallo',
    readTime: '4 min',
    published: true,
    featured: true,
    createdAt: '2026-12-06T14:15:00.000Z',
  },
  {
    id: 'hydratation-quotidienne',
    slug: 'hydratation-en-climat-chaud-eau-bissap-et-gingembre',
    title: 'Hydratation en climat chaud : eau, bissap et gingembre sans excès de sucre',
    category: 'Hydratation',
    excerpt:
      'Combien boire par jour quand il fait chaud, et comment profiter du bissap et du gingembre sans transformer vos boissons en pièges à sucre.',
    content: `En climat chaud et ensoleillé, les besoins en eau augmentent nettement, parfois avant même que la sensation de soif n’apparaisse. Une déshydratation légère entraîne rapidement maux de tête, fatigue et baisse de concentration.

## Les bons repères au quotidien

Visez entre 1,8 et 2,5 litres d’eau pure par jour pour un adulte, davantage en cas de forte chaleur, de travail physique en extérieur ou de sport. Répartissez les prises tout au long de la journée.

## Redécouvrir le bissap et le gingembre au naturel

Le jus de bissap (fleurs d’hibiscus) et le jus de gingembre maison sont riches en antioxydants et très désaltérants — à condition de réduire fortement le sucre ajouté !

- Infusez le bissap avec des feuilles de menthe fraîche et quelques rondelles d’ananas ou de citron vert pour une douceur naturelle.
- Limitez les sodas industriels et les boissons énergisantes très riches en sucres cachés.
- Gardez toujours une gourde d’eau potable accessible au bureau ou en déplacement.`,
    imageUrl: MEDIA_ASSETS.programHydratation,
    imageAlt: 'Carafe d’eau infusée au gingembre, citron vert et menthe à côté d’un verre de bissap frais sans sucre et d’une mangue verte',
    authorName: 'Aïssatou Diallo',
    readTime: '4 min',
    published: true,
    featured: false,
    createdAt: '2026-12-10T08:45:00.000Z',
  },
  {
    id: 'bienfaits-fruits-legumes',
    slug: 'les-bienfaits-du-gombo-des-feuilles-vertes-et-des-fruits-tropicaux',
    title: 'Les bienfaits du gombo, des feuilles vertes et des fruits tropicaux',
    category: 'Fruits & légumes',
    excerpt:
      'Moringa, gombo, mangue, papaye et patate douce : zoom sur la richesse nutritionnelle exceptionnelle des végétaux de nos régions.',
    content: `Les légumes-feuilles et fruits tropicaux figurent parmi les aliments les plus denses en micronutriments de la planète, pour un coût très abordable lorsqu’ils sont consommés en saison.

## Des trésors nutritionnels accessibles

- Le gombo apporte des fibres douces qui favorisent un bon confort digestif et aident à stabiliser la glycémie après le repas.
- Les feuilles de moringa, d’oseille, de patate douce ou de manioc regorgent de fer, de calcium, de folates et de vitamines protectrices.
- La mangue et la papaye sont riches en vitamine C, en bêta-carotène et en enzymes bénéfiques pour la digestion.

## Préserver les vitamines à la cuisson

Évitez les cuissons trop longues qui fragilisent la vitamine C. Une cuisson douce ou à la vapeur courte permet de préserver la couleur, le croquant et les bienfaits de vos légumes verts.`,
    imageUrl: MEDIA_ASSETS.articleEquilibre,
    imageAlt: 'Assortiment coloré de fruits et légumes tropicaux locaux, gombo, moringa et céréales complètes',
    authorName: 'Aïssatou Diallo',
    readTime: '5 min',
    published: true,
    featured: false,
    createdAt: '2026-12-14T11:00:00.000Z',
  },
  {
    id: 'erreurs-alimentaires-courantes',
    slug: '5-erreurs-alimentaires-courantes-a-eviter',
    title: '5 erreurs alimentaires courantes qui favorisent fatigue et déséquilibres',
    category: 'Erreurs à éviter',
    excerpt:
      'Bouillons cubes, fritures répétées, boissons sucrées et repas tardifs : décryptage de réflexes faciles à corriger progressivement.',
    content: `Certains automatismes alimentaires, souvent adoptés par manque de temps, pèsent silencieusement sur la tension artérielle, le poids et le niveau d’énergie.

## Les cinq pièges les plus fréquents

- Multiplier les bouillons cubes industriels : ils concentrent beaucoup de sodium (sel), un facteur de risque pour la tension artérielle. Remplacez-les progressivement par l’ail, l’oignon, le persil, le poivre et le gingembre.
- Consommer des fritures (beignets, plantains ou poissons frits) plusieurs fois par semaine au lieu d’alterner avec la cuisson au four, grillée ou braisée.
- Boire régulièrement des sodas ou des jus maison très sucrés au cours des repas.
- Sauter le petit-déjeuner puis manger une très grande portion tard le soir juste avant de dormir.
- Négliger la part de légumes frais et de fibres dans l’assiette principale.

## Changer en douceur, une habitude à la fois

Réduire de moitié le sucre dans le thé ou le bissap, ou ajouter une belle portion de crudités à chaque déjeuner produit déjà des effets sensibles en quelques semaines.`,
    imageUrl: MEDIA_ASSETS.heroBowl,
    imageAlt: 'Bol alimentaire équilibré de fonio, poisson grillé, banane plantain rôtie, avocat et crudités fraîches',
    authorName: 'Aïssatou Diallo',
    readTime: '5 min',
    published: true,
    featured: false,
    createdAt: '2026-12-19T16:20:00.000Z',
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'temoignage-aminata',
    authorName: 'Aminata Touré',
    role: 'Patiente · Équilibre alimentaire',
    quote:
      'J’appréciais qu’on ne me demande pas de supprimer nos plats familiaux ! On a simplement ajusté les cuissons, l’huile et les portions. Je me sens beaucoup plus légère et pleine d’énergie.',
    outcome: 'Énergie retrouvée en 8 semaines',
    rating: 5,
    published: true,
  },
  {
    id: 'temoignage-moussa',
    authorName: 'Moussa Ndiaye',
    role: 'Footballeur amateur · Nutrition sportive',
    quote:
      'Avec la chaleur pendant les entraînements, j’avais souvent des crampes. Les conseils d’hydratation et les repas à base de fonio, niébé et poisson ont complètement changé ma récupération.',
    outcome: 'Endurance nettement améliorée',
    rating: 5,
    published: true,
  },
  {
    id: 'temoignage-fatoumata',
    authorName: 'Fatoumata Coulibaly',
    role: 'Maman de trois enfants · Nutrition familiale',
    quote:
      'Les idées de goûters avec les fruits du marché et les bouillies équilibrées ont transformé notre quotidien. Les enfants adorent et mon budget alimentaire est mieux maîtrisé.',
    outcome: 'Repas familiaux simplifiés',
    rating: 5,
    published: true,
  },
  {
    id: 'temoignage-ibrahima',
    authorName: 'Ibrahima Konaté',
    role: 'Cadre · Gestion du poids durable',
    quote:
      'Accompagnement très professionnel et bienveillant. J’ai appris à réduire les bouillons cubes, les sodas et les repas tardifs sans jamais me sentir privé.',
    outcome: 'Habitudes stabilisées sur 6 mois',
    rating: 5,
    published: true,
  },
];

export const NUTRITION_PROGRAMS: NutritionProgram[] = [
  {
    id: 'equilibre-alimentaire',
    title: 'Programme d’équilibre alimentaire',
    audience: 'Adultes souhaitant retrouver énergie, légèreté et régularité',
    duration: '6 semaines · 3 séances',
    summary:
      'Un parcours concret pour mieux équilibrer vos plats traditionnels et modernes avec des produits frais du marché local, sans frustration ni dépenses superflues.',
    highlights: [
      'Bilan complet de vos habitudes et horaires de repas',
      'Menus de saison à base de fonio, mil, riz, niébé et légumes-feuilles',
      'Astuces pour réduire sel, cubes et huiles raffinées',
      'Ajustements réguliers selon votre évolution',
    ],
    sampleDay: {
      breakfast: 'Bouillie de mil légèrement sucrée à la mangue ou au miel, œuf dur et eau',
      lunch: 'Fonio aux légumes, poisson grillé, salade tomate-concombre-avocat',
      snack: 'Yaourt nature peu sucré et tranche de papaye fraîche',
      dinner: 'Sauce gombo légère au poulet sans la peau et petite portion de riz complet',
    },
    imageUrl: MEDIA_ASSETS.articleEquilibre,
    imageAlt: 'Produits frais africains pour le programme d’équilibre alimentaire',
  },
  {
    id: 'gestion-du-poids',
    title: 'Programme de gestion du poids',
    audience: 'Perte ou stabilisation progressive sans régime restrictif',
    duration: '12 semaines · 5 séances',
    summary:
      'Une approche bienveillante centrée sur les cuissons plus légères, les portions adaptées de féculents locaux, la maîtrise des boissons sucrées et l’écoute de la satiété.',
    highlights: [
      'Adaptation intelligente des plats familiaux partagés',
      'Remplacement progressif des fritures et sodas industriels',
      'Suivi de la satiété, du sommeil et du confort digestif',
      'Phase de stabilisation pour ancrer vos résultats',
    ],
    sampleDay: {
      breakfast: 'Pain complet grillé, avocat écrasé au citron vert et infusion de bissap sans sucre',
      lunch: 'Poisson braisé, légumes vapeur, petite portion d’attiéké ou de patate douce',
      snack: 'Concombre croquant et petite poignée d’arachides grillées non salées',
      dinner: 'Soupe légère aux légumes et lentilles ou haricots niébé aux herbes',
    },
    imageUrl: MEDIA_ASSETS.programHydratation,
    imageAlt: 'Carafe d’eau infusée au gingembre et bissap sans sucre pour une gestion du poids durable',
  },
  {
    id: 'nutrition-sportive',
    title: 'Programme nutrition sportive',
    audience: 'Sportifs réguliers, footballeurs, coureurs et athlètes amateurs',
    duration: '8 semaines · 4 séances',
    summary:
      'Adaptez vos apports énergétiques, protéines et électrolytes à la chaleur et à vos séances d’entraînement en privilégiant des aliments locaux performants.',
    highlights: [
      'Planification des repas avant, pendant et après l’effort',
      'Stratégie d’hydratation renforcée pour climat chaud',
      'Collations énergétiques naturelles et économiques',
      'Préparation spécifique avant match ou compétition',
    ],
    sampleDay: {
      breakfast: 'Bouillie d’avoine ou de mil, banane mûre, arachides et grand verre d’eau',
      lunch: 'Poisson grillé, bol de mil et niébé, patate douce rôtie et feuilles vertes',
      snack: 'Mangue fraîche, yaourt nature et eau citron-gingembre',
      dinner: 'Omelette aux oignons et légumes, plantain cuit au four et crudités',
    },
    imageUrl: MEDIA_ASSETS.articleSport,
    imageAlt: 'Assiette sportive locale riche en protéines, glucides complexes et antioxydants',
  },
  {
    id: 'nutrition-familiale',
    title: 'Programme nutrition familiale',
    audience: 'Parents et foyers souhaitant des repas simples, nutritifs et accessibles',
    duration: '6 semaines · 3 séances',
    summary:
      'Organisez le plat commun pour répondre aux besoins des adultes comme des enfants en pleine croissance, avec des goûters sains et un budget maîtrisé.',
    highlights: [
      'Menus hebdomadaires familiaux adaptés aux marchés locaux',
      'Goûters équilibrés sans excès de sucre ni produits ultra-transformés',
      'Associations riches en fer et vitamine C pour les enfants',
      'Méthode pratique d’organisation des courses et préparations',
    ],
    sampleDay: {
      breakfast: 'Pain complet ou galette de mil, omelette douce et fruit de saison',
      lunch: 'Riz au niébé et sauce tomate maison aux légumes et poisson frais',
      snack: 'Planche de mangue, banane, papaye, bâtonnets de carotte et yaourt',
      dinner: 'Ragoût doux de patate douce, haricots verts et filet de volaille',
    },
    imageUrl: MEDIA_ASSETS.articleFamille,
    imageAlt: 'Planche familiale de fruits tropicaux, légumes croquants, arachides et yaourt',
  },
];
