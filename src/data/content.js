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

/* -- Résultat Tel & Cash (partagé : hero + réalisations + page projet) ----
   RÈGLE (Yanis, 10/12/2026) : AUCUN chiffre d'affaires, montant de ventes,
   nombre de commandes ou panier moyen d'un client sur le site. Seuls des
   résultats non financiers et sourcés.
   Relevé réel sur google.fr le 07/12/2026. Ne PAS écrire « 1er sur
   téléphone reconditionné Angers » : il y est 3e. */
export const tcResult = {
  big: "1er",
  label: "sur Google à Angers, sur 4 recherches clés",
  queries: ["iphone reconditionné angers", "smartphone reconditionné angers", "iphone occasion angers", "samsung reconditionné angers"],
  source: "Source : google.fr, 07/12/2026",
};

/* -- 1. HERO --------------------------------------------------------------- */
/* Refonte v2 (12/2026) : le titre, la vidéo et la preuve vont ensemble.
   Chaque « slide » = un mot du titre + le site qui passe à l'écran + son
   résultat réel. La vidéo (reel) enchaîne les sites dans le même ordre, une
   tranche de `seg` secondes par site : le mot change au rythme de la vidéo.
   RÈGLE : aucun chiffre sans source. */
export const hero = {
  uppercase: true,
  badge: "Studio web à Genève et en Haute-Savoie",
  titleBefore: "Un site qui",
  subtitle:
    "On conçoit et on code des sites sur-mesure, livrés en 14 jours. Basés près de Genève, on travaille partout en France et en Suisse.",
  primaryCta: { label: "Réserver un appel gratuit", href: "#contact" },
  secondaryCta: { label: "Voir les réalisations", href: "#realisations" },
  facts: ["Dès 790 €", "En ligne en 14 jours", "Appel offert"],
  reel: { desktop: "/work/video/hero-screen-d", mobile: "/work/video/hero-screen-m", phoneSolo: "/work/video/hero-solo-m", seg: 6 },
  slides: [
    {
      word: "vend",
      site: "telandcash.fr",
      kind: "Boutique en ligne, Angers",
      big: "1er",
      text: "sur Google à Angers, sur 4 recherches clés comme « iphone reconditionné angers »",
      source: "Source : google.fr, 07/12/2026",
      href: "/projets/tel-and-cash",
    },
    {
      word: "attire",
      site: "markusimmobilier.fr",
      kind: "Agence immobilière, Villeurbanne",
      big: "3 à 5",
      text: "personnes ont trouvé l'agence en posant leur question à ChatGPT",
      source: "Source : l'agence, fin octobre 2026",
      href: "/projets/markus-immobilier",
    },
    {
      word: "convertit",
      site: "hcetp.com",
      kind: "Enrobé & travaux publics, Jura",
      big: "2 jours",
      text: "après la mise en ligne, la première demande de devis est arrivée",
      source: "Source : l'entreprise",
      href: "/projets/hce-btp",
    },
  ],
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
  items: ["Tel & Cash", "Markus Immobilier", "HCE BTP", "Imperium Hortis", "Magnum Sécurité", "Margaux CDR", "Emir Wealth"],
};

