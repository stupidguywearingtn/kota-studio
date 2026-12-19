/* ============================================================================
   Post-build : génère un dist/<route>/index.html par route avec un <head>
   corrigé (title, meta description, canonical, OG, Twitter) dans le HTML
   BRUT (non-JS).

   Pourquoi : le site est une SPA React sans SSR. Le dist/index.html unique
   sert de fallback pour toutes les routes (vercel.json rewrites), donc le
   <link rel="canonical"> brut vaut "https://kotastudio.fr/" (l'accueil)
   pour N'IMPORTE QUELLE URL — y compris les pages ville et projet. Ce
   canonical n'est corrigé qu'au runtime (useEffect côté client), donc :
   - tout crawler qui n'exécute pas le JS (GPTBot, PerplexityBot, ClaudeBot,
     et la première passe non-rendue de Googlebot) voit un canonical qui dit
     explicitement "cette page = l'accueil", ce qui peut empêcher son
     indexation propre.
   - les pages projet (ProjectPage.jsx) ne corrigeaient même pas le
     canonical côté client avant ce script (bug corrigé au passage).

   Ce script ne fait PAS de prerendering complet (pas de Playwright/Chromium,
   donc aucun risque de casser le build Vercel) : il ne réécrit que le
   <head> du même dist/index.html, en gardant le même <div id="root"> et les
   mêmes <script> — le SPA s'hydrate ensuite normalement. Vercel sert un
   fichier statique existant dans outputDirectory avant d'appliquer les
   rewrites de vercel.json, donc dist/<route>/index.html prend le dessus sur
   le fallback SPA pour cette route exacte.

   Depuis le 2026-09-17, ce script injecte aussi dans ce même <head> le
   JSON-LD par page (Service/BreadcrumbList/FAQPage pour les villes,
   BreadcrumbList/FAQPage/HowTo pour la page prix), jusqu'ici posé uniquement
   côté client (useEffect, donc invisible pour GPTBot/ClaudeBot/PerplexityBot
   qui n'exécutent pas le JS). Les fonctions de construction du JSON-LD
   (src/lib/jsonld.js) sont partagées avec le code client : mêmes objets des
   deux côtés, aucun risque d'écart entre le schema vu par un crawler sans JS
   et celui vu par un navigateur après hydratation.
   ============================================================================ */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { cities } from "../src/data/cities.js";
import { projects, isProjectPlaceholder } from "../src/data/content.js";
import {
  buildCityJsonLd,
  buildPricingGuideJsonLd,
  buildAgencyGuideJsonLd,
  buildRefonteSignsJsonLd,
  buildCustomVsCmsJsonLd,
  buildSitePagesJsonLd,
  buildDomainOwnershipJsonLd,
  buildSocialVsSiteJsonLd,
  buildArtisanSiteJsonLd,
  buildPrepareSiteJsonLd,
  buildGoogleDelayJsonLd,
  buildRentOrBuyJsonLd,
  buildLegalNoticeJsonLd,
  buildAccessibilityJsonLd,
  buildSiteTaxJsonLd,
  buildWebsiteAidJsonLd,
  buildAiVisibilityJsonLd,
  buildProjectJsonLd,
  PAGE_SCHEMA_ATTR,
} from "../src/lib/jsonld.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const SITE_URL = "https://kotastudio.fr";

