/* ============================================================================
   KOTA STUDIO — CONTENU CENTRALISÉ
   Modifie ce fichier pour changer TOUT le texte du site (titres, prix, liens…)
   sans toucher au code des composants.
   Les icônes utilisent la syntaxe Iconify (ex: "solar:phone-linear").
   ============================================================================ */

/* -- Identité / Navigation ------------------------------------------------- */
export const brand = {
  name: "Kota",          // 1re partie du logo
  suffix: "Studio",      // 2e partie du logo
  // un point doré sépare visuellement les deux mots
};

export const nav = {
  links: [
    { label: "Ce qu'on fait", href: "#ce-quon-fait" },
    { label: "Réalisations", href: "#realisations" },
    { label: "Process", href: "#process" },
    { label: "Offres", href: "#offre" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Réserver un appel", href: "#contact" },
};

/* -- 1. HERO --------------------------------------------------------------- */
export const hero = {
  // true = titre en MAJUSCULES (plus de punch), false = minuscules.
  uppercase: true,
  badge: "Studio de création de sites web · Genève & Haute-Savoie",
  // Le titre s'affiche : "Un site qui <MOT>" — <MOT> tourne en boucle.
  titleBefore: "Un ",
  outlineWord: "site",          // mot en effet texte-contour
  titleMiddle: " qui ",
  words: ["vend", "convertit", "attire", "fidélise", "performe"],
  subtitle:
    "On conçoit et on code des sites sur-mesure, pensés pour transformer vos visiteurs en clients. Basés à Saint-Julien-en-Genevois, on travaille partout en France et en Suisse.",
  primaryCta: { label: "Réserver un appel", href: "#contact" },
  secondaryCta: { label: "Voir nos réalisations", href: "#realisations" },
  // Ligne de repères sous les boutons : le prix, le délai, l'appel gratuit.
  facts: ["Dès 790 €", "En ligne en 14 jours", "Appel gratuit de 15 min"],
  // Mini-dashboard animé (colonne droite). 4 paliers mensuels : la barre
  // monte, son % se compte, la courbe dorée se dessine. height = % de hauteur.
  dashboard: {
    label: "Performance",
    metricLabel: "de conversions",
    months: [
      { label: "Mois 1", pct: 24, height: 26 },
      { label: "Mois 2", pct: 76, height: 46 },
      { label: "Mois 3", pct: 142, height: 68 },
      { label: "Mois 4", pct: 218, height: 86 },
    ],
    note: "Score 99/100",
  },
};

/* -- 2. MARQUEE services + logos clients ----------------------------------- */
export const marquee = {
  services: [
    "Création de sites",
    "Landing pages",
    "Refonte",
    "Design",
    "SEO",
    "Sur-mesure",
  ],
};

export const logos = {
  label: "Ils nous font confiance",
  // Vrais clients livrés (noms en texte, en attendant les logos vectoriels).
  items: ["Tel & Cash", "Markus Immobilier", "HCE BTP", "Imperium Hortis", "Margaux CDR", "Magnum Sécurité", "Phone Lab", "Sensoria", "Emir Wealth"],
};

/* -- 3. CE QU'ON FAIT ------------------------------------------------------ */
export const whatWeDo = {
  tag: "Ce qu'on fait",
  title: "Deux formules.",
  highlight: "Zéro template.",
  subtitle: "Une page qui va droit au but, ou un site complet qui porte toute votre activité. Dans les deux cas : codé à la main, pensé pour le téléphone.",
  cards: [
    {
      key: "landing",
      theme: "paper",
      num: "01",
      label: "Droit au but",
      title: "Landing page",
      price: "dès 790 €",
      text: "Une seule page, pensée pour une seule action : qu'on vous appelle, qu'on réserve, qu'on achète.",
      points: [
        "1 page, 1 objectif, 1 bouton qui convertit",
        "Idéale pour une offre, un lancement, une pub",
        "Livrée en 14 jours",
      ],
      video: "/illus/il-landing",
      bg: "#E3E1D8",
      cta: { label: "Je veux une landing", href: "#contact" },
    },
    {
      key: "site",
      theme: "mat",
      num: "02",
      label: "Le grand jeu",
      title: "Site sur-mesure",
      price: "dès 1 290 €",
      text: "Plusieurs pages pour toute votre activité : services, réalisations, équipe, blog, contact. Pensé pour Google et pour durer.",
      points: [
        "Autant de pages que votre activité en demande",
        "Espace admin pour modifier vos textes et photos",
        "SEO local + visibilité dans les IA inclus",
      ],
      video: "/illus/il-site",
      bg: "#1D4537",
      cta: { label: "Je veux un site complet", href: "#contact" },
    },
  ],
};

/* -- 4. NOS PROMESSES (fond encre) ----------------------------------------- */
export const promises = {
  tag: "Nos promesses",
  // big + short = version courte de l'accueil ; title + text = version longue
  // reprise par les pages guides (ne pas supprimer).
  items: [
    {
      big: "14 j",
      short: "de l'appel au site en ligne",
      title: "Livraison en 14 jours",
      text: "Un délai clair annoncé dès le départ. Vous savez exactement quand votre site sera en ligne.",
    },
    {
      big: "∞",
      short: "révisions, jusqu'à ce que ça vous plaise",
      title: "Révisions illimitées",
      text: "Aucune limite. On ajuste jusqu'à ce que vous soyez 100% satisfait de votre site.",
    },
    {
      big: "1 équipe",
      short: "joignable à chaque étape",
      title: "Une équipe à votre disposition",
      text: "Du premier appel à la mise en ligne, on reste joignables et impliqués à chaque étape.",
    },
    {
      big: "0",
      short: "fausse promesse sur Google",
      title: "Une base SEO solide, sans fausses promesses",
      text: "On pose les bonnes fondations techniques dès le départ (structure, vitesse, contenu). On ne vous vendra jamais un classement Google garanti : personne ne peut sérieusement s'engager là-dessus.",
    },
  ],
};

/* -- 5. NOS RÉALISATIONS --------------------------------------------------- */
export const work = {
  tag: "Nos réalisations",
  title: "De vrais sites,",
  highlight: "en ligne.",
  subtitle:
    "Chaque projet a sa page : le client, ce qu'on a fait, le résultat. Les captures viennent des sites réellement en ligne.",
  cardCta: "Voir le projet",
  moreTitle: "Aussi à l'atelier",
};

/* RÉALISATIONS — une entrée = une page /projets/<slug> + une carte sur l'accueil.
   RÈGLE : rien d'inventé. Tout vient des fiches projet. Ce qui manque
   (avis client, chiffres) reste vide et apparaît dans a-fournir.md.
   - type    : Site sur-mesure / E-commerce / Refonte / Landing page
   - status  : "live" (en ligne) · "en-cours" · "prive" (pas de lien public)
   - featured: projet phare (grande carte en tête)
   - home    : "main" (grande grille) · "more" (rangée compacte) · false
   - story   : 4 temps. quote = phrase EXACTE du client, sinon null (rien n'est affiché).
   - video   : emplacement vidéo (voir plan-refonte.md pour le format) — null = pas de bloc. */
export const projects = [
  {
    slug: "tel-and-cash",
    name: "Tel & Cash",
    sector: "Smartphones reconditionnés — Angers",
    type: "E-commerce",
    status: "live",
    featured: true,
    home: "main",
    year: "2026",
    liveUrl: "https://www.telandcash.fr",
    cover: "/realisations/tel-and-cash-desktop-800.webp",
    desktop: "/realisations/tel-and-cash-desktop.webp",
    mobile: "/realisations/tel-and-cash-mobile.webp",
    extra: "/realisations/tel-and-cash-section-800.webp",
    pitch: "Une vraie boutique en ligne pour un magasin de centre-ville, au niveau des grandes enseignes du reconditionné.",
    tags: ["Boutique sur-mesure", "Paiement en ligne", "Retrait en magasin", "SEO produit"],
    story: {
      client:
        "Un magasin de smartphones reconditionnés en plein centre d'Angers. Il lui fallait une boutique en ligne crédible face aux géants du reconditionné, sans perdre son atout : un vrai magasin où l'on peut venir chercher son téléphone.",
      done:
        "Une boutique codée sur-mesure : catalogue iPhone complet avec grades A, B et C, fiches produit façon grandes enseignes (photos fixes à gauche, infos qui défilent à droite), paiement sécurisé, livraison suivie et retrait gratuit en magasin avec un code sécurisé. Côté coulisses : back-office, suivi des visites et base SEO (données produit lisibles par Google, plan du site mis à jour automatiquement). Projet mené avec un développeur back-end partenaire.",
      result:
        "Le site est en ligne et le magasin est suivi chaque mois (maintenance et référencement). C'est aujourd'hui notre projet le plus complet.",
      quote: null,
    },
    video: null,
  },
  {
    slug: "markus-immobilier",
    name: "Markus Immobilier",
    sector: "Agence immobilière — Villeurbanne",
    type: "Site sur-mesure",
    status: "live",
    home: "main",
    year: "2026",
    liveUrl: "https://www.markusimmobilier.fr",
    cover: "/realisations/markus-immobilier-desktop-800.webp",
    desktop: "/realisations/markus-immobilier-desktop.webp",
    mobile: "/realisations/markus-immobilier-mobile.webp",
    extra: "/realisations/markus-immobilier-section-800.webp",
    pitch: "Un site haut de gamme avec un outil d'estimation qui s'appuie sur les ventes réelles du quartier.",
    tags: ["Outil d'estimation", "Blog + pages quartiers", "Espace admin", "SEO + IA"],
    story: {
      client:
        "Une agence immobilière à Villeurbanne, aux portes de Lyon. Elle voulait un site haut de gamme qui fasse venir des propriétaires vendeurs, pas une simple vitrine d'annonces.",
      done:
        "Un site multi-pages aux couleurs de l'agence, avec une vidéo d'intérieur en ouverture (une version ordinateur, une version téléphone), des illustrations qui se dessinent au scroll, des pages par quartier et un blog. La pièce maîtresse : un outil d'estimation en 5 étapes qui compare le bien aux ventes réelles publiées par l'État et envoie un rapport PDF. L'agence modifie ses textes directement sur le site.",
      result:
        "D'après l'agence, le site lui a déjà apporté un client, et 3 à 5 personnes l'ont trouvée en posant leur question à ChatGPT et aux IA (point fait fin octobre 2026).",
      quote: null,
    },
    video: null,
  },
  {
    slug: "hce-btp",
    name: "HCE BTP",
    sector: "Enrobé & travaux publics — Jura & Ain",
    type: "Site sur-mesure",
    status: "live",
    home: "main",
    year: "2026",
    liveUrl: "https://www.hcetp.com",
    cover: "/realisations/hce-btp-desktop-800.webp",
    desktop: "/realisations/hce-btp-desktop.webp",
    mobile: "/realisations/hce-btp-mobile.webp",
    extra: "/realisations/hce-btp-section-800.webp",
    pitch: "Un site sobre et solide pour une entreprise de terrain, pensé pour recevoir des demandes de devis.",
    tags: ["Simulateur de projet", "Avant / après", "WhatsApp", "Espace admin"],
    story: {
      client:
        "Une entreprise d'enrobé à chaud, de cours, de parkings et de terrassement dans le Jura et l'Ain. Il lui fallait un site sérieux, à son image, pour recevoir des demandes de devis.",
      done:
        "Un site sombre et sobre (noir asphalte, cuivre, crème), des vidéos d'ouverture qui montrent une cour transformée, une page par métier, une galerie avant / après et un simulateur de projet qui estime la surface sans jamais afficher de prix. Bouton WhatsApp direct et espace admin pour changer textes et photos.",
      result: "Une première demande de devis est arrivée deux jours après la mise en ligne du nom de domaine.",
      quote: null,
    },
    video: null,
  },
  {
    slug: "imperium-hortis",
    name: "Imperium Hortis",
    sector: "Paysagiste haut de gamme — Côte d'Azur",
    type: "Refonte",
    status: "live",
    home: "main",
    year: "2026",
    liveUrl: "https://imperiumhortis.com",
    cover: "/realisations/imperium-hortis-desktop-800.webp",
    desktop: "/realisations/imperium-hortis-desktop.webp",
    mobile: "/realisations/imperium-hortis-mobile.webp",
    extra: "/realisations/imperium-hortis-section-800.webp",
    pitch: "Un coup de frais sur un site existant : trois langues, un nouvel en-tête, un portfolio.",
    tags: ["Refonte", "FR · EN · IT", "Portfolio", "Search Console"],
    story: {
      client:
        "Un paysagiste haut de gamme sur la Côte d'Azur. Le client avait monté son site lui-même : il voulait un coup de frais, pas tout recommencer.",
      done:
        "Traduction en trois langues (français, anglais, italien), en-tête refait, formulaire de contact réparé, portfolio ajouté, icônes animées dessinées à la main, liens corrigés, nom de domaine et Google Search Console branchés.",
      result: "Le site est en ligne, en trois langues, avec la même base qu'avant : rien à réapprendre pour le client.",
      quote: null,
    },
    video: null,
  },
  {
    slug: "margaux-cdr",
    name: "Margaux CDR",
    sector: "Soins du corps & bien-être — Marne",
    type: "Site sur-mesure",
    status: "live",
    home: "main",
    year: "2026",
    liveUrl: "https://margauxcdr.com",
    cover: "/realisations/site-3.webp",
    desktop: "/realisations/site-3.webp",
    mobile: "/realisations/mobile-mg.webp",
    extra: null,
    pitch: "Un site doux et féminin, une page par soin, et un espace admin pour tout modifier.",
    tags: ["Une page par soin", "Vidéos", "Espace admin"],
    story: {
      client:
        "Un institut de madérothérapie et de soins du corps dans la Marne. La cliente voulait un site qui explique clairement chaque soin et donne envie de réserver.",
      done:
        "Une identité crème rosé avec des touches néon rose, en écho à son logo, des illustrations dessinées à la main, une page par soin avec tarifs et durées, des vidéos des soins, et un espace admin pour modifier textes, photos et vidéos directement sur le site.",
      result: "Le site est livré et en ligne.",
      quote: null,
    },
    video: null,
  },
  {
    slug: "magnum-securite",
    name: "Magnum Sécurité",
    sector: "Sécurité événementielle — Côte d'Azur",
    type: "Refonte",
    status: "en-cours",
    home: "more",
    year: "2026",
    liveUrl: null,
    cover: null,
    desktop: null,
    mobile: null,
    extra: null,
    pitch: "Refonte complète en cours : nouvelle identité, photos d'événements, SEO local.",
    tags: ["Refonte", "Nouvelle identité", "SEO local", "Espace admin"],
    story: {
      client:
        "Une société de sécurité événementielle à Cagnes-sur-Mer. Son ancien site était daté, lent, et peu visible sur Google en dehors de sa ville.",
      done:
        "Refonte complète en cours : nouvelle direction artistique, visuels d'événements, une page par prestation, base SEO locale (Nice, Cannes, Côte d'Azur) et un espace admin pour que l'équipe modifie tout le site elle-même. On a aussi repris en main le nom de domaine et l'hébergement.",
      result: null,
      quote: null,
    },
    video: null,
  },
  {
    slug: "phone-lab",
    name: "Phone Lab",
    sector: "Réparation de smartphones — Genève",
    type: "Refonte",
    status: "en-cours",
    home: "more",
    year: "2026",
    liveUrl: null,
    cover: "/realisations/phone-lab-desktop-800.webp",
    desktop: "/realisations/phone-lab-desktop.webp",
    mobile: "/realisations/phone-lab-mobile.webp",
    extra: "/realisations/phone-lab-section-800.webp",
    pitch: "Une refonte inspirée d'Apple, effets de verre et estimation instantanée.",
    tags: ["Refonte", "Effets de verre", "Estimation instantanée"],
    story: {
      client:
        "Un atelier de réparation de smartphones à Genève, avec un site qui attire déjà du trafic. Le gérant le trouvait plat et voulait un vrai effet « waouh ».",
      done:
        "Une refonte complète inspirée d'Apple : effets de verre sur toutes les sections, iPhone photoréaliste en ouverture, configurateur d'estimation instantanée et animations au scroll.",
      result: null,
      quote: null,
    },
    video: null,
  },
  {
    slug: "sensoria",
    name: "Sensoria",
    sector: "Escape game premium — Belgique",
    type: "Site sur-mesure",
    status: "prive",
    home: "more",
    year: "2026",
    liveUrl: null,
    cover: "/realisations/site-1.webp",
    desktop: "/realisations/site-1.webp",
    mobile: null,
    extra: null,
    pitch: "Noir et orange néon, animations lumineuses, site en trois langues.",
    tags: ["FR · NL · EN", "Animations néon", "Vidéos"],
    story: {
      client: "Un escape game premium en Belgique, construit autour d'une expérience immersive « avec tous vos sens ».",
      done:
        "Un site noir et orange néon, des animations lumineuses qui suivent le scroll, des vidéos d'ambiance, un site en trois langues (français, néerlandais, anglais) et une carte Google intégrée au pied de page.",
      result: null,
      quote: null,
    },
    video: null,
  },
];

export const STATUS_LABEL = { live: "En ligne", "en-cours": "En cours", prive: "Sans lien public" };

/* Libellés de la page projet. */
export const projectPage = {
  back: "Toutes les réalisations",
  liveCta: "Voir le site en ligne",
  comingSoon: "Bientôt disponible",
  steps: {
    client: "Le client et son besoin",
    done: "Ce qu'on a fait",
    result: "Le résultat",
    quote: "Le mot du client",
  },
  noResult: {
    "en-cours": "Projet en cours : le résultat sera ajouté après la mise en ligne.",
    prive: "Pas encore de lien public. On vous le montre volontiers pendant l'appel.",
    live: "",
  },
  next: "Projet suivant",
  sticky: {
    title: "C'est à votre tour\u00a0?",
    text: "On peut concevoir le même type de site pour votre activité. Parlons-en 15 minutes, gratuitement.",
    primary: { label: "Réserver un appel", href: "/#contact" },
    secondary: { label: "Voir les tarifs", href: "/#offre" },
  },
};

/* SEO : une page projet n'est indexable que si son étude de cas est rédigée
   (story présente). Sinon : noindex, follow et hors sitemap. */
export const isProjectPlaceholder = (project) => !project.story || !project.story.client;

/* -- 6. NOTRE PROCESS (fond encre, signature) ------------------------------ */
export const process = {
  tag: "Comment ça se passe",
  title: "De l'idée au site.",
  highlight: "En 14 jours.",
  subtitle: "Un déroulé clair en 5 étapes, de l'appel découverte à la mise en ligne en 14 jours.",
  steps: [
    {
      day: "Jour 1",
      title: "On s'appelle",
      text: "15 minutes pour comprendre votre activité, vos clients et ce que vous aimez. Gratuit, sans engagement.",
    },
    {
      day: "Jour 2",
      title: "Devis clair, acompte de 50 %",
      text: "Un prix fixe, écrit noir sur blanc. L'acompte lance le projet, le solde se règle à la livraison.",
    },
    {
      day: "Jours 3 à 6",
      title: "Votre maquette",
      text: "On dessine votre site. Vous validez le style avant la moindre ligne de code.",
    },
    {
      day: "Jours 7 à 13",
      title: "On code, vous ajustez",
      text: "Développé à la main, écran par écran. Vous demandez, on ajuste, sans limite de révisions.",
    },
    {
      day: "Jour 14",
      title: "Mise en ligne",
      text: "Domaine, Google, visibilité IA et prise en main de votre espace admin. Votre site est à vous.",
    },
  ],
};

/* -- 7. TÉMOIGNAGES -------------------------------------------------------- */
export const testimonials = {
  tag: "Témoignages",
  title: "Ce qu'on dira bientôt de nous",
  placeholderQuote: "Avis à venir",
  items: [
    { name: "Nom du client", activity: "Activité, ville" },
    { name: "Nom du client", activity: "Activité, ville" },
    { name: "Nom du client", activity: "Activité, ville" },
  ],
};

/* -- 8. OFFRE / PRIX ------------------------------------------------------- */
export const offer = {
  tag: "Nos offres",
  title: "Un prix clair, tout compris",
  cta: { label: "Réserver un appel", href: "#contact" },
  // Colonne gauche : 2 cartes empilées
  leftCards: [
    {
      icon: "solar:lightbulb-bolt-linear",
      title: "Recherche & stratégie",
      points: [
        "Analyse de votre marché et de vos concurrents",
        "Définition de l'arborescence et des objectifs",
        "Recommandations de design et de contenu",
      ],
    },
    {
      icon: "solar:code-square-linear",
      title: "Développement sur-mesure",
      points: [
        "100% codé, aucun template",
        "Espace admin pour modifier votre contenu",
        "Performance et responsive soignés",
      ],
    },
  ],
  // Colonne droite haute : galerie 2 rangées (haut -> gauche, bas -> droite).
  // Déposez vos captures dans public/realisations/ (un placeholder s'affiche
  // tant qu'une image est absente).
  gallery: {
    top: [
      "/realisations/site-1.webp",
      "/realisations/site-2.webp",
      "/realisations/site-3.webp",
    ],
    bottom: [
      "/realisations/site-4.webp",
      "/realisations/site-5.webp",
      "/realisations/site-6.webp",
    ],
  },
  // Colonne droite basse : prix + inclus + extras
  plans: [
    { name: "Landing page", price: "à partir de 790 €" },
    { name: "Site sur-mesure", price: "à partir de 1 290 €" },
  ],
  includedTitle: "Ce qui est inclus",
  included: [
    "Site 100% codé sur-mesure",
    "Design responsive (mobile / tablette / desktop)",
    "Espace admin pour modifier votre contenu",
    "Optimisation des performances",
    "Révisions illimitées",
    "Livraison en 14 jours",
  ],
  extrasTitle: "Options en plus",
  extras: [
    { label: "Langue supplémentaire", price: "+390 €" },
    { label: "Logo & branding", price: "+490 €" },
    { label: "Rédaction de contenu", price: "+290 €" },
    { label: "SEO avancé", price: "sur devis" },
    { label: "Maintenance mensuelle", price: "sur devis" },
  ],
};

/* -- 9. CTA FINAL + CONTACT ------------------------------------------------ */
export const finalCta = {
  badge: "Parlons de votre projet",
  // Le DERNIER mot du titre reçoit automatiquement le soulignement doré.
  title: "Votre futur site commence par un appel",
  subtitle:
    "15 minutes pour comprendre votre projet et voir comment on peut vous aider. Sans engagement.",
  cta: { label: "Réserver un appel", href: "#contact" },
  ctaNote: "15 minutes, sans engagement",

  /* -- Calendrier Calendly (embed inline) -----------------------------------
     👉 TON LIEN CALENDLY : colle ici l'URL de ton type d'événement.
     Ex: "https://calendly.com/ton-compte/30min".
     Tant que ce champ est vide (""), un joli placeholder s'affiche à la place
     (le site ne paraît jamais cassé). Dès qu'un lien est présent, le widget
     Calendly officiel s'affiche directement dans la page, aux couleurs du site. */
  calendlyUrl: "https://calendly.com/yanisouammou063/30min",
  calendarPlaceholder: "Calendrier de réservation",
  calendarHint: "Choisissez le créneau qui vous arrange, on s'occupe du reste.",
  calendarBadge: "Réponse sous 24 h",

  /* -- Encart "Vous êtes pressé ?" sous le calendrier (WhatsApp direct) ------ */
  urgent: {
    title: "Vous êtes pressé ?",
    text: "Vous voulez une réponse immédiate ? Écrivez-nous directement sur WhatsApp, on vous répond au plus vite.",
    button: "Nous écrire sur WhatsApp",
  },
};

/* -- Bouton WhatsApp flottant (présent sur toute la page) ------------------ */
export const whatsapp = {
  // ⚠️ Remplace NUMERO par ton numéro au format international SANS "+" ni espaces.
  number: "33615802619",
  // Message pré-rempli à l'ouverture de WhatsApp.
  message:
    "Bonjour, je viens de votre site Kota Studio, j'aimerais des infos sur la création de mon site.",
  label: "Discuter sur WhatsApp",
};

/* -- Pages légales (Mentions légales + Politique de confidentialité) --------
   ⚠️ À COMPLÉTER : remplace chaque valeur entre [crochets] par tes vraies infos.
   Ces champs alimentent les 2 pages légales (/mentions-legales et
   /politique-de-confidentialite). Les valeurs entre [crochets] apparaissent
   surlignées en doré sur les pages pour que tu repères ce qu'il reste à remplir.
   L'hébergeur est déjà pré-rempli (Vercel). */
export const legal = {
  updatedAt: "07/10/2026",
  company: {
    name: "Kota Studio — Yanis Ouammou, entrepreneur individuel",
    legalForm: "Entreprise individuelle (micro-entreprise)",
    siret: "SIREN 901 733 022",
    rcs: "Non applicable (entreprise individuelle)",
    capital: "Non applicable (entreprise individuelle)",
    vat: "TVA non applicable, art. 293 B du CGI",
    address: "13 avenue du Docteur Palluel, 74160 Saint-Julien-en-Genevois, France",
    email: "yanisouammou063@gmail.com",
    phone: "+33 6 15 80 26 19",
    director: "Yanis Ouammou",
  },
  // Hébergeur du site — pré-rempli car le site est déployé sur Vercel.
  host: {
    name: "Vercel Inc.",
    address: "340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
    contact: "https://vercel.com",
  },
};

/* -- Footer ---------------------------------------------------------------- */
export const footer = {
  tagline:
    "Studio de création de sites web sur-mesure. On code, on soigne, on livre.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Ce qu'on fait", href: "#ce-quon-fait" },
        { label: "Réalisations", href: "#realisations" },
        { label: "Process", href: "#process" },
        { label: "Offres", href: "#offre" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Site sur-mesure", href: "#ce-quon-fait" },
        { label: "Landing page", href: "#ce-quon-fait" },
        { label: "Refonte", href: "#ce-quon-fait" },
        { label: "SEO", href: "#ce-quon-fait" },
      ],
    },
    {
      title: "Près de chez vous",
      links: [
        { label: "Site internet à Saint-Julien-en-Genevois", href: "/creation-site-internet-saint-julien-en-genevois" },
        { label: "Site internet à Annecy", href: "/creation-site-internet-annecy" },
        { label: "Agence web à Annemasse", href: "/agence-web-annemasse" },
        { label: "Agence web à Lyon", href: "/agence-web-lyon" },
        { label: "Site internet à Thonon-les-Bains", href: "/creation-site-internet-thonon-les-bains" },
        { label: "Site internet dans le Pays de Gex", href: "/creation-site-internet-pays-de-gex" },
        { label: "Site internet à Cluses · vallée de l'Arve", href: "/creation-site-internet-cluses" },
        { label: "Site internet à Chambéry · Aix-les-Bains", href: "/creation-site-internet-chambery" },
        { label: "Site internet à La Roche-sur-Foron", href: "/creation-site-internet-la-roche-sur-foron" },
        { label: "Création & refonte de site en Haute-Savoie", href: "/creation-refonte-site-internet-haute-savoie" },
      ],
    },
    {
      title: "Guides",
      links: [
        { label: "Combien coûte un site ?", href: "/combien-coute-un-site-internet" },
        { label: "Comment choisir une agence web ?", href: "/comment-choisir-une-agence-web" },
        { label: "Quand refaire son site internet ?", href: "/quand-refaire-son-site-internet" },
        { label: "Site sur-mesure ou WordPress / Wix ?", href: "/site-sur-mesure-ou-wordpress-wix" },
        { label: "Quelles pages pour un site vitrine ?", href: "/quelles-pages-pour-un-site-vitrine" },
        { label: "Qui possède mon site et mon domaine ?", href: "/nom-de-domaine-et-propriete-du-site" },
        { label: "Site internet ou réseaux sociaux ?", href: "/site-internet-ou-reseaux-sociaux" },
        { label: "Apparaître dans ChatGPT et les IA", href: "/apparaitre-dans-chatgpt-et-ia-site-local" },
        { label: "Site internet pour artisan", href: "/creation-site-internet-artisan" },
        { label: "Que préparer avant de créer son site ?", href: "/que-preparer-avant-de-creer-son-site-internet" },
        { label: "Combien de temps pour apparaître sur Google ?", href: "/combien-de-temps-pour-apparaitre-sur-google" },
        { label: "Site en location ou acheté ?", href: "/site-internet-location-ou-achat" },
        { label: "Mentions légales obligatoires", href: "/mentions-legales-obligatoires-site-internet" },
        { label: "Aide pour financer son site", href: "/aide-subvention-creation-site-internet" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Réserver un appel", href: "#contact" },
        { label: "WhatsApp", href: "#contact" },
        { label: "yanisouammou063@gmail.com", href: "mailto:yanisouammou063@gmail.com" },
      ],
    },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
  ],
  copyright: "© 2026 Kota Studio. Tous droits réservés.",
};