/* -- 3. CE QU'ON FAIT ------------------------------------------------------ */
export const whatWeDo = {
  tag: "Ce qu'on fait",
  title: "Deux formules.",
  highlight: "Zéro template.",
  subtitle: "Une page qui va droit au but, ou un site complet qui porte toute votre activité. Dans les deux cas : codé à la main, pensé pour le téléphone.",
  /* Refonte v2 : chaque formule est illustrée par une vraie vidéo d'un site
     client (captures pleine page, aucune image manquante). */
  cards: [
    {
      key: "landing",
      theme: "paper",
      title: "Landing page",
      price: "dès 790 €",
      text: "Une seule page, pensée pour une seule action : qu'on vous appelle, qu'on réserve, qu'on achète.",
      points: [
        "1 page, 1 objectif, 1 bouton",
        "Idéale pour une offre, un lancement, une pub",
        "Livrée en 14 jours",
      ],
      reel: { base: "/work/video/f-landing", seg: 12, pages: [{ url: "imperiumhortis.com", tab: "Une seule page" }] },
      caption: "Exemple réel : imperiumhortis.com, une page qui raconte tout et mène à « Consultation privée ».",
      note: "1 page, 1 bouton",
      cta: { label: "Je veux une landing", href: "#contact" },
    },
    {
      key: "site",
      theme: "mat",
      title: "Site sur-mesure",
      price: "dès 1 290 €",
      text: "Plusieurs pages pour toute votre activité : services, réalisations, équipe, blog, contact. Pensé pour Google et pour durer.",
      points: [
        "Autant de pages que votre activité en demande",
        "Espace admin pour modifier vos textes et photos",
        "SEO local + visibilité dans les IA inclus",
      ],
      reel: {
        base: "/work/video/f-site",
        seg: 3.5,
        pages: [
          { url: "markusimmobilier.fr", tab: "Accueil" },
          { url: "markusimmobilier.fr/annonces", tab: "Annonces" },
          { url: "markusimmobilier.fr/annonces/t4-au-dernier-etage…", tab: "Fiche d'un bien" },
          { url: "markusimmobilier.fr/estimation", tab: "Estimation" },
        ],
      },
      caption: "Exemple réel : 4 pages de markusimmobilier.fr, dont son outil d'estimation en ligne.",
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

/* LE LABO — sites d'autres développeurs, montrés en vidéo avec l'accord
   de leur auteur. Usage NON commercial : pas d'étude de cas, pas de lien
   « en ligne », crédit visible sur chaque carte. Ce n'est PAS le travail
   de Kota Studio et ce n'est jamais présenté comme tel. */
export const labo = {
  title: "Le labo :",
  highlight: "ce qui nous inspire.",
  subtitle:
    "Des sites concept d'autres développeurs qu'on étudie de près. Présentés avec l'accord de leur auteur, à titre d'inspiration : ils n'ont pas été réalisés par Kota Studio et ne sont pas à vendre.",
  author: { name: "Alagappan", handle: "@genz.webdeveloper", url: "https://www.instagram.com/genz.webdeveloper/" },
  items: [
    {
      slug: "navis",
      name: "NAVIS",
      pitch: "Croisières de luxe : le navire sort des nuages au fil du défilement.",
      url: "navis — site concept",
      reel: { desktop: "/work/video/genz-navis-d", mobile: "/work/video/genz-navis-m" },
    },
    {
      slug: "movade",
      name: "Movade",
      pitch: "Agence de voyage : on plonge dans la jungle en faisant défiler la page.",
      url: "movade — site concept",
      reel: { desktop: "/work/video/genz-movade-d", mobile: "/work/video/genz-movade-m" },
    },
  ],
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
    metaLine: "Boutique en ligne de smartphones reconditionnés, à Angers",
    type: "E-commerce",
    status: "live",
    featured: true,
    home: "main",
    year: "2026",
    liveUrl: "https://www.telandcash.fr",
    cover: "/work/tc-hero-800.webp",
    desktop: "/work/tc-hero-1600.webp",
    mobile: "/work/tc-m-600.webp",
    extra: "/work/tc-products-1600.webp",
    pitch: "Une vraie boutique en ligne pour un magasin de centre-ville, au niveau des grandes enseignes du reconditionné.",
    tags: ["Boutique sur-mesure", "Paiement en ligne", "Retrait en magasin", "SEO produit"],
    /* Résultat : voir tcResult plus haut (Google, non financier). */
    googleResult: true,
    context: "Le magasin avait déjà une clientèle fidèle en boutique : le site lui a ouvert la vente en ligne, partout en France.",
    gallery: [
      { src: "/work/tc-products-1600.webp", alt: "Tel & Cash : la grille « Les plus demandés » sur la page d'accueil", caption: "Accueil : les modèles les plus demandés" },
      { src: "/work/tc-fiche-1600.webp", alt: "Tel & Cash : fiche produit iPhone 15 avec choix de l'état, de la couleur et du stockage", caption: "Fiche produit : état, couleur, stockage, retrait en magasin" },
      { src: "/work/tc-boutique-1600.webp", alt: "Tel & Cash : section « Pas un entrepôt, une vraie boutique » avec la photo du magasin", caption: "Le magasin d'Angers, mis en avant" },
    ],
    reel: { desktop: "/work/video/cs-d", mobile: "/work/video/cs-m" },
    story: {
      client:
        "PC Angers, un magasin de smartphones reconditionnés au 10 rue Saint-Étienne, en plein centre d'Angers. Une clientèle fidèle en boutique, mais pas encore de boutique en ligne. Il lui fallait une boutique crédible face aux géants du reconditionné, sans perdre son atout : un vrai magasin où l'on peut venir chercher son téléphone.",
      done:
        "Une boutique codée sur-mesure : catalogue iPhone complet avec grades A, B et C, fiches produit façon grandes enseignes (photos fixes à gauche, infos qui défilent à droite), paiement sécurisé, livraison suivie et retrait gratuit en magasin avec un code sécurisé. Côté coulisses : back-office, suivi des visites et base SEO (données produit lisibles par Google, plan du site mis à jour automatiquement). Projet mené avec un développeur back-end partenaire.",
      result:
        "Le magasin vend désormais en ligne partout en France, avec retrait gratuit en boutique à Angers. Sur Google, telandcash.fr est 1er à Angers sur « iphone reconditionné angers », « smartphone reconditionné angers », « iphone occasion angers » et « samsung reconditionné angers » (google.fr, 07/12/2026). Le site est suivi chaque mois (maintenance et référencement).",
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
    cover: "/work/mk-bien-800.webp",
    desktop: "/work/mk-hero-1600.webp",
    mobile: "/work/mk-m-600.webp",
    extra: "/work/mk-annonces-1600.webp",
    gallery: [
      { src: "/work/mk-annonces-1600.webp", alt: "Markus Immobilier : la page des annonces", caption: "Les annonces, avec photos et prix" },
      { src: "/work/mk-bien-1600.webp", alt: "Markus Immobilier : fiche d'un appartement avec balcon", caption: "La fiche d'un bien" },
    ],
    win: "3 à 5 contacts venus de ChatGPT",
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
    cover: "/work/hce-cour-800.webp",
    desktop: "/work/hce-hero-1600.webp",
    mobile: "/work/hce-m-600.webp",
    extra: "/work/hce-cour-1600.webp",
    gallery: [{ src: "/work/hce-cour-1600.webp", alt: "HCE BTP : section « De la cour brute à l'enrobé d'exception »", caption: "Une cour transformée, en ouverture de section" }],
    win: "1re demande de devis en 2 jours",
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
    cover: "/work/ih-hero-800.webp",
    desktop: "/work/ih-hero-1600.webp",
    mobile: "/work/ih-m-600.webp",
    extra: null,
    win: "Trois langues, même base",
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
  /* Margaux CDR : retiré de l'accueil (12/2026). margauxcdr.com ne répond
     plus (DNS en panne : délégation Cloudflare refusée), donc plus de lien.
     La page projet reste accessible. */
  {
    slug: "margaux-cdr",
    name: "Margaux CDR",
    sector: "Soins du corps & bien-être — Marne",
    type: "Site sur-mesure",
    status: "prive",
    home: false,
    year: "2026",
    liveUrl: null,
    cover: "/realisations/site-3.webp",
    desktop: "/realisations/site-3.webp",
    mobile: null,
    extra: null,
    pitch: "Un site doux et féminin, une page par soin, et un espace admin pour tout modifier.",
    tags: ["Une page par soin", "Vidéos", "Espace admin"],
    story: {
      client:
        "Un institut de madérothérapie et de soins du corps dans la Marne. La cliente voulait un site qui explique clairement chaque soin et donne envie de réserver.",
      done:
        "Une identité crème rosé avec des touches néon rose, en écho à son logo, des illustrations dessinées à la main, une page par soin avec tarifs et durées, des vidéos des soins, et un espace admin pour modifier textes, photos et vidéos directement sur le site.",
      result: "Le site a été livré à la cliente.",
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
  // Captures réelles des sites clients (public/work/).
  gallery: {
    top: ["/work/tc-hero-800.webp", "/work/mk-bien-800.webp", "/work/hce-cour-800.webp"],
    bottom: ["/work/ih-hero-800.webp", "/work/tc-products-800.webp", "/work/mk-annonces-800.webp"],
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
        { label: "Site internet à Rumilly · Albanais", href: "/creation-site-internet-rumilly" },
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