const template = readFileSync(path.join(distDir, "index.html"), "utf-8");

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
function escapeText(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderHead(html, { title, description, url }) {
  const t = escapeText(title);
  const d = escapeAttr(description);
  const u = escapeAttr(url);
  let out = html;
  out = out.replace(/<title>.*?<\/title>/, () => `<title>${t}</title>`);
  out = out.replace(
    /<meta name="description" content=".*?" \/>/,
    () => `<meta name="description" content="${d}" />`
  );
  out = out.replace(
    /<link rel="canonical" href=".*?" \/>/,
    () => `<link rel="canonical" href="${u}" />`
  );
  out = out.replace(
    /<meta property="og:title" content=".*?" \/>/,
    () => `<meta property="og:title" content="${t}" />`
  );
  out = out.replace(
    /<meta property="og:description" content=".*?" \/>/,
    () => `<meta property="og:description" content="${d}" />`
  );
  out = out.replace(
    /<meta property="og:url" content=".*?" \/>/,
    () => `<meta property="og:url" content="${u}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content=".*?" \/>/,
    () => `<meta name="twitter:title" content="${t}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content=".*?" \/>/,
    () => `<meta name="twitter:description" content="${d}" />`
  );
  return out;
}

/* Échappe le JSON sérialisé avant de l'injecter dans un <script> HTML brut :
   neutralise toute séquence "</script" qui casserait la balise (aucune des
   données actuelles n'en contient, mais un contenu futur pourrait). Pratique
   standard (ex. Next.js fait la même chose pour son JSON-LD injecté côté
   serveur). */
function escapeForInlineScript(json) {
  return json.replace(/</g, "\\u003c");
}

function injectSchema(html, schemaId, jsonLdObject) {
  const json = escapeForInlineScript(JSON.stringify(jsonLdObject));
  const scriptTag = `<script type="application/ld+json" ${PAGE_SCHEMA_ATTR}="${schemaId}">${json}</script>\n  </head>`;
  return html.replace("</head>", scriptTag);
}

function writeRoute(routePath, { title, description, schemaId, jsonLd, noindex = false }) {
  const url = `${SITE_URL}${routePath}`;
  let html = renderHead(template, { title, description, url });
  if (noindex) {
    const before = html;
    html = html.replace(
      /(<meta name="description" content=".*?" \/>)/,
      (m) => `${m}\n    <meta name="robots" content="noindex, follow" />`
    );
    if (html === before) throw new Error(`noindex : meta description introuvable pour ${routePath}`);
  }
  if (jsonLd) html = injectSchema(html, schemaId, jsonLd);
  const dir = path.join(distDir, routePath.replace(/^\//, ""));
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "index.html"), html);
  console.log(`  ${routePath} -> ${title}${jsonLd ? " (+ JSON-LD)" : ""}${noindex ? " [noindex]" : ""}`);
}

console.log("Génération des <head> statiques par route (title/description/canonical/OG/JSON-LD)...");

for (const city of cities) {
  writeRoute(`/${city.slug}`, {
    title: city.metaTitle,
    description: city.metaDescription,
    schemaId: `city:${city.slug}`,
    jsonLd: buildCityJsonLd(city),
  });
}

for (const project of projects) {
  writeRoute(`/projets/${project.slug}`, {
    title: `${project.name} — ${project.type} | Réalisation Kota Studio`,
    description: `${project.name} (${project.sector}) : ${project.pitch} Étude de cas Kota Studio.`.slice(0, 300),
    schemaId: `project:${project.slug}`,
    jsonLd: buildProjectJsonLd(project),
    noindex: isProjectPlaceholder(project),
  });
}

writeRoute("/combien-coute-un-site-internet", {
  title: "Combien coûte un site internet ? Prix, délais, inclus | Kota Studio",
  description:
    "Prix réels d'un site internet chez Kota Studio : landing page à partir de 790 €, site sur-mesure à partir de 1 290 €. Délai de 14 jours, ce qui est inclus, ce qui est en option.",
  schemaId: "pricing-guide",
  jsonLd: buildPricingGuideJsonLd(),
});

writeRoute("/comment-choisir-une-agence-web", {
  title: "Comment choisir une agence de création de site internet ? | Kota Studio",
  description:
    "Les critères concrets pour choisir une agence web (prix, délai, interlocuteur, signaux d'alerte) et les 5 questions à poser avant de signer, en Haute-Savoie ou ailleurs.",
  schemaId: "agency-guide",
  jsonLd: buildAgencyGuideJsonLd(),
});

writeRoute("/quand-refaire-son-site-internet", {
  title: "Quand refaire son site internet ? Les signes d'une refonte | Kota Studio",
  description:
    "Les 6 signes qui indiquent qu'une refonte est nécessaire, la différence avec une simple mise à jour, et comment se passe une refonte chez Kota Studio (prix, délai, référencement).",
  schemaId: "refonte-signs",
  jsonLd: buildRefonteSignsJsonLd(),
});

writeRoute("/site-sur-mesure-ou-wordpress-wix", {
  title: "Site sur-mesure ou WordPress / Wix : que choisir ? | Kota Studio",
  description:
    "Site sur-mesure ou WordPress / Wix : différences, budget, référencement, autonomie. Quand un modèle suffit, quand le sur-mesure vaut le coup, et ce que propose Kota Studio.",
  schemaId: "custom-vs-cms",
  jsonLd: buildCustomVsCmsJsonLd(),
});

writeRoute("/quelles-pages-pour-un-site-vitrine", {
  title: "Quelles pages pour un site vitrine ? Combien et lesquelles | Kota Studio",
  description:
    "Quelles pages prévoir sur un site vitrine, combien en faut-il, quand une landing page suffit et comment Kota Studio définit l'arborescence de votre site.",
  schemaId: "site-pages",
  jsonLd: buildSitePagesJsonLd(),
});

writeRoute("/nom-de-domaine-et-propriete-du-site", {
  title: "Qui est propriétaire de mon site et de mon nom de domaine ? | Kota Studio",
  description:
    "Nom de domaine, hébergement, code et design : qui est propriétaire de quoi quand une agence crée votre site, et les questions à poser avant de signer.",
  schemaId: "domain-ownership",
  jsonLd: buildDomainOwnershipJsonLd(),
});

writeRoute("/site-internet-ou-reseaux-sociaux", {
  title: "Site internet ou réseaux sociaux : faut-il les deux ? | Kota Studio",
  description:
    "TikTok, Instagram ou site internet : ce que chacun apporte, ce que la fiche Google Business ne remplace pas, et par où commencer quand on est un commerce ou un indépendant local.",
  schemaId: "social-vs-site",
  jsonLd: buildSocialVsSiteJsonLd(),
});

writeRoute("/apparaitre-dans-chatgpt-et-ia-site-local", {
  title: "Apparaître dans ChatGPT et les IA quand on a un site local | Kota Studio",
  description:
    "Comment apparaître dans ChatGPT et les AI Overviews de Google : ce que disent Google et OpenAI, ce qui rend une page citable et ce que Kota Studio applique sur son site.",
  schemaId: "ai-visibility",
  jsonLd: buildAiVisibilityJsonLd(),
});

writeRoute("/creation-site-internet-artisan", {
  title: "Site internet pour artisan : contenu, prix et délai | Kota Studio",
  description:
    "Site internet pour artisan : ce qu'il doit contenir, landing page ou site complet, prix (dès 790 €), délai de 14 jours et comment être trouvé sur Google et par les IA dans sa zone.",
  schemaId: "artisan-site",
  jsonLd: buildArtisanSiteJsonLd(),
});

writeRoute("/que-preparer-avant-de-creer-son-site-internet", {
  title: "Que préparer avant de faire créer son site internet ? | Kota Studio",
  description:
    "Ce qu'il faut préparer avant de faire créer son site : infos pour le devis, éléments à fournir, domaine, cahier des charges, ce qui retarde un projet et budget réel.",
  schemaId: "prepare-site",
  jsonLd: buildPrepareSiteJsonLd(),
});

writeRoute("/combien-de-temps-pour-apparaitre-sur-google", {
  title: "Combien de temps pour apparaître sur Google ? | Kota Studio",
  description:
    "Délai réel pour qu'un nouveau site apparaisse sur Google, indexation ou classement, comment l'accélérer, Google Maps, ChatGPT et AI Overviews : ce que dit Google, sans promesse.",
  schemaId: "google-delay",
  jsonLd: buildGoogleDelayJsonLd(),
});

writeRoute("/site-internet-location-ou-achat", {
  title: "Site internet en location ou acheté : que choisir ? | Kota Studio",
  description:
    "Site internet en location (abonnement, location financière) ou acheté : coût total, propriété, résiliation, droit de rétractation des petits professionnels et questions à poser avant de signer.",
  schemaId: "rent-or-buy",
  jsonLd: buildRentOrBuyJsonLd(),
});

writeRoute("/mentions-legales-obligatoires-site-internet", {
  title: "Mentions légales obligatoires d'un site internet pro | Kota Studio",
  description:
    "Mentions légales obligatoires d'un site professionnel en 2026 : entrepreneur individuel, société, hébergeur, cookies, CGV, sanctions. Textes vérifiés sur Légifrance, à jour de la loi SREN.",
  schemaId: "legal-notice",
  jsonLd: buildLegalNoticeJsonLd(),
});

writeRoute("/accessibilite-site-internet-obligatoire", {
  title: "Accessibilité d'un site internet : obligatoire pour une TPE ? | Kota Studio",
  description:
    "Loi accessibilité 2025 : site vitrine, boutique en ligne, exemption des microentreprises (moins de 10 salariés, 2 M€), sanctions, jugement Carrefour de juin 2026, widgets. Textes officiels vérifiés.",
  schemaId: "accessibility",
  jsonLd: buildAccessibilityJsonLd(),
});

writeRoute("/site-internet-charge-ou-immobilisation", {
  title: "Site internet : charge, amortissement ou TVA ? | Kota Studio",
  description:
    "Achat d'un site internet : charge ou immobilisation, durée d'amortissement, TVA récupérable ou non, cas du micro-entrepreneur, hébergement et maintenance. Vérifié au BOFiP et sur impots.gouv.fr (2026).",
  schemaId: "site-tax",
  jsonLd: buildSiteTaxJsonLd(),
});

writeRoute("/aide-subvention-creation-site-internet", {
  title: "Aide et subvention pour créer son site internet en 2026 | Kota Studio",
  description:
    "Existe-t-il une aide pour créer son site internet en 2026 ? Aide de la Région Auvergne-Rhône-Alpes, règlements d'Annemasse Agglo et de Rumilly, montants minimum, exclusions, démarches : vérifié aux sources officielles.",
  schemaId: "website-aid",
  jsonLd: buildWebsiteAidJsonLd(),
});

writeRoute("/yanis", {
  title: "Yanis Ouammou — Communication, contenu viral & IA",
  description: "Portfolio de Yanis Ouammou : vidéos virales, idées de contenus et IA appliquée au marketing. Genève et Haute-Savoie.",
  schemaId: "yanis",
  jsonLd: null,
  noindex: true,
});

writeRoute("/projets-3d", {
  title: "Sites 3D et effets waouh : tous les projets | Kota Studio",
  description: "Sites 3D, vidéo et animations au scroll, filmés en vrai défilement : projets Kota Studio, Gen Z Web Developer et Wow Sites Club.",
});

writeRoute("/showroom", {
  title: "Showroom : tous nos sites 3D par métier | Kota Studio",
  description: "Concepts de sites 3D imaginés par Kota Studio pour chaque métier : concession, parfumerie, architecte, hôtel, institut. Chaque site est en ligne.",
  noindex: true,
});

writeRoute("/mentions-legales", {
  title: "Mentions légales | Kota Studio",
  description:
    "Mentions légales du site Kota Studio : éditeur, hébergement, propriété intellectuelle.",
});

writeRoute("/politique-de-confidentialite", {
  title: "Politique de confidentialité | Kota Studio",
  description:
    "Politique de confidentialité et RGPD de Kota Studio : données collectées, finalités, droits des utilisateurs.",
});

console.log("Terminé.");
