/* ============================================================================
   JSON-LD partagé entre le rendu client (useEffect, CityPage.jsx /
   PricingGuidePage.jsx) et le pré-rendu statique post-build
   (scripts/generate-static-heads.mjs). Fonctions pures, aucune dépendance au
   DOM : mêmes objets produits des deux côtés, donc aucun risque d'écart entre
   ce qu'un crawler sans JS reçoit (HTML statique) et ce qu'un navigateur reçoit
   après hydratation (JS). Le FAQPage reprend mot pour mot le texte affiché —
   `pricingGuideFaqs` est la seule source de vérité pour la page prix, utilisée
   à la fois pour l'affichage et pour le schema.
   ============================================================================ */

import { offer, process, promises } from "../data/content.js";

export const SITE_URL = "https://kotastudio.fr";

/* Attribut commun utilisé pour identifier le <script> JSON-LD spécifique à la
   page courante (en plus du ProfessionalService générique, toujours présent
   en dur dans index.html). Sert à la fois côté serveur (injection statique)
   et côté client (un seul de ces scripts doit exister à la fois : le client
   retire l'ancien, qu'il vienne du pré-rendu statique ou d'une page
   précédente visitée en SPA, avant d'ajouter le sien). */
export const PAGE_SCHEMA_ATTR = "data-page-schema";

export function buildCityJsonLd(city) {
  const pageUrl = `${SITE_URL}/${city.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildCityWebPageNode(city),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: city.h1, item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        serviceType: "Création de site internet sur-mesure",
        name: city.h1,
        url: pageUrl,
        areaServed: { "@type": city.areaType || "City", name: city.cityName },
        provider: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#organisation`,
          name: "Kota Studio",
          url: `${SITE_URL}/`,
          telephone: "+33615802619",
        },
        offers: offer.plans.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: p.price.replace(/[^\d]/g, ""),
          priceCurrency: "EUR",
          // Prix affichés « à partir de » : on le dit aussi en balisage.
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: Number(p.price.replace(/[^\d]/g, "")),
            priceCurrency: "EUR",
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: city.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const PRICING_GUIDE_PATH = "/combien-coute-un-site-internet";

/* Les 5 questions/réponses affichées sur PricingGuidePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage — même principe que cities.js pour les
   pages villes. */
export const pricingGuideFaqs = [
  {
    q: "Combien coûte un site internet chez Kota Studio ?",
    a: `Une landing page démarre à ${offer.plans[0].price.replace("à partir de ", "")} et un site sur-mesure complet à partir de ${offer.plans[1].price.replace("à partir de ", "")}, tout compris. Le montant exact dépend du nombre de pages et des options choisies (langue supplémentaire, logo, rédaction de contenu…). Un devis précis est donné après un appel de 15 minutes, sans engagement.`,
  },
  {
    q: "Combien de temps faut-il pour avoir son site ?",
    a: "Le délai annoncé dès le premier échange est de 14 jours, du brief initial à la mise en ligne. Ce délai est tenu grâce à un processus cadré en 5 étapes, détaillé ci-dessous.",
  },
  {
    q: "Qu'est-ce qui est inclus dans le prix, sans surprise ?",
    a: "Chaque projet Kota Studio inclut un site 100% codé sur-mesure (aucun template), un design responsive mobile/tablette/desktop, un espace admin pour modifier le contenu, l'optimisation des performances et des révisions illimitées jusqu'à validation. Rien de cette liste n'est facturé en supplément.",
  },
  {
    q: "Landing page ou site sur-mesure : lequel choisir ?",
    a: "Une landing page est une page unique, taillée pour une offre et un seul objectif : convertir — adaptée à un lancement, une offre ponctuelle ou un test rapide. Un site sur-mesure est un site complet, structuré en plusieurs pages, pensé pour représenter toute l'activité sur la durée. Le choix dépend du nombre de messages à faire passer, pas seulement du budget.",
  },
  {
    q: "Le prix inclut-il le référencement (SEO) ?",
    a: "Oui pour les fondations : chaque site part avec une base technique SEO soignée (structure, vitesse, contenu) posée dès le développement. Mais Kota Studio ne vend jamais de classement Google garanti — personne ne peut sérieusement s'engager là-dessus. Pour un accompagnement SEO plus poussé que les fondations de base, l'option « SEO avancé » est disponible sur devis.",
  },
];

export function buildPricingGuideJsonLd() {
  const pageUrl = `${SITE_URL}${PRICING_GUIDE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(PRICING_GUIDE_PATH, "Combien coûte un site internet ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Combien coûte un site internet ?", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: pricingGuideFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "HowTo",
        name: "Comment se déroule un projet de création de site avec Kota Studio",
        description: process.subtitle,
        totalTime: "P14D",
        step: process.steps.map((s) => ({
          "@type": "HowToStep",
          name: s.title,
          text: s.text,
        })),
      },
    ],
  };
}

export const AGENCY_GUIDE_PATH = "/comment-choisir-une-agence-web";

/* Les 5 questions/réponses affichées sur ChooseAgencyGuidePage.jsx, reprises
   mot pour mot dans le JSON-LD FAQPage — même principe que pricingGuideFaqs.
   Contenu volontairement générique (conseils valables pour choisir N'IMPORTE
   quelle agence, pas seulement Kota Studio) sauf quand une affirmation porte
   spécifiquement sur Kota Studio : dans ce cas elle reprend un fait déjà
   publié ailleurs sur le site (prix, délai, promesse SEO citée mot pour mot
   depuis `promises.items[3]`), jamais une donnée inventée pour l'occasion. */
export const agencyGuideFaqs = [
  {
    q: "Comment choisir une agence de création de site internet ?",
    a: "Le plus fiable est de comparer sur des critères concrets plutôt que sur le seul visuel du portfolio : un prix annoncé clairement (pas uniquement «sur devis»), un délai de livraison précisé avant de signer, un interlocuteur unique identifié pour tout le projet, et un accompagnement prévu après la mise en ligne. Le reste — style graphique, technologies utilisées — compte aussi, mais vient après ces bases.",
  },
  {
    q: "Agence, freelance ou plateforme (Wix, Shopify…) : quelle différence ?",
    a: "Une plateforme comme Wix ou Shopify est la solution la moins chère et la plus rapide en autonomie, mais le site reste construit sur un template que vous gérez seul. Un freelance est souvent plus accessible sur le prix, mais le projet dépend d'une seule personne, avec une disponibilité qui peut varier. Une agence ou un studio structuré garde un interlocuteur unique et un site sur-mesure, avec en plus un process cadré (délai annoncé, étapes définies) qui manque parfois côté freelance indépendant.",
  },
  {
    q: "Faut-il absolument choisir une agence proche de chez soi ?",
    a: "Non : la proximité géographique compte moins que la clarté des échanges pendant le projet. Kota Studio, basé à Saint-Julien-en-Genevois, a par exemple livré en 2026 le site d'une agence immobilière de Villeurbanne, la boutique en ligne d'un magasin d'Angers et le site d'une entreprise de travaux publics du Jura et de l'Ain, sans bureau dans aucune de ces villes : les échanges se font en visio pour l'essentiel du projet, avec un rendez-vous en présentiel possible selon la distance. Ce qui détermine la qualité du résultat, c'est le travail livré, pas l'adresse du studio.",
  },
  {
    q: "Quels signaux doivent alerter avant de signer avec une agence web ?",
    a: `Trois signaux méritent d'être creusés avant de signer : un prix qui reste "sur devis" sans jamais donner le moindre ordre de grandeur, une absence totale de délai chiffré, et une promesse de classement Google garanti. Sur ce dernier point, chez Kota Studio comme ailleurs, personne ne peut sérieusement s'engager là-dessus : "${promises.items[3].text}" Aucun de ces signaux ne signifie automatiquement un problème, mais chacun mérite une question directe posée à l'agence avant d'avancer.`,
  },
  {
    q: "Quelles questions poser avant de vous engager avec une agence web ?",
    a: "Cinq questions suffisent en général à clarifier une offre : le prix est-il fixe ou variable selon des critères précis ? Quel est le délai réel, pas juste indicatif ? Qui sera mon interlocuteur pendant le projet ? Que se passe-t-il après la mise en ligne (support, modifications) ? Le référencement de base est-il inclus dans le prix ou facturé en option ?",
  },
];

/* Portfolio (ProjectPage.jsx) : jusqu'ici aucune donnée structurée (ni
   client, ni pré-rendue) sur les 4 pages projet — trouvé le 2026-09-25 en
   auditant chaque type de page individuellement (leçon du 09-08 : ne jamais
   supposer qu'un pattern posé sur un type de page est appliqué partout).
   CreativeWork reprend uniquement des champs déjà affichés sur la page
   (nom, secteur, année, visuel) — jamais de `url` externe tant que
   `project.liveUrl` reste "#" (placeholder), pour ne pas publier un lien
   cassé ou trompeur dans le schema. */
export function buildProjectJsonLd(project) {
  const pageUrl = `${SITE_URL}/projets/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Réalisations", item: `${SITE_URL}/#realisations` },
          { "@type": "ListItem", position: 3, name: project.name, item: pageUrl },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.name,
        description: project.pitch || `${project.sector} — réalisation Kota Studio, agence de création de sites web sur-mesure.`,
        url: pageUrl,
        ...(project.desktop || project.cover ? { image: `${SITE_URL}${project.desktop || project.cover}` } : {}),
        dateCreated: project.year,
        genre: project.type,
        ...(project.status === "live" && project.liveUrl ? { sameAs: project.liveUrl } : {}),
        creator: { "@type": "ProfessionalService", "@id": `${SITE_URL}/#organisation`, name: "Kota Studio", url: `${SITE_URL}/` },
      },
    ],
  };
}

export function buildAgencyGuideJsonLd() {
  const pageUrl = `${SITE_URL}${AGENCY_GUIDE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(AGENCY_GUIDE_PATH, "Comment choisir une agence de création de site internet ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Comment choisir une agence de création de site internet ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: agencyGuideFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const REFONTE_SIGNS_PATH = "/quand-refaire-son-site-internet";

/* Les 5 questions/réponses affichées sur RefonteSignsPage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage — même principe que pricingGuideFaqs /
   agencyGuideFaqs. Page trouvée le 2026-09-27 par recherche ciblée (requête
   réelle et non couverte, angle différent de la page Haute-Savoie qui traite
   déjà prix/délai/différence création-refonte pour la requête "refonte site
   internet Haute-Savoie" : cette page répond à la question amont, "est-ce que
   j'ai besoin d'une refonte", avant qu'un prospect ne cherche un prestataire.
   Q4 réutilise les faits déjà publiés sur la page Haute-Savoie (grille
   tarifaire, délai, audit de départ) reformulés brièvement + lien vers cette
   page pour le détail, afin de ne pas dupliquer le même texte à l'identique
   sur deux pages. Q5 reprend mot pour mot `promises.items[3].text`, comme
   `agencyGuideFaqs[3]`. */
export const refonteSignsFaqs = [
  {
    q: "Faut-il refaire son site internet ?",
    a: "Il n'existe pas de durée de vie fixée à l'avance : un site a besoin d'une refonte quand plusieurs signes concrets s'accumulent en même temps, pas à cause d'un seul détail isolé. Si vous n'en repérez qu'un dans la liste ci-dessous, une simple mise à jour suffit généralement. Si plusieurs se cumulent, une refonte complète devient la meilleure option.",
  },
  {
    q: "Quels sont les signes qu'une refonte est nécessaire ?",
    a: "Six signes reviennent le plus souvent : un site pas adapté au mobile, un chargement lent, un design visiblement daté, un contenu impossible à modifier sans appeler un prestataire, un site qui ne reflète plus l'activité actuelle, et des prospects qui hésitent à cause du site avant même de contacter. Passez-les en revue un par un ci-dessous.",
  },
  {
    q: "Refonte complète ou simple mise à jour : comment choisir ?",
    a: "Si la base technique est saine — le site est déjà rapide, adapté au mobile et bien structuré — et qu'il s'agit seulement de rafraîchir des textes ou quelques visuels, une mise à jour suffit, sans tout reconstruire. Si plusieurs signes de la liste précédente sont réunis en même temps, une refonte complète devient plus pertinente qu'un rafistolage progressif.",
  },
  {
    q: "Comment se passe une refonte de site internet chez Kota Studio ?",
    a: "Une refonte suit la même grille tarifaire qu'un site sur-mesure et le même délai de 14 jours, en démarrant par un audit rapide du site existant. Ce qui fonctionne déjà — contenu, images, nom de domaine — est repris plutôt que jeté ; le reste est reconstruit avec le même niveau de soin qu'une création.",
  },
  {
    q: "Perdre son référencement Google en changeant de site, un vrai risque ?",
    a: `C'est un risque réel si la refonte est mal préparée (pages qui rankaient supprimées, URLs cassées), mais pas une fatalité : conserver la structure d'URL existante ou mettre en place les redirections nécessaires évite l'essentiel de la perte. Chez Kota Studio, les fondations techniques (structure, vitesse, contenu) sont posées avec le même soin lors d'une refonte que pour une création — mais comme ailleurs, personne ne peut sérieusement promettre un classement Google garanti : "${promises.items[3].text}"`,
  },
];

export function buildRefonteSignsJsonLd() {
  const pageUrl = `${SITE_URL}${REFONTE_SIGNS_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(REFONTE_SIGNS_PATH, "Quand refaire son site internet ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Quand refaire son site internet ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: refonteSignsFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const CUSTOM_VS_CMS_PATH = "/site-sur-mesure-ou-wordpress-wix";

/* Les 5 questions/réponses affichées sur CustomVsCmsPage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage (même principe que les autres guides).
   Page ajoutée le 2026-09-29 : requête réelle non couverte ("site sur-mesure
   ou WordPress / Wix"), vérifiée absente des autres pages. Aucun prix ni
   chiffre concurrent n'est cité (non sourcé) : seuls les faits publiés par
   Kota Studio dans content.js (offre, inclus, délai, admin, promesse SEO)
   sont chiffrés. */
export const customVsCmsFaqs = [
  {
    q: "Site sur-mesure ou WordPress / Wix : quelle différence ?",
    a: "Un site Wix ou WordPress part d'un modèle (template ou thème) que l'on personnalise ; un site sur-mesure est conçu et codé à partir d'une page blanche, autour de votre activité et de vos objectifs. Le premier est plus rapide à démarrer, le second offre plus de liberté de design et de structure, sans les contraintes d'un modèle.",
  },
  {
    q: "Quand un site Wix ou WordPress suffit-il ?",
    a: "Si vous avez besoin de tester une idée, d'un site très simple à petit budget ou d'une présence en ligne provisoire, un outil de création clé en main est une option raisonnable, surtout si vous êtes à l'aise pour l'installer et le maintenir vous-même. Le sur-mesure devient pertinent quand le site est un vrai outil d'acquisition de clients et doit se démarquer.",
  },
  {
    q: "Un site sur-mesure coûte-t-il plus cher qu'un site Wix ou WordPress ?",
    a: `À la création, un site sur-mesure demande généralement un budget de départ plus élevé qu'un modèle prêt à l'emploi. Chez Kota Studio, le site sur-mesure démarre ${offer.plans[1].price} et la landing page ${offer.plans[0].price}, avec livraison en 14 jours. Comparez toujours le coût total sur la durée (abonnements, extensions, temps passé à le gérer), pas seulement le prix de départ.`,
  },
  {
    q: "Un site sur-mesure est-il mieux référencé sur Google ?",
    a: `Pas automatiquement : le référencement dépend surtout du contenu, de la structure et de la vitesse, pas de l'outil utilisé. Un site sur-mesure permet en revanche de maîtriser ces points sans être limité par un modèle. Personne ne peut promettre un classement garanti : "${promises.items[3].text}"`,
  },
  {
    q: "Pourrai-je modifier moi-même mon site sur-mesure ?",
    a: "Oui. Chez Kota Studio, un espace admin pour modifier votre contenu est inclus dans l'offre, et sa prise en main a lieu à la livraison, au jour 14. Vous n'avez pas besoin d'appeler un développeur pour changer un texte ou une photo.",
  },
];

export function buildCustomVsCmsJsonLd() {
  const pageUrl = `${SITE_URL}${CUSTOM_VS_CMS_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(CUSTOM_VS_CMS_PATH, "Site sur-mesure ou WordPress / Wix : que choisir ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Site sur-mesure ou WordPress / Wix : que choisir ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: customVsCmsFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const SITE_PAGES_PATH = "/quelles-pages-pour-un-site-vitrine";

/* Les 5 questions/réponses affichées sur SitePagesGuidePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-09-30 : requête
   réelle ("quelles pages pour un site vitrine", "combien de pages") non
   couverte ailleurs. Aucun chiffre concurrent ni statistique : conseils de
   structure généraux + faits publiés par Kota Studio dans content.js. */
export const sitePagesFaqs = [
  {
    q: "Quelles pages faut-il sur un site vitrine ?",
    a: "Un site vitrine tient l'essentiel en cinq pages : une page d'accueil, une page services (ou offres), une page « à propos », une page réalisations ou références, et une page contact. À cela s'ajoute la page de mentions légales, obligatoire pour un site professionnel en France.",
  },
  {
    q: "Combien de pages pour un site vitrine ?",
    a: "Il n'y a pas de nombre magique : le bon nombre de pages est celui qui répond à chaque question que se pose un prospect avant de vous contacter. Pour une petite activité, quelques pages bien construites valent mieux qu'un site de vingt pages creuses. Le nombre monte quand vous avez plusieurs services distincts, chacun méritant sa propre page.",
  },
  {
    q: "Une seule page (landing page) suffit-elle ?",
    a: `Oui, si vous n'avez qu'une offre et un seul objectif : un lancement, une offre ponctuelle, un lien en bio à partager. Une landing page est une page unique pensée pour convertir. Chez Kota Studio, elle démarre ${offer.plans[0].price}. Dès que vous avez plusieurs services ou besoin de rassurer avec des références, un site en plusieurs pages (${offer.plans[1].price}) devient plus adapté.`,
  },
  {
    q: "Pourquoi prévoir une page par service pour être trouvé sur Google ?",
    a: `Parce qu'une page répond à une seule intention de recherche : un visiteur qui cherche un service précis atterrit plus facilement sur une page dédiée que sur une page d'accueil qui parle de tout. Cela n'assure aucun classement : "${promises.items[3].text}"`,
  },
  {
    q: "Comment Kota Studio définit-il les pages de mon site ?",
    a: "Le projet démarre par une phase de recherche et de stratégie : analyse de votre marché et de vos concurrents, puis définition de l'arborescence (la liste et l'organisation des pages) et des objectifs, avant tout design. La livraison a lieu en 14 jours, avec des révisions illimitées.",
  },
];

export function buildSitePagesJsonLd() {
  const pageUrl = `${SITE_URL}${SITE_PAGES_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(SITE_PAGES_PATH, "Quelles pages pour un site vitrine ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Quelles pages pour un site vitrine ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: sitePagesFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const DOMAIN_OWNERSHIP_PATH = "/nom-de-domaine-et-propriete-du-site";

/* Les 5 questions/réponses affichées sur DomainOwnershipPage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-10-02. Sources
   externes : Afnic, « Charte de nommage » et « Guide pratique du titulaire d'un
   nom de domaine en .fr » (le titulaire est identifié lors de l'enregistrement,
   doit être joignable et tenir ses coordonnées à jour via son bureau
   d'enregistrement) ; Code de la propriété intellectuelle, art. L131-3 (la
   cession de droits d'auteur doit être mentionnée distinctement dans l'acte).
   Aucune pratique contractuelle de Kota Studio n'est affirmée : non fournie. */
export const domainOwnershipFaqs = [
  {
    q: "Qui est propriétaire du nom de domaine de mon site ?",
    a: "Le titulaire du nom de domaine est la personne ou l'entreprise enregistrée comme telle auprès du bureau d'enregistrement, et non celle qui a payé la facture ou créé le site. Si une agence enregistre le domaine à son propre nom, c'est elle qui en est titulaire. Pour un .fr, l'Afnic prévoit que le titulaire soit identifié, joignable et que ses coordonnées soient tenues à jour.",
  },
  {
    q: "Comment vérifier que mon nom de domaine est bien à mon nom ?",
    a: "Demandez à l'agence le nom du titulaire inscrit et le nom du bureau d'enregistrement, puis un accès à votre compte chez ce bureau d'enregistrement (ou une confirmation écrite de transfert à votre nom). C'est une vérification de cinq minutes, à faire avant le début du projet plutôt qu'au moment d'un désaccord.",
  },
  {
    q: "Qui possède l'hébergement de mon site ?",
    a: "L'hébergement est un abonnement distinct du domaine : il peut être au nom de l'agence ou au vôtre. Demandez qui l'héberge, qui le paie, et si vous pouvez déplacer le site chez un autre hébergeur sans le reconstruire. Un site hébergé sous le compte de l'agence reste accessible tant que ce compte est actif.",
  },
  {
    q: "Suis-je propriétaire du code et du design de mon site ?",
    a: "Pas automatiquement. En droit français, le créateur reste titulaire de ses droits d'auteur tant qu'une cession n'est pas prévue par écrit : l'article L131-3 du Code de la propriété intellectuelle exige que chaque droit cédé soit mentionné distinctement dans le contrat. Demandez donc quels droits vous sont cédés sur le design, le code et les textes, et à partir de quel moment (souvent après paiement complet).",
  },
  {
    q: "Quelles questions poser à une agence avant de signer ?",
    a: "Quatre questions suffisent : qui est titulaire du domaine, qui héberge et qui paie, quels droits vous sont cédés sur le code et le design, et ce que vous recevez si la collaboration s'arrête. Demandez les réponses par écrit. Chez Kota Studio, ces points se posent lors de l'appel de 15 minutes, avant tout engagement.",
  },
];

export function buildDomainOwnershipJsonLd() {
  const pageUrl = `${SITE_URL}${DOMAIN_OWNERSHIP_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(DOMAIN_OWNERSHIP_PATH, "Qui est propriétaire de mon site internet ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Qui est propriétaire de mon site internet ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: domainOwnershipFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const AI_VISIBILITY_PATH = "/apparaitre-dans-chatgpt-et-ia-site-local";

/* Les 7 questions/réponses affichées sur AiVisibilityPage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-10-01 (GEO), Q4
   (Business Hub de ChatGPT) ajoutée le 2026-11-23 d'après l'aide OpenAI
   « Setting up your business on ChatGPT » (help.openai.com, article 20001635,
   consultée le 2026-11-23 ; bêta ouverte le 10/11/2026). Q4 réécrite le
   2026-12-14 après relecture du même article (« Updated: yesterday ») :
   « Outside the U.S., some listings can be claimed using the business phone
   number or website domain », « Eligible businesses with a website,
   including those outside the U.S., can also set up an agent », méthodes
   SMS/WhatsApp/appel, e-mail, DNS TXT / meta / fichier HTML, Shopify,
   Persona « may » être demandé, « Claiming a profile … doesn't change its
   visibility in ChatGPT ». Seules
   affirmations externes = documentation officielle Google (« Top ways to
   ensure your content performs well in Google's AI experiences », màj
   10 déc. 2025) et OpenAI (« Overview of OpenAI Crawlers »), consultées le
   2026-10-01. Q5 (sources citées par AI Mode / AI Overviews / ChatGPT)
   ajoutée le 2026-12-21 d'après deux études relues ce jour : Steady Demand
   (Ben Fisher, « AI Overviews and AI Mode both cite local businesses in
   almost opposite ways », publiée le 22/08/2026, révisée le 09/09/2026 :
   3 992 requêtes AI Overviews + 3 998 AI Mode, 50 métropoles, 10 métiers,
   août 2026 ; requêtes à intention locale : AI Mode 79,8 % Maps/GBP et
   12,8 % site, AI Overviews 3,1 % Maps/GBP et 70,7 % site ; exemples
   « Phoenix, AZ ») et BrightLocal (« Local AI Visibility Study », 13/11/2026 :
   1 342 établissements, ~200 000 prompts, ~1,9 million de citations ; GBP =
   28,5 % des citations, « by far, the most important source » pour AI Mode
   et AI Overviews, « hardly used by ChatGPT » ; exemples New York et Los
   Angeles). Aucun pays n'est écrit en toutes lettres dans les deux études,
   mais tous les exemples sont américains → écrit « villes américaines » /
   « portent sur les États-Unis ». Les faits "propres au studio" sont vérifiables dans le dépôt
   (robots.txt, sitemap, llms.txt, JSON-LD, pré-rendu). Aucune promesse de
   citation par une IA. Q2 réécrite le 2026-12-28 : Google a supprimé la page
   « AI features » le 02/12/2026 (redirigée vers le guide « AI optimization »,
   màj 09/12/2026, relu ce jour). */
export const aiVisibilityFaqs = [
  {
    q: "Comment apparaître dans les réponses de ChatGPT et des IA quand on a une entreprise locale ?",
    a: "Il n'existe pas de bouton magique : les moteurs IA reprennent des pages qu'ils peuvent explorer, lire et comprendre. Concrètement, il faut un site indexable, des pages en texte lisible qui répondent directement à des questions précises, et des informations vérifiables (prix, délais, zone d'intervention, date de mise à jour). Aucune méthode ne garantit d'être cité.",
  },
  {
    q: "Faut-il un fichier ou un balisage spécial pour apparaître dans les AI Overviews de Google ?",
    a: "Non. Selon le guide officiel de Google (mis à jour le 9 décembre 2026), il n'y a ni fichier « IA », ni balisage schema.org spécial à ajouter pour apparaître dans les AI Overviews ou l'AI Mode. Google précise qu'il ignore les fichiers llms.txt : ils n'aident pas et ne nuisent pas. Deux conditions comptent : la page doit être indexée et pouvoir s'afficher avec un extrait dans la recherche, et le site doit être inclus dans les fonctionnalités d'IA générative, un réglage de Search Console. Les données structurées ne sont pas obligatoires pour l'IA, mais restent utiles pour les résultats enrichis.",
  },
  {
    q: "Faut-il autoriser les robots d'OpenAI dans le fichier robots.txt ?",
    a: "Si vous voulez pouvoir être affiché dans les réponses de recherche de ChatGPT, oui : OpenAI indique qu'un site qui bloque OAI-SearchBot n'apparaît pas dans ces réponses (il peut seulement rester accessible par lien). OpenAI précise aussi que GPTBot sert à l'entraînement de ses modèles, et qu'un changement de robots.txt peut mettre environ 24 heures à être pris en compte.",
  },
  {
    q: "Peut-on créer une fiche pour son entreprise dans ChatGPT, comme sur Google ?",
    a: "Oui, dans certains cas : OpenAI a ouvert en bêta le 10 novembre 2026 « Business Hub », accessible depuis la barre latérale de ChatGPT, pour revendiquer la fiche de son entreprise, tenir ses informations à jour et consulter des statistiques (mentions, clics vers le site). D'après l'aide d'OpenAI consultée le 14 décembre 2026, un commerce local situé hors des États-Unis peut désormais revendiquer certaines fiches existantes avec le téléphone de l'entreprise ou le nom de domaine de son site, selon le pays et le type d'activité ; une entreprise qui a un site peut aussi créer un « agent » qui répond aux questions des clients. La vérification passe par le téléphone (SMS, WhatsApp ou appel), l'e-mail professionnel, le nom de domaine (enregistrement DNS, balise ou fichier sur le site) ou Shopify, parfois complétée par une vérification d'identité. Revendiquer sa fiche ne change pas sa visibilité dans les réponses de ChatGPT : pour une entreprise locale en France, la fiche Google Business Profile et un site indexable restent la base.",
  },
  {
    q: "ChatGPT, AI Overviews, AI Mode : quelles sources citent-ils pour une entreprise locale ?",
    a: "Pas les mêmes, et c'est pour cela qu'une entreprise locale a besoin à la fois d'une fiche Google Business Profile à jour et d'un site indexable. Selon une étude de Steady Demand publiée en août 2026 (environ 8 000 recherches de services locaux dans 50 villes américaines), 79,8 % des citations de l'AI Mode de Google renvoient à Google Maps ou à la fiche Google, alors que 70,7 % des citations des AI Overviews renvoient au site de l'entreprise. Selon BrightLocal (novembre 2026, 1,9 million de citations analysées), la fiche Google est la source principale des deux outils de Google mais n'est presque pas utilisée par ChatGPT, qui s'appuie sur les sites des entreprises et sur des annuaires. Ces études portent sur les États-Unis ; nous n'avons pas trouvé d'équivalent publié pour la France : c'est une tendance, pas une règle.",
  },
  {
    q: "Qu'est-ce qui rend une page facile à citer pour une IA ?",
    a: "Une réponse nette dès le début de chaque section, des titres formulés comme de vraies questions, des chiffres précis et datés, et un contenu que personne d'autre ne publie (vos délais réels, votre méthode, ce qui est inclus ou non). Une IA extrait des passages isolés : un passage qui ne se comprend pas seul est rarement repris.",
  },
  {
    q: "Que fait Kota Studio sur son propre site, et peut-il me garantir d'être cité par ChatGPT ?",
    a: `Non, aucune garantie : ${promises.items[3].text} Sur son propre site, Kota Studio autorise tous les robots dans robots.txt, publie un sitemap et un fichier llms.txt, affiche des FAQ visibles reprises à l'identique dans des données structurées FAQPage, et rend le texte de chaque page directement dans le HTML, lisible sans JavaScript. Le délai de livraison d'un site est de 14 jours.`,
  },
];

export function buildAiVisibilityJsonLd() {
  const pageUrl = `${SITE_URL}${AI_VISIBILITY_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(AI_VISIBILITY_PATH, "Comment apparaître dans ChatGPT et les IA quand on a un site local ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Apparaître dans ChatGPT et les IA",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: aiVisibilityFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const SOCIAL_VS_SITE_PATH = "/site-internet-ou-reseaux-sociaux";

/* Les 5 questions/réponses affichées sur SocialVsSitePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-10-05. Aucune
   statistique externe : les affirmations sont structurelles (le compte
   appartient à la plateforme, Google ne montre que ce qu'il indexe, le profil
   d'établissement Google est gratuit). Faits propres au studio tirés de
   content.js (prix de départ, délai de 14 jours). */
export const socialVsSiteFaqs = [
  {
    q: "Faut-il un site internet quand on a déjà TikTok ou Instagram ?",
    a: "Oui, dès que vous voulez être trouvé par des gens qui ne vous connaissent pas encore et qui cherchent sur Google. TikTok et Instagram montrent vos contenus à une audience qui scrolle ; un site répond à quelqu'un qui tape « création site internet à Saint-Julien » ou « électricien à Annecy » et décide de qui appeler. Les deux ne font pas le même travail : les réseaux attirent l'attention, le site transforme cette attention en demande de devis.",
  },
  {
    q: "Quelle différence entre un site internet et un compte sur les réseaux sociaux ?",
    a: "Un compte appartient à la plateforme, un site vous appartient. Sur un réseau social, la plateforme décide de la portée de vos publications, des règles du compte et peut le suspendre ; vos abonnés restent dans son écosystème. Sur votre site, vous décidez du texte, des prix affichés, du formulaire de contact et vous gardez la main sur votre nom de domaine, à condition qu'il soit enregistré à votre nom.",
  },
  {
    q: "Un site internet est-il visible sur Google alors qu'un compte TikTok ne l'est pas toujours ?",
    a: "Un site est conçu pour être exploré et indexé par Google : chaque page peut cibler une recherche précise (un service, une ville) avec un titre, un texte et des données structurées dédiés. Une vidéo ou un profil de réseau social peut parfois apparaître dans les résultats, mais vous ne contrôlez ni le titre, ni la page d'arrivée, ni ce qui est affiché à côté. Aucune méthode ne garantit une position précise dans Google.",
  },
  {
    q: "La fiche Google Business Profile suffit-elle à la place d'un site internet ?",
    a: "Elle suffit pour afficher horaires, adresse, téléphone, photos et avis, et elle est gratuite : c'est un bon premier pas pour un commerce local. Elle ne permet en revanche pas de détailler vos prestations, vos prix, votre méthode ou de répondre à des questions précises sur plusieurs pages. Un site et une fiche se complètent : la fiche mène aux appels et itinéraires, le site apporte le détail qui convainc.",
  },
  {
    q: "Quel budget et quel délai pour passer de TikTok à un vrai site ?",
    a: `Chez Kota Studio, une landing page (une seule page de conversion, par exemple le lien de votre bio) démarre à 790 € et un site sur-mesure à 1 290 €, avec une livraison en 14 jours. Le prix final dépend du nombre de pages et des options ; le détail est sur la page prix. Si votre trafic vient surtout de TikTok, la landing page mobile est souvent le bon point de départ, le site complet pouvant venir ensuite.`,
  },
];

export function buildSocialVsSiteJsonLd() {
  const pageUrl = `${SITE_URL}${SOCIAL_VS_SITE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(SOCIAL_VS_SITE_PATH, "Site internet ou réseaux sociaux ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Site internet ou réseaux sociaux ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: socialVsSiteFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const ARTISAN_SITE_PATH = "/creation-site-internet-artisan";

/* Les 6 questions/réponses affichées sur ArtisanSitePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-11-17 (requête réelle
   « création site internet artisan », servie surtout par des guides nationaux,
   aucun acteur local en tête). Aucune statistique externe, aucun résultat
   client chiffré : les faits propres au studio viennent de content.js (prix,
   options, paiement, process en 5 étapes sur 14 jours, projet HCE BTP). */
export const artisanSiteFaqs = [
  {
    q: "Un artisan a-t-il vraiment besoin d'un site internet ?",
    a: "Oui, dès qu'une partie de vos clients vous cherche sur Google avant d'appeler : « plombier Annecy », « maçon Saint-Julien-en-Genevois », « couvreur Haute-Savoie ». La fiche Google Business Profile, gratuite, affiche vos coordonnées et vos avis ; le site apporte ce qu'elle ne peut pas montrer : le détail de vos prestations, vos chantiers en photos, votre zone d'intervention exacte et un formulaire de demande de devis. Si le bouche-à-oreille remplit déjà votre planning, le site n'est pas urgent ; il devient utile quand vous voulez choisir vos chantiers ou toucher une nouvelle zone.",
  },
  {
    q: "Que doit contenir le site internet d'un artisan ?",
    a: "Six éléments suffisent pour la plupart des artisans : vos prestations décrites une par une, votre zone d'intervention (communes et rayon), des photos de vos chantiers réels, un bouton d'appel visible sur mobile, un formulaire de demande de devis et les mentions légales de tout site professionnel. Le reste (blog, actualités, pages « équipe ») est utile seulement si vous avez de quoi le faire vivre.",
  },
  {
    q: "Landing page ou site complet : que choisir quand on est artisan ?",
    a: "Une landing page (dès 790 € chez Kota Studio) suffit si vous exercez un seul métier sur une zone limitée et que votre objectif est simple : qu'on vous appelle. Un site sur-mesure (dès 1 290 €) devient pertinent dès que vous proposez plusieurs prestations distinctes, par exemple rénovation et neuf, ou que vous intervenez sur plusieurs villes : chaque prestation et chaque zone peut alors avoir sa propre page, ce qui aide Google à vous associer à chacune de ces recherches.",
  },
  {
    q: "Combien coûte un site internet pour un artisan ?",
    a: "Chez Kota Studio, le prix ne dépend pas du métier : une landing page démarre à 790 € et un site sur-mesure à 1 290 €, avec un prix fixe écrit dans le devis avant tout démarrage. Les options sont affichées à part : logo et branding +490 €, rédaction des textes +290 €, langue supplémentaire +390 € ; le SEO avancé et la maintenance mensuelle sont sur devis. Paiement par virement, 50 % à la commande et 50 % à la livraison, TVA non applicable (art. 293 B du CGI).",
  },
  {
    q: "En combien de temps un artisan peut-il avoir son site en ligne ?",
    a: "En 14 jours chez Kota Studio, de l'appel découverte à la mise en ligne : appel de 15 minutes (jour 1), devis et acompte (jour 2), maquette à valider (jours 3 à 6), développement avec révisions illimitées (jours 7 à 13), mise en ligne et prise en main de l'espace admin (jour 14). Pour tenir ce délai, le plus utile est de préparer ce que vous seul avez : la liste de vos prestations, votre zone d'intervention, des photos de chantiers et votre logo (ou l'option logo si vous n'en avez pas).",
  },
  {
    q: "Comment un artisan peut-il être trouvé sur Google et par les IA dans sa zone ?",
    a: "En combinant trois choses : une fiche Google Business Profile complète (catégorie, zone, photos, avis), un site dont chaque page dit clairement quel service vous rendez et où, et un nom, une adresse et un téléphone strictement identiques partout. ChatGPT, Perplexity ou les AI Overviews de Google reprennent plus volontiers une page explicite (prestation, ville, délais, prix de départ) qu'une page d'accueil vague. Personne ne peut garantir une position : Kota Studio pose ces bases, SEO local et visibilité IA étant inclus dans le site sur-mesure, et vous explique ce qui dépend de vous, comme les avis clients.",
  },
];

export function buildArtisanSiteJsonLd() {
  const pageUrl = `${SITE_URL}${ARTISAN_SITE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(ARTISAN_SITE_PATH, "Site internet pour artisan : quoi mettre, quel prix, quel délai ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Site internet pour artisan",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: artisanSiteFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const PREPARE_SITE_PATH = "/que-preparer-avant-de-creer-son-site-internet";

/* Les 6 questions/réponses affichées sur PrepareSitePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-11-25 (requête réelle
   « que préparer avant de faire créer son site internet », servie par des
   blogs nationaux génériques : JDN, Codeur, La Fabrique du Net,
   petite-entreprise.net — aucun prestataire ne dit ce qu'IL demande au
   client). Faits propres au studio tirés de content.js et de la FAQ de
   l'accueil uniquement (appel de 15 min, devis à prix fixe, calendrier des
   5 étapes sur 14 jours, options chiffrées, maintenance optionnelle sur
   devis). Rien d'affirmé sur le coût du domaine/hébergement après la 1re
   année ni sur ce qui se passe si le client tarde (inconnus, voir journal). */
export const prepareSiteFaqs = [
  {
    q: "Que faut-il préparer avant de demander un devis pour un site internet ?",
    a: "Trois réponses suffisent pour un premier échange utile : ce que vous vendez et à qui, l'action que le site doit déclencher (un appel, une demande de devis, une réservation, un achat) et une idée de budget. Les textes, les photos et le logo se préparent ensuite. Chez Kota Studio, ce premier échange est un appel de 15 minutes, gratuit et sans engagement, suivi d'un devis à prix fixe écrit noir sur blanc.",
  },
  {
    q: "Quels éléments faut-il fournir à l'agence pour créer son site ?",
    a: "Ce que vous seul pouvez apporter : votre logo, des photos réelles de votre activité, la liste de vos prestations ou produits, vos coordonnées et horaires, et les textes ou au moins les informations à faire passer. Le design, le code, la structure des pages et la mise en ligne sont le travail de l'agence. Si un élément manque, Kota Studio le propose en option à prix affiché : logo et branding +490 €, rédaction de contenu +290 €, langue supplémentaire +390 €.",
  },
  {
    q: "Faut-il déjà avoir un nom de domaine avant de commencer ?",
    a: "Non, ce n'est pas un prérequis pour démarrer : chez Kota Studio, le domaine est traité à la dernière étape, la mise en ligne, avec la configuration Google et la prise en main de l'espace admin. Si vous possédez déjà un nom de domaine, préparez simplement l'accès au compte où il est enregistré, et vérifiez qu'il est bien à votre nom et pas à celui d'un ancien prestataire : c'est ce qui garantit que l'adresse de votre site vous appartient.",
  },
  {
    q: "Faut-il rédiger un cahier des charges pour un petit site ?",
    a: "Pour un site d'artisan, de commerce ou d'indépendant, non : une page de notes suffit, avec votre objectif, les pages que vous imaginez, deux ou trois sites que vous aimez (et pourquoi), et une éventuelle date butoir. La définition de l'arborescence et des objectifs fait partie du travail inclus chez Kota Studio. Un cahier des charges détaillé devient utile pour une boutique en ligne, un outil métier ou une application, des projets que Kota Studio chiffre sur devis.",
  },
  {
    q: "Qu'est-ce qui retarde le plus souvent la création d'un site ?",
    a: "Rarement le développement : le plus souvent, l'attente des contenus et des validations. Chez Kota Studio, le calendrier de 14 jours prévoit la maquette à valider entre le jour 3 et le jour 6, puis les ajustements entre le jour 7 et le jour 13. Avoir logo, photos et informations prêts avant la maquette, et désigner une seule personne qui valide, est ce qui permet de tenir ce délai.",
  },
  {
    q: "Quel budget prévoir avant de se lancer ?",
    a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure à 1 290 €, options affichées à part, paiement par virement en deux fois : 50 % à la commande, 50 % à la livraison (TVA non applicable, art. 293 B du CGI). Après la mise en ligne, le site vous appartient ; une maintenance mensuelle est possible mais pas obligatoire, sur devis. Quelle que soit l'agence, demandez par écrit ce qui sera facturé après la première année.",
  },
];

export function buildPrepareSiteJsonLd() {
  const pageUrl = `${SITE_URL}${PREPARE_SITE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(PREPARE_SITE_PATH, "Que préparer avant de faire créer son site internet ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Que préparer avant de créer son site internet ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: prepareSiteFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const GOOGLE_DELAY_PATH = "/combien-de-temps-pour-apparaitre-sur-google";

/* Les 7 questions/réponses affichées sur GoogleDelayPage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-11-28 (requête réelle
   « combien de temps pour qu'un nouveau site apparaisse sur Google », servie
   par Wix, Ahrefs, JDN, La Fabrique du Net, digitiz : contenus nationaux qui
   ne disent pas ce qu'un prestataire fait lui-même à la mise en ligne).
   Faits externes : uniquement la documentation Google consultée le
   2026-11-28 (« Inclure votre site Web sur Google », « Demander à Google
   d'explorer à nouveau vos URL », « Fonctionnement de la recherche Google »,
   « Créer un sitemap », aide Google Business Profile « Améliorer son
   classement local »), et la doc OpenAI déjà citée sur la page IA. Faits
   propres au studio tirés de content.js (process jour 14, promesse n°4,
   options) et de la FAQ de l'accueil (« structure, vitesse, balises, sitemap,
   fiche Google »). Aucun délai de classement promis ni chiffré. */
export const googleDelayFaqs = [
  {
    q: "Combien de temps faut-il pour qu'un nouveau site apparaisse sur Google ?",
    a: "Il n'existe pas de délai fixe. Google indique qu'il peut lui falloir quelques semaines pour remarquer un nouveau site, et que l'exploration d'une page peut prendre de quelques jours à quelques semaines. Apparaître quand on tape le nom de son entreprise vient en général en premier ; apparaître sur une recherche concurrentielle comme « création site internet + ville » prend beaucoup plus longtemps, et personne ne peut en garantir le délai.",
  },
  {
    q: "Quelle est la différence entre être indexé et être bien classé sur Google ?",
    a: "Être indexé veut dire que Google a enregistré la page et peut l'afficher ; être bien classé veut dire qu'elle sort parmi les premiers résultats pour une recherche précise. La première étape est technique, la seconde dépend de la concurrence, du contenu et de la notoriété du site. Google précise d'ailleurs qu'il ne garantit pas d'explorer, d'indexer ni d'afficher une page, même quand elle respecte toutes ses règles.",
  },
  {
    q: "Comment accélérer l'indexation d'un nouveau site sur Google ?",
    a: "En trois gestes, tous gratuits : ajouter le site à Google Search Console, y soumettre le sitemap, puis demander l'indexation des pages les plus importantes avec l'outil d'inspection d'URL. Google prévient qu'un sitemap n'est qu'une indication, que les demandes d'indexation sont limitées par un quota et que les répéter pour la même page ne l'accélère pas. Des liens vers votre site depuis d'autres sites (fiche Google, annuaires sérieux, partenaires) aident aussi Google à le découvrir.",
  },
  {
    q: "Pourquoi mon site n'apparaît-il toujours pas sur Google ?",
    a: "Le plus souvent pour une raison simple à vérifier : le site est trop récent, il n'a été ajouté à aucune propriété Search Console, aucun autre site ne pointe vers lui, ou une balise « noindex » ou le fichier robots.txt bloque les robots. Un site dont le texte n'apparaît qu'après exécution du JavaScript peut aussi être plus long à traiter. Google reconnaît aussi qu'il passe à côté de certains sites, surtout les petits : Search Console est le seul endroit où voir ce qu'il a réellement retenu.",
  },
  {
    q: "Quand apparaît-on dans Google Maps et dans les résultats locaux ?",
    a: "Les résultats locaux et Google Maps dépendent d'abord de la fiche Google Business Profile, pas du site seul. Google classe ces fiches selon trois critères : la pertinence par rapport à la recherche, la distance avec la personne qui cherche et la proéminence, c'est-à-dire la notoriété de l'établissement, à laquelle les avis contribuent. Google précise qu'il n'existe aucun moyen d'obtenir une meilleure place locale contre rémunération ; un site qui reprend exactement le même nom, la même adresse et le même téléphone que la fiche renforce ce signal.",
  },
  {
    q: "Faut-il aussi attendre pour apparaître dans ChatGPT ou les AI Overviews de Google ?",
    a: "Oui, car ces réponses s'appuient sur des pages déjà accessibles aux robots. Selon Google, une page doit être indexée et éligible à l'affichage avec un extrait pour pouvoir apparaître dans les AI Overviews : le délai d'indexation s'applique donc aussi. Côté ChatGPT, OpenAI indique qu'un site qui bloque son robot OAI-SearchBot n'apparaît pas dans ses réponses de recherche, et qu'un changement du fichier robots.txt peut mettre environ 24 heures à être pris en compte.",
  },
  {
    q: "Que fait Kota Studio à la mise en ligne, et qu'est-ce qui dépend de vous ensuite ?",
    a: "Chez Kota Studio, la mise en ligne a lieu au jour 14 et comprend le nom de domaine, la configuration Google, la visibilité IA et la prise en main de l'espace admin ; les bases sont posées dès le développement : structure, vitesse, balises, sitemap et fiche Google. Aucun classement ni délai de classement n'est promis. Ce qui dépend ensuite de vous : les avis clients, les photos et une activité régulière sur la fiche Google ; un accompagnement plus poussé est possible avec l'option SEO avancé, sur devis.",
  },
];

export function buildGoogleDelayJsonLd() {
  const pageUrl = `${SITE_URL}${GOOGLE_DELAY_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(GOOGLE_DELAY_PATH, "Combien de temps pour apparaître sur Google après la mise en ligne ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Combien de temps pour apparaître sur Google ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: googleDelayFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const RENT_OR_BUY_PATH = "/site-internet-location-ou-achat";

/* Les 7 questions/réponses affichées sur RentOrBuyPage.jsx, reprises mot pour
   mot dans le JSON-LD FAQPage. Page ajoutée le 2026-12-02 (requête réelle
   « location site internet abonnement ou achat » : SERP occupée par des blogs
   de prestataires et d'avocats, aucune page d'agence locale qui affiche son
   propre mode de paiement). Faits juridiques vérifiés le 2026-12-02 sur
   Légifrance uniquement : art. L221-3, L221-18 et L221-20 du Code de la
   consommation ; Cass. 1re civ., 12 sept. 2018, n° 17-17.319 (contrat de
   création et licence de site, architecte sans salarié) ; Cass. ch. mixte,
   17 mai 2013, n° 11-22.768 (interdépendance des contrats incluant une
   location financière). Faits propres au studio : content.js (offer.plans,
   offer.extras) et FAQ de l'accueil (paiement 50 % / solde). Le calcul
   « 100 € × 48 mois » est une illustration arithmétique, pas un tarif
   observé. Aucun conseil juridique individuel, renvoi vers un avocat. */
export const rentOrBuyFaqs = [
  {
    q: "Qu'est-ce qu'un site internet en location ?",
    a: "C'est un site que l'on paie par mensualités pendant une durée d'engagement fixe, souvent plusieurs années, au lieu de le payer une fois. Il existe deux formes : l'abonnement payé directement au prestataire, et la location financière, où le prestataire transfère le contrat à une société de financement qui encaisse ensuite les loyers. Dans ce second cas, vous avez deux interlocuteurs : le prestataire pour le site, l'organisme financier pour les paiements.",
  },
  {
    q: "Site en location ou site acheté : lequel revient le moins cher ?",
    a: "Pour le savoir, multipliez la mensualité par le nombre de mois d'engagement, puis comparez ce total au prix d'achat additionné des frais qui continuent après la livraison (nom de domaine, hébergement, maintenance éventuelle). Exemple purement arithmétique : 100 € par mois pendant 48 mois font 4 800 €. La location étale la dépense et inclut parfois des services ; l'achat demande une somme de départ, mais le montant total est connu dès la signature.",
  },
  {
    q: "Suis-je propriétaire d'un site internet en location ?",
    a: "Non : pendant la location, vous payez un droit d'utiliser le site, vous ne l'achetez pas. Les contrats de location financière de site ne prévoient souvent pas d'option d'achat à la fin. Avant de signer, vérifiez à quel nom est enregistré le nom de domaine, quels droits vous sont cédés sur le design, les textes et le code, et ce que vous récupérez à la fin du contrat.",
  },
  {
    q: "Peut-on résilier un contrat de location de site internet avant la fin ?",
    a: "En principe, l'engagement court jusqu'à son terme : c'est la clause de résiliation anticipée du contrat qui dit si une sortie est possible et combien elle coûte, d'où l'importance de la lire avant de signer. Deux protections existent toutefois. Le droit de rétractation des petits professionnels, détaillé ci-dessous, et l'interdépendance des contrats : la Cour de cassation juge que les contrats d'une même opération incluant une location financière sont interdépendants (chambre mixte, 17 mai 2013, n° 11-22.768), ce qui permet, si le contrat avec le prestataire tombe, de remettre en cause la location. Chaque situation se juge au cas par cas : pour un contrat déjà signé, consultez un avocat.",
  },
  {
    q: "Un professionnel peut-il se rétracter après avoir signé pour un site internet ?",
    a: "Oui, si trois conditions sont réunies selon l'article L221-3 du Code de la consommation : le contrat a été signé hors établissement (par exemple chez vous ou dans vos locaux, à la suite d'une visite commerciale), son objet n'entre pas dans le champ de votre activité principale, et vous employez cinq salariés au plus. Vous disposez alors de 14 jours pour vous rétracter, délai prolongé de 12 mois si le contrat ne vous informait pas de ce droit. La Cour de cassation l'a admis pour une architecte d'intérieur sans salarié qui avait signé un contrat de création de site internet (1re chambre civile, 12 septembre 2018, n° 17-17.319).",
  },
  {
    q: "Quelles questions poser avant de signer un site en abonnement ?",
    a: "Six questions suffisent, réponses par écrit : combien coûte le contrat au total sur toute la durée ; qui encaisse les mensualités, le prestataire ou une société de financement ; ce que comprend la mensualité (hébergement, modifications, maintenance) ; à quel nom est le nom de domaine ; ce qui se passe à la fin du contrat ; et ce que coûte une résiliation anticipée. Une réponse floue sur l'une d'elles est un signal d'alerte.",
  },
  {
    q: "Comment se paie un site chez Kota Studio ?",
    a: `Chez Kota Studio, le site est vendu au forfait, avec un prix de départ affiché : ${offer.plans[0].price} pour une landing page, ${offer.plans[1].price} pour un site sur-mesure. Le paiement se fait par virement : 50 % d'acompte pour lancer le projet, le solde à la livraison, prévue en 14 jours. La maintenance mensuelle est une option, sur devis, pas une condition pour avoir son site.`,
  },
];

export function buildRentOrBuyJsonLd() {
  const pageUrl = `${SITE_URL}${RENT_OR_BUY_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(RENT_OR_BUY_PATH, "Site internet en location ou acheté : que choisir ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Site internet en location ou acheté ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: rentOrBuyFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const LEGAL_NOTICE_PATH = "/mentions-legales-obligatoires-site-internet";

/* Les 8 questions/réponses affichées sur LegalNoticeGuidePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-12-04 (question réelle
   « mentions légales obligatoires site internet » : SERP occupée par des
   éditeurs juridiques et des blogs, dont des modèles qui citent encore
   l'ancien article 6 de la LCEN). Faits vérifiés le 2026-12-04 :
   - Légifrance, loi n° 2004-575 (LCEN) : art. 1-1 (I 1° à 5°, II) et 1-2,
     créés par la loi n° 2024-449 du 21 mai 2024 (art. 48), en vigueur depuis
     le 23 mai 2024 ; 1 an + 75 000 € (art. 1-2).
   - Justice.fr, fiche « mentions obligatoires d'un site internet
     (entrepreneur individuel) », mise à jour le 31/07/2023 : mention « EI »,
     TVA, autorité d'une activité réglementée, CGV, médiation, données.
   - CNIL (page mesure d'audience, 04/07/2025) et Entreprendre.Service-Public
     (cookies) : consentement, refus aussi simple, exemption audience.
   Aucune pratique propre au studio affirmée (non confirmée par Yanis). */
export const legalNoticeFaqs = [
  {
    q: "Quelles mentions légales sont obligatoires sur un site internet professionnel ?",
    a: "Tout site édité par un professionnel doit permettre d'identifier qui le publie. La loi pour la confiance dans l'économie numérique (article 1-1) exige cinq blocs d'informations : l'identité de l'entreprise (nom ou dénomination, adresse ou siège, téléphone, numéro d'immatriculation), le nom du directeur de la publication, l'identité de l'hébergeur (nom, adresse, téléphone) et, le cas échéant, celle des prestataires qui stockent des données du site. Seuls les éditeurs non professionnels peuvent rester anonymes.",
  },
  {
    q: "Que doit afficher un entrepreneur individuel ou un micro-entrepreneur ?",
    a: "Un entrepreneur individuel, micro-entrepreneur compris, affiche ses nom et prénom suivis de la mention « entrepreneur individuel » ou des initiales « EI », son adresse, un téléphone et un e-mail de contact. S'ajoutent son numéro d'immatriculation (RCS, ou Registre national des entreprises pour un artisan), son numéro de TVA s'il en a un, et, pour une activité réglementée, le nom et l'adresse de l'autorité qui l'a autorisée.",
  },
  {
    q: "Que faut-il indiquer pour une société (SARL, SAS, EURL) ?",
    a: "Une société indique sa dénomination ou raison sociale, l'adresse de son siège social, un numéro de téléphone, son numéro d'immatriculation et son capital social. Le nom du directeur de la publication est aussi obligatoire : en principe le représentant légal, c'est-à-dire le gérant ou le président.",
  },
  {
    q: "Faut-il indiquer l'hébergeur du site, et quoi exactement ?",
    a: "Oui, l'hébergeur doit figurer dans les mentions légales, même si l'hébergement est gratuit ou inclus dans une offre. La loi demande trois éléments : son nom ou sa raison sociale, son adresse et son numéro de téléphone. Un simple lien vers le site de l'hébergeur ne remplace pas ces trois informations.",
  },
  {
    q: "Faut-il un bandeau cookies sur un site vitrine ?",
    a: "Seulement si le site dépose des traceurs qui ne sont pas strictement nécessaires : publicité, boutons de réseaux sociaux, outils de statistiques qui ne remplissent pas les conditions d'exemption, certaines vidéos ou certains widgets intégrés. Dans ce cas, le consentement doit être demandé avant tout dépôt, refuser doit être aussi simple qu'accepter, et continuer à naviguer ne vaut pas accord. Un outil de mesure d'audience peut être dispensé de consentement s'il sert uniquement aux statistiques du site, produit des données anonymes et ne suit pas l'internaute sur d'autres sites.",
  },
  {
    q: "Faut-il des CGV et une politique de confidentialité sur un site vitrine ?",
    a: "Dès que le site collecte des données personnelles, par exemple avec un formulaire de contact ou de devis, il doit informer les personnes de qui traite leurs données, pourquoi, combien de temps et de leurs droits, dont celui de saisir la CNIL : c'est le rôle de la politique de confidentialité. Les CGV ne sont obligatoires en ligne que si vous vendez à des particuliers sur le site ; entre professionnels, elles doivent être fournies sur demande. Un site qui permet à des particuliers de souscrire un abonnement doit aussi proposer une résiliation en ligne.",
  },
  {
    q: "Que risque-t-on sans mentions légales ?",
    a: "Ne pas publier les informations d'identification est un délit : jusqu'à un an d'emprisonnement et 75 000 € d'amende pour une personne physique (article 1-2 de la loi du 21 juin 2004), et une société peut aussi être poursuivie. En pratique, une page absente ou incomplète coûte aussi en confiance : un prospect qui ne trouve ni adresse ni numéro d'immatriculation hésite à demander un devis.",
  },
  {
    q: "Qui rédige les mentions légales : l'agence web ou le client ?",
    a: "Le responsable est l'éditeur du site, c'est-à-dire l'entreprise qui le publie, pas l'agence qui l'a fabriqué : c'est vous qui fournissez les informations (immatriculation, TVA, autorité de tutelle). L'agence peut créer la page et la relier en pied de chaque page. À la livraison, vérifiez qu'aucune ligne n'est restée vide ou entre crochets, et qu'un modèle ne cite pas encore « l'article 6 » de la loi : depuis le 23 mai 2024, ces obligations figurent à l'article 1-1.",
  },
];

export function buildLegalNoticeJsonLd() {
  const pageUrl = `${SITE_URL}${LEGAL_NOTICE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(LEGAL_NOTICE_PATH, "Mentions légales obligatoires d'un site internet professionnel"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Mentions légales obligatoires d'un site",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: legalNoticeFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const ACCESSIBILITY_PATH = "/accessibilite-site-internet-obligatoire";

/* Les 8 questions/réponses affichées sur AccessibilityGuidePage.jsx, reprises
   mot pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-12-17 (question
   réelle « accessibilité site internet obligatoire » : SERP occupée par des
   éditeurs d'outils et des blogs qui mélangent les régimes et les montants ;
   aucun guide ne tranche le cas du site vitrine d'une TPE). Faits vérifiés le
   2026-12-17 :
   - Entreprendre.Service-Public (actualité du 27/11/2025) : application depuis
     le 28/06/2025, commerce électronique visé, exemption < 10 salariés et CA
     ou bilan ≤ 2 M€, loi n° 2023-171 / directive (UE) 2019/882.
   - Access42 (chronologie de la réglementation) : décret n° 2023-931, amende
     de 5e classe (7 500 € personne morale, 15 000 € en récidive), 50 000 €
     = secteur public (art. 47 loi 2005-102, contrôle Arcom).
   - Victoris Avocat (analyse du décret n° 2026-883 du 23/09/2026) : art.
     L. 412-13 (exemption totale pour les services, pas pour les produits),
     D. 412-57 (informations sur l'accessibilité), R. 451-4 (1 500 € / 7 500 €).
   - TJ Caen, ordonnance de référé du 04/06/2026 (RG 25/00691), Carrefour :
     informations.handicap.fr, Deque ; Lille/Auchan rejeté en mai 2026.
   - FTC, 03/01/2025 et ordre final du 22/04/2025 : accessiBe, 1 M$.
   - Définition du commerce électronique : directive (UE) 2019/882, art. 3.
   Aucune pratique propre au studio affirmée (non confirmée par Yanis). */
export const accessibilityFaqs = [
  {
    q: "Un site internet doit-il obligatoirement être accessible depuis 2025 ?",
    a: "Pas tous. Depuis le 28 juin 2025, la directive européenne sur l'accessibilité (directive 2019/882, transposée par la loi du 9 mars 2023 et le décret du 9 octobre 2023) impose l'accessibilité aux sites et applications de commerce électronique, ainsi qu'à quelques services grand public comme la banque, les transports ou les livres numériques. Les organismes publics y étaient déjà soumis depuis la loi de 2005. Pour une petite entreprise, tout dépend de deux questions : vendez-vous en ligne à des particuliers, et êtes-vous une microentreprise ?",
  },
  {
    q: "Mon site vitrine est-il concerné par la loi sur l'accessibilité ?",
    a: "En principe non. La directive vise le commerce électronique, c'est-à-dire un service fourni à distance par un site ou une application, à la demande d'un consommateur, pour conclure un contrat avec lui. Un site qui présente votre activité avec un formulaire de contact ou de devis ne conclut aucun contrat en ligne. La frontière se déplace dès qu'un particulier peut acheter, ou réserver et payer une prestation, directement sur le site : il faut alors vérifier si l'exemption des microentreprises s'applique.",
  },
  {
    q: "Qu'est-ce que l'exemption des microentreprises pour l'accessibilité ?",
    a: "Une entreprise qui emploie moins de 10 personnes et dont le chiffre d'affaires annuel ou le total du bilan ne dépasse pas 2 millions d'euros est dispensée des obligations d'accessibilité pour les services qu'elle fournit, boutique en ligne comprise (article L. 412-13 du code de la consommation). Cette dispense ne vaut pas pour les produits : une microentreprise qui fabrique, importe ou distribue un produit visé, comme un ordinateur ou un terminal de paiement, reste concernée. Le décret du 23 septembre 2026 a précisé les définitions sans changer ces seuils.",
  },
  {
    q: "Que doit faire une boutique en ligne concernée par l'accessibilité ?",
    a: "Le site doit pouvoir être utilisé de bout en bout par une personne aveugle, malvoyante, sourde ou qui navigue sans souris, de la fiche produit jusqu'au paiement : images décrites par un texte alternatif, navigation complète au clavier, contrastes suffisants, champs de formulaire étiquetés, messages d'erreur compréhensibles, vidéos sous-titrées. L'entreprise doit aussi publier des informations expliquant comment son service répond à ces exigences (article D. 412-57 du code de la consommation), dans un format accessible et tant que le service existe, en pratique dans ses conditions générales ou un document équivalent. Les audits s'appuient sur les critères internationaux WCAG, repris par la norme européenne EN 301 549 et, en France, par le RGAA.",
  },
  {
    q: "Que risque une boutique en ligne qui n'est pas accessible ?",
    a: "Une amende de cinquième classe : jusqu'à 7 500 € pour une société et 1 500 € pour un entrepreneur individuel, par manquement constaté, et jusqu'à 15 000 € pour une société en cas de récidive dans l'année (article R. 451-4 du code de la consommation, contrôles de la DGCCRF pour le commerce en ligne). Le risque est aussi judiciaire : le 4 juin 2026, le tribunal judiciaire de Caen a ordonné en référé à Carrefour de rendre son site et son application accessibles sous six mois, sous astreinte, à la demande d'associations, alors que le tribunal de Lille avait rejeté une demande comparable contre Auchan un mois plus tôt. Les amendes de 50 000 € souvent citées concernent les organismes publics, pas les commerçants.",
  },
  {
    q: "Un widget ou une barre d'accessibilité suffit-il à rendre un site conforme ?",
    a: "Non. Ces surcouches ajoutées par un script proposent d'agrandir le texte ou de changer les couleurs, mais elles ne corrigent pas le code du site : une image sans description ou un bouton impossible à atteindre au clavier le restent. Aux États-Unis, la FTC a condamné en 2025 l'éditeur accessiBe à payer 1 million de dollars pour avoir promis qu'un tel outil rendait n'importe quel site conforme. L'accessibilité se construit dans le code et les contenus, pas avec un plugin ajouté à la fin.",
  },
  {
    q: "Un site vitrine a-t-il intérêt à être accessible même sans obligation ?",
    a: "Oui, parce que les mêmes règles rendent le site plus simple pour tout le monde : texte lisible au soleil sur un téléphone, boutons assez grands pour le pouce, formulaires qui disent clairement ce qui manque. Elles servent aussi la lisibilité par les moteurs : Google se sert du texte alternatif des images et d'une hiérarchie de titres propre pour comprendre une page. Et si vous ajoutez un jour la vente ou le paiement en ligne, un site construit accessible dès le départ évite une refonte.",
  },
  {
    q: "Qui est responsable de l'accessibilité du site : l'agence web ou l'entreprise ?",
    a: "Devant la loi, c'est l'entreprise qui vend en ligne, pas l'agence qui a fabriqué le site. D'où l'intérêt de l'écrire dans le devis ou le contrat : niveau visé (par exemple les critères WCAG niveau AA), qui rédige les textes alternatifs des images, quels tests sont faits avant la mise en ligne (navigation au clavier, lecteur d'écran, contrastes) et qui met à jour les informations sur l'accessibilité. Demandez aussi si les ajouts que vous ferez seul ensuite, comme une nouvelle fiche produit ou une vidéo, resteront conformes.",
  },
];

export function buildAccessibilityJsonLd() {
  const pageUrl = `${SITE_URL}${ACCESSIBILITY_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(ACCESSIBILITY_PATH, "Accessibilité d'un site internet : est-ce obligatoire pour une petite entreprise ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Accessibilité d'un site : obligatoire ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: accessibilityFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const SITE_TAX_PATH = "/site-internet-charge-ou-immobilisation";

/* Les 7 questions/réponses affichées sur SiteTaxGuidePage.jsx, reprises mot
   pour mot dans le JSON-LD FAQPage. Page ajoutée le 2026-12-19 (questions
   réelles « site internet charge ou immobilisation », « amortissement site
   internet », « micro-entrepreneur déduire site internet » : SERP = BOFiP,
   Bpifrance, cabinets comptables, aucun ne relie la fiscalité au cas d'un
   micro-entrepreneur qui achète un site à un prestataire lui-même en franchise
   de TVA). Faits vérifiés le 2026-12-19 aux sources primaires :
   - BOFiP BOI-BIC-CHG-20-30-30 (version en vigueur depuis le 01/03/2017),
     § 150-210 : site acquis auprès d'un prestataire et utilisé plusieurs
     exercices = élément incorporel de l'actif immobilisé assimilable à un
     logiciel, amortissement linéaire sur la durée probable d'utilisation ;
     amortissement exceptionnel sur 12 mois abrogé pour les logiciels acquis à
     compter du 01/01/2017 (LF 2017, art. 32) ; logiciels ≤ 500 € HT déductibles
     immédiatement ; maintenance, actualisation, référencement dans des annuaires
     ou moteurs = charges ; hébergement = charge de l'exercice ; nom de domaine
     à l'actif seulement si les coûts de développement le sont ; transformation
     d'un site de présentation en site de commerce électronique = nouveau
     logiciel.
   - Bpifrance Création, « Dépenses de création de site Internet : quel
     traitement comptable et fiscal ? » (publié en janvier 2026) : site
     « passif » (simple vitrine) présenté comme non amortissable ; durée
     d'amortissement ne devant pas dépasser cinq ans.
   - impots.gouv.fr, « Je suis micro-entrepreneur, puis-je déduire des
     charges ? » (modifié le 14/10/2026) : pas de déduction des charges pour
     leur montant réel.
   - impots.gouv.fr, fiche « Les régimes réservés aux petites entreprises »
     2026 : abattements 71 % / 50 % / 34 % (minimum 305 €), franchise en base
     de TVA 85 000 € (ventes) / 37 500 € (services), réformes LF 2025 et LF 2026
     de la franchise non entrées en vigueur.
   - Donnée propre au studio : « TVA non applicable, art. 293 B du CGI »
     (content.js > legal.company.vat, Offer.jsx, Faq.jsx), landing page à partir
     de 790 €, site sur-mesure à partir de 1 290 € (content.js > offer.plans). */
export const siteTaxFaqs = [
  {
    q: "Un site internet est-il une charge ou une immobilisation ?",
    a: "Pour une entreprise au régime réel, un site acheté à un prestataire pour être utilisé pendant plusieurs années est en principe une immobilisation incorporelle, traitée fiscalement comme un logiciel : son prix est amorti sur sa durée probable d'utilisation au lieu d'être déduit en une fois (doctrine fiscale BOI-BIC-CHG-20-30-30, en vigueur depuis le 1er mars 2017). Les dépenses autour du site restent des charges de l'année : hébergement, maintenance, mises à jour. Bpifrance Création présente toutefois un simple site vitrine comme une charge non amortissable : c'est votre expert-comptable qui tranche, selon l'usage réel du site.",
  },
  {
    q: "Je suis micro-entrepreneur : puis-je déduire le prix de mon site internet ?",
    a: "Non, pas pour son montant réel. Au régime de la micro-entreprise, l'impôt est calculé sur le chiffre d'affaires après un abattement forfaitaire qui représente toutes les charges professionnelles : 71 % pour l'achat-revente, 50 % pour les autres activités commerciales et artisanales, 34 % pour les professions libérales (barème 2026 d'impots.gouv.fr). Le prix de votre site est donc déjà couvert par cet abattement, comme votre téléphone ou vos déplacements : le payer ne réduit pas votre impôt. Pour déduire les frais réels, il faut quitter le régime micro, ce qui ne vaut la peine que si vos charges réelles dépassent l'abattement.",
  },
  {
    q: "Peut-on récupérer la TVA sur l'achat d'un site internet ?",
    a: "Oui si votre entreprise est assujettie à la TVA et que la facture de l'agence en contient : vous la déduisez comme pour vos autres achats professionnels. Non si vous êtes en franchise en base de TVA, ce qui est souvent le cas des micro-entrepreneurs (seuils 2026 : 37 500 € de chiffre d'affaires pour les prestations de services, 85 000 € pour les ventes) : vous payez le prix TVA comprise sans rien récupérer. Et si l'agence est elle-même en franchise de TVA, sa facture ne contient aucune TVA : il n'y a rien à récupérer, quel que soit votre régime.",
  },
  {
    q: "Combien coûte vraiment un site Kota Studio, TVA comprise ?",
    a: "Le prix affiché, sans rien ajouter : à partir de 790 € pour une landing page et de 1 290 € pour un site sur-mesure. Kota Studio est une micro-entreprise en franchise de TVA (« TVA non applicable, art. 293 B du CGI ») : le prix annoncé est le prix payé. Pour un client qui ne récupère pas la TVA, comme un micro-entrepreneur en franchise ou une association non assujettie, c'est le bon point de comparaison : un devis de 1 000 € HT chez un prestataire qui facture la TVA lui coûte 1 200 €. Une entreprise assujettie, à l'inverse, n'a aucune TVA à déduire sur une facture Kota Studio.",
  },
  {
    q: "Sur combien d'années amortir un site internet ?",
    a: "Sur sa durée probable d'utilisation, en amortissement linéaire : la doctrine fiscale ne fixe pas de nombre d'années pour un site, et Bpifrance Création indique une durée qui ne doit pas dépasser cinq ans. L'amortissement exceptionnel sur douze mois, longtemps utilisé pour les sites achetés, a été supprimé pour les logiciels acquis depuis le 1er janvier 2017. Seuls les logiciels d'une valeur unitaire de 500 € HT au plus peuvent encore passer directement en charges, un seuil qu'un site professionnel dépasse presque toujours.",
  },
  {
    q: "Hébergement, nom de domaine, maintenance : comment sont-ils traités ?",
    a: "L'hébergement est un abonnement : une charge déductible l'année où le service est rendu. La maintenance, les mises à jour et les frais payés pour faire référencer le site dans des annuaires ou des moteurs de recherche sont aussi des charges de l'année. Le nom de domaine suit le sort du site : il n'est inscrit à l'actif que si le coût de création du site l'est aussi. Une exception compte : ajouter une vraie nouvelle fonction, par exemple transformer un site de présentation en boutique en ligne qui prend des commandes, est traité comme un nouvel investissement, pas comme de l'entretien.",
  },
  {
    q: "Un site en location est-il plus avantageux fiscalement qu'un site acheté ?",
    a: "Rarement. Au régime réel, les mensualités d'un site en location sont des charges de l'année, alors qu'un site acheté s'amortit : la location donne une déduction plus rapide, pas plus grande. Une charge déductible ne réduit l'impôt que d'une fraction de son montant, égale au taux d'imposition de l'entreprise : payer 1 000 € de plus pour pouvoir les déduire reste une perte. Et pour un micro-entrepreneur, rien n'est déductible dans les deux cas. Comparez donc le coût total sur la durée du contrat, pas l'avantage fiscal.",
  },
];

export function buildSiteTaxJsonLd() {
  const pageUrl = `${SITE_URL}${SITE_TAX_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(SITE_TAX_PATH, "Site internet : charge ou amortissement, et quelle TVA ?"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Site internet : charge ou immobilisation ?",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: siteTaxFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export const WEBSITE_AID_PATH = "/aide-subvention-creation-site-internet";

/* Les 9 questions/réponses affichées sur WebsiteAidPage.jsx, reprises mot pour
   mot dans le JSON-LD FAQPage. Page ajoutée le 2026-12-09 (question réelle
   « aide / subvention création site internet » : SERP occupée par des blogs
   d'agences qui se contredisent, aucune page qui lit les règlements locaux).
   Faits vérifiés le 2026-12-09 à la source primaire :
   - auvergnerhonealpes.fr, fiche « [Région Commerce et Artisanat] Financer
     l'investissement de mon point de vente » : TPE (CA ≤ 2 M€, < 10 salariés),
     20 % des dépenses éligibles comprises entre 10 000 et 50 000 € HT,
     investissements amortissables « liés au numérique » (entre autres), hors
     location/crédit-bail/leasing, communes < 100 000 hab., cofinancement EPCI
     ou commune ≥ 10 % obligatoire, aucune dépense engagée (devis signé…)
     avant le dépôt sur le Portail des aides.
   - Annemasse Agglo, règlement « Aide aux entreprises de proximité avec point
     de vente » (délibération CC_2024_0150 du 27/11/2024) : 12 communes,
     dépenses « liées au numérique (équipements informatiques/numériques et
     sites marchands) », 25 % de 20 000 € HT max = 5 000 €, plancher 5 000 €
     HT, complément régional à partir de 10 000 € HT, lettre d'intention avant
     toute signature de devis, une fois par 3 ans, versement sur factures
     acquittées, jusqu'à épuisement des enveloppes annuelles, leasing exclu.
   - Annemasse Agglo, délibération CC_2025_0088 du 18/06/2025 : avance
     remboursable « (Re)bond centre-ville » (prêt à taux nul, centre-ville
     élargi d'Annemasse, 25 000 € / 10 000 € max, communication possible).
   - Chèque France Num 500 € (décret n° 2021-69 du 27 janvier 2021) : dépôt
     clos le 31 juillet 2021.
   Ajout du 2026-12-13 (Q4), relu à la source primaire le jour même : Ville de
   Rumilly, règlement « Aide au développement des entreprises du commerce, de
   l'artisanat et des services avec point de vente » (dernière modification
   par délibération du 12/12/2024, PDF « …prolongation-jusquau-31-12-26-vf »
   lié depuis mairie-rumilly74.fr/demarche/aide-au-developpement-des-commerces-
   et-artisans-du-centre-ville/) : 0 à 49 salariés, CA ≤ 1 M€, point de vente
   < 400 m² ; « création de sites internet marchands » éligible ; plancher
   5 000 € HT, plafond 50 000 € HT ; 30 % secteur « prioritaire 1 », 10 %
   « prioritaire 2 » ; cofinancement de l'aide régionale (20 %) ; exclus :
   professions libérales, agences immobilières, artisans du BTP « y compris
   avec un point de vente/showroom » ; maintenance et leasing exclus ; la
   réception de la lettre d'intention ouvre l'éligibilité ; montants fixés
   pour les années 2020 à 2026 (reconduction 2027 à vérifier en janvier).
   Ajout du 2026-12-15 (Q5), relu à la source primaire le jour même :
   - Communauté de communes Pays du Mont-Blanc (CCPMB), « Solution Région —
     Aide au développement des entreprises du commerce, de l'artisanat et des
     services avec point de vente », règlement présenté au conseil
     communautaire du 26/11/2025 (DEL2025_114, reçu en préfecture le
     28/11/2025, ccpmb.fr/uploads/2025/12/REGLEMENT_ATTRIBUTION.pdf) :
     dispositif « prévu jusqu'au 31 décembre 2026 » ; centres-villes et
     bourgs-centres des 10 communes (Combloux, Les Contamines-Montjoie,
     Cordon, Demi-Quartier, Domancy, Megève, Passy, Praz-sur-Arly,
     Saint-Gervais, Sallanches) ; 0 à 10 salariés inclus, CA ≤ 2 M€ HT,
     point de vente < 150 m² ; « investissements liés au numérique :
     équipements informatiques/numériques et sites marchands » éligibles ;
     exclus : « l'étude préalable à la réalisation d'un site internet, ainsi
     que sa mise à jour/maintenance/évolution », leasing, professions
     libérales, agences immobilières, artisans du BTP « y compris avec un
     point de vente/showroom » ; plancher 10 000 € HT, plafond 50 000 € HT ;
     CCPMB 10 % + Région 20 % = 30 % max ; part CCPMB maintenue si la Région
     refuse ; lettre d'intention + dossier Région, la date d'accusé de
     réception de la Région vaut début des travaux.
   - Communauté de communes de la Vallée de Chamonix-Mont-Blanc (CCVCMB),
     règlement ECOPROX 2024-2026 (modifié par délibération n° 2026.00013 du
     05/02/2026) : Chamonix, Les Houches, Servoz, Vallorcine ; « prendra fin
     au 31/12/2026 » ; « équipements informatiques et numériques » éligibles
     mais « Les sites internet marchands » dans la liste des dépenses NON
     éligibles ; seuil 1 000 € HT, 15 % (+5 % bonus), aide plafonnée à
     10 000 €.
   Le site Kota (dès 790 € / 1 290 €) est sous les deux planchers : la page le
   dit au lieu de laisser croire à une aide. Aucune pratique propre au studio
   affirmée au-delà des prix publiés.
   Mise à jour du 2027-01-01, sources primaires lues le jour même :
   - Région, règlement révisé (annexe 3, CP du 29/05/2026, PDF media/221 lié
     depuis la fiche) : « équipements informatiques/numériques et sites
     marchands » éligibles ; 20 % de 10 000 à 50 000 € HT ; buralistes et
     pharmacies 50 % de 4 000 à 20 000 € HT ; < 10 salariés, CA < 2 M€ ;
     communes < 100 000 hab. ou QPV ; création d'entreprise : démarrage
     possible jusqu'à 3 mois avant le dépôt.
   - Rumilly, délibération 2026-10-15 du 05/11/2026 (scan) : dispositif
     renouvelé pour 2027 et 2028, sous réserve des crédits aux budgets ;
     délibération 2026-10-16 du même jour : 6 682,62 € (30 %) pour une mercerie,
     projet de 22 275,40 € HT avec e-commerce. Entreprise non nommée exprès.
   - CCPMB, règlement présenté le 23/09/2026 (2026.ccpmb.fr) : valable jusqu'au
     31/12/2027, effectif « inférieur à 10 » (était « 10 inclus »), le reste
     inchangé.
   - ECOPROX : fin au 31/12/2026, rien à l'ordre du jour du conseil du 16/12.
   - Annemasse : règlement 2024 toujours en ligne, effectif jusqu'à épuisement
     des enveloppes annuelles ; (Re)bond demandable jusqu'au 30/06/2027. */
export const websiteAidFaqs = [
  {
    q: "Existe-t-il une aide pour faire créer son site internet en 2027 ?",
    a: "Pas d'aide nationale ouverte à toutes les entreprises : le chèque France Num de 500 €, créé par le décret du 27 janvier 2021, ne reçoit plus de demandes depuis le 31 juillet 2021. En Auvergne-Rhône-Alpes, c'est possible dans un cas précis : une très petite entreprise du commerce ou de l'artisanat, avec un point de vente, qui crée un site marchand et dont la commune ou l'intercommunalité cofinance le projet. En Haute-Savoie, nous avons trouvé un règlement valable en 2027 à Annemasse Agglo, à Rumilly et dans le Pays du Mont-Blanc. Pour la plupart des indépendants sans boutique, il n'existe pas de subvention dédiée au site.",
  },
  {
    q: "Quelle aide de la Région Auvergne-Rhône-Alpes peut financer un site internet ?",
    a: "C'est l'aide « Financer l'investissement de mon point de vente ». Son règlement, révisé le 29 mai 2026, cite les « sites marchands » parmi les dépenses éligibles : un site qui vend en ligne peut donc entrer dans le dossier, un simple site de présentation n'y est pas cité. La Région finance 20 % des dépenses, entre 10 000 et 50 000 € HT, soit une aide de 2 000 à 10 000 €. Elle vise les entreprises de moins de 10 salariés et de moins de 2 millions d'euros de chiffre d'affaires, dans une commune de moins de 100 000 habitants ou, dans les villes plus grandes comme Lyon, dans un quartier prioritaire. Les buralistes et les pharmacies ont un régime plus favorable : 50 % des dépenses, à partir de 4 000 € HT. Un cofinancement local d'au moins 10 % est obligatoire, sauf pour les points relais La Poste.",
  },
  {
    q: "Quelle aide existe à Annemasse et dans son agglomération ?",
    a: "Annemasse Agglo complète l'aide régionale pour les commerces et artisans avec point de vente installés dans l'une de ses 12 communes (Ambilly, Annemasse, Bonne, Cranves-Sales, Étrembières, Gaillard, Juvigny, Lucinges, Machilly, Saint-Cergues, Vétraz-Monthoux, Ville-la-Grand). Son règlement de novembre 2024, toujours publié par l'agglomération au 1er janvier 2027, cite expressément les « sites marchands » parmi les dépenses éligibles. L'aide couvre 25 % des dépenses, plafonnées à 20 000 € HT, soit 5 000 € au maximum, avec un minimum de 5 000 € HT de dépenses ; la Région peut s'y ajouter à partir de 10 000 € HT. Elle n'a pas de date de fin, mais s'arrête chaque année quand l'enveloppe est épuisée. Une avance remboursable à taux zéro, « (Re)bond centre-ville », vise aussi les commerces du centre-ville d'Annemasse : elle peut être demandée jusqu'au 30 juin 2027, dans la limite des crédits.",
  },
  {
    q: "Quelle aide existe à Rumilly pour un site internet marchand ?",
    a: "La Ville de Rumilly a reconduit son aide aux commerces pour 2027 et 2028, par un vote du conseil municipal du 5 novembre 2026. Les sommes restent à inscrire au budget de chaque année : demandez à la mairie si les crédits 2027 sont ouverts. Le règlement publié cite la « création de sites internet marchands » parmi les dépenses éligibles. L'aide couvre 30 % des dépenses dans le secteur « prioritaire 1 » de la Ville et 10 % dans le secteur « prioritaire 2 », pour un projet compris entre 5 000 et 50 000 € HT ; l'aide de la Région (20 %) peut s'y ajouter si vous y êtes éligible. Exemple réel, voté le même jour : une mercerie du centre a obtenu 6 682,62 € pour un projet de 22 275,40 € HT qui comprend le réaménagement du local, la devanture et la vente en ligne avec retrait en boutique. L'aide vise les entreprises de moins de 50 salariés, au chiffre d'affaires d'un million d'euros au plus, avec un point de vente de moins de 400 m².",
  },
  {
    q: "Quelle aide existe à Sallanches, Megève ou Chamonix pour un site internet ?",
    a: "À Sallanches et Megève, oui, pour un site marchand ; à Chamonix, non. La Communauté de communes Pays du Mont-Blanc (Combloux, Les Contamines-Montjoie, Cordon, Demi-Quartier, Domancy, Megève, Passy, Praz-sur-Arly, Saint-Gervais, Sallanches) a un nouveau règlement, présenté le 23 septembre 2026 et valable jusqu'au 31 décembre 2027. Il cite les « sites marchands » parmi les dépenses éligibles pour les commerces et artisans avec point de vente en centre-ville ou centre-bourg : 10 % des dépenses, auxquels la Région peut ajouter 20 %, pour un projet compris entre 10 000 et 50 000 € HT, dans une entreprise de moins de 10 salariés avec un point de vente de moins de 150 m². L'étude préalable et la maintenance du site sont exclues. Dans la vallée de Chamonix (Chamonix, Les Houches, Servoz, Vallorcine), le règlement de l'aide ECOPROX excluait les sites internet marchands et a pris fin le 31 décembre 2026 : au 1er janvier 2027, nous n'avons pas trouvé de nouveau règlement publié.",
  },
  {
    q: "Un site à 790 € ou 1 290 € peut-il être subventionné ?",
    a: "Pas seul : un site Kota Studio, à partir de 790 € pour une landing page et de 1 290 € pour un site sur-mesure, reste sous les montants minimum de dépenses (5 000 € HT pour Annemasse Agglo et pour la Ville de Rumilly, 10 000 € HT pour la Région dans le cas général et pour le Pays du Mont-Blanc). Ces règlements citent en plus les « sites marchands », pas les sites de présentation. C'est donc une boutique en ligne, chez nous sur devis, qui peut entrer dans un dossier plus large, avec la rénovation de votre vitrine ou l'équipement de votre boutique, si le service instructeur accepte la dépense. Pour un indépendant sans point de vente, le site reste à financer sur fonds propres : c'est aussi pour cela que nos prix sont publiés.",
  },
  {
    q: "Qui est exclu de ces aides ?",
    a: "Ces dispositifs ne financent que des entreprises avec un point de vente qui accueille la clientèle. Le règlement de la Région exclut les professions libérales, les agences immobilières, la restauration rapide, les hébergements touristiques et les artisans du BTP, même avec un showroom. Ceux de Rumilly et du Pays du Mont-Blanc excluent aussi les professions libérales, les agences immobilières et les artisans du BTP. Celui d'Annemasse Agglo exclut notamment les professions libérales, les agences immobilières, les auto-écoles, la restauration rapide, les commerçants non sédentaires et l'artisanat de production sans point de vente. Les dépenses payées en crédit-bail, en leasing ou en location longue durée ne sont jamais éligibles : un site loué par abonnement ne peut donc pas être subventionné.",
  },
  {
    q: "Faut-il demander l'aide avant de signer le devis du site ?",
    a: "Oui, c'est la règle qui fait perdre le plus facilement une aide. La Région refuse en principe toute dépense engagée avant le dépôt de la demande : un devis signé, un bon de commande ou une prestation commencée rend la dépense inéligible. Seule souplesse prévue par son règlement : une entreprise qui vient d'être créée peut avoir démarré jusqu'à trois mois avant le dépôt. À Annemasse Agglo comme à Rumilly, c'est la réception de la lettre d'intention qui ouvre l'éligibilité ; dans le Pays du Mont-Blanc, c'est la date de l'accusé de réception de la Région. Demandez donc des devis, déposez le dossier, attendez l'accusé de réception, puis seulement signez.",
  },
  {
    q: "Et à Saint-Julien-en-Genevois, Annecy ou Thonon ?",
    a: "L'aide régionale exige qu'une commune ou une intercommunalité finance au moins 10 % des dépenses : tout dépend donc de votre territoire. Au 1er janvier 2027, nous n'avons pas trouvé de règlement d'aide publié par la Communauté de communes du Genevois, dont dépend Saint-Julien. Avant de lancer le projet, appelez le service développement économique de votre intercommunalité (Communauté de communes du Genevois, Grand Annecy, Thonon Agglomération…) : c'est lui qui sait si le cofinancement existe chez vous.",
  },
];

/* Les 5 étapes affichées sous la Q8 (« Faut-il demander l'aide avant de signer
   le devis ? »), reprises mot pour mot dans le HowTo. */
export const websiteAidSteps = [
  { name: "Vérifier son éligibilité", text: "Appelez le service économique de votre intercommunalité : point de vente, effectif, chiffre d'affaires, commune, nature des dépenses." },
  { name: "Demander des devis sans les signer", text: "Faites établir les devis du site et des autres investissements, sans les signer : ils serviront au dossier." },
  { name: "Déposer la demande", text: "Lettre d'intention à l'agglomération et dossier sur le Portail des aides de la Région, avec les devis, les bilans et le Kbis." },
  { name: "Attendre l'accusé de réception", text: "C'est sa date qui ouvre l'éligibilité des dépenses, mais il ne garantit pas encore l'aide." },
  { name: "Réaliser puis envoyer les factures acquittées", text: "La subvention est versée après les travaux, sur présentation des factures payées et conformes aux devis." },
];

export function buildWebsiteAidJsonLd() {
  const pageUrl = `${SITE_URL}${WEBSITE_AID_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildArticleNode(WEBSITE_AID_PATH, "Aide et subvention pour créer son site internet en 2027"),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Aide et subvention pour créer son site", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: websiteAidFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "HowTo",
        name: "Demander une aide pour financer son site internet en Auvergne-Rhône-Alpes",
        step: websiteAidSteps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
    ],
  };
}

/* ============================================================================
   Dates des pages de fond (ajout 2026-11-26). `updated` est la SEULE source de
   la date « Dernière mise à jour » affichée sur chaque guide (les pages
   l'importent) ET du `dateModified` du JSON-LD : aucun écart possible entre le
   visible et le balisage. `published` = date de première mise en ligne,
   relevée dans SEO-JOURNAL.md (l'historique git a été repris lors de la
   refonte du 07/10/2026). Règle : ne changer `updated` que si le contenu
   change vraiment (même règle que la date visible et le lastmod du sitemap).
   ============================================================================ */
export const GUIDE_DATES = {
  [PRICING_GUIDE_PATH]: { published: "2026-09-10", updated: "10 septembre 2026" },
  [AGENCY_GUIDE_PATH]: { published: "2026-09-24", updated: "11 décembre 2026" },
  [REFONTE_SIGNS_PATH]: { published: "2026-09-27", updated: "27 septembre 2026" },
  [CUSTOM_VS_CMS_PATH]: { published: "2026-09-29", updated: "29 septembre 2026" },
  [SITE_PAGES_PATH]: { published: "2026-09-30", updated: "30 septembre 2026" },
  [AI_VISIBILITY_PATH]: { published: "2026-10-01", updated: "28 décembre 2026" },
  [DOMAIN_OWNERSHIP_PATH]: { published: "2026-10-02", updated: "2 octobre 2026" },
  [SOCIAL_VS_SITE_PATH]: { published: "2026-10-05", updated: "5 octobre 2026" },
  [ARTISAN_SITE_PATH]: { published: "2026-11-17", updated: "17 novembre 2026" },
  [PREPARE_SITE_PATH]: { published: "2026-11-25", updated: "25 novembre 2026" },
  [GOOGLE_DELAY_PATH]: { published: "2026-11-28", updated: "28 novembre 2026" },
  [RENT_OR_BUY_PATH]: { published: "2026-12-02", updated: "2 décembre 2026" },
  [LEGAL_NOTICE_PATH]: { published: "2026-12-04", updated: "4 décembre 2026" },
  [WEBSITE_AID_PATH]: { published: "2026-12-09", updated: "1er janvier 2027" },
  [ACCESSIBILITY_PATH]: { published: "2026-12-17", updated: "17 décembre 2026" },
  [SITE_TAX_PATH]: { published: "2026-12-19", updated: "19 décembre 2026" },
};

/* Première mise en ligne des pages villes/zones (SEO-JOURNAL.md). La date de
   mise à jour vient de `city.updatedAt` (cities.js), déjà affichée sur la page. */
const CITY_PUBLISHED = {
  "creation-site-internet-saint-julien-en-genevois": "2026-09-07",
  "creation-site-internet-annecy": "2026-09-09",
  "agence-web-annemasse": "2026-09-14",
  "agence-web-lyon": "2026-09-16",
  "creation-refonte-site-internet-haute-savoie": "2026-09-20",
  "creation-site-internet-thonon-les-bains": "2026-11-18",
  "creation-site-internet-pays-de-gex": "2026-11-20",
  "creation-site-internet-cluses": "2026-11-24",
  "creation-site-internet-chambery": "2026-11-29",
  "creation-site-internet-la-roche-sur-foron": "2026-12-07",
  "creation-site-internet-rumilly": "2026-12-12",
};

const FR_MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/* « 7 septembre 2026 » / « 1er octobre 2026 » → « 2026-09-07 ». Lève une
   erreur (donc casse le build) si le format change : mieux qu'une date fausse
   dans le balisage. */
export function frDateToIso(fr) {
  const m = /^(\d{1,2})(?:er)? (\S+) (\d{4})$/.exec(String(fr).trim());
  const month = m ? FR_MONTHS.indexOf(m[2].toLowerCase()) : -1;
  if (!m || month < 0) throw new Error(`Date française non reconnue : « ${fr} »`);
  return `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

const ORGANISATION_REF = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organisation`,
  name: "Kota Studio",
  url: `${SITE_URL}/`,
};

function buildArticleNode(path, headline) {
  const dates = GUIDE_DATES[path];
  const pageUrl = `${SITE_URL}${path}`;
  return {
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    headline,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    inLanguage: "fr-FR",
    datePublished: dates.published,
    dateModified: frDateToIso(dates.updated),
    author: ORGANISATION_REF,
    publisher: ORGANISATION_REF,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

function buildCityWebPageNode(city) {
  const pageUrl = `${SITE_URL}/${city.slug}`;
  const node = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: city.h1,
    url: pageUrl,
    inLanguage: "fr-FR",
    dateModified: frDateToIso(city.updatedAt),
    publisher: ORGANISATION_REF,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
  if (CITY_PUBLISHED[city.slug]) node.datePublished = CITY_PUBLISHED[city.slug];
  return node;
}
