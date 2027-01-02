# SEO-JOURNAL.md — Kota Studio (kotastudio.fr)

Ce fichier est la SEULE mémoire du run SEO/GEO quotidien automatisé. Chaque run
commence par le lire en entier avant d'agir. Ne jamais refaire un chantier déjà
listé ici comme fait.

---

## ⚠️ À LIRE EN PREMIER — Refonte du 07/10/2026 (validée par Yanis)

Le site a été entièrement refait le 07/10/2026 et Yanis l'a validé. Ces points REMPLACENT les
consignes plus anciennes (y compris celles de la tâche planifiée qui parlent de fond crème,
de Bricolage, des « 9 sections » et du slider avant/après — tout ça n'existe plus) :

- DA « atelier » alignée sur Wow Sites Club : vert #1D4537 quadrillé, papier #F1F0EA, encre
  #141714, jaune #F1E25A, orange #FF6A3D ; titres Unbounded, texte Instrument Sans, mono
  JetBrains Mono, manuscrit Caveat. Ne pas y toucher.
- Accueil validé, ne pas restructurer : hero 3D (MacBook + iPhone, src/three/heroScene.js),
  formules Landing / Sur-mesure avec vidéos 3D, promesses courtes, réalisations avec liens vers
  les vrais sites, process en 5 étapes, « Tout est inclus », tarifs, contact (formulaire →
  WhatsApp), FAQ (JSON-LD FAQPage dans src/components/Faq.jsx), footer. AUCUN témoignage.
- NAP officiel (identique partout, fiche Google comprise) : Kota Studio, **13 avenue du Docteur
  Palluel**, 74160 Saint-Julien-en-Genevois (orthographe officielle validée par Yanis le 09/12/2026,
  commit `1561c11` : « avenue » et « Palluel » avec deux L — l'ancienne graphie « rue du Docteur
  Paluel » ne doit plus être écrite ni recherchée dans les contrôles) — 06 15 80 26 19 (+33 6 15 80 26 19), WhatsApp
  wa.me/33615802619. L'ancien 06 68 82 33 96 ne doit plus apparaître nulle part.
- HCE BTP a changé de domaine : https://www.hcetp.com (hcebtp.com redirige).
- Vocabulaire : Yanis refuse « site vitrine » dans ses textes (« site sur-mesure »), sauf comme
  mot-clé de page guide.
- **Search Console : VALIDÉE ET ACTIVE (vérifié dans l'outil le 22/12/2026, compte Google de Yanis).** Propriété
  « domaine » kotastudio.fr, sitemap envoyé le 07/10 (lu le 14/12, succès, 34 URL). **35 pages sont indexées**, 7 non
  indexées (3 en 404, 1 redirection, 2 explorées non indexées, 1 détectée). NE PLUS JAMAIS écrire « 0 page indexée »,
  « 15 semaines sans indexation » ou « il reste à valider Search Console » : c'était faux. `site:` via WebSearch ne
  mesure RIEN (outil américain) : ne plus l'utiliser comme indicateur d'indexation.
- **Données réelles au 22/12 (28 j vs 28 j avant)** : impressions 691 (339), clics 4 (5), position moyenne 26,1 (22,2).
  « création site internet saint julien en genevois » : 36 impressions, position 13 (8,9 avant) ; la page
  Saint-Julien 175 impressions, 11,4 (9) ; Pays de Gex 170 impressions, 29,1 ; « agence web annemasse » 40,2 ; accueil 18,8 (10,9).
  La baisse de la page Saint-Julien commence vers le 09/12, pendant la core update du 02 au 18/12.
- **Priorité qui en découle** : remonter les pages déjà vues par Google (Saint-Julien, puis Pays de Gex, Annemasse,
  accueil) avec du contenu propre à chaque ville, et les signaux hors site (avis Google, annuaires locaux). PLUS de
  nouvelle page ville ni de nouveau guide tant que ces pages ne remontent pas : 11 pages villes partagent des
  réponses quasi identiques, c'est un risque de pages satellites.
- Fiche Google mise à jour le 07/10 : nouveau numéro, chat WhatsApp, date de création juillet
  2021, « rendez-vous en ligne », « sur rendez-vous », 22 photos/vidéos, post « nouveau site ».
  Seul point manquant pour 100 % : une vraie photo de l'extérieur (Yanis doit la prendre).

## État des lieux

_(mis à jour à chaque run — reflète l'état réel constaté, pas des suppositions)_

**Au 2027-01-01 (vendredi — étape 5 non applicable) :**

- Prod : `main` distant = `c5e3199` avant run. `/`, guide aides, Rumilly, Chambéry, Annemasse, Lyon, page prix, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 31/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- **Nouveau : le guide aides sort dans WebSearch `extended`** sur 5 recherches d'aides locales faites aujourd'hui (Pays du Mont-Blanc, ECOPROX, Région, Annemasse Agglo, CC du Genevois), à côté des sites officiels. Ce ne sont pas des positions Google.
- Core update de janvier 2027 : pré-annoncée le 16/12, pas commencée (status.search.google.com/incidents.json).
- Chantier : échéances du 31/12 sur les aides (guide et page Rumilly). Voir « Chantiers faits ».

**Au 2026-12-31 (jeudi — étape 5 non applicable) :**

- Prod : `main` distant = `fda6405` avant run. `/`, Cluses, Rumilly, Lyon, Annemasse, Annecy, page prix, guide aides, sitemap, llms.txt, robots.txt en 200.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 30/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Core update de janvier 2027 : pré-annoncée le 16/12, pas commencée (status.search.google.com/incidents.json).
- Chantier : page Chambéry réécrite. Voir « Chantiers faits ».

**Au 2026-12-30 (mercredi — étape 5 non applicable) :**

- Prod : `main` distant = `105d3cb` avant run. `/`, Cluses, Thonon, Lyon, Saint-Julien, sitemap (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 29/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Core update de janvier 2027 : pré-annoncée le 16/12, pas commencée (status.search.google.com/incidents.json).
- Chantier : page Cluses réécrite. Voir « Chantiers faits ».

**Au 2026-12-29 (mardi — étape 5 non applicable) :**

- Prod : `main` distant = `4d158ed` avant run. `/`, Lyon, Annemasse, sitemap (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 28/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Core update de janvier 2027 : toujours « Information » (status.search.google.com), pas commencée.
- Chantier : page Thonon réécrite. Voir « Chantiers faits ».

**Au 2026-12-28 (lundi — recherche du lundi faite) :**

- Prod : `main` distant = `498cfc4` avant run. `/`, Lyon, Haute-Savoie, Saint-Julien, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 27/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Core update de janvier 2027 : toujours au stade « Information » (annonce du 16/12), pas commencée, donc pages modifiables.
- Chantier : page Lyon réécrite, et Q2 de la page IA corrigée. Voir « Chantiers faits ».

**Au 2026-12-27 (dimanche — étape 5 non applicable) :**

- Prod : `main` distant = `ec97f5b` avant run. `/`, Annecy, Lyon, sitemap (37 `<loc>`), llms.txt, robots.txt en 200.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 26/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Chantier : page Haute-Savoie réécrite. Voir « Chantiers faits ».

**Au 2026-12-26 (samedi — étape 5 non applicable) :**

- Prod : `main` distant = `3e91334` avant run. `/` (nouveau title du 25/12), Annemasse, Annecy, Lyon, Saint-Julien, Haute-Savoie, sitemap (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 25/12. Cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Chantier : page Annecy réécrite. Voir « Chantiers faits ».

**Au 2026-12-25 (vendredi — étape 5 non applicable) :**

- Prod : `main` distant = `2d5832e` avant run (= HEAD local). `/`, Annemasse, Lyon, Annecy, Pays de Gex, Saint-Julien, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » présent, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout, comme le 24/12. Rappel : cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Chantier : accueil (title, description, FAQ). Voir « Chantiers faits ».

**Au 2026-12-24 (jeudi — étape 5 non applicable) :**

- Prod : `main` distant = `552b0c2` avant run (= HEAD local). `/`, Annemasse, Pays de Gex, Saint-Julien, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www` → 308. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent.
- Positions (WebSearch, 7 requêtes, jamais la marque) : absent partout. Rappel : cet outil ne voit pas Google.fr ; la référence reste Search Console (22/12), non consultable depuis ce run.
- Concurrence Annemasse (mode `extended`) : 9 pages dédiées, voir « Chantiers faits ».

**Au 2026-12-23 (mercredi — étape 5 non applicable) :**

- Prod : `main` distant = `12fddd4` avant run (= HEAD local). `/`, Saint-Julien (version du 22/12 servie), Pays de Gex, Annemasse, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent.
- Positions (WebSearch, 7 requêtes) : absent partout, SERP inchangées. Rappel : cet outil ne voit pas Google.fr. La référence reste Search Console (22/12), non consultable depuis ce run.
- **Nouveau : WebSearch en mode `extended` renvoie de vraies pages d'agences**, pas seulement des annuaires. Il révèle une concurrence que le journal croyait inexistante, voir « Erreurs commises et corrigées ».
- Chantier : page Pays de Gex réécrite (priorité n° 2 fixée le 22/12). Voir « Chantiers faits ».

**Au 2026-12-22 (mardi — étape 5 non applicable) :**

- Prod : `main` distant = `eff462e` avant run (= HEAD local). `/`, page IA, Lyon, Annemasse, sitemap.xml (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. Aucun challenge Vercel sur ~10 requêtes.
- **DNS : TXT google-site-verification publié** (dns.google). Il l'est depuis le 11/11 ; voir « Erreurs commises et corrigées ».
- Positions (WebSearch, les 7 requêtes, jamais la marque) : **kotastudio.fr absent partout**, `site:kotastudio.fr` = 0 page. Détail dans l'historique. **Limite de la mesure** : WebSearch est un outil américain, pas Google.fr ; l'absence est un indice fort de non-indexation, pas une preuve. Seule Search Console tranchera.
- Audit technique des 39 pages pré-rendues : 1 H1 par page, titres uniques, `og:title` = title, canonical exact, 0 image sans `alt`, 0 lien interne cassé. Mobile (iPhone 13 simulé, réseau lent) : **CLS accueil 0,124** (seuil Google « bon » : 0,1), guides et villes ~0,035. Chantier : voir « Chantiers faits ».

**Au 2026-12-21 (lundi — recherche du lundi faite) :**

- Prod : `main` distant = `55a6fe9` avant run (`git ls-remote origin main` ; la ref locale `origin/main` était périmée à `69b5e8f` et le fetch combiné avec la branche claude échoue toujours → se fier à `ls-remote`). `/`, les 3 pages de l'item 45a, sitemap.xml (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. **Item 45a OK** (2 `href` vers le guide fiscal sur location/achat, artisan, que préparer). Googlebot, bingbot, OAI-SearchBot et PerplexityBot reçoivent tous 200 et le même HTML (34 724 o sur `/agence-web-lyon`), pas de `X-Robots-Tag`. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Lyon création site internet" (La Fabrique du Net ×6, Clutch YMHB, digitiz ×2, PagesJaunes, Codeur blog, tool-advisor, DesignRush Jalis, 118712 ×2, lucasfonseque Lyon) et "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, La Fabrique du Net **Wavyew** (nouveau, dès 990 €), PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (15 semaines).
- Recherche du lundi : core update de décembre **lancé le 02/12, terminé le 18/12** ; core update de **janvier 2027 pré-annoncé le 16/12** ; Business Hub inchangé ; deux études 2026 sur les sources citées par AI Mode / AI Overviews / ChatGPT pour le local (voir "Techniques apprises").
- Chantier : page IA, nouvelle Q5 sourcée sur ces études. Voir "Chantiers faits".

**Au 2026-12-20 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `69b5e8f` avant run (`git fetch origin main` seul, = HEAD local). `/`, guide fiscal, page prix, sitemap.xml (37 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. **Item 44a OK** (guide fiscal : FAQPage servi ; page prix : 2 `href` vers le guide). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×2, lucasfonseque, Aladom, Infomaniak partenaires, avis-verifies Local.fr ×4, IUT Annecy, Codeur, Mappy, Sortlist Webies) et "création site vitrine Haute-Savoie" (lucasfonseque ×3, 118712 ×8, Malt ×3, La Fabrique du Net Annecy/Chambéry, Sortlist Webies). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (15 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Chantier : maillage vers le guide fiscal (item 44b, 1 seul lien contextuel). Voir "Chantiers faits".

**Au 2026-12-19 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `c55f664` avant run (`git fetch origin main` seul, = HEAD local). `/`, choisir une agence, guide aides, page artisan, guide accessibilité, sitemap.xml (36 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404 ; en-têtes sans `X-Robots-Tag`, canonical propre. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. **Item 43a OK** (2 `href` vers le guide accessibilité sur les 3 pages). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×3, Wikipédia, Syane, magazine du Département, rfgenealogie) et "agence web Annemasse" (La Fabrique du Net Amadou Affo + Annecy, Gralon ×2, Aladom ×2, 118712 ×2, Sortlist Clickalpe ×2 / Michel Cheval, Infomaniak partenaires ×2, Codeur ×2, Malt, Incremys, France Travail ×2). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (15 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- **Audit accessibilité de kotastudio.fr lui-même** (piste 43b) : axe-core 4.10.2 (règles WCAG 2 A + AA) via Playwright iPhone 13 sur `vite preview`, **les 38 pages indexables + mentions légales + confidentialité : 0 violation automatique**. Restent « à vérifier manuellement » (incomplete) : `color-contrast` (texte sur fond texturé/dégradé, axe ne tranche pas) et `video-caption` sur l'accueil (vidéos de démonstration sans piste de sous-titres). Les tests automatiques ne couvrent qu'une partie des critères (clavier, ordre de focus, lecteur d'écran non testés). → **Aucun correctif technique justifié** ; chantier pris côté contenu.
- Chantier : nouveau guide fiscal « Site internet : charge ou amortissement, et quelle TVA ? ». Voir "Chantiers faits".

**Au 2026-12-18 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `1c23d83` avant run (`git fetch origin main` seul, = HEAD local). `/`, `/accessibilite-site-internet-obligatoire` (FAQPage servi), guide mentions légales (sert le lien vers le guide accessibilité), sitemap.xml (36 `<loc>`), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www` → 308 apex. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. **Item 42a OK.** Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web) et "freelance création site internet Genève" (Malt ×12, lucasfonseque Genève ×2, Infomaniak partenaires ×2 dont igeneve, Codeur ×2). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (15 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Chantier : maillage vers le guide accessibilité (item 42b, 1 seul lien contextuel). Voir "Chantiers faits".

**Au 2026-12-17 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `50181ef` avant run (`git fetch origin main` seul). **~30 commits depuis le run du 16/12** (Yanis + sessions Claude) : **`/showroom`** (galerie de concepts 3D, `noindex, follow`, hors sitemap) et **13 sites concepts statiques `/concepts/<slug>/`** (Maison Balancier, Nocturne, Lisière, Semelle Studio…) : tous en 200 avec `<meta name="robots" content="noindex">` → aucun risque d'indexation de faux commerces ; sitemap toujours 35 URLs avant ce run. `/`, Haute-Savoie, Pays de Gex, guide refonte, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www` → 308 apex. NAP accueil : `33615802619` ×3, « Palluel » ×1, ancien numéro absent. **Item 41a OK** (Haute-Savoie : `projets/magnum-securite` ×1 + « 16 décembre 2026 » ; Pays de Gex : `projets/imperium-hortis` ; guide refonte : `magnum-securite`). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site vitrine Haute-Savoie" (lucasfonseque ×3, Malt ×3, 118712 ×6, Codeur, La Fabrique du Net Annecy/Chambéry, Sortlist Webies) et "agence web Lyon création site internet" (La Fabrique du Net ×n, Clutch YMHB, digitiz ×2, PagesJaunes, Codeur blog, tool-advisor ×2, 118712, lucasfonseque Lyon). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14+ semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Question réelle non couverte : « accessibilité site internet obligatoire » (directive européenne applicable depuis le 28/06/2025, actualité 2026 : décret n° 2026-883 du 23/09/2026, référé Carrefour à Caen le 04/06/2026). SERP = éditeurs d'outils d'accessibilité, blogs, avocats, qui mélangent les régimes (50 000 € public vs 7 500 € commerce) ; aucun ne tranche simplement le cas du **site vitrine d'une TPE**. `grep -rli "accessibilit|RGAA|handicap" src/` : 0 contenu → pas de cannibalisation. Chantier : nouveau guide. Voir "Chantiers faits".

**Au 2026-12-16 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `dc52e01` avant run (`git fetch origin main` seul, = HEAD local). **7 commits depuis le run du 15/12** (Yanis + sessions Claude) : accueil refait (sites 3D dans le héros et la vitrine, « Résultats clients », PR #6), labo privé `/prive` (PR #5/#7) et **nouvelle page indexable `/projets-3d`** (galerie de 41 sites 3D : 20 designs de Gen Z Web Developer « reconstruits par Kota Studio », 18 Wow Sites Club, 3 Kota Studio), ajoutée au sitemap (35 URLs) mais pas à llms.txt. Vérifié en prod : `/`, `/projets-3d`, guide aides, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www` → 308 apex ; `/prive/` sert `X-Robots-Tag: noindex, nofollow, noarchive`. Accueil : 1 H1, canonical propre, JSON-LD complet (ProfessionalService, WebSite, 2 Service, OfferCatalog, FAQPage 8 Q/R) ; NAP `33615802619` ×2, « Palluel » ×1, ancien numéro absent. `/projets-3d` : pré-rendu, 1 H1, canonical propre, attributions honnêtes (« Design de Gen Z Web Developer, reconstruit par Kota Studio »). **Item 40a OK** (« Sallanches, Megève ou Chamonix » ×1, « 15 décembre 2026 » servi, `creation-site-internet-cluses` ×2). Rien de cassé par la refonte de l'accueil.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×2, lucasfonseque, Aladom, avis-verifies Local.fr ×5, Infomaniak partenaires, Codeur, Mappy, Sortlist Webies) et "agence web Annemasse" (La Fabrique du Net Amadou Affo, Gralon, Aladom, 118712 ×2, Sortlist Clickalpe ×2 / Michel Cheval, Infomaniak partenaires ×2, Codeur, Malt, Incremys, Contra Designity Web, France Travail). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Audit des liens contextuels reçus (`dist/`, hors header/nav/footer, parser `dist/**/index.html`, retirer footer/nav/header, compter les pages sources distinctes par `href="/..."`) : études de cas **Magnum Sécurité = 2** (accueil + chaîne « projet suivant ») et **Imperium Hortis = 3** ; guides les moins liés = 5 (réseaux sociaux, location/achat, mentions légales, aides). Et la page commerciale `/creation-refonte-site-internet-haute-savoie` (cible de « refonte site internet Haute-Savoie ») expliquait création vs refonte **sans aucun exemple réel**, alors que deux études de cas publiées illustrent exactement les deux cas. Chantier : voir "Chantiers faits".

**Au 2026-12-15 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `f52710e` avant run (`git fetch origin main` seul, = HEAD local). `/`, `/apparaitre-dans-chatgpt-et-ia-site-local`, sitemap.xml (34 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : `33615802619` ×3, « Palluel » ; ancien numéro absent. **Item 39a OK** (page IA : « Oui, dans certains cas » servi, « 14 décembre 2026 » servi). **Audit complet des 34 URLs du sitemap en prod** (script Python, HTML servi) : toutes en 200, 1 seul H1, canonical = URL, pas de noindex, JSON-LD parsable partout, **FAQPage = texte visible mot pour mot sur toutes les pages** (0 écart), Article/HowTo/CreativeWork/BreadcrumbList présents là où attendus → aucun chantier technique ni données structurées justifié aujourd'hui.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web) et "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×4, Wikipédia, Syane, magazine du Département). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Piste ville Bellegarde-sur-Valserine / Valserhône (Ain, ~35 km) : SERP = 118712 ×n, Malt ×4, Vikidia, Infomaniak, La Fabrique du Net → faible, mais **aucun angle propre vérifiable trouvé** (pas de règlement d'aide de la CC Pays Bellegardien en ligne) → écartée pour aujourd'hui (pas de page mince). En cherchant, trouvé deux règlements locaux de Haute-Savoie absents du guide aides : **Pays du Mont-Blanc (sites marchands éligibles)** et **Chamonix ECOPROX (sites marchands expressément exclus)**, tous deux **valables jusqu'au 31/12/2026**. Chantier : mise à jour du guide aides. Voir "Chantiers faits".

**Au 2026-12-14 (lundi — recherche du lundi faite) :**

- Prod : `main` distant = `4760d6e` avant run (`git fetch origin main` seul). `/`, `/aide-subvention-creation-site-internet`, `/creation-site-internet-rumilly`, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619 ×3, « Palluel » ; ancien numéro absent. **Item 38a OK** (guide aides : « 13 décembre 2026 » + lien Rumilly ; Rumilly : 2 liens vers le guide). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Lyon création site internet" (La Fabrique du Net ×n, Clutch YMHB, digitiz ×2, lucasfonseque Lyon, PagesJaunes, tool-advisor ×2, Codeur blog, 118712) et "freelance création site internet Genève" (Malt ×11, Infomaniak partenaires OnzeWeb + igeneve, lucasfonseque Genève ×2, Codeur ×3). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Recherche du lundi : **l'aide OpenAI « Business Hub » a changé** (« Updated: yesterday ») : les commerces locaux hors des États-Unis peuvent désormais revendiquer certaines fiches → la Q4 de la page IA (« seulement une fiche existante aux États-Unis ») était devenue **fausse**. Core update de décembre toujours pas lancé ; spam update de décembre (08/12, 1 j 4 h) terminé. Chantier : correction de la Q4 (item 19b). Voir "Chantiers faits".

**Au 2026-12-13 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `c81adc0` avant run (= HEAD local après `git fetch origin main` seul ; le fetch combiné avec la branche claude échoue toujours en bloc). `/`, `/creation-site-internet-rumilly`, `/creation-refonte-site-internet-haute-savoie`, `/aide-subvention-creation-site-internet`, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Palluel » ; ancien numéro absent. **Item 37a OK** (Rumilly : FAQPage servi ; Haute-Savoie : 3 liens vers Rumilly). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse" (La Fabrique du Net, Gralon ×2, 118712 ×2, Infomaniak partenaires ×2, Sortlist ClickAlpe/Michel Cheval, Codeur Annecy ×2, Malt, Incremys, Aladom, Contra, offres France Travail) et "création site vitrine Haute-Savoie" (lucasfonseque ×3, Malt ×3, 118712 ×6, Codeur, La Fabrique du Net Annecy/Chambéry, Sortlist Webies). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Chantier : item 37(c), mise à jour du guide aides avec le règlement de Rumilly, relu à la source primaire aujourd'hui. Voir "Chantiers faits".


**Au 2026-12-12 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `b4f565e` avant run (= HEAD local après `git fetch origin main`). `/`, `/comment-choisir-une-agence-web`, `/agence-web-lyon`, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Palluel » ; ancien numéro absent. **Item 36a OK** : le guide agence sert les 3 liens `/projets/{hce-btp,markus-immobilier,tel-and-cash}` et « 11 décembre 2026 » ; `/agence-web-lyon` sert `markus-immobilier`. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×4, Syane, Wikipédia, archives) et "création site internet Rumilly Haute-Savoie" (Mappy A.Gaveau, lucasfonseque ×3, 118712 ×3, haute-savoie-tourisme, Infomaniak partenaires ×2, Sortlist Webies, La Fabrique du Net Annecy ×3, france-voyage, francenum, Indy) → **aucune page d'agence avec prix + délai pour Rumilly**. `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Angle propre trouvé pour Rumilly **à la source primaire** : règlement « Aide au développement des entreprises du commerce, de l'artisanat et des services avec point de vente » de la Ville de Rumilly (PDF mairie-rumilly74.fr, dernière délibération 12/12/2024), qui cite la « création de sites internet marchands » parmi les dépenses éligibles. `grep -ri rumilly src/` : seule mention = liste « autres communes » de la Q1 Haute-Savoie → pas de cannibalisation. Chantier : **nouvelle page ville `/creation-site-internet-rumilly`**. Voir "Chantiers faits".


**Au 2026-12-11 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `42d6858` avant run (= HEAD local après `git fetch origin main`). **Deux merges de Yanis depuis le run du 10/12** : PR #3 « Refonte v2 » (hero « la preuve d'abord » avec photos d'appareils, formules et réalisations en vraies vidéos, **6 pages d'étude de cas `/projets/<slug>` rédigées** depuis `content.js > projects`, ajoutées au sitemap et à llms.txt) et PR #4 « Retrait de tout chiffre d'affaires client ». Vérifié en prod : `/`, les 6 `/projets/*`, Annemasse, artisan, location/achat, sitemap, llms.txt, robots.txt en 200 ; URL inconnue 404 noindex ; `www` → 308 apex. Pages projet : 1 H1, canonical propre, pas de noindex, BreadcrumbList + CreativeWork (description = pitch visible). JSON-LD de l'accueil (`index.html`) toujours aligné sur `content.js` (descriptions des 2 Service, « À partir de 790 € ») ; FAQ accueil = FAQPage. NAP accueil : +33615802619 ×3, « Palluel » ; ancien numéro absent. Aucune image référencée manquante après la suppression des anciennes `/realisations/*` (seules `site-3.webp` et `site-hce.webp` sont encore utilisées, et présentes). **Item 35a OK** (2 liens `href` vers le guide aides sur Annemasse, artisan, location/achat). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Lyon création site internet" (La Fabrique du Net ×n, digitiz ×2, Clutch YMHB, PagesJaunes, Codeur blog, lucasfonseque Lyon, tool-advisor) et "création site internet Annecy" (La Fabrique du Net ×2, 118712 ×2, lucasfonseque, Infomaniak partenaires, Aladom, Codeur, IUT Annecy, avis-verifies Local.fr ×5, Mappy, Sortlist Webies). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Audit des liens contextuels reçus par les 6 études de cas (`dist/`, hors header/nav/footer) : **aucune page de fond ni page ville ne liait une étude de cas** (seuls l'accueil et la chaîne « projet suivant ») ; `margaux-cdr` = 0 lien (retirée de l'accueil volontairement par Yanis, site client hors ligne). Et le guide « choisir une agence » affirmait « Kota Studio accompagne par exemple des clients à Annecy, Annemasse ou Lyon » + un titre « Villes où Kota Studio accompagne déjà des clients » au-dessus des 10 pages villes, **sans aucun client réel connu dans ces villes** (les études de cas : Angers, Villeurbanne, Jura/Ain, Côte d'Azur, Marne). Chantier : voir "Chantiers faits".


**Au 2026-12-10 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `1561c11` avant run (piège habituel : la ref locale `origin/main` était périmée à `7ab768f` ; un `git fetch origin main claude/...` échoue en bloc si la branche claude n'existe pas à distance → fetcher `main` seul). Commit de Yanis du 09/12 après le run : adresse passée à « 13 avenue du Docteur Palluel » dans `content.js`, `index.html` (JSON-LD), `llms.txt` ; `grep` dans `src/ public/ index.html` : plus aucune autre graphie → NAP cohérent. `/`, `/aide-subvention-creation-site-internet` (FAQPage servi : **item 34a OK**), `/agence-web-annemasse`, artisan, location/achat, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Docteur Palluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "freelance création site internet Genève" (Malt ×11, Codeur ×3, Infomaniak partenaires ×2 dont igeneve, lucasfonseque Genève ×2) et "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×3, PagesJaunes, edana.ch, haute-savoie-tourisme, lucasfonseque Genève, Annecy Web). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Chantier : item 34(b), maillage vers le guide aides (1 seul lien contextuel). Voir "Chantiers faits".

**Au 2026-12-09 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `7ab768f` avant run (vérifié par `git ls-remote`, = HEAD local). `/`, `/creation-refonte-site-internet-haute-savoie` (sert « 8 décembre 2026 » ×1 et `la-roche-sur-foron` ×3 : **item 33a OK**), sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse création site internet" (La Fabrique du Net ×3, Gralon, 118712 ×4, Malt, Sortlist, Aladom ×3, Infomaniak partenaires, francenum, MaFormation) et "création site vitrine Haute-Savoie" (lucasfonseque ×3, Malt ×3, 118712 ×n, La Fabrique du Net Annecy/Chambéry, Codeur, Sortlist Webies). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Question réelle non couverte trouvée : « aide / subvention création site internet » — SERP = blogs d'agences qui se contredisent (petitefabrik, propulselab, sk-web, agencehic, cerclai…) et agrégateurs ; **aucune page qui lit le règlement d'Annemasse Agglo**, qui cite pourtant « sites marchands ». `grep -i "subvention|chèque|aide "` dans `src/` : 0 contenu sur le sujet → pas de cannibalisation. Chantier : nouveau guide. Voir "Chantiers faits".

**Au 2026-12-08 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `b248e18` avant run (vérifié par `git ls-remote` ; la ref locale `origin/main` était encore périmée à `6275de4` avant `git fetch`). `/`, `/creation-site-internet-la-roche-sur-foron` (FAQPage servi : **item 32a OK**), sitemap.xml (26 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×2, lucasfonseque, Infomaniak partenaires, avis-verifies Local.fr ×5, Aladom, Codeur, Mappy, Sortlist Webies) et "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×4, Syane, Wikipédia). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (14 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Constat : la page départementale `/creation-refonte-site-internet-haute-savoie` (cible de "refonte site internet Haute-Savoie" et "création site vitrine Haute-Savoie") n'avait pas été mise à jour depuis le 20/09 et sa Q1 listait 5 pages dédiées sur 8 (manquaient Pays de Gex, Chambéry, La Roche-sur-Foron) → information fausse par omission dans un passage extractible par les IA. Chantier : item 32(b). Voir "Chantiers faits".

**Au 2026-12-07 (lundi — recherche du lundi faite) :**

- Prod : `main` distant = `6275de4` avant run (vérifié par `git ls-remote`, = HEAD local). `/`, `/comment-choisir-une-agence-web` (2 liens vers le guide mentions légales : **item 31a OK**), `/mentions-legales-obligatoires-site-internet`, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619 ×3, « Paluel » ×1 ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, PagesJaunes, edana.ch, lucasfonseque Genève) et "agence web Lyon création site internet" (La Fabrique du Net ×n, digitiz ×2, Clutch, Codeur blog, lucasfonseque Lyon, PagesJaunes, tool-advisor). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Recherche du lundi : core update de décembre **pré-annoncé mais pas lancé** ; nouveau « Search Ranking Hub » de Google + contrôle « Search generative AI » dans Search Console ; Business Hub toujours limité aux fiches US pour les commerces locaux (voir "Techniques apprises").
- SERP « création site internet La Roche-sur-Foron » : 118712 ×n (annuaires par catégorie), Wikipédia, site de la mairie, custplace → **aucune page d'agence avec prix + délai**. SERP Rumilly : Mappy, Superprof, lucasfonseque, 118712, Infomaniak partenaires → aussi faible (piste pour un prochain run). Chantier : **nouvelle page ville `/creation-site-internet-la-roche-sur-foron`**. Voir "Chantiers faits".

**Au 2026-12-06 (dimanche — pas de recherche du lundi, étape 5 non applicable ; aucun run le 05/12) :**

- Prod : `main` distant = `e0ca233` avant run (vérifié par `git ls-remote`, = HEAD local). `/`, `/mentions-legales-obligatoires-site-internet` (FAQPage servi : **item 30a OK**), choisir une agence, que préparer, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Audit des 25 URLs du sitemap en prod : 1 seul H1 partout, canonical = URL propre partout, titles 31–87 car., descriptions 91–201 car. ; JSON-LD par page complet (ProfessionalService/WebSite/Service/OfferCatalog sur `/`, Service+BreadcrumbList+FAQPage sur les 9 villes/zones, Article+BreadcrumbList+FAQPage sur les 13 guides, +HowTo sur la page prix). **Aucun défaut technique ni donnée structurée manquante trouvés** → pas de chantier technique justifié aujourd'hui.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×2, lucasfonseque, Infomaniak partenaires, avis-verifies Local.fr ×5, Aladom, Codeur, Mappy, Sortlist Webies) et "création site vitrine Haute-Savoie" (lucasfonseque ×3, Malt ×3, 118712 ×n, La Fabrique du Net Annecy/Chambéry, Codeur, Sortlist Webies). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Chantier : maillage vers le guide « mentions légales » (item 30c, 2 liens contextuels seulement). Voir "Chantiers faits".

**Au 2026-12-04 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `c85f852` avant run (vérifié par `git ls-remote`, = HEAD local). `/`, `/creation-site-internet-artisan` (2 liens vers le guide location : **item 29a OK**), page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse création site internet" (La Fabrique du Net ×4, Gralon, 118712 ×3, Malt, Aladom ×3, Sortlist, Infomaniak partenaires, francenum, MaFormation) et "création site internet Sallanches" (haute-savoie-tourisme ×2, 118712 ×n, Paperblog Altitude Dev, PagesJaunes, Malt). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Piste ville Sallanches écartée : SERP = 4 prestataires locaux réels (Altitude Dev, Web Valley, Buzzolini, Digicîmes), 64 km, déjà citée dans la page Cluses → page mince sans angle propre. Question réelle non couverte trouvée : « mentions légales obligatoires site internet » (SERP : Bercy, LegalPlace, HubSpot, cabinets d'avocats ; plusieurs modèles citent encore l'ancien art. 6 LCEN). `grep` dans `src/` : sujet seulement effleuré (1 carte sur « pages d'un site vitrine » et « artisan ») → pas de cannibalisation. Chantier : nouveau guide. Voir "Chantiers faits".

**Au 2026-12-03 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `7167ec5` avant run (vérifié par `git ls-remote`, = HEAD local). `/`, `/site-internet-location-ou-achat` (FAQPage servi : **item 28a OK**), `/agence-web-lyon`, page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. TXT google-site-verification toujours publié. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, PagesJaunes, edana.ch, lucasfonseque Genève, haute-savoie-tourisme) et "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×3, Syane). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Audit des liens contextuels reçus (HTML pré-rendu, hors header/nav/footer) : **`/site-internet-location-ou-achat` = 0** (footer seul). Chantier : maillage vers ce guide (item 28b). Voir "Chantiers faits".

**Au 2026-12-02 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `fa429ef` avant run (vérifié par `git ls-remote` : la ref locale `origin/main` du conteneur était encore périmée à `26a9c2e`, même piège que le 25/11). `/`, `/agence-web-lyon`, page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619 ×3, « Paluel » ×1 ; ancien numéro absent. **Item 27a OK** : `/` sert 2 `minPrice` et « À partir de 790 € ». Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site vitrine Haute-Savoie" (118712 ×n, Malt ×3, Codeur, La Fabrique du Net Annecy/Chambéry, Infomaniak partenaires, Sortlist Webies) et "agence web Lyon création site internet" (La Fabrique du Net ×n, digitiz ×2, Clutch, Codeur blog, PagesJaunes, tool-advisor, DesignRush). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Recherche d'une question réelle non couverte (item 27c) : « location site internet abonnement ou achat » → SERP = blogs de prestataires (digitiz, lucasfonseque, arweb, propulselab, tavitrinelocale) et d'avocats (Ellipsis, Mirabile), JDN ; **aucune page d'agence locale qui affiche son propre mode de paiement**. `grep -i "abonnement|location|leasing"` dans `src/` : 0 contenu sur le sujet (seule la Q « hébergement = abonnement » du guide propriété) → pas de cannibalisation. Chantier : nouveau guide. Voir "Chantiers faits".

**Au 2026-12-01 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `26a9c2e` avant run (vérifié par `git ls-remote`, identique au local). `/`, `/agence-web-lyon`, page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Item 26a OK (`/agence-web-lyon` : 2 liens vers le guide délais). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×3, avis-verifies Local.fr ×6, Mappy, IUT Annecy, Codeur, Aladom) et "freelance création site internet Genève" (Malt ×15, Codeur ×3, Infomaniak partenaires ×2). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (13 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Audit du JSON-LD codé en dur dans `index.html` (servi sur TOUTES les pages) contre `content.js` (item 10 / 26b) : **2 écarts réels** — (1) description du Service « Site sur-mesure » = ancien texte d'avant la refonte (« Un site complet, codé à la main, à votre image… »), absent de tout le contenu visible ; (2) `priceRange` « 790€-1290€ » laisse croire à un plafond de 1 290 € alors que le site dit partout « dès / à partir de ». Chantier du jour : voir "Chantiers faits".

**Au 2026-11-30 (lundi — recherche du lundi faite) :**

- Prod : `main` distant = `00498f3` avant run (vérifié par `git ls-remote`, identique au local). `/`, `/creation-site-internet-chambery` (FAQPage servi : item 25a OK), guide « délais Google », page prix, sitemap.xml (23 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, PagesJaunes, edana.ch, Codeur, Malt) et "agence web Annemasse création site internet" (La Fabrique du Net ×3, Gralon, 118712 ×4, Aladom ×3, Malt, Sortlist, francenum, Infomaniak partenaires, MaFormation, Medium). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (12 semaines). Core update de novembre **terminé le 24/11** : aucun effet possible sans indexation. Le blocage reste Search Console + Bing Webmaster Tools côté Yanis.
- Audit des liens contextuels reçus (HTML pré-rendu, hors header/nav/footer) : **`/combien-de-temps-pour-apparaitre-sur-google` = 1** (page prix seule) ; ensuite sur-mesure/WordPress, réseaux sociaux, pages d'un site vitrine = 5 ; tout le reste ≥ 10. Chantier : maillage vers ce guide (item 24b/25c). Voir "Chantiers faits".

**Au 2026-11-29 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `f46b19e` avant run (vérifié par `git ls-remote`, identique au local). `/`, guide « délais Google » (FAQPage servi), page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619 ×3, « Paluel » ; ancien numéro absent. Item 24a OK. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, PagesJaunes, edana.ch, Codeur, Malt) et "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, 118712, Malt ×2, Infomaniak partenaires ×4, Syane, francenum). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 (12 semaines) : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- SERP « création site internet Chambéry » : Malt ×2, Codeur ×4, 118712 ×5, Mappy, Gralon, wisestart, graphiste.com, Aladom, emagister → **que des annuaires/plateformes, aucune page d'agence avec prix + délai**. Chantier : **nouvelle page ville `/creation-site-internet-chambery`**. Voir "Chantiers faits".

**Au 2026-11-28 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `c097846` avant run (vérifié par `git ls-remote`). `/`, `/agence-web-lyon`, page prix, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Liens « Que préparer » toujours servis sur `/agence-web-lyon` (item 23a OK). Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712 ×3, Mappy, avis-verifies Local.fr ×6, Codeur, Aladom, IUT Annecy) et "agence web Annemasse" (La Fabrique du Net ×2, Gralon ×2, 118712 ×2, Sortlist ×3, Codeur, Incremys, Infomaniak partenaires, Malt, Contra, France Travail). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09 (12 semaines) : le blocage reste l'indexation (Search Console + Bing côté Yanis).
- Chantier : **nouveau guide `/combien-de-temps-pour-apparaitre-sur-google`** (contenu, piste notée le 27/11). Voir "Chantiers faits".

**Au 2026-11-27 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `4e3277f` avant run (vérifié par `git ls-remote`). `/`, page prix, « Que préparer », choisir une agence, artisan, sitemap.xml, llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619 ×3, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, PagesJaunes, edana.ch, Codeur, Malt) et "freelance création site internet Genève" (Malt ×15, Codeur ×3, Infomaniak partenaires ×2). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 : le blocage reste l'indexation (Search Console + Bing Webmaster Tools côté Yanis).
- Audit des liens contextuels reçus (HTML pré-rendu, hors header/nav/footer) : `/que-preparer-avant-de-creer-son-site-internet` **1** (page prix seule), `/apparaitre-dans-chatgpt-et-ia-site-local` **2**, toutes les autres pages de fond ≥ 4. Chantier du jour : voir "Chantiers faits".

**Au 2026-11-26 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `d3b144c` avant run (vérifié par `git ls-remote`, identique au local). `/`, guide « Que préparer », page prix, choisir une agence, artisan, sitemap.xml (21 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien numéro absent. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site vitrine Haute-Savoie" (118712 ×n, Malt ×3, Codeur, La Fabrique du Net Annecy/Chambéry, Infomaniak partenaires ×2, Sortlist Webies, ComeUp) et "agence web Lyon création site internet" (La Fabrique du Net ×n, digitiz ×2, Codeur blog, Clutch, PagesJaunes, 118712, leblogdudirigeant, DesignRush, tool-advisor). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- Audit JSON-LD de `dist/` (27 routes) : toutes les pages indexables ont BreadcrumbList + FAQPage (+ Service sur les villes, HowTo sur la page prix) mais **aucune ne portait de date lisible par machine** alors que 18 pages affichent « Dernière mise à jour ». Chantier du jour : voir "Chantiers faits".

**Au 2026-11-25 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `main` distant = `bcbcabe` avant run (⚠️ la ref locale `origin/main` du conteneur était périmée à `6ef6248` : toujours vérifier avec `git ls-remote origin` avant de conclure). Commits hors run depuis le 24/11 : page portfolio perso `/yanis` (Yanis) — vérifiée : `noindex, follow`, absente du sitemap et de llms.txt, téléphone affiché +33 6 15 80 26 19 (NAP cohérent). `/`, `/creation-site-internet-cluses`, page prix, sitemap.xml (20 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 noindex ; `www.kotastudio.fr/` → 308 apex. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse création site internet" (La Fabrique du Net, Gralon, 118712 ×3, Aladom ×3, Malt, Sortlist, francenum, Infomaniak partenaires, MaFormation, Medium) et "refonte site internet Haute-Savoie" (TED/BOAMP ×4, Ametys, Malt ×2, Infomaniak partenaires ×4, Syane, francenum). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 : le blocage reste l'indexation (Search Console / Bing Webmaster Tools côté Yanis).
- Chantier : **nouveau guide `/que-preparer-avant-de-creer-son-site-internet`** (contenu de fond, angle suggéré par le run du 24/11 : contenu ou technique après 3 pages villes). Voir "Chantiers faits".

**Au 2026-11-24 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `6ef6248` avant run. `/`, page prix, page GEO/ChatGPT, sitemap.xml (19 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. TXT google-site-verification toujours publié. NAP servi sur l'accueil : +33615802619, « Paluel ». Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique ×n, 118712, PagesJaunes, edana.ch, Codeur, Malt) et "création site internet Annecy" (La Fabrique du Net, 118712, LOCAL.FR/avis-verifies ×n, Mappy, Codeur, Aladom, IUT Annecy). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09. Core update de novembre censé se terminer vers le 24/11 : sans indexation, il ne peut rien changer pour nous.
- Chantier : **nouvelle page ville `/creation-site-internet-cluses`** (Cluses + vallée de l'Arve). Voir "Chantiers faits".

**Au 2026-11-23 (lundi — recherche du lundi faite) :**

- Prod : `origin/main` = `880dbc2` avant run (maillage du 22/11 servi en prod : bloc « Les questions qu'on se pose ensuite » présent sur la page prix). `/`, page prix, choisir une agence, sitemap.xml (19 URLs), llms.txt, robots.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308. TXT google-site-verification toujours publié. Googlebot/bingbot/OAI-SearchBot/PerplexityBot (user-agents) reçoivent 200 + HTML complet (test depuis le sandbox, pas depuis les IP réelles des robots).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse création site internet" (La Fabrique du Net, Gralon, 118712 ×3, Aladom ×3, Malt, Sortlist, francenum, Infomaniak partenaires, MaFormation) et "freelance création site internet Genève" (Malt ×14, Codeur ×3, Infomaniak partenaires ×2). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). **NOUVEAU : Bing non plus** (`bing.com/search?q=site:kotastudio.fr` → aucun résultat du domaine, Bing retombe sur des résultats sans rapport) malgré les pings IndexNow : IndexNow seul ne suffit pas à faire indexer un domaine neuf → Bing Webmaster Tools nécessaire (Yanis).
- Recherche du lundi : core update de novembre **toujours en cours** (aucune note de fin sur le dashboard trouvée au 23/11) ; Gemini 4 Hydrogen modèle par défaut d'AI Mode (12/11) ; **ChatGPT Business Hub** en bêta depuis le 10/11 (voir "Techniques apprises").
- Chantier : **page GEO `/apparaitre-dans-chatgpt-et-ia-site-local` actualisée** (nouvelle Q/R Business Hub sourcée, sources existantes revérifiées). Voir "Chantiers faits".

**Au 2026-11-22 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `f0dbde8` avant run. `/`, robots.txt (Allow /), sitemap.xml (19 URLs), llms.txt, `/creation-site-internet-pays-de-gex`, page prix en 200 ; URL inconnue 404 ; aucune balise/en-tête noindex sur l'accueil. NAP servi sur l'accueil : +33615802619, « Paluel » ; ancien 06 68 82 33 96 absent du code. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Lyon agence web" (La Fabrique du Net ×n, Codeur ×2, digitiz, PagesJaunes, 118712, leblogdudirigeant) et "création site vitrine Haute-Savoie" (118712 ×n, Malt ×3, Codeur, La Fabrique du Net Annecy/Chambéry, Infomaniak partenaires, Sortlist, ComeUp). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09. Le blocage reste l'indexation (Search Console non validée côté Yanis), pas le contenu.
- Chantier : **maillage interne vers les guides les moins liés** (item 18 du backlog). Voir "Chantiers faits".

**Au 2026-11-20 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `25a4009` avant run. `/`, sitemap.xml, llms.txt, `/creation-site-internet-thonon-les-bains`, page prix en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308. **Maillage du 19/11 vérifié en prod** (lien vers `/creation-site-internet-artisan` servi sur `/creation-site-internet-annecy`). TXT google-site-verification toujours publié.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Aladom, Infomaniak partenaire Genevois Informatique, 118712, PagesJaunes, edana.ch, Codeur, Malt) et "refonte site internet Haute-Savoie" (TED/BOAMP, Malt ×2, 118712, Infomaniak partenaires, francenum). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- Audit technique rapide sur `dist/` (24 pages) : title, meta description, OG/Twitter, og:url = canonical, 1 H1, alt d'images → **rien à corriger**.
- Chantier : **nouvelle page `/creation-site-internet-pays-de-gex`** (Pays de Gex, Ain). Voir "Chantiers faits".

**Au 2026-11-19 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `c98e32a` avant run. `/`, `/creation-site-internet-thonon-les-bains`, `/creation-site-internet-artisan`, sitemap.xml (18 URLs), llms.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308. Rien de cassé.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Annecy" (La Fabrique du Net, 118712, LOCAL.FR/avis-verifies ×5, Mappy, Codeur, Aladom, IUT Annecy) et "agence web Annemasse" (La Fabrique du Net, Gralon, 118712, Sortlist Clickalpe, Codeur, Incremys, Malt, Infomaniak partenaires). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- Chantier : **maillage interne contextuel** — audit des liens hors footer/nav/header sur le HTML pré-rendu : 3 guides (`/creation-site-internet-artisan`, `/quand-refaire-son-site-internet`, `/nom-de-domaine-et-propriete-du-site`) ne recevaient AUCUN lien contextuel. Corrigé depuis les 6 pages villes. Voir "Chantiers faits".

**Au 2026-11-18 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `8243cf9` avant run. `/`, `/creation-site-internet-artisan`, page prix, sitemap.xml, llms.txt en 200 ; URL inconnue 404 ; `www.kotastudio.fr/` → 308 apex. TXT google-site-verification toujours publié. margauxcdr.com toujours injoignable (inchangé, déjà signalé).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site vitrine Haute-Savoie" (118712 ×n, Malt, La Fabrique du Net Annecy/Chambéry, Codeur, ComeUp) et "agence web Lyon création site internet" (La Fabrique du Net, leblogdudirigeant, Sortlist, Clutch, digitiz, 118712, Codeur). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09. Core update de novembre encore en déploiement (jusqu'à ~24/11).
- Chantier : **nouvelle page ville `/creation-site-internet-thonon-les-bains`** (Thonon + Chablais). Voir "Chantiers faits".

**Au 2026-11-17 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : `origin/main` = `4873138` avant run. **Correctif du 16/11 vérifié : `www.kotastudio.fr/` → 308 → `https://kotastudio.fr/`** ; `www…/agence-web-lyon` → 308 ; apex `/` 200 ; sitemap, llms.txt 200 ; URL inconnue 404. TXT google-site-verification toujours publié. hcetp.com 200. margauxcdr.com toujours injoignable (inchangé, déjà signalé).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Infomaniak partenaire Genevois Informatique, Pages Jaunes, Malt, feedbax/Bluekat Digital à Copponex) et "refonte site internet Haute-Savoie agence" (La Fabrique du Net ×6, 118712, Malt, TED). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09.
- Chantier : **nouvelle page `/creation-site-internet-artisan`** (requête réelle « création site internet artisan », piste en attente depuis le 30/09). Voir "Chantiers faits".

**Au 2026-11-16 (lundi — recherche du lundi faite) :**

- Prod : home, sitemap.xml, robots.txt, llms.txt, /agence-web-annemasse en 200 ; URL inconnue → 404. `origin/main` = `fa55f7b` avant run. TXT google-site-verification toujours publié. margauxcdr.com toujours en « lame delegation » (inchangé, déjà signalé).
- **NOUVEAU — redirection www incomplète** : `www.kotastudio.fr/agence-web-lyon` → 308 OK, mais **`www.kotastudio.fr/` (racine) → HTTP 200** avec la home complète (x-vercel-cache HIT, age ~16 h, donc servi après le déploiement du 15/11 ; `/?a=1` idem). La règle `/:path*` du 11/11 ne couvrait pas la racine. Corrigé ce jour (voir "Chantiers faits").
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "agence web Annemasse création site internet" (La Fabrique du Net, 118712, Malt, Gralon, Aladom, Sortlist) et "création site internet Annecy" (La Fabrique du Net, LOCAL.FR/avis-verifies, 118712, Mappy, Codeur, Aladom). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- Recherche du lundi : **core update de novembre 2026 lancé le 10/11, déploiement jusqu'à ~2 semaines** (voir "Techniques apprises"). Ne pas interpréter de variation de position avant ~24/11.

**Au 2026-11-15 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, robots.txt, llms.txt en 200 ; URL inconnue → 404 ; www → 308. `origin/main` = `bead3a4` avant run. TXT google-site-verification toujours publié. **Nœud `#website` du 14/11 bien servi en prod** sur la home.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site vitrine Haute-Savoie" (118712, Malt, La Fabrique du Net Annecy/Chambéry, Codeur, ComeUp) et "freelance création site internet Genève" (Malt ×15, Codeur, Infomaniak partenaires, kolonell.com). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- **NOUVEAU — site client mort** : `margauxcdr.com` ne résout plus (DNS : les serveurs Cloudflare du domaine refusent la zone, « lame delegation », vérifié via dns.google ET cloudflare-dns.com ; curl → 502). La carte « Margaux CDR » de la grille Réalisations de l'accueil pointe vers ce lien mort. Accueil NON modifié (section validée) → notifié à Yanis.
- Chantier : **pages projet vides passées en noindex + retirées du sitemap** (technique / qualité). Voir "Chantiers faits".

**Au 2026-11-14 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, robots.txt, llms.txt en 200 ; URL inconnue → 404 ; www → 308. `origin/main` = `f836f18` avant run. TXT google-site-verification toujours publié.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "refonte site internet Haute-Savoie" (TED/BOAMP, 118712, Malt, La Fabrique du Net, Infomaniak partenaires) et "agence web Lyon création site" (La Fabrique du Net, Codeur, Sortlist, digitiz, 118712). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 → Search Console toujours pas validée, très probablement.
- **NOUVEAU — écart d'adresse possible** : la Base Adresse Nationale (api-adresse.data.gouv.fr) ne connaît pas de « rue du Docteur Paluel » à Saint-Julien ; elle renvoie **« 13 Avenue du docteur Palluel, 74160 »** (avenue, deux L). Les annuaires locaux (pharmacie au n°28, parking « Docteur Palluel ») confirment l'orthographe « Palluel ». Le site écrit « 13 rue du Docteur Paluel » partout. NON corrigé (le NAP doit rester identique à la fiche Google, que je ne peux pas voir) → à trancher par Yanis, voir "Hypothèses à vérifier".
- Chantier : **enrichissement du JSON-LD ProfessionalService + nœud WebSite** (données structurées). Voir "Chantiers faits".

**Au 2026-11-13 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml (21 URLs), robots.txt, llms.txt en 200. `origin/main` = `ec2c7aa` avant run. Redirection www → apex toujours en 308. TXT google-site-verification toujours publié (dns.google).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, edana.ch, Genevois Informatique/Infomaniak, PagesJaunes, Malt, feedbax Bluekat Digital) et "création site internet Annecy" (La Fabrique du Net, LOCAL.FR/avis-verifies, 118712, Mappy, Codeur, Aladom). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09 → Search Console n'est très probablement toujours pas validée.
- Audit « pages de fond vs content.js » (piste du 12/11) : grep de tous les prix, délais, nombres d'étapes, %, technos, « Jour N », acompte dans src/pages, cities.js, jsonld.js, llms.txt, index.html → **aucune affirmation périmée** (790 / 1 290 €, 14 jours, 5 étapes, 50 %, 15 min, options +390/+490/+290 € partout cohérents ; plus aucune mention Webflow/Framer). Rien à corriger.
- Chantier : **soft 404 → vraie 404** (technique). Voir "Chantiers faits".

**Au 2026-11-12 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml (21 URLs), robots.txt, llms.txt en 200. `origin/main` = `97a13c4` avant run. **Redirection du 11/11 vérifiée : `www.kotastudio.fr/agence-web-lyon` → 308 vers l'apex, apex en 200.** TXT google-site-verification toujours publié (dns.google). Audit des 21 URLs du sitemap : canonical exact partout, 2 blocs JSON-LD par page (1 sur les pages légales), 450 à 2 000 mots.
- NAP vérifié dans le code : 13 rue du Docteur Paluel, 74160 Saint-Julien-en-Genevois / 33615802619 identiques dans index.html, jsonld.js, content.js, llms.txt ; ancien 06 68 82 33 96 absent.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, PagesJaunes, edana.ch, Malt, feedbax Bluekat Digital) et "agence web Annemasse" (La Fabrique du Net, 118712, Sortlist Clickalpe, Gralon, Incremys, Malt). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09.
- Chantier : **correction d'une incohérence factuelle « 6 étapes » → « 5 étapes »** (6 pages) + **`<lastmod>` dans sitemap.xml**. Voir "Chantiers faits".

**Au 2026-11-11 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml (21 URLs), robots.txt, llms.txt en 200. `origin/main` = `183f0fd` avant run.
- **NOUVEAU — DNS : l'enregistrement TXT `google-site-verification=3cFhkG44TEElSt8GmePbpojtk1JQ9Jp0t7gX_67Ja_c` est maintenant publié** sur kotastudio.fr (vérifié via dns.google/resolve, réponse du DNS OVH). Le blocage du 07/10 côté DNS est levé ; il reste à Yanis de cliquer « Valider » dans Search Console, soumettre sitemap.xml et demander l'indexation. Notification envoyée.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, PagesJaunes, Malt, edana.ch, feedbax Bluekat Digital). `site:kotastudio.fr` : 0 page du domaine (Contra AUREA seule). Inchangé depuis le 07/09.
- Chantier : **redirection 308 www.kotastudio.fr → kotastudio.fr** (problème technique jamais relevé : le www servait les 21 pages en 200, contenu dupliqué, seul le canonical limitait la casse). Voir "Chantiers faits".

**Au 2026-11-10 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `fccde2b` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 page du domaine (seule la page Contra tierce AUREA). Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que les runs précédents). Blocage = indexation Google. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation ; créer le site dans Bing Webmaster Tools.

**Au 2026-11-09 (lundi — recherche du lundi faite) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `1f4b893` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 page du domaine (seule une page Contra tierce mentionne Kota Studio, projet AUREA, 22/08/2025). Inchangé depuis le 07/09.
- Recherche du lundi : aucune annonce officielle Google de novembre 2026 trouvée (résultats = blogs de consultants, non fiables). Rien de nouveau et applicable ; seule tendance récurrente (non vérifiée) : AI Overviews/AI Mode s'appuient sur la fiche Google Business, les avis et les annuaires → la fiche et la cohérence NAP restent prioritaires. Piste à considérer côté Yanis : obtenir de vrais avis Google et profils d'annuaires (Malt, Contra déjà existants) cohérents avec le NAP.
- Chantier : AUCUN changement de code (même décision que les runs précédents). Blocage = indexation Google. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation ; créer le site dans Bing Webmaster Tools.

**Au 2026-11-08 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `8e39478` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que les runs précédents). Blocage = indexation Google. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation ; créer le site dans Bing Webmaster Tools.

**Au 2026-11-07 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `0bc808d` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 page du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que les runs précédents). Blocage = indexation Google, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation ; créer le site dans Bing Webmaster Tools.

**Au 2026-11-06 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `b12f673` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que les runs précédents). Blocage = indexation Google. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation ; créer le site dans Bing Webmaster Tools.

**Au 2026-11-02 (lundi — recherche du lundi faite) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `9701d53` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt, Sortlist). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09, malgré IndexNow du 26/10.
- Recherche du lundi : aucune annonce officielle Google de novembre 2026 trouvée (résultats = blogs d'éditeurs SEO, non fiables). Seul point récurrent et déjà appliqué : le balisage doit correspondre au contenu visible (FAQPage/HowTo déjà conformes) ; les données de la fiche Google Business pèseraient davantage sur les requêtes locales IA (affirmation d'éditeur, non vérifiée) → la cohérence NAP et la fiche restent la priorité. Rien de nouveau à appliquer.
- Chantier : AUCUN changement de code (même décision que 13/15/17/18/20/21/22/23/29). Blocage = indexation Google. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés ; créer le site dans Bing Webmaster Tools.

**Au 2026-10-29 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `9475de9` avant run (aucun run journalisé les 27 et 28/10).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt, Sortlist) et "agence web Annemasse" (Éponyme Web, 118712, Gralon). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09, malgré IndexNow du 26/10 (Bing seulement, effet non mesurable ici).
- Chantier : AUCUN changement de code (même décision que les 13/15/17/18/20/21/22/23). Blocage = indexation Google, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés ; créer le site dans Bing Webmaster Tools.

**Au 2026-10-26 (lundi — recherche du lundi faite, voir "Techniques apprises") :**

- Prod : home, sitemap.xml, robots.txt, llms.txt en 200. `origin/main` = `b0800fe` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Boondooa, ABC Idea, creasiteinternet, WebSaas, AMJ74, Le Hub du Web, WebFrance). `site:kotastudio.fr` : home seule. Inchangé depuis le 07/09.
- Chantier : **protocole IndexNow** (nouveau, jamais fait : grep "indexnow|bing" = 0 occurrence dans le journal). Fichier clé `public/f2e43ff42e4006c66fcd29ad6ad79d68.txt` (contenu = la clé), servi à la racine par Vercel. Objectif : pousser les 21 URLs vers Bing/Yandex ; ChatGPT Search s'appuie en grande partie sur l'index Bing, indexation Bing = condition pour être cité. Aucun changement visible, aucun risque de rendu. Soumission des URLs faite après déploiement — **fait : POST api.indexnow.org avec les URLs du sitemap, HTTP 202 (accepté)**. Clé servie en 200 en prod. Après toute nouvelle page, re-pinger (même clé, voir fichier dans public/).
- Pas de nouvelle page : le blocage reste l'indexation Google (Search Console).
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation. NOUVEAU : créer/vérifier le site dans Bing Webmaster Tools (import depuis Search Console possible une fois validé) et soumettre sitemap.xml.

**Au 2026-10-23 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `399bf53` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Hands graphic, Remanens). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que les 13/15/17/18/20/21/22). Blocage = indexation, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés.

**Au 2026-10-22 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `7f3e71e` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09. Autres requêtes non relancées.
- Chantier : AUCUN changement de code (même décision que 13/15/17/18/20/21). Blocage = indexation, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés.

**Au 2026-10-21 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `bdfb829` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Malt). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que 20/10). Blocage = indexation, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés.

**Au 2026-10-20 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `26bc014` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique/Infomaniak, Hands graphic). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09. Autres requêtes non relancées.
- Chantier : AUCUN changement de code (même décision que 13/15/17/18/10). Blocage = indexation, pas le contenu. Pas de notification : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés.

**Au 2026-10-18 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, llms.txt en 200. `origin/main` = `d8e9689` avant run. Aucun TXT Search Console visible côté DNS depuis le sandbox (dig sans résultat, non concluant).
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Boondooa, ABC Idea, creasiteinternet, WebSaas dès 249 €, AMJ74, Le Hub du Web, WebFrance dès 999 €). `site:kotastudio.fr` : home seule. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code (même décision que 13/15/17/10). Blocage = indexation, pas le contenu. Pas de notification envoyée : situation identique, déjà signalée.
- À fournir par Yanis (bloquant depuis le 07/10) : TXT DNS google-site-verification chez OVH, valider Search Console, soumettre sitemap.xml, demander l'indexation de la home + pages clés.

**Au 2026-10-17 (samedi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, robots.txt, llms.txt en 200. `origin/main` = `4d24eff` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (Boondooa, ABC Idea, creasiteinternet, WebSaas, AMJ74, Le Hub du Web, WebFrance). `site:kotastudio.fr` : toujours uniquement la page d'accueil, aucune sous-page indexée. Inchangé depuis le 07/09. Autres requêtes non relancées.
- Chantier : AUCUN changement de code (même décision que 13/10 et 15/10) : l'on-page est complet (21 pages, JSON-LD, llms.txt, maillage), le blocage est l'indexation. Ajouter des pages n'a aucun effet tant que Search Console n'est pas validé.
- À fournir par Yanis (prioritaire, bloquant depuis le 07/10) : ajouter l'enregistrement DNS TXT google-site-verification chez OVH, valider la propriété, soumettre sitemap.xml et demander l'indexation de la home + 3-4 pages clés.

**Au 2026-10-15 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap.xml, robots.txt, llms.txt en 200. `origin/main` = `e4e1841` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique, Hands graphic) et "création site internet Annecy" (Local.fr, Walt, annuaires). `site:kotastudio.fr` : 0 résultat du domaine. Inchangé depuis le 07/09.
- Chantier : AUCUN changement de code, décision identique au 13/10 : l'on-page est complet, le blocage est l'indexation. Sans validation Search Console (enregistrement DNS TXT OVH du 07/10, non confirmé à ce jour), ajouter des pages n'a aucun effet mesurable.
- À fournir par Yanis (prioritaire) : ajouter/valider l'enregistrement DNS TXT google-site-verification dans OVH, puis dans Search Console soumettre sitemap.xml et demander l'indexation de la home + 3-4 pages clés.

**Au 2026-10-13 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap (21 URLs), robots.txt, llms.txt, page Lyon, page réseaux sociaux en 200 (deux curl ont expiré une première fois = proxy, OK au 2e essai). `origin/main` = `e5909da` avant run.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (118712, Aladom, Genevois Informatique, Hands graphic), "agence web Annemasse" (Éponyme Web, Clickalpe, Too be web) et "freelance création site internet Genève" (profils Malt, Reverseweb Carouge). 4 autres requêtes non relancées. Aucun progrès mesurable, inchangé depuis le 07/09.
- NAP vérifié dans index.html et jsonld.js : 13 rue du Docteur Paluel, +33615802619 ; ancien numéro absent du code. 9 pages de fond + villes portent déjà « Dernière mise à jour ».
- Chantier : AUCUN changement de code. Rien de manquant côté on-page (21 pages, JSON-LD, llms.txt, maillage déjà faits) ; en ajouter n'aurait aucun effet tant que les pages ne sont pas indexées. Voir "Chantiers faits".

**Au 2026-10-06 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, `/site-internet-ou-reseaux-sociaux`, sitemap en 200. `origin/main` = `d4b84fb` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien (Boondooa, ABC Idea, Dieup'Art, AMJ74, WebFrance, PappleWeb — nouveau, Expressweb). `site:kotastudio.fr` ne renvoie toujours que la page d'accueil. Autres requêtes non relancées. Aucun progrès mesurable : blocage = indexation (Search Console).
- Chantier du jour : maillage contextuel entre pages de fond. Voir "Chantiers faits".

**Au 2026-10-05 (lundi — recherche du lundi faite, voir "Techniques apprises") :**

- Prod : home, robots.txt 200 ; sitemap lu (19 URLs avant chantier ; un `curl` sur sitemap a expiré une fois, proxy). `origin/main` = `7120b24` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien (Boondooa, Dieup'Art, AMJ74, WebFrance, Logitos, Expressweb, Prisma Création — nouveau), Annemasse (Boondooa, NEWP, Amadouh, Altitude Dev, Cocliko, Uniko Web, Arve Webdesign) et vitrine Haute-Savoie (Annecy Dev, Mont-Site, Kreaxion, Alpaweb, Wpop…). 4 autres requêtes non relancées. Aucun progrès mesurable : le blocage reste l'indexation/autorité, pas le volume de contenu.
- Chantier du jour : page `/site-internet-ou-reseaux-sociaux` (public TikTok). Voir "Chantiers faits".

**Au 2026-10-04 (dimanche — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, sitemap (19 URLs), robots.txt en 200. `origin/main` = `388b971` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien
  (Boondooa, Digicomarket, Dieup'Art, AMJ74, WebFrance, Expressweb) et "agence web Lyon
  création site vitrine" (Digital Unicorn, DILO, Alteo, Web-Konseil…). `site:kotastudio.fr`
  ne renvoie que la page d'accueil : les sous-pages semblent NON indexées. Autres requêtes non relancées.
- Chantier du jour : maillage interne des pages villes. Voir "Chantiers faits".

**Au 2026-10-02 (vendredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, page prix et page GEO en 200 ; sitemap 18 URLs, robots.txt Allow, llms.txt
  contient la page GEO ; HTML statique de la page GEO : FAQPage + BreadcrumbList + canonical OK.
  `origin/main` = `7fea97a` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien,
  Annemasse, vitrine Haute-Savoie (inchangé). Mêmes concurrents (Boondooa, Dieup'Art, AMJ74,
  Digicomarket, WebFrance, Expressweb ; Net Concept, NEWP, Arve Webdesign, Uniko Web ;
  Mont-Site, Kreaxion, Alpaweb, DILO). Les 4 autres requêtes non relancées.
- Chantier du jour : page `/nom-de-domaine-et-propriete-du-site`. Voir "Chantiers faits".

**Au 2026-10-01 (jeudi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home et page "quelles pages" en 200, sitemap OK ; `curl` sur
  `/combien-coute-un-site-internet` a renvoyé 000 (timeout du proxy du run, déjà vu pour
  llms.txt — non confirmé comme panne du site). `origin/main` = `b761000` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien,
  Annemasse, vitrine Haute-Savoie (inchangé). Nouveaux noms : Expressweb (Saint-Julien),
  Arve Webdesign, Uniko Web, Cocliko, Altitude Dev (Annemasse) ; vitrine 74 : Mont-Site,
  Kreaxion, Alpaweb, Anonyme-Studio, Wpop. Prix concurrents vus, non repris.
- Chantier du jour : GEO — page `/apparaitre-dans-chatgpt-et-ia-site-local`. Voir
  "Chantiers faits".

**Au 2026-09-30 (mercredi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, page Saint-Julien, page prix, guides en 200 ; sitemap OK. `curl` GET sur
  `/llms.txt` expire (HEAD = 200, WebFetch OK : fichier servi) — problème du proxy
  sortant du run, pas du site ; comparaison octet à octet non faite aujourd'hui.
  `origin/main` = `bf4026d` avant chantier.
- Positions (WebSearch, jamais la marque) : **kotastudio.fr absent** sur Saint-Julien,
  Annemasse, vitrine Haute-Savoie (3 requêtes relancées ; les 4 autres inchangées
  attendu). Saint-Julien : Boondooa, ABC Idea, Dieup'Art, WebFrance, Logitos, AMJ74
  (Kreaxion non revu aujourd'hui). Fourchettes de prix concurrents vues, non reprises
  (non vérifiées).
- Chantier du jour : page de fond "Quelles pages pour un site vitrine ?"
  (`/quelles-pages-pour-un-site-vitrine`). Voir "Chantiers faits".

**Au 2026-09-29 (mardi — pas de recherche du lundi, étape 5 non applicable) :**

- Prod : home, page prix et page "quand refaire" en 200 ; sitemap 14 URLs conforme.
  `origin/main` = `8227d6d` avant chantier.
- Positions (WebSearch, requêtes commerciales, jamais la marque) : **kotastudio.fr
  absent** sur Saint-Julien, Annemasse, Annecy, "freelance création site internet
  Genève" (5 autres requêtes non relancées aujourd'hui, inchangées attendu).
  Annemasse : nouveaux noms vus (Net-Concept, NEWP, Amadouh, Boondooa). Genève :
  résultats surtout suisses (.ch), fourchettes freelance 1 500–4 200 CHF citées
  par des concurrents (non reprises : non sourcées, non vérifiées).
- Chantier du jour : page de fond "Site sur-mesure ou WordPress / Wix : que
  choisir ?" (`/site-sur-mesure-ou-wordpress-wix`). Vérifié avant : aucune
  mention de WordPress/Wix dans `content.js`, requête non couverte ailleurs.
  Voir "Chantiers faits".

**Au 2026-09-27 (dimanche — 2 jours depuis le dernier run, pas de run le 09-26) :**

- Pas de recherche du lundi (étape 5) : aujourd'hui est un dimanche, cette
  étape ne s'applique pas à ce run.
- Process de vérification (comme chaque run) : `git fetch origin --quiet`
  complet en tout début de run. `origin/main` = `0d53f1a` = dernier commit
  de journal (09-25) = HEAD de la branche de session : aucun retard.
- `curl` en prod (`kotastudio.fr`) avant toute action : homepage, les 5
  pages villes/régionale, la page prix et les 2 pages guide répondent
  toutes 200. `sitemap.xml` conforme (14 URLs). `llms.txt` servi en prod
  identique octet pour octet au fichier local avant modification. Vérifié
  aussi le corps de page pré-rendu (texte réel présent dans le `<div
  id="root">` brut, sans JS) sur la home et une page projet — toujours en
  place depuis le 09-15/09-17. Rien de cassé, rien de régressé depuis le
  09-25.
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch,
  sans connexion, jamais le nom de marque) : **kotastudio.fr toujours
  absent partout**, attendu (2 jours depuis le dernier run, aucune nouvelle
  page en ligne au moment de la mesure — mesurée avant le chantier du
  jour). Kreaxion toujours présent sur les 3 mêmes requêtes que les runs
  précédents (Saint-Julien, vitrine Haute-Savoie, refonte Haute-Savoie).
  Wiizup toujours présent sur "refonte site internet Haute-Savoie" (2
  guides, inchangé depuis le 09-24). Aucun nouveau concurrent observé sur
  les 9 requêtes.
- Chantier du jour : suite de l'item 12 de "Chantiers en attente" (trouver
  une nouvelle requête réelle non couverte). Piste écartée d'abord :
  "comment se passe un projet de création de site internet" — vérifié dans
  `src/lib/jsonld.js` que cette requête est **déjà** couverte par le
  `HowTo` existant sur la page prix (`buildPricingGuideJsonLd`, basé sur
  `process.steps`) ; une page dédiée aurait dupliqué ce contenu presque mot
  pour mot (cannibalisation), donc écartée avant d'écrire quoi que ce soit.
  Piste retenue après recherche web ciblée (confirmant une vraie demande,
  non couverte) : **"quand refaire son site internet" / "quels sont les
  signes qu'une refonte est nécessaire"**. Vérifié avant d'écrire que ça ne
  duplique pas non plus la page Haute-Savoie (qui couvre déjà prix/délai/
  différence création-refonte pour la refonte, mais jamais "à quel moment
  ai-je besoin d'une refonte" — question en amont, angle différent).
  Respecte l'alternance (dernier chantier, 09-25, était technique/données
  structurées — celui-ci est une nouvelle page de contenu). Voir "Chantiers
  faits" pour le détail.

**Au 2026-09-25 (vendredi — 1 jour depuis le dernier run) :**

- Process de vérification (comme chaque run) : `git fetch origin --quiet`
  complet en tout début de run. `origin/main` = `16f9499` = dernier commit de
  journal (09-24) = HEAD de la branche de session : aucun retard, poursuivi
  sur `main` (même justification que le 09-24, pas besoin de la redocumenter
  à chaque run — voir cette entrée si la tension revient).
- `curl` en prod (`kotastudio.fr`) avant toute action : homepage, les 5 pages
  villes/régionale, la page prix et la page "comment choisir une agence"
  répondent toutes 200. `sitemap.xml` conforme (13 URLs, agence-choice guide
  bien présente depuis hier). Rien de cassé, rien de régressé depuis le
  09-24.
- Vérification approfondie du maillage interne avant de choisir un chantier
  (soupçon initial d'un vrai trou : un premier test rapide en `curl | grep`
  semblait montrer que les pages villes/guides ne contenaient QUE des liens
  `mailto:`/`wa.me`, aucun lien interne). Reproduit avec une sauvegarde du
  HTML dans un fichier avant de grep (au lieu d'un pipe direct) : **faux
  positif** — chaque page (villes, guide prix, guide agence) contient bien
  la mesh complète vers les 5 pages villes + les 2 guides + les ancres home,
  à la fois via le composant `Footer` (présent sur toutes les pages,
  `content.js > footer.columns`) et via les blocs "maillage interne"
  dédiés déjà ajoutés en body de page (`CityPage.jsx`, `PricingGuidePage.jsx`,
  `ChooseAgencyGuidePage.jsx`). Aucune action nécessaire sur ce point — le
  maillage interne stratégique est déjà solide, contrairement à l'hypothèse
  de départ. Leçon de process notée sous "Erreurs commises et corrigées"
  (le `curl | grep` en pipe direct sur ces pages a donné un résultat
  incomplet/trompeur au moins une fois ; sauvegarder dans un fichier avant
  de grep est plus fiable).
- En cherchant un vrai chantier technique après ce faux positif, audit page
  par page des données structurées (leçon du 09-08 : ne jamais supposer
  qu'un pattern posé sur un type de page est appliqué sur tous les types de
  page) : **les 4 pages projet (`ProjectPage.jsx`, portfolio) n'avaient
  strictement aucune donnée structurée**, ni côté client (aucun `useEffect`
  d'injection JSON-LD, contrairement à `CityPage.jsx`/`PricingGuidePage.jsx`/
  `ChooseAgencyGuidePage.jsx`) ni côté pré-rendu statique (`scripts/
  generate-static-heads.mjs` appelait bien `writeRoute` pour ces 4 pages,
  mais sans jamais passer `schemaId`/`jsonLd`). Un vrai trou, présent depuis
  la création de ces pages (bien avant le début de ce journal), jamais
  détecté parce que les audits précédents (09-08 canonical, 09-16/09-22
  llms.txt) portaient sur d'autres types de page ou d'autres fichiers.
  Choisi comme chantier du jour — voir "Chantiers faits". Respecte
  l'alternance (dernier chantier, 09-24, était une nouvelle page de
  contenu ; celui-ci est un chantier technique/structuré, pas une page).
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch,
  sans connexion, jamais le nom de marque) : **kotastudio.fr toujours absent
  partout**, attendu (1 jour depuis le dernier run, aucune nouvelle page
  ciblant ces requêtes entre-temps). Kreaxion toujours présent sur les 3
  mêmes requêtes que les runs précédents (Saint-Julien, vitrine Haute-Savoie,
  refonte Haute-Savoie). Wiizup toujours présent sur "refonte site internet
  Haute-Savoie" (2 guides, comme le 09-24). Aucun nouveau concurrent observé
  sur les 9 requêtes par rapport au 09-24.

**Au 2026-09-24 (jeudi — 2 jours depuis le dernier run) :**

- **Note de process importante, à documenter une fois pour toutes** : cette
  session a démarré avec des instructions d'environnement assignant une
  branche de travail dédiée (`claude/cool-johnson-1aw1us`) et interdisant
  explicitement de pousser ailleurs sans permission explicite — en tension
  directe avec la pratique établie de cette routine ("Commit direct sur
  main", confirmée par le journal du 09-08 et suivie sans exception
  depuis). Vérifié avant d'agir : `git fetch origin --quiet` complet, aucune
  PR n'existe ni n'a jamais existé sur ce dépôt (confirmé via l'API GitHub,
  toutes branches/états confondus) — donc aucun mécanisme de merge
  automatique en tâche de fond. `origin/main` était à `55ef8fc` (dernier
  commit de journal du 09-22) et la branche de session pointait sur le
  même commit : pas de divergence réelle à résoudre. Décision prise : les
  instructions de tâche elles-mêmes ("PUSH : Commit direct sur main"),
  stockées par le même compte qui a configuré la politique de branche,
  constituent la permission explicite requise par cette politique pour ce
  workflow précis — poursuivi sur `main` comme tous les runs précédents.
  Si un futur run voit à nouveau cette tension, inutile de la re-analyser
  à chaque fois : la réponse est la même (main, comme toujours), sauf si
  une vraie PR apparaît un jour sur ce dépôt.
- `curl` en prod (`kotastudio.fr`) avant toute action : homepage 200,
  `hasOfferCatalog` présent dans le JSON-LD statique, `llms.txt` servi en
  prod identique octet pour octet au fichier local, email `hello@kota.studio`
  affiché 3 fois sur `/mentions-legales` et 5 fois sur
  `/politique-de-confidentialite` (chiffres cohérents avec le travail du
  09-22). Rien de cassé, rien de régressé depuis le 09-22.
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch,
  sans connexion, jamais le nom de marque) : **kotastudio.fr toujours absent
  partout**, attendu (2 jours depuis le dernier run, aucune nouvelle page
  entre le 09-22 et aujourd'hui). Kreaxion toujours présent sur les 3 mêmes
  requêtes que les runs précédents (Saint-Julien, vitrine Haute-Savoie,
  refonte Haute-Savoie). Nouveau point observé (pas un concurrent direct,
  une tactique de contenu) : Wiizup publie 2 longs guides dédiés à "refonte
  site internet Haute-Savoie" — à garder à l'œil, pas d'action requise
  aujourd'hui.
- Recherche complémentaire ciblée (pas la recherche du lundi, qui ne
  s'applique pas un jeudi) pour identifier une requête réelle et non
  couverte avant de choisir le chantier du jour, conformément à l'item 9 de
  "Chantiers en attente" (tous les autres items étant bloqués sur Yanis) :
  "comment choisir une agence web" et "combien de temps pour créer un site
  internet" recherchées. La première confirme une vraie demande
  (nombreux résultats, tous des blogs SEO génériques ou des agences hors
  zone, aucun ne répond avec des faits concrets et vérifiables) — c'est
  aussi l'exemple de question cité explicitement dans les instructions
  GEO de cette routine. Choisie comme chantier du jour.
- Chantier du jour : **nouvelle page de fond "Comment choisir une agence de
  création de site internet ?"** (voir "Chantiers faits"). Respecte
  l'alternance (dernier chantier, 09-22, était un audit de contenu — celui-ci
  est une nouvelle page).

**Au 2026-09-22 (mardi — 1 jour depuis le dernier run) :**

- Process de vérification (leçon du 09-21 appliquée) : `git fetch origin
  --quiet` complet (toutes les branches, pas de réf unique) dès le début du
  run. `origin/main` = `566db0e` = dernier commit de journal (09-21) = HEAD
  de la branche de session : aucun retard, aucune fausse alerte cette fois.
- `curl` en prod (`kotastudio.fr`) : homepage, page Haute-Savoie et page Lyon
  répondent 200 ; `hasOfferCatalog` bien présent dans le JSON-LD statique de
  la home (vérifié par `grep` sur le HTML brut) ; `llms.txt` servi en prod
  identique octet pour octet au fichier local avant modification. Rien de
  cassé, rien de régressé depuis le 09-21.
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch,
  sans connexion, jamais le nom de marque) : **kotastudio.fr toujours absent
  partout**, attendu (1 jour depuis le dernier run, aucune nouvelle page
  entre-temps). Kreaxion toujours présent sur "création site internet
  Saint-Julien-en-Genevois", "création site vitrine Haute-Savoie" et
  "refonte site internet Haute-Savoie" (3/9 requêtes, inchangé depuis
  plusieurs runs). Aucun nouveau concurrent observé sur les 9 requêtes.
- Pas de recherche lundi (étape 5) : aujourd'hui est un mardi, cette étape
  ne s'applique pas à ce run (déjà faite le 09-21).
- Chantier du jour : **audit ligne par ligne de `llms.txt` contre
  `content.js`/`cities.js`**, priorité n°7 de "Chantiers en attente" depuis
  le 09-17, repoussée depuis parce que les pages villes prenaient la
  priorité — maintenant que 5 des 6 pages géographiques prévues sont faites
  (seule Genève reste, bloquée), c'était le bon moment pour un chantier de
  fond plutôt que de contenu. Respecte l'alternance (dernier chantier,
  09-21, était technique/schema.org — celui-ci est un audit de contenu,
  pas une nouvelle page, donc angle différent).

**Au 2026-09-21 (lundi — 1 jour depuis le dernier run) :**

- Vérification de process, plus poussée que d'habitude suite à une fausse
  alerte pendant ce run : `git fetch origin main --quiet` (réf unique) a
  pourtant renvoyé un `origin/main` local **périmé** (`7ee625b`, commit du
  09-14) alors que le vrai `main` distant était déjà à `3ca1b15` (commit du
  09-20, tip de la branche de session). Un `git fetch origin --quiet` complet
  (toutes les branches) a corrigé le cache local et révélé le bon état :
  `origin/main` == `3ca1b15` == HEAD de la branche de session, **aucun retard
  réel**. Nouvelle leçon (voir "Erreurs commises et corrigées") : même un
  fetch à réf unique documenté comme fiable le 09-17/09-20 peut laisser un
  cache périmé sur ce dépôt — la vérification fiable est de comparer le SHA
  d'`origin/main` (après un fetch complet, pas partiel) au dernier commit de
  ce journal, jamais de se fier au seul message "Everything up-to-date" d'un
  `git push`.
- `curl` en prod (`kotastudio.fr`) : confirmé que le travail du 09-20 est bien
  déployé — `/creation-refonte-site-internet-haute-savoie` et `/agence-web-lyon`
  répondent 200, `data-page-schema` présent et JSON valide sur les deux,
  `sitemap.xml` à jour (6 pages villes/régionale + guide prix + 4 projets),
  corps de page (texte des FAQ) présent dans le HTML brut sans JS. Rien de
  cassé, rien de régressé depuis le 09-20.
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch,
  sans connexion, jamais le nom de marque) : **kotastudio.fr toujours absent
  partout**, attendu (1 jour depuis le dernier run, page la plus récente —
  Haute-Savoie — n'a qu'un jour). Kreaxion toujours présent sur "création
  site internet Saint-Julien-en-Genevois", "création site vitrine
  Haute-Savoie" et "refonte site internet Haute-Savoie" (3/9 requêtes,
  inchangé). Aucun nouveau concurrent observé.
- Recherche du lundi (étape 5) faite avant de choisir le chantier : rien qui
  remette en cause la stratégie actuelle. Détail sous "Techniques apprises".
- Chantier du jour : **enrichissement du schema.org de la page d'accueil**
  (`Service` par prestation + `hasOfferCatalog` sur le `ProfessionalService`),
  priorité n°8 de "Chantiers en attente" depuis le 09-17 — la home n'avait
  qu'un `ProfessionalService` générique, sans détail des offres. Respecte
  l'alternance (dernier chantier, 09-20, était une page ville/régionale).
  Genève reste la seule page ville bloquée (positionnement à clarifier).

**Au 2026-09-20 (dimanche — 3 jours depuis le dernier run, pas de run les 18/19) :**

- Avant toute chose, vérification de process : `origin/main` en HEAD était bien
  `8d774a3` (dernier commit de journal du 09-17), donc le run précédent était
  réellement déployé — pas de répétition du problème du 09-16. Une première
  tentative de `git push origin HEAD:main` a semblé indiquer "Everything
  up-to-date" avant même la vérification, ce qui a bien failli être interprété
  à tort comme un signe que 3 jours de commits locaux non poussés existaient :
  en réalité un `git fetch` combiné avait échoué sur une deuxième réf absente
  (même piège que documenté le 09-17) et laissé un `origin/main` local
  périmé en cache un instant. Un `git fetch origin main` seul a confirmé que
  tout était bien à jour. Aucune perte de travail, juste une fausse alerte —
  reconfirme la note du 09-17 : ne jamais combiner `git fetch origin <branche
  A> <branche-de-session-absente>` dans une seule commande.
- `curl` en prod : homepage (corps de page pré-rendu, JSON-LD `ProfessionalService`
  statique), les 4 pages villes (title/canonical corrects, `data-page-schema`
  présent), page prix (title correct). `sitemap.xml` et `llms.txt` conformes à
  ce qui est documenté le 09-17. Rien n'a bougé côté code depuis le 09-17.
- Recherche des 7 requêtes commerciales + 2 informationnelles (WebSearch, sans
  connexion, jamais le nom de marque) : **kotastudio.fr toujours absent
  partout**, attendu (3 jours depuis le dernier run, la page la plus récente
  avant aujourd'hui — Lyon — n'a que 4 jours, largement sous le délai
  d'indexation Google). Kreaxion toujours présent sur "création site internet
  Saint-Julien-en-Genevois", "création site vitrine Haute-Savoie" et "refonte
  site internet Haute-Savoie". Aucun nouveau concurrent observé par rapport
  aux runs précédents sur les 9 requêtes.
- Chantier du jour : **6e page, régionale cette fois — "Création et refonte de
  site internet en Haute-Savoie"**, priorité n°1 de "Chantiers en attente"
  depuis le 09-16 (Haute-Savoie était notée "prochaine ville à faire, rien ne
  la bloque"). Respecte l'alternance (dernier chantier, 09-17, était
  technique).

**Au 2026-09-17 :**

- Vérifié en production avant d'agir : `git ls-remote origin` confirmait
  `refs/heads/main` = `2be4acf` (commit de journal du 09-16), donc le run
  d'hier était bien réellement déployé (pas une répétition du problème du
  09-16 : ici tout était cohérent). Note de process : `git fetch origin main
  claude/cool-johnson-6ko7n7` a échoué (branche de session absente côté
  origin) et a laissé `origin/main` local sur un ref périmé — un
  `git fetch origin main` seul, sans deuxième réf inexistante dans la même
  commande, donne le bon résultat. À refaire simplement la prochaine fois
  si le même faux-positif apparaît.
- `curl` en prod : page Lyon (title/description/canonical corrects, JSON-LD
  `ProfessionalService` présent), page d'accueil (corps de page bien
  pré-rendu dans le HTML brut, `<div id="root">` non vide). `sitemap.xml`,
  `llms.txt`, `robots.txt` conformes à ce qui est documenté le 09-16.
- Recherche des 7 requêtes commerciales + 2 informationnelles : **kotastudio.fr
  toujours absent partout**, attendu (1 jour depuis le dernier run, la page
  la plus récente — Lyon — n'a qu'un jour). Kreaxion toujours présent sur
  plusieurs requêtes Haute-Savoie/Genevois. Marché "agence web Lyon"
  toujours aussi concurrentiel (mêmes acteurs qu'hier : Beaucoup Studio,
  Digital Unicorn, Alteo, Les Globules, Kailimer). Rien de nouveau côté
  concurrence.
- Chantier du jour : **prerendering du JSON-LD structuré** (Service/
  BreadcrumbList/FAQPage/HowTo), priorité n°1 des "Chantiers en attente"
  depuis le 09-15 — jusqu'ici injecté uniquement côté client (`useEffect`),
  donc invisible pour GPTBot/ClaudeBot/PerplexityBot alors même que le corps
  de page (texte visible) est pré-rendu depuis le 09-15. Respecte
  l'alternance (dernier chantier, 09-16, était une page ville).

**Au 2026-09-16 :**

- Vérifié en production avant d'agir : `git log` sur `main` s'arrêtait à
  `7ee625b` (journal du 09-14) — **le commit du 09-15 (prerendering du
  corps de page, `7703663`/`c002315`) n'avait jamais été mergé sur `main`**,
  resté sur la branche de session `claude/cool-johnson-2048y0` sans PR.
  Corrigé en tout début de run (fast-forward de `main`, déjà à jour côté
  `origin` au moment du push — probablement synchronisé entre-temps par
  un autre mécanisme). Sans cette vérification, le prerendering du 09-15
  aurait été documenté comme "fait" alors qu'il n'était pas réellement en
  ligne. Leçon retenue sous "Erreurs commises et corrigées".
- `curl` en prod ensuite : pages villes (Saint-Julien, Annecy, Annemasse),
  page prix, homepage — title/description/canonical corrects, corps de
  page bien pré-rendu (vérifié texte réel dans le HTML brut de la page
  Annemasse, ex. la FAQ bureau). `sitemap.xml`, `llms.txt`, `robots.txt`
  conformes à ce qui est documenté le 09-15.
- Recherche des 7 requêtes commerciales + 2 informationnelles :
  **kotastudio.fr toujours absent partout**, attendu (1 jour depuis le
  dernier run). Kreaxion toujours présent sur plusieurs requêtes
  Haute-Savoie/Genevois, rien de nouveau côté concurrence.
- En préparant le chantier du jour (page ville Lyon, voir plus bas), gap
  trouvé dans `llms.txt` **antérieur au suivi de ce journal** (présent
  depuis le tout premier commit SEO, `7216b4e`) : les fiches
  "Markus Immobilier" et "Sensoria" affirmaient des localisations
  précises ("Lyon/Villeurbanne", "Belgique") qui n'existent nulle part
  ailleurs sur le site (`content.js` ne contient aucune de ces deux
  informations). Donner comme fait établi à un crawler IA une localisation
  client jamais vérifiée est exactement le type d'erreur interdit par la
  règle "n'invente jamais" — corrigé aujourd'hui (voir "Chantiers faits").
- Chantier du jour : **5e page ville, "Agence web à Lyon"**, priorité n°1
  de "Chantiers en attente" depuis le 09-10. Respecte l'alternance
  (dernier chantier, 09-15, était technique).

**Au 2026-09-15 :**

- Vérifié en production avant d'agir : `git log` confirmait que rien n'avait
  bougé depuis le commit de journal du 09-14 (`7ee625b`). `curl` sur les 3
  pages villes, la page prix et une page projet : title/description/
  canonical toujours corrects. Recherche des 7 requêtes commerciales + 2
  informationnelles (détail sous "Historique des positions mesurées") :
  **kotastudio.fr toujours absent partout**, attendu (1 jour depuis le
  dernier run, largement sous le délai d'indexation). Kreaxion toujours
  présent sur plusieurs requêtes Haute-Savoie/Genevois, rien de nouveau.
- Chantier du jour : **prerendering du contenu texte (corps de page)**,
  priorité 2 de "Chantiers en attente" depuis le 09-07/09-08, jusqu'ici
  bloqué par le risque perçu (Playwright/Chromium indisponible dans le
  build Vercel). Résolu aujourd'hui sans cette dépendance — voir
  "Chantiers faits" pour le détail technique. C'est un chantier technique,
  pas une page ville, ce qui respecte la règle d'alternance (dernier
  chantier, 09-14, était une page ville).

**Au 2026-09-14 (lundi — 4 jours depuis le dernier run, pas de run les 11/12/13) :**

- Vérifié en production avant d'agir (pas seulement le journal) : les 2
  pages villes, la page prix (`/combien-coute-un-site-internet`) et
  `/projets/tel-and-cash` renvoient toujours title/description/canonical
  corrects en `curl`. `sitemap.xml` et `llms.txt` conformes à ce qui est
  documenté le 09-10. Rien n'a bougé côté code entre le 09-10 et
  aujourd'hui (`git log` : dernier commit avant ce run = `d949e34`, le
  commit de journal du 09-10). Placeholders légaux (`legal.company.*`
  dans `content.js`) toujours non remplis — aucune info fournie par Yanis
  depuis le dernier run.
- Recherche des 7 requêtes commerciales + les 2 requêtes informationnelles
  liées à la page prix (`combien coûte un site internet`, `combien coûte
  un site vitrine`) : **kotastudio.fr absent partout**, sans surprise (7
  jours depuis Saint-Julien, 5 depuis Annecy, 4 depuis la page prix —
  toujours sous le délai d'indexation Google de plusieurs semaines).
  Détail dans "Historique des positions mesurées". Nouveau concurrent
  observé plusieurs fois sur les requêtes Haute-Savoie/Saint-Julien :
  **Kreaxion** (apparaît sur 3 des 7 requêtes) — à surveiller, pas
  d'action requise pour l'instant.
- Recherche du lundi (étape 5) faite avant de choisir le chantier :
  **FAQ rich results supprimés par Google depuis le 7 mai 2026** (le
  déroulant FAQ dans les résultats de recherche n'existe plus, quelle que
  soit la présence du JSON-LD `FAQPage`). Détail et implication pour ce
  site sous "Techniques apprises".

**Au 2026-09-10 :**

- Vérifié en production avant d'agir : les fixes canonical (09-08) et les 2
  pages villes (09-07, 09-09) tiennent toujours — `curl` sur les 2 pages
  villes et `/projets/tel-and-cash` renvoie title/description/canonical
  corrects. `sitemap.xml`, `llms.txt`, `robots.txt` conformes. Corps de
  page toujours vide dans le HTML brut sur toutes les routes (SPA sans
  SSR) — problème GEO de fond non résolu, inchangé depuis le 09-07.
- Nouvelle page de fond ajoutée aujourd'hui : `/combien-coute-un-site-internet`
  (prix, délais, inclus, landing vs sur-mesure, SEO). Voir "Chantiers
  faits" pour le détail.
- `npm run build` échouait avant tout (`vite: not found`) — `node_modules`
  absent au démarrage de cette session, comme le 09-09. `npm install` fait
  en début de run (dépendances de `package-lock.json` existant, rien
  changé côté versions). Se reproduit à chaque session sans état
  persistant — à ne plus noter comme un "problème", c'est structurel à cet
  environnement, juste refaire `npm install` avant tout `npm run build`.

**Au 2026-09-09 :**

- Vérifié en production avant d'agir : le bug de canonical corrigé hier
  (`63ea7a5`) tient bien — `curl` sur la page ville Saint-Julien-en-Genevois
  et sur `/projets/tel-and-cash` renvoie le canonical, title et meta
  description corrects, pas ceux de l'accueil. `sitemap.xml`, `llms.txt` et
  `robots.txt` conformes à ce qui est documenté hier.
- `npm run build` échouait avant tout (`vite: not found`) car
  `node_modules` n'existait pas dans cet environnement de session — `npm
  install` fait au début du run (dépendances du `package-lock.json`
  existant, rien de changé côté versions). À refaire si un futur run
  démarre aussi sans `node_modules`.

**Au 2026-09-08 :**

- Vérifié en production (`curl` sur `kotastudio.fr`) : le commit d'hier
  (page ville Saint-Julien-en-Genevois) est bien live sur `main` et déployé.
  Mais en inspectant le HTML brut de cette page ville et des pages projet,
  **le `<link rel="canonical">` valait toujours `https://kotastudio.fr/`
  (l'accueil), sur toutes les routes sans exception** — corrigé aujourd'hui,
  voir "Chantiers faits". Voir aussi la note de processus ci-dessous.
- Note de processus (pas un fait sur le site, mais sur ce run) : les
  instructions génériques de la session assignaient une branche de travail
  dédiée, mais les deux commits d'hier (`9c1d00a`, `f4df48c`) étaient déjà
  sur `main` sans commit de merge — confirmant que la pratique établie de
  cette routine SEO quotidienne est bien le push direct sur `main`, comme
  demandé explicitement dans les instructions de tâche ("Commit direct sur
  main"). Ce run a suivi la même pratique.

**Au 2026-09-07 :**

- Le site est une **SPA React pure, sans SSR ni prerendering** (Vite build
  standard). Vérifié en `curl`-ant `https://kotastudio.fr/` directement : le
  HTML brut servi ne contient **que `<div id="root"></div>` vide** — tout le
  contenu (titres, textes, sections) n'existe qu'après exécution du JS côté
  client. Googlebot sait rendre le JS (avec un délai, "second wave" indexing)
  donc ce n'est pas bloquant à 100% pour Google, mais c'est un **problème réel
  et non résolu pour le volet GEO** : GPTBot, ClaudeBot, PerplexityBot et la
  plupart des crawlers IA n'exécutent généralement PAS le JavaScript et ne
  verront donc **rien** sur n'importe quelle page du site tant que ce n'est
  pas corrigé. Voir "Chantiers en attente" — non traité aujourd'hui, trop
  risqué pour un run non supervisé (voir raisons plus bas).
- Avant ce run, le site ne ciblait **aucune requête géographique commerciale** :
  aucune page ne mentionnait Saint-Julien-en-Genevois, Annecy, Annemasse,
  Genève ou Lyon dans son contenu (seule mention dans le JSON-LD global :
  `areaServed: "FR"`, générique). Seules pages existantes : accueil, 4 pages
  projet (`/projets/:slug`), mentions légales, politique de confidentialité.
- NAP (nom/adresse/téléphone) : téléphone cohérent partout où il apparaît
  (+33 6 68 82 33 96 — JSON-LD, WhatsApp, mentions légales). **Adresse
  postale absente du site** : le champ `legal.company.address` dans
  `content.js` est un placeholder `[Adresse complète du siège]`, jamais
  rempli. Impossible de vérifier la cohérence NAP avec la fiche Google
  Business tant que cette adresse n'est pas fournie — voir "Hypothèses à
  vérifier".
- Fondations SEO déjà en place (commits antérieurs, avant ce journal) :
  `robots.txt`, `sitemap.xml`, `llms.txt`, meta OG/Twitter, JSON-LD
  `ProfessionalService` de base, titres par page projet (mis à jour côté
  client, cf. `ProjectPage.jsx`).

---

## Chantiers faits

### 2027-01-02 (samedi) — Page La Roche-sur-Foron réécrite (5 → 8 questions propres au Pays Rochois)

- **Pourquoi** : item 57(c), avant-dernière page sur l'ancien modèle. La core update de janvier est annoncée mais pas lancée (status.search.google.com lu le jour même) : réécriture permise.
- **Concurrents** (`extended`) : au moins 8 pages dédiées à la ville. Lues : belpub-signaletique (3 semaines), agence-web-locale (0 € à la création puis abonnement, 14 jours), altitude-dev (43 avis Google), md-agency (population Insee, résultats clients anonymes), grrrr.fr. Vus dans les résultats seulement : boondooa ×2, dieupart.
- **Fait** (`src/data/cities.js`) : nouvelles Q site d'un artisan du bâtiment, ouverture d'un commerce (délais d'autorisation), Mondiaux de cyclisme 2027, Google et ChatGPT ; Q délai tournée vers la Foire de Rochexpo ; choix de l'agence, prix et relais locaux réécrits. Questions « bureau » (fondue en Q1) et « inclus » (liste conservée sous la question prix) retirées. Études de cas HCE BTP, Tel & Cash et Markus liées. Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2027-01-02) et llms.txt à jour.
- **`CityPage.jsx`** : `answerLinks` accepte maintenant l'index 2 (source sous la question délai, après les étapes) ; aucune autre ville ne s'en sert.
- **Sources lues le jour même** : Insee RP2023, EMP2, CC du Pays Rochois (EPCI 247400724 : construction 900 emplois sur 9 368 = 9,6 %) ; livret d'accueil des commerçants 2025-2026 de la Ville (PDF) ; rochexpo.com (Foire du 1er au 10/05/2027) ; calendrier officiel des Mondiaux (PDF du 05/11/2026, relu en image : cycle speedway le 30/08, cyclisme en salle du 3 au 5/09).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (8/8) ; 1 H1, canonical exact, aucun lien interne cassé ; 5 liens sources en 200 ; dateModified 2027-01-02. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur La Roche, Cluses et l'accueil ; captures mobiles du haut de page et de 3 questions relues.
- **Décidé de NE PAS faire** : citer le polo-vélo (la presse de 2025 le place à La Roche, le programme officiel à Vétraz-Monthoux) ; donner la fréquentation de la Foire (chiffres de presse, contradictoires pour 2025) ; donner le tarif de l'office de tourisme (non trouvé) ; parler d'une aide du Pays Rochois pour les sites (aucun règlement trouvé).
- **Ne pas refaire avant début avril 2027**, sauf erreur ou échéances de l'item 58(b).


### 2027-01-01 (vendredi) — Guide aides passé à 2027 + aide de Rumilly reconduite (guide et page Rumilly)

- **Pourquoi** : item 56(b), prioritaire. Trois règlements cités prenaient fin le 31/12/2026 et le guide était titré « 2026 ».
- **Trouvé aux sources primaires, lues le jour même** :
  - Rumilly : délibération 2026-10-15 du 05/11/2026 (PDF scanné, pages 1 et 2 lues en image), dispositif renouvelé pour **2027 et 2028**, crédits à voter chaque année. Délibération 2026-10-16 du même jour : 6 682,62 € pour une mercerie, projet de 22 275,40 € HT avec e-commerce.
  - Pays du Mont-Blanc : nouveau règlement du 23/09/2026 sur le nouveau site 2026.ccpmb.fr, valable jusqu'au **31/12/2027** ; effectif « inférieur à 10 » au lieu de 10 inclus.
  - Région : règlement révisé le 29/05/2026 (media/221, lié depuis la fiche) : il cite les **« sites marchands »** ; buralistes et pharmacies à 50 % dès 4 000 € HT.
  - Annemasse : règlement 2024 toujours en ligne, sans date de fin ; (Re)bond demandable jusqu'au 30/06/2027.
  - Chamonix : ECOPROX terminé le 31/12/2026, rien à l'ordre du jour du conseil du 16/12 (PDF lu en image). Conseils des 17 et 27/11 non lus.
- **Fait** : `websiteAidFaqs` Q1 à Q9 (Q9 : date seulement), title, H1, meta et sources du guide passés à 2027 ; page Rumilly Q4, meta description et 2 liens sources. Sitemap (lastmod 2027-01-01) et llms.txt à jour. URL inchangées.
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (9/9 et 5/5) ; 1 H1, canonical exact, aucun lien interne cassé ; dateModified 2027-01-01. Liens sources en 200, sauf Légifrance (403 aux robots, lien ancien). iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur les 2 pages et l'accueil ; captures mobiles relues.
- **Décidé de NE PAS faire** : nommer la mercerie (acte public, mais elle n'est pas cliente) ; réécrire le reste de la page Rumilly ; changer la mention « art. 293 B » et les seuils de TVA (voir « Hypothèses à vérifier ») ; toucher la Q4 Annemasse (toujours exacte).


### 2026-12-31 (jeudi) — Page Chambéry / Aix-les-Bains réécrite (5 → 8 questions propres au territoire)

- **Pourquoi** : item 55(b), page suivante sur l'ancien modèle (inchangée depuis le 29/11).
- **Concurrents** (`extended`) : 2 pages lues via WebFetch. agence-dilo.fr : dès 990 €, aucun délai, avis dont une avocate à Chambéry. herewecom.fr (Saint-Alban-Leysse) : ni prix ni délai, 4 clients nommés. Vus dans les résultats seulement : boondooa, kiwi-interactive, sw-siteinternet, cappuccino, axoneandpartners, nouvel-oeil, limporia. Le journal du 29/11 (« 100 % annuaires ») était donc faux, même cause que l'erreur du 23/12.
- **Fait** (`src/data/cities.js`) : nouvelles Q médecin ou kiné, commerce et office de tourisme, traduction à Aix-les-Bains, logement loué à des curistes ; choix de l'agence, prix, délai et Google réécrits. Q « bureau » fondue en Q1, Q « inclus » retirée (liste conservée sous la question prix). Études de cas Tel & Cash, Imperium Hortis et Markus liées. Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-31) et llms.txt à jour.
- **Sources lues le jour même** : Insee RP2023, EMP2, Grand Chambéry (santé humaine 7 513 emplois sur 72 505 = 10,4 %) ; art. R. 4127-19-1 (Ordre des médecins) et R. 4321-67-1 (Ordre des kinés, PDF) ; guide du partenaire 2026 de Grand Chambéry Alpes Tourisme (p. 5 relue en image : 148 € et 178,50 € TTC, +20 % hors agglomération) ; bilan de l'été 2024 d'Aix-les-Bains Riviera des Alpes (page clientèles relue en image : 17,7 % de nuitées étrangères ; curistes de mai à septembre : 10 879 + 1 364). Les 18 jours de cure : fiche justice.fr, lue dans l'extrait de recherche seulement (service-public et ameli non lisibles) ; la page citée répond en 200.
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (8/8) ; 1 H1, canonical exact, aucun lien interne cassé ; liens sources en 200 ; dateModified 2026-12-31. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Chambéry, Cluses et l'accueil ; captures mobiles du haut de page et de 3 questions relues.
- **Décidé de NE PAS faire** : parler d'une aide de Grand Chambéry pour les sites (aucun règlement trouvé) ; donner le nombre annuel de curistes (18 383 à plus de 35 000 selon les sites) ; parler de la baisse du remboursement des cures (en attente de la Haute Autorité de santé, au plus tard le 01/06/2027) ; affirmer une règle sur le numéro d'enregistrement des meublés à Aix (sources secondaires seulement).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou échéances de l'item 56(c).

### 2026-12-30 (mercredi) — Page Cluses réécrite (5 → 8 questions, axée sur la sous-traitance industrielle)

- **Pourquoi** : item 54(b), page suivante sur l'ancien modèle.
- **Concurrents** (`extended`) : 10 résultats dédiés à Cluses (boondooa, wai31, oxso-digital, genlead, agence-web-locale, digicimes, altitude-dev ×2, duvaldvl, webfrance dès 999 €). Lus via WebFetch : duvaldvl.com (Sallanches, dès 1 500 €, angle décolletage, aucun client nommé) et digicimes.com (Passy, dès 1 000 € HT, « quelques semaines », 6 réalisations montrées, aucune à Cluses). L'angle industriel est donc déjà pris : la page se distingue par les sources, les salons, la confidentialité et Soutraico.
- **Fait** (`src/data/cities.js`) : nouvelles Q choix de l'agence, photos de pièces et confidentialité, où être visible (Soutraico), recrutement, Google et ChatGPT ; Q délai tournée vers les salons ; Q sous-traitant et prix réécrites. Questions « bureau » et « inclus » retirées (bureau repris en Q1, liste conservée sous la question prix). Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-30) et llms.txt à jour.
- **Sources lues le jour même** : Insee RP2023, EMP2, CC Cluses-Arve et Montagnes (métallurgie et produits métalliques 5 053 emplois sur 21 491 = 23,5 %) ; sndec.com/chiffres-cles (69 % des entreprises en Haute-Savoie ; page datée « © 2020 », CA 2019) ; soutraico.fr/a-propos ; global-industrie.com (15-18/03/2027, Eurexpo Lyon) ; salon-simodec.com (7-10/03/2028).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (8/8) ; 1 H1, canonical exact, aucun lien interne cassé ; dateModified 2026-12-30. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Cluses, Thonon et l'accueil ; captures mobiles du haut de page et de 3 questions relues.
- **Décidé de NE PAS faire** : dire que Soutraico est gratuit (tarif non trouvé) ; citer une aide de Cluses-Arve et Montagnes pour les sites (aucun règlement trouvé ; le Fonds Air Entreprises vise la qualité de l'air) ; parler de l'aide du Pays du Mont-Blanc pour Sallanches (règlement qui se termine le 31/12) ; donner la part de la production nationale (« 65 % » vient de sources des années 1960 à 1990).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou échéance de l'item 55(c).

### 2026-12-29 (mardi) — Page Thonon-les-Bains réécrite (5 → 8 questions propres au territoire)

- **Pourquoi** : item 53(c) ; page la plus ancienne encore sur l'ancien modèle (18/11), prix, délai et inclus communs aux autres villes.
- **Concurrents** (`extended`) : 2 pages lues via WebFetch. oxso-digital.fr : aucun prix, aucun délai, pas d'adresse, 5 sites montrés. lescreavores.fr : 1 500 € HT, 2-3 semaines, pied de page à Metz, aucun client nommé. Vus dans les résultats seulement : genor, agence-web-locale, tezdev, domdub, agenceguddelmoni. Le journal du 18/11 (« que des annuaires ») était donc faux, même cause que l'erreur du 23/12.
- **Fait** (`src/data/cities.js`) : nouvelles Q clients qui travaillent en Suisse, où être visible en plus du site, meublé de tourisme, Google et ChatGPT ; l'ancienne Q saison devient « touristes du Léman », chiffrée ; choix de l'agence, prix et délai réécrits. La question « inclus » est retirée (liste conservée sous la question prix). Études de cas HCE BTP, Imperium Hortis et Markus liées. Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-29) et llms.txt à jour.
- **Sources lues le jour même** : guide partenaires 2026 des offices de Thonon et Destination Léman (PDF, p. 5 relue en image : 43,3 % de touristes étrangers, dont Suisse 41 %, Allemagne 4 %, Italie 3 %, du 01/01 au 17/10/2025 ; 347 000 visites web ; adhésion 2026 à 100 € HT commerce de proximité, 135 € HT restauration) ; Insee Analyses n° 145 (13 652 frontaliers sur 39 812, 34,3 %, 2018) ; thonon.taxesejour.fr (télédéclaration ; numéro national « désormais prévu au premier trimestre 2027 »).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (8/8) ; 1 H1, canonical exact, aucun lien interne cassé ; dateModified 2026-12-29. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Thonon, Annecy et l'accueil ; captures mobiles du haut de page et de 3 questions relues.
- **Décidé de NE PAS faire** : parler des bateaux CGN Thonon-Lausanne (nombre de traversées contradictoire selon la presse) ; parler d'une aide de Thonon Agglomération (aucun règlement trouvé) ; détailler le changement d'usage ou la compensation (règlement municipal non lu, ville-thonon.fr bloque les robots) ; appliquer les chiffres touristiques à Évian (hors périmètre du guide).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou échéances de l'item 54(d).

### 2026-12-28 (lundi) — Page Lyon réécrite (5 → 7 questions propres à la ville) + Q2 de la page IA corrigée

- **Pourquoi** : item 52(c) ; page inchangée depuis le 16/09 (sauf le lien Markus), prix, délai et inclus identiques aux autres villes.
- **Concurrents** (`extended`) : 2 pages lues via WebFetch. foch.agency (Lyon 6e) : 5 pages 1 099 € HT, environ 6 semaines, exemples anonymes. digitalunicorn.fr : vitrine dès 1 500 €, 3 semaines, clients nommés. Vus dans les résultats seulement : agence-dilo dès 990 €, ixagence dès 590 €, websaas, devexia dès 199 €, meilleur-site-web (990 € + 79 €/mois), novius, akaru, alteo, evolyon, palmsquare. Plusieurs offres lyonnaises sont par abonnement.
- **Fait** (`src/data/cities.js`) : nouvelles Q client réel dans l'agglomération (Markus Immobilier), ZTL de la Presqu'île, page par arrondissement, abonnement ou achat ; choix de l'agence, prix et délai réécrits. Les Q « agence à Lyon ? » et « pourquoi la Haute-Savoie ? » sont fondues dans la Q1 ; la Q « inclus » est retirée (liste conservée sous la question prix). Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-28) et llms.txt à jour.
- **Page IA, Q2** : Google a supprimé la page « AI features » le 02/12 (301 vers le guide « AI optimization », màj 09/12). Texte, lien et date mis à jour : llms.txt ignoré par Google, page indexée avec extrait, site inclus dans le réglage Search Console.
- **Sources lues le jour même** : mobilites.grandlyon.com/presquile-les-acces et l'actualité grandlyon.com du 30/11 (màj 09/12) : ZTL ouverte à tous du lundi au vendredi 6 h-20 h depuis le 09/12 ; guide Google en français.
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (7/7 sur les 2 pages) ; 1 H1, canonical exact, aucun lien interne cassé. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Lyon, page IA, Annecy et l'accueil ; captures mobiles de 4 questions de Lyon relues.
- **Décidé de NE PAS faire** : parler de la rue Grenette (sources contradictoires sur sa réouverture effective) ; parler du fonds d'urgence de la Métropole (dépenses jusqu'au 31/12, rien trouvé sur les sites internet) ; citer les prix des concurrents ; dire que Kota revient moins cher qu'un abonnement (coût annuel du domaine et de l'hébergement inconnu).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou changement des horaires de la ZTL.

### 2026-12-27 (dimanche) — Page Haute-Savoie réécrite, axée sur la refonte (5 → 7 questions)

- **Pourquoi** : item 51(b) ; cible « refonte site internet Haute-Savoie » ; prix, délai et inclus étaient presque identiques aux pages villes.
- **Concurrents** (`extended`) : 2 pages ouvertes. Wiizup (Viuz-en-Sallaz) : refonte 1 500-2 500 € simple, 2 500-4 500 € PME, aucun délai, aucun client nommé. agence-web-74.fr : vitrine 2 500-7 000 €, 4-8 semaines, aucun client nommé, adresse absente de la page. Vus dans les résultats seulement : 123web, weblax, agence-web-bonneville (refonte dès 490 € HT), montpc, peakcl (Savoie).
- **Fait** (`src/data/cities.js`) : nouvelles Q garder ses positions Google, site Wix ou d'une autre agence, une page par ville ou par métier ; zone, prix, délai et refonte/création/mise à jour réécrits. La question « inclus » est retirée (liste conservée sous la question prix). Études de cas Imperium Hortis, Magnum Sécurité et HCE BTP liées. Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-27) et llms.txt à jour.
- **Sources lues le jour même** : Google Search Central, déplacement de site (màj 20/08/2026 : redirections gardées au moins 1 an, pas de renvoi massif vers l'accueil, quelques semaines ou plus) ; règles antispam (màj 23/11/2026, « doorway abuse ») ; aide Wix (hébergement sur ses serveurs), lue via WebFetch.
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (7/7) ; 1 H1, canonical exact, aucun lien interne cassé ; dateModified 2026-12-27. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Haute-Savoie, Annemasse, Annecy, Lyon et l'accueil ; captures mobiles de 5 questions relues.
- **Décidé de NE PAS faire** : annoncer une refonte à 790 € (jamais publié ailleurs : la refonte suit la grille du site sur-mesure, dès 1 290 €) ; citer les prix des concurrents (publicité comparative) ; ajouter des chiffres Insee sur le département (sans utilité pour le prospect).
- **Ne pas refaire avant fin mars 2027**, sauf erreur.

### 2026-12-26 (samedi) — Page Annecy réécrite (5 → 7 questions propres à la ville)

- **Pourquoi** : item 50(b) ; page inchangée depuis le 09/09, réponses quasi identiques aux autres villes.
- **Concurrents** (`extended`, extraits de recherche sauf mention) : websaas dès 249 €, matixweb, site-web-annecy.fr (FAQ ouverte : bureau à Saint-Gervais-les-Bains, 1-2 semaines pour une landing, aucun client nommé), webfrance dès 999 €, tabb dès 990 €, amj74, agence455, agence-web-locale (erreur 500 à l'ouverture).
- **Fait** (`src/data/cities.js`) : nouvelles Q traduction pour les touristes, meublé de tourisme, agence immobilière, Google et ChatGPT ; choix de l'agence, prix et délai réécrits. La question « inclus » est retirée (liste conservée sous la question prix). Études de cas HCE BTP, Imperium Hortis et Markus liées. Intro et meta description refaites ; H1, title et URL inchangés. Sitemap (lastmod 2026-12-26) et llms.txt à jour.
- **Affirmation retirée** : l'ancienne page disait que tourisme et immobilier étaient « des secteurs fréquents » parmi les entreprises d'Annecy, sans source.
- **Sources lues le jour même** : Ville d'Annecy, portrait international (24 % des nuitées d'hôtel du bassin annécien par des étrangers en 2022 ; clientèle néerlandaise = 42 % du volume des nuitées en plein air, données 2019) ; grandannecy.declaloc.fr/macommune/annecy (numéro d'enregistrement obligatoire dans toutes les annonces, amende jusqu'à 5 000 €, changement d'usage dès la première nuit en résidence secondaire).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (7/7) ; 1 H1, canonical exact, aucun lien interne cassé ; dateModified 2026-12-26. iPhone 13 simulé et 1280 px : aucun débordement, 0 erreur JS sur Annecy, Annemasse et l'accueil ; captures mobiles de 2 questions relues.
- **Décidé de NE PAS faire** : citer les 44 % d'étrangers de l'été 2025 (territoire des Sources du lac, pas Annecy) ; parler des travaux du tunnel Courier (périmé dès janvier 2027) ; parler d'une aide du Grand Annecy (aucun règlement trouvé) ; donner la date du téléservice national des meublés (sources secondaires contradictoires).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou changement de la règle sur les meublés.

### 2026-12-25 (vendredi) — Accueil : zone géographique dans le title, la description et la FAQ (8 → 9 questions)

- **Pourquoi** : item 49(b) ; accueil en position 18,8 contre 10,9 avant (Search Console, 22/12). Constat : ni le title ni la meta description ne citaient une ville ou une zone, et l'accueil ne liait les pages villes que par le footer. Lien avec la baisse non prouvé (elle coïncide aussi avec la core update de décembre).
- **Fait** :
  - `index.html` : title (+ OG et Twitter) « Kota Studio — Création de sites web sur-mesure » → « Kota Studio — Agence web en Haute-Savoie, près de Genève ». « Agence web » choisi pour ne pas concurrencer la page départementale, titrée « Création et refonte de site internet en Haute-Savoie ». Description : Saint-Julien, Genève, 790 €, prix fixe, 14 jours.
  - `src/components/Faq.jsx` : « Vous travaillez avec qui, et où ? » scindée en « Où est basée l'agence Kota Studio ? » (adresse complète, zone) et « Avec quels types d'entreprises travaillez-vous ? » (4 clients réels en ligne). Champ `links` optionnel, affiché sous la réponse et hors JSON-LD : page prix (question 1), Saint-Julien, Annemasse, Annecy, Pays de Gex et Haute-Savoie (question 8).
  - Sitemap (accueil, lastmod 2026-12-25) et llms.txt (ligne Accueil).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (9/9) ; 1 H1 ; pages liées existantes. iPhone 13 simulé et ordinateur 1280 px : aucun débordement, 0 erreur JS, clic sur un lien testé, captures de la FAQ relues.
- **Décidé de NE PAS faire** : toucher au H1 « Un site qui vend, attire, convertit », au hero ou à l'ordre des sections (accueil validé par Yanis), même si le H1 ne contient aucun mot-clé ; écrire que Kota a « des clients » dans les villes citées (« prend des projets », voir erreur du 11/12) ; ajouter une date visible sur l'accueil.
- **Ne pas refaire avant fin mars 2027**, sauf erreur. Ancien title noté ci-dessus pour retour arrière si l'accueil continue de baisser.

### 2026-12-24 (jeudi) — Page Annemasse réécrite (5 → 7 questions propres à la ville)

- **Pourquoi** : item 48(b) ; « agence web annemasse » en position 40,2 (Search Console, 22/12), page inchangée depuis le 14/09, réponses quasi identiques aux autres villes.
- **Concurrents** (9 pages dédiées en `extended`, 3 ouvertes) : Les Créavores (1 500 € HT, pied de page à Metz), DBMC Web (dès 590 € HT, 2-4 semaines), G&O (1 700-3 400 €, 3-4 semaines) ; aucun client nommé sur ces 3 pages. Vus dans les résultats seulement : WebSaaS dès 249 €, Le Hub du Web, Genlead, agence-website, agence-web-locale, domoveillance.
- **Fait** (`src/data/cities.js`) : nouvelles Q aide d'Annemasse Agglo, commerce dans le centre piéton et tram 17, clients qui travaillent à Genève, Google et ChatGPT ; choix de l'agence, prix et délai réécrits. La question « inclus » est retirée (la liste reste sous la question prix). Études de cas Tel & Cash et Markus liées. Intro et meta description refaites ; H1, title et URL inchangés. Le lien vers le guide aides passe de la question prix à la question aide. Sitemap (lastmod 2026-12-24) et llms.txt à jour.
- **Sources lues le jour même** : règlement CC_2024_0150 (PDF) ; tram-pietonnisation.fr (rues piétonnes) ; hautesavoie.fr (inauguration du 17/10/2026) ; Insee Analyses n° 145 (19 958 frontaliers sur 40 063 actifs occupés, 49,8 %, 2018).
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible (7/7) ; 1 H1, canonical exact, aucun lien interne cassé. iPhone 13 simulé : aucun débordement, 0 erreur JS sur Annemasse, Pays de Gex et Lyon ; captures d'Annemasse relues.
- **Décidé de NE PAS faire** : citer les 63 % de frontaliers de la fiche 2024 du Genevois français (autre source que l'Insee, dénominateur à vérifier) ; citer « 20 à 25 % du chiffre d'affaires avec les Suisses » (article de 2022) ; parler de l'annuaire Côté Annemasse (site inaccessible depuis ce run, conditions non lues) ; écrire que des concurrents sont « à distance » (vérifié pour un seul).
- **Ne pas refaire avant fin mars 2027**, sauf erreur ou changement du règlement d'aide.

### 2026-12-23 (mercredi) — Page Pays de Gex réécrite (5 → 8 questions propres au territoire)

- **Pourquoi** : priorité n° 2 fixée le 22/12 : 170 impressions, position 29,1. Trois de ses cinq réponses (prix, délai, inclus) étaient quasi identiques aux autres villes.
- **Fait** (`src/data/cities.js`) : 8 Q/R. Nouvelles : clientèle frontalière (62 % des personnes en emploi travaillent en Suisse, 29 400 habitants, Insee 2018), prix et factures en CHF (economie.gouv.fr), .fr ou .ch (conditions du registre SWITCH, art. 2.6), Google et ChatGPT. Réécrites : choix de l'agence (dit clairement qu'il n'y a pas de bureau sur place), prix, délai, anglais. La question « inclus » est retirée : la liste reste affichée sous la question prix. Étude de cas HCE BTP liée en Q1. Intro et meta description refaites. H1, title et URL inchangés.
- `src/pages/CityPage.jsx` : `answerLinks` accepte `href` (source externe, nouvel onglet) en plus de `to`. Sitemap (lastmod 2026-12-23) et llms.txt à jour.
- **Vérifs** : build OK (39 routes) ; FAQPage = texte visible mot pour mot (8/8) ; 1 H1, canonical exact, aucun lien interne cassé. iPhone 13 simulé : aucun débordement, 0 erreur JS, captures relues ; Saint-Julien et Annemasse contrôlées aussi (gabarit commun), sans régression.
- **Décidé de NE PAS faire** : parler d'une aide locale (seule trace : « Mon commerce en ligne », article d'environ six ans, site de l'agglo en 503, rien de vérifiable) ; écrire sur la loi suisse de protection des données (texte officiel non lu) ; toucher à la page Saint-Julien (règle des 90 jours) ; créer une page.
- **Ne pas refaire avant fin mars 2027**, sauf erreur.


### 2026-12-22 (session avec Yanis) — Page Saint-Julien-en-Genevois réécrite

- **Pourquoi** : page n° 1 en impressions, passée de 8,9 à 13 sur sa requête, jamais retouchée depuis le 07/09, avec des réponses identiques aux autres villes.
- **Fait** : 5 → 7 questions propres à la commune (choisir une agence, boutique en ligne, clientèle France/Suisse, Google et ChatGPT, communes voisines), 4 études de cas liées, intro avec adresse et prix, meta description avec prix. H1, title et URL inchangés.
- **Ne pas refaire avant fin mars 2027** (règle des 90 jours), sauf erreur. Mesurer sa position dans Search Console chaque lundi.

### 2026-12-22 (mardi) — Core Web Vitals : suppression du saut de page au chargement des polices (CLS accueil mobile 0,124 → 0,000)

- **Pourquoi** : alternance (contenu 21/12, maillage 20/12 → technique, angle non pris depuis le 16/11). La page IA reçoit déjà 16 liens contextuels : la piste maillage 46b n'apportait rien. L'accueil mobile dépassait le seuil CLS de Google, et c'est là qu'arrive le trafic TikTok : le bouton « Réserver un appel » et le téléphone bougeaient sous le doigt.
- **Cause mesurée** : avec la police système, la phrase du hero prend 4 lignes au lieu de 3 et les 3 faits 2 lignes au lieu d'1 ; à l'arrivée d'Instrument Sans, tout remontait de ~55 px. Sur les guides et villes, l'icône du bouton « Retour à l'accueil » avait une largeur nulle avant le JS, puis l'en-tête grandissait de 20 px.
- **Fait** :
  - `src/index.css` : 7 `@font-face` de secours (« Instrument Sans Fallback », « Unbounded Fallback ») sur Arial / Roboto locales, avec `size-adjust` calculé sur le texte français réel du site (fontTools) et `ascent/descent-override` ; aucun fichier de police supplémentaire. Règle `iconify-icon:not(:defined)` (1em réservé).
  - `src/index.css` et `tailwind.config.js` : secours ajoutés dans les piles de polices (corps, titres).
- **Résultats (build local, iPhone 13 simulé, réseau lent)** : accueil 0,124 → **0,000** ; Annecy 0,035 → **0,000** ; page prix 0,040 → **0,000** ; Lyon 0,024 (titre sur 2 lignes en secours, 1 en final : dans le vert).
- **Contrôles** : build OK (39 routes) ; rendu final comparé ancien/nouveau build, élément par élément (position + taille), sur 5 pages en mobile et ordinateur : identique, sauf la barre de progression animée du hero. 0 erreur JS, scrollWidth 390. Captures secours/final relues.
- **Décidé de NE PAS faire** : pas de `preload` des polices (concurrence avec le CSS) ; pas de découpage du JS (731 Ko, 202 Ko compressés) ni de changement sur les vidéos/images de l'accueil (~1,2 Mo d'images au chargement, LCP ~4,9 s en réseau lent + CPU ×4) : risque de rendu, à traiter seul ; pas de nouveau contenu, donc ni date visible, ni lastmod, ni llms.txt, ni JSON-LD à changer (étape 4 sans objet).

### 2026-12-21 (lundi) — Page « Apparaître dans ChatGPT et les IA » : nouvelle Q5 « quelles sources citent-ils pour une entreprise locale ? » (6 → 7 Q/R)

- **Pourquoi** : alternance (maillage 20/12, contenu 19/12 → contenu) ; le catalogue des questions est saturé (152 `q:` sur le site, aucune question prospect évidente non couverte : textes, modification, paiement, fiche Google vs site, landing page… tous déjà traités) et la seule ville candidate proche (Sallanches) est déjà couverte par la page Cluses → pas de page mince. La recherche du lundi a apporté un fait nouveau, chiffré, daté et directement utile à un commerçant qui demande à une IA « comment être recommandé par ChatGPT / Google » : les outils IA ne citent pas les mêmes sources (AI Mode → fiche Google ; AI Overviews → site ; ChatGPT → sites + annuaires, presque jamais la fiche Google). Aucune page concurrente de la SERP locale ne le dit en français.
- **Sources lues aujourd'hui (pages primaires)** : Steady Demand (Ben Fisher), « AI Overviews and AI Mode both cite local businesses in almost opposite ways », publiée 22/08/2026, révisée 09/09/2026 : 3 992 requêtes AIO + 3 998 AI Mode, 50 métropoles, 10 métiers, 86 645 citations ; intention locale : AI Mode 79,8 % Maps/GBP / 12,8 % site ; AIO 3,1 % / 70,7 % (le chiffre « site » est une catégorie résiduelle, ~11,7 % de mauvais classement estimé). BrightLocal « Local AI Visibility Study », 13/11/2026 : 1 342 établissements, ~200 000 prompts, ~1,9 M citations ; GBP 28,5 % des citations, « by far, the most important source » pour AI Mode et AIO, « hardly used by ChatGPT » ; 93 % des domaines sources = sites d'entreprises. **Aucun des deux n'écrit le pays** ; tous les exemples sont américains (Phoenix AZ, Pittsburgh, New York, Los Angeles) → écrit « villes américaines » et « ces études portent sur les États-Unis ».
- **Fait** :
  - `src/lib/jsonld.js` : nouvelle Q5 dans `aiVisibilityFaqs` (insérée après la Q Business Hub), réponse directe en tête (« Pas les mêmes… fiche Google à jour et site indexable »), chiffres sourcés et datés, réserve explicite (« tendance, pas une règle », pas d'équivalent français trouvé) ; commentaire de sources complet ; `GUIDE_DATES` → updated « 21 décembre 2026 » (dateModified 2026-12-21).
  - `src/pages/AiVisibilityPage.jsx` : 2 liens sources sous la Q5 (« consultées le 21 décembre 2026 ») ; le lien d'étude de cas Markus Immobilier, indexé par position, passé de `i === 5` à `i === 6` pour rester sous la Q « Que fait Kota Studio ».
  - `public/sitemap.xml` : lastmod 2026-12-21 ; `public/llms.txt` : entrée de la page complétée.
- **Contrôles** : build OK (39 routes pré-rendues) ; HTML statique : 1 H1, 2 blocs JSON-LD, Article 2026-10-01 / 2026-12-21, **FAQPage 7/7 Q et R présentes mot pour mot dans le texte visible**, « 21 décembre 2026 » ×2, liens Steady Demand + BrightLocal + Markus présents. Mobile iPhone 13 (Playwright, vite preview) : scrollWidth 390 = viewport, 8 H2, 2 JSON-LD après hydratation, 0 erreur JS ; capture de la Q5 relue (rendu identique aux autres Q).
- **Décidé de NE PAS faire** : pas de chiffre d'adoption « 45 % des consommateurs » ni « 68 % des recherches locales avec AIO » (sources secondaires / Whitespark non relu) ; pas de modification de la Q4 (Business Hub relu : toujours « Outside the U.S., some listings can be claimed… », France non nommée → texte du 14/12 exact) ; aucune réécriture en réaction au core update (site non indexé) ; pas de nouvelle page ville Sallanches (déjà dans la page Cluses, cannibalisation).

### 2026-12-20 (dimanche) — Maillage interne : guide fiscal « charge ou amortissement, TVA » (1 → 4 liens contextuels)

- **Pourquoi** : alternance (contenu 19/12, maillage 18/12 → maillage) ; item 44b. Le guide publié la veille ne recevait qu'1 lien contextuel (page prix) + footer. Liens placés sous les questions où le lecteur se pose réellement la question fiscale, pas en vrac.
- **Fait** (aucun texte de FAQ modifié → aucun JSON-LD, date visible, `dateModified`, lastmod ni llms.txt à changer) :
  - `src/pages/RentOrBuyPage.jsx` : sous la Q2 « Site en location ou site acheté : lequel revient le moins cher ? », après le lien aides : « Les mensualités se déduisent plus vite : la location est-elle plus avantageuse fiscalement ? → » (répond à la Q7 du guide fiscal ; l'argument « c'est déductible » est le principal argument de vente des sites en location).
  - `src/pages/ArtisanSitePage.jsx` : sous la Q4 « Combien coûte un site internet pour un artisan ? » (qui écrit « TVA non applicable (art. 293 B du CGI) »), après le lien aides : « Micro-entrepreneur : pouvez-vous déduire ce prix, et que change « TVA non applicable » ? → ».
  - `src/pages/PrepareSitePage.jsx` : sous la Q6 « Quel budget prévoir avant de se lancer ? » (même mention TVA), après le lien prix : « Dans votre budget : charge ou amortissement, et TVA récupérable ou non → ».
- **Contrôles** : build OK (39 routes pré-rendues) ; HTML statique des 3 pages : 2 `href` vers le guide (contexte + footer) ; audit `dist/` hors header/nav/footer : guide fiscal reçu depuis **4 pages** (prix, location/achat, artisan, que préparer). Mobile iPhone 13 (Playwright, vite preview) : scrollWidth 390 = viewport sur les 3 pages, 0 erreur JS, capture de la page artisan relue (3 liens empilés, lisibles sur 2 lignes, rendu identique aux liens existants).
- **Décidé de NE PAS faire** : pas de lien depuis le guide aides (subvention ≠ fiscalité, décision du 19/12 maintenue) ; pas de lien depuis les pages villes (la Q prix des villes passe par `priceRelatedLinks`, réservé aux guides qui traitent la ville — règle 35b) ; pas de lien depuis l'accueil (sections validées) ; pas de ping IndexNow (ajout de liens seulement, texte inchangé).

### 2026-12-19 (samedi) — Guide « Site internet : charge ou amortissement, et quelle TVA ? » (`/site-internet-charge-ou-immobilisation`)

- **Pourquoi** : alternance (maillage 18/12, contenu 17/12, maillage 16/12) ; l'audit accessibilité du site (piste 43b) n'a rien trouvé à corriger. Question réelle posée par tout acheteur d'un site (« charge ou immobilisation », « amortir un site internet », « micro-entrepreneur déduire site »), non couverte (`grep` des `q:` : aucune Q sur la fiscalité). SERP = BOFiP, Bpifrance, cabinets comptables, qui ne parlent jamais du cas le plus fréquent du public Kota (TikTok → micro-entrepreneurs) ni de l'effet de la franchise de TVA du prestataire. Donnée propre au studio, déjà publiée et vérifiable : « TVA non applicable, art. 293 B du CGI » (`content.js > legal`, `Offer.jsx`, `Faq.jsx`) → prix affiché = prix payé. Une IA cite volontiers « un devis de 1 000 € HT coûte 1 200 € à un micro-entrepreneur en franchise ».
- **Sources lues aujourd'hui** : BOFiP BOI-BIC-CHG-20-30-30 (HTML récupéré, version en vigueur depuis le 01/03/2017, § 150-210 : site acquis utilisé plusieurs exercices = immobilisation incorporelle assimilée à un logiciel, amortissement linéaire sur la durée probable ; amortissement exceptionnel 12 mois abrogé pour les logiciels acquis depuis le 01/01/2017 ; logiciels ≤ 500 € HT en charges ; maintenance/actualisation/référencement annuaires = charges ; hébergement = charge ; nom de domaine suit le développement ; vitrine → e-commerce = nouveau logiciel) ; impots.gouv.fr « Je suis micro-entrepreneur, puis-je déduire des charges ? » (modifié le 14/10/2026 : pas de déduction au réel) ; fiche impots.gouv.fr « Les régimes réservés aux petites entreprises » 2026 (PDF, pdftotext : abattements 71/50/34 %, minimum 305 €, franchise TVA 85 000 € / 37 500 €, réformes LF 2025 et LF 2026 de la franchise **non entrées en vigueur**) ; Bpifrance Création (janvier 2026 : site « passif » non amortissable, durée ≤ 5 ans).
- **Fait** :
  - `src/lib/jsonld.js` : `SITE_TAX_PATH`, `siteTaxFaqs` (7 Q/R, H2 = questions réelles, réponse directe en tête : charge ou immobilisation ; micro-entrepreneur ; TVA récupérable ; « Combien coûte vraiment un site Kota Studio, TVA comprise ? » ; durée d'amortissement ; hébergement/domaine/maintenance ; location vs achat fiscalement), `buildSiteTaxJsonLd` (Article + BreadcrumbList + FAQPage), `GUIDE_DATES` (publié/màj 19/12). Commentaire de sources complet.
  - `src/pages/SiteTaxGuidePage.jsx` (gabarit du guide accessibilité, aucune nouvelle classe) : 4 cartes résumé sous Q1, liens contextuels Q4 → page prix, Q6 → guide nom de domaine, Q7 → guide location/achat ; avertissement « ne remplace pas l'avis de votre expert-comptable » ; 4 sources datées ; « Pour aller plus loin » → prix, aides, location/achat, mentions légales.
  - Route `App.jsx`, `generate-static-heads.mjs`, `prerender-body.mjs`, footer Guides (`content.js`), `sitemap.xml` (**37 URLs**, lastmod 2026-12-19), `llms.txt`.
  - Lien contextuel entrant : page prix, sous la Q1 (à côté du lien location/achat) : « TVA, charge ou amortissement : ce que votre site vous coûte vraiment → » (texte FAQ inchangé → pas de changement de date ni de lastmod).
  - Le désaccord BOFiP (site acheté = immobilisation) / Bpifrance (vitrine = charge) est **dit tel quel** dans la Q1, avec renvoi à l'expert-comptable, au lieu de trancher.
- **Contrôles** : build OK (39 routes pré-rendues) ; HTML statique : 1 H1, canonical propre, pas de noindex, 2 blocs JSON-LD, Article 2026-12-19/2026-12-19, **FAQPage 7/7 Q et R présentes mot pour mot dans le texte visible**, « 19 décembre 2026 » visible ; 73 blocs JSON-LD dans `dist/`, 0 invalide ; page prix : 2 `href` vers le guide (contexte + footer). Mobile iPhone 13 (Playwright, vite preview) : scrollWidth 390 = viewport sur le guide et la page prix, 8 H2, 2 JSON-LD après hydratation, 0 erreur JS ; capture des cartes relue (rendu identique aux autres guides). axe-core : 0 violation sur la nouvelle page.
- **Décidé de NE PAS faire** : pas de chiffre de durée d'amortissement « conseillée » (1, 3 ans…) hors Bpifrance (aucun texte officiel) ; pas de seuils de franchise 2027 (non publiés ; réformes LF 2025/2026 non entrées en vigueur) ; aucune affirmation sur ce que mentionnent les factures Kota (seuls les tarifs publiés disent « TVA non applicable ») ; pas de `HowTo` (pas de procédure) ; pas de lien depuis l'accueil (sections validées) ; pas de lien depuis le guide aides (sujet différent : subvention ≠ fiscalité) — à reconsidérer au maillage.

### 2026-12-18 (vendredi) — Maillage interne : guide « accessibilité » (1 → 4 liens contextuels)

- **Pourquoi** : alternance (contenu 17/12, maillage 16/12 → maillage ou technique) ; item 42b. Le guide publié la veille ne recevait qu'1 lien contextuel (mentions légales) + footer. Les liens sont placés là où la question se pose vraiment, pas en vrac : un commerçant qui envisage une boutique en ligne (guide aides), un prospect qui prépare ses questions à l'agence (le guide accessibilité dit justement « écrivez-le dans le devis »), un artisan qui vend aussi en ligne.
- **Fait** (aucun texte de FAQ modifié → aucun JSON-LD, date visible, `dateModified`, lastmod ni llms.txt à changer) :
  - `src/pages/ChooseAgencyGuidePage.jsx` : sous la Q5 « Quelles questions poser avant de vous engager avec une agence web ? », après le lien mentions légales : « Vous vendez en ligne ? Accessibilité du site : qui en est responsable et quoi écrire dans le devis → » (import `ACCESSIBILITY_PATH`).
  - `src/pages/WebsiteAidPage.jsx` : sous la Q6 « Un site à 790 € ou 1 290 € peut-il être subventionné ? » (qui parle de boutique en ligne = « sites marchands »), après le lien prix : « Une boutique en ligne doit-elle être accessible ? Obligation, exemption des petites entreprises, sanctions → ». Pertinent aussi parce que Rumilly finance des entreprises jusqu'à 49 salariés, donc au-delà de l'exemption des moins de 10 salariés.
  - `src/pages/ArtisanSitePage.jsx` : bloc « Pour aller plus loin » : « Vous vendez aussi en ligne ? Accessibilité du site : obligatoire ou non pour une petite entreprise → » (avant le lien Haute-Savoie).
- **Contrôles** : build OK (38 routes pré-rendues) ; HTML statique des 3 pages : 2 `href` vers le guide (contexte + footer) ; audit `dist/` hors header/nav/footer : guide accessibilité reçu depuis **4 pages** (mentions légales, choisir une agence, aides, artisan). Mobile iPhone 13 (Playwright, vite preview) : scrollWidth 390 = viewport sur les 3 pages, 0 erreur JS, liens lisibles sur 2–3 lignes (capture du guide aides relue).
- **Décidé de NE PAS faire** : pas de lien depuis le guide sur-mesure/WordPress (la piste notée le 17/12 parlait d'une « Q plugins/widgets » qui n'existe pas sur cette page : lien forcé) ; pas de lien depuis location/achat (aucune question sur la vente en ligne) ; pas de lien depuis l'accueil (sections validées) ; pas de lien depuis la page prix (déjà 5 guides dans son bloc, et la boutique en ligne y est « sur devis » sans contenu dédié).

### 2026-12-17 (jeudi) — Guide « Accessibilité d'un site internet : est-ce obligatoire pour une petite entreprise ? » (`/accessibilite-site-internet-obligatoire`)

- **Pourquoi** : alternance (maillage 16/12, contenu 15/12 → contenu ou ville). Aucune ville restante avec angle propre sourcé (Sallanches attend la reconduction CCPMB 2027, Bellegarde sans fait local). Question réelle, d'actualité, sans réponse claire pour une TPE dans la SERP, et sur laquelle les IA citent volontiers une page datée et sourcée.
- **Fait** : `accessibilityFaqs` (8 Q/R, H2 = questions réelles, réponse directe en tête) + `buildAccessibilityJsonLd` (Article + BreadcrumbList + FAQPage, source unique) + `GUIDE_DATES` (publié/màj 17/12) dans `src/lib/jsonld.js` ; page `src/pages/AccessibilityGuidePage.jsx` (gabarit du guide mentions légales : 4 cartes « qui est concerné » sous la Q1, liens contextuels Q2 → pages d'un site vitrine, Q4 → mentions légales, Q8 → choisir une agence, bloc « Pour aller plus loin » → sur-mesure/WordPress, prix, refonte, Haute-Savoie ; sources datées ; avertissement « pas un conseil juridique ») ; route dans `App.jsx` (avant le catch-all ville) ; `generate-static-heads.mjs` + `prerender-body.mjs` ; footer (`content.js`) ; `sitemap.xml` (36 URLs, lastmod 2026-12-17) ; `llms.txt`. Lien contextuel ajouté depuis le bloc « Pour aller plus loin » du guide mentions légales.
- **Faits vérifiés le 17/12** : Entreprendre.Service-Public (A18669, 27/11/2025 : 28/06/2025, e-commerce, < 10 salariés et ≤ 2 M€) ; Access42 (décret 2023-931, 5e classe 7 500 € / récidive 15 000 €, 50 000 € = secteur public/Arcom) ; Victoris Avocat (décret 2026-883 : L. 412-13 exemption totale services / pas produits, D. 412-57 informations, R. 451-4 1 500 € / 7 500 €, seuils inchangés) ; TJ Caen référé 04/06/2026 Carrefour (RG 25/00691, 6 mois sous astreinte ; Lille/Auchan rejeté en mai) via informations.handicap.fr + Deque ; FTC accessiBe 1 M$ (03/01/2025, ordre final 22/04/2025). Définition du commerce électronique : directive 2019/882 art. 3. **Non affirmé** : montant de l'astreinte Carrefour (une seule source), « présomption de conformité » EN 301 549 (norme pas encore harmonisée au titre de l'EAA à ma connaissance), toute pratique d'accessibilité de Kota Studio (non confirmée).
- **Contrôles** : build OK (38 routes pré-rendues) ; HTML statique : 1 H1, canonical propre, pas de noindex, FAQPage = texte visible mot pour mot (0 écart) ; mobile iPhone 13 (Playwright) : scrollWidth = 390 = viewport, 9 H2, 0 erreur JS, rendu identique aux autres guides.
- **Décidé de NE PAS faire** : pas de Q/R « Kota Studio livre-t-il des sites accessibles ? » ni de lien vers l'étude de cas Tel & Cash (boutique en ligne) comme exemple d'accessibilité — rien ne l'atteste ; pas de `HowTo` (pas de procédure) ; pas de modification de l'accueil.

### 2026-12-16 (mercredi) — Preuves réelles sur la page « refonte Haute-Savoie » : deux études de cas (mise à jour vs refonte complète) citées dans la réponse + maillage vers Imperium Hortis et Magnum Sécurité

- Pourquoi : angle « maillage / preuves » (contenu 15/12, correction 14/12, mise à jour 13/12, ville 12/12 ; aucune ville non couverte avec un angle propre vérifiable). La page `/creation-refonte-site-internet-haute-savoie` est la seule qui cible la requête commerciale « refonte site internet Haute-Savoie » ; sa Q4 (« Quelle est la différence entre une création et une refonte ? ») était générique. Les IA citent des passages autonomes avec des faits propres au studio : deux projets réels publiés dans `content.js > projects` font exactement la démonstration (Imperium Hortis = coup de frais sans changer de base ; Magnum Sécurité = site daté, lent, peu visible → refonte complète en cours). Ces deux études de cas étaient aussi les moins liées du site (2 et 3 liens contextuels).
- Fait (toutes les formulations reprennent fidèlement `content.js > projects`, rien d'inventé) :
  - `src/data/cities.js` (Haute-Savoie, Q4) : 3 phrases ajoutées à la réponse → « Entre les deux, une simple mise à jour suffit parfois : deux projets réels de Kota Studio montrent la différence. Le site d'un paysagiste haut de gamme de la Côte d'Azur (Imperium Hortis) a seulement été rafraîchi, sans changer de base : traduction en trois langues, nouvel en-tête, portfolio ajouté. Celui d'une société de sécurité événementielle de Cagnes-sur-Mer (Magnum Sécurité), daté, lent et peu visible sur Google, est en cours de refonte complète. » FAQPage généré depuis `city.faqs` → visible = JSON-LD (vérifié sur `dist/` : réponse Q4 du JSON-LD présente mot pour mot dans le texte visible). `updatedAt` → « 16 décembre 2026 » (date visible + `dateModified` 2026-12-16 vérifié) ; `sitemap.xml` lastmod → 2026-12-16.
  - **Nouveau champ optionnel `answerLinks` dans `cities.js`** (`{ indexDeQuestion: [{ to, label }] }`), rendu par `CityPage.jsx` sous les questions d'index ≥ 3 (les Q1–Q3 ont déjà `firstAnswerLinks` / `priceRelatedLinks` / bloc process). Rendu seulement si présent → aucune autre page ville ne change.
  - Haute-Savoie `answerLinks[3]` : « Cas réel : Imperium Hortis, un site existant rafraîchi sans tout recommencer » + « Cas réel : Magnum Sécurité, la refonte complète d'un site daté et lent ».
  - Pays de Gex `answerLinks[3]` (Q « mon site doit-il être en anglais ? ») : « Cas réel : Imperium Hortis, un site traduit en trois langues (français, anglais, italien) ». Texte de la réponse inchangé → pas de changement de date.
  - `src/pages/RefonteSignsPage.jsx` (Q3 mise à jour vs refonte) : à côté du lien Imperium Hortis déjà présent (côté « mise à jour »), lien « Cas réel : Magnum Sécurité, un site daté et lent en cours de refonte complète » (côté « refonte »). Texte FAQ inchangé → pas de changement de date.
  - `public/llms.txt` : description de la page Haute-Savoie complétée (« différence création vs refonte vs simple mise à jour, illustrée par deux cas réels… »).
- Vérifié : `npm run build` OK (36 routes pré-rendues) ; liens contextuels reçus après build : Magnum Sécurité 2 → 4, Imperium Hortis 3 → 5. **Mobile (Playwright, iPhone 13)** sur les 3 pages : pas de scroll horizontal, liens lisibles, rendu identique aux liens « Cas réel » existants.
- Décidé de NE PAS faire :
  - Lier Magnum Sécurité depuis le guide « nom de domaine et propriété » (Q hébergement) : l'étude de cas dit « on a aussi repris en main le nom de domaine et l'hébergement », ce qui ne dit pas **au nom de qui** ils sont aujourd'hui ; sur une page dont tout le propos est « le domaine doit être à votre nom », ce lien pourrait suggérer l'inverse. → question à Yanis (Hypothèses).
  - Ajouter `/projets-3d` à llms.txt : la page est surtout composée de designs d'autres studios (Gen Z Web Developer, Wow Sites Club) ; la lister dans le fichier destiné aux IA risque qu'elles attribuent ces sites à Kota Studio. → question à Yanis.
  - Toucher à l'accueil refait hier (sections validées).
- Ce qui reste : quand Magnum Sécurité sera en ligne (résultat publié dans `content.js`), passer « en cours de refonte complète » au passé dans la Q4 Haute-Savoie + le lien du guide refonte (texte + `updatedAt` + lastmod).

### 2026-12-15 (mardi) — Guide « aide et subvention » : Pays du Mont-Blanc (sites marchands éligibles) et vallée de Chamonix (sites marchands exclus) ajoutés (8 → 9 Q/R)

- Pourquoi : l'audit technique complet du jour n'a rien trouvé à corriger, et aucune ville non couverte n'offrait d'angle propre vérifiable (Bellegarde écartée). En revanche, deux règlements locaux lus à la source primaire aujourd'hui apportent une information que personne ne publie et qui expire dans 16 jours : la CC Pays du Mont-Blanc (Sallanches, Passy, Saint-Gervais, Megève…) cite les « sites marchands » parmi les dépenses éligibles, tandis que sa voisine, la CC de la Vallée de Chamonix-Mont-Blanc (ECOPROX), les met dans la liste des dépenses **non** éligibles. Deux intercommunalités voisines, règles opposées : exactement le genre de passage autonome qu'une IA cite. Sallanches/Passy étaient jusque-là sans contenu propre (Sallanches écartée le 04/12 faute d'angle).
- Sources (PDF téléchargés, texte extrait par `pdftotext`) : (1) ccpmb.fr/uploads/2025/12/REGLEMENT_ATTRIBUTION.pdf — « Solution Région — Aide au développement des entreprises du commerce, de l'artisanat et des services avec point de vente », conseil communautaire du 26/11/2025 (DEL2025_114, reçu en préfecture le 28/11/2025) : « prévu jusqu'au 31 décembre 2026 », centres-villes/bourgs-centres des 10 communes, 0–10 salariés inclus, CA ≤ 2 M€, point de vente < 150 m², « équipements informatiques/numériques et sites marchands » éligibles, « l'étude préalable à la réalisation d'un site internet, ainsi que sa mise à jour/maintenance/évolution » exclues, plancher 10 000 € HT, plafond 50 000 € HT, CCPMB 10 % + Région 20 % = 30 % max, part locale maintenue si la Région refuse, date d'accusé de réception de la Région = début des travaux, BTP/professions libérales/agences immobilières exclus. (2) cc-valleedechamonixmontblanc.fr/…/2026/02/Reglement-ecoprox-2024-2026-1.2-fev-26.pdf — ECOPROX 2024-2026 modifié par délibération n° 2026.00013 du 05/02/2026 : Chamonix, Les Houches, Servoz, Vallorcine ; « prendra fin au 31/12/2026 » ; « équipements informatiques et numériques » éligibles ; « Les sites internet marchands » dans les dépenses non éligibles ; seuil 1 000 € HT, 15 % (+5 %), aide plafonnée à 10 000 €.
- Fait :
  - `src/lib/jsonld.js` > `websiteAidFaqs` : **nouvelle Q5** « Quelle aide existe à Sallanches, Megève ou Chamonix pour un site internet ? » (réponse directe « Tout dépend de l'intercommunalité, et les deux voisines font l'inverse », 10 communes listées, chiffres, exclusions, échéance 31/12/2026 et « à partir de 2027, vérifiez… »). Q6 (site 790/1 290 €) : plancher 10 000 € HT du Pays du Mont-Blanc ajouté + « sites marchands » cités aussi par le Pays du Mont-Blanc. Q7 (exclusions) : Pays du Mont-Blanc ajouté à la phrase Rumilly (professions libérales, agences immobilières, BTP) + ECOPROX exclut les sites marchands. Q8 (avant de signer) : « dans le Pays du Mont-Blanc, c'est la date de l'accusé de réception de la Région ». Commentaire de sources complété. `GUIDE_DATES` → « 15 décembre 2026 ».
  - `src/pages/WebsiteAidPage.jsx` : meta description et chapeau mentionnent le Pays du Mont-Blanc / les intercommunalités du Mont-Blanc ; 2 sources ajoutées (CCPMB, ECOPROX) ; avertissement et titre des sources datés du 15/12 pour ces deux règlements ; **indices des liens par question décalés** (guide prix Q2/Q6, Annemasse Q3, Rumilly Q4, **nouveau lien Q5 → `/creation-site-internet-cluses`** (page qui couvre Sallanches), location/achat Q7, étapes Q8, Saint-Julien Q9).
  - `public/sitemap.xml` : lastmod 2026-12-15 ; `public/llms.txt` : entrée du guide complétée (CCPMB + ECOPROX, dates de consultation).
- Vérifs avant push : `npm ci` puis build OK (35 routes + 404) ; HTML pré-rendu : 1 H1, Article 2026-12-09 / **2026-12-15**, **FAQPage 9/9 Q et R présentes mot pour mot dans le texte visible**, HowTo 5 étapes, 2 liens vers `/creation-site-internet-cluses` (Q5 + footer). Playwright iPhone 13 (vite preview) : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS, ordre H2/liens/étapes correct (étapes sous Q8, Saint-Julien sous Q9) ; capture de la Q5 relue.
- NE PAS fait : **pas de page ville Sallanches** (l'angle principal expire le 31/12/2026 : attendre la reconduction 2027 avant d'en faire le cœur d'une page) ; pas de lien depuis la page Cluses vers le guide (règle 35b respectée côté guide, mais la Q prix Cluses parle de Cluses/Scionzier, qui dépendent de la CC Cluses Arve et Montagnes, dont aucun règlement n'a été lu) ; aucune affirmation sur une aide à Bellegarde, Cluses ou Bonneville (non vérifiée) ; pas de mention du volet ECOPROX-ENSEIGNES (hors sujet site) ; Q1–Q4 et Q9 inchangées ; aucune autre page touchée.

### 2026-12-14 (lundi) — Page « Apparaître dans ChatGPT et les IA » : Q4 Business Hub corrigée (ouverture hors des États-Unis)

- Pourquoi : item 19(b) (« dès que les entreprises françaises deviennent éligibles, mettre à jour la Q4 »). Relecture du lundi de la source primaire help.openai.com/en/articles/20001635 (HTML récupéré par curl, « Updated: yesterday ») : « Outside the U.S., some listings can be claimed using the business phone number or website domain. Select your location to see which options are available » ; « Eligible businesses with a website, including those outside the U.S., can also set up an agent » ; téléphone par SMS/WhatsApp/appel automatique (« vary by country or region »), e-mail, domaine (TXT DNS, balise meta, fichier HTML), Shopify ; Persona demandé par certaines fonctions ; « Claiming a profile or disputing ownership doesn't change its visibility in ChatGPT ». La phrase « les commerces et restaurants locaux ne peuvent pour l'instant revendiquer qu'une fiche existante aux États-Unis » était donc fausse, dans un passage Q/R repris tel quel en FAQPage — exactement ce qu'une IA extrait. Corriger une info périmée sur la page GEO passe avant un nouveau contenu.
- Fait :
  - `src/lib/jsonld.js` > `aiVisibilityFaqs[3].a` réécrite (réponse directe « Oui, dans certains cas », date de consultation 14/12, hors US « certaines fiches existantes », selon pays et activité, agent pour les entreprises avec site, méthodes de vérification à jour, « parfois complétée par une vérification d'identité », pas d'effet sur la visibilité, GBP + site indexable restent la base). Question inchangée. Commentaire de sources complété avec les citations exactes. `GUIDE_DATES[AI_VISIBILITY_PATH].updated` → « 14 décembre 2026 » (date visible + dateModified).
  - `src/pages/AiVisibilityPage.jsx` : « (consultée le 14 décembre 2026) » sous la source OpenAI Business Hub uniquement (la source « robots d'exploration » garde le 23/11 : non relue aujourd'hui).
  - `public/sitemap.xml` : lastmod 2026-12-14 ; `public/llms.txt` : entrée de la page complétée (« revendicable hors des États-Unis pour certaines fiches selon l'aide OpenAI relue le 14/12/2026 »).
- Vérifs avant push : build OK (35 routes + 404) ; HTML pré-rendu : 1 H1, 2 blocs JSON-LD, Article 2026-10-01 / **2026-12-14**, **6/6 Q et R du FAQPage présentes mot pour mot dans le texte visible**, « 14 décembre 2026 » ×2. Playwright iPhone 13 (vite preview) sur la page et `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; capture de la Q4 relue.
- NE PAS fait : pas d'affirmation que la France est éligible (l'aide dit « some listings » et renvoie au sélecteur de pays : non vérifiable sans compte) ; pas de mention des Insights « 7 ou 28 jours » ni du flux produits (détail inutile pour un artisan) ; Q1–Q3, Q5, Q6 inchangées ; aucune autre page touchée.

### 2026-12-13 (dimanche) — Guide « aide et subvention » : règlement de la Ville de Rumilly ajouté (7 → 8 Q/R) + lien croisé avec la page Rumilly

- Pourquoi : item 37(c), angle « mise à jour de contenu + maillage » suggéré par le run du 12/12 (ville 12/12, correction 11/12). Le guide aides est la page qui répond à « existe-t-il une aide pour créer mon site ? », question posée telle quelle aux IA ; il ne citait qu'un règlement local (Annemasse Agglo) alors qu'un 2e règlement citant expressément les « sites internet marchands » a été trouvé le 12/12. Un passage chiffré, daté et sourcé par territoire est exactement ce qu'une IA extrait. Et la page Rumilly (publiée la veille) ne recevait aucun lien depuis une page de fond.
- Source primaire **relue aujourd'hui** (pdftotext) : règlement Rumilly, PDF `https://www.mairie-rumilly74.fr/wp-content/uploads/2020/02/reglement-aides-directes-au-commerce-de-centre-ville-rumilly-prolongation-jusquau-31-12-26-vf.pdf` (lié depuis la démarche « Aide aux commerces de centre-ville », dateModified 18/09/2025). Confirmés : 0 à 49 salariés, CA ≤ 1 M€, point de vente < 400 m², « création de sites internet marchands », plancher 5 000 € / plafond 50 000 € HT, 30 % / 10 %, Région 20 % en cofinancement, exclusions (professions libérales, agences immobilières, artisans du BTP « y compris avec un point de vente/showroom »), lettre d'intention qui ouvre l'éligibilité, montants fixés « pour les années 2020 à 2026 ». URL exacte du PDF désormais notée (elle manquait au journal du 12/12 ; retrouvée via l'API WordPress du site de la mairie `wp-json/wp/v2/search`).
- Fait :
  - `src/lib/jsonld.js` > `websiteAidFaqs` : nouvelle Q4 « Quelle aide existe à Rumilly pour un site internet marchand ? » (réponse directe autonome, chiffres + date + reconduction 2027 à vérifier) ; Q5 (790/1 290 €) : planchers « 5 000 € HT pour Annemasse Agglo et pour la Ville de Rumilly » + « sites marchands cités par Annemasse Agglo et par Rumilly » ; Q6 (exclusions) : « Les deux dispositifs » → « Ces dispositifs » + phrase Rumilly (libérales, agences immo, BTP même avec showroom) ; Q7 (devis) : « À Annemasse Agglo comme à Rumilly, c'est la réception de la lettre d'intention… ». Commentaire de sources complété. `GUIDE_DATES.updated` → « 13 décembre 2026 » (date visible + dateModified).
  - `src/pages/WebsiteAidPage.jsx` : indices des liens contextuels décalés (prix sous Q2/Q5, Annemasse Q3, **Rumilly Q4 → `/creation-site-internet-rumilly`**, location/achat Q6, étapes Q7, Saint-Julien Q8) ; intro + meta description « règlements d'Annemasse Agglo et de (la Ville de) Rumilly » ; source Rumilly ajoutée ; avertissement et titre des sources datés « 13 décembre 2026 pour Rumilly ».
  - `scripts/generate-static-heads.mjs` : même meta description. `public/sitemap.xml` : lastmod 2026-12-13. `public/llms.txt` : entrée du guide complétée (Rumilly).
  - `src/data/cities.js` (Rumilly) : `priceRelatedLinks` → guide aides (« Aides de la Ville de Rumilly et de la Région pour financer votre site : montants et conditions »). Règle 35b respectée : le guide traite désormais Rumilly. Texte de la page Rumilly inchangé → pas de changement de date.
- Vérifs avant push : build OK (35 routes + 404) ; HTML pré-rendu du guide : 1 H1, 2 blocs JSON-LD, Article 2026-12-09 / **2026-12-13**, **8/8 Q et 8/8 R du FAQPage + 5/5 étapes du HowTo présentes mot pour mot dans le texte visible**, lien vers Rumilly servi ; Rumilly → guide : 2 liens (Q prix + footer) ; 67 blocs JSON-LD dans `dist/`, 0 invalide. Playwright iPhone 13 (vite preview) sur le guide, Rumilly, `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures Q4 du guide et lien sous la Q prix de Rumilly relues (même style que les liens voisins).
- NE PAS fait : bonification de 20 % pour les commerces « alimentaires » non mentionnée (cas trop étroit pour un site, et dépend d'une appréciation du comité local) ; carte des secteurs prioritaires non décrite (annexe image) ; Q8 « Saint-Julien, Annecy, Thonon » non retouchée (aucune nouvelle vérification faite pour la CC du Genevois aujourd'hui, la date « au 9 décembre 2026 » y reste exacte) ; aucune nouvelle collectivité ajoutée sans règlement lu ; pas de lien depuis les autres pages villes vers le guide (règle 35b).

### 2026-12-12 (samedi) — Nouvelle page ville « Création de site internet à Rumilly » (`/creation-site-internet-rumilly`)

- Pourquoi : angle « page ville » suggéré par le run du 11/12 (correction/maillage 11/12, maillage 10/12, contenu 09/12) ; les pages « création site internet + ville » sont le levier principal. Rumilly/Albanais était la piste ville notée depuis le 07/12, conditionnée à un angle propre sourcé à la source primaire. SERP du jour = annuaires et plateformes seuls. Angle trouvé : le règlement d'aide au commerce de la Ville de Rumilly (lu en entier le 12/12), qui finance la « création de sites internet marchands » — information qu'aucune page d'agence ne donne, utile au prospect le plus probable (commerçant de centre-ville), et que les IA peuvent citer telle quelle (chiffres, date, conditions).
- Fait :
  - `src/data/cities.js` : nouvelle entrée Rumilly (5 Q/R à réponse directe, même gabarit que La Roche-sur-Foron ; Q2/Q3/Q5 au format commun, Q1 et Q4 propres) + commentaire de sources (articles 3 à 7 du règlement, OSRM, liste des communes). Q4 « Je suis commerçant à Rumilly : une aide de la Ville peut-elle financer mon site internet ? » : 30 % (secteur prioritaire 1) / 10 % (prioritaire 2), projet de 5 000 à 50 000 € HT, Région 20 % en cofinancement si éligible, conditions (< 50 salariés, CA ≤ 1 M€, point de vente < 400 m²), exclusions (professions libérales, agences immobilières, artisans du BTP ; étude préalable, maintenance, leasing), lettre d'intention avant de signer le devis, enveloppes prévues jusqu'en 2026 → vérifier la reconduction en 2027. Dit honnêtement qu'un site seul atteint rarement le plancher de 5 000 € HT. Communes citées = liste officielle rumilly-terredesavoie.fr/communes (17 communes ; Marcellaz-Albanais, Massingy, Boussy, Étercy, Bloye). Distance **OSRM** 13 av. du Docteur Palluel → mairie de Rumilly : 54,2 km, 46 min → « environ 55 km, trois quarts d'heure ».
  - Règle 33b appliquée : page Haute-Savoie, Q1 « Six » → « Sept secteurs », ajout « Rumilly et l'Albanais », Rumilly retiré des « autres communes » (remplacé par Megève) ; `localPages` « Bassin annécien » → « Bassin annécien et Albanais » + slug Rumilly ; `updatedAt` → « 12 décembre 2026 » ; lastmod sitemap → 2026-12-12.
  - `src/lib/jsonld.js` > `CITY_PUBLISHED` (2026-12-12) ; `index.html` > `areaServed` + City « Rumilly » ; footer « Près de chez vous » (`content.js`) ; `public/sitemap.xml` (nouvelle URL, lastmod 2026-12-12) ; `public/llms.txt` (zone + entrée de page + « 7 pages dédiées » sur l'entrée Haute-Savoie).
- Vérifs avant push : build OK (35 routes + 404) ; HTML pré-rendu Rumilly : title/canonical propres, 1 H1, pas de noindex, 2 blocs JSON-LD (WebPage datePublished/dateModified 2026-12-12, BreadcrumbList, Service areaServed City Rumilly, FAQPage) ; **5/5 Q et 5/5 R du FAQPage présentes mot pour mot dans le texte visible** ; Haute-Savoie : FAQPage Q1 contient « Sept secteurs », dateModified 2026-12-12, 3 liens vers Rumilly ; 67 blocs JSON-LD dans `dist/`, 0 invalide (attention : le bloc de page porte un attribut `data-page-schema`, une regex sur `<script type="application/ld+json">` exact ne le voit pas). Playwright iPhone 13 (vite preview) sur Rumilly, Haute-Savoie, `/`, La Roche : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures haut de page + Q4 relues (même rendu que les autres villes).
- NE PAS fait : pas de lien depuis le guide aides vers Rumilly ni de mise à jour de ce guide (ce serait une mise à jour de contenu d'une autre page — à faire un autre jour, voir item 37) ; pas de `priceRelatedLinks` vers le guide aides sur Rumilly (règle 35b : le guide ne traite pas Rumilly aujourd'hui ; la Q4 de la page porte elle-même l'information) ; carte des secteurs prioritaires (annexe 1 du règlement) non décrite rue par rue (annexe en image, non lisible de façon fiable → renvoi à la mairie implicite via « secteurs prioritaires de la Ville ») ; aucune affirmation de client réel dans l'Albanais ni de présentiel garanti ; Tefal/industrie de Rumilly non utilisés (rien de vérifié qui serve un prospect) ; pas de montant de l'aide régionale répété au-delà des 20 % (déjà détaillé dans le guide aides).


### 2026-12-11 (vendredi) — Preuves réelles : les études de cas reliées aux guides et à Lyon + correction d'une affirmation non étayée

- Pourquoi : la refonte v2 (PR #3, 10/12) a publié 6 études de cas avec des faits vérifiables et datés, propres au studio — exactement ce que les IA citent et ce qu'aucun concurrent ne publie — mais aucune page qui cible une requête (guides, villes) n'y menait. Angle « maillage + correction de contenu » (contenu 09/12, maillage 10/12 mais vers un guide ; ici vers les preuves). En même temps, une phrase du guide « choisir une agence » (rédigée le 24/09) laissait croire à des clients à Annecy/Annemasse/Lyon : violation de la règle « n'invente jamais », dans un passage extractible par une IA.
- Fait (toutes les formulations reprennent mot pour mot ou résument fidèlement `content.js > projects`) :
  - `src/lib/jsonld.js` : réponse Q3 de `agencyGuideFaqs` réécrite → « Kota Studio, basé à Saint-Julien-en-Genevois, a par exemple livré en 2026 le site d'une agence immobilière de Villeurbanne, la boutique en ligne d'un magasin d'Angers et le site d'une entreprise de travaux publics du Jura et de l'Ain, sans bureau dans aucune de ces villes : les échanges se font en visio… ». FAQPage généré depuis le même tableau → visible = JSON-LD. `GUIDE_DATES[AGENCY_GUIDE_PATH].updated` → « 11 décembre 2026 » (date visible + dateModified) ; `sitemap.xml` lastmod → 2026-12-11.
  - `src/pages/ChooseAgencyGuidePage.jsx` (Q3) : nouveau bloc « Les 3 projets cités, en détail » (liens vers `/projets/markus-immobilier`, `/projets/tel-and-cash`, `/projets/hce-btp`) ; titre « Villes où Kota Studio accompagne déjà des clients » remplacé par « Nos pages par ville et par zone » (même liste de liens).
  - `src/pages/AiVisibilityPage.jsx` : sous la Q6 (« Que fait Kota Studio… garantir d'être cité ») → « Cas réel : d'après Markus Immobilier (Villeurbanne), 3 à 5 personnes l'ont trouvée en posant leur question à ChatGPT et aux IA (point fait fin octobre 2026) → l'étude de cas ». Texte de Q/R inchangé.
  - `src/pages/ArtisanSitePage.jsx` : dans l'encart « Exemple réel » HCE BTP (Q3) → lien vers `/projets/hce-btp` (« 1re demande de devis arrivée 2 jours après la mise en ligne du domaine »).
  - `src/pages/RefonteSignsPage.jsx` : sous la Q3 (mise à jour ou refonte) → « Cas réel : Imperium Hortis, un site existant rafraîchi sans tout recommencer (3 langues, portfolio, même base) ».
  - `src/data/cities.js` + `src/pages/CityPage.jsx` : nouveau champ optionnel `firstAnswerLinks` (rendu sous la Q1 seulement s'il existe), renseigné **uniquement sur Lyon** → « Un site livré aux portes de Lyon : Markus Immobilier, agence immobilière à Villeurbanne (étude de cas) ». Les 9 autres pages de zone ne changent pas.
- Résultat de l'audit `dist/` : liens contextuels reçus — markus-immobilier 2 → 5, hce-btp 2 → 4, tel-and-cash 3 → 4, imperium-hortis 2 → 3 ; 65 blocs JSON-LD, 0 invalide ; guide agence : 5/5 Q et R du FAQPage présentes mot pour mot dans le texte visible, dateModified 2026-12-11, plus aucune occurrence de « Annecy, Annemasse ou Lyon » ni « accompagne déjà ». Playwright iPhone 13 (vite preview) sur les 5 pages modifiées + `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures relues (agence, artisan, Lyon, refonte : liens au style des liens voisins, 2-3 lignes).
- NE PAS fait : aucun lien vers `magnum-securite` (projet « en cours », sans résultat) ni `margaux-cdr` (retirée de l'accueil par Yanis, site client hors ligne) depuis les guides ; pas de lien Tel & Cash depuis le guide « délais Google » (la date de mise en ligne de telandcash.fr n'est pas dans le dépôt : impossible d'en tirer un délai sans inventer) ; aucune date changée sur IA / artisan / refonte / Lyon (ajout de liens ≠ mise à jour de contenu) ; pas de modification des pages projet elles-mêmes ni de l'accueil (refonte de Yanis de la veille, validée) ; pas d'IndexNow (voir historique : à faire seulement si la clé est en place et le texte a changé — ici une seule réponse modifiée).


### 2026-12-10 (jeudi) — Maillage interne : guide « aide et subvention » (1 → 4 liens contextuels)

- Pourquoi : item 34(b), angle « maillage » suggéré par le run du 09/12 (contenu 09/12, mise à jour 08/12, ville 07/12). Le guide publié la veille ne recevait qu'un lien contextuel (bloc « Pour aller plus loin » de la page prix). Les 3 pages choisies sont celles où la question « une aide peut-elle payer mon site ? » se pose juste après la réponse prix : la page Annemasse (le guide lit le règlement d'Annemasse Agglo, cible "agence web Annemasse" toujours absente), la page artisan (l'aide vise les artisans avec point de vente) et le guide location/achat (la location/leasing est exclue des deux dispositifs).
- Fait (aucun texte de Q/R modifié, aucun JSON-LD touché, classes de lien existantes réutilisées) :
  - `src/data/cities.js` : nouveau champ optionnel `priceRelatedLinks` (tableau `{ to, label }`), renseigné **uniquement sur Annemasse** : « Une aide d'Annemasse Agglo peut-elle financer votre site ? Conditions et montants → ».
  - `src/pages/CityPage.jsx` : sous la Q prix (i === 1), après la grille inclus/options, rendu de `city.priceRelatedLinks` s'il existe (même style que les liens sous la Q délai). Les 9 autres pages de zone ne changent pas (vérifié : 0 lien vers le guide sur Annecy).
  - `src/pages/ArtisanSitePage.jsx` : sous la Q4 (prix), après le lien location/achat → « Artisan avec un point de vente : une aide publique peut-elle financer votre site ? → » (`WEBSITE_AID_PATH`).
  - `src/pages/RentOrBuyPage.jsx` : sous la Q2 (location ou achat, lequel revient le moins cher) → « Vous comptez sur une aide publique ? Un site loué est exclu des aides de la Région et d'Annemasse Agglo → ». Premier libellé (« n'y est jamais éligible ») jugé trop absolu à la relecture : le guide ne vérifie que ces deux dispositifs (les deux excluent location/crédit-bail/leasing, cf. commentaire sources dans `jsonld.js`) → libellé restreint avant push.
- Vérifs avant push : build OK (33 routes + 404) ; audit `dist/` hors footer/nav/header : guide **1 → 4** liens contextuels (prix, Annemasse, artisan, location/achat) ; 63 blocs JSON-LD dans `dist/`, 0 invalide. Playwright iPhone 13 (vite preview) sur Annemasse, artisan, location/achat, `/`, Annecy : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures des 3 liens relues (2 lignes chacun, même style que les liens voisins).
- NE PAS fait : aucune date « Dernière mise à jour » / dateModified / lastmod changés (ajout de liens ≠ mise à jour de contenu) ; pas d'IndexNow (texte des réponses inchangé, même règle que le 06/12) ; pas de lien depuis les pages Saint-Julien / Thonon / Annecy (le guide dit qu'aucun règlement local n'a été trouvé pour elles : lien qui ferait miroiter une aide inexistante) ; pas de lien depuis l'accueil (sections validées) ; pas de champ `relatedLink` générique dans le gabarit ville au-delà de la Q prix (pas de besoin aujourd'hui).

### 2026-12-09 (mercredi) — Guide « Aide et subvention pour créer son site internet en 2026 » (`/aide-subvention-creation-site-internet`)

- Pourquoi : angle « contenu (question réelle non couverte) » suggéré par le run du 08/12 (ville 07/12, maillage/mise à jour 06 et 08/12). « Existe-t-il une aide pour créer mon site ? » est une question que les TPE posent à voix haute à une IA ; les pages qui y répondent sont des blogs nationaux contradictoires. Angle local et propre : le règlement d'Annemasse Agglo (cible "agence web Annemasse", absente) et la fiche officielle de la Région, lus à la source.
- Sources primaires lues le 09/12 : (1) fiche Région AURA « Financer l'investissement de mon point de vente » (lue via Playwright, la page est derrière un défi JS) : TPE < 10 salariés et ≤ 2 M€ CA, 20 % des dépenses entre 10 000 et 50 000 € HT, « liés au numérique » sans citer le site, communes < 100 000 hab., cofinancement EPCI/commune ≥ 10 % obligatoire, rien d'engagé (devis signé) avant le dépôt ; (2) règlement Annemasse Agglo (délib. CC_2024_0150 du 27/11/2024, PDF) : 12 communes, « sites marchands » éligibles, 25 % de 20 000 € HT max = 5 000 €, plancher 5 000 € HT, complément régional dès 10 000 € HT, lettre d'intention avant tout devis signé, exclusions (professions libérales, agences immo, auto-écoles, restauration rapide, ambulants, production sans point de vente), leasing exclu, une fois / 3 ans, enveloppes annuelles ; (3) délib. CC_2025_0088 du 18/06/2025 : avance remboursable « (Re)bond centre-ville » ; (4) chèque France Num : décret n° 2021-69 (Légifrance JORFTEXT000043059724, ID confirmé par recherche) — **la date de clôture du 31/07/2021 vient de sources secondaires concordantes** (les-aides.fr bilan, legifiscal), Légifrance bloqué (403/timeout) depuis le conteneur.
- Fait :
  - `src/lib/jsonld.js` : `WEBSITE_AID_PATH`, `websiteAidFaqs` (7 Q/R à réponse directe), `websiteAidSteps` (5 étapes), `buildWebsiteAidJsonLd()` (Article + BreadcrumbList + FAQPage + **HowTo** identiques au visible), `GUIDE_DATES` (publié/maj 2026-12-09).
  - `src/pages/WebsiteAidPage.jsx` (gabarit de LegalNoticeGuidePage, aucune nouvelle classe) : liens contextuels sous Q2/Q4 (page prix), Q3 (`/agence-web-annemasse`), Q5 (guide location/achat, leasing exclu), Q7 (page Saint-Julien) ; étapes en cartes sous Q6 ; avertissement « Kota n'instruit aucune demande, enveloppes annuelles » ; sources datées.
  - Route (`App.jsx`), pré-rendu (`generate-static-heads.mjs`, `prerender-body.mjs`), footer Guides (`content.js`), `sitemap.xml` (27 URLs), `llms.txt`, + 1 lien dans le bloc « Pour aller plus loin » de la page prix.
  - Donnée propre au studio utilisée honnêtement (Q4) : un site Kota (dès 790 € / 1 290 €) est **sous les planchers** (5 000 / 10 000 € HT) → la page le dit au lieu de faire miroiter une aide ; la boutique en ligne (sur devis, carte « Projet » de l'accueil) correspond aux « sites marchands ».
- Vérifs avant push : build OK (33 routes + 404) ; HTML pré-rendu : title/canonical propres, 1 H1, 2 blocs JSON-LD, **7 Q + 7 R du FAQPage et 5 étapes du HowTo présentes mot pour mot dans le texte visible**, Article 2026-12-09/2026-12-09, « 9 décembre 2026 » visible ; 63 blocs JSON-LD dans `dist/`, 0 invalide ; lien footer servi sur `/`. Playwright iPhone 13 (vite preview) sur la page, `/`, guide mentions légales : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures haut de page + étapes relues (un « ; » orphelin en début de ligne corrigé en « , mais »).
- NE PAS fait : aucune aide nommée pour la CC du Genevois, le Grand Annecy ou Thonon (aucun règlement trouvé — la page dit seulement qu'on n'en a pas trouvé pour la CC du Genevois et renvoie au service éco) ; pas de mention du « prêt d'honneur » régional ni d'« Atouts numériques » (vus seulement sur des agrégateurs/blogs, non lus à la source) ; pas de montant TVA (Kota en franchise art. 293 B, impact sur le calcul HT non confirmé) ; aucune promesse que Kota aide à monter le dossier ; pas de lien depuis la page ville Annemasse (gabarit commun, à faire proprement via un champ optionnel un autre jour) ; aucune date/lastmod changés sur la page prix (ajout d'un lien ≠ mise à jour).

### 2026-12-08 (mardi) — Page Haute-Savoie : Q1 remise à jour + liens contextuels vers les pages dédiées par secteur

- Pourquoi : item 32(b) ; angle « maillage / mise à jour de contenu » (ville 07/12, maillage 06/12, contenu 04/12). La page départementale vise deux requêtes de la rotation où le site est absent ("refonte site internet Haute-Savoie", "création site vitrine Haute-Savoie"). Sa Q1 (« Kota Studio intervient-il dans toute la Haute-Savoie ? ») est exactement la question qu'on pose à une IA, mais sa réponse datait du 20/09 et omettait 3 des 8 pages de zone. Les liens vers les autres villes n'existaient qu'en bas de page (« Nos autres zones », liste à plat) : aucun lien dans le contexte de la question.
- Fait :
  - `src/data/cities.js` (entrée Haute-Savoie) : Q1 réécrite en réponse directe autonome — « Oui » + même prix/même délai dans tout le département (déjà dit en Q2/Q3) + les 6 secteurs du département qui ont une page (Saint-Julien et Annemasse/Genevois, Annecy/bassin annécien, Thonon/Chablais, Cluses-vallée de l'Arve, La Roche-sur-Foron-Pays Rochois) + autres communes (Sallanches, Rumilly, Évian) renvoyées vers cette page + hors département : Pays de Gex (Ain), Chambéry/Aix (Savoie), Lyon. Le FAQPage reprend automatiquement le texte (même source). `updatedAt` → « 8 décembre 2026 » (date visible + `dateModified`). Nouveau champ optionnel `localPages` (secteur → slugs), commenté « à tenir à jour avec le texte de la Q1 ».
  - `src/pages/CityPage.jsx` : sous la Q1, si `city.localPages` existe (seule la page Haute-Savoie en a), grille de liens groupés par secteur (H3 `text-or` uppercase + liens `font-semibold text-or`, classes déjà utilisées sous la Q prix, aucune nouvelle classe). Libellés = `crossLinkLabel` ou « Création de site internet à {ville} », comme ailleurs. Aucune autre page ville ne change (vérifié : Annecy identique).
  - `public/sitemap.xml` : lastmod 2026-12-08 pour la page ; `public/llms.txt` : description de la page complétée par les 6 pages dédiées.
- Vérifs avant push : build OK (32 routes + 404) ; HTML pré-rendu : 1 H1, 2 blocs JSON-LD, **les 5 Q et 5 R du FAQPage présentes mot pour mot dans le texte visible**, WebPage datePublished 2026-09-20 / dateModified 2026-12-08, « 8 décembre » visible ; chacune des 9 autres pages de zone reçoit désormais 2 liens hors footer depuis la page Haute-Savoie (Q1 + « Nos autres zones ») ; 61 blocs JSON-LD dans `dist/`, 0 invalide. Playwright iPhone 13 (vite preview) sur la page, Annecy, `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; capture de la grille relue (liens lisibles, sur 1–2 lignes).
- NE PAS fait : Q2–Q5 inchangées (rien de faux) ; pas de bloc équivalent sur les pages villes (la liste « Nos autres zones » suffit, éviter la dilution) ; aucune affirmation de client réel ni de présentiel par commune ; pas de page Rumilly (une page = un angle propre à la source primaire, pas trouvé aujourd'hui) ; « Sallanches, Rumilly, Évian » cités comme communes couvertes car la page disait déjà « tout le département ».

### 2026-12-07 (lundi) — Nouvelle page ville « Création de site internet à La Roche-sur-Foron » (`/creation-site-internet-la-roche-sur-foron`)

- Pourquoi : angle « contenu ou page ville » suggéré par le run du 06/12 (maillage 06 et 03/12, contenu 04/12) ; les pages « création site internet + ville » sont le levier principal. La Roche-sur-Foron était notée comme piste depuis le 20/11 ; SERP du jour = annuaires seuls (voir État des lieux). Ville citée dans la Q1 de la page Haute-Savoie mais sans page. Angle propre trouvé et **sourcé à la source primaire** : le « Livret d'accueil Commerçants 2025-2026 » publié par la Ville (larochesurforon.fr/wp-content/uploads/2026/02/LivretCommercant-2025-2026VF.pdf, lu le 07/12) → Q4 « Je suis commerçant ou artisan à La Roche-sur-Foron : où être visible en ligne, en plus de mon site ? » (mairie qui intègre les infos des commerçants au site de la Ville, page dans l'annuaire des pros de l'Office de Tourisme du Pays Rochois pour les adhérents, UCAPR, fiche Google avec NAP identique). Aucune autre page du site ne traite ces vitrines locales → pas de cannibalisation (la Q « critères locaux Google » de Chambéry est seulement rappelée en une phrase).
- Fait :
  - `src/data/cities.js` : nouvelle entrée (5 Q/R à réponse directe, même gabarit que Chambéry ; Q2/Q3/Q5 au format commun, Q1 et Q4 propres). Communes citées = Communauté de communes du Pays Rochois (Amancy, Saint-Pierre-en-Faucigny, Arenthon, Cornier). Distance **OSRM** Saint-Julien (rue du Cdt Pierre Ruche) → La Roche-sur-Foron : 36,1 km, 29 min → « environ 36 km, une trentaine de minutes ».
  - `src/lib/jsonld.js` > `CITY_PUBLISHED` (2026-12-07) ; `index.html` > `areaServed` + City « La Roche-sur-Foron » ; footer « Près de chez vous » (`content.js`) ; `public/sitemap.xml` (26 URLs, lastmod 2026-12-07) ; `public/llms.txt` (zone + entrée de page).
- Vérifs avant push : build OK (32 routes + 404) ; HTML pré-rendu : title/canonical propres, 1 H1, 2 blocs JSON-LD, **les 5 Q et 5 R du FAQPage présentes mot pour mot dans le texte visible**, WebPage datePublished/dateModified 2026-12-07 ; 63 blocs JSON-LD dans `dist/`, 0 invalide ; lien footer servi sur `/`. Playwright iPhone 13 (vite preview) sur la nouvelle page, `/`, Chambéry : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures haut de page + Q4 relues (même rendu que les autres villes ; texte en fondu = animation d'apparition au scroll, normal).
- NE PAS fait : Q1 de la page Haute-Savoie (liste des pages dédiées, déjà incomplète depuis Thonon/Chambéry/Gex) non modifiée — ce serait une mise à jour de contenu d'une page existante à faire proprement (texte + date + lastmod) un autre jour ; aucune affirmation de client réel dans le Pays Rochois ni de présentiel garanti (formule « présentiel possible si besoin » identique aux autres villes, à confirmer par Yanis) ; aucune affirmation sur le prix de l'adhésion à l'Office de Tourisme ou à l'UCAPR (non publié dans le livret) ; Rochexpo / foire non utilisés (rien de vérifié qui serve un prospect) ; pas de page Rumilly le même jour (une ville par jour).

### 2026-12-06 (dimanche) — Maillage interne : guide « mentions légales obligatoires » (2 → 5 liens contextuels)

- Pourquoi : angle suggéré par le run du 04/12 (item 30c : technique/données structurées ou maillage). L'audit technique + JSON-LD des 25 URLs en prod n'a trouvé aucun défaut (voir État des lieux) → maillage. Le guide publié le 04/12 ne recevait que 2 liens contextuels (pages d'un site vitrine, artisan) ; les 3 pages ajoutées sont celles où le prospect se pose la question juste avant (ce qu'il doit fournir, ce qu'il doit demander à l'agence, l'hébergeur).
- Fait (aucun texte de Q/R modifié, aucun JSON-LD touché, styles de lien existants réutilisés, chemin importé depuis `jsonld.js` > `LEGAL_NOTICE_PATH`) :
  - `src/pages/PrepareSitePage.jsx` : sous la Q2 (éléments à fournir), après les 6 cartes → « À prévoir aussi : vos informations légales (immatriculation, TVA…). Mentions légales obligatoires → » (renvoie aux Q2/Q3/Q8 du guide : c'est le client, éditeur, qui fournit ces informations).
  - `src/pages/ChooseAgencyGuidePage.jsx` : sous la Q5 (questions à poser), après le lien « que préparer » → « Mentions légales, cookies, confidentialité : qui s'en charge, l'agence ou vous ? → » (Q8 + Q5 + Q6 du guide).
  - `src/pages/DomainOwnershipPage.jsx` : sous la Q3 (hébergement), après le lien location/achat → « L'hébergeur doit aussi figurer dans vos mentions légales : nom, adresse, téléphone → » (Q4 du guide, art. 1-1 I 4° LCEN).
- Vérifs : build OK (31 routes + 404) ; audit `dist/` hors footer : guide **2 → 5** liens contextuels ; 59 blocs JSON-LD dans `dist/`, 0 invalide. Playwright iPhone 13 (vite preview) sur les 3 pages + `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures relues (liens sur 2–3 lignes, même style que les liens voisins).
- NE PAS fait : aucune date « Dernière mise à jour » / dateModified / lastmod changés (ajout de liens ≠ mise à jour de contenu) ; pas d'IndexNow (texte des réponses inchangé) ; pas de lien depuis la page `/mentions-legales` du studio (page légale, et elle a elle-même un écart à corriger côté Yanis — téléphone de l'hébergeur) ; pas de lien depuis les pages villes (gabarit commun déjà chargé) ; aucune phrase sur ce que Kota fournit (mentions légales, bandeau cookies) : toujours non confirmé par Yanis.

### 2026-12-04 (vendredi) — Guide « Mentions légales obligatoires d'un site internet professionnel » (`/mentions-legales-obligatoires-site-internet`)

- Pourquoi : angle « contenu / page ville » suggéré par le run du 03/12 (maillage 03/12, contenu 02/12, données structurées 01/12). Sallanches vérifiée et écartée (voir État des lieux). Question que tout prospect pose à une IA au moment de lancer son site (« quelles mentions légales sur mon site ? », « faut-il un bandeau cookies sur un site vitrine ? ») ; différenciant : à jour de la réforme SREN (art. 1-1 LCEN depuis le 23/05/2024, alors que de nombreux modèles citent encore l'art. 6), texte vérifié sur Légifrance, réponses courtes et autonomes.
- Fait :
  - `src/lib/jsonld.js` : `LEGAL_NOTICE_PATH`, `legalNoticeFaqs` (8 Q/R, réponse directe en tête), `buildLegalNoticeJsonLd` (Article + BreadcrumbList + FAQPage), `GUIDE_DATES` (publié/màj 4 décembre 2026).
  - `src/pages/LegalNoticeGuidePage.jsx` (gabarit identique à RentOrBuyPage, aucune nouvelle classe/DA) : Q1 → 5 cartes = les 5 blocs de l'art. 1-1 I ; Q2 → lien « Que préparer » ; Q8 → lien « choisir une agence » ; encadré « information générale » ; sources datées (04/12/2026) ; « Pour aller plus loin » (pages d'un site vitrine, artisan, propriété/domaine, Haute-Savoie).
  - Branchement : `src/App.jsx` (route avant le catch-all ville), `scripts/generate-static-heads.mjs`, `scripts/prerender-body.mjs`, footer « Guides » (`content.js`), `public/sitemap.xml` (25 URLs), `public/llms.txt`.
  - Maillage : lien contextuel sous les cartes « Mentions légales » de `/quelles-pages-pour-un-site-vitrine` (Q1) et `/creation-site-internet-artisan` (Q2) → 2 liens contextuels dès la mise en ligne (dates de ces 2 pages non changées : ajout de lien ≠ mise à jour de contenu).
- Faits externes vérifiés le 04/12 : **Légifrance** LCEN art. 1-1 (I 1° à 5° : personne physique nom/prénoms/domicile/téléphone + n° RCS ou RNE métiers-artisanat ; personne morale dénomination/siège/téléphone + n° d'inscription/capital ; directeur de publication ; hébergeur nom/adresse/**téléphone** ; stockeurs de données le cas échéant ; II anonymat des non-professionnels) et art. 1-2 (1 an + 75 000 €), créés par loi n° 2024-449 art. 48, en vigueur depuis le 23/05/2024. **Justice.fr** (fiche EI, màj 31/07/2023) : mention « EI », TVA, autorité d'activité réglementée, CGV obligatoires en ligne si vente aux consommateurs / sur demande entre pros, information à la collecte de données, résiliation en ligne des abonnements (1/06/2023). **CNIL** (04/07/2025) : conditions d'exemption des outils de mesure d'audience. **Entreprendre.Service-Public F31228** : consentement avant dépôt, refus aussi simple, poursuite de navigation ≠ consentement.
- Écarté volontairement : montant de l'amende pour les personnes morales (375 000 € vu uniquement chez des avocats, non lu dans l'art. 1-2 → « une société peut aussi être poursuivie ») ; amendes CGV/données de Justice.fr (fiche de 2023, non revérifiées dans les codes) ; toute affirmation sur ce que Kota inclut (rédaction des mentions légales, bandeau cookies, politique de confidentialité) : non confirmé par Yanis ; CTA « site en règle » remplacé par « site professionnel livré en 14 jours ».
- Vérifs avant push : build OK (31 routes + 404) ; HTML pré-rendu : title/canonical propres, 1 H1, 2 blocs JSON-LD, **les 8 Q et 8 R du FAQPage présentes mot pour mot dans le texte visible**, datePublished/dateModified 2026-12-04 = date visible ; 0 JSON-LD invalide dans `dist/`. Playwright iPhone 13 (vite preview) sur la nouvelle page, artisan, pages d'un site vitrine, `/` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures haut de page + cartes relues (même rendu que les autres guides).

### 2026-12-03 (jeudi) — Maillage interne : guide « location ou achat » (0 → 4 liens contextuels)

- Pourquoi : angle suggéré par le run du 02/12 (item 28b) ; alternance respectée (contenu 02/12, données structurées 01/12, maillage 30/11). Un guide neuf qui ne reçoit que le lien du footer est mal découvert et pèse peu ; les 4 pages qui posent déjà la question en amont (prix, propriété/hébergement, artisans, signaux d'alerte avant signature) sont exactement celles où un prospect démarché par un vendeur de site en mensualités se trouve.
- Fait (aucun texte de Q/R modifié, aucun JSON-LD touché, styles de lien existants réutilisés, chemin importé depuis `jsonld.js` > `RENT_OR_BUY_PATH`) :
  - `src/pages/PricingGuidePage.jsx` : sous la Q1 (prix, après les formules/options) → « Payer en une fois ou au mois : site en location ou acheté, que choisir ? → ».
  - `src/pages/DomainOwnershipPage.jsx` : sous la Q3 (« l'hébergement est un abonnement distinct… ») → « Et si tout le site est en abonnement ? Site en location ou acheté : qui est propriétaire → » (renvoie à la Q3 du guide « Suis-je propriétaire d'un site en location ? »).
  - `src/pages/ArtisanSitePage.jsx` : sous la Q4 (combien coûte un site pour un artisan) → « On vous propose un site payé par mensualités ? Location ou achat : ce qui change → ». (Première formulation « site offert » écartée : le guide ne parle pas de site offert, le libellé doit promettre ce que la page contient.)
  - `src/pages/ChooseAgencyGuidePage.jsx` : sous la Q4 (signaux d'alerte), après le lien ChatGPT → « On vous propose un site payé au mois ? Location ou achat : ce qu'il faut vérifier avant de signer → » (le guide a une Q6 checklist avant signature).
- Vérifs : build OK (30 routes + 404) ; audit par script : guide location **0 → 4** liens contextuels ; 57 blocs JSON-LD dans `dist/`, tous valides. Playwright iPhone 13 (vite preview) sur les 4 pages + accueil : scrollWidth 390 = viewport, 1 lien hors footer par page, 2 blocs JSON-LD après hydratation, 0 erreur JS ; captures artisan et choisir une agence relues (liens sur 2 lignes, lisibles, même style que les liens voisins).
- NE PAS fait : aucune date « Dernière mise à jour » / dateModified / lastmod changés (ajout de liens ≠ mise à jour de contenu, règle du 12/11) ; pas d'IndexNow (contenu visible des réponses identique) ; pas de lien depuis les pages villes (le gabarit commun porte déjà 3 liens sous la Q délai, en ajouter un sous la Q prix de 9 pages = dilution ; à reconsidérer si le guide reste peu lié) ; pas de lien depuis l'accueil (sections validées) ; aucune phrase ajoutée sur la pratique de Kota (pas de location financière, domaine au nom du client) : toujours non confirmé par Yanis.

### 2026-12-02 (mercredi) — Guide « Site internet en location ou acheté : que choisir ? » (`/site-internet-location-ou-achat`)

- Pourquoi : angle « contenu » suggéré par le run du 01/12 (technique 01/12, maillage 30/11, ville 29/11). Question que tout artisan/TPE démarché par un vendeur de site « à 0 € + mensualités » se pose, et que les IA reçoivent telles quelles (« site en location ou acheté ? », « peut-on résilier un contrat de site internet ? »). Différenciant : réponses sourcées sur Légifrance + le mode de paiement réel du studio, ce qu'aucune page concurrente de la région ne publie. Piste « landing page » écartée (déjà 3 Q/R, cannibalisation, cf. 01/12) ; « maintenance » toujours bloquée.
- Fait :
  - `src/lib/jsonld.js` : `RENT_OR_BUY_PATH`, `rentOrBuyFaqs` (7 Q/R, réponse directe autonome en tête de chaque H2), `buildRentOrBuyJsonLd` (Article + BreadcrumbList + FAQPage), entrée `GUIDE_DATES` (publié/màj 2 décembre 2026). Q7 (paiement Kota) lit les prix dans `content.js > offer.plans` (aucune valeur en dur).
  - `src/pages/RentOrBuyPage.jsx` (gabarit identique à GoogleDelayPage : mêmes classes, aucune nouvelle DA) : Q3 → lien guide propriété/domaine ; Q6 → 6 cartes checklist + lien « choisir une agence » ; Q7 → lien page prix ; encadré « information générale, pas un conseil juridique » ; sources datées (consultées le 02/12/2026) ; « Pour aller plus loin » (sur-mesure/WordPress, artisan, que préparer, Haute-Savoie).
  - Branchement : `src/App.jsx` (route avant le catch-all ville), `scripts/generate-static-heads.mjs`, `scripts/prerender-body.mjs`, footer « Guides » (`content.js` → lien depuis toutes les pages), `public/sitemap.xml` (24 URLs), `public/llms.txt`.
- Faits externes, tous vérifiés sur Légifrance le 02/12 : art. L221-3 (petits pros ≤ 5 salariés, contrat hors établissement, objet hors activité principale), L221-18 (14 jours), L221-20 (prolongation 12 mois) du Code de la consommation ; Cass. 1re civ., 12/09/2018, n° 17-17.319 (architecte d'intérieur sans salarié, contrat de création + licence de site signé hors établissement → rétractation admise) ; Cass. ch. mixte, 17/05/2013, n° 11-22.768 (contrats d'une opération incluant une location financière = interdépendants, clauses contraires réputées non écrites). « Souvent pas d'option d'achat / 48 mois » : source secondaire Ellipsis Avocats (04/05/2026), formulé avec « souvent » et cité. Le « 100 € × 48 mois = 4 800 € » est présenté comme exemple purement arithmétique, pas comme un tarif observé.
- Écarté volontairement : arrêt « 28 mai 2026, n° 25-14.507 » (rétractation qui court dès la signature pour un site personnalisé) et « Cass. crim. 6 janv. 2026, n° 24-81.212 » — uniquement vus sur des blogs, non vérifiés sur Légifrance → non cités. Aucune affirmation « Kota ne fait jamais de location financière » ni « site à votre nom » : non confirmé par Yanis (voir Hypothèses).
- Vérifs avant push : build OK (30 routes + 404) ; HTML pré-rendu : title/canonical propres, 1 H1, 2 blocs JSON-LD, **les 7 Q et 7 R du FAQPage présentes mot pour mot dans le texte visible**, datePublished/dateModified 2026-12-02 = date visible ; tous les JSON-LD de `dist/` = JSON valide ; lien footer servi sur `/agence-web-lyon`. Playwright iPhone 13 (vite preview) sur la nouvelle page, `/`, `/agence-web-lyon` : scrollWidth 390 = viewport, 2 JSON-LD après hydratation, 0 erreur JS ; captures du haut de page et des cartes checklist : lisibles, même rendu que les autres guides.


### 2026-12-01 (mardi) — Données structurées : JSON-LD de l'entité réaligné sur le contenu visible (prix « à partir de », description, fondateur)

- Pourquoi : angle « technique » suggéré par le run du 30/11 (item 26b ; maillage 30/11, ville 29/11, contenu 28/11). Le ProfessionalService d'`index.html` est le nœud d'entité que lisent Google et les IA sur chaque page ; il est recopié à la main et n'avait pas été recontrôlé depuis la refonte du 07/10. Piste contenu écartée : « landing page ou site complet » déjà couverte 3 fois (page prix, page Haute-Savoie, page artisan) → cannibalisation ; « maintenance » toujours bloquée (pas de prix/contenu fourni).
- Fait :
  - `index.html` : description du Service `#service-sur-mesure` = texte visible actuel de la carte « Site sur-mesure » (`content.js > whatWeDo.cards[1].text`, mot pour mot). `priceRange` « 790€-1290€ » → « À partir de 790 € » (= visible). Offres Landing et Sur-mesure : `price` conservé + `priceSpecification` `minPrice` 790 / 1290 (le balisage dit désormais « prix de départ », comme l'affichage). `founder` Person « Yanis Ouammou » (nom affiché sur /mentions-legales comme directeur de publication et entrepreneur individuel → donnée visible, pas inventée).
  - `src/lib/jsonld.js` > `buildCityJsonLd` : même `priceSpecification.minPrice` sur les offres des 9 pages villes/zones (dérivé de `offer.plans`, aucune valeur en dur).
- Vérifs : build OK (29 routes + 404) ; script sur `dist/` : 57 blocs JSON-LD, tous du JSON valide ; description sur-mesure présente mot pour mot dans le texte visible de l'accueil ; `minPrice` 790/1290 servi sur `/agence-web-lyon`. Playwright iPhone 13 (vite preview) sur `/`, `/agence-web-lyon`, page prix : scrollWidth 390 = viewport, 2 blocs JSON-LD valides après hydratation, 0 erreur JS. Aucun changement visuel.
- NE PAS fait : `openingHoursSpecification` 9 h–18 h inchangé (toujours non confirmé vs « sur rendez-vous » de la fiche Google, doute signalé depuis le 08/10) ; `streetAddress` inchangée (écart BAN « Avenue du docteur Palluel » toujours en attente de Yanis) ; pas de `foundingDate` (juillet 2021 = fiche Google, pas affiché sur le site) ; pas de `sameAs` supplémentaire (URLs exactes fiche Google/Malt/Contra inconnues) ; pas de `maxPrice` (aucun plafond publié) ; pas de génération automatique du JSON-LD de l'accueil depuis `content.js` (refactor d'`index.html` + script de build : risque > gain tant qu'un contrôle manuel suffit) ; pas d'IndexNow (contenu visible identique) ; aucune date visible ni lastmod changés (balisage seul).

### 2026-11-30 (lundi) — Maillage interne : guide « délais Google » (1 → 12 liens contextuels)

- Pourquoi : angle suggéré par les runs du 28/11 (24b) et du 29/11 (25c) ; alternance respectée (page ville 29/11, contenu 28/11, maillage 27/11 — le maillage revient après 2 jours). L'audit du jour confirme que ce guide est la page de fond la moins liée du site (1 lien contextuel), alors qu'il répond à la question que tout prospect pose juste après « combien de temps pour avoir mon site » : « et quand est-ce que je serai sur Google ? ».
- Fait (aucun texte de Q/R modifié, aucun JSON-LD touché, uniquement des liens dans des blocs existants, styles existants réutilisés, chemin importé depuis `jsonld.js` > `GOOGLE_DELAY_PATH`) :
  - `src/pages/CityPage.jsx` (8 pages villes/zones + Haute-Savoie via le même gabarit) : sous la Q « délai » (cartes Jour 1 → Jour 14 « Mise en ligne »), après « Que préparer… », lien « Après la mise en ligne : combien de temps pour apparaître sur Google ? → ». Contexte exact : la carte juste au-dessus est « Jour 14 · Mise en ligne ».
  - `src/pages/AiVisibilityPage.jsx` : bloc « Prêt à passer à l'étape suivante ? » + lien vers le guide (réciproque : la Q6 du guide lie déjà la page IA ; être indexé par Google/Bing est le prérequis de toute citation IA).
  - `src/pages/RefonteSignsPage.jsx` : même bloc + lien (un site refait repasse par l'exploration ; la Q3 du guide — Search Console, sitemap, inspection d'URL — s'applique aussi). Libellé neutre identique au titre du guide, pour ne pas promettre une réponse « refonte » que le guide ne contient pas.
- Vérifs : build OK (29 routes + 404) ; audit par script : guide délais **1 → 12** liens contextuels, servi dans 22 fichiers HTML pré-rendus (footer compris). Playwright iPhone 13 (vite preview) sur Chambéry, page IA, page refonte : scrollWidth 390 = viewport, lien présent hors footer, 2 blocs JSON-LD après hydratation, 0 erreur JS ; capture Chambéry relue (lien sur 2 lignes, lisible, même style que « Que préparer »).
- NE PAS fait : **pas de date « Dernière mise à jour » ni de lastmod changés** (ajouter un lien ≠ mise à jour de contenu, règle du 12/11) ; pas d'IndexNow pour ces pages (contenu visible quasi identique) ; pas de `relatedLink` par ville dans `cities.js` (le lien du gabarit suffit et reste contextuel partout) ; pages à 5 liens (sur-mesure/WordPress, réseaux sociaux, pages d'un site vitrine) laissées pour un prochain run maillage — 5 est correct, l'urgence était le 1 ; accueil non touché (sections validées).

### 2026-11-29 (dimanche) — Page ville « Création de site internet à Chambéry » (Chambéry, Aix-les-Bains, Savoie)

- Pourquoi : angle suggéré par le run du 28/11 (item 24c : page ville Chambéry/Savoie ou technique) ; alternance respectée (contenu 28/11, maillage 27/11, données structurées 26/11 ; dernière page ville 24/11). SERP vérifiée ce jour (voir État des lieux) : 100 % annuaires/plateformes, aucune agence n'y affiche prix + délai. Chambéry est sur l'axe Annecy–Lyon déjà servi (Lyon, plus loin, a sa page depuis le 16/09) ; tout le projet se pilote en visio.
- Distances vérifiées (OSRM, router.project-osrm.org, depuis Saint-Julien 6.0817,46.1440) : Chambéry 80,1 km / 61 min, Aix-les-Bains 64,1 km / 48 min, Le Bourget-du-Lac 73,5 km / 54 min → écrit « environ 80 km », « 65 km d'Aix-les-Bains », « autour d'une heure de route ». (api-adresse.data.gouv.fr ne répondait plus en JSON ce jour : coordonnées des mairies saisies à la main, précision suffisante pour un « environ ».)
- Angle propre (évite une page clonée) : **Q4 « Mon agence web doit-elle être à Chambéry pour que je sois bien placé sur Google à Chambéry ? »** — objection réelle d'un prospect savoyard face à une agence de Haute-Savoie. Réponse directe « Non » sourcée sur l'aide Google Business Profile (support.google.com/business/answer/7091, refetchée le 29/11) : pertinence, distance *entre l'établissement et l'internaute*, proéminence (liens, avis) ; « aucun moyen d'obtenir une meilleure place… contre rémunération ». Conseils sans promesse : fiche GBP complète, zone servie écrite sur le site, avis de vrais clients.
- Fait :
  - `src/data/cities.js` : nouvelle entrée (slug `creation-site-internet-chambery`, `cityName` Chambéry → areaServed City, badge « Chambéry · Aix-les-Bains · Savoie », `crossLinkLabel`, date visible 29 novembre 2026). 5 Q/R à réponse directe (ordre du gabarit : Q1 bureau ?, Q2 prix 790/1 290 €, Q3 délai 14 jours — angle « 80 km ne rallongent pas le délai », Q4 propre, Q5 inclus). Tous les prix/délais = content.js.
  - `src/lib/jsonld.js` : `CITY_PUBLISHED` + `creation-site-internet-chambery: 2026-11-29` (WebPage datePublished/dateModified).
  - `index.html` : areaServed + City Chambéry + City Aix-les-Bains. Footer « Près de chez vous » (`content.js`). `public/sitemap.xml` (+1 URL → 23, lastmod 2026-11-29). `public/llms.txt` (ligne Zone + entrée de page). Listes « autres zones » des pages villes/prix : automatiques.
- Vérifs : build OK (29 routes pré-rendues + 404) ; HTML pré-rendu : title « Création de site internet à Chambéry et Aix-les-Bains | Kota Studio », canonical exact, pas de noindex, 1 H1, BreadcrumbList « Accueil > Création de site internet à Chambéry », Service.areaServed City Chambéry, WebPage dates 2026-11-29, **FAQPage 5/5 Q et R mot pour mot dans le texte visible** (script), ~960 mots. Lien présent dans le HTML de l'accueil (footer), page prix, Cluses. Playwright iPhone 13 (vite preview) : scrollWidth 390 = viewport sur Chambéry et Cluses (non-régression), 6 H2, 2 blocs JSON-LD après hydratation, 0 erreur JS ; captures relues (badge 3 segments tient sur une ligne, H1/intro/Q4 lisibles).
- NE PAS fait : aucune statistique locale (nombre d'entreprises, population) ni Savoie Technolac/thermalisme d'Aix (non vérifiés, et inutiles pour la réponse) ; **pas d'ajout de Chambéry dans la Q1 de la page Haute-Savoie** (Chambéry est en Savoie, hors du sujet de cette page) ; pas d'`AdministrativeArea` « Savoie » dans areaServed (on ne revendique que les deux villes de la page) ; accueil non touché (seul le footer, liste de liens, change, comme pour chaque ville) ; pas de lien contextuel vers le guide « délais Google » depuis la Q4 (CityPage est un gabarit commun : un lien ville-spécifique demanderait de toucher au composant → noté en attente).

### 2026-11-28 (samedi) — Guide « Combien de temps pour apparaître sur Google après la mise en ligne ? »

- Pourquoi : angle « contenu » (dernier contenu le 25/11 ; données structurées 26/11, maillage 27/11). Requête réelle vérifiée ce jour : « combien de temps pour qu'un nouveau site internet apparaisse sur Google » → SERP = Wix (aide), aioseo, La Fabrique du Net ×3, digitiz ×2, Ahrefs ×3, JDN, presse-citron, wpbeginner, BDM, tool-advisor, docs Google : **que des contenus nationaux/outils, aucun prestataire local ne dit ce qu'il fait lui-même à la mise en ligne ni ne cite Google mot pour mot**. Pas de cannibalisation : la page prix couvre « combien de temps pour avoir son site » (création), pas l'indexation ; vérifié par grep (aucune Q/R du site sur l'indexation/délai Google). Piste Chambéry/Savoie laissée pour un prochain run « page ville ».
- Sources (consultées et citées seulement pour ce qu'elles disent, vérifié par fetch le 28/11) : Google « Inclure votre site Web sur Google » (« quelques semaines » pour remarquer un nouveau site ; « inévitable » de manquer des petits sites ; liens depuis d'autres sites, non payés), « Demander une nouvelle exploration » (« de quelques jours à quelques semaines », quota, répéter n'accélère pas, aucune garantie), « Fonctionnement de la recherche » (pas de garantie d'exploration/indexation/diffusion ; découverte par liens et sitemaps), « Créer un sitemap » (« simple indication »), aide GBP 7091 (pertinence, distance, proéminence ; aucun classement local payant ; avis). OpenAI bots (déjà cité sur la page IA).
- Fait :
  - `src/lib/jsonld.js` : `GOOGLE_DELAY_PATH`, `googleDelayFaqs` (7 Q/R, réponse directe autonome en tête), `buildGoogleDelayJsonLd()` (Article daté + BreadcrumbList + FAQPage), entrée `GUIDE_DATES` (published 2026-11-28). Questions : (1) combien de temps pour apparaître, (2) indexé vs bien classé, (3) comment accélérer l'indexation, (4) pourquoi mon site n'apparaît toujours pas, (5) quand apparaît-on dans Google Maps / résultats locaux, (6) faut-il aussi attendre pour ChatGPT / AI Overviews, (7) ce que fait Kota Studio à la mise en ligne et ce qui dépend du client.
  - `src/pages/GoogleDelayPage.jsx` (gabarit PrepareSitePage, DA inchangée) : date visible « 28 novembre 2026 », 3 cartes numérotées sous Q3 (Search Console / Sitemap / Inspection d'URL), 4 cartes « causes fréquentes » sous Q4, liens contextuels Q5 → réseaux sociaux/fiche Google, Q6 → page IA, Q7 → page prix, **bloc « Sources (consultées le 28 novembre 2026) »** avec 6 liens officiels, « Pour aller plus loin » (choisir une agence, refonte, que préparer, Haute-Savoie), CTA final.
  - Câblage : route `App.jsx`, `<head>` statique (title court 59 car. « Combien de temps pour apparaître sur Google ? | Kota Studio »), corps pré-rendu, footer « Guides », sitemap (22 URLs, lastmod 2026-11-28), llms.txt, **lien contextuel sous la Q5 SEO de la page prix** (après l'encadré promesse).
  - Vérifs : build OK (28 routes), title/canonical/og:url exacts, 1 H1, FAQ JSON-LD = visible 7/7 ; non-régression FAQ accueil 8/8, prix 5/5, Cluses 5/5 ; Article dates 2026-11-28. Mobile iPhone 13 (Playwright) : scrollWidth 390 = viewport, 0 erreur JS, cartes et sources lisibles.
- NE PAS fait : **aucun délai de classement chiffré** (les études Ahrefs « plusieurs mois » n'ont pas été vérifiées → non citées) ; rien sur l'âge du domaine (affirmation répandue mais non sourcée par Google) ; **rien de détaillé sur ce que recouvre « configuration Google » à la mise en ligne** (Search Console créée pour le client ? sitemap soumis ? fiche créée ?) : la Q7 reprend mot pour mot content.js (jour 14 : « Domaine, Google, visibilité IA ») et la FAQ de l'accueil (« structure, vitesse, balises, sitemap, fiche Google ») — à préciser par Yanis ; pas de `HowTo` (rich result abandonné par Google, et déjà présent sur la page prix) ; **pas d'exemple tiré du propre site Kota** (12 semaines sans indexation : vrai mais contre-productif commercialement et lié à une action en attente côté Yanis) ; lastmod de la page prix inchangé (ajout d'un lien ≠ mise à jour de contenu).

### 2026-11-27 (vendredi) — Maillage interne : « Que préparer » (1 → 11 liens) et « ChatGPT/IA » (2 → 12 liens)

- Pourquoi : angle suggéré par les runs du 25/11 (item 21b) et du 26/11 (item 22c) ; alternance respectée (données structurées 26/11, contenu 25/11, page ville 24/11). Audit par script : les deux guides les plus « GEO » du site (ce qu'un prospect demande à une IA avant de choisir/préparer) étaient quasi orphelins hors footer, alors que les pages villes (9 liens reçus chacune) n'y renvoyaient pas.
- Fait (aucun texte de Q/R modifié, uniquement des liens ajoutés dans des blocs existants, styles existants réutilisés) :
  - `src/pages/CityPage.jsx` (8 pages villes/zones) : sous la Q « délai » (cartes Jour 1 → Jour 14), après « Voir le déroulé complet du process », lien « Que préparer avant de faire créer son site internet ? » (contexte = ce qui fait tenir le planning) ; dans « Envie de comparer avant d'appeler ? », lien « Comment apparaître dans ChatGPT et les IA quand on a un site local ? ». Chemins importés depuis `jsonld.js` (`PREPARE_SITE_PATH`, `AI_VISIBILITY_PATH`).
  - `src/pages/ChooseAgencyGuidePage.jsx` : sous la Q4 (signaux d'alerte, dont « classement Google garanti ») → « Et dans ChatGPT ? Comment apparaître dans les IA quand on a un site local » ; sous la Q5 (questions à poser à l'agence), hors de la liste numérotée → « Et de votre côté : que préparer avant le premier appel ? ».
  - `src/pages/ArtisanSitePage.jsx` : bloc « Pour aller plus loin » → « Que préparer… » en premier, « Comment apparaître dans ChatGPT… » ajouté.
- Vérifs : build OK (27 routes) ; audit après : « Que préparer » **11** liens contextuels, « ChatGPT/IA » **12**. JSON-LD inchangé (FAQPage générés depuis les mêmes `faqs`, aucun texte touché). Playwright iPhone 13 (vite preview) sur Cluses, Lyon, choisir une agence, artisan : scrollWidth 390 = viewport, 0 erreur JS, 2 blocs JSON-LD, 1 lien de chaque hors footer ; captures relues (liens lisibles, pas de débordement).
- NE PAS fait : accueil non touché (sections validées) ; aucune date visible ni `dateModified` ni lastmod changés (ajout de liens ≠ mise à jour de contenu, même règle que le 25/11) ; sitemap et llms.txt inchangés (aucune page ajoutée) ; pas d'IndexNow (Bing n'indexe rien tant que Bing Webmaster Tools n'est pas configuré, et le contenu des réponses est identique) ; pas de lien vers « Que préparer » depuis la page GEO ni l'inverse (pas de rapport de sens).

### 2026-11-26 (jeudi) — Données structurées : `Article` / `WebPage` avec `datePublished` + `dateModified` sur les 18 pages de fond

- Pourquoi : angle suggéré par le run du 25/11 (technique ou données structurées, après 3 contenus les 17, 24, 25/11). Audit du JSON-LD pré-rendu : les 10 guides et les 8 pages villes/zones affichent une date « Dernière mise à jour » mais aucun nœud ne la portait en balisage (`dateModified` absent partout). Le run du 12/11 l'avait écarté comme « gain marginal qui touche toutes les fonctions » ; je revois cette décision : la consigne GEO insiste sur les contenus datés, Bing/ChatGPT Search et Google utilisent `dateModified` comme signal de fraîcheur, et le risque d'écart visible/balisage a été supprimé à la source (voir ci-dessous) — c'était l'objection réelle.
- Fait :
  - `src/lib/jsonld.js` : `GUIDE_DATES` (chemin → `published` ISO + `updated` en français), `CITY_PUBLISHED` (slug → ISO), `frDateToIso()` (lève une erreur et casse le build si le format de date change, plutôt que de publier une date fausse), `buildArticleNode()` (Article : headline = H1 exact, url, mainEntityOfPage, inLanguage fr-FR, datePublished, dateModified, author/publisher = ProfessionalService `#organisation`, isPartOf `#website`) ajouté aux 10 builders de guides ; `buildCityWebPageNode()` (WebPage, même logique, dateModified = `city.updatedAt`) ajouté à `buildCityJsonLd`.
  - Les 10 pages guides (`src/pages/*Page.jsx`) lisent désormais leur date visible dans `GUIDE_DATES[PAGE_PATH].updated` au lieu d'une constante locale : **une seule source** pour la date affichée et le `dateModified`. Pages villes : déjà une seule source (`cities.js > updatedAt`).
  - `datePublished` = date de première mise en ligne relevée dans ce journal (l'historique git a été repris à la refonte du 07/10, il ne donne que 2026-10-06 pour les anciennes pages).
- Vérifs : build OK (27 routes) ; script sur le HTML pré-rendu : **18/18 pages : dateModified = date visible, headline/name = H1 exact** ; dateModified = lastmod du sitemap partout sauf Haute-Savoie (lastmod 2026-11-24 pour l'ajout de « Cluses » dans la Q1, date visible restée au 20/09 → balisage aligné sur le visible, volontairement). FAQPage non touchés. Playwright iPhone 13 (vite preview) sur page prix, guide « Que préparer », Cluses, accueil : scrollWidth 390 = viewport, 0 erreur JS, 2 blocs JSON-LD après hydratation (le client remplace bien le bloc statique), date visible inchangée.
- NE PAS fait : pas d'`image` dans Article (recommandée, pas requise ; aucune image dédiée par guide → ne pas en inventer une) ; pas d'auteur personne (Yanis) : nom légal / page auteur non confirmés ; accueil non touché (sections validées, pas de date visible) ; aucune date visible modifiée ; sitemap et llms.txt inchangés (aucune page ajoutée, aucun contenu modifié) ; pas de ping IndexNow (contenu visible identique).

### 2026-11-25 (mercredi) — Guide « Que préparer avant de faire créer son site internet ? »

- Pourquoi : angle « contenu de fond » (pages villes les 18, 20, 24/11 ; maillage 19 et 22/11 ; GEO 23/11). Requête réelle vérifiée ce jour : « que préparer avant de faire créer son site internet par une agence » → SERP = JDN, Codeur (blog devis), La Fabrique du Net ×n, petite-entreprise.net, siecledigital (2017), propulsebyca : **que des conseils génériques, aucun prestataire ne publie ce qu'il demande réellement au client**. C'est précisément une donnée propre au studio (calendrier jour par jour, options chiffrées). Pistes écartées : « combien de temps pour créer un site » (déjà couvert par la Q2 + HowTo de la page prix → cannibalisation) ; « site internet pour entreprise industrielle » (SERP = annuaires Usine Nouvelle/Kompass, pas de demande d'agence, et déjà traité dans la Q4 Cluses).
- Fait :
  - `src/lib/jsonld.js` : `PREPARE_SITE_PATH`, `prepareSiteFaqs` (6 Q/R, réponse directe autonome en tête de chaque H2, questions formulées comme à l'oral), `buildPrepareSiteJsonLd()` (BreadcrumbList + FAQPage, mot pour mot identique au visible — vérifié par script sur le HTML pré-rendu : 6/6). Questions : (1) que préparer avant de demander un devis, (2) quels éléments fournir à l'agence, (3) faut-il déjà un nom de domaine avant de commencer, (4) faut-il un cahier des charges pour un petit site, (5) qu'est-ce qui retarde le plus souvent la création d'un site, (6) quel budget prévoir.
  - `src/pages/PrepareSitePage.jsx` (gabarit de la page artisan, DA inchangée) : date visible « 25 novembre 2026 », checklist de 6 cartes sous la Q2 (logo, photos réelles, prestations, coordonnées identiques à la fiche Google, textes, accès existants), liens contextuels sous Q3 (propriété du domaine), Q4 (quelles pages), Q6 (page prix), bloc « Pour aller plus loin » (choisir une agence, artisan, réseaux sociaux, Haute-Savoie), CTA final.
  - Câblage : route `App.jsx`, `<head>` statique (`generate-static-heads.mjs`), corps pré-rendu (`prerender-body.mjs`), footer « Guides » (`content.js`), `sitemap.xml` (21 URLs, lastmod 2026-11-25), `llms.txt`, et **premier lien du bloc « Les questions qu'on se pose ensuite » de la page prix** (page la plus liée → nouveau guide).
  - Vérifs : build OK (27 routes pré-rendues), title/canonical/og:url exacts, 1 H1, FAQ JSON-LD = visible sur la nouvelle page ET toujours sur accueil (8/8), prix (5/5), Cluses (5/5). Mobile iPhone 13 (Playwright) : scrollWidth = 390 = viewport, 0 erreur JS, cartes et titres lisibles.
- NE PAS fait : aucun chiffre externe ; **rien affirmé sur qui achète/paie le nom de domaine ni sur l'hébergement** (inconnu → la Q3 a été recentrée sur « faut-il déjà un domaine », la mention « hébergement » retirée de la question pour ne pas promettre une réponse non sourcée) ; rien sur ce qui se passe si le client tarde (report du délai ? inconnu) ; rien sur les formats de fichiers acceptés ; pas de `HowTo` (déjà sur la page prix) ; pas de lien depuis l'accueil (sections validées) ; lastmod de la page prix inchangé (ajout d'un lien ≠ mise à jour de contenu).

### 2026-11-24 (mardi) — Page ville « Création de site internet à Cluses et dans la vallée de l'Arve »

- Pourquoi : angle suggéré par le run du 23/11 (alternance : maillage 19 et 22/11, GEO 23/11 → page ville). SERP vérifiées ce jour : « création site internet La Roche-sur-Foron » = 118712 ×8 + PDF de mairie + Wikipédia (aucune agence) ; « création site internet Cluses vallée de l'Arve » = office de tourisme, annuaires (118712, Gralon, Cylex), 2 prestataires locaux (PM'Comm, Micro Création/Infomaniak), **aucune page d'agence avec prix + délai**. Cluses retenue plutôt que La Roche : ville plus grande, bassin plus large (Scionzier, Marnaz, Thyez, Bonneville, Sallanches) et **angle propre vérifiable** (sous-traitance industrielle / décolletage) qui évite une page clonée. Fait sourcé : tourisme-haute-savoie.com titre « Cluses : Porte d'entrée des Alpes et capitale du décolletage » et parle d'horlogerie + décolletage comme histoire industrielle de la ville → écrit « historiquement la capitale du décolletage », sans aucun chiffre.
- Distances vérifiées (OSRM, depuis Saint-Julien) : Cluses 53,2 km, Bonneville 36,2 km, Scionzier 48,9 km, Sallanches 64,5 km → écrit « environ 50 km » / « 35 km de Bonneville ». Aucune durée écrite (trafic vallée de l'Arve très variable).
- Fait :
  - `src/data/cities.js` : nouvelle entrée (slug `creation-site-internet-cluses`, `cityName` Cluses → areaServed City, badge « Cluses · Vallée de l'Arve », `crossLinkLabel`, date visible 24 novembre 2026). 5 Q/R à réponse directe (ordre gabarit conservé : Q2 prix, Q3 délai). Q4 propre : **« Je suis sous-traitant industriel (décolletage, mécanique de précision) : que doit montrer mon site ? »** → pièces, matières, séries, machines, secteurs, certifications *réellement détenues*, demande de devis directe, version anglaise +390 €/langue (prix réel de content.js). Q3 avec un angle différent des autres villes (retours client = ce qui fait tenir le planning).
  - Page Haute-Savoie, Q1 : la liste « des pages dédiées existent déjà pour… » inclut désormais Cluses (texte + FAQPage générés de la même source) ; lastmod sitemap → 2026-11-24 (date visible inchangée : simple ajout d'un nom).
  - Footer « Près de chez vous » (`content.js`), `index.html` areaServed + City Cluses, `public/sitemap.xml` (+1 URL → 20), `public/llms.txt` (ligne Zone + entrée de page). Listes « autres zones » des pages prix / choisir une agence / villes : automatiques.
- Vérifs : `npm ci` nécessaire (node_modules absent dans le conteneur) ; build OK (25 routes pré-rendues + 404) ; HTML pré-rendu : title, canonical, aucune balise noindex, BreadcrumbList « Accueil > Création de site internet à Cluses… », Service.areaServed = City Cluses, **5 Q et 5 R du FAQPage présentes mot pour mot dans le texte visible** (script), ~895 mots. Lien présent dans le HTML de l'accueil (footer), page prix, choisir une agence, Haute-Savoie. Playwright iPhone 13 (vite preview) : scrollWidth 390 = viewport sur Cluses et Haute-Savoie, 6 H2, 0 erreur JS ; captures relues (H1, badge, intro, Q4 lisibles).
- NE PAS fait : aucune statistique industrielle (part du décolletage national, nombre d'entreprises : trouvées seulement dans des sources non vérifiées) ; aucune certification citée comme exemple chiffré (ISO etc.) pour ne pas suggérer d'exigence inventée ; pas de promesse d'envoi de plans/fichiers par formulaire (fonction non vérifiée dans le site actuel) ; pas de page La Roche-sur-Foron ni Sallanches séparées (pages minces) ; accueil non touché (sections validées) ; insécable avant « € » non ajouté (même rendu que les autres pages villes, pas de changement global sans besoin).

### 2026-11-23 (lundi) — Page GEO « Apparaître dans ChatGPT et les IA » : Q/R Business Hub + sources revérifiées

- Pourquoi : angle alterné (22/11 maillage, 20/11 page zone, 19/11 maillage, 18/11 page ville). La recherche du lundi a trouvé un fait **nouveau, officiel et applicable** : OpenAI a ouvert le 10/11/2026 « Business Hub » (fiche entreprise revendicable dans ChatGPT). C'est exactement la question « comment apparaître dans ChatGPT » à laquelle répond cette page, publiée le 01/10 et jamais actualisée depuis ; une page GEO datée d'octobre qui ignore la nouveauté majeure de novembre perd sa valeur de citation. Info vérifiée sur la source primaire (help.openai.com, article 20001635 « Setting up your business on ChatGPT »), pas seulement sur les blogs (SEJ SEO Pulse du 14/11 en complément).
- Fait :
  - `src/lib/jsonld.js` (`aiVisibilityFaqs`, source unique texte + FAQPage) : nouvelle Q4 « Peut-on créer une fiche pour son entreprise dans ChatGPT, comme sur Google ? » — réponse directe autonome : date de la bêta, où la trouver (barre latérale), ce qu'on renseigne, les 4 méthodes de vérification + vérification d'identité, **limite actuelle (commerces/restaurants locaux : seulement une fiche existante aux États-Unis)**, aucune garantie de visibilité, conclusion pour une entreprise locale française (fiche Google + site indexable restent la base). Commentaire de source mis à jour.
  - `src/pages/AiVisibilityPage.jsx` : lien source vers l'aide OpenAI sous la Q4 « (consultée le 23 novembre 2026) » ; date visible « Dernière mise à jour » 1er octobre → **23 novembre 2026** ; date de consultation de la source OpenAI robots (Q3) → 23/11 (revérifiée aujourd'hui : OAI-SearchBot / GPTBot / ~24 h toujours exacts). Doc Google AI features revérifiée aussi (« no additional requirements », pas de schema spécial, indexée + éligible au snippet) → Q2 inchangée.
  - `public/sitemap.xml` : lastmod de la page 2026-10-01 → 2026-11-23 (= date visible). `public/llms.txt` : description de la page complétée (Business Hub).
- Vérifs : build OK (24 routes pré-rendues + 404) ; script sur le HTML pré-rendu : FAQPage = **6 Q, les 6 questions ET les 6 réponses présentes mot pour mot dans le texte visible** ; date visible + lien help.openai.com présents ; aucune balise noindex. Playwright iPhone 13 (serveur statique local) : scrollWidth 390 = viewport, 0 erreur JS, 7 H2, 2 blocs JSON-LD ; capture relue (H2 + réponse lisibles, pas de débordement ; la bulle WhatsApp flottante recouvre le texte en bas d'écran comme sur toutes les pages, comportement existant non touché).
- NE PAS fait : pas de recommandation « revendiquez votre fiche ChatGPT » présentée comme acquise (non disponible pour un commerce local français d'après l'aide OpenAI) ; aucun chiffre de blogs/vendeurs (« AI Overviews sur 80 % des recherches », études BrightLocal/8ight) — non officiels et contradictoires ; rien sur Gemini 4 Hydrogen (aucune conséquence concrète pour un prospect) ; meta title/description inchangés ; aucune autre page touchée ; pas de ping IndexNow avant d'avoir vu le déploiement (et Bing n'indexe rien de toute façon tant que Bing Webmaster Tools n'est pas configuré).

### 2026-11-22 (dimanche) — Maillage interne : page prix → 5 guides peu liés, pages villes → « choisir une agence »

- Pourquoi : angle alterné (20/11 = page zone, 19/11 = maillage villes → guides). Item 18 du backlog. Audit par script du HTML pré-rendu (`dist/**/index.html`, liens `href="/..."` hors footer/nav/header) AVANT : `/apparaitre-dans-chatgpt-et-ia-site-local` **1** lien contextuel, `/comment-choisir-une-agence-web` 2, `/site-internet-ou-reseaux-sociaux` 2, `/quelles-pages-pour-un-site-vitrine` 3, `/site-sur-mesure-ou-wordpress-wix` 4. La page prix (15 liens reçus, page pivot) ne liait AUCUN guide. « Comment choisir une agence web » est pourtant LA question que les prospects posent aux IA (« quelle agence web choisir »).
- Fait :
  - `src/pages/PricingGuidePage.jsx` : nouveau bloc « Les questions qu'on se pose ensuite » (même style que le bloc villes juste en dessous, placé entre les Q/R et « Vous cherchez une agence près de chez vous ? ») → 5 liens à ancre-question : choisir une agence, sur-mesure ou WordPress/Wix, quelles pages pour un site vitrine, site ou réseaux sociaux, apparaître dans ChatGPT. Chemins importés depuis `jsonld.js` (`*_PATH`).
  - `src/pages/CityPage.jsx` : bloc « Envie de comparer avant d'appeler ? » → +1 lien « Comment choisir une agence de création de site internet ? » (2e position, après la page prix) sur les 7 pages villes/zones.
- Résultat (script, APRÈS) : choisir une agence 2 → **10**, GEO/ChatGPT 1 → 2, réseaux sociaux 2 → 3, pages vitrine 3 → 4, WordPress/Wix 4 → 5.
- Vérifs : build OK (24 routes pré-rendues + 404), bloc présent dans le HTML pré-rendu de la page prix (crawlers sans JS) ; Playwright iPhone 13 sur la page prix et `/creation-site-internet-annecy` : scrollWidth 390 = viewport, 0 erreur JS, captures relues (listes lisibles, aucun débordement).
- NE PAS fait : aucun texte de Q/R touché → FAQPage/JSON-LD inchangés ; date visible « Dernière mise à jour » et `lastmod` du sitemap NON changés (ajout de liens ≠ mise à jour du contenu) ; llms.txt inchangé (aucune page ajoutée) ; pas de ping IndexNow (aucune URL nouvelle) ; accueil non touché (sections validées) ; pas de nouvelle page alors que le site n'est toujours pas indexé — empiler des pages ne débloquera rien tant que Search Console n'est pas validé.

### 2026-11-20 (vendredi) — Page zone « Création de site internet dans le Pays de Gex » (Ain)

- Pourquoi : trois angles différents les 3 derniers jours (contenu artisan, ville Thonon, maillage) et l'audit technique du jour est vide → retour au levier principal (pages « création site internet + lieu »). Le Pays de Gex (Saint-Genis-Pouilly, Ferney-Voltaire, Gex, Divonne) est le bassin frontalier **voisin direct** de Saint-Julien, de l'autre côté de Genève, et n'était couvert nulle part (Ain ≠ Haute-Savoie). SERP vérifiée ce jour « création site internet Pays de Gex » : **uniquement annuaires (118712, Gralon), partenaires Infomaniak, profils Malt/graphiste.com, PDF de mairie** — aucune page d'agence dédiée avec prix + délai. Comparé à Cluses/vallée de l'Arve (SERP vérifiée aussi : surtout tourisme + 2-3 agences locales) : Gex retenu car plus proche (18 km contre ~60) et appuyé par un client réel dans l'Ain (HCE BTP, « Jura & Ain » dans content.js).
- Distances vérifiées (OSRM, router.project-osrm.org, depuis Saint-Julien) : Saint-Genis-Pouilly 18,0 km, Ferney-Voltaire 17,2 km, Gex 29,6 km → écrit « environ 20 km » / « 30 km ». Aucune durée écrite (passage de frontière, trafic variable).
- Fait :
  - `src/data/cities.js` : nouvelle entrée (slug `creation-site-internet-pays-de-gex`, `areaType: "AdministrativeArea"`, `crossLinkLabel` pour éviter « à Pays de Gex » dans les listes de la page prix / choisir une agence, badge « Pays de Gex · Ain », date visible 20 novembre 2026). 5 Q/R à réponse directe (ordre conservé : Q2 prix → bloc inclus/options, Q3 délai → process). Angle propre : Q1 « travaillez-vous côté Ain ? » avec la preuve réelle HCE BTP ; Q4 **clientèle frontalière / internationale (Genève, CERN) : faut-il un site en anglais ?** → non par défaut, option langue +390 € (prix réel de content.js).
  - Footer « Près de chez vous » (`content.js`) → lien depuis toutes les pages ; listes « autres zones » des pages villes/prix/agence automatiques.
  - `index.html` : `areaServed` + AdministrativeArea « Pays de Gex ». `public/sitemap.xml` (+1 URL, 19 au total, lastmod 2026-11-20). `public/llms.txt` : ligne Zone + entrée de page.
- Vérifs : build OK (24 routes pré-rendues + 404) ; HTML pré-rendu : title, canonical, aucune balise robots, BreadcrumbList « Accueil > Création de site internet dans le Pays de Gex », `Service.areaServed` = AdministrativeArea Pays de Gex ; **les 5 questions ET les 5 réponses du FAQPage présentes mot pour mot dans le texte visible** (script) ; ~860 mots. Playwright iPhone 13 : scrollWidth 390 = viewport sur la nouvelle page, Thonon et page prix, 0 erreur JS, 6 H2 ; captures relues (H1, badge, intro, Q4 lisibles).
- NE PAS fait : retiré une phrase non vérifiable (« vraie traduction plutôt que traduction automatique » : on ne sait pas qui traduit) ; aucune population ni statistique frontalière (non sourcée) ; pas de pages séparées Saint-Genis / Ferney / Divonne (même bassin → pages minces) ; FAQ Haute-Savoie NON modifiée (le Pays de Gex n'est pas en Haute-Savoie) ; pas de lien depuis l'accueil (sections validées).

### 2026-11-19 (jeudi) — Maillage interne : 3 guides orphelins reliés depuis les 6 pages villes

- Pourquoi : deux runs de contenu d'affilée (artisan, Thonon) → angle différent aujourd'hui. Audit par script du HTML pré-rendu de `dist/` (liens `href="/..."` hors `<footer>`, `<nav>`, `<header>`) : `/creation-site-internet-artisan`, `/quand-refaire-son-site-internet` et `/nom-de-domaine-et-propriete-du-site` = **0 lien contextuel** (seulement le footer, lien sitewide que Google pondère faiblement). Ce sont pourtant les guides qui répondent aux objections d'un prospect local (« je suis artisan », « j'ai déjà un site », « à qui appartient le site »), et la page refonte soutient la requête visée « refonte site internet Haute-Savoie ». Les pages villes, elles, reçoivent déjà 7 liens contextuels chacune (Haute-Savoie 12, prix 14).
- Fait : `src/pages/CityPage.jsx`, bloc « Envie de comparer avant d'appeler ? » (déjà existant, sous les Q/R, avant « Nos autres zones ») : le lien unique vers la page prix devient une liste de 4 liens (prix, puis artisan, refonte « Vous avez déjà un site : quand faut-il le refaire ? », propriété du site/nom de domaine). Chemins importés depuis `jsonld.js` (constantes `*_PATH`, pas de chaîne en dur). Même style que la liste « Nos autres zones » juste en dessous. Aucun texte de Q/R touché → FAQPage/JSON-LD inchangés.
- Résultat (script) : chacun des 3 guides passe de 0 à **6 liens contextuels** (les 6 pages villes, Haute-Savoie comprise).
- Vérifs : build OK (23 routes pré-rendues + 404) ; liens présents dans le HTML pré-rendu (crawlers sans JS) ; Playwright iPhone 13 sur `/creation-site-internet-annecy` et `/creation-refonte-site-internet-haute-savoie` : scrollWidth 390 = viewport, 0 erreur JS, 6 liens trouvés (3 guides + footer), capture relue (liste lisible, pas de débordement).
- NE PAS fait : pas de lien ajouté sur l'accueil (sections validées) ; `lastmod` du sitemap et dates visibles NON changés (ajout de liens ≠ mise à jour du contenu) ; pas de ping IndexNow (aucune URL nouvelle) ; llms.txt inchangé (aucune page ajoutée) ; GEO étape 4 : aucun contenu rédactionnel touché, rien à appliquer.

### 2026-11-18 (mercredi) — Page ville « Création de site internet à Thonon-les-Bains » (Chablais)

- Pourquoi : les pages « création site internet + ville » sont le levier principal ; Thonon/Chablais était en attente (item 17). Vérifié ce jour : la SERP « création site internet Thonon-les-Bains » ne contient **que des annuaires, profils Malt, partenaires Infomaniak et pages de formation** (118712, PagesJaunes, maformation, emagister, La Fabrique du Net Annecy…) — aucune page d'agence locale dédiée avec prix + délai. Thonon (~35 000 hab., sous-préfecture) n'avait aucune page sur le site, seulement une mention dans la FAQ Haute-Savoie. Pas de cannibalisation : la page départementale reste générique.
- Distance vérifiée (OSRM, router.project-osrm.org) : Saint-Julien → Thonon = 42,8 km, ~55 min → écrit « environ 45 km et un peu moins d'une heure de route ».
- Fait :
  - `src/data/cities.js` : nouvelle entrée (slug `creation-site-internet-thonon-les-bains`, badge « Thonon-les-Bains · Chablais », date visible 18 novembre 2026), 5 Q/R à réponse directe (ordre conservé : Q2 = prix → bloc inclus/options, Q3 = délai → étapes du process). Angle propre : **activité saisonnière** (lac Léman, Évian, stations du Chablais) → ce que doit faire le site (horaires/périodes visibles, bouton d'appel/réservation mobile, admin pour mettre à jour, langue supplémentaire en option +390 € — prix réel de content.js). Communes du Chablais citées dans l'intro (Évian, Publier, Sciez, Douvaine, vallées d'Abondance et d'Aulps).
  - FAQ Haute-Savoie : « des pages dédiées existent pour … Annemasse **et Thonon-les-Bains** » (texte + JSON-LD, même source) → sitemap lastmod de cette page passé au 2026-11-18 (date visible non changée : retouche mineure).
  - Footer « Près de chez vous » (`content.js`) → lien depuis toutes les pages ; les pages villes/prix/choisir une agence la listent automatiquement (boucle sur `cities`).
  - `index.html` : `areaServed` + City « Thonon-les-Bains ». `public/sitemap.xml` (+1 URL, 18 au total). `public/llms.txt` : ligne Zone + entrée de page.
- Vérifié avant push : build OK (24 routes), HTML pré-rendu avec title/canonical propres, 2 blocs JSON-LD, **les 5 Q/R du FAQPage présentes mot pour mot dans le HTML visible**, `Service.areaServed` = City Thonon-les-Bains. Mobile (iPhone 13, Playwright) : aucun débordement horizontal, aucune erreur JS, H1/badge/H2 lisibles.
- PAS fait : pas de page Évian séparée (même bassin, page mince) ; pas d'exemple client du Chablais (aucun n'existe dans content.js) ; H2 saisonnier non raccourci (long mais formulé comme une vraie question).

### 2026-11-17 (mardi) — Nouvelle page « Site internet pour artisan : quoi mettre, quel prix, quel délai ? » (contenu + GEO)

- Pourquoi : 6 runs techniques d'affilée (11/11 → 16/11), backlog technique vide (redirection www racine vérifiée ce jour). La piste « artisans/PME locales » était en attente depuis le 30/09 (items 15/16). Demande vérifiée par recherche : « création site internet artisan », « site internet artisan prix » → résultats = guides nationaux (La Fabrique du Net, habitatpresto, wisestart, sk-web, ComeUp, Codeur) et annuaires, **aucun acteur local en Haute-Savoie/Genevois**, et aucun ne donne un prix ferme + délai + exemple réel. La home dit déjà « Artisans, commerces, indépendants et PME » : la cible est la bonne. Pas de cannibalisation : les pages prix / pages à prévoir / réseaux sociaux sont génériques, celle-ci est par métier.
- Fait :
  - `src/lib/jsonld.js` : `ARTISAN_SITE_PATH`, `artisanSiteFaqs` (6 Q/R), `buildArtisanSiteJsonLd()` (BreadcrumbList + FAQPage, même modèle que les autres guides).
  - `src/pages/ArtisanSitePage.jsx` (calqué sur `SocialVsSitePage.jsx`, même DA) : H1 « Site internet pour artisan : quoi mettre, quel prix, quel délai ? », date visible « 17 novembre 2026 », 6 H2 en questions avec réponse directe autonome ; sous Q2 une grille de 6 cartes (prestations, zone, photos de chantiers, bouton d'appel, demande de devis, mentions légales) ; sous Q3 un encadré **« Exemple réel » HCE BTP** (image `site-hce.webp` déjà présente, lien hcetp.com, faits issus de content.js uniquement : secteur, Jura & Ain, 2026) ; « Pour aller plus loin » → prix, pages à prévoir, réseaux sociaux, Haute-Savoie ; CTA final.
  - Branchement : `src/App.jsx` (route), `scripts/generate-static-heads.mjs` (title/description/JSON-LD statiques), `scripts/prerender-body.mjs` (corps pré-rendu), footer « Guides » dans `content.js` (→ lien depuis les 22 pages), `public/sitemap.xml` (lastmod 2026-11-17), `public/llms.txt`.
  - Faits studio utilisés (tous dans content.js / Faq.jsx) : 790 € / 1 290 €, options +490/+290/+390 €, SEO avancé et maintenance sur devis, 50/50 par virement, art. 293 B, 5 étapes / 14 jours, SEO local + visibilité IA inclus dans le site sur-mesure, pas de garantie de position.
- Vérifs : build OK (22 routes pré-rendues + 404) ; dist : title, canonical, aucune balise robots, 2 blocs JSON-LD valides ; **les 6 questions ET les 6 réponses du FAQPage se retrouvent mot pour mot dans le texte visible pré-rendu** (script de contrôle) ; Playwright iPhone 13 : scrollWidth 390 sur la page, `/` et `/agence-web-lyon`, 7 H2, 0 erreur JS, lien footer présent ; captures mobiles relues (titre, cartes, encadré HCE lisibles, pas de débordement).
- NE PAS fait : aucune statistique externe (les chiffres des guides concurrents — 500–2 500 €, 15–80 €/mois — viennent de vendeurs, non citables) ; rien sur le coût du domaine/hébergement après la 1re année (inconnu, voir Hypothèses) ; pas de `HowTo` (déjà sur la page prix, éviter le doublon) ; pas de `Service` dédié (même offre que la home) ; **aucun contenu existant modifié** hormis l'ajout d'une ligne au footer (core update en cours jusqu'à ~24/11) ; lastmod des autres pages inchangés (ajout de lien footer ≠ mise à jour de contenu) ; pas de lien depuis la FAQ de l'accueil (section validée).
- Vérifié en prod après déploiement : page en 200 avec son title/canonical, sitemap à 17 URLs, footer à jour ; IndexNow pingé (HTTP 200). Rien à revérifier demain hormis la routine.

### 2026-11-16 (lundi) — Redirection www → apex étendue à la racine (technique)

- Constat : `curl -sI https://www.kotastudio.fr/` → **HTTP 200** (home complète, canonical apex), alors que `www.kotastudio.fr/agence-web-lyon` → 308. La règle du 11/11 (`source: "/:path*"`) ne s'appliquait pas à la racine en prod. C'est justement la page la plus forte (home) qui restait dupliquée sur deux hôtes. Le run du 11/11 et ceux du 12/11 au 15/11 n'avaient testé que des sous-pages → l'erreur n'avait pas été vue.
- Fait : `vercel.json` → règle explicite ajoutée EN TÊTE des redirects : `source: "/"`, même condition `has host = www.kotastudio.fr`, destination `https://kotastudio.fr/`, permanent (308). La règle `/:path*` est conservée pour les sous-pages. L'apex ne matche pas la condition → aucun risque de boucle ni d'effet sur l'apex. JSON validé.
- **À vérifier au prochain run** : `curl -sI https://www.kotastudio.fr/` doit répondre 308 → `https://kotastudio.fr/` ; `https://kotastudio.fr/` doit rester en 200 ; `www…/agence-web-lyon` toujours 308. Si la racine www reste en 200 alors que le déploiement est passé, régler www en « Redirect to kotastudio.fr (308) » dans Vercel > Settings > Domains (Yanis) — c'est la méthode native et la plus sûre.
- NE PAS fait : aucun contenu modifié (core update en cours depuis le 10/11 : ne pas brouiller la lecture ; et le blocage reste l'indexation) ; pas de re-ping IndexNow (aucune URL nouvelle) ; GEO étape 4 non applicable (aucun contenu touché) ; carte Margaux CDR toujours non modifiée (décision Yanis).

### 2026-11-15 (dimanche) — Pages projet vides : noindex automatique + sortie du sitemap (technique)

- Constat (audit du graphe de liens internes sur le HTML pré-rendu de dist/) : les 16 pages accueil/villes/guides/légales reçoivent 20 liens internes chacune (footer), mais les **5 pages `/projets/*` en reçoivent 0** : la grille Réalisations pointe directement vers les sites clients en ligne (Work.jsx) et Sensoria est masquée (`home: false`). Ces 5 pages étaient pourtant dans le sitemap, indexables, et leur corps ne contient que « Bientôt disponible » ×7 + le footer (~250 mots, quasi identiques d'une page à l'autre) : 5 pages minces/orphelines sur 21 URLs soumises (24 %), sur un site que Google n'a pas encore indexé — mauvais signal de qualité au premier crawl, et une IA qui suit le lien `/projets/` depuis llms.txt tombait sur une coquille vide.
- Fait :
  - `src/data/content.js` : helper `isProjectPlaceholder(project)` (vrai tant que `intro` vaut « Bientôt disponible »).
  - `scripts/generate-static-heads.mjs` : option `noindex` dans `writeRoute` → `<meta name="robots" content="noindex, follow" />` injecté après la meta description des pages projet placeholder (erreur bruyante si le motif disparaît du gabarit).
  - `src/pages/ProjectPage.jsx` : même balise posée côté client, retirée en quittant la page (navigation SPA).
  - `public/sitemap.xml` : 5 URLs `/projets/*` retirées (21 → 16 URLs).
  - `public/llms.txt` : section Réalisations → liens directs vers les sites livrés (telandcash.fr, markusimmobilier.fr, hcetp.com, tous en 200 ce jour) au lieu des pages vides ; Margaux CDR sans lien (site injoignable) ; « escape game premium » → « escape game » (aligné sur content.js).
- **Auto-réversible** : dès que Yanis remplit `intro`/`defi`/`approche`/`resultat` d'un projet dans content.js, la page redevient indexable toute seule. **Il faudra alors la remettre dans `public/sitemap.xml`** (avec un lastmod exact) et dans llms.txt, puis pinger IndexNow.
- Vérifs : build OK (21 routes + 404), « [noindex] » sur les 5 projets uniquement ; grep : seules les 5 pages projet + 404.html portent une balise robots ; les 16 URLs du sitemap existent dans dist et aucune n'est noindex ; sitemap XML valide ; Playwright iPhone 13 (serveur local imitant Vercel) : `/projets/hce-btp` noindex, scrollWidth 390, 0 erreur JS ; navigation SPA projet → accueil : balise retirée ; `/` et `/agence-web-lyon` sans balise robots, scrollWidth 390, 0 erreur JS.
- Vérifié en prod après déploiement : sitemap à 16 URLs, `/projets/hce-btp` sert la balise noindex, accueil sans balise robots, `/`, `/agence-web-lyon`, `/combien-coute-un-site-internet`, `/llms.txt` en 200.
- NE PAS fait : aucun lien ajouté vers les pages projet (pousser des pages vides n'a pas de sens) ; pas de suppression des pages (elles restent accessibles, prêtes à être remplies) ; **carte Margaux CDR de l'accueil NON modifiée** (section validée, décision à Yanis) ; pas de re-ping IndexNow (rien de nouveau à indexer — Bing verra le noindex au prochain passage).

### 2026-11-14 (samedi) — JSON-LD de l'entité : WebSite, geo, email, zones servies (données structurées)

- Pourquoi : les 3 derniers runs étaient techniques/contenu ; l'étape 4 demande d'enrichir le ProfessionalService. Le graphe de `index.html` est recopié dans TOUTES les pages pré-rendues (gabarit), donc un enrichissement profite aux 21 URLs. Manques constatés : pas de `geo` (recommandé par Google pour LocalBusiness), pas d'`email` alors qu'il est visible dans le footer, `areaServed` réduit à des codes pays bruts (« FR », « CH », « BE ») alors que les villes servies sont affichées (footer « Près de chez vous », badge « Genève & Haute-Savoie »), et aucun nœud `WebSite` (c'est lui que Google utilise pour le nom de site affiché dans les résultats).
- Fait (uniquement `index.html`, bloc JSON-LD) :
  - nœud `WebSite` (`#website`, name « Kota Studio », inLanguage fr-FR, publisher → `#organisation`) ;
  - `email` = yanisouammou063@gmail.com (identique au footer) ;
  - `geo` GeoCoordinates 46.143138 / 6.077369 = coordonnées BAN du n°13 avenue du docteur Palluel (api-adresse.data.gouv.fr, score 0,76) ;
  - `areaServed` : City Saint-Julien-en-Genevois, Genève, Annemasse, Annecy, Lyon ; AdministrativeArea Haute-Savoie ; Country France, Suisse, Belgique (Belgique conservée : elle était déjà dans l'ancien `BE` et dans llms.txt) ;
  - `knowsLanguage` fr.
- NE PAS fait : `streetAddress` inchangée (voir l'écart BAN dans "Hypothèses à vérifier") ; pas de `foundingDate` (juillet 2021 vient de la fiche Google, pas visible sur le site) ; pas de `founder` (nom de Yanis non affiché) ; pas de `hasMap` ni de `sameAs` vers la fiche Google/Malt/Contra (URLs exactes inconnues, ne pas deviner) ; `openingHours` inchangé (doute déjà signalé le 13/10) ; pas de re-ping IndexNow (aucun contenu visible modifié, sitemap lastmod inchangé).
- Vérifs : build OK (21 routes + 404) ; 40 blocs JSON-LD dans dist, tous du JSON valide ; `#website` présent sur les 21 pages (absent du 404, normal) ; home sur iPhone 13 : scrollWidth 390, h1 intact, 0 erreur JS, graphe à 4 nœuds.
- À valider au prochain run : passer la home dans le Rich Results Test / validator.schema.org si accessible, et vérifier en prod que `#website` est servi.

### 2026-11-13 (vendredi) — Soft 404 → vraie page 404 (technique)

- Constat : `curl https://kotastudio.fr/page-inexistante-test` → **HTTP 200** avec le HTML pré-rendu, le title et le **canonical de l'accueil**. Cause : `vercel.json` réécrivait `/(.*)` vers `/index.html`. Toute URL fautive (faute de frappe dans un lien TikTok, lien cassé externe, URL inventée par un crawler/IA) devenait une copie de l'accueil en 200 : soft 404 au sens de Google, crawl gaspillé sur un site pas encore indexé, et risque qu'une IA cite une URL fantôme.
- Pourquoi c'était sans risque de la retirer : les 21 routes réelles sont toutes pré-rendues en fichiers `dist/<route>/index.html`, et Vercel sert le système de fichiers AVANT les réécritures (prouvé en prod : `/agence-web-annemasse` renvoyait déjà son propre title, pas celui de l'accueil). La réécriture ne servait donc qu'aux URLs inexistantes.
- Fait :
  - `vercel.json` : bloc `rewrites` supprimé (redirection www → apex conservée).
  - `scripts/generate-404.mjs` (ajouté en fin de `npm run build`) : génère `dist/404.html` à partir du gabarit `dist/index.html` → title « Page introuvable | Kota Studio », `robots noindex`, sans canonical, sans OG/Twitter, sans JSON-LD, `#root` vide (React utilise `createRoot`, pas d'hydratation → pas de mismatch). Vercel le sert automatiquement en **HTTP 404**. Le script échoue bruyamment si un motif attendu disparaît du gabarit.
  - `src/App.jsx` : route `*` → `CityPage` (qui affiche déjà « 404 / Page introuvable / Retour à l'accueil » pour un slug inconnu), pour les URLs à plusieurs segments (`/a/b`) qui sinon rendaient une page blanche. `/projets/inconnu` garde son « Projet introuvable ».
- Vérifs avant push : build OK (21 routes + 404.html) ; serveur local imitant Vercel (fichier sinon 404.html en 404) + Playwright iPhone 13 : `/page-inexistante`, `/a/b/c`, `/projets/inconnu` → 404 avec le bon h1, scrollWidth 390, 0 erreur JS ; `/`, `/agence-web-lyon`, `/combien-coute-un-site-internet` inchangés en 200 ; les 21 URLs du sitemap + llms.txt, robots, sitemap, clé IndexNow, og image, manifest → 27/27 en 200 ; tous les liens internes `to=`/`href=` du code pointent vers un fichier existant.
- Vérifs en prod après déploiement : URL inconnue → **404** (title « Page introuvable », noindex) ; 27/27 URLs légitimes (dont `/?utm_source=tiktok` et `/agence-web-lyon/` avec slash final) en **200** ; `/agence-web-annemasse` garde son title et canonical ; `www.kotastudio.fr/x` → 308.
- Si une future page est ajoutée SANS être pré-rendue (absente de la liste de `generate-static-heads.mjs`/`prerender-body.mjs`), elle renverra 404 en prod : **toute nouvelle route doit être ajoutée au pré-rendu** (c'était déjà le cas de toutes les pages SEO).
- NE PAS fait : pas de re-ping IndexNow (aucune URL de contenu modifiée) ; pas de nouvelle page (blocage = indexation) ; pas de date « Dernière mise à jour » touchée.

### 2026-11-12 (jeudi) — Incohérence « processus en 6 étapes » + `<lastmod>` du sitemap

- Constat 1 (bug de contenu, jamais relevé) : depuis la refonte du 07/10, `content.js > process` compte **5 étapes** (Jour 1, Jour 2, Jours 3 à 6, Jours 7 à 13, Jour 14), mais 7 réponses de FAQ disaient encore « processus cadré en **6** étapes (détaillé ci-dessous) » : `cities.js` (Saint-Julien, Annecy, Annemasse, Lyon ×2, Haute-Savoie) et `jsonld.js > pricingGuideFaqs` (page prix). Le texte contredisait la liste affichée juste en dessous, dans le HTML visible ET dans le JSON-LD FAQPage — exactement le genre de passage qu'une IA extrait isolément. Corrigé en « 5 étapes » (sed ciblé, 0 occurrence restante dans src/public/scripts/dist). FAQ visible et JSON-LD partagent la même source → toujours identiques.
- Constat 2 : `public/sitemap.xml` n'avait aucun `<lastmod>` (seulement changefreq/priority, ignorés par Google). Ajouté sur les 21 URLs, **égal à la date « Dernière mise à jour » visible** de chaque page (villes/guides : date de création de leur contenu ; home, pages projet, pages légales : 2026-10-07, refonte + `legal.updatedAt`). Google n'utilise lastmod que s'il est « systématiquement exact » : à tenir à jour à chaque vraie modification de contenu (et changer la date visible en même temps).
- Dates visibles NON modifiées : la correction 6→5 est un mot, pas une mise à jour de contenu (consigne : n'actualiser la date que pour une vraie modification).
- Vérifs : build OK (21 routes pré-rendues), « 5 étapes » présent 2× (texte + JSON-LD) dans dist des pages concernées, sitemap XML valide ; rendu iPhone 13 sur /creation-site-internet-annecy et /combien-coute-un-site-internet : texte correct, scrollWidth 390 (pas de débordement), 0 erreur JS.
- Déploiement vérifié en prod (sitemap avec 21 lastmod, /agence-web-lyon affiche « 5 étapes », home 200). IndexNow : POST des 6 URLs modifiées → HTTP 200 (accepté).
- NE PAS fait : pas de nouvelle page (le blocage reste l'indexation) ; pas de `dateModified` dans le JSON-LD (gain marginal, aurait touché toutes les fonctions de jsonld.js) ; pas de retouche des pages projet « Bientôt disponible » (contenu à fournir par Yanis).
- Piste pour un prochain run : la refonte du 07/10 a pu laisser d'autres affirmations périmées dans les pages de fond (ex. technos citées, étapes, « Jour 7 ») — faire un audit « pages de fond vs content.js actuel », page par page.

### 2026-11-11 (mercredi) — Redirection permanente www → apex (technique)

- Constat : `curl -sI https://www.kotastudio.fr/` → HTTP 200 (Vercel, CNAME cname.vercel-dns.com), même HTML que l'apex, idem sur `/agence-web-lyon`. Le canonical pointe bien vers `https://kotastudio.fr/...`, mais Google devait choisir entre deux hôtes (signaux de liens dilués, budget de crawl gaspillé sur un site pas encore indexé). `http://` redirigeait déjà en 308 vers l'apex, pas le www.
- Fait : `vercel.json` → bloc `redirects` avec condition `has: host = www.kotastudio.fr`, destination `https://kotastudio.fr/:path*`, `permanent: true` (308). Placé avant `rewrites` (Vercel applique les redirects avant les rewrites de toute façon). L'apex ne correspond pas à la condition → pas de boucle possible. Rewrite SPA inchangée (simple reformatage JSON).
- À vérifier au prochain run : `curl -sI https://www.kotastudio.fr/agence-web-lyon` doit répondre 308 avec `location: https://kotastudio.fr/agence-web-lyon` ; l'apex doit rester en 200. Si l'apex casse, revert immédiat de `vercel.json`.
- NE PAS fait : aucun contenu ajouté (le blocage reste l'indexation, pas l'on-page — même raisonnement que les runs précédents) ; pas de re-ping IndexNow (aucune URL nouvelle) ; pas de recherche de nouvelle requête.
- Note : dans Vercel (Settings > Domains), Yanis peut aussi régler www en « Redirect to kotastudio.fr » — équivalent, la règle du fichier suffit.

### 2026-10-13 (mardi) — Run de mesure, aucun changement de code

- Décision : ne rien modifier. Le blocage est l'indexation (Search Console / DNS OVH), pas le contenu. Risque de casser > gain.
- Non fait volontairement : changer `openingHours` de la home (9h-18h lun-ven) alors que la fiche Google dit « sur rendez-vous » — origine inconnue, en doute donc on ne touche pas (déjà signalé le 10-08). Pas de nouvelle page Genève (positionnement freelance/agence toujours non tranché ; les résultats Genève sont des freelances Malt à 300-650 €/jour, donc le ton freelance est bien la demande réelle).
- Yanis doit : (1) poser le TXT DNS Search Console chez OVH puis demander l'indexation des 21 URLs ; (2) confirmer les horaires réels vs « sur rendez-vous » ; (3) trancher freelance vs agence pour Genève.
- Prochain run (mercredi) : si Search Console toujours muet, refaire mesure légère ; sinon traiter les données Search Console disponibles.

### 2026-10-08 (jeudi, pas de recherche du lundi) — Liaison JSON-LD des pages vers l'entité Kota Studio

- Mesure : prod OK (home, sitemap 21 URLs, robots, llms.txt, pages ville/prix avec title+canonical+2 JSON-LD ; un curl vide transitoire = proxy). Positions : **kotastudio.fr absent** sur "création site internet Saint-Julien-en-Genevois" (annuaires, Genevois Informatique, Aladom), "agence web Annemasse" (Éponyme Web, Clickalpe…), "création site vitrine Haute-Savoie" (Siclem, Youmeweb, WEB DEV) ; `site:` ne renvoie rien (probablement non fiable via cet outil). Autres requêtes non relancées. Blocage inchangé : indexation / Search Console (TXT DNS OVH à poser).
- Chantier : dans `src/lib/jsonld.js`, le `provider` des Service des pages villes et le `creator` des pages projet pointent maintenant vers `https://kotastudio.fr/#organisation` (le ProfessionalService complet de la home : adresse, tel, horaires). Avant, ces blocs étaient des entités isolées sans adresse. Build OK, vérifié dans dist.
- Pas fait : refonte du contenu des pages (rien d'autre à corriger vérifié). 
- À vérifier par Yanis : horaires 9h-18h lun-ven dans le JSON-LD de la home (openingHours) — origine non documentée dans le journal ; à confirmer vs fiche Google ("sur rendez-vous").
- Prochain run : nouvelle requête réelle non couverte, ou page Genève si Yanis clarifie freelance/agence.


### 2026-10-06 — Maillage contextuel vers la page "Site internet ou réseaux sociaux"

- Pourquoi : reste noté le 10-05 ; la nouvelle page n'était liée que depuis le footer. Pas de nouvelle page ajoutée : les 20 pages ne sont pas indexées, l'ajout de volume n'est pas le levier.
- Fait : lien dans le bloc "Prêt à passer à l'étape suivante" de `SitePagesGuidePage.jsx` vers `/site-internet-ou-reseaux-sociaux` ; lien dans "Pour aller plus loin" de `SocialVsSitePage.jsx` vers `/apparaitre-dans-chatgpt-et-ia-site-local`. Build OK (20 routes pré-rendues), liens vérifiés dans le HTML statique.
- Non fait : aucun texte, JSON-LD ni CSS modifié ; pas de test visuel mobile (liens dans une liste verticale existante). Genève toujours bloquée.
- Reste : Yanis doit demander l'indexation des URLs dans Google Search Console (aucun accès ici) ; c'est la vraie priorité.

### 2026-10-05 — Page "Site internet ou réseaux sociaux : faut-il les deux ?"

- Pourquoi : angle jamais couvert, collé à l'audience réelle (trafic TikTok) ; demande vérifiée par recherche (résultats = blogs génériques de prestataires hors zone). Alternance : dernier chantier = maillage, celui-ci = nouvelle page de fond.
- Fait : `SocialVsSitePage.jsx` (gabarit de DomainOwnershipPage), 5 Q/R en tête de réponse dans `jsonld.js` (`socialVsSiteFaqs`, FAQPage + BreadcrumbList identiques au texte visible), route App, pré-rendu head + body, sitemap, llms.txt, lien footer. Build OK, HTML statique vérifié (canonical, FAQPage, texte, lien footer).
- Prix 790 €/1 290 € et 14 jours repris de `content.js`. Aucune statistique externe, aucun avis, aucune promesse de position.
- Pas fait : lien depuis les pages villes/guides (autre que footer) ; pas de chiffres sur les réseaux (non sourcés).
- Reste : maillage contextuel vers cette page depuis `/quelles-pages-pour-un-site-vitrine` ; Genève toujours bloquée.


### 2026-10-04 — Maillage interne entre pages villes/zones

- Choix : `site:` ne montre que l'accueil ; les pages villes ne liaient que vers l'accueil et
  la page prix (pas entre elles). Levier technique sans risque de contenu.
- Fait : bloc "Nos autres zones d'intervention" dans `CityPage.jsx` (liens générés depuis
  `cities.js`, h1 comme ancre, liste verticale donc OK mobile, aucun CSS nouveau). Build OK,
  19 routes pré-rendues, liens présents dans le HTML statique.
- Non fait : pas de modif de contenu rédigé ni de JSON-LD. Non testé visuellement sur mobile.
- Piste : pour l'indexation, Yanis doit demander l'indexation des URLs dans Google Search
  Console (je n'y ai pas accès) et vérifier le rapport "Pages".

### 2026-10-02 — Page "Qui est propriétaire de mon site et de mon nom de domaine ?"

- Choix : requête de confiance réelle des prospects, non couverte (grep `content.js`/pages :
  aucune page sur domaine/hébergement/droits) ; alternance après la page GEO.
- Fait : `DomainOwnershipPage.jsx` (gabarit SitePagesGuidePage, aucun CSS nouveau, grilles
  `grid-cols-1 sm:grid-cols-2`), `domainOwnershipFaqs` + `buildDomainOwnershipJsonLd`
  (BreadcrumbList + FAQPage = 5 Q/R visibles), route, footer, sitemap, llms.txt, pré-rendu
  head + body. Build OK, 19 routes, HTML statique vérifié. Mise à jour affichée : 2 octobre 2026.
- Sources (consultées 2026-10-02) : Afnic, Charte de nommage et Guide pratique du titulaire
  (.fr, titulaire identifié et joignable) ; Code de la propriété intellectuelle art. L131-3
  (cession des droits d'auteur mentionnée distinctement). Le second est de mémoire juridique
  générale, non re-fetché : à faire relire si doute.
- Non fait : AUCUNE pratique contractuelle de Kota Studio affirmée (titulaire du domaine,
  hébergement client, cession des droits : non fournis). Non testé visuellement sur mobile
  (gabarit copié).

### 2026-10-01 — Page GEO "Comment apparaître dans ChatGPT et les IA quand on a un site local ?"

- Choix : angle GEO (volet jamais traité en page dédiée), requête en hausse chez les
  prospects ; après contenus/prix/pages, alternance vers un sujet à données propres vérifiables.
- Fait : `AiVisibilityPage.jsx` (5 Q/R visibles = FAQPage JSON-LD via `aiVisibilityFaqs`,
  BreadcrumbList), route, footer, sitemap, llms.txt, pré-rendu (head + body). Build OK, HTML
  statique vérifié (h2 + FAQPage présents). Mise à jour affichée : 1er octobre 2026.
- Sources citées (consultées 2026-10-01) : Google Search Central "AI features" (màj
  10/12/2025 : aucune exigence/markup/fichier spécial pour les AI Overviews) ; OpenAI
  "Overview of OpenAI Crawlers" (OAI-SearchBot pour la recherche ChatGPT, GPTBot = entraînement,
  ~24 h pour prise en compte du robots.txt).
- Faits propres au studio : uniquement vérifiables dans le dépôt (robots.txt Allow, sitemap,
  llms.txt, FAQ+JSON-LD, pré-rendu). Aucune promesse de citation, aucun chiffre inventé.
- Non fait : pas d'affirmation que llms.txt aide (Google dit non nécessaire) ; pas de claim
  sur ce que reçoivent les sites clients ; non testé visuellement sur mobile (gabarit copié de
  SitePagesGuidePage, aucun CSS nouveau) — à contrôler par Yanis.
- Pistes suivantes : artisans/PME locales, créateurs TikTok (vérifier la demande d'abord).


### 2026-09-30 — Nouvelle page de fond "Quelles pages pour un site vitrine ?"

- **Pourquoi :** requête réelle ("quelles pages pour un site vitrine", "combien de
  pages") non couverte ; angle distinct de la page prix (landing vs site déjà
  traité là en une FAQ, ici on traite la structure/arborescence).
- **Fait :** `src/pages/SitePagesGuidePage.jsx` (gabarit CustomVsCmsPage), route
  `App.jsx`, `sitePagesFaqs` + `buildSitePagesJsonLd` (BreadcrumbList + FAQPage, 5 Q/R
  identiques au texte visible) dans `jsonld.js`, pré-rendu head et corps, sitemap,
  llms.txt, lien footer. "Dernière mise à jour : 30 septembre 2026". `npm run build`
  OK, 17 routes pré-rendues, FAQPage présent dans le HTML statique. Grilles
  `grid-cols-1 sm:grid-cols-2` (mobile d'abord), non testé visuellement en navigateur.
- **Sources des chiffres :** uniquement `content.js` (790 €/1 290 €, 14 jours,
  arborescence définie en phase stratégie, révisions illimitées). Aucun prix ni
  statistique concurrent. Mentions légales obligatoires = règle générale française.
- **Non fait :** aucune affirmation sur l'ajout de pages via l'espace admin (non
  confirmé) ; aucun nombre de pages "inclus" (non fourni).

### 2026-09-29 — Nouvelle page de fond "Site sur-mesure ou WordPress / Wix : que choisir ?"

- **Fait :** `src/pages/CustomVsCmsPage.jsx` (gabarit de RefonteSignsPage), route
  dans `App.jsx` (avant le catch-all `/:citySlug`), `customVsCmsFaqs` +
  `buildCustomVsCmsJsonLd` (BreadcrumbList + FAQPage, 5 Q/R identiques au texte
  affiché) dans `jsonld.js`, pré-rendu head (`generate-static-heads.mjs`) et corps
  (`prerender-body.mjs`), sitemap, llms.txt, lien dans le footer (`content.js`).
  "Dernière mise à jour : 29 septembre 2026". `npm run build` OK, 16 routes
  pré-rendues, JSON-LD présent dans le HTML statique.
- **Sources des chiffres :** uniquement `content.js` (prix 790 €/1 290 €, 14 jours,
  espace admin inclus, promesse SEO). Aucun prix ni statistique concurrent cité.
- **Volontairement non fait :** pas de prix Wix/WordPress (non sourcés), pas de
  claim "on n'utilise jamais WordPress" ni sur la stack exacte (le process cite
  Figma/Webflow/Framer tandis que l'offre dit "100 % codé sur-mesure" — ambigu,
  voir Hypothèses). Pas de vérification visuelle mobile en navigateur : le gabarit
  et les classes Tailwind sont ceux de la page "quand refaire" déjà en prod.
- **Reste :** vérifier en prod après déploiement (200, HTML pré-rendu).

### 2026-09-27 — Nouvelle page de fond "Quand refaire son site internet ?"

**Pourquoi ce chantier :** suite de l'item 12 de "Chantiers en attente"
(trouver une nouvelle requête réelle non couverte pour la prochaine page de
contenu, backlog vide depuis le 09-25). Deux requêtes évaluées :
- "comment se passe un projet de création de site internet" — **écartée** :
  déjà couverte quasi mot pour mot par le `HowTo` existant sur la page prix
  (`buildPricingGuideJsonLd`, basé sur `process.steps` — "Comment se
  déroule un projet de création de site avec Kota Studio"). Une page
  dédiée aurait cannibalisé ce contenu.
- "quand refaire son site internet" / "quels sont les signes qu'une
  refonte est nécessaire" — **retenue**, après double vérification :
  recherche web confirmant une vraie demande non couverte par Kota Studio
  (plusieurs agences publient déjà ce type de guide), et lecture de
  `src/data/cities.js` (page Haute-Savoie) confirmant que cette page ne
  duplique pas le contenu existant : la page Haute-Savoie répond déjà à
  "combien coûte/combien de temps pour une refonte" et "différence
  création vs refonte" pour la requête locale "refonte site internet
  Haute-Savoie" (sur laquelle Wiizup publie 2 guides concurrents, observé
  depuis le 09-24) ; la nouvelle page répond à la question **en amont** —
  "ai-je seulement besoin d'une refonte ?" — avant qu'un prospect ne
  cherche un prestataire. Intention de recherche différente, angle GEO
  différent, aucun chevauchement de FAQ.

**Ce qui a été fait :**
- Nouvelle page `/quand-refaire-son-site-internet`
  (`src/pages/RefonteSignsPage.jsx`, calquée sur
  `ChooseAgencyGuidePage.jsx`/`PricingGuidePage.jsx`) avec 5 questions au
  format GEO (réponse directe en 2-3 phrases en tête de chaque H2,
  développement ensuite) :
  1. Faut-il refaire son site internet ? (repère : signe isolé vs signes
     cumulés)
  2. Quels sont les signes qu'une refonte est nécessaire ? (checklist de 6
     signes : mobile, vitesse, design daté, contenu impossible à modifier
     soi-même, activité qui a changé, prospects qui hésitent)
  3. Refonte complète ou simple mise à jour : comment choisir ? (2 cartes
     comparatives)
  4. Comment se passe une refonte chez Kota Studio ? (prix/délai réels
     réutilisés — `offer.plans[1].price`, "14 jours" — **reformulés
     brièvement, pas copiés mot pour mot**, avec lien vers la page
     Haute-Savoie pour le détail complet, pour éviter tout contenu quasi
     dupliqué entre les deux pages)
  5. Perdre son référencement en changeant de site, un vrai risque ?
     (reprend mot pour mot `promises.items[3].text`, même pattern que
     `agencyGuideFaqs[3]` — jamais de promesse de résultat inventée)
- `src/lib/jsonld.js` : `REFONTE_SIGNS_PATH`, `refonteSignsFaqs` (source de
  vérité unique, partagée affichage + JSON-LD + pré-rendu statique, même
  pattern que `pricingGuideFaqs`/`agencyGuideFaqs`), `buildRefonteSignsJsonLd()`
  → `BreadcrumbList` + `FAQPage` (pas de `HowTo` : ce n'est pas un contenu
  procédural, contrairement à la page prix — schema choisi pour coller
  exactement à la nature du contenu, pas posé par réflexe).
- `scripts/generate-static-heads.mjs` + `scripts/prerender-body.mjs` :
  route ajoutée aux deux scripts (tête statique + JSON-LD pré-rendu, corps
  de page pré-rendu) — même mécanique que les guides existants.
- `src/App.jsx` : route `/quand-refaire-son-site-internet`.
- Maillage interne : section dédiée sur la nouvelle page vers la page
  Haute-Savoie et le guide prix ; lien ajouté dans `content.js >
  footer.columns` (colonne "Services"), donc visible sur **toutes** les
  pages du site immédiatement (contrairement à un lien placé sur une seule
  page source).
- `public/sitemap.xml` (+1 URL, priorité 0.8 comme les autres guides) et
  `public/llms.txt` (+1 ligne) mis à jour.
- Vérification avant push : `npm run build` complet (vite build +
  generate-static-heads + prerender-body) sans erreur ni warning nouveau ;
  JSON-LD statique extrait et comparé caractère pour caractère au texte
  affiché (`refonteSignsFaqs` — aucun écart, y compris la citation
  `promises.items[3].text`) ; capture d'écran mobile (390px, via Chromium
  pré-installé + `playwright-core` installé temporairement en `--no-save`,
  jamais commité) après scroll complet pour déclencher les animations
  `reveal` (GSAP/ScrollTrigger) — les 5 questions, la checklist, les cartes
  comparatives, les pastilles prix/délai, l'encart SEO, le maillage interne
  et le footer s'affichent correctement ; comparé à une capture identique
  de la page agence existante pour confirmer que le rendu "vide" avant
  scroll est le comportement normal du site (animation au scroll), pas une
  régression introduite par cette page.
- Poussé directement sur `main` (`a96cfa3`), déploiement Vercel vérifié en
  prod : `/quand-refaire-son-site-internet` → 200, JSON-LD pré-rendu
  présent et identique au texte visible, `sitemap.xml`/`llms.txt` à jour en
  prod, lien footer visible sur la page Haute-Savoie (testé en `curl`).

**Ce qui reste :**
- Le backlog de pages "requête + contenu" non bloquées est de nouveau vide
  après ce chantier — recherche ciblée à refaire au prochain run de
  contenu (même méthode que le 09-24/09-27, voir "Chantiers en attente").
- Genève reste la seule page géographique bloquée (positionnement
  freelance vs agence à clarifier, voir "Hypothèses à vérifier").

### 2026-09-25 — Données structurées manquantes sur les 4 pages projet (portfolio)

**Pourquoi ce chantier :** en cherchant un chantier "renforcer le maillage
interne" (soupçon initial, invalidé — voir "État des lieux" du 09-25 et
"Erreurs commises et corrigées"), audit systématique de chaque type de page
pour trouver un vrai trou technique. Trouvé : `ProjectPage.jsx` (4 pages
portfolio : Tel & Cash, Markus Immobilier, Sensoria, Margaux CDR) n'avait
aucune donnée structurée, ni client ni pré-rendue — le seul type de page du
site dans ce cas. Un vrai signal manquant côté GEO/SEO (aucun moyen pour un
crawler, avec ou sans JS, de comprendre que ces pages décrivent des
réalisations réelles de l'agence) et côté "chantier technique découvert à
l'étape 2" listé en étape 3 des instructions de cette routine.

**Ce qui a été fait :**
- `src/lib/jsonld.js` : nouvelle fonction pure `buildProjectJsonLd(project)`
  (même pattern que `buildCityJsonLd`/`buildPricingGuideJsonLd`/
  `buildAgencyGuideJsonLd` — une seule source de vérité partagée entre le
  client et le pré-rendu statique, leçon du 09-17). Produit un `@graph` avec :
  - `BreadcrumbList` (Accueil > Réalisations > nom du projet) ;
  - `CreativeWork` (name, description, url, image, dateCreated, genre,
    creator) — **uniquement des champs déjà affichés sur la page**
    (`project.name`, `project.sector`, `project.badge`, `project.year`,
    `project.cover`), jamais de champ inventé. Pas de `url` externe vers le
    site du client (`project.liveUrl` vaut `"#"` pour les 4 projets
    actuellement, un placeholder — publier ce lien dans le schema aurait été
    trompeur).
- `src/pages/ProjectPage.jsx` : ajout d'un `useEffect` d'injection JSON-LD
  identique au pattern `CityPage.jsx` (retire tout `[data-page-schema]`
  existant avant d'ajouter le sien). Ajout aussi d'un fil d'Ariane visible
  ("Accueil / Réalisations / <nom du projet>") au-dessus du hero, absent
  jusqu'ici sur ce type de page (les pages villes/guides en ont un depuis
  leur création) — nécessaire pour que le `BreadcrumbList` corresponde à un
  élément réellement visible, même règle de correspondance que pour
  `FAQPage`.
- `scripts/generate-static-heads.mjs` : les 4 routes `/projets/:slug`
  passent maintenant `schemaId`/`jsonLd` à `writeRoute` (import de
  `buildProjectJsonLd`) — jusqu'ici seul title/description étaient générés
  pour ce type de page, jamais de JSON-LD statique.

**Vérifié avant de pousser :**
- `npm install` (node_modules absent en début de session, comme
  systématiquement documenté) puis `npm run build` complet (Vite + les 2
  scripts de post-build) : les 4 routes projet affichent bien "(+ JSON-LD)"
  dans la sortie du script, alors qu'avant ce chantier elles n'affichaireint
  que le titre.
- JSON-LD extrait et parsé programmatiquement depuis
  `dist/projets/tel-and-cash/index.html` : structure valide, tous les champs
  correspondent exactement au contenu affiché (nom, secteur, année, image).
- Texte du fil d'Ariane pré-rendu vérifié dans le HTML brut (`grep` sur
  `dist/projets/tel-and-cash/index.html`) : "Accueil / Réalisations /
  Tel & Cash", mot pour mot identique aux `name` du `BreadcrumbList`.
- Rendu mobile vérifié avec Playwright (Chromium préinstallé de
  l'environnement de session, technique du 09-10 réutilisée) : capture
  d'écran à 390×844 sur `/projets/tel-and-cash` — fil d'Ariane bien visible,
  compact, ne casse rien de la mise en page existante (badges, titre, bouton
  CTA, capture du site inchangés).
- `git status` après le build : seuls `scripts/generate-static-heads.mjs`,
  `src/lib/jsonld.js` et `src/pages/ProjectPage.jsx` modifiés (3 fichiers,
  66 lignes ajoutées, 0 supprimée) — `dist/`/`dist-server/` bien ignorés par
  `.gitignore`, rien d'accidentel dans le commit.

**Ce qui reste :** les 4 pages projet restent par ailleurs largement
"Bientôt disponible" (défi/approche/résultat/recette, `liveUrl`) — bloqué
sur du contenu réel que seul Yanis peut fournir (déjà noté sous "Hypothèses
à vérifier", aucun changement de statut sur ce point aujourd'hui). Une fois
ce contenu fourni, le `CreativeWork` pourra être enrichi (`about`, un
`review`/`aggregateRating` uniquement si un vrai avis existe un jour — jamais
inventé).

### 2026-09-24 — Nouvelle page de fond "Comment choisir une agence de création de site internet ?"

**Pourquoi ce chantier :** tous les items non bloqués de "Chantiers en
attente" étaient épuisés (Genève, pages projet, témoignages et la 6e
question prix sont bloqués sur Yanis ; item 10, le refactor JSON-LD de la
home, est mineur et non prioritaire). L'item 9 demandait une vraie recherche
avant de forcer une nouvelle page plutôt que de piocher dans la liste
initiale du 09-07 — fait aujourd'hui (voir "État des lieux") : "comment
choisir une agence web" est une requête réelle, à forte intention, non
couverte sur le site, et c'est explicitement l'exemple de question GEO cité
dans les instructions de cette routine (formulation naturelle qu'un
prospect poserait à voix haute à ChatGPT/Perplexity). Aucun concurrent
trouvé en recherche ne répond avec des faits concrets et vérifiables (que
des blogs SEO génériques) — angle différenciant réel pour Kota Studio, qui
peut répondre avec des données déjà publiées ailleurs sur le site (prix,
délai, promesse SEO) plutôt qu'avec des conseils génériques.

**Fait précisément :**
- `src/lib/jsonld.js` : nouvelle constante `AGENCY_GUIDE_PATH`, nouveau
  tableau `agencyGuideFaqs` (5 questions/réponses) et nouvelle fonction pure
  `buildAgencyGuideJsonLd()` (`BreadcrumbList` + `FAQPage`), même pattern que
  `pricingGuideFaqs`/`buildPricingGuideJsonLd`. La réponse à la question
  "signaux d'alerte" cite **mot pour mot** `promises.items[3].text` (la
  promesse SEO déjà publiée sur la home) via template literal plutôt que de
  la reformuler à la main, pour qu'un futur changement de cette promesse se
  répercute automatiquement ici sans risque de divergence.
- `src/pages/ChooseAgencyGuidePage.jsx` (nouveau) : page statique (pas de
  paramètre d'URL), route fixe `/comment-choisir-une-agence-web`, même
  architecture que `PricingGuidePage.jsx` (title/description/canonical +
  JSON-LD injectés en `useEffect`, nettoyage du `<script data-page-schema>`
  précédent avant d'ajouter le sien). Contenu 100% factuel :
  - Q1 (comment choisir) : 4 critères génériques (prix clair, délai précisé,
    interlocuteur unique, accompagnement après livraison) — conseils
    valables pour n'importe quelle agence, pas une affirmation sur Kota
    Studio spécifiquement.
  - Q2 (agence/freelance/plateforme) : comparatif honnête à 3 colonnes, sans
    dénigrer aucune catégorie.
  - Q3 (proximité géographique) : reprend le fait déjà publié sur les pages
    villes (pas de bureau à Annecy/Annemasse/Lyon, suivi en visio) + bloc de
    maillage interne vers les 5 pages villes existantes (composant identique
    à celui de `PricingGuidePage.jsx`, généré depuis `cities.js`).
  - Q4 (signaux d'alerte) : 3 signaux génériques + encart mettant en avant la
    promesse SEO exacte de `content.js > promises.items[3]`.
  - Q5 (questions à poser) : checklist numérotée de 5 questions, pensée pour
    qu'un prospect puisse la reprendre telle quelle face à n'importe quelle
    agence (pas seulement Kota Studio) — sert l'objectif "un prospect n'a
    plus besoin d'appeler pour évaluer une offre", y compris face à un
    concurrent.
  - Bloc de maillage vers `/combien-coute-un-site-internet` (chiffres
    précis) et CTA final identique au pattern des autres pages de fond.
- `src/App.jsx` : route `/comment-choisir-une-agence-web` ajoutée avant le
  catch-all `/:citySlug`.
- `scripts/generate-static-heads.mjs` et `scripts/prerender-body.mjs` :
  nouvelle route enregistrée dans les deux scripts (contrairement aux pages
  villes, cette page n'est pas pilotée par une boucle sur `cities.js` —
  même traitement manuel que `/combien-coute-un-site-internet`).
- `src/data/content.js` : lien "Comment choisir une agence web ?" ajouté au
  footer, colonne Services.
- `public/sitemap.xml` et `public/llms.txt` : nouvelle page ajoutée.

**Contrôle qualité fait avant de pousser :**
- `npm install` (node_modules absent au démarrage de cette session, comme
  systématiquement) puis `npm run build` : les 3 étapes s'enchaînent sans
  erreur, `/comment-choisir-une-agence-web` listé avec "(+ JSON-LD)" dans les
  deux scripts de post-traitement, 19 455 caractères de HTML injectés par le
  prerendering du corps de page.
- Script Python sur `dist/comment-choisir-une-agence-web/index.html` : JSON-LD
  extrait et parsé sans erreur, `BreadcrumbList` à 2 niveaux, les 5
  questions/réponses du `FAQPage` retrouvées mot pour mot dans le HTML
  pré-rendu (donc dans le texte réellement visible sans JS, pas seulement
  dans le schema).
- Playwright (Chromium préinstallé, symlink `node_modules/playwright`,
  technique documentée le 09-10), `serve dist` en local, viewport mobile
  390×844 : H1 correct, **0 écart** entre le `FAQPage` JSON-LD et le texte
  visible du DOM après scroll (script automatique), exactement 1 `<script
  data-page-schema>` sur la page. Navigation SPA testée par clic
  programmatique vers une page ville (Annecy) puis retour : toujours
  exactement 1 schema à chaque étape, jamais de doublon ni de schema
  obsolète laissé derrière. Lien footer vers la nouvelle page vérifié
  présent sur la home. 0 `pageerror`/`console.error` applicatif (seules
  erreurs : polices/Iconify bloquées par le réseau du bac à sable, comme
  tous les runs précédents, et le 404 `/vite.svg` pré-existant).
- Captures d'écran mobile par palier de scroll : mise en page crème/encre/or
  intacte sur toute la page (intro, 4 critères, comparatif 3 colonnes,
  maillage villes, signaux d'alerte + encart promesse SEO, checklist
  numérotée, maillage guide prix, CTA final, footer avec le nouveau lien).
  Aucune des 9 sections de la home ni le slider avant/après touchés (ce
  chantier n'ajoute qu'une page, ne modifie aucun composant partagé sauf
  l'ajout d'une route et d'un lien footer).
- `git diff --stat` avant commit : exactement les 8 fichiers attendus
  (`jsonld.js`, `ChooseAgencyGuidePage.jsx` nouveau, `App.jsx`,
  `generate-static-heads.mjs`, `prerender-body.mjs`, `content.js`,
  `sitemap.xml`, `llms.txt`).
- Après déploiement sur `main` (push direct), revérifié en production avec
  `curl` : title/canonical corrects, `data-page-schema="agency-guide"`
  présent, texte de la réponse Q1 présent dans le HTML brut (sans JS),
  `sitemap.xml` et `llms.txt` à jour, lien footer présent sur la home,
  homepage inchangée (`hasOfferCatalog` toujours présent).

**Commit :** `22318bc` — poussé sur `main`, déployé et vérifié en prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de node `HowTo` sur cette page (contrairement à la page prix) : le
  contenu n'est pas procédural (pas une suite d'étapes chronologiques), un
  `HowTo` aurait été un type de schema mal choisi pour ce contenu.
- Pas d'affirmation sur la politique de propriété du site après livraison
  (le prospect reste-t-il propriétaire du code une fois payé ?) dans la
  checklist Q5 : cette information n'existe nulle part dans `content.js` ni
  ailleurs sur le site. La question est posée de façon générique ("que se
  passe-t-il après la mise en ligne") sans affirmer de réponse pour Kota
  Studio spécifiquement — conforme à la règle "n'invente jamais".
- Pas de chiffres sur le nombre de clients/projets réalisés ou l'ancienneté
  du studio dans le comparatif agence/freelance/plateforme : aucune donnée
  de ce type n'est publiée ailleurs sur le site, le comparatif reste
  volontairement générique sur ce point.

**Ce qui reste, et pourquoi :**
- Genève reste bloqué sur la clarification de positionnement (freelance vs
  agence, voir "Hypothèses à vérifier") — inchangé.
- Item 10 (JSON-LD home recalculé via `jsonld.js`) toujours pas fait, non
  prioritaire.
- Item 9 partiellement traité : une requête réelle non couverte a été
  trouvée et une page créée pour la combler. D'autres requêtes du même type
  ("combien de temps pour créer un site internet", déjà largement répondue
  par la page prix existante — pas de doublon créé) pourront être
  recherchées lors d'un prochain run sans nouvelle page ville disponible.

---

### 2026-09-22 — Audit `llms.txt` vs `content.js`/`cities.js` + sync email de contact

**Pourquoi ce chantier :** priorité n°7 de "Chantiers en attente" depuis le
09-17, jamais fait faute de temps disponible (les pages villes/régionale
prenaient la priorité). Le 09-16, deux affirmations non sourcées avaient
déjà été trouvées et retirées de `llms.txt` (localisations clients) — sans
audit complet, rien ne garantissait qu'il n'y en avait pas d'autres. `llms.txt`
est justement le fichier pensé pour être une source fiable pour les
crawlers IA (GPTBot, PerplexityBot, ClaudeBot) : une affirmation non
vérifiable ailleurs sur le site, si elle y reste, peut être citée comme un
fait par une IA.

**Fait précisément :**
- Relu `llms.txt` ligne par ligne contre `content.js` (identité, marquee,
  promesses, offre, projets, contact) et `cities.js` (pages villes/
  régionale) :
  - Tagline (ligne 3), liste des 8 pages et leurs descriptions (distances,
    "Chablais, Faucigny", clientèle transfrontalière France/Suisse) :
    tout correspond exactement au contenu réel de `cities.js` — rien à
    corriger.
  - Section "Réalisations" : **2 des 4 descriptions de projet affirmaient
    des fonctionnalités jamais mentionnées ailleurs sur le site** —
    "Boutique en ligne complète (back-office, SEO, statistiques) construite
    de A à Z" pour Tel & Cash, et "Site vitrine avec estimation immobilière
    en ligne et SEO local" pour Markus Immobilier. `content.js > projects`
    ne contient que le secteur d'activité pour ces 2 projets (pages projet
    encore en "Bientôt disponible"), rien sur ces fonctionnalités précises.
    Ces phrases dataient du tout premier commit SEO (`7216b4e`, avant le
    début de ce journal) — même origine et même catégorie que les
    localisations "Lyon/Villeurbanne"/"Belgique" retirées le 09-16, jamais
    traitées à ce moment-là car le fix du 09-16 ne portait que sur les
    localisations. Sensoria et Margaux CDR, elles, n'avaient qu'une
    description correspondant exactement à leur `sector` — déjà propres.
  - Contact (WhatsApp) : cohérent avec `whatsapp.number`/`legal.company.phone`.
- **Fix :** `public/llms.txt` réduit ces 2 descriptions au seul secteur
  d'activité vérifiable, à l'identique du traitement déjà appliqué à
  Sensoria/Margaux CDR : "E-commerce — smartphones reconditionnés." et
  "Agence immobilière premium.".
- **Trouvaille annexe (même audit, cible différente) :** `legal.company.email`
  était encore un placeholder `"[adresse e-mail de contact]"` alors que
  `hello@kota.studio` est publié en clair dans le footer (`content.js >
  footer.columns`) depuis le tout premier commit du site (`ade68f2`,
  antérieur au suivi SEO) — donc une donnée réelle déjà en ligne, pas une
  invention. Synchronisé dans `legal.company.email`, et l'affichage
  (`MentionsLegales.jsx`, `PolitiqueConfidentialite.jsx`, 4 occurrences)
  passe du surlignage doré `<Ph>` (réservé aux champs encore à compléter) à
  un texte normal, exactement le traitement déjà appliqué à `c.phone`.
  Contribue à la cohérence NAP (le téléphone et maintenant l'email sont
  identiques partout sur le site).
- Build (`npm run build`, Vite + prerendering `<head>` + prerendering corps
  de page) : 0 erreur, 13 routes prérendues. Vérifié dans le HTML généré que
  les 4 occurrences de l'email s'affichent en clair et sans le style de
  surlignage `<Ph>` (`grep` sur `dist/mentions-legales/index.html` et
  `dist/politique-de-confidentialite/index.html`), pendant que les autres
  champs légaux non fournis (nom, adresse, SIRET...) restent bien surlignés.

**Commit :** `ba014bf` — poussé directement sur `main`.

**Ce qui n'a pas été fait aujourd'hui, et pourquoi :**
- Pas de nouvelle page ville/contenu : ce chantier était volontairement un
  audit de fond, pas une page (voir "État des lieux" — alternance
  respectée par le changement d'angle, pas par un contenu supplémentaire).
- Pas de réintégration des fonctionnalités retirées de `llms.txt` (back-
  office/stats pour Tel & Cash, estimation immobilière en ligne/SEO local
  pour Markus Immobilier) : ce sont peut-être des faits réels, mais rien
  sur le site ne les confirme et la règle "n'invente jamais" s'applique
  aussi à ce qui existait avant le suivi SEO. Noté sous "Hypothèses à
  vérifier" pour que Yanis confirme — si c'est exact, ça pourra aussi
  enrichir les pages projet (`defi`/`approche`/`resultat`) qui sont encore
  en "Bientôt disponible".
- Pas de remplissage des placeholders légaux restants (adresse, SIRET,
  forme juridique, TVA, directeur de publication) : contrairement à
  l'email, aucune de ces valeurs n'est publiée ailleurs sur le site pour
  être "synchronisée" sans invention — toujours bloqué sur Yanis (voir
  "Hypothèses à vérifier", inchangé).

---

### 2026-09-21 — Enrichissement schema.org de la page d'accueil (Service + hasOfferCatalog)

**Pourquoi ce chantier :** priorité n°8 de "Chantiers en attente" depuis le
09-17 — la home ne portait que le `ProfessionalService` générique statique
dans `index.html` (nom, description, téléphone, `areaServed: "FR"`), sans
détail des prestations. Les 6 pages villes/régionale ont déjà un `Service`
par page via `jsonld.js`, mais la home elle-même n'avait aucun `Service` ni
catalogue d'offres — un manque direct pour le volet GEO (un LLM lisant le
JSON-LD de la home ne voyait aucune structure listant "Landing page" vs
"Site sur-mesure" avec leurs prix). Respecte l'alternance (dernier chantier,
09-20, était une page ville/régionale).

**Décision de conception, notée explicitement :** pas de node `Organization`
séparé du `ProfessionalService`. Dans la hiérarchie schema.org,
`ProfessionalService` hérite déjà de `LocalBusiness` qui hérite
d'`Organization` — ajouter un second node `@type: Organization` pour la même
entité (même nom, même URL) aurait créé deux enregistrements distincts pour
une seule société, un vrai risque de confusion d'entité plutôt qu'un gain.
Le `ProfessionalService` existant porte déjà ce rôle.

**Fait précisément :**
- `index.html` (le seul fichier modifié) : le `<script type="application/ld+json">`
  statique passe d'un objet `ProfessionalService` unique à un `@graph` de 3
  nodes :
  - `ProfessionalService` (`@id` ajouté, `#organisation`) — mêmes champs
    qu'avant (`name`, `description`, `url`, `telephone`, `areaServed`,
    `sameAs`) + `priceRange: "790€-1290€"` (calculé directement depuis les 2
    prix réels ci-dessous, rien d'inventé) + `hasOfferCatalog` (type
    `OfferCatalog`) qui référence les 2 `Service` par `@id`.
  - `Service` "Landing page" (`@id` `#service-landing-page`) : `serviceType`,
    `description` reprise **mot pour mot** du texte affiché sur la home
    (`whatWeDo.cards[1].text` dans `content.js` : "Une page unique,
    redoutablement efficace, taillée pour une offre et un seul objectif :
    convertir."), `provider` référencé par `@id`, `offers` avec le prix réel
    (`offer.plans[0]`, 790 €, même transformation `price.replace(/[^\d]/g,"")`
    que `buildCityJsonLd` dans `jsonld.js` — cohérence de pattern).
  - `Service` "Site sur-mesure" (`@id` `#service-sur-mesure`) : même
    structure, description mot pour mot de `whatWeDo.cards[0].text`, prix
    réel 1 290 € (`offer.plans[1]`).
- **Pas de `FAQPage` ajouté sur la home** : vérifié dans `Home.jsx` (les 9
  composants de section : Hero, MarqueeLogos, WhatWeDo, Promises, Work,
  Process, Testimonials, Offer, FinalCta) qu'aucune section FAQ n'existe sur
  cette page — ajouter un `FAQPage` sans FAQ visible correspondante aurait
  été exactement le mismatch interdit par les instructions de cette routine.
- **Choix délibéré de ne pas passer par `src/lib/jsonld.js` / un nouveau
  script de build** : contrairement aux pages villes et à la page prix (où
  le JSON-LD est calculé par une fonction pure partagée client/build pour
  éliminer tout risque de mismatch), la home n'a aujourd'hui aucune
  injection JSON-LD côté client (pas de `useEffect` dans `Home.jsx`) — son
  JSON-LD est et reste 100% statique dans `index.html`, exactement comme le
  title/description/OG de la même page le sont déjà (jamais générés depuis
  `content.js`). Générer ce bloc dynamiquement aurait été cohérent avec le
  reste du site mais était hors du périmètre nécessaire pour ce chantier
  (les prix affichés ne changent pas souvent) — noté ci-dessous sous "Ce qui
  reste" comme amélioration possible, pas un risque immédiat : les valeurs
  ont été recopiées une fois depuis `content.js`, vérifiées identiques mot
  pour mot et chiffre pour chiffre au moment du commit.

**Contrôle qualité fait avant de pousser :**
- JSON-LD validé en isolation (`JSON.parse` sur le bloc extrait d'`index.html`
  avant tout build) : 3 nodes, `hasOfferCatalog.itemListElement` de longueur
  2, aucune erreur de syntaxe.
- `npm install` (node_modules absent au démarrage de cette session, comme
  systématiquement) puis `npm run build` : les 3 étapes s'enchaînent sans
  erreur, aucun changement dans les logs des deux scripts de post-traitement
  (ce chantier ne touche aucune route qu'ils traitent).
- Script Python sur `dist/index.html` généré : JSON-LD ré-extrait et parsé,
  les 2 `Service` retrouvés avec leurs prix exacts (790/1290, EUR), le
  `hasOfferCatalog` du `ProfessionalService` référence bien les 2 `@id`.
- Playwright (Chromium préinstallé, technique du 09-10, symlink
  `node_modules/playwright`), `serve dist` en local, viewport mobile
  390×844, page d'accueil : **exactement 1** `<script type="application/
  ld+json">` (pas de doublon, le bloc statique remplacé proprement, aucun
  `useEffect` n'en ajoute un second), H1 correct, 0 `pageerror`/
  `console.error` applicatif (seules erreurs : `ERR_CERT_AUTHORITY_INVALID`
  sur polices/Iconify bloquées par le réseau du bac à sable, comme tous les
  runs précédents, et le 404 `/vite.svg` pré-existant).
- Screenshot pleine page mobile après scroll par paliers : les 9 sections de
  la home rendues normalement, mise en page crème/encre/or intacte, aucune
  section ni le slider avant/après du hero touchés (ce chantier ne modifie
  aucun composant React, uniquement `index.html`).
- `git diff --stat` avant commit : uniquement `index.html`.
- Symlink de test `node_modules/playwright` et script de test Playwright
  temporaires supprimés après usage (jamais commités).

**Commit :** voir hash ci-dessous — poussé, déployé et vérifié en prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de node `Organization` séparé : voir décision de conception ci-dessus.
- Pas de `Service` pour les options "SEO avancé" / "Maintenance mensuelle"
  (`offer.extras`) : les deux sont à prix "sur devis" dans `content.js`,
  aucun montant réel disponible — publier un `Offer` sans prix (ou avec un
  prix inventé) aurait été contraire à la règle "n'invente jamais". Dès que
  Yanis fournit ces montants (déjà demandé sous "Hypothèses à vérifier"
  depuis le 09-10), un `Service` dédié pourra être ajouté.
- Pas de `BreadcrumbList` sur la home : un breadcrumb à un seul niveau
  ("Accueil") n'apporte aucun signal réel, contrairement aux pages villes où
  il a 2 niveaux utiles.

**Ce qui reste, et pourquoi :**
- Genève reste bloqué sur la clarification de positionnement (freelance vs
  agence, voir "Hypothèses à vérifier") — inchangé.
- Amélioration possible non urgente : faire calculer le JSON-LD de la home
  par une fonction pure dans `jsonld.js` (comme les autres pages) plutôt que
  de le garder recopié à la main dans `index.html`, pour éliminer tout
  risque futur de dérive si les prix de `content.js` changent sans que
  quelqu'un pense à répercuter le changement ici. Pas fait aujourd'hui car
  cela aurait demandé de créer un nouveau point d'injection pour une route
  qui n'est actuellement générée par aucun script de post-build (`/` sort
  directement de `vite build`) — plus risqué que nécessaire pour ce chantier,
  et le reste d'`index.html` (title/description/OG) suit déjà ce même
  pattern 100% statique depuis le début du projet.
- Item n°7 de "Chantiers en attente" (audit ligne par ligne de `llms.txt`
  contre `content.js`) toujours pas fait, pas choisi aujourd'hui — chantier
  technique différent priorisé (impact GEO plus direct).

---

### 2026-09-20 — Sixième page, régionale : "Création et refonte de site internet en Haute-Savoie"

**Pourquoi ce chantier :** priorité n°1 de "Chantiers en attente" depuis le
09-16, notée "prochaine ville à faire, rien ne la bloque" une fois les deux
volets du prerendering terminés. Contrairement aux 4 pages précédentes,
Haute-Savoie n'est pas une ville mais le département entier — nécessite de
trancher la question laissée ouverte depuis le 09-10 : une page ou deux
(création vs refonte) ? Décidé pour **une seule page couvrant les deux
intentions**, pas deux pages séparées : sans donnée de volume de recherche
réelle pour trancher, et avec un contenu différenciateur limité entre
"création" et "refonte" pour cette agence (même prix, même délai, même
process), deux pages le même jour auraient risqué une duplication de contenu
proche d'une doorway page — contraire à la règle anti-doorway déjà appliquée
sur Annecy/Annemasse/Lyon. Une page qui traite honnêtement la différence
réelle entre les deux (voir FAQ #4) est plus utile à un prospect et plus
défendable côté qualité que deux pages quasi identiques.

**Fait précisément :**
- `src/data/cities.js` : nouvelle entrée `creation-refonte-site-internet-haute-savoie`
  (5 FAQ, intro et meta title/description couvrant les deux intentions).
  Réutilise le gabarit `CityPage.jsx` existant sans aucune modification de
  composant — route `/:citySlug` automatique. Prix/délai/inclus toujours
  importés de `content.js` (`offer`, `process`), jamais dupliqués en dur.
  FAQ #3 ("Quelle est la différence entre une création et une refonte de site
  internet ?") est le contenu différenciateur propre à cette page, absent des
  4 pages villes existantes.
- **Nouveau champ `areaType` sur les entrées de `cities.js`** (optionnel,
  défaut `"City"` géré dans `jsonld.js`) : Haute-Savoie est un département,
  pas une ville — `areaServed` dans le JSON-LD `Service` doit être de type
  schema.org `AdministrativeArea`, pas `City`, pour rester exact. Les 4
  entrées villes existantes n'ont pas ce champ et continuent à utiliser
  `City` par défaut, aucune régression pour elles.
- **Prix de la refonte, vérifié pour ne rien inventer** : `content.js >
  offer.plans` ne contient que "Landing page" et "Site sur-mesure", aucune
  ligne "refonte" séparée. La page dit explicitement qu'une refonte suit la
  même grille que le site sur-mesure (à partir de 1 290 €) "le travail de
  conception et de code étant comparable" — vrai reflet de l'offre actuelle,
  pas un prix inventé pour une prestation qui n'existe pas en tant que ligne
  tarifaire distincte.
- FAQ #0 ("Kota Studio intervient-il dans toute la Haute-Savoie ?") mentionne
  des communes réelles du département (Thonon-les-Bains, Cluses, Sallanches,
  La Roche-sur-Foron) à titre de zone de couverture géographique générale
  (fait vérifiable, ce sont des communes de Haute-Savoie), **sans jamais
  affirmer y avoir des clients** — et renvoie explicitement vers les pages
  dédiées Saint-Julien/Annecy/Annemasse existantes plutôt que de dupliquer
  leur contenu.
- `src/data/content.js` : lien "Création & refonte de site en Haute-Savoie"
  ajouté dans le footer, colonne Services.
- `public/sitemap.xml` et `public/llms.txt` : nouvelle page ajoutée.
- `scripts/generate-static-heads.mjs` et `scripts/prerender-body.mjs` :
  aucune modification nécessaire (bouclent déjà sur `cities.js`), confirmé
  dans les logs de build (`/creation-refonte-site-internet-haute-savoie`
  généré et pré-rendu automatiquement avec JSON-LD, 17 279 caractères de HTML
  injectés).

**Contrôle qualité fait avant de pousser :**
- `npm install` (node_modules absent au démarrage de cette session, comme
  systématiquement) puis `npm run build` : les 3 étapes s'enchaînent sans
  erreur, nouvelle route listée avec "(+ JSON-LD)" dans les deux scripts de
  post-traitement.
- Script Python sur `dist/creation-refonte-site-internet-haute-savoie/index.html` :
  JSON-LD extrait et parsé sans erreur, les 5 questions/réponses du `FAQPage`
  retrouvées mot pour mot dans le HTML pré-rendu, exactement 1
  `<script data-page-schema>`, `areaServed` bien `{"@type":
  "AdministrativeArea", "name": "Haute-Savoie"}` (pas `City`).
- Playwright (Chromium préinstallé, `serve dist` en local, viewport mobile
  390×844) : H1 correct sur la nouvelle page, l'accueil et Lyon ; exactement 1
  schema par page (0 sur l'accueil, qui n'a pas de schema par page) ; séquence
  de navigation SPA Lyon → accueil → Haute-Savoie testée par clic
  programmatique : le schema affiche bien `city:creation-refonte-site-internet-
  haute-savoie` après navigation, aucun schema de Lyon laissé derrière. 0
  `pageerror`/`console.error` applicatif (seules erreurs : polices/Iconify
  bloquées par le réseau du bac à sable, comme tous les runs précédents ; un
  404 sur `/vite.svg`, pré-existant sur tout le site, pas une régression).
- Screenshot pleine page mobile après scroll par paliers : mise en page
  crème/encre/or intacte, breadcrumb, badge, FAQ (dont le tableau prix/inclus
  et les étapes du process), bloc de maillage vers le guide prix, CTA final et
  footer (avec le nouveau lien) tous rendus correctement. Aucune des 9
  sections de la home ni le slider avant/après touchés.
- `git diff --stat` avant commit : uniquement les 5 fichiers attendus
  (`cities.js`, `content.js`, `jsonld.js`, `sitemap.xml`, `llms.txt`).
- Après déploiement sur `main` (push direct), revérifié en production avec
  `curl` : title/canonical corrects, `data-page-schema` présent et JSON valide
  sur `/creation-refonte-site-internet-haute-savoie`, `sitemap.xml` et
  `llms.txt` à jour, page d'accueil et pages villes existantes inchangées.

**Commit :** voir hash ci-dessous — poussé sur `main`, déployé et vérifié en
prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de 2e page séparée "refonte" : voir raison ci-dessus (risque de
  duplication de contenu / doorway page sans réel contenu différenciateur
  supplémentaire). Si un futur run observe un volume de recherche distinct
  clair pour "refonte site internet Haute-Savoie" qui justifierait une page
  dédiée avec un contenu vraiment différent (études de cas de refonte
  spécifiques, par exemple), cette décision pourra être révisée — pas de
  signal pour l'instant.
- Pas de lien cliquable depuis la FAQ #0 vers les pages Saint-Julien/Annecy/
  Annemasse mentionnées : `CityPage.jsx` affiche les réponses de FAQ en texte
  brut (`<p>{f.a}</p>`), pas en JSX enrichi — ajouter des liens inline aurait
  demandé de modifier le composant partagé par les 6 pages villes, plus
  risqué qu'utile pour un seul chantier du jour. Les 3 pages sont déjà
  accessibles depuis le footer sur cette même page.

**Ce qui reste, et pourquoi :**
- Genève reste bloqué sur la clarification de positionnement (freelance vs
  agence, voir "Hypothèses à vérifier") — inchangé.
- Note technique pour un futur run (pas un chantier SEO, un incident
  d'environnement) : voir "Erreurs commises et corrigées" ci-dessous
  concernant `/dev/null`.

---

### 2026-09-17 — Prerendering du JSON-LD structuré (Service/BreadcrumbList/FAQPage/HowTo)

**Pourquoi ce chantier :** priorité n°1 des "Chantiers en attente" depuis le
09-15. Le corps de page (texte visible) est pré-rendu depuis le 09-15, mais
le JSON-LD (`Service`, `BreadcrumbList`, `FAQPage` sur les 4 pages villes ;
`BreadcrumbList`, `FAQPage`, `HowTo` sur la page prix) restait injecté
uniquement côté client (`useEffect`), donc invisible pour GPTBot/ClaudeBot/
PerplexityBot — un manque direct pour le volet GEO puisque ce schema est
justement ce qui aide un LLM à extraire une réponse structurée. Continue
l'alternance (dernier chantier, 09-16, était une page ville).

**Fait précisément :**
- Nouveau fichier `src/lib/jsonld.js` : extrait la construction du JSON-LD
  (jusqu'ici dupliquée en dur dans `CityPage.jsx` et `PricingGuidePage.jsx`)
  en deux fonctions pures sans dépendance au DOM — `buildCityJsonLd(city)` et
  `buildPricingGuideJsonLd()` — réutilisables aussi bien côté client que dans
  un script Node de build. Les 5 FAQ de la page prix (`pricingGuideFaqs`),
  jusqu'ici définies séparément dans `PricingGuidePage.jsx`, vivent maintenant
  aussi dans ce fichier : une seule source pour l'affichage ET le schema,
  pour qu'un futur écart FAQ visible / JSON-LD (le mismatch explicitement
  interdit par les instructions de cette routine) soit structurellement
  impossible plutôt que juste "à ne pas oublier de garder synchronisé".
- `scripts/generate-static-heads.mjs` : importe ces mêmes fonctions et
  injecte le JSON-LD sérialisé dans le `<head>` statique de chaque
  `dist/<route>/index.html` concerné (4 pages villes + page prix), juste
  avant `</head>`. Échappement `<` → `<` dans le JSON injecté (comme le
  fait Next.js pour son JSON-LD serveur) pour empêcher toute séquence
  `</script>` de casser la balise si un futur contenu en contenait.
- `src/pages/CityPage.jsx` et `src/pages/PricingGuidePage.jsx` : le
  `useEffect` d'injection appelle maintenant `buildCityJsonLd`/
  `buildPricingGuideJsonLd` au lieu de reconstruire l'objet en dur, et
  **retire d'abord tout `<script data-page-schema>` déjà présent** avant
  d'ajouter le sien. Nécessaire pour éviter un problème sinon réel : sur un
  chargement direct de l'URL (pas une navigation SPA), le JSON-LD statique
  est déjà dans le HTML reçu — sans ce retrait, le montage React en
  ajouterait un deuxième identique juste à côté. Vérifié aussi le cas
  inverse : navigation cliente Lyon → Annecy (même composant, `slug`
  différent) ne laisse jamais deux schemas ni un schema obsolète, grâce au
  nettoyage à l'effet précédent qui s'exécute avant le montage du suivant
  (voir "Contrôle qualité").
- Pages non concernées, volontairement inchangées : `ProjectPage.jsx` n'a
  aucun JSON-LD par page (seulement title/description/canonical) — rien à
  pré-rendre, pas dans le périmètre de ce chantier. `Home.jsx` n'a que le
  `ProfessionalService` déjà statique dans `index.html`, déjà servi à froid
  sur toutes les routes.

**Contrôle qualité fait avant de pousser :**
- `npm install` (node_modules absent au démarrage de session, comme
  systématiquement) puis `npm run build` : les 3 étapes s'enchaînent sans
  erreur, `generate-static-heads.mjs` logue "(+ JSON-LD)" pour les 5 routes
  attendues (4 villes + page prix), aucune autre route.
- Script Python sur les fichiers `dist/<route>/index.html` générés : JSON-LD
  extrait et parsé (`json.loads`) sans erreur sur les 3 routes testées
  (Lyon, Annecy, page prix), exactement 1 `<script data-page-schema>` par
  route (en plus du `ProfessionalService` générique), et **toutes les
  questions de chaque `FAQPage` retrouvées mot pour mot dans le HTML pré-rendu
  de la page** — donc dans le texte réellement visible, pas seulement dans le
  schema.
- Script Playwright (Chromium préinstallé, technique du 09-10) contre `serve
  dist` en local, viewport mobile 390×844, sur les 4 pages villes + la page
  prix : après hydratation JS, **exactement 1** `<script data-page-schema>`
  par page (pas de doublon), contenu JSON-LD reparsé sans erreur, `@graph`
  avec les bons `@type`. Testé aussi une séquence de navigation SPA sans
  rechargement (accueil → Lyon → Annecy → accueil) : à chaque étape, 0 ou 1
  schema selon la page affichée, jamais 2, jamais celui d'une page
  précédente laissé par erreur. 0 `pageerror`/`console.error` applicatif.
- Screenshot pleine page mobile de la page Lyon et de l'accueil : mise en
  page crème/encre/or intacte, aucune régression visuelle (le chantier ne
  touche que la génération du `<head>` statique et l'injection du schema,
  jamais le JSX affiché).
- `git diff --stat` avant commit : `src/lib/jsonld.js` (nouveau),
  `scripts/generate-static-heads.mjs`, `src/pages/CityPage.jsx`,
  `src/pages/PricingGuidePage.jsx`. Aucune section de la home, aucun
  composant partagé touché.
- Après déploiement sur `main` (push direct), revérifié en production avec
  `curl` : `data-page-schema="city:agence-web-lyon"` et
  `data-page-schema="pricing-guide"` bien présents dans le HTML brut de
  leurs pages respectives, JSON valide, `@graph` avec les bons `@type`
  (`BreadcrumbList`/`Service`/`FAQPage` pour Lyon, `BreadcrumbList`/
  `FAQPage`/`HowTo` pour la page prix).

**Commit :** `991e3bd` — poussé sur `main`, déployé et vérifié en prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de JSON-LD ajouté sur `ProjectPage.jsx` (aucun n'existe aujourd'hui,
  ni côté client ni statique) : ce chantier portait sur le **prerendering**
  d'un schema déjà en place côté client, pas sur l'ajout d'un nouveau type
  de schema à un nouveau type de page — hors périmètre du jour.
- Pas de page ville aujourd'hui (Genève reste bloqué, voir "Hypothèses à
  vérifier" ; Haute-Savoie régionale reste la prochaine de la liste) :
  alternance respectée, dernier chantier ville était hier.

**Ce qui reste, et pourquoi :**
- Pages villes suivantes (Genève bloqué, Haute-Savoie régionale ensuite) —
  inchangé.
- Auditer `llms.txt` ligne par ligne contre `content.js` pour d'autres
  affirmations non sourcées du même type que celle corrigée le 09-16 —
  toujours pas fait, pas prioritaire par rapport au chantier technique du
  jour.

---

### 2026-09-16 — Cinquième page ville : "Agence web à Lyon" + correction llms.txt

**Pourquoi ce chantier :** priorité n°1 de la liste "Chantiers en attente"
laissée le 09-15 (Lyon, angle "agence web Lyon" explicitement noté). Continue
l'alternance (dernier chantier, 09-15, était technique).

**Point d'attention traité explicitement (même règle anti-doorway-page que
pour Annecy/Annemasse) :** Kota Studio n'a pas de bureau à Lyon (à ~1h30 de
route de Saint-Julien-en-Genevois, distance vérifiée par recherche web avant
d'écrire le contenu — 138 km, ~1h30-1h40 selon le trafic). La FAQ #1 pose la
question directement et répond honnêtement. Contenu non dupliqué depuis les
3 pages existantes : angle "agence web" (comme Annemasse) mais surtout une
FAQ #2 propre à Lyon, absente des autres pages — "Pourquoi choisir une agence
de Haute-Savoie plutôt qu'une agence lyonnaise ?", qui reconnaît honnêtement
que Lyon est un marché avec de nombreuses agences installées (confirmé par
la recherche à l'étape 2 : Beaucoup Studio, Digital Unicorn, Alteo, Les
Globules, etc.) plutôt que d'ignorer la question, et répond avec des faits
déjà publics sur le site (prix fixe annoncé, délai de 14 jours, interlocuteur
unique) — aucun dénigrement des concurrents, aucune donnée inventée.

**Fait précisément :**
- `src/data/cities.js` : nouvelle entrée `agence-web-lyon` (5 FAQ, intro et
  meta title/description propres à Lyon). Réutilise le gabarit `CityPage.jsx`
  existant — route `/:citySlug` automatique, `crossLinkLabel` renseigné
  ("Agence web à Lyon") pour le maillage interne côté guide prix. Prix/délai/
  inclus toujours importés de `content.js` (`offer`, `process`), jamais
  dupliqués en dur.
- `src/data/content.js` : lien "Agence web à Lyon" ajouté dans le footer,
  colonne "Services".
- `public/sitemap.xml` et `public/llms.txt` : nouvelle page ajoutée.
- **Correction `llms.txt` (gap pré-existant, pas un ajout lié à Lyon) :**
  retrait de "(Lyon/Villeurbanne)" sur la fiche Markus Immobilier et de
  "(Belgique)" sur la fiche Sensoria — aucune des deux localisations
  n'apparaît dans `content.js` (source de vérité du contenu des projets,
  qui ne contient que `sector`/`badge`, jamais de ville). Présentes depuis
  le commit `7216b4e` (fondation SEO, avant le début de ce journal),
  jamais vérifiées. Remplacé par la description du secteur seule, qui est,
  elle, vérifiable dans le code. Voir "Hypothèses à vérifier" pour ce que
  Yanis doit confirmer s'il souhaite que ces localisations réapparaissent.
- `scripts/generate-static-heads.mjs` et `scripts/prerender-body.mjs` :
  aucune modification nécessaire, les deux bouclent déjà sur `cities.js` —
  confirmé dans les logs de build (`/agence-web-lyon` généré et pré-rendu
  automatiquement, 16 599 caractères de HTML injectés).

**Contrôle qualité fait avant de pousser :**
- `npm install` (node_modules absent au démarrage de cette session, comme
  systématiquement) puis `npm run build` : OK, les 3 étapes s'enchaînent
  sans erreur, `/agence-web-lyon` apparaît dans les logs des deux scripts
  de post-traitement.
- Script Playwright (Chromium préinstallé `/opt/pw-browsers/chromium`,
  symlink `node_modules/playwright` vers le paquet global, technique
  documentée le 09-10) contre `serve dist` en local, viewport mobile
  390×844 :
  - Comparaison programmatique JSON-LD `FAQPage` vs texte visible du DOM
    après scroll par paliers (déclenchement des animations `.reveal`) :
    **0 écart** sur les 5 questions/réponses.
  - `Service.areaServed` correct (`Lyon`).
  - H1 correct sur `/`, `/agence-web-lyon` et `/combien-coute-un-site-internet`.
  - 0 `pageerror`/`console.error` applicatif (seules erreurs : polices/
    Iconify bloquées par le réseau du bac à sable, comme tous les runs
    précédents).
  - Screenshot pleine page mobile : mise en page crème/encre/or intacte,
    tableau prix/inclus/options, étapes du process, les 5 FAQ (dont la
    nouvelle FAQ #2 "Haute-Savoie vs agence lyonnaise") et footer (avec
    le nouveau lien Lyon) tous rendus correctement.
- `curl` sur `dist` servi en local (sans JS) : title/canonical corrects sur
  `/agence-web-lyon`, corps de page (texte des FAQ) présent dans le HTML
  brut — prerendering du 09-15 fonctionne bien pour cette nouvelle page
  sans modification du script.
- `git diff --stat` avant commit : uniquement les 4 fichiers attendus
  (`cities.js`, `content.js`, `sitemap.xml`, `llms.txt`). Aucune section
  de la home, aucun composant partagé touché.
- Après déploiement sur `main` (push direct), revérifié en production avec
  `curl` : title/canonical corrects sur `/agence-web-lyon`, corps de page
  pré-rendu présent (18 920 octets de HTML brut, texte de la FAQ Lyon
  vérifié mot pour mot), `sitemap.xml` et `llms.txt` à jour (localisations
  Lyon/Villeurbanne et Belgique bien retirées), page d'accueil inchangée.

**Commit :** `a52d8e1` — poussé sur `main`, déployé et vérifié en prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de page Genève ni Haute-Savoie (régionale) aujourd'hui : une page
  ville par jour, pattern déjà établi. Genève reste bloqué sur une
  clarification de positionnement (freelance vs agence, voir "Hypothèses
  à vérifier") — Haute-Savoie (régionale) est la dernière ville de la
  liste initiale, à traiter ensuite.

**Ce qui reste, et pourquoi :**
- Prerendering du JSON-LD structuré : toujours en tête des "Chantiers en
  attente", inchangé depuis le 09-15 — pas traité aujourd'hui, chantier
  du jour choisi pour respecter l'alternance (technique hier, ville
  aujourd'hui).
- Genève et Haute-Savoie (régionale) : dernières pages villes de la liste
  initiale, restent en attente.

---

### 2026-09-15 — Prerendering du contenu texte (corps de page) pour les crawlers sans JS

**Pourquoi ce chantier :** priorité n°2 de "Chantiers en attente" depuis le
09-07/09-08 — le problème GEO le plus fondamental du site, affectant TOUTES
les pages (home incluse) : le HTML brut servi à n'importe quel crawler
n'exécutant pas le JS (GPTBot, ClaudeBot, PerplexityBot, et la première
passe non-rendue de Googlebot) ne contenait qu'un `<div id="root"></div>`
vide, quel que soit le `<head>` correct par route déjà en place depuis le
09-08. Autrement dit : aucun de ces crawlers ne pouvait lire ni citer le
moindre mot du site. Ce chantier était resté bloqué 3 runs de suite (09-08,
09-09, 09-10) avec la même raison notée à chaque fois : "risque réel de
casser le build Vercel si Chromium/Playwright n'est pas disponible dans
l'environnement de build" — non vérifiable sans tenter un vrai déploiement.

**Ce qui a changé aujourd'hui :** au lieu d'un rendu par navigateur headless
(Playwright/Chromium), utilisation de `ReactDOMServer.renderToStaticMarkup`
— rendu React 100% en JavaScript pur, sans navigateur, sans aucune nouvelle
dépendance binaire. Le risque précédemment identifié (Chromium indisponible
au build Vercel) ne s'applique donc plus : `react-dom/server` fait partie de
`react-dom`, déjà une dépendance du projet. Vérifié explicitement avant
d'écrire le code : tous les composants de page (`CityPage`, `Home`,
`PricingGuidePage`, `ProjectPage`, `Footer`, `CalendlyEmbed`...) ne touchent
au DOM/`window`/`document` que dans des `useEffect` (animations GSAP,
titre/meta/JSON-LD, scripts tiers) — **jamais dans le corps du rendu** —
donc un rendu statique sans navigateur ne pouvait pas planter sur du code
qui suppose un DOM présent. Vérifié aussi que `main.jsx` utilise
`ReactDOM.createRoot(...).render()` (pas `hydrateRoot()`) : React remplace
simplement le HTML pré-rendu par le même rendu côté client au montage, sans
risque d'erreur d'hydratation React — le visiteur humain réel ne voit
aucune différence de comportement.

**Fait précisément :**
- `src/entry-server.jsx` (nouveau) : exporte `renderPage(path)`, qui rend
  `<App/>` (le même composant que le vrai site) dans un `<StaticRouter>`
  (au lieu du `<BrowserRouter>` de `main.jsx`) via
  `ReactDOMServer.renderToStaticMarkup`. Jamais importé par `main.jsx` —
  n'existe que pour le script de build, zéro impact sur le bundle client.
- `scripts/prerender-body.mjs` (nouveau), ajouté à la fin du script `build`
  de `package.json` (après `vite build` et `generate-static-heads.mjs`) :
  1. Construit un bundle SSR autonome (`vite build --ssr src/entry-server.jsx
     --outDir dist-server`) — testé, fonctionne proprement (le chargement
     "à chaud" de `react-router-dom` via `vite.ssrLoadModule` en dev
     échouait sur un conflit d'interop CJS/ESM propre à ce paquet en v7 ;
     un vrai build `--ssr` bundle tout correctement et évite le problème).
  2. Importe le bundle généré et appelle `renderPage()` pour chacune des 11
     routes connues (accueil, 3 pages villes, 4 pages projet, page prix, 2
     pages légales).
  3. Injecte le HTML obtenu dans le `<div id="root"></div>` (encore vide) du
     `dist/<route>/index.html` déjà généré par `generate-static-heads.mjs`
     (ou `dist/index.html` pour l'accueil).
  4. **Robustesse du build, testée explicitement** : toute erreur à
     n'importe quelle étape (build SSR, import du bundle, rendu d'une route
     précise) est catchée, loguée, et le script se termine avec un code de
     sortie 0 (succès) — jamais d'échec de `npm run build` à cause de ce
     chantier. Si une route précise plante, elle est simplement ignorée
     (body vide, exactement le comportement d'avant) pendant que les
     autres routes continuent d'être traitées normalement.
  5. Nettoie systématiquement `dist-server/` (dossier de build SSR
     intermédiaire, jamais servi) à la fin, succès ou échec.
- `.gitignore` : ajout de `dist-server` par précaution (le dossier
  s'autonettoie toujours en fin de script, mais au cas où un run futur
  interromprait le script au milieu).
- Aucune page, composant ou donnée modifiée : uniquement 2 nouveaux
  fichiers (script + entry SSR) et une ligne dans `package.json`
  (`scripts.build`).

**Contrôle qualité fait avant de pousser :**
- `npm run build` complet (après `npm install`, `node_modules` absent au
  démarrage de cette session comme systématiquement) : les 3 étapes
  (`vite build`, `generate-static-heads.mjs`, `prerender-body.mjs`)
  s'enchaînent sans erreur, les 11 routes rapportent un nombre de
  caractères HTML injectés cohérent (de ~12 000 pour les pages projet à
  ~87 000 pour l'accueil), `dist-server/` bien supprimé à la fin.
- `curl` sur `dist` servi en local (`serve dist`, sans JS) : le texte réel
  de la page (FAQ, prix, intro, footer) est maintenant présent dans le HTML
  brut sur les pages villes/prix/projet — vérifié explicitement en extrayant
  le texte du HTML brut sans exécuter de JS, confirmé pour Annecy ("Kota
  Studio a-t-il un bureau à Annecy ?" présent tel quel dans le `curl`).
- Playwright (Chromium préinstallé `/opt/pw-browsers/chromium`, technique
  déjà documentée les runs précédents), viewport mobile 390×844, sur les 6
  routes principales **y compris l'accueil** :
  - `waitUntil: networkidle` puis lecture du DOM : **0 erreur console**
    (`pageerror`/`console.error`) sur chacune des 6 routes.
  - `H1` correct sur chaque route après hydratation.
  - Nombre d'enfants de `#root` après hydratation cohérent (React a bien
    remonté proprement, pas de DOM dupliqué ni de crash silencieux).
  - Screenshots mobile de l'accueil et d'Annecy : mise en page crème/encre/
    or intacte, hero + slider avant/après + toutes les sections de l'accueil
    rendus normalement, rien de cassé visuellement.
- Script automatique (même pattern que le 09-10) : JSON-LD `FAQPage` de la
  page Annecy comparé mot pour mot au texte visible du DOM après
  hydratation — **0 écart**, ce chantier ne touchant ni la génération du
  JSON-LD (toujours injecté côté client uniquement, voir "Ce qui reste")
  ni le texte des FAQ.
- `git diff --stat` avant commit : uniquement les 2 nouveaux fichiers +
  `package.json` (1 ligne) + `.gitignore` (1 ligne). Aucune page, aucun
  composant, aucune donnée (`content.js`, `cities.js`) touchés — home et
  ses 9 sections, slider avant/après inclus, inchangés au sens strict du
  code (seul le mécanisme de build change, pas le JSX).

**Commit :** `7703663` — poussé sur `main`.

**Ce qui n'a pas été fait, et pourquoi :**
- Le JSON-LD (`Service`/`BreadcrumbList`/`FAQPage`/`ProfessionalService`)
  reste injecté **uniquement côté client** (`useEffect`), donc toujours
  invisible pour les crawlers sans JS malgré ce chantier — seul le texte
  visible (corps de page) est maintenant pré-rendu, pas les balises
  `<script type="application/ld+json">` ajoutées dynamiquement. Champ
  différent du "corps de page" ciblé aujourd'hui ; l'étendre aurait demandé
  de dupliquer ou refactorer la logique de construction du JSON-LD (répétée
  dans 4 composants de page) pour qu'elle soit calculable de façon pure et
  réutilisable côté serveur — plus risqué et hors scope du chantier du
  jour. Noté ci-dessous comme prochaine étape naturelle.

**Ce qui reste, et pourquoi :**
- **Prerendering du JSON-LD structuré** (voir ci-dessus) : logique
  actuellement dupliquée par page (`CityPage.jsx`, `PricingGuidePage.jsx`,
  `ProjectPage.jsx`) et couplée à `useEffect`/manipulation directe du DOM.
  Passe en tête des "Chantiers en attente" — impact GEO réel (Google et les
  crawlers IA qui lisent le JSON-LD sans exécuter le JS y gagneraient), mais
  demande un refactor plus large (extraire le calcul du JSON-LD en fonction
  pure par page, appelable à la fois côté client et dans
  `entry-server.jsx`) à faire avec soin sur un run dédié plutôt qu'ajouté à
  la hâte aujourd'hui.
- Pas de nouvelle page ville (Lyon) aujourd'hui : chantier technique
  choisi à la place pour respecter la règle d'alternance après la page
  Annemasse du 09-14. Lyon reste en tête de la liste des pages villes.

---

### 2026-09-14 — Troisième page ville : "Agence web à Annemasse"

**Pourquoi ce chantier :** priorité n°1 de la liste "Chantiers en attente"
laissée le 09-10 (Annemasse était en tête, avec l'angle explicitement noté
"agence web Annemasse"). Continue le pattern d'alternance observé sur les 4
runs précédents (ville → technique → ville → fond) en revenant sur une page
ville. Recherche du lundi (étape 5, voir "Techniques apprises") faite avant
de choisir : rien trouvé qui remette en cause l'approche pages-villes en
cours (le principal changement trouvé — dépréciation des FAQ rich results
Google — ne change rien à la stratégie GEO/JSON-LD déjà appliquée, voir
détail plus bas).

**Point d'attention traité explicitement (même règle anti-doorway-page que
pour Annecy le 09-09) :** Kota Studio n'a pas de bureau à Annemasse non
plus. La FAQ #1 pose la question directement et répond honnêtement (pas de
bureau, ~30 min de route de Saint-Julien-en-Genevois, suivi visio +
présentiel possible). Contenu non dupliqué depuis les 2 pages existantes :
angle de la page recentré sur "agence web" (et non "création de site
internet") pour matcher la requête réelle différente, et la 5e FAQ
(clientèle transfrontalière France/Suisse) est propre à Annemasse — sujet
absent des pages Saint-Julien et Annecy, pertinent ici car Annemasse est
la principale ville française frontalière avec Genève côté est.

**Fait précisément :**
- `src/data/cities.js` : nouvelle entrée `agence-web-annemasse` (5 FAQ,
  intro et meta title/description propres à Annemasse, angle "agence web").
  Réutilise le gabarit `CityPage.jsx` existant — route `/:citySlug`
  automatique, aucune modification de composant nécessaire. Prix/délai/
  inclus toujours importés de `content.js` (`offer`, `process`), jamais
  dupliqués en dur. Nouveau champ optionnel `crossLinkLabel` ajouté sur les
  entrées villes (defaulté à "Création de site internet à {cityName}" côté
  `PricingGuidePage.jsx` si absent) pour que le maillage interne affiche le
  bon intitulé ("Agence web à Annemasse") plutôt qu'un texte générique qui
  ne correspondrait pas au vrai H1 de la page.
- `src/pages/PricingGuidePage.jsx` : une ligne modifiée pour lire ce nouveau
  champ (`city.crossLinkLabel || ...`), rétrocompatible avec les 2 entrées
  existantes qui n'ont pas ce champ.
- `src/data/content.js` : lien "Agence web à Annemasse" ajouté dans le
  footer, colonne "Services" (même colonne que les 2 pages villes
  existantes et le guide prix).
- `public/sitemap.xml` et `public/llms.txt` : nouvelle page ajoutée, avec
  mention explicite de l'absence de bureau à Annemasse dans `llms.txt`
  (cohérence GEO, même pratique que pour Annecy).
- `scripts/generate-static-heads.mjs` : aucune modification nécessaire, il
  boucle déjà sur `cities.js` (confirmé dans les logs de build : le nouveau
  head statique `/agence-web-annemasse` est généré automatiquement).

**Contrôle qualité fait avant de pousser :**
- `npm install` (node_modules absent au démarrage de cette session, comme
  à chaque run précédent — comportement structurel de l'environnement, pas
  un problème) puis `npm run build` : OK, le nouveau head statique généré
  et listé dans les logs de build.
- Script Playwright (Chromium préinstallé `/opt/pw-browsers/chromium`,
  symlink local du module `playwright`, technique documentée le 09-10)
  contre `serve dist` en local, viewport mobile 390×844 :
  - Comparaison programmatique JSON-LD `FAQPage` vs texte visible du DOM :
    **0 écart** sur les 5 questions/réponses.
  - `Service.areaServed` correct (`Annemasse`), `BreadcrumbList` à 2
    niveaux correct.
  - Lien croisé vers le guide prix présent sur la page Annemasse ; sur la
    page guide prix, le nouveau `crossLinkLabel` s'affiche bien ("Agence
    web à Annemasse →") au lieu du texte générique.
  - Navigation SPA testée par clic programmatique depuis le guide prix vers
    `/agence-web-annemasse` : URL et H1 corrects après clic, pas de
    rechargement complet.
  - Screenshot pleine page après scroll par paliers (déclenchement des
    animations `.reveal`) : mise en page crème/encre/or intacte, tableau
    prix/inclus/options, étapes du process, FAQ transfrontalière et footer
    (avec le nouveau lien) tous rendus correctement sur mobile.
  - Erreurs console observées : uniquement des `ERR_CONNECTION_RESET` sur
    ressources externes (fonts, Iconify — blocage réseau du bac à sable,
    déjà noté les runs précédents) et un 404 sur `/vite.svg` (favicon par
    défaut Vite, présent sur **toutes** les pages du site avant ce run,
    vérifié — pas une régression de ce chantier, hors scope aujourd'hui).
- `git diff --stat` avant commit : seuls les 5 fichiers attendus modifiés
  (`cities.js`, `content.js`, `PricingGuidePage.jsx`, `sitemap.xml`,
  `llms.txt`). Aucune section de la home, aucun composant partagé
  (`CityPage.jsx`, `App.jsx`) touché.
- Après déploiement sur `main` (push direct), revérifié en production avec
  `curl` : title/description/canonical corrects sur `/agence-web-annemasse`,
  `sitemap.xml` et `llms.txt` à jour, page d'accueil inchangée (title
  identique à avant).

**Commit :** `7bf15d8` — poussé sur `main`, déployé et vérifié en prod.

**Ce qui n'a pas été fait, et pourquoi :**
- Pas de nettoyage du 404 `/vite.svg` : hors scope du chantier du jour
  (pré-existant sur tout le site, pas lié aux pages villes), et modifier
  `index.html`/favicon n'était pas le chantier choisi — à considérer un
  jour dédié si jugé prioritaire (impact SEO/GEO probablement nul, plutôt
  un détail de propreté technique).

**Ce qui reste, et pourquoi :**
- Pas de 4e page ville (Lyon, Genève, Haute-Savoie) : une page ville
  vérifiée correctement vaut mieux qu'enchaîner, pattern déjà établi les
  runs précédents. Lyon passe en tête de la liste "Chantiers en attente".
- Prerendering du corps de page pour les crawlers IA : toujours en
  attente, inchangé depuis le 09-08.

---

### 2026-09-10 — Page de fond "Combien coûte un site internet ?" (prix/délais/inclus)

**Pourquoi ce chantier :** liste "Chantiers en attente" laissée le 09-09, item 3.
Les 3 derniers chantiers étaient soit techniques (canonical) soit des pages
villes (Saint-Julien, Annecy) — même angle deux jours de suite. Pour alterner
comme demandé, ce run traite un contenu de fond informationnel plutôt qu'une
3e page ville. Autre raison : les pages villes ciblent des requêtes locales
("création site internet + ville"), mais une partie du volume (et des
questions posées à ChatGPT/Perplexity) porte sur le prix et le délai en
général, sans mention de ville — non couvert avant ce run (seulement présent
en résumé sur la home, section Offre, sans page dédiée ni JSON-LD FAQ/HowTo).

**Mesuré avant d'agir (étape 2) :** `curl` en prod sur les 2 pages villes et
`/projets/tel-and-cash` : canonical/title/description corrects (le fix du
09-08 tient toujours). Corps de page toujours vide dans le HTML brut
(`<div id="root"></div>` seul) — le problème GEO de fond (item 2 des
"Chantiers en attente") n'est pas résolu, inchangé. Recherche web sur les 7
requêtes cibles : kotastudio.fr absent partout, sans surprise (3 jours
depuis la page Saint-Julien, 1 jour depuis Annecy — délai d'indexation
Google de plusieurs semaines encore loin d'être écoulé). Marché confirmé
occupé sur chaque requête (mêmes agences que le 09-09 pour Annecy, plus
Beaucoup/Digital Unicorn/Alteo pour Lyon, Mont-Site/Alpaweb pour Haute-Savoie,
Fast Digital/Pixelium pour Genève).

**Fait précisément :**
- `src/pages/PricingGuidePage.jsx` (nouveau) : page statique (pas de
  paramètre d'URL, contrairement à `CityPage`/`ProjectPage`), route fixe
  `/combien-coute-un-site-internet` dans `App.jsx`. Même pattern de tête SEO
  que `CityPage.jsx` (title/description/canonical mis à jour en `useEffect`,
  restaurés au démontage).
- 5 questions/réponses format GEO (réponse directe 2-3 phrases en tête de
  chaque H2) : combien ça coûte, combien de temps, ce qui est inclus,
  landing page vs sur-mesure, le prix inclut-il le SEO. **Aucun chiffre
  inventé** : tout est importé de `content.js` (`offer.plans`, `offer.extras`,
  `offer.included`, `process.steps`, `whatWeDo.cards`, `promises.items[3]`
  — la promesse SEO exacte, mot pour mot, pas reformulée).
- JSON-LD `BreadcrumbList` + `FAQPage` + **`HowTo`** (nouveau type, pas
  encore utilisé sur le site — les 6 étapes du process, contenu procédural
  comme demandé à l'étape 4). Le `FAQPage` reprend mot pour mot le texte
  affiché (vérifié automatiquement, voir contrôle qualité).
- Maillage interne à double sens : bloc "Vous cherchez une agence près de
  chez vous ?" en bas du guide avec liens vers les 2 pages villes existantes
  (généré depuis `cities.js`, pas en dur — s'étend automatiquement aux
  prochaines villes) ; bloc "Envie de comparer avant d'appeler ?" ajouté sur
  `CityPage.jsx` (donc sur Saint-Julien ET Annecy) vers ce nouveau guide ;
  lien "Combien coûte un site ?" ajouté dans `footer.columns` (colonne
  Services, `content.js`).
- `public/sitemap.xml`, `public/llms.txt`, `scripts/generate-static-heads.mjs`
  mis à jour pour la nouvelle route (même mécanisme que les pages villes,
  aucune modification du script nécessaire au-delà d'un `writeRoute()` de
  plus).

**Ce qui n'a pas été fait, et pourquoi (décidé pour rester dans la règle
"ne rien inventer") :** pas de section "coût de la maintenance" ni "coût du
pack SEO" sur cette page, alors que la structure s'y prêtait bien (le sujet
est directement lié aux prix). Ces montants n'existent nulle part dans
`content.js` ni ailleurs sur le site — les inventer aurait été le genre
exact d'erreur que la règle interdit. Noté sous "Hypothèses à vérifier"
pour que Yanis fournisse ces chiffres ; la page pourra être complétée avec
une 6e question dès qu'ils existent, sans changement de structure.

**Contrôle qualité fait avant de pousser :**
- `npm run build` : OK (après `npm install`, `node_modules` absent au
  démarrage de cette session comme le 09-09), le nouveau `<head>` statique
  `/combien-coute-un-site-internet` généré dans les logs de build.
- Testé avec Playwright (Chromium préinstallé de cette session, pas de
  problème réseau cette fois contrairement au 09-08) contre `serve dist`
  en local, viewport mobile 390×844 (priorité TikTok) :
  - Script de vérification automatique : les 5 réponses visibles dans le
    DOM comparées programmatiquement au texte du JSON-LD `FAQPage` —
    **0 écart**. Les 6 `HowToStep` correspondent aux 6 étapes de
    `process.steps`. Aucune erreur console/page.
  - Screenshot pleine page après scroll par paliers (pour déclencher les
    animations ScrollTrigger `.reveal`) : mise en page crème/encre/or
    intacte, tableau prix, options, étapes du process, comparatif landing
    vs sur-mesure et bloc SEO tous rendus correctement.
  - Sur les pages villes (Saint-Julien testée en screenshot, Annecy par
    lecture de code identique) : le nouveau bloc de maillage interne
    s'affiche correctement sans rien décaler ; clic sur le lien vérifié
    par script → navigation SPA propre vers `/combien-coute-un-site-internet`
    (pas de rechargement complet, `H1` correct après clic).
- Après déploiement sur `main` (push direct, pratique établie confirmée par
  le journal du 09-08), revérifié en production avec `curl` : title/
  description/canonical corrects sur `/combien-coute-un-site-internet`,
  `sitemap.xml` et `llms.txt` à jour, page d'accueil inchangée.
- Home.jsx et tous les composants des 9 sections de la home (`Offer.jsx`
  inclus, où j'ai été tenté d'ajouter un lien vers ce guide) **non
  modifiés** : vérifié avec `git diff --stat` avant de commit, seuls
  `CityPage.jsx`, `App.jsx`, `content.js` (footer), `PricingGuidePage.jsx`
  (nouveau), `sitemap.xml`, `llms.txt`, `generate-static-heads.mjs`
  apparaissent dans le diff.

**Commit :** `7e81d46` — poussé sur `main`, déployé et vérifié en prod.

**Ce qui reste, et pourquoi :**
- Pas de 3e page ville (Annemasse) : reste en tête de la liste "Chantiers en
  attente" pour demain — le chantier de fond était la priorité du jour pour
  alterner l'angle.
- Pas de prerendering du contenu (corps de page) pour les crawlers IA :
  toujours en attente, priorité 2, inchangé.
- La page ne mentionne pas le coût de la maintenance ni du pack SEO (voir
  ci-dessus, "Hypothèses à vérifier").

---

### 2026-09-07 — Page ville "Création de site internet à Saint-Julien-en-Genevois"

**Pourquoi ce chantier :** mesure à l'étape 2 (voir positions ci-dessous) :
le site est absent des 7 requêtes commerciales cibles. La cause la plus
évidente et la plus actionnable est qu'aucune page ne cible ces requêtes —
plus fondamental que n'importe quel réglage technique. Saint-Julien-en-
Genevois choisi en premier car c'est le siège réel de l'agence (signal local
le plus défendable, correspond à la fiche Google Business).

**Fait précisément :**
- `src/data/cities.js` : structure de données pour les pages villes
  (réutilisable pour Annecy/Annemasse/Genève/Lyon les prochains jours —
  ajouter une entrée suffit, la route existe déjà).
- `src/pages/CityPage.jsx` : nouvelle page, route `/:citySlug` dans
  `App.jsx` (404 propre si slug inconnu, même logique que `/projets/:slug`
  existant pour `ProjectPage`).
- Contenu 100% factuel, aucune donnée inventée : les prix (790€/1290€),
  le délai (14 jours), les inclus/extras et les 6 étapes du process sont
  **importés directement de `content.js`** (`offer`, `process`), jamais
  dupliqués en dur — une seule source de vérité.
- Format GEO appliqué : chaque H2 est une vraie question, réponse directe de
  2-3 phrases en tête, "Dernière mise à jour" visible.
- JSON-LD `Service` + `BreadcrumbList` + `FAQPage` injectés dynamiquement
  (SPA sans SSR, même pattern que `ProjectPage.jsx` pour title/description).
  Le `FAQPage` reprend **mot pour mot** le texte des réponses affichées
  (vérifié en lisant le JSON-LD généré après rendu — voir contrôle qualité).
- `Footer.jsx` : bug corrigé au passage — les liens internes commençant par
  `/` (pas seulement `#ancre`) passent maintenant par le routeur React
  (`<Link>`) au lieu d'un `<a>` classique qui rechargeait toute la page.
  Nécessaire pour que le nouveau lien de maillage interne fonctionne
  proprement en SPA.
- Lien de maillage interne ajouté dans le footer, colonne "Services".
- `sitemap.xml` et `llms.txt` mis à jour avec la nouvelle page.

**Contrôle qualité fait avant de pousser :**
- `npm run build` : OK, aucune erreur.
- Testé avec Playwright/Chromium headless (viewport mobile 390×844, le
  trafic vient majoritairement de TikTok) : H1 correct, 5 sections FAQ + CTA
  rendues, JSON-LD valide et identique au texte visible, canonical et meta
  description mis à jour dynamiquement, navigation SPA depuis le footer
  fonctionnelle (plus de rechargement complet de page).
- Les seules erreurs console observées en test (Google Fonts, API Iconify)
  viennent du blocage réseau du bac à sable de développement, pas d'un bug
  applicatif — ces ressources sont accessibles en production.
- Le contenu apporte une vraie réponse (prix réels, délai réel, process
  réel) — un prospect de Saint-Julien-en-Genevois peut évaluer l'offre sans
  appeler. Rien de généré au hasard : chaque chiffre existait déjà
  publiquement ailleurs sur le site.
- Aucune des 9 sections validées de la page d'accueil touchée. Aucun
  changement visuel sur les pages existantes hors le lien footer ajouté.

**Commit :** `9c1d00a` — poussé sur `main`.

---

### 2026-09-08 — Correction du canonical erroné servi aux crawlers sans JS (bug technique)

**Pourquoi ce chantier :** à l'étape 2, en vérifiant en production (pas
seulement dans le journal) ce que voient réellement les crawlers sur la
page ville créée hier, j'ai trouvé que le `<link rel="canonical">` du HTML
brut (avant exécution du JS) vaut **toujours** `https://kotastudio.fr/`
(l'accueil), quelle que soit la route demandée — y compris sur la page
ville et sur les 4 pages projet. Seul `CityPage.jsx` corrigeait ce
canonical, et seulement **côté client** (`useEffect` après montage) ;
`ProjectPage.jsx` ne le corrigeait même pas côté client. Un canonical qui
dit explicitement "cette URL = l'accueil" est un signal fort qui peut
empêcher un moteur ou un LLM d'indexer/citer la page séparément —
c'est un problème plus fondamental et plus urgent que d'ajouter une 6e
page ville tant qu'il n'est pas corrigé, puisqu'il affecte (et affectera)
toutes les pages villes déjà faites et à venir. Choisi à la place d'une
nouvelle page ville pour cette raison.

**Fait précisément :**
- `scripts/generate-static-heads.mjs` (nouveau) : script Node exécuté après
  `vite build` (`package.json` : `"build": "vite build && node
  scripts/generate-static-heads.mjs"`). Il lit `dist/index.html` déjà
  buildé et génère, pour chaque route connue (pages villes depuis
  `cities.js`, pages projet depuis `content.js`, mentions légales,
  politique de confidentialité), un fichier `dist/<route>/index.html` avec
  un `<head>` corrigé : `<title>`, meta description, canonical, og:title,
  og:description, og:url, twitter:title, twitter:description. Le `<body>`
  et les balises `<script>`/`<link>` (bundle JS/CSS hashé) restent
  strictement identiques à `dist/index.html` — le SPA s'hydrate ensuite
  normalement, aucun changement de comportement pour le visiteur réel.
- **Aucun Playwright/Chromium** dans ce script — contrairement au
  prerendering complet évoqué hier (chantier en attente #2), qui restait
  risqué pour le build Vercel. Ici c'est de la manipulation de chaînes de
  caractères sur un fichier déjà buildé : zéro dépendance nouvelle, zéro
  risque de casser le build.
- Ce mécanisme s'appuie sur le comportement standard de Vercel : un fichier
  statique existant dans `outputDirectory` est servi avant l'application
  des `rewrites` de `vercel.json`. Donc `dist/<route>/index.html` prend le
  dessus sur le fallback SPA pour cette route exacte, tandis que les routes
  inconnues (slug ville invalide, etc.) continuent de tomber sur le
  fallback SPA comme avant (vérifié en prod, voir contrôle qualité).
- Bug corrigé au passage dans `src/pages/ProjectPage.jsx` : le canonical
  n'était jamais mis à jour côté client (contrairement à `CityPage.jsx`),
  donc même dans le DOM rendu vu par Google (qui exécute le JS), les 4
  pages projet affichaient un canonical pointant vers l'accueil. Même
  pattern que `CityPage.jsx` réutilisé (restauration au démontage incluse).

**Contrôle qualité fait avant de pousser :**
- `npm run build` : OK, script exécuté sans erreur, 7 fichiers `<head>`
  générés (1 ville, 4 projets, 2 pages légales).
- Vérifié le HTML généré : titres/descriptions correctement échappés en
  HTML (testé spécifiquement `Tel & Cash` → `Tel &amp; Cash`), URLs
  canoniques exactes par route, chemins vers le JS/CSS hashé identiques aux
  fichiers réellement présents dans `dist/assets/`.
- Testé le mécanisme de priorité fichier-statique-avant-rewrite avec un
  serveur statique local (`serve dist`, sans mode SPA) : la route ville
  sert bien le fichier généré (title/canonical corrects), une route
  inconnue renvoie 404 (comportement attendu — c'est `vercel.json` qui
  fournit le fallback SPA en prod, absent de ce test local minimal).
- Après déploiement (push sur `main`, Vercel a redéployé en ~30s) :
  **revérifié directement en production** avec `curl` sur `kotastudio.fr`
  — canonical, title et og:url corrects sur la page ville et sur
  `/projets/tel-and-cash` (avec `&` bien échappé), accueil inchangée, route
  inconnue toujours 200 avec fallback SPA (comportement identique à avant
  pour tout ce qui n'est pas dans la liste des routes connues).
- Tentative de vérification visuelle (Playwright + Chromium préinstallé,
  viewport mobile 390×844) sur la page ville en production : **échec
  réseau** (`ERR_CONNECTION_RESET` via le proxy sortant du bac à sable),
  pas un problème du site. Vérification de substitution faite à la place :
  le bundle JS/CSS servi sur les nouvelles pages est byte-identique (même
  hash de fichier) à celui déjà en production avant ce changement, et
  aucune modification de code de rendu n'a été faite (seul un `useEffect`
  supplémentaire dans `ProjectPage.jsx`, qui reprend exactement le pattern
  déjà validé hier dans `CityPage.jsx`) — risque de casse visuelle jugé
  nul, mais **pas de screenshot mobile réel obtenu ce run**, à refaire au
  prochain run si l'outil réseau le permet.
- Rien touché sur les 9 sections de la home, le slider avant/après, ni sur
  le contenu visible d'aucune page — uniquement le `<head>` brut par route
  et un `useEffect` de correction de canonical.

**Commit :** `63ea7a5` — poussé sur `main`, déployé et vérifié en prod.

---

### 2026-09-09 — Deuxième page ville : "Création de site internet à Annecy"

**Pourquoi ce chantier :** priorité n°1 de la liste "Chantiers en attente"
laissée hier. Le bug de canonical (bloquant pour toutes les pages villes,
existantes et futures) est corrigé et vérifié en prod ce matin avant de
commencer — plus de raison de retarder une nouvelle page ville. Annecy
choisi en premier parmi les villes restantes (Annemasse, Lyon, Genève,
Haute-Savoie) : plus gros bassin de population et de recherche de la zone
ciblée, requête "création site internet Annecy" confirmée comme
concurrentielle et réelle (7 agences/freelances déjà positionnés dessus,
vu en résultats de recherche à l'étape 2 — Boondooa, D2b Consulting,
WeComeBack, Webies, Teaminfo, Alpaweb, Julie Web Concept).

**Point d'attention traité explicitement (risque de doorway page) :**
Kota Studio n'a qu'une seule adresse réelle (Saint-Julien-en-Genevois).
Une page "création de site internet à Annecy" qui laisserait croire à une
implantation locale à Annecy serait non seulement un mensonge (interdit
par la règle "n'invente jamais"), mais aussi le genre de doorway page que
Google pénalise (pages quasi-identiques, seul le nom de ville change).
Pour éviter ça sur le fond, pas seulement sur la forme :
- La FAQ #1 de la page Annecy pose directement la question ("Kota Studio
  a-t-il un bureau à Annecy ?") et répond honnêtement : non, l'agence est
  à Saint-Julien-en-Genevois, suivi client en visio + présentiel possible
  (moins d'1h de route). Aucune affirmation d'implantation locale.
- Contenu non dupliqué mot pour mot depuis la page Saint-Julien : intro
  reformulée, FAQ #1 structurellement différente (question d'implantation
  au lieu de "pourquoi une agence locale"), et une 5e FAQ propre à Annecy
  sur les secteurs tourisme/immobilier autour du lac — absente de la page
  Saint-Julien.

**Fait précisément :**
- `src/data/cities.js` : nouvelle entrée `creation-site-internet-annecy`
  (5 FAQ, intro et meta title/description propres à Annecy). Réutilise le
  même gabarit `CityPage.jsx` que Saint-Julien — route `/:citySlug`
  automatique dans `App.jsx`, aucune autre modif de composant nécessaire.
  Prix/délai/inclus toujours importés de `content.js` (`offer`, `process`),
  jamais dupliqués en dur.
- `src/data/content.js` : lien "Site internet à Annecy" ajouté dans le
  footer, colonne "Services" (maillage interne, même colonne que le lien
  Saint-Julien-en-Genevois déjà présent).
- `public/sitemap.xml` et `public/llms.txt` : nouvelle page ajoutée. La
  fiche `llms.txt` mentionne explicitement l'absence de bureau à Annecy,
  pour que les crawlers IA aient la même info honnête que les visiteurs
  humains (cohérence GEO).
- `scripts/generate-static-heads.mjs` n'a pas eu besoin d'être modifié :
  il boucle déjà sur `cities` depuis `cities.js`, donc la nouvelle route a
  automatiquement généré son `dist/creation-site-internet-annecy/index.html`
  avec le bon `<head>` (title/description/canonical/OG) au build.

**Contrôle qualité fait avant de pousser :**
- Session sans `node_modules` au départ (`vite: not found`) — `npm
  install` fait avant tout, puis `npm run build` : OK, le nouveau head
  statique `/creation-site-internet-annecy` généré correctement dans la
  sortie du script (vérifié dans les logs de build).
- Testé avec Playwright/Chromium (viewport mobile 390×844, priorité TikTok)
  contre un `serve dist` local : H1, title, canonical et JSON-LD corrects ;
  JSON-LD `FAQPage` comparé mot pour mot au texte des `<h2>` visibles via
  script — identique, aucun mismatch.
- Premier screenshot plein-page pris sans scroll : sections FAQ et CTA
  apparaissaient vides (opacity 0). Pas un bug — chaque bloc `.reveal` est
  animé par ScrollTrigger (`src/lib/reveal.js`), qui ne se déclenche qu'au
  scroll réel, comportement déjà présent et voulu sur la page Saint-Julien.
  Refait avec un script qui scrolle la page par paliers avant la capture :
  les 5 FAQ (avec le tableau prix/inclus et les étapes du process), le CTA
  final et le footer (avec le nouveau lien Annecy) s'affichent
  correctement, mise en page crème/encre/or intacte, rien de cassé.
  Fichiers de test temporaires supprimés après vérification (pas commités).
- Après déploiement sur `main`, revérifié en production avec `curl` :
  `/creation-site-internet-annecy` renvoie 200, canonical/title/meta
  description corrects dans le HTML brut (avant JS), `sitemap.xml` et
  `llms.txt` à jour.
- Rien touché sur les 9 sections de la home ni sur le slider avant/après.
  Seule modification visible ailleurs que la nouvelle page : un lien
  supplémentaire dans le footer.

**Commit :** `39ca550` — poussé sur `main`.

**Ce qui n'a pas été fait aujourd'hui, et pourquoi :**
- Pas de 3e page ville (Annemasse) : une page ville par jour, pour laisser
  le temps de vérifier chacune correctement plutôt que d'enchaîner vite et
  mal. Annemasse reste en tête de la liste "Chantiers en attente".
- Pas de lien croisé inline entre les pages Saint-Julien et Annecy dans le
  corps du texte des FAQ (seulement via le footer et le breadcrumb) : le
  texte des `f.a` est actuellement du texte brut, pas du JSX — ajouter un
  lien cliquable dedans demanderait de changer la structure de données
  (passer d'une string à du JSX ou à un mini-format à parser), ce qui
  touche le composant partagé par toutes les pages villes. Trop risqué
  pour un ajout mineur de maillage interne un jour où la priorité était la
  nouvelle page — à reconsidérer si le maillage interne devient un vrai
  chantier dédié.
- Pas de prerendering du contenu (corps de page) pour les crawlers IA :
  toujours en attente, priorité 2, inchangé depuis hier.

**Ce qui n'a pas été fait aujourd'hui, et pourquoi :**
- Pas de nouvelle page ville (Annecy, etc.) : le bug de canonical touchant
  déjà toutes les pages existantes et futures, le corriger d'abord évite de
  construire du contenu supplémentaire sur une fondation cassée.
- Pas de prerendering complet du contenu (corps de page) pour les crawlers
  IA : ce chantier ne règle que le `<head>` (title/description/canonical/
  OG), pas le texte visible de la page, qui reste invisible pour
  GPTBot/ClaudeBot/PerplexityBot tant que le contenu lui-même n'est pas
  prérendu. Le vrai prerendering de contenu reste risqué pour le build
  Vercel (dépendance Chromium) — non tenté, reste en attente (voir
  ci-dessous, remonté en priorité 2 avec ce complément).
- Pas de screenshot mobile réel (voir contrôle qualité) : échec réseau du
  bac à sable, pas un choix — à refaire.

---

## Chantiers en attente

Par ordre de priorité pour les prochains runs :

1. **Pages villes suivantes** (gabarit déjà prêt dans `cities.js` +
   `CityPage.jsx`) — un jour = une ville, angle de requête différent à
   respecter (ne pas copier-coller le même texte). **Annecy faite le
   2026-09-09, Annemasse faite le 2026-09-14, Lyon faite le 2026-09-16,
   Haute-Savoie (régionale, création + refonte) faite le 2026-09-20** (voir
   "Chantiers faits") — il ne reste que :
   - Genève → angle "freelance création site internet Genève" (ton freelance/
     indépendant, pas agence — la requête réelle est différente) — **bloqué
     sur une clarification de Yanis, voir "Hypothèses à vérifier"**. C'est
     la seule ville/page géographique encore en attente sur la liste
     initiale.
2. ~~Prerendering du CONTENU (corps de page)~~ — **fait le 2026-09-15**.
   ~~Prerendering du JSON-LD structuré~~ (`Service`/`BreadcrumbList`/
   `FAQPage`/`HowTo`) — **fait le 2026-09-17** (voir "Chantiers faits") :
   `src/lib/jsonld.js` + injection dans `scripts/generate-static-heads.mjs`.
   Les deux volets du prerendering (contenu texte + données structurées)
   sont maintenant complets sur toutes les pages qui en ont besoin.
3. ~~Contenu de fond "combien coûte un site / combien de temps / ce qui est
   inclus" en page dédiée~~ — **fait le 2026-09-10** (voir "Chantiers
   faits") : page `/combien-coute-un-site-internet`.
4. Remplir les 4 pages projet (`Le défi / Notre approche / Le résultat / La
   recette Kota`, actuellement "Bientôt disponible") — bloqué sur du
   contenu que seul Yanis peut fournir (voir Hypothèses à vérifier).
5. Rubrique témoignages (actuellement placeholders "Nom du client, Activité,
   ville") — bloqué sur de vrais avis clients.
6. Ajouter une 6e question "coût de la maintenance / du pack SEO" sur la
   page `/combien-coute-un-site-internet` dès que Yanis fournit ces
   montants (voir "Hypothèses à vérifier") — la page est structurée pour
   accueillir cet ajout sans refonte.
7. ~~Auditer `llms.txt` ligne par ligne contre `content.js`~~ — **fait le
   2026-09-22** (voir "Chantiers faits") : 2 autres affirmations non
   sourcées trouvées et retirées (fonctionnalités inventées pour Tel & Cash
   et Markus Immobilier), reste du fichier vérifié conforme.
8. ~~Schema.org à enrichir sur la home~~ — **fait le 2026-09-21** (voir
   "Chantiers faits") : `Service` "Landing page" + `Service` "Site
   sur-mesure" avec prix réels, `hasOfferCatalog` sur le `ProfessionalService`.
   Pas de node `Organization` séparé (décision documentée), pas de
   `BreadcrumbList` (un seul niveau sur la home, aucun signal), pas de
   `Service` pour les extras "sur devis" (pas de prix réel disponible).
9. Maintenant que les 5 pages géographiques prévues sont quasiment toutes
   faites (Genève excepté, bloqué), les prochains chantiers de contenu
   "page + requête" devront venir d'une vraie recherche de nouvelles
   requêtes (pas seulement la liste initiale du 09-07) — **première
   application le 2026-09-24** (voir "Chantiers faits") : page "Comment
   choisir une agence de création de site internet ?" trouvée par recherche
   web ciblée, pas depuis la liste initiale. À refaire de la même façon
   (recherche ciblée avant de forcer une page) chaque fois que le backlog
   de pages non bloquées est vide.
10. Faire calculer le JSON-LD de la home par une fonction pure dans
    `jsonld.js` (comme les autres pages) plutôt que le garder recopié à la
    main dans `index.html` — pas urgent (voir "Ce qui reste" du chantier du
    09-21), utile si les prix de `content.js` changent un jour.
11. ~~Données structurées manquantes sur les 4 pages projet~~ — **fait le
    2026-09-25** (voir "Chantiers faits") : `BreadcrumbList` + `CreativeWork`
    par projet, client + pré-rendu statique, fil d'Ariane visible ajouté sur
    `ProjectPage.jsx`. Reste bloqué pour un enrichissement futur : contenu
    réel des 4 pages projet (item 4 ci-dessus).
12. ~~Trouver une nouvelle requête réelle non couverte pour la prochaine page
    de contenu~~ — **fait le 2026-09-27** (voir "Chantiers faits") : page
    "Quand refaire son site internet ?" ("quels sont les signes qu'une
    refonte est nécessaire"), trouvée par recherche ciblée après avoir
    écarté une première piste ("comment se passe un projet") qui aurait
    cannibalisé le `HowTo` déjà présent sur la page prix.
13. Trouver une nouvelle requête réelle non couverte pour la prochaine page
    de contenu (suite de l'item 9/12 — le backlog de pages non bloquées est
    de nouveau vide après le chantier du 09-27, qui a comblé le seul écart
    identifié ce jour-là). Même méthode qu'aux runs précédents : recherche
    ciblée avant de forcer une page, en vérifiant aussi qu'elle ne duplique
    pas une FAQ déjà publiée ailleurs sur le site (leçon du 09-27) — jamais
    une page inventée sans demande réelle vérifiée derrière.

15. ~~Page "quelles pages pour un site vitrine"~~ — faite le 2026-09-30. Pistes
    suivantes à vérifier avant d'écrire : artisans/PME locales, créateurs TikTok.
16. ~~Page propriété domaine~~ — faite le 2026-10-02. Pistes : artisans/PME, créateurs TikTok (vérifier la demande), Genève (bloqué).
17. ~~Page artisans~~ — **faite le 2026-11-17** (`/creation-site-internet-artisan`). ~~Thonon/Chablais~~ — **faite le 2026-11-18**. ~~Pays de Gex (Ain)~~ — **faite le 2026-11-20**. Pistes restantes vérifiées le 20/11 : Cluses / vallée de l'Arve (SERP = tourisme + 2-3 agences locales, faisable avec un angle industrie/décolletage seulement si fait vérifié) ; Chambéry / Savoie à vérifier. Pistes suivantes (vérifier la SERP avant) : autres pages villes de Haute-Savoie à SERP faible (Cluses / vallée de l'Arve, La Roche-sur-Foron, Sallanches) — un angle propre par ville, sinon pages minces ; déclinaisons par métier seulement avec clients réels ; créateurs TikTok ; Genève (bloqué).
19. **Après le run du 23/11** : (a) ~~vérif prod + IndexNow~~ fait le 23/11 même. (b) Revérifier Business Hub chaque lundi : dès que les entreprises françaises/services locaux deviennent éligibles, mettre à jour la Q4 (texte + date). (c) Prochain angle suggéré (alternance) : contenu ou page ville (Cluses / La Roche-sur-Foron / Chambéry, SERP à vérifier), le maillage ayant été fait les 19 et 22/11.
20. **Après le run du 24/11** : (a) ~~vérif prod + IndexNow~~ fait le 24/11 même. (b) Prochain angle suggéré : contenu de fond ou technique (pages villes faites 18, 20 et 24/11). Piste contenu à vérifier : « site internet pour entreprise industrielle / sous-traitant » en guide national seulement si la SERP montre une vraie demande et sans cannibaliser la Q4 Cluses. Pistes villes restantes : La Roche-sur-Foron (SERP vide mais petit volume probable), Chambéry/Savoie (à vérifier).
18. ~~Bloc « Pour aller plus loin » sur la page prix~~ — **fait le 2026-11-22** (5 guides liés + « choisir une agence » sur les pages villes). Reste : le GEO/ChatGPT (2) et réseaux sociaux (3) restent les moins liés ; piste = lien contextuel depuis `/creation-site-internet-artisan` et `/comment-choisir-une-agence-web` dans leur bloc « Pour aller plus loin » si pertinent. **Maillage restant (audit du 19/11)** : liens contextuels reçus — `/apparaitre-dans-chatgpt-et-ia-site-local` 1, `/comment-choisir-une-agence-web` 2, `/site-internet-ou-reseaux-sociaux` 2. L'accueil ne lie aucun guide hors footer (sections validées : ne pas toucher sans accord de Yanis). Piste : un bloc « Pour aller plus loin » sur la page prix (la plus liée, 14) vers « choisir une agence » et « apparaître dans ChatGPT ». Script d'audit : parser `dist/**/index.html`, retirer footer/nav/header, compter les `href="/..."`.
14. ~~Page "site sur-mesure ou WordPress/Wix"~~ — **faite le 2026-09-29**. Prochaine
    piste à rechercher : requête non couverte (ex. spécifique TikTok/créateurs,
    ou artisans/PME locales) — vérifier la demande avant d'écrire.

23. **Après le run du 27/11** : (a) Vérifier en prod au prochain run que les liens sont servis (ex. `curl -s https://kotastudio.fr/agence-web-lyon | grep -c que-preparer` ≥ 2 avec le footer). (b) Prochain angle suggéré : contenu (dernier contenu le 25/11). Pistes : vérifier la SERP de « Chambéry / Savoie » ou une question réelle non couverte (ex. « combien de temps pour être visible sur Google après la mise en ligne » — à vérifier sans rien promettre, en cohérence avec `content.js > promises`). Le maillage est désormais équilibré (plus aucune page de fond < 4 liens contextuels).

24. **Après le run du 28/11** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/combien-de-temps-pour-apparaitre-sur-google | grep -c FAQPage` ≥ 1 et 200 ; ping IndexNow si la clé existe (voir runs précédents). (b) Le nouveau guide ne reçoit que 2 liens contextuels (page prix + footer) : piste maillage → sous la Q « SEO » des pages villes ou depuis la page IA (Q1 « site indexable ») et la page refonte. (c) Prochain angle suggéré : page ville (Chambéry / Savoie, SERP à vérifier) ou technique ; lundi 30/11 = recherche état de l'art (étape 5) + revérifier Business Hub (item 19b).

27. **Après le run du 01/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/ | grep -c minPrice` ≥ 2 et `grep -c "À partir de 790"` ≥ 1. (b) **Règle** : à chaque changement de texte ou de prix dans `content.js > whatWeDo` / `offer`, répercuter à la main dans le JSON-LD d'`index.html` (descriptions des 2 Service, `priceRange`, `minPrice`). (c) Prochain angle suggéré : contenu ou page ville (technique 01/12, maillage 30/11). Pistes : chercher une question réelle non couverte par SERP (vérifier la non-cannibalisation par grep des `q:`) ; maillage vers les 3 pages à 5 liens (sur-mesure/WordPress, réseaux sociaux, pages d'un site vitrine). (d) Lundi 07/12 : recherche état de l'art + Business Hub + core update de décembre.

28. **Après le run du 02/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/site-internet-location-ou-achat | grep -c FAQPage` ≥ 1 et 200 (IndexNow : voir historique du 02/12). (b) Le nouveau guide ne reçoit que des liens footer : piste maillage → depuis `/nom-de-domaine-et-propriete-du-site` (Q hébergement / « 4 questions »), `/comment-choisir-une-agence-web` (Q « signaux d'alerte »), `/creation-site-internet-artisan` et la page prix (bloc « Pour aller plus loin »). (c) Dès que Yanis confirme (voir Hypothèses 02/12) : compléter la Q7 (pas de location financière, frais après livraison, domaine au nom du client) + mettre à jour `GUIDE_DATES` et le lastmod. (d) Prochain angle suggéré : maillage (item b) ou page ville ; lundi 07/12 = recherche état de l'art + Business Hub + core update de décembre.

29. **Après le run du 03/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-site-internet-artisan | grep -c site-internet-location-ou-achat` ≥ 2 (contexte + footer). (b) Prochain angle suggéré : page ville ou contenu (maillage 03/12, contenu 02/12, données structurées 01/12). Pistes : SERP d'une ville non couverte (La Roche-sur-Foron, Sallanches/Passy — vérifier qu'un angle propre existe, sinon pas de page mince) ; maillage restant : sur-mesure/WordPress 6, réseaux sociaux 5, pages d'un site vitrine 5 (correct, pas urgent). (c) Lundi 07/12 : recherche état de l'art + Business Hub + core update de décembre.

30. **Après le run du 04/12** : (a) ~~Vérifier en prod~~ fait le 04/12 même (200, FAQPage, IndexNow 200). Contrôle de routine au prochain run : `curl -s https://kotastudio.fr/mentions-legales-obligatoires-site-internet | grep -c FAQPage` ≥ 1 et 200 (IndexNow : voir historique du 04/12). (b) **Page /mentions-legales du site lui-même** : l'hébergeur Vercel y figure sans numéro de téléphone alors que l'art. 1-1 I 4° l'exige → à compléter dès que Yanis fournit/valide le numéro (ne pas inventer). (c) Prochain angle suggéré : technique/données structurées ou maillage (contenu 02 et 04/12). Pistes : lien vers le nouveau guide depuis « choisir une agence » (Q questions à poser) et « que préparer » ; lundi 07/12 = recherche état de l'art + Business Hub + core update de décembre.

31. **Après le run du 06/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/comment-choisir-une-agence-web | grep -c mentions-legales-obligatoires` ≥ 2 (contexte + footer). (b) **Lundi 07/12 = recherche état de l'art** (étape 5) + Business Hub (item 19b) + core update de décembre éventuel. (c) Prochain angle suggéré : contenu ou page ville (maillage 06/12 et 03/12, contenu 04/12). Pistes : question réelle non couverte à trouver par SERP (vérifier la non-cannibalisation par grep des `q:`) ; La Roche-sur-Foron (SERP à vérifier, angle propre sinon pas de page) ; maillage restant après ce run : tous les guides ≥ 4 liens contextuels sauf vérif à refaire par script si une nouvelle page est créée.

26. **Après le run du 30/11** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/agence-web-lyon | grep -c combien-de-temps-pour-apparaitre` ≥ 2 (contexte + footer). (b) Prochain angle suggéré : technique ou contenu (maillage 30/11, ville 29/11, contenu 28/11). Piste contenu à vérifier par SERP : une question réelle non couverte (ex. « que comprend la maintenance d'un site » — **bloqué tant que Yanis n'a pas donné le contenu/prix de la maintenance**, ne pas écrire sans) ; piste technique : contrôler que le JSON-LD de la home dans `index.html` est toujours aligné sur `content.js` (item 10). (c) Lundi 07/12 : recherche état de l'art + Business Hub (toujours US seulement pour les commerces locaux au 30/11) + date de lancement du core update de décembre pré-annoncé.

25. **Après le run du 29/11** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-site-internet-chambery | grep -c FAQPage` ≥ 1 et 200 (IndexNow déjà pingé le 29/11 si noté dans l'historique). (b) Lundi 30/11 = recherche état de l'art (étape 5) + revérifier Business Hub (item 19b). (c) Prochain angle suggéré : maillage (item 24b toujours ouvert : guide « délais Google » ne reçoit que 2 liens contextuels ; piste = lien sous la Q4 Chambéry vers ce guide ou la page IA via un champ optionnel `relatedLink` dans cities.js rendu par CityPage, ou depuis la page refonte « risque de perte de référencement ») ou technique. Pistes villes restantes : Genève (bloqué), Aix-les-Bains n'a pas besoin de page séparée (couverte ici) ; Bourg-en-Bresse / Grenoble seulement si Yanis confirme qu'il veut y prospecter.

22. **Après le run du 26/11** : (a) ~~vérif prod du nœud `Article`~~ faite le 26/11 même. (b) **Règle désormais** : toute nouvelle page de fond ajoute son entrée dans `GUIDE_DATES` (jsonld.js) et lit `UPDATED_AT` depuis là ; toute nouvelle ville ajoute son slug dans `CITY_PUBLISHED`. Une mise à jour de contenu = changer `updated` (date visible + dateModified) ET le lastmod du sitemap. (c) Prochain angle suggéré : maillage (lien contextuel vers « Que préparer » depuis `/comment-choisir-une-agence-web` et `/creation-site-internet-artisan`, item 21b non fait) ou contenu.

21. **Après le run du 25/11** : (a) ~~vérif prod + IndexNow~~ fait le 25/11 même. (b) Prochain angle suggéré : technique ou données structurées (contenus les 17, 24, 25/11). Piste : ajouter un lien contextuel vers le nouveau guide depuis `/comment-choisir-une-agence-web` (Q « questions à poser ») et `/creation-site-internet-artisan` (Q5 parle déjà de « préparer ») si pertinent. (c) Dès que Yanis répond sur domaine/hébergement et délais client : compléter Q3/Q5 du guide (texte + date).

32. **Après le run du 07/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-site-internet-la-roche-sur-foron | grep -c FAQPage` ≥ 1 et 200 (IndexNow : voir historique du 07/12). (b) Page Haute-Savoie : la Q1 liste les pages dédiées « Saint-Julien, Annecy, Annemasse, Thonon, Cluses » alors qu'il existe aussi Pays de Gex, Chambéry, La Roche-sur-Foron → mise à jour de contenu à faire (texte + `updatedAt` + lastmod), et en profiter pour lier ces pages. (c) Prochain angle suggéré : maillage ou technique (ville 07/12, maillage 06/12, contenu 04/12). Piste ville suivante : Rumilly / Albanais (SERP faible vérifiée le 07/12, angle propre à trouver à la source primaire, sinon pas de page). (d) **Dès que Search Console est validée** : vérifier le réglage « Search generative AI » (inclure) et ouvrir le rapport de performances IA (voir Techniques apprises 07/12).

33. **Après le run du 08/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-refonte-site-internet-haute-savoie | grep -c "8 décembre 2026"` ≥ 1 et `grep -c "la-roche-sur-foron"` ≥ 3 (Q1 + autres zones + footer). (b) **Règle** : toute nouvelle page de zone doit aussi être ajoutée au texte de la Q1 ET à `localPages` de l'entrée Haute-Savoie (ou dans « Hors Haute-Savoie »), avec mise à jour de `updatedAt` + lastmod. (c) Prochain angle suggéré : contenu (question réelle non couverte, par SERP + grep des `q:`) ou données structurées. Piste ville : Rumilly/Albanais seulement avec un angle propre sourcé. (d) Lundi 14/12 : recherche état de l'art + Business Hub + état du core update de décembre.

34. **Après le run du 09/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/aide-subvention-creation-site-internet | grep -c FAQPage` ≥ 1 et 200 (IndexNow : voir historique du 09/12). (b) Maillage : le guide ne reçoit qu'1 lien contextuel (page prix) → pistes : sous la Q « prix » de la page Annemasse (champ optionnel `relatedLink` dans `cities.js`, rendu seulement si présent), depuis la page artisan (artisans avec point de vente) et le guide location/achat (Q leasing). (c) **Revalider chaque trimestre** les montants (Région : fiche officielle ; Annemasse : règlement 2024) — enveloppes annuelles, règlement modifiable par avenant ; si changement : texte + `GUIDE_DATES.updated` + lastmod. (d) Prochain angle suggéré : maillage (item b) ou données structurées/technique ; lundi 14/12 = recherche état de l'art + Business Hub + core update de décembre.

35. **Après le run du 10/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/agence-web-annemasse | grep -c aide-subvention-creation-site-internet` ≥ 2 (contexte + footer) et idem ≥ 2 sur `/creation-site-internet-artisan` et `/site-internet-location-ou-achat`. (b) **Règle** : le champ `priceRelatedLinks` d'une ville ne se met que si le guide cible traite vraiment cette ville (ne pas lier le guide aides depuis une ville sans règlement local trouvé). (c) Prochain angle suggéré : contenu ou page ville (maillage 10/12, contenu 09/12, mise à jour 08/12). Pistes : Rumilly/Albanais seulement avec un angle propre sourcé à la source primaire ; question réelle non couverte (SERP + grep des `q:`). (d) Lundi 14/12 : recherche état de l'art + Business Hub + état du core update de décembre.

36. **Après le run du 11/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/comment-choisir-une-agence-web | grep -o 'href="/projets/[^"]*"' | sort -u` = 3 slugs, et « 11 décembre 2026 » servi ; `curl -s https://kotastudio.fr/agence-web-lyon | grep -c markus-immobilier` ≥ 1. (b) **Règle** : toute affirmation sur « nos clients » doit renvoyer à une entrée de `content.js > projects` ; quand Yanis ajoute une étude de cas, chercher la page de fond/ville où elle sert de preuve (champ `firstAnswerLinks` pour les villes). (c) Pistes de preuve à relier plus tard, seulement quand le fait existe : Magnum Sécurité (dès qu'un résultat est publié), Tel & Cash → guide délais Google (si Yanis donne la date de mise en ligne de telandcash.fr). (d) Prochain angle suggéré : page ville ou contenu (correction/maillage 11/12, maillage 10/12, contenu 09/12) ; lundi 14/12 = recherche état de l'art + Business Hub + core update de décembre.

37. **Après le run du 12/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-site-internet-rumilly | grep -c FAQPage` ≥ 1 et 200 ; `curl -s https://kotastudio.fr/creation-refonte-site-internet-haute-savoie | grep -c creation-site-internet-rumilly` ≥ 3. (b) **Janvier 2027 (date butoir)** : revérifier sur mairie-rumilly74.fr que le règlement d'aide au commerce a été reconduit pour 2027 (nouvelle délibération de décembre 2026 ?) ; si oui, mettre à jour la dernière phrase de la Q4 Rumilly (texte + `updatedAt` + lastmod) ; si non, réécrire la Q4 (l'aide n'existe plus) — ne pas laisser une information périmée. (c) Guide aides : ajouter Rumilly (2e règlement local trouvé citant les sites marchands) dans la Q « autres territoires » + lien vers la page Rumilly, avec `GUIDE_DATES.updated` + lastmod — mise à jour de contenu, un run à part. (d) Prochain angle suggéré : maillage/mise à jour (item c) ou données structurées/technique (ville 12/12, correction 11/12). (e) Lundi 14/12 : recherche état de l'art + Business Hub + core update de décembre.


38. **Après le run du 13/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/aide-subvention-creation-site-internet | grep -c "13 décembre 2026"` ≥ 1 et `grep -c creation-site-internet-rumilly` ≥ 1 ; `curl -s https://kotastudio.fr/creation-site-internet-rumilly | grep -c aide-subvention-creation-site-internet` ≥ 2. (b) **Janvier 2027** : la reconduction du règlement de Rumilly concerne désormais DEUX pages (Q4 Rumilly + Q4 du guide aides) : mettre les deux à jour ensemble (texte + dates + lastmod). Même revalidation trimestrielle qu'Annemasse (item 34c). (c) Lundi 14/12 = recherche état de l'art (étape 5) + Business Hub + core update de décembre. (d) Prochain angle suggéré : données structurées/technique ou contenu (mise à jour 13/12, ville 12/12).
39. **Après le run du 14/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/apparaitre-dans-chatgpt-et-ia-site-local | grep -c "Oui, dans certains cas"` ≥ 1 et « 14 décembre 2026 » servi. (b) Chaque lundi : relire help.openai.com/en/articles/20001635 (la page bouge vite) ; si la France apparaît nommément ou si les conditions changent : Q4 (texte + `GUIDE_DATES` + lastmod). (c) Prochain angle suggéré : données structurées/technique ou page ville (correction 14/12, mise à jour 13/12, ville 12/12). (d) Core update de décembre toujours pas lancé au 14/12 : ne rien réécrire en réaction pendant son déploiement.

40. **Après le run du 15/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/aide-subvention-creation-site-internet | grep -c "Sallanches, Megève ou Chamonix"` ≥ 1 et « 15 décembre 2026 » servi ; `grep -c creation-site-internet-cluses` ≥ 2. Ping IndexNow (guide, sitemap, llms.txt) après déploiement si pas déjà noté dans l'historique du 15/12. (b) **Janvier 2027 (date butoir commune)** : CCPMB, ECOPROX (Chamonix) et Rumilly expirent tous le 31/12/2026 → revérifier les trois règlements (nouvelles délibérations de décembre 2026 ?) et mettre à jour Q4, Q5, Q6 du guide + Q4 de la page Rumilly ensemble (textes + `GUIDE_DATES` + `updatedAt` + lastmod + llms.txt). (c) Si le Pays du Mont-Blanc reconduit son aide en 2027 : la page ville **Sallanches / Pays du Mont-Blanc** aura un angle propre (aide locale qui finance les sites marchands, contraste avec Chamonix) → candidate pour un run « page ville ». (d) Prochain angle suggéré : maillage ou page ville (contenu 15/12, correction 14/12, mise à jour 13/12) ; Bellegarde/Valserhône seulement si un fait local vérifiable est trouvé. (e) Lundi 21/12 : recherche état de l'art + Business Hub (item 39b) + core update de décembre.

41. **Après le run du 16/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/creation-refonte-site-internet-haute-savoie | grep -c "projets/magnum-securite"` ≥ 1 et « 16 décembre 2026 » servi ; `curl -s https://kotastudio.fr/creation-site-internet-pays-de-gex | grep -c "projets/imperium-hortis"` ≥ 1 ; `curl -s https://kotastudio.fr/quand-refaire-son-site-internet | grep -c magnum-securite` ≥ 1. Ping IndexNow (Haute-Savoie, Pays de Gex, guide refonte, sitemap, llms.txt). (b) **Règle** : quand le résultat de Magnum Sécurité est publié dans `content.js`, mettre au passé la Q4 Haute-Savoie et le lien du guide refonte (texte + `updatedAt` + lastmod + llms.txt). (c) `answerLinks` est désormais disponible sur toutes les pages villes pour lier une étude de cas sous n'importe quelle question ≥ Q4 : ne l'utiliser que si le fait est dans `content.js > projects`. (d) Prochain angle suggéré : contenu ou page ville (maillage 16/12, contenu 15/12). Pistes maillage restantes : guides à 5 liens (réseaux sociaux, location/achat, mentions légales, aides). (e) Lundi 21/12 : recherche état de l'art + Business Hub (item 39b) + core update de décembre.

42. **Après le run du 17/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/accessibilite-site-internet-obligatoire | grep -c FAQPage` ≥ 1 et 200 ; sitemap servi = 36 `<loc>` ; `curl -s https://kotastudio.fr/mentions-legales-obligatoires-site-internet | grep -c accessibilite-site-internet-obligatoire` ≥ 1. Ping IndexNow (nouvelle page, guide mentions légales, sitemap, llms.txt) si pas noté dans l'historique du 17/12. (b) Maillage : la page ne reçoit qu'1 lien contextuel (mentions légales) + footer → pistes : guide sur-mesure/WordPress (Q plugins/widgets), page artisan (artisan qui vend en ligne), guide location/achat. (c) **Revalider chaque trimestre** : jugement au fond Carrefour / appel, audience E.Leclerc (Créteil, 22/09/2026 : issue à chercher), éventuelle harmonisation de l'EN 301 549 au titre de l'EAA ; si changement : texte + `GUIDE_DATES` + lastmod + llms.txt. (d) Dès que Yanis dit ce que Kota fait en accessibilité (voir Hypothèses 17/12) : ajouter une Q/R « données propres au studio » (texte + date). (e) Prochain angle suggéré : maillage (item b) ou données structurées/technique (contenu 17/12, maillage 16/12) ; lundi 21/12 = recherche état de l'art + Business Hub (item 39b) + core update de décembre.

43. **Après le run du 18/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/comment-choisir-une-agence-web | grep -c 'href="/accessibilite-site-internet-obligatoire"'` = 2, idem = 2 sur `/aide-subvention-creation-site-internet` et `/creation-site-internet-artisan`. Pas de ping IndexNow nécessaire (ajout de liens seulement, texte inchangé). (b) Prochain angle suggéré : contenu ou page ville ou technique (maillage 18/12, contenu 17/12, maillage 16/12). Pistes : audit accessibilité de kotastudio.fr lui-même (Hypothèses 17/12, chantier technique sans toucher la DA : textes alternatifs, contrastes, labels de formulaire — à faire seulement si correctif sans risque de rendu) ; question réelle non couverte (SERP + grep des `q:`). (c) Lundi 21/12 : recherche état de l'art + Business Hub (item 39b) + core update de décembre. (d) Échéance commune du 31/12/2026 (item 40b) : prévoir le run de début janvier pour les règlements Rumilly / CCPMB / ECOPROX.

44. **Après le run du 19/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/site-internet-charge-ou-immobilisation | grep -c FAQPage` ≥ 1 et 200 ; sitemap servi = 37 `<loc>` ; `curl -s https://kotastudio.fr/combien-coute-un-site-internet | grep -c 'href="/site-internet-charge-ou-immobilisation"'` = 2. Ping IndexNow (nouvelle page, page prix, sitemap, llms.txt) si pas noté dans l'historique du 19/12. (b) Maillage : le guide ne reçoit qu'1 lien contextuel (page prix) + footer → pistes : guide location/achat (Q coût total), page artisan (Q prix), guide « que préparer » (Q budget). (c) **Janvier 2027** : relire la fiche impots.gouv.fr « régimes réservés aux petites entreprises » 2027 (seuils de franchise, abattements) et le BOFiP BOI-BIC-CHG-20-30-30 ; échéance commune du 31/12/2026 pour les aides (item 40b). (d) Prochain angle suggéré : maillage (b) ou page ville ou technique (contenu 19/12, maillage 18/12) ; lundi 21/12 = recherche état de l'art + Business Hub (item 39b) + core update de décembre.

45. **Après le run du 20/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/site-internet-location-ou-achat | grep -o 'href="/site-internet-charge-ou-immobilisation"' | wc -l` = 2, idem = 2 sur `/creation-site-internet-artisan` et `/que-preparer-avant-de-creer-son-site-internet`. (b) **Lundi 21/12 = recherche état de l'art** (étape 5) + Business Hub (item 39b) + core update de décembre. (c) Prochain angle suggéré : contenu, page ville ou technique (maillage 20/12, contenu 19/12). (d) Échéance commune du 31/12/2026 (item 40b) et relecture fiscale de janvier (item 44c).

46. **Après le run du 21/12** : (a) Vérifier en prod au prochain run : `curl -s https://kotastudio.fr/apparaitre-dans-chatgpt-et-ia-site-local | grep -c "21 décembre 2026"` ≥ 1, `grep -c steadydemand` ≥ 1, `grep -c projets/markus-immobilier` ≥ 1 ; sitemap lastmod 2026-12-21. Ping IndexNow (page IA, sitemap, llms.txt) si pas noté dans l'historique du 21/12. (b) Prochain angle suggéré : maillage ou technique (contenu 21/12, maillage 20/12). Piste maillage : la Q5 est un argument fort pour la fiche Google → lien contextuel depuis `/site-internet-ou-reseaux-sociaux` (Q « La fiche Google Business Profile suffit-elle… ») et depuis la Q « trouvé sur Google et par les IA » de la page artisan vers la page IA (vérifier d'abord le nombre de liens contextuels qu'elle reçoit déjà). (c) Lundi 28/12 : core update de janvier 2027 (date ?), Business Hub. (d) Échéances du 31/12/2026 (item 40b) inchangées.

47. **Après le run du 22/12** : (a) Item 46(b) abandonné : la page IA reçoit déjà 16 liens contextuels. (b) Vérifier en prod que le CSS servi contient « Unbounded Fallback » (voir historique du 22/12). (c) **Règle** : si une police ou une graisse change, recalculer `size-adjust` (largeur moyenne vraie police / Arial sur le texte du site). (d) Piste technique suivante, seule et avec comparaison visuelle : poids du premier chargement de l'accueil mobile (35 images / ~1,2 Mo, LCP ~4,9 s en réseau lent) ; pages chargées à la demande (`React.lazy`), attention au contenu pré-rendu qui ne doit pas disparaître pendant le chargement. (e) Prochain angle suggéré : contenu ou maillage (étude de cas Magnum, Tel & Cash et HCE BTP à 4 liens). (f) Lundi 28/12 : core update de janvier 2027, Business Hub. (g) Échéances du 31/12 (40b) inchangées.

48. **Après le run du 23/12** : (a) Vérifier en prod : page Pays de Gex avec « 23 décembre 2026 » et le lien `insee.fr/fr/statistiques/6444379`. (b) **Prochain chantier : page Annemasse** (« agence web annemasse » en 40,2 ; jamais réécrite depuis le 14/09), même méthode : regarder d'abord les concurrents en `extended`, puis réponses propres à la ville. Le règlement d'aide d'Annemasse Agglo est déjà lu (guide aides) : c'est l'angle propre. (c) Ensuite l'accueil (18,8), sans toucher à sa structure. (d) Lundi 28/12 : core update de janvier, Business Hub. (e) Échéances du 31/12 (40b) inchangées.

49. **Après le run du 24/12** : (a) Vérifier en prod : page Annemasse avec « 24 décembre 2026 » (voir historique du 24/12). (b) **Prochain chantier : l'accueil** (18,8 le 22/12 contre 10,9 avant), sans toucher à la structure validée. (c) **Lundi 28/12 = recherche état de l'art** (étape 5). (d) **Janvier 2027** : Annemasse Agglo a-t-elle modifié son règlement d'aide ? Il figure dans DEUX pages (Q4 Annemasse et Q3 du guide aides). La page des rues piétonnes peut aussi évoluer (travaux avenue et rue de la Gare à partir du 12/01/2027).

50. **Après le run du 25/12** : (a) Item 49(b) fait. (b) **Prochain chantier : page Annecy** (jamais réécrite depuis le 09/09 ; 10 pages dédiées concurrentes vues en `extended` le 25/12, dont boondooa, cocliko, wecomeback, agence-dilo dès 990 €, teaminformatique, swat.studio), même méthode que Pays de Gex et Annemasse : réponses propres à la ville. (c) **Lundi 28/12 = recherche état de l'art** (étape 5). (d) Items 49(d) et échéances du 31/12 (40b) inchangés.


51. **Après le run du 26/12** : (a) Item 50(b) fait. (b) **Prochain chantier : page Haute-Savoie** (cible « refonte site internet Haute-Savoie » ; réponses prix, délai et inclus encore communes aux autres villes ; concurrents vus en `extended` : letacommunication (pages par ville), agence-web-haute-savoie.fr, sj4web, developpe-mon-site, altitude-dev, bluekat, apg-web-conseil). Ensuite Lyon. (c) **Lundi 28/12 = recherche état de l'art** (étape 5) + core update de janvier + Business Hub. (d) **Début 2027** : relire la règle des meublés de tourisme (téléservice national annoncé), Q5 de la page Annecy. (e) Items 49(d) et échéances du 31/12 (40b) inchangés.

52. **Après le run du 27/12** : (a) Item 51(b) fait pour la Haute-Savoie. (b) **Lundi 28/12 = recherche état de l'art** (étape 5) + core update de janvier + Business Hub. (c) **Prochain chantier de contenu : page Lyon** (réponses prix, délai et inclus encore communes ; concurrents vus en `extended` : pilot-in, agence33degres, point-web, unimage, comete, yellowtie, anthony-vidal, sidikoff, jalis, mindblow). Ne pas toucher aux pages pendant la core update de janvier si elle a commencé. (d) Pages encore sur l'ancien modèle : Thonon, Cluses, Chambéry, La Roche-sur-Foron, Rumilly. La nouvelle Q7 Haute-Savoie déconseille les pages villes recopiées : les nôtres doivent respecter ce conseil. (e) Items 49(d) et échéances du 31/12 (40b) inchangés.

---

53. **Après le run du 28/12** : (a) Item 52(c) fait. (b) **Début janvier : échéances du 31/12** (items 40b, 44c, 49d) : règlements d'aide de Rumilly, Pays du Mont-Blanc, Chamonix et Annemasse, puis seuils de TVA 2027. C'est le prochain chantier dès le 01/01, car ces pages peuvent devenir fausses. (c) D'ici là, pages sur l'ancien modèle : Thonon, Cluses, Chambéry, La Roche-sur-Foron, Rumilly. Pas de réécriture si la core update de janvier a commencé (corrections factuelles permises). (d) **Lundi 04/01 = recherche état de l'art**. (e) ZTL de Lyon (Q5) : relire chaque trimestre, les horaires ont changé en 2026.

54. **Après le run du 29/12** : (a) Item 53(c) fait pour Thonon. (b) Pages restantes sur l'ancien modèle, dans cet ordre : Cluses, Chambéry, La Roche-sur-Foron, Rumilly (celle-ci avec les échéances d'aide). Pas de réécriture si la core update de janvier a commencé. (c) **Dès le 01/01 : item 53(b)** (règlements d'aide, seuils de TVA 2027), prioritaire. (d) **Page Thonon à relire début 2027** : tarif 2027 de l'office de tourisme (Q6), téléservice national des meublés annoncé au premier trimestre (Q7) ; même échéance pour la Q5 d'Annecy. (e) **Lundi 04/01 = recherche état de l'art**.

55. **Après le run du 30/12** : (a) Item 54(b) fait pour Cluses. Restent Chambéry, La Roche-sur-Foron, Rumilly. Pas de réécriture si la core update de janvier a commencé. (b) **Dès le 01/01 : item 53(b)** (règlements d'aide, seuils de TVA 2027), prioritaire. Le 31/12, si rien d'autre : Chambéry. (c) **Page Cluses, Q3 : retirer Global Industrie après le 18/03/2027** (garder le SIMODEC du 7 au 10 mars 2028). Le SIMODEC peut aussi servir à la page La Roche-sur-Foron, où il se tient. (d) Item 54(d) inchangé. (e) **Lundi 04/01 = recherche état de l'art**.

56. **Après le run du 31/12** : (a) Item 55(b) fait pour Chambéry. Restent La Roche-sur-Foron, puis Rumilly (avec son aide). Pas de réécriture si la core update de janvier a commencé. (b) **Dès le 01/01 : item 53(b)** (règlements d'aide de Rumilly, Pays du Mont-Blanc, Chamonix, Annemasse ; seuils de TVA 2027), prioritaire. (c) **Page Chambéry à relire en 2027** : tarifs 2027 de l'office de tourisme (Q5, dès leur publication) ; remboursement des cures après l'avis de la Haute Autorité de santé, au plus tard le 01/06/2027 (Q7). (d) Items 54(d) et 55(c) inchangés. (e) **Lundi 04/01 = recherche état de l'art**.

57. **Après le run du 01/01** : (a) Item 56(b) fait pour les aides ; **la partie TVA reste** : relire la fiche 2027 d'impots.gouv.fr dès sa parution (Q2 et Q3 du guide fiscal disent « 2026 », à remplacer seulement par des chiffres officiels). (b) **Lundi 04/01 = recherche état de l'art**. (c) Ensuite : page La Roche-sur-Foron, puis le reste de la page Rumilly (Q1, Q2, Q3, Q5 encore sur l'ancien modèle ; Q4 à garder). Pas de réécriture si la core update a commencé. (d) **Page Sallanches / Pays du Mont-Blanc** : l'angle est maintenant solide (aide jusqu'au 31/12/2027), mais la règle « pas de nouvelle page ville » du 22/12 tient toujours. (e) Aides à relire : crédits 2027 de Rumilly (budget primitif), nouveau règlement de Chamonix, (Re)bond après le 30/06/2027. (f) Items 54(d), 55(c) et 56(c) inchangés.

58. **Après le run du 02/01** : (a) Item 57(c) fait pour La Roche-sur-Foron. Reste Rumilly (Q1, Q2, Q3, Q5 ; garder la Q4 sur l'aide). Rumilly accueille aussi le para-cyclisme sur route des Mondiaux : dates à lire dans le calendrier officiel. Pas de réécriture si la core update a commencé. (b) **Page La Roche-sur-Foron** : retirer la Foire de la Q3 après le 10/05/2027 et la Q7 (Mondiaux) après le 05/09/2027 ; revérifier le programme officiel en juin. (c) **Mondiaux de cyclisme (24/08-05/09/2027)** : même angle possible pour Annecy, Cluses, Annemasse (Vétraz-Monthoux) et Thonon/Évian, seulement si une page est déjà rouverte pour une autre raison, sans copier le texte. (d) **Lundi 04/01 = recherche état de l'art**. (e) Item 57(a) (TVA 2027) non traité le 02/01, toujours ouvert ; items 54(d), 55(c), 56(c), 57(e) inchangés.

## Hypothèses à vérifier

- **2027-01-02 — La Roche-sur-Foron** : (1) un client réel dans le Pays Rochois ? Aucun n'est cité, c'est le principal manque de la page. (2) Le rendez-vous en présentiel y est-il possible (même question que les jours précédents) ? (3) À la fin du projet, le client est-il propriétaire du site et du code, même s'il arrête la maintenance ? La Q1 conseille de poser la question à toute agence : une réponse écrite de Kota serait un vrai argument face aux abonnements.

- **2027-01-01 — Mention de TVA sur les factures (Yanis, à voir avec un comptable ou impots.gouv.fr)** : depuis aujourd'hui, les règles de TVA passent du CGI au CIBS (ordonnance n° 2026-671). Deux sites (legifiscal.fr, synapx.fr) donnent la nouvelle mention « TVA non applicable, article L. 233-3 du CIBS » et disent que l'ancienne « art. 293 B du CGI » reste admise jusqu'au 30/06/2028. **Non confirmé à la source officielle** : Légifrance bloque les robots et la fiche Service-Public n'en parle pas. Le site n'a pas été modifié. Si Yanis confirme : changer `Offer.jsx`, `Process.jsx`, `Faq.jsx`, `content.js`, `jsonld.js` (3 réponses) et llms.txt ensemble.
- **2027-01-01 — Boutique en ligne** : un prix indicatif devient plus utile encore. Les quatre règlements d'aide valables en 2027 (Région, Annemasse, Rumilly, Pays du Mont-Blanc) citent tous les « sites marchands », et c'est la seule offre Kota sans prix.

- **2026-12-31 — Chambéry** : (1) un client réel en Savoie, ou un cabinet de santé ou un hébergement ailleurs ? Aucun n'est cité, c'est le principal manque de la page. (2) Le rendez-vous en présentiel à Chambéry est-il possible (même question que les jours précédents) ?

- **2026-12-30 — Cluses** : (1) un client réel dans la vallée de l'Arve, ou un industriel ailleurs ? Aucun n'est cité, c'est le principal manque de la page. (2) Le formulaire d'un site Kota peut-il recevoir un plan en pièce jointe (PDF, STEP) ? La page n'en parle pas, c'est la première attente d'un acheteur industriel. (3) Le rendez-vous en présentiel à Cluses est-il possible (même question que les jours précédents) ?

- **2026-12-29 — Thonon** : (1) un client réel à Thonon, Évian ou dans le Chablais ? Aucun n'est cité, c'est le principal manque de la page. (2) Le rendez-vous en présentiel à Thonon est-il possible (même question que les 24, 25 et 26/12) ?

- **2026-12-28 — Lyon** : (1) Un avis ou une phrase de Markus Immobilier à publier ? C'est le seul client de l'agglomération lyonnaise. (2) Que paie un client chaque année après la livraison (domaine, hébergement), et à qui ? Sans ce chiffre, impossible de comparer honnêtement avec les abonnements vendus à Lyon. (3) Le rendez-vous en présentiel à Lyon est-il vraiment possible ? (4) **Search Console → Paramètres → « Search generative AI »** : vérifier que le site est inclus, Google en fait maintenant une condition écrite pour les AI Overviews. Relever aussi le rapport « Generative AI » (clics disponibles depuis le 01/12 d'après une source secondaire).

- **2026-12-27 — Haute-Savoie** : (1) une refonte réelle d'un client de Haute-Savoie ? Les deux exemples cités sont sur la Côte d'Azur. (2) Kota met-il en place les redirections 301 lors d'une refonte, et est-ce inclus dans le prix ? La page explique la méthode sans dire que c'est inclus. (3) Quel prix pour refaire une page unique : 790 € ou 1 290 € ? La page dit que la refonte démarre à 1 290 €. (4) Magnum Sécurité : la refonte est-elle en ligne ?

- **2026-12-26 — Annecy** : (1) un client réel à Annecy ou autour du lac ? Aucun n'est cité, c'est le principal manque de la page. (2) Le rendez-vous en présentiel à Annecy est-il bien possible (même question que le 25/12) ? (3) Kota fait-il des sites de réservation pour des locations saisonnières (calendrier, paiement) ? La page parle seulement d'un bouton pour réserver ou écrire.

- **2026-12-25 — Accueil** : (1) Yanis valide-t-il le nouveau title « Agence web en Haute-Savoie, près de Genève » ? (2) **Contradiction à trancher** : la FAQ de l'accueil dit « tout se fait à distance » (texte d'origine, conservé), alors que des pages villes annoncent un suivi « en visio ou en présentiel ». Lequel est vrai ? (3) Position de l'accueil dans Search Console à relever vers mi-janvier.

- **2026-12-24 — Annemasse** : (1) un client réel à Annemasse, Gaillard, Ambilly ou Ville-la-Grand ? Aucun des 3 concurrents ouverts n'en montre : un seul exemple ferait la différence. (2) Un prix indicatif de boutique en ligne : c'est la dépense que l'aide de l'agglomération cite, à partir de 5 000 € HT. (3) Le rendez-vous en présentiel à Annemasse est-il bien possible ?

- **2026-12-23 — Pays de Gex** : (1) un client réel à Saint-Genis, Ferney, Gex ou Divonne ? C'est ce que les concurrents affichent (ZK Studios cite un plombier de Ferney) et ce qui manque à la page. (2) Kota accepte-t-il d'être payé en CHF ? La page dit seulement que le devis est en euros. (3) La traduction est-elle incluse dans les +390 €, ou fournie par le client ?

- **2026-12-22 — Search Console (n° 1, 5 min)** : le TXT est en place, **rien à faire chez OVH**. Yanis : (1) ouvrir Search Console → propriété kotastudio.fr → « Valider » ; (2) soumettre `https://kotastudio.fr/sitemap.xml` ; (3) « Inspection de l'URL » sur `/` et 3-4 pages clés → demander l'indexation ; (4) importer le site dans Bing Webmaster Tools ; (5) **écrire ici si c'est fait**, avec le nombre de pages indexées et le motif affiché pour les autres. Si c'est déjà validé, la page « Indexation des pages » donnera la vraie cause de l'absence.

- **2026-12-21** : la nouvelle Q5 de la page IA dit qu'une entreprise locale a besoin d'une **fiche Google à jour** : c'est d'autant plus vrai pour Kota (AI Mode cite à ~80 % la fiche). Yanis : (1) toujours la photo de l'extérieur manquante sur la fiche ; (2) vérifier que la catégorie principale, la zone desservie, les horaires et le **site** (`https://kotastudio.fr`) de la fiche sont exacts (seule recommandation concrète de l'étude Steady Demand) ; (3) blocage n° 1 inchangé : Search Console (TXT DNS OVH) + Bing Webmaster Tools — 15 semaines sans page indexée visible. ChatGPT s'appuyant sur Bing, Bing Webmaster Tools est le levier direct côté ChatGPT.
- **2026-12-21 — Pare-feu Vercel (à vérifier par Yanis, 5 min)** : des requêtes répétées depuis une IP de datacenter reçoivent un **403 `x-vercel-mitigated: challenge`** (challenge JS) au lieu de la page. Les robots « vérifiés » (Googlebot, Bingbot…) sont normalement exemptés par Vercel, mais je ne peux pas le vérifier d'ici (un faux user-agent Googlebot depuis mon IP ne prouve rien). Yanis : dans Vercel → projet → **Firewall**, regarder (1) si « Attack Challenge Mode » est activé (à désactiver hors attaque réelle), (2) la règle « Bot Protection » / « AI Bots » : les robots de recherche et d'IA utiles (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot) ne doivent pas être challengés ni bloqués, (3) les journaux du Firewall : y a-t-il des requêtes Googlebot / bingbot « challenged » ou « denied » ? Si oui, c'est une cause possible des 15 semaines sans indexation visible. **Contrôle pour les prochains runs** : espacer les `curl` (quelques requêtes seulement) et, sur un 403, regarder l'en-tête `x-vercel-mitigated` avant de conclure à une panne.

- **2026-12-20** : rien de nouveau ; les liens ajoutés reprennent la mention « TVA non applicable, art. 293 B » déjà publiée → **si Kota sort de la franchise de TVA, prévenir** (item 2026-12-19 (1)), car 4 pages lient désormais vers la Q4 du guide fiscal. Blocage n° 1 inchangé : Search Console (TXT DNS OVH) + Bing Webmaster Tools, 15 semaines sans page indexée visible.

- **2026-12-19 — Guide fiscal** : (1) La Q4 repose sur la franchise de TVA de Kota Studio (art. 293 B, publiée sur le site). **Si le chiffre d'affaires de Kota dépasse 37 500 € (seuil services 2026, 41 250 € majoré) ou si Yanis opte pour la TVA, cette Q4 devient fausse** ainsi que les mentions de `Offer.jsx`, `Process.jsx`, `Faq.jsx` et `content.js > legal.company.vat` : Yanis doit prévenir. (2) Les factures Kota portent-elles bien la mention « TVA non applicable, art. 293 B du CGI » ? (obligatoire ; si oui, on peut l'écrire dans la Q4). (3) Seuils de franchise 2027 à relire en janvier sur impots.gouv.fr (fiche 2027) : si changement, Q3 (texte + `GUIDE_DATES` + lastmod + llms.txt).
- **2026-12-19 — Accessibilité du site lui-même** : axe-core = 0 violation automatique sur toutes les pages ; reste à vérifier à la main les contrastes sur fonds texturés et l'absence de sous-titres sur les vidéos de l'accueil (`video-caption` : vidéos muettes de démonstration, donc probablement sans enjeu — à confirmer). Ne pas toucher la DA pour ça.
- **2026-12-17 — Guide accessibilité** : (1) Que fait réellement Kota Studio en accessibilité sur les sites livrés (textes alternatifs, navigation clavier, contrastes, test Lighthouse/lecteur d'écran, niveau WCAG visé) ? Et pour une boutique en ligne : Kota rédige-t-il les « informations sur l'accessibilité » des CGV ? Une réponse vraie = une Q/R propre au studio, la plus citable de la page. (2) Le site kotastudio.fr lui-même n'a pas été audité en accessibilité dans ce run (non requis légalement pour un site vitrine) : à faire un jour en chantier technique, sans toucher la DA.
- **2026-12-16 — Études de cas et page `/projets-3d`** : (1) **Magnum Sécurité** : le nom de domaine et l'hébergement « repris en main » sont-ils aujourd'hui **au nom du client** ? Si oui, une phrase le disant dans l'étude de cas permettrait de la citer comme preuve dans le guide « nom de domaine et propriété du site ». Et dès que le site refait est en ligne : URL + date de mise en ligne (+ un résultat réel s'il y en a), pour remplacer « en cours de refonte » partout. (2) **Imperium Hortis** : date de la mise à jour et URL des versions anglaise/italienne (servirait de preuve datée sur la Q « site en anglais » du Pays de Gex). (3) **`/projets-3d`** est indexable et dans le sitemap, mais 38 des 41 sites sont des designs d'autres studios (Gen Z Web Developer, Wow Sites Club) : est-ce voulu qu'elle soit indexée ? Je ne l'ai **pas** ajoutée à llms.txt pour éviter qu'une IA attribue ces sites à Kota Studio ; à confirmer. (4) Toujours le blocage n° 1 : Search Console (TXT DNS OVH) + Bing Webmaster Tools, 14 semaines sans page indexée visible.

- **2026-12-15 — Guide aides / Pays du Mont-Blanc** : rien de neuf à fournir au-delà des points du 12–13/12 ; le plus utile reste (1) le **prix indicatif d'une boutique en ligne / site marchand** (aujourd'hui « sur devis ») : c'est la seule dépense site que les règlements d'Annemasse, Rumilly et du Pays du Mont-Blanc citent en toutes lettres, et ce prix dirait au commerçant s'il approche des planchers (5 000 € / 10 000 € HT) ; (2) Kota a-t-il des clients ou contacts commerçants à Sallanches, Passy, Saint-Gervais ou Megève ? (3) Search Console (TXT DNS OVH) + Bing Webmaster Tools : 14 semaines sans aucune page indexée visible, c'est toujours le blocage n° 1.

- **2026-12-14 — Business Hub de ChatGPT** : l'aide OpenAI dit maintenant que, hors des États-Unis, certaines fiches locales peuvent être revendiquées par téléphone ou par nom de domaine. **Yanis (5 min)** : ChatGPT → barre latérale → Business Hub → chercher « Kota Studio » (Saint-Julien-en-Genevois). Si la revendication est proposée : choisir le nom de domaine (TXT DNS chez OVH, comme pour Google) ou le 06 15 80 26 19, et noter ici ce qui a été renseigné ; les Insights (mentions, clics) seraient la **première mesure GEO réelle** du site. Si rien n'est proposé : le noter aussi (la Q4 dit « certaines fiches », ça reste exact).

- **2026-12-13 — Guide aides / Rumilly** : rien de nouveau à fournir au-delà des points du 12/12 ; rappel le plus utile : (1) prix indicatif d'une boutique en ligne / site marchand (aujourd'hui « sur devis ») — c'est ce qui permettrait de dire au commerçant de Rumilly ou d'Annemasse si un site marchand Kota atteint seul le plancher de 5 000 € HT ; (2) Search Console (TXT DNS OVH) + Bing Webmaster Tools : 14 semaines sans aucune page indexée visible, c'est le blocage n° 1.

- **2026-12-12 — Rumilly** : (1) Kota a-t-il des clients (ou des contacts) commerçants à Rumilly ou dans l'Albanais ? Un exemple réel renforcerait la page. (2) Un rendez-vous en présentiel à Rumilly (~45 min) est-il réellement possible ? (formule « possible si besoin » identique aux autres villes). (3) Prix indicatif d'une boutique en ligne / site marchand (aujourd'hui « sur devis ») : permettrait de dire si un site marchand Kota atteint seul le plancher de 5 000 € HT de l'aide de Rumilly. (4) Kota peut-il fournir un devis non signé pour un dossier d'aide (même question que pour Annemasse, 09/12).

- **2026-12-11 — Études de cas** : (1) Date de mise en ligne de telandcash.fr (permettrait de citer un délai réel « mise en ligne → 1er sur Google à Angers » dans le guide délais). (2) Les échanges avec Markus Immobilier, Tel & Cash et HCE BTP se sont-ils faits entièrement à distance ? Si oui, la Q3 du guide « choisir une agence » pourra le dire explicitement (aujourd'hui elle décrit seulement la méthode générale). (3) Kota a-t-il des clients réels à Annecy, Annemasse, Thonon, Chambéry… ? Si oui, une étude de cas locale serait le meilleur contenu possible pour les pages villes (aujourd'hui seule Lyon a une preuve proche : Villeurbanne). (4) Résultat de Magnum Sécurité dès la mise en ligne.

- **Guide aides (2026-12-09)** : (1) Kota Studio peut-il fournir un devis détaillé non signé pour un dossier d'aide, et accepte-t-il d'attendre l'accusé de réception avant l'acompte ? Si oui, la Q6 pourra le dire (« Chez Kota Studio… »). (2) Prix indicatif d'une boutique en ligne (aujourd'hui « sur devis ») : permettrait de dire si elle atteint seule le plancher de 5 000 € HT d'Annemasse Agglo. (3) Yanis a-t-il des clients commerçants à Annemasse/Gaillard/Ville-la-Grand ? Un exemple réel renforcerait la Q3.

- **2026-12-07 — La Roche-sur-Foron** : Kota a-t-il (ou a-t-il eu) des clients dans le Pays Rochois ? Un rendez-vous en présentiel y est-il réellement possible (la page dit « possible si besoin », comme les autres villes) ? Si Yanis adhère à l'UCAPR ou connaît un commerçant rochois client, un lien depuis l'annuaire de l'UCAPR / de l'Office de Tourisme serait un vrai signal local.

- **Guide « mentions légales » (2026-12-04)** : (1) Kota rédige-t-il et intègre-t-il la page mentions légales / politique de confidentialité des sites clients (et, si oui, est-ce inclus dans le forfait) ? Si oui, une Q/R « Chez Kota Studio… » pourra le dire. (2) Les sites livrés ont-ils un bandeau cookies, ou sont-ils faits sans traceur non essentiel ? (3) **Site de Kota lui-même** : la page /mentions-legales cite Vercel sans téléphone (exigé par l'art. 1-1 I 4°) ; le widget Calendly est chargé avec `hide_gdpr_banner` (bandeau cookies Calendly masqué) alors qu'il ne se charge qu'à la demande — à faire valider par Yanis (risque CNIL faible mais réel). Ne rien changer sans accord.
- **Guide « location ou achat » (2026-12-02)** : (1) Yanis confirme-t-il que Kota Studio ne propose **jamais** de paiement en mensualités ni de location financière ? Si oui, la Q7 pourra le dire explicitement (argument fort face aux vendeurs de sites en leasing). (2) Une fois le site livré, que paie le client chaque année (domaine, hébergement) et à qui ? (3) Le domaine et l'hébergement sont-ils au nom du client, et quels droits (code, design) lui sont cédés après le solde ? Ces 3 réponses manquent aussi à la page propriété et au guide « Que préparer ». (4) Un paiement en plusieurs fois (au-delà de 50 % / 50 %) est-il possible ? Ne rien écrire avant réponse.


- **Page Chambéry (2026-11-29)** : Yanis confirme-t-il vouloir prospecter en Savoie (Chambéry, Aix-les-Bains) ? La page dit « suivi en visio, rendez-vous en présentiel possible si besoin » comme pour Lyon. Si non, retirer l'entrée de `cities.js`, du footer, de `index.html` (areaServed), du sitemap et de llms.txt. Si un client savoyard existe déjà, le citer (avec accord) renforcerait fortement la Q1.

- **Guide « délais Google » (2026-11-28)** : (1) Que recouvre exactement « Google » à la mise en ligne (jour 14) : Kota crée-t-il la propriété Search Console du client et y soumet-il le sitemap ? Crée-t-il ou optimise-t-il la fiche Google Business Profile ? Si oui, la Q7 peut le dire précisément (fort différenciant : aucun concurrent ne le publie). (2) Contenu et prix de l'option « SEO avancé » (toujours « sur devis »).

- **Guide « Que préparer » (2026-11-25)** : (1) Qui achète et au nom de qui est enregistré le nom de domaine d'un client sans domaine ? Coût domaine + hébergement inclus la 1re année, et après ? (réponse attendue aussi pour la page artisan). (2) Si le client fournit ses contenus ou ses retours en retard, le délai de 14 jours est-il simplement décalé d'autant ? (3) Formats acceptés pour logo/photos (et Kota peut-il utiliser des photos libres de droits si le client n'en a pas ?). (4) Le client peut-il envoyer ses éléments par WhatsApp / lien de partage ? Chaque réponse permettrait d'ajouter une phrase vraie au guide.

- **Page Cluses (2026-11-24)** : (1) Yanis a-t-il un client (ou un prospect) dans la vallée de l'Arve, en particulier un sous-traitant industriel ? Un exemple réel renforcerait fortement la Q4. (2) Confirmer le présentiel possible à Cluses (~50 km). (3) Le formulaire de contact peut-il recevoir un fichier (plan de pièce) ? Si oui, l'ajouter à la Q4.

- **Page Pays de Gex (2026-11-20)** : (1) Yanis a-t-il des clients à Saint-Genis-Pouilly, Ferney-Voltaire, Gex ou Divonne ? Un exemple local renforcerait la page. (2) Confirmer qu'un rendez-vous en présentiel dans le Pays de Gex est possible (la page dit « possible si besoin »). (3) Langue supplémentaire à +390 € : est-ce bien **par langue**, et la traduction est-elle fournie par le client ou incluse ? (la page dit « +390 € par langue », sans plus).

- **Page Thonon (2026-11-18)** : (1) Yanis a-t-il déjà un client à Thonon / Évian / dans le Chablais ? Un exemple réel renforcerait fortement la page. (2) Confirmer qu'il se déplace bien jusqu'à Thonon pour un rendez-vous en présentiel (la page dit « possible si besoin », comme pour Annecy/Annemasse).

- **Page artisans (2026-11-17)** : (1) Yanis peut fournir 1–2 phrases vraies sur le projet HCE BTP (ce que le client voulait, ce qui a été fait) pour étoffer l'encadré « Exemple réel » et la page projet (en noindex tant qu'elle est vide). (2) Préciser si le nom de domaine et l'hébergement sont inclus la 1re année et ce qu'ils coûtent ensuite : c'est la question n°1 des artisans dans les guides concurrents (« coût réel sur 3 ans »), la page ne peut pas y répondre aujourd'hui. (3) Autres clients artisans réels ? Ils permettraient des pages métier non minces.

- **Site client Margaux CDR hors ligne (2026-11-15)** : `margauxcdr.com` ne résout plus (zone DNS refusée par les serveurs Cloudflare du domaine — zone supprimée de Cloudflare ou domaine non renouvelé ?). La carte de la grille Réalisations de l'accueil mène à une erreur. Yanis doit soit faire réparer le DNS (client), soit décider de retirer/masquer la carte (`home: false` dans content.js, comme Sensoria). Une fois réglé : remettre le lien dans llms.txt (lignes 15 et 43).
- **Pages projet (2026-11-15)** : en noindex automatique tant que leur contenu est « Bientôt disponible ». Pour les rendre utiles (et indexables), Yanis doit fournir pour chaque projet : le défi du client, l'approche, le résultat (sans chiffre inventé), 3 points « recette ». Puis remettre l'URL dans le sitemap.

- **Adresse exacte (2026-11-14) — IMPORTANT pour le NAP** : le site écrit « 13 rue du Docteur Paluel » (index.html, jsonld.js, content.js, llms.txt), mais la Base Adresse Nationale officielle donne « 13 **Avenue** du docteur **Palluel**, 74160 Saint-Julien-en-Genevois ». Yanis doit vérifier ce qu'affiche la fiche Google Business : si la fiche dit « Avenue du Docteur Palluel », il faut aligner tout le site dessus (un seul run, sed ciblé + vérif) ; si la fiche dit « rue du Docteur Paluel », il vaut mieux corriger la fiche ET le site vers l'adresse officielle. Ne rien changer tant que ce n'est pas tranché.
- **URLs des profils à relier en `sameAs` (2026-11-14)** : lien exact de la fiche Google Business (maps.app.goo.gl ou ?cid=), profil Malt, profil Contra, Instagram éventuel — à fournir pour compléter le `sameAs` (aujourd'hui TikTok seul).

- **Pratique réelle (2026-10-05)** : pour `/site-internet-ou-reseaux-sociaux`, Yanis peut fournir un cas concret (client venu de TikTok → site) et dire si la landing page sert bien de lien en bio ; rien n'a été affirmé là-dessus.

- **Propriété domaine/hébergement/droits (2026-10-02)** : Yanis doit dire qui est titulaire du
  domaine des sites clients, qui paie/gère l'hébergement, et si les droits sont cédés au
  client (et quand), pour que `/nom-de-domaine-et-propriete-du-site` affirme la pratique réelle.
- **Site client et GEO (2026-10-01)** : Yanis doit confirmer si les sites livrés aux clients
  incluent bien FAQ/JSON-LD/sitemap/texte pré-rendu, pour pouvoir l'écrire sur la page GEO.

- **Nombre de pages inclus (2026-09-30)** : Yanis doit dire combien de pages comprend
  le "site sur-mesure" à 1 290 € et si l'espace admin permet d'ajouter des pages, pour
  le préciser sur `/quelles-pages-pour-un-site-vitrine`.
- **Stack réelle à annoncer (2026-09-29)** : Yanis doit préciser si le site client
  est codé à la main (React/HTML) ou monté sous Webflow/Framer (`process` les cite),
  pour pouvoir nommer la techno sur la page sur-mesure sans risque.

_Ce que Yanis doit fournir — rien n'a été inventé pour combler ces trous :_

- **Adresse postale complète du siège** (mentions légales `legal.company.address`
  est un placeholder). Nécessaire pour : cohérence NAP avec la fiche Google
  Business, et pour renforcer le JSON-LD `ProfessionalService`/`Service` avec
  une vraie `PostalAddress` (actuellement absente, ce qui affaiblit le signal
  local SEO).
- SIRET, forme juridique, capital social, TVA intracommunautaire, email de
  contact, nom du directeur de publication (tous placeholders dans
  `legal.company`).
- Confirmer que la fiche Google Business Profile ("Kota Studio, Concepteur
  de sites Web, Saint-Julien-en-Genevois") porte bien le même nom exact,
  la même adresse et le même téléphone que ceux qui seront publiés sur le
  site une fois l'adresse fournie.
- Vrais logos clients (actuellement "LOGO" en placeholder dans la marquee).
- `liveUrl` de chaque projet du portfolio (actuellement `"#"`).
- Descriptions réelles des 4 projets (défi / approche / résultat / recette).
- Vrais témoignages clients.
- Confirmation de l'angle pour la page "Genève" : Kota Studio se
  positionne-t-il comme freelance ou agence pour ce marché suisse ? La
  requête réelle ("freelance création site internet Genève") suggère un
  positionnement différent de "agence" utilisé ailleurs — à clarifier avant
  d'écrire cette page pour ne pas sonner faux.
- **Localisation réelle des clients "Markus Immobilier" et "Sensoria"**
  (2026-09-16) : `llms.txt` affirmait depuis le premier commit SEO
  "Lyon/Villeurbanne" pour Markus Immobilier et "Belgique" pour Sensoria,
  sans que cette info existe ailleurs sur le site — retiré aujourd'hui
  (voir "Chantiers faits" et "Erreurs commises et corrigées"). Si ces
  localisations sont exactes, Yanis peut les confirmer pour qu'elles
  soient réintégrées (utile pour un futur maillage géographique, ex. un
  lien vers la page Lyon depuis la fiche Markus Immobilier si le client
  est bien basé à Lyon/Villeurbanne).
- **Fonctionnalités réelles des projets Tel & Cash et Markus Immobilier**
  (2026-09-22) : `llms.txt` affirmait depuis le tout premier commit SEO un
  "back-office" avec "SEO, statistiques" pour Tel & Cash, et une
  "estimation immobilière en ligne" avec "SEO local" pour Markus
  Immobilier — sans que `content.js` (ni aucune autre page) ne confirme ces
  fonctionnalités. Retiré aujourd'hui par prudence (voir "Chantiers faits"
  et "Erreurs commises et corrigées"). Si ces fonctionnalités sont bien
  réelles, Yanis peut les confirmer pour qu'elles soient réintégrées dans
  `llms.txt` et, idéalement, utilisées pour remplir les sections `defi`/
  `approche`/`resultat` de ces 2 pages projet (actuellement "Bientôt
  disponible").
- **Coût de la maintenance mensuelle et du pack SEO** (2026-09-10) :
  `content.js > offer.extras` liste "Maintenance mensuelle" et "SEO avancé"
  avec le prix "sur devis" pour les deux — jamais un montant réel. La
  nouvelle page `/combien-coute-un-site-internet` répond à "le prix
  inclut-il le SEO ?" mais ne peut pas donner de montant. Dès que Yanis
  fournit un prix (ou une fourchette) pour ces deux options, une 6e
  question peut être ajoutée à cette page sans changer sa structure.

---

## Erreurs commises et corrigées

- **2027-01-01** : le guide aides disait que la Région ne citait pas le site internet. C'était vrai de la fiche, pas du règlement lié en bas de cette fiche (révisé le 29/05/2026), qui cite les « sites marchands ». Le guide citait aussi le règlement 2025 du Pays du Mont-Blanc, déjà remplacé depuis septembre, et demandait de vérifier une reconduction de Rumilly votée depuis novembre. Leçon : ouvrir le règlement, pas seulement la fiche, et chercher les délibérations récentes avant de publier.

- **2026-12-28** : la Q2 de la page IA citait une documentation Google du 10/12/2025, supprimée le 02/12/2026. Le run du 21/12 avait modifié cette page sans contrôler ce lien. Corrigé. Leçon : le lundi, lire developers.google.com/search/updates et comparer aux liens Google cités sur le site.

- **2026-12-23** : le journal du 20/11 concluait qu'aucune agence n'avait de page dédiée au Pays de Gex. **C'est faux** : au moins 8 en ont une (codecircle dès 1 500 €, zkstudios, codegraphique, wpop, kreaxion, apg-web-conseil, supaco-digital, creation-site-internet-paysdegex.com). Même constat pour Saint-Julien (boondooa, abc-idea, netivia, websaas dès 249 €, v-web, amj74, webfrance dès 999 €, dieupart, altitude-dev). Cause : le mode `standard` de WebSearch ne remonte presque que des annuaires. Les conclusions « SERP faible » écrites pour les autres villes sont donc douteuses. Leçon : évaluer la concurrence en mode `extended`.

- **2026-12-22** : les runs de décembre demandaient encore à Yanis « Search Console (TXT DNS OVH) » alors que le TXT est publié depuis le 11/11 (vérifié et noté à l'époque, puis perdu de vue). Consigne trompeuse : elle envoyait Yanis chez OVH pour rien alors qu'il reste un clic « Valider ». Corrigé en tête de journal. Leçon : revérifier dans le DNS avant de répéter une demande, ne pas recopier la phrase de la veille.

- **2026-12-11** : le guide « choisir une agence » (rédigé le 24/09) disait « Kota Studio accompagne par exemple des clients à Annecy, Annemasse ou Lyon » et titrait « Villes où Kota Studio accompagne déjà des clients » au-dessus des 10 pages villes, alors que le journal du 24/09 justifiait seulement « pas de bureau dans ces villes ». Affirmation non étayée → remplacée par les 3 clients réels des études de cas (Villeurbanne, Angers, Jura/Ain) et un titre neutre. Leçon : relire chaque phrase « nos clients… » contre `content.js > projects`.

- **2026-11-26** — Décision du 12/11 « pas de `dateModified` dans le JSON-LD (gain marginal) » revue : les pages affichaient une date que les moteurs ne pouvaient lire qu'en parsant le texte. Corrigé (voir "Chantiers faits"). Leçon : quand l'objection est un risque d'écart entre deux sources, supprimer la double source plutôt que renoncer au balisage.

- **2026-11-16** — La redirection www → apex du 11/11 (`source: "/:path*"`) ne couvrait pas la racine : `www.kotastudio.fr/` est resté en 200 du 11/11 au 16/11. Erreur de vérification : seules des sous-pages (`/agence-web-lyon`, `/x`) avaient été testées. Corrigé par une règle `source: "/"` dédiée. Leçon : toute règle de redirection se teste sur la racine ET une sous-page.

- **2026-11-13** : la réécriture SPA `/(.*) → /index.html` de `vercel.json` (présente depuis le début, et explicitement constatée le 08/09 : « route inconnue toujours 200 avec fallback SPA ») a été jugée normale pendant deux mois alors qu'elle créait des soft 404 avec le canonical de l'accueil. Corrigé (voir "Chantiers faits"). Leçon : une fois toutes les routes pré-rendues, le fallback SPA n'a plus de raison d'être ; tester une URL inexistante fait partie de l'audit technique.

- **2026-11-12** : la refonte du 07/10 a fait passer le process de 6 à 5 étapes sans que les FAQ des pages villes et de la page prix soient mises à jour (« 6 étapes détaillé ci-dessous » au-dessus d'une liste de 5). Resté en ligne 36 jours, non vu par les runs de mesure. Leçon : après toute modification de `content.js`, grep les nombres/délais/prix recopiés en dur dans `cities.js` et `jsonld.js`.

- **2026-11-11** : ce run a d'abord cru que les commits du 09/11 et du 10/11 n'étaient pas sur `origin/main` — faux : `git fetch origin main claude/...` avait échoué en entier (branche distante inexistante), `origin/main` était donc périmé. Corrigé ici. Leçon : faire `git fetch origin main` SEUL. Autre leçon : les runs précédents avaient conclu « TXT absent » sans revérifier ; tester `curl -s "https://dns.google/resolve?name=kotastudio.fr&type=TXT"` à chaque run (dig peu fiable dans le sandbox).

- **2026-09-25** — Faux positif de process (pas une erreur poussée en
  production, rattrapée avant tout chantier) : un premier test du maillage
  interne avec `curl "<url>" | grep -oE '<a href="[^"]*"' | sort -u` sur
  plusieurs pages a semblé montrer qu'elles ne contenaient QUE des liens
  `mailto:`/`wa.me`, suggérant un trou de maillage interne majeur. En
  sauvegardant la même page dans un fichier (`curl -o page.html` puis `grep`
  sur le fichier) au lieu d'un pipe direct, le même `grep` a retrouvé tous
  les liens internes réels (villes, guides, ancres home) — le pipe direct
  avait donné un résultat tronqué ou incohérent au moins une fois sur ce
  dépôt, cause exacte non identifiée (buffering de `curl`/`grep` en pipe sur
  une réponse volumineuse ?). Leçon pour les prochains runs : pour tout
  contrôle de contenu HTML en production via `curl | grep`, si le résultat
  semble anormalement pauvre ou contredit ce que montre le code source,
  refaire le test en sauvegardant la réponse dans un fichier avant de
  grep — ne jamais conclure à un vrai problème sur la seule base d'un
  `curl | grep` en pipe direct qui donne un résultat surprenant.
- **2026-09-22** — Gap trouvé dans du code antérieur au journal (même
  catégorie que le 09-16 et le 09-08) : `llms.txt` affirmait depuis le tout
  premier commit SEO (`7216b4e`) des fonctionnalités précises pour 2
  projets du portfolio (back-office/statistiques pour Tel & Cash,
  estimation immobilière en ligne/SEO local pour Markus Immobilier) sans
  qu'aucune autre partie du site ne les confirme. Le fix du 09-16 avait
  retiré les localisations clients non sourcées du même fichier mais
  n'avait pas audité le reste des descriptions de projet — preuve qu'un
  correctif ciblé sur un type d'erreur trouvé par hasard ne garantit pas
  qu'il n'y en a pas d'autres du même type ailleurs dans le même fichier.
  Corrigé aujourd'hui par un audit complet, ligne par ligne. Leçon pour les
  prochains runs : quand une affirmation non sourcée est trouvée dans un
  fichier, traiter ça comme un signal pour auditer tout le fichier, pas
  seulement corriger la ligne fautive trouvée par hasard.
- **2026-09-21** — `git fetch origin main --quiet` (réf unique) a laissé un
  `origin/main` local **périmé** en tout début de ce run (7ee625b, commit du
  09-14, alors que le vrai `main` distant était déjà à 3ca1b15, le tip du
  09-20) — a bien failli faire croire à tort à 6 jours de retard entre
  `main` et la production (voir "État des lieux"). Seul un `git fetch origin
  --quiet` complet (toutes les branches, pas seulement `main`) a rafraîchi le
  cache correctement. C'est le 4e run consécutif (09-16, 09-17, 09-20, 09-21)
  où un fetch partiel donne un résultat périmé sur ce dépôt, malgré des
  formulations différentes à chaque fois (réf unique, réf unique + réf
  absente) — la leçon du 09-17/09-20 ("ne jamais combiner 2 réfs dans un seul
  fetch") était donc incomplète : le vrai risque n'est pas la combinaison de
  réfs, c'est **tout fetch partiel** sur ce dépôt. Nouvelle règle pour les
  prochains runs : toujours vérifier l'état de `main` avec un `git fetch
  origin --quiet` **complet** (sans restriction de réf) avant toute
  conclusion sur son SHA, jamais un fetch restreint à une seule branche, même
  documenté comme fiable par un run précédent.
- **2026-09-20** — Incident d'environnement (pas un bug du site) : en testant
  une technique pour rendre le module `playwright` global résolvable en ESM
  depuis un script de test temporaire, une commande `ln -sfn <cible mal
  formée> /dev/null` a écrasé le device `/dev/null` par un symlink cassé
  (pointant vers `/`), cassant toute redirection shell et, plus grave,
  `git status`/`git diff` eux-mêmes (qui ouvrent `/dev/null` en interne).
  Corrigé dans la foulée (`rm -f /dev/null && mknod -m 666 /dev/null c 1 3`),
  aucun impact sur le dépôt ni sur le site. Leçon pour les prochains runs :
  ne **jamais** utiliser `/dev/null` comme nom de lien de destination dans une
  commande `ln`/`mv`/`cp` sans vérifier au préalable que la cible source est
  un chemin absolu correct et déjà testé isolément — une erreur de chemin
  relatif suffit à transformer une commande anodine en incident qui bloque
  Git. Pour rendre `playwright` (préinstallé globalement) résolvable en ESM
  depuis un script, préférer créer le symlink dans `node_modules/playwright`
  du projet (technique déjà documentée le 09-10/09-14), jamais toucher à quoi
  que ce soit sous `/dev`.
- **2026-09-16** — Le commit du 09-15 (`7703663`/`c002315`, prerendering du
  corps de page) avait été poussé sur la branche de session
  `claude/cool-johnson-2048y0` et jamais mergé sur `main` — aucune PR
  ouverte, aucun merge. Autrement dit, le chantier du 09-15, documenté
  dans ce journal comme "fait" et "poussé sur main", **n'était en réalité
  jamais allé en production**. Trouvé uniquement parce que l'étape 2
  (mesurer avant d'agir) a comparé `git log` de `main` au dernier commit
  de journal, pas seulement lu le journal. Corrigé en tout début de ce
  run (fast-forward de `main`). Leçon pour les prochains runs : la
  vérification "`git log` sur `main`" à l'étape 2 doit explicitement
  confirmer que HEAD de `main` correspond au dernier commit documenté
  dans le journal — pas seulement que le code est cohérent avec ce que le
  journal décrit, qui peut être vrai même si le commit n'est que sur une
  branche non fusionnée.
- **2026-09-16** — Gap trouvé dans du code antérieur au journal (même
  catégorie que le bug de canonical du 09-08) : `llms.txt` affirmait des
  localisations clients précises ("Lyon/Villeurbanne", "Belgique")
  jamais présentes dans `content.js` ni vérifiées par Yanis, en place
  depuis le tout premier commit SEO. Un crawler IA lisant `llms.txt` (le
  fichier pensé justement pour être une source fiable pour les LLM)
  aurait pu citer ces localisations comme des faits. Corrigé aujourd'hui.
  Leçon : `llms.txt` doit être audité pour des affirmations non sourcées
  ailleurs sur le site, pas seulement tenu à jour au fil des nouvelles
  pages — à refaire une fois, en lisant chaque ligne de `llms.txt` contre
  `content.js`, si un futur run a du temps disponible.

- **2026-09-08** — Ce n'est pas une technique appliquée par un run
  précédent qui s'est avérée mauvaise, mais un gap trouvé dans du code
  antérieur au journal : `ProjectPage.jsx` (page projet, existante avant le
  début du suivi SEO/GEO) ne corrigeait jamais le `<link rel="canonical">`
  côté client, contrairement à `CityPage.jsx` créé hier qui le faisait pour
  les pages villes. Leçon pour les prochains runs : sur ce site (SPA sans
  SSR), ne pas supposer qu'un pattern SEO appliqué sur un type de page
  (title/description/canonical mis à jour en JS) est forcément appliqué de
  façon cohérente sur les autres types de page — vérifier chaque
  composant de page individuellement, pas seulement le plus récent.

---

## Techniques apprises

- **2027-01-01** : pour suivre une aide locale, lister les délibérations avec l'API WordPress de la mairie (`/wp-json/wp/v2/media?after=AAAA-MM-JJ&per_page=100&orderby=date`), puis lire les PDF scannés en image (`pdftoppm -png`). L'objet « prolongation du dispositif » peut être caché dans une convention avec la CCI. ccpmb.fr a migré vers 2026.ccpmb.fr. Le règlement de la Région se télécharge par Playwright après ouverture de la fiche (curl reçoit du HTML).

- **2026-12-28 (lundi)** : (1) **Guide Google « AI optimization »** (developers.google.com/search/docs/fundamentals/ai-optimization-guide, màj 09/12/2026) : remplace la page « AI features ». Conditions : page indexée avec extrait, site inclus dans les fonctions d'IA générative de Search Console. llms.txt ignoré par Google, sans effet ni positif ni négatif ; données structurées non requises pour l'IA. **Applicable** : Q2 corrigée ; llms.txt reste utile au mieux pour d'autres services, ne pas y passer trop de temps. (2) **Core update de janvier 2027** : pas commencée (status.search.google.com, lu ce jour). (3) **Business Hub** (aide OpenAI, « Updated: 4 days ago ») : toujours certaines fiches hors des États-Unis, sans liste de pays ; OpenAI cite en plus Cloudflare comme méthode de vérification. Q4 de la page IA toujours exacte. (4) Études de citations locales (Rankry, nov. 2026, et d'autres) : éditeurs, données américaines, chiffres contradictoires entre elles ; non reprises sur le site.

- **2026-12-27** : Wix a lancé un export de code pour les sites faits avec son éditeur Studio Two (support.wix.com, page en bêta, lue via WebFetch), mais les autres sites Wix restent liés à ses serveurs. Ne pas écrire « impossible » sans nuance.

- **2026-12-26** : les pages HTML d'annecy.fr arrivent vides depuis ce run (curl et WebFetch), mais ses PDF (`/fileadmin/...`) se téléchargent avec `curl` et se lisent avec `pdftotext -layout`. Toujours lire les notes de bas de page : le 42 % néerlandais date de 2019, pas de 2022.

- **2026-12-23** : le registre .ch accepte un titulaire sans adresse en Suisse, mais peut exiger d'en désigner une sous 30 jours à la demande d'une autorité suisse (SWITCH, CG art. 2.6). Une facture en devise doit porter la contre-valeur en euros et le taux (economie.gouv.fr, 05/09/2025 ; page lue via les extraits de recherche, accès direct refusé en 403). Réutilisable pour Annemasse.

- **2026-12-22 — CLS et polices** : `size-adjust` + `ascent/descent-override` sur une police locale suppriment le saut de texte sans télécharger quoi que ce soit. Borner par `unicode-range` au sous-ensemble de la vraie police, sinon les flèches et symboles changent de dessin dans le rendu final. Arial et Roboto demandent presque le même ratio (écart ~1 % en Instrument Sans). Seuil Google CLS : 0,1.

- **2026-12-21 (lundi)** : (1) **Core update de décembre 2026 lancé le 02/12, terminé le 18/12** (status.search.google.com, lu le 21/12 : « December 2026 core update », durée 23 j 19 h depuis la pré-annonce du 24/11 ; seroundtable.com/google-december-2026-core-update-done-42784.html : début 02/12, fin 18/12 5 h 09 ET, Google n'a confirmé le déploiement que le 16/12). Spam update 08/12 (1 j 4 h) inclus dedans. **Core update de janvier 2027 pré-annoncé le 16/12**, sans date. Applicable : rien (site non indexé) ; ne pas réécrire de contenu en réaction, ni pendant celui de janvier. (2) **AI Mode et AI Overviews citent des sources opposées pour le local** (Steady Demand, 22/08/2026 rév. 09/09 : AI Mode 79,8 % Maps/fiche Google, AIO 70,7 % site de l'entreprise ; BrightLocal, 13/11/2026 : fiche Google = source n° 1 des deux outils Google, quasi absente de ChatGPT qui s'appuie sur les sites + annuaires/Bing ; données américaines). **Applicable** : (a) appliqué sur la page IA (Q5) ; (b) pour les clients Kota et pour Kota : fiche Google exacte (catégorie, zone, horaires, lien du site) = levier AI Mode ; site indexable avec réponses directes = levier AI Overviews ; Bing indexé = levier ChatGPT. (3) Business Hub OpenAI relu : texte inchangé depuis le 14/12 (« Updated: yesterday » encore, France non nommée).

- **2026-12-15 (mardi)** : (1) Deux intercommunalités voisines appliquant le même cadre régional (« Financer l'investissement de mon point de vente ») peuvent avoir des listes de dépenses **opposées** pour le site internet (CCPMB : sites marchands éligibles ; CCVCMB/ECOPROX : exclus) → ne jamais extrapoler un règlement à la commune d'à côté ; lire chaque PDF. (2) Technique : `curl` échoue en TLS sur certains sites de collectivités (chaîne de certificats incomplète côté serveur, ex. ccpmb.fr) même avec le bundle du proxy ; **WebFetch** récupère quand même le PDF et l'enregistre localement (chemin donné dans le résultat) → `pdftotext -layout` dessus. Ne jamais désactiver la vérification TLS.


- **2026-12-14 (lundi)** : (1) **ChatGPT Business Hub ouvert en partie hors des États-Unis** (source primaire help.openai.com/en/articles/20001635, « Updated: yesterday » au 14/12) : fiches locales revendicables « outside the U.S. » pour certaines, par téléphone (SMS/WhatsApp/appel) ou domaine (TXT DNS, meta, fichier HTML) ; agent conversationnel pour les entreprises avec site, y compris hors US, publié automatiquement 3 jours après qu'il est prêt sauf désactivation ; Insights mentions/clics sur 7 ou 28 jours ; une « mention » locale = ChatGPT affiche la fiche ou un lien/citation qui identifie le lieu. Pas d'effet sur la visibilité. **Appliqué** : Q4 de la page IA corrigée ; action Yanis notée. Corrige la note du 30/11 (« toujours US seulement ») et celle du 07/12, devenues obsolètes. (2) Search Status Dashboard (status.search.google.com, lu le 14/12) : **December 2026 spam update** le 08/12, durée 1 j 4 h (terminé) ; **core update de décembre** toujours affiché « Information » du 24/11, pas démarré (sources secondaires SEJ & co. : non lancé au 11/12). Rien d'applicable (site non indexé) ; ne pas modifier de contenu en réaction pendant son déploiement.

- **2026-12-07 (lundi)** : (1) **Core update de décembre 2026 pré-annoncé** le 24/11 sur le Search Status Dashboard (« scheduled to be released in December 2026 »), **pas lancé au 07/12** (porte-parole Google : « We don't have a date yet », « not imminent » — seroundtable.com/google-december-2026-core-update-42615.html). Cible annoncée : meilleure compréhension et classement « for longer and more complex questions » + résultats personnalisés. Applicable : conforte le format Q/R en questions longues et naturelles (H2 = la question entière) ; ne rien réécrire en réaction pendant le déploiement. Nouvelle doc Google « stay-informed » sur les délais de pré-annonce. (2) **Search Ranking Hub** (24/11) : page « principles for ranking results » (developers.google.com/search/docs/ranking/principles-for-ranking-results, màj 2026-11-24) ; bouton « Submit feedback » dans Search Console après une mise à jour (propriétaires vérifiés, sans effet manuel sur une URL) ; contexte : exigence de classement équitable de la CMA britannique, conformité au 17/12/2026 (ppc.land). (3) **Contrôle « Search generative AI » dans Search Console** (support.google.com/webmasters/answer/16908024) : inclure / exclure le site des AI Overviews, AI Mode et Discover IA, au niveau de la **propriété** ; n'est pas un signal de classement ailleurs ; distinct de Google-Extended (entraînement, pas un signal de classement). Déploiement partiel selon les sources. + **Rapport de performances « Generative AI »** dans Search Console (developers.google.com/search/blog/2026/06/gen-ai-performance-reports, support answer 16984139) : impressions, pages, pays dans les fonctionnalités IA. **Applicable** : notre robots.txt (`Allow: /`, aucun bloc Google-Extended) est correct ; dès que Search Console est validée, vérifier que le site est « inclus » et utiliser ce rapport = **première vraie mesure GEO côté Google**. (4) ChatGPT Business Hub : toujours « fiche US existante » pour les commerces locaux (sources secondaires rankability, siecledigital 12/11) ; une entreprise « en ligne » pourrait revendiquer ailleurs — non confirmé par OpenAI, Q4 de la page IA inchangée.
- **2026-11-30 (lundi)** : (1) **Core update de novembre 2026 terminé le 24/11** (dashboard Google : « The rollout was complete as of November 24, 2026 », cité par searchenginejournal.com 24/11 et searchengineland.com) ; effets visibles dès ~13-14/11 (Glenn Gabe). Plusieurs sources secondaires disent qu'un **core update de décembre** est pré-annoncé sans date — non vérifié à la source, à recontrôler lundi prochain. Applicable : rien (site non indexé) ; ne pas modifier de contenu existant en réaction. (2) **ChatGPT Business Hub** (help.openai.com/en/articles/20001635, page mise à jour fin novembre) : toujours « Local stores and restaurants can currently claim only an existing U.S. listing » ; vérification possible par TXT DNS, e-mail ou téléphone ; Persona requis pour les Insights. La Q4 de la page IA reste exacte, pas de mise à jour. (3) Tendances AI search (sources secondaires / études d'éditeurs, directionnelles seulement) : Perplexity cite environ 2× plus d'URL par réponse (9 → 18, Search Engine Land 25/11) mais avec une corrélation négative citations ↔ clics ; tests Google sur l'affichage des citations dans les AI Overviews (cartes à droite, icônes en bas, Search Engine Roundtable 17/11). Rien à coder : notre approche (passages autonomes, sources datées, pages qui répondent à la question suivante) reste la bonne ; plus de citations par réponse Perplexity = plus de chances pour un petit site **une fois indexé par Bing**.

- **2026-11-23 (lundi)** : (1) **ChatGPT « Business Hub »** (bêta ouverte le 10/11/2026 ; source primaire help.openai.com/en/articles/20001635, + SEJ SEO Pulse 14/11) : revendication de la fiche entreprise dans ChatGPT (barre latérale → Business Hub), vérification par téléphone / e-mail pro / **TXT DNS sur le domaine** / Shopify + identité (Persona) ; renseigne site, description, catégorie, logo ; Insights = mentions (pour une entreprise en ligne, une mention = ChatGPT cite le **site**, pas le nom seul), clics, sujets, sur 28 jours. Limites : commerces/restaurants locaux = fiche US existante seulement pour l'instant ; aucune garantie de visibilité ; la pub n'influence pas les réponses. **Applicable** : page GEO actualisée ; Yanis peut tester l'éligibilité de Kota Studio (gratuit, 5 min) — si accepté, les Insights donneraient enfin une mesure GEO réelle. (2) Google : core update de novembre toujours affiché « en cours » (lancé 10/11, ~2 semaines, les updates de novembre 2023/2024 ont dépassé 3 semaines) ; **Gemini 4 Hydrogen** modèle par défaut d'AI Mode depuis le 12/11 (annonce Robby Stein, blog Google), meilleur « query fan-out » → plus de liens différents cités ; rien à coder (sources : searchenginejournal.com SEO Pulse 14/11, seroundtable.com). (3) Doc Google « AI features » relue le 23/11 : inchangée (aucune exigence ni balisage spécial). Doc OpenAI bots relue : inchangée.

- **2026-11-16 (lundi)** : (1) **Google November 2026 core update** lancé le 10/11/2026 vers 13 h ET, global, toutes langues, « jusqu'à 2 semaines » de déploiement (fin attendue ~24/11) ; Google le décrit comme une mise à jour régulière, pas une pénalité, sans post sur le blog Search Central (sources : seroundtable.com/google-november-2026-core-update-42504.html, searchenginejournal.com, annonce LinkedIn de Google citée). Applicable ici : ne pas toucher au contenu existant pendant le déploiement et ne pas interpréter de variation avant ~24/11 (le site n'étant pas indexé, effet attendu nul). (2) Local + IA (études éditeurs : Steady Demand, BrightLocal, Whitespark — chiffres non officiels et contradictoires entre versions) : AI Mode cite surtout Google Maps / fiche Business pour les requêtes locales, AI Overviews davantage le site de l'entreprise ; la cohérence schema du site ↔ fiche Google est présentée comme un facteur de confiance. Rien de nouveau à coder ; confirme que **trancher l'écart d'adresse Paluel/Palluel (14/11)** est la priorité NAP.

- **2026-11-12 — `<lastmod>` du sitemap** (source : documentation Google Search Central, « Build and submit a sitemap » : Google ignore `changefreq` et `priority` et n'utilise `lastmod` que s'il est systématiquement et vérifiablement exact). Appliqué ici : lastmod = date « Dernière mise à jour » visible. Règle : quand on modifie vraiment une page, changer EN MÊME TEMPS sa date visible et son `<lastmod>` dans `public/sitemap.xml` (fichier statique, non généré).

- **2026-10-26 (lundi)** : (1) Mise à jour mi-octobre 2026 des liens sources dans AI Mode/AI Overviews (liens inline plus visibles) — source secondaire (blog cheers.tech), à vérifier côté Google ; rien d'actionnable de plus : pages qui répondent à la question suivante du prospect, déjà notre approche. (2) Aucun core update annoncé en octobre ; dernier = mai 2026, spam update sept. terminé le 08/10 (searchenginewatch.com, dashboard Google). (3) Plusieurs guides 2026 (sources secondaires, non confirmées par OpenAI) : ChatGPT Search dépend de l'index Bing, Perplexity a son propre crawler ; IndexNow + Bing Webmaster Tools recommandés ; ne pas bloquer OAI-SearchBot/PerplexityBot (robots.txt actuel : Allow /, OK). Appliqué : clé IndexNow ajoutée.

- **2026-10-05 (lundi)** : recherche AI Overviews/local — sources trouvées = blogs marketing (netconnectdigital, digitalapplied…), non autoritaires ; affirmation reprise seulement par prudence : fusion AI Overviews/AI Mode annoncée à I/O 2026 (à vérifier sur blog.google avant de l'écrire sur le site). Rien d'applicable immédiatement ; la page GEO du 10-01 cite la doc officielle Google (déc. 2025), toujours la référence.

_(à compléter chaque lundi après recherche sur l'état de l'art AI Overviews /
ChatGPT / Perplexity)_

- **2026-09-21 (recherche du lundi)** — Rien trouvé qui justifie de changer
  la stratégie actuelle. Détail :
  - Confirmé (recherche croisée, cohérent avec la doc Google actuelle) :
    **il n'existe aucun schema.org spécifique aux AI Overviews** — ils
    puisent dans le même index que la recherche organique classique, donc le
    balisage standard déjà posé sur ce site (`Service`/`FAQPage`/`HowTo`/
    `BreadcrumbList`, prérendu depuis le 09-17) reste la bonne approche, rien
    à ajouter de nouveau côté types de schema pour ce motif.
  - **Non retenu, mise en garde méthodologique répétée du 09-14** : plusieurs
    sources secondaires (mocobin.com, stackmatix.com, protoneffect.com,
    grupainsight.com, clickforest.com, heeya.fr — blogs de contenu SEO
    généraliste, pas des sources officielles) affirment un changement précis
    du parseur JSON-LD de Google le 21 août 2026 (passage à un unique passage
    de "unescaping" HTML, entités doublement échappées non résolues,
    recommandation de préférer les échappements Unicode type `&`).
    Recherche complémentaire ciblée sur `developers.google.com` (Search
    Central) : **aucune trace officielle de ce changement trouvée**. Non
    retenu comme fait confirmé, conformément à la règle "sources sérieuses
    uniquement". Vérifié que ça ne change rien de toute façon : `jsonld.js`
    (`escapeForInlineScript`) échappe déjà `<` en `<` (échappement
    Unicode, pas une entité HTML) depuis le 09-17 — la pratique déjà en place
    sur ce site est celle recommandée par ces sources, qu'elles soient
    fiables ou non. Aucun changement de code nécessaire.
  - Confirmé par Search Engine Land (source sérieuse) : ChatGPT et Perplexity
    n'utilisent pas de graphe de liens classique, ils évaluent la profondeur
    thématique et la résolution réelle de la requête — cohérent avec
    l'approche déjà suivie sur ce site (réponse directe en tête de chaque
    H2, contenu spécifique à chaque page plutôt que dupliqué). Aucun
    changement de pratique nécessaire.
  - Point non actionnable pour ce site, noté pour mémoire seulement :
    Perplexity cite Reddit dans plus de 46% des cas sur les requêtes qu'il
    couvre (Search Engine Land) — aucune présence Reddit réaliste à
    construire pour une agence locale, hors périmètre.

- **2026-09-14 (recherche du lundi)** — **Google a supprimé les FAQ rich
  results (le déroulant FAQ dans les résultats de recherche) le 7 mai
  2026**, confirmé par plusieurs sources sérieuses et concordantes
  (Search Engine Land, Search Engine Journal, et la documentation
  officielle Google Search Central qui porte maintenant un bandeau de
  dépréciation sur la page `FAQPage`). Le support dans Search Console et
  le Rich Results Test s'arrête en juin 2026, l'API Search Console en août
  2026. **Point important, vérifié explicitement** : le type `FAQPage`
  reste valide au sens schema.org, Google dit explicitement qu'il n'y a
  aucun problème à laisser le balisage en place, et la documentation
  technique complète reste publiée — seul l'affichage SERP disparaît.
  Implication concrète pour ce site : le JSON-LD `FAQPage` déjà posé sur
  les 3 pages villes et la page prix ne produira plus jamais de snippet
  enrichi dans Google Search (objectif qu'on visait en partie à l'origine,
  09-07/09-09), mais reste pertinent pour l'objectif GEO (extraction de
  passages par les LLM/AI Overviews, sujet distinct de l'affichage SERP
  classique) — **aucun changement de pratique nécessaire**, continuer à
  poser du `FAQPage` correspondant mot pour mot au contenu visible, mais
  ne plus le présenter comme un levier de rich snippet Google dans les
  futurs comptes-rendus. Rappel utile trouvé au passage (déjà su, pas
  nouveau) : les rich results `HowTo` étaient déjà réduits/supprimés par
  Google depuis 2023 — le `HowTo` posé sur la page prix le 09-10 n'a donc
  jamais eu vocation à produire un rich snippet, seulement à servir le
  volet GEO, ce qui reste valable.
  Sources : [Google to no longer support FAQ rich results](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957),
  [Google Drops FAQ Rich Results From Search](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/),
  page officielle [Mark Up FAQs with Structured Data](https://developers.google.com/search/docs/appearance/structured-data/faqpage) (bandeau de dépréciation daté).
- **Mise en garde méthodologique (2026-09-14)** : une partie des résultats
  de recherche du lundi sur "comment ChatGPT/Perplexity choisissent leurs
  sources" provient de blogs SEO avec des statistiques très précises mais
  invérifiables (ex. "score de 8.5/10 en complétude sémantique = 4.2x plus
  de citations", "corrélation r=0.18 avec l'autorité de domaine") — ce
  sont très probablement des chiffres inventés ou extrapolés par un LLM
  pour ces articles eux-mêmes, pas des études sourcées. **Non retenu** dans
  ce journal, conformément à la consigne "sources sérieuses uniquement, pas
  des blogs de contenu recyclé". Seul le point vérifiable par une source
  officielle (dépréciation FAQ Google, ci-dessus) a été gardé. Pour les
  prochains lundis : privilégier les recherches croisées avec la
  documentation officielle (`developers.google.com/search`) ou des médias
  spécialisés reconnus (Search Engine Land/Journal) plutôt que des guides
  "2026" génériques dont le titre contient déjà l'année en cours (signal
  fréquent de contenu produit en masse).

- **2026-09-07** — Constat technique (pas une "technique" au sens recherche,
  mais un apprentissage structurel important sur CE site) : sur une SPA
  React sans SSR, les balises `<meta>`/`<title>`/JSON-LD ne peuvent être
  mises à jour par page qu'au runtime (`useEffect` + manipulation directe du
  DOM), pas via un système de "Head" déclaratif classique — c'est déjà le
  pattern utilisé par `ProjectPage.jsx` avant ce run, réutilisé à l'identique
  dans `CityPage.jsx` pour rester cohérent avec le reste du code.
  Fonctionne pour Google (qui exécute le JS) mais pas pour les crawlers IA
  qui ne le font pas — d'où la priorité n°2 des chantiers en attente.
- **2026-09-08** — Sur Vercel, un fichier statique présent dans
  `outputDirectory` (ici `dist/<route>/index.html`) est servi en priorité
  sur une règle de `rewrites` de `vercel.json` qui matche le même chemin.
  Confirmé aujourd'hui par un vrai test en production (pas seulement en
  théorie) : `dist/creation-site-internet-saint-julien-en-genevois/index.html`
  a bien pris le dessus sur le fallback SPA (`/(.*)  → /index.html`) une
  fois déployé, sans rien changer à `vercel.json`. C'est le mécanisme qui
  permettra, plus tard, de faire du vrai prerendering de contenu (pas
  seulement du `<head>`) sans avoir besoin de configuration Vercel
  supplémentaire — seul le générateur de fichiers doit évoluer.
- **2026-09-08** — Sur une SPA sans SSR servie derrière un rewrite
  catch-all, ne jamais supposer que le `<link rel="canonical">` (ni le
  title/meta description) du HTML brut est correct juste parce qu'il est
  correct sur l'accueil : par construction, TOUTES les routes reçoivent le
  même `index.html` tant qu'aucun mécanisme par-route n'existe. Un
  canonical erroné pointant vers l'accueil sur une page qu'on essaie de
  faire ranker séparément est un signal activement contre-productif (pas
  juste "neutre"/"pas encore optimisé") — à vérifier en priorité sur
  n'importe quel nouveau type de page ajouté à l'avenir.
- **2026-09-10** — Automatiser le contrôle "FAQPage JSON-LD == texte
  visible" plutôt que de le vérifier à l'œil : un petit script Playwright
  qui extrait le texte du DOM après chaque `<h2>` et le compare
  programmatiquement à `mainEntity[].acceptedAnswer.text` du JSON-LD rend
  le contrôle qualité de l'étape 6 fiable et rapide (quelques secondes),
  au lieu d'une relecture manuelle sujette à erreur. À réutiliser
  systématiquement pour toute future page avec `FAQPage`/`HowTo`.
- **2026-09-10** — Playwright n'est pas dans les dépendances du projet
  (`package.json`), seulement préinstallé globalement dans certains
  environnements de session (`/opt/pw-browsers` + le paquet npm global).
  Pour l'utiliser en script de test ponctuel (jamais commité), pointer
  `executablePath: '/opt/pw-browsers/chromium'` et, si `import "playwright"`
  échoue en ESM malgré `NODE_PATH`, créer un `node_modules/playwright`
  symlink vers le paquet global dans le dossier du script — plus simple et
  plus fiable que de dépendre de `NODE_PATH` avec les imports ESM.

---

- **2026-09-15** — Sur une SPA React (Vite) sans SSR, il n'est pas
  nécessaire de dépendre de Playwright/Chromium pour prérendre le CONTENU
  texte d'une page (pas seulement le `<head>`) : `ReactDOMServer.
  renderToStaticMarkup()` (partie de `react-dom`, déjà une dépendance
  standard) suffit tant que les composants ne touchent au DOM que dans des
  `useEffect` — ce qui est le cas ici pour toutes les pages (vérifié
  composant par composant avant d'écrire le code, voir "Chantiers faits"
  09-15). Condition supplémentaire qui rend ce remplacement sûr sans
  aucun changement de comportement pour le vrai visiteur : le point de
  montage client doit utiliser `createRoot().render()` (remplacement
  inconditionnel du DOM) et non `hydrateRoot()` (qui exigerait une
  correspondance exacte serveur/client, source d'erreurs). À retenir pour
  tout futur site SPA similaire : le vrai blocage à un prerendering léger
  n'est presque jamais "il faut un navigateur", c'est souvent une fausse
  piste — d'abord vérifier si un simple rendu `ReactDOMServer` suffit.
- **2026-09-15** — Piège technique rencontré et contourné : `vite.
  ssrLoadModule()` (le mode "SSR à chaud" habituellement utilisé pour du
  prerendering léger en un seul script, sans étape de build séparée) plante
  sur ce projet à cause d'un conflit d'interop CommonJS/ESM propre à
  `react-router-dom` v7 (son point d'entrée `node` résout vers un fichier
  CJS que le pipeline de transformation "à chaud" de Vite n'arrive pas à
  charger proprement, avec ou sans `ssr.noExternal`). Contournement fiable :
  faire un vrai build SSR isolé (`vite build --ssr src/entry-server.jsx
  --outDir <dossier>`) puis importer le fichier `.js` déjà bundlé avec un
  `import()` Node classique — le bundling Rollup gère l'interop CJS/ESM
  correctement là où le chargement à chaud échoue. Génère un dossier de
  build intermédiaire à nettoyer après usage (`dist-server/`, jamais servi
  ni commité). À réutiliser si un futur run a besoin d'un rendu React côté
  serveur ponctuel sur ce projet, plutôt que de retenter `ssrLoadModule`.
- **2026-09-17** — Sur une SPA où le `<head>` par route est déjà pré-rendu
  statiquement (title/description/canonical/JSON-LD) mais où `main.jsx`
  utilise `createRoot().render()` (pas d'hydratation), tout `useEffect` qui
  injecte un `<script>`/tag dans `<head>` doit **retirer l'existant avant
  d'ajouter le sien**, identifié par un attribut commun (ex.
  `data-page-schema`), plutôt que de vérifier "est-ce que MON tag existe
  déjà". Sinon deux cas cassent silencieusement : (1) un chargement direct
  de l'URL affiche le tag statique + celui ajouté par React = doublon ; (2)
  une navigation SPA d'une page A vers une page B qui réutilise le même
  composant (ex. deux villes via `/:citySlug`) peut laisser le tag de A si
  le nettoyage ne cible que "son propre" tag par une clé qui change avec les
  props. Un `querySelectorAll('[attribut-commun]').forEach(remove)`
  systématique en tête de l'effet, suivi d'un ajout inconditionnel, est plus
  simple et plus sûr que de la logique de réconciliation par identifiant. À
  réutiliser pour tout futur tag de `<head>` prérendu + réinjecté côté
  client sur ce site.
- **2026-09-17** — Une seule fonction de construction du JSON-LD (pure,
  sans DOM) importée à la fois par le composant React et par le script Node
  de post-build élimine structurellement le risque de mismatch FAQPage/texte
  visible évoqué dans les instructions de cette routine — pas besoin de
  contrôle qualité manuel pour vérifier que les deux sont synchronisés
  puisqu'ils ne peuvent pas diverger (une seule source). Pattern à reprendre
  pour toute future page avec schema structuré sur ce site.

## Historique des positions mesurées

### 2027-01-02

WebSearch : absent sur les 7 requêtes (`standard`). Mêmes annuaires et profils que le 01/01 (118712, Aladom, Infomaniak, Malt, La Fabrique du Net, lucasfonseque). La Roche-sur-Foron en `extended` : absent, voir « Chantiers faits ». Aucune nouvelle donnée Search Console.

Après déploiement (`2b399d5`) : page La Roche-sur-Foron en prod avec « 2 janvier 2027 » et FAQPage ; `/`, Cluses, sitemap, llms.txt en 200, URL inconnue 404. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2027-01-01

WebSearch : absent sur les 7 requêtes (`standard`). Mêmes annuaires et profils que le 31/12. Le guide aides apparaît en `extended` sur 5 recherches d'aides locales. Aucune nouvelle donnée Search Console.

Après déploiement (`812c5c3`) : guide aides et page Rumilly en prod avec « 1er janvier 2027 » et l'exemple de la mercerie ; `/`, Annemasse, sitemap, llms.txt en 200, URL inconnue 404. IndexNow (2 pages, sitemap, llms.txt) : HTTP 200.

### 2026-12-31

WebSearch : absent sur les 7 requêtes (`standard`). Mêmes annuaires et profils que le 30/12. Chambéry en `extended` : voir « Chantiers faits ». Aucune nouvelle donnée Search Console.

Après déploiement (`da97259`) : page Chambéry en prod avec « 31 décembre 2026 » et FAQPage ; `/`, Cluses, sitemap, llms.txt en 200, URL inconnue 404. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2026-12-30

WebSearch : absent sur les 7 requêtes (`standard`). Mêmes annuaires et profils que le 29/12 (118712, Infomaniak partenaires, Malt, La Fabrique du Net, Aladom, lucasfonseque, kolonell). Cluses en `extended` : voir « Chantiers faits ». Aucune nouvelle donnée Search Console.

Après déploiement (`1438af9`) : page Cluses en prod avec « 30 décembre 2026 » et FAQPage ; `/`, Thonon, sitemap, llms.txt en 200, URL inconnue 404. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2026-12-29

WebSearch : absent sur les 7 requêtes (`standard`). Mêmes annuaires et profils que le 28/12 (118712, Infomaniak partenaires, Malt, La Fabrique du Net, Aladom, lucasfonseque, kolonell). Thonon en `extended` : oxso-digital, genor, agence-web-locale, tezdev, domdub, agenceguddelmoni, lescreavores. Aucune nouvelle donnée Search Console.

Après déploiement (`d20c44f`) : page Thonon en prod avec « 29 décembre 2026 » et FAQPage ; `/`, Annecy, sitemap, llms.txt en 200, URL inconnue 404. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2026-12-28

WebSearch : absent sur les 7 requêtes. En `standard` (6 requêtes), surtout des annuaires et des profils (118712, Infomaniak partenaires, Malt, La Fabrique du Net, Aladom), plus lucasfonseque ; un nouveau venu, kolonell.com, sur « refonte site internet Haute-Savoie ». « agence web Lyon » en `extended` : tool-advisor, novius, akaru, digitalunicorn, point-web, palmsquare, evolyon, alteo, agence-web-lyon.fr. Aucune nouvelle donnée Search Console.

Après déploiement (`e9c7a44`) : page Lyon en prod avec « 28 décembre 2026 » et FAQPage ; page IA avec le nouveau lien Google ; sitemap à jour ; `/`, Annecy, llms.txt en 200, URL inconnue 404. IndexNow (2 pages, sitemap, llms.txt) : HTTP 200.

### 2026-12-27

WebSearch : absent sur les 7 requêtes. En `standard` (6 requêtes), mêmes annuaires que le 26/12. « agence web Lyon création site internet » en `extended` : pilot-in, agence33degres, point-web, unimage, comete, yellowtie, anthony-vidal, sidikoff, jalis, mindblow. « refonte site internet Haute-Savoie agence prix délai référencement » en `extended` : 123web, wiizup ×2, agence-web-74, weblax, agence-web-bonneville, montpc, peakcl. Aucune nouvelle donnée Search Console.

Après déploiement (`0f9476c`) : page Haute-Savoie en prod avec « 27 décembre 2026 » et FAQPage ; sitemap à jour ; `/`, Annecy, Annemasse, llms.txt en 200, URL inconnue 404. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2026-12-26

WebSearch : absent sur les 7 requêtes. En `standard` (6 requêtes), mêmes annuaires que le 25/12. « refonte site internet Haute-Savoie agence » en `extended` : letacommunication ×3, agence-web-haute-savoie.fr, sj4web, developpe-mon-site, altitude-dev, bluekat, apg-web-conseil. Aucune nouvelle donnée Search Console.

Après déploiement (`ca67b73`) : page Annecy en prod avec « 26 décembre 2026 », FAQPage et lien Déclaloc ; sitemap à jour ; `/`, Annemasse, Lyon, llms.txt en 200. IndexNow (page, sitemap, llms.txt) : HTTP 200.

### 2026-12-25

WebSearch : absent sur les 7 requêtes. En `standard`, annuaires (La Fabrique du Net, 118712, Malt, Infomaniak, lucasfonseque, tool-advisor, digitiz). Annecy en `extended` : boondooa, La Fabrique du Net, wecomeback, agence-dilo, cocliko, creation-site-annecy.fr, swat.studio, lucasfonseque, agence-seo-annecy.fr, teaminformatique. Saint-Julien en `extended` : abc-idea, agence-web-locale, amj74, visyonagency (nouveau, adresse affichée à Saint-Julien), webfrance, webact. Aucune nouvelle donnée Search Console.

Après déploiement (`756a075`) : nouveau title, nouvelle FAQ et sitemap servis en prod ; `/`, Annemasse, Lyon, llms.txt en 200. IndexNow (accueil, sitemap, llms.txt) : HTTP 200.

### 2026-12-24

WebSearch : absent sur les 7 requêtes, SERP `standard` toujours dominées par les annuaires (La Fabrique du Net, 118712, Malt, Infomaniak partenaires, lucasfonseque). Annemasse en `extended` : 9 pages d'agences dédiées. Aucune nouvelle donnée Search Console.

Après déploiement (`bd9ddd9`) : page Annemasse en prod avec « 24 décembre 2026 » ; `/`, Pays de Gex, Lyon, sitemap, llms.txt en 200. IndexNow (page, sitemap, llms.txt) : HTTP 200. Item 49(a) déjà fait. Note : les coches de la liste « inclus » manquent sur une capture pleine page ; l'icône existe bien chez Iconify, cause probable : `iconify-icon` ne dessine que ce qui est à l'écran (non confirmé sur un téléphone).

### 2026-12-23
- Les 7 requêtes habituelles (mode `standard`) : absent partout, mêmes annuaires que le 22/12.
- Mode `extended`, « création site internet Saint-Julien-en-Genevois agence web » et « création site internet Pays de Gex… » : absent des 10 résultats renvoyés, occupés par des pages d'agences (liste dans « Erreurs commises et corrigées »).

Après déploiement (`cdd4e71`) : page Pays de Gex en prod avec « 23 décembre 2026 » et le lien Insee ; sitemap à jour ; `/`, Annemasse et Saint-Julien en 200. IndexNow (page, sitemap, llms.txt) : HTTP 200. Item 48(a) déjà fait.

### 2026-12-22
- "création site internet Saint-Julien-en-Genevois" : absent (Aladom, Infomaniak Genevois Informatique ×6, 118712 ×2, La Fabrique du Net Wavyew, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web).
- "agence web Annemasse" : absent (La Fabrique du Net Amadou Affo + Annecy, Gralon ×2, Aladom ×2, 118712 ×2, Sortlist Clickalpe ×2 / Michel Cheval, Infomaniak ×2, Codeur ×2, Malt, Incremys).
- "création site internet Annecy" : absent (La Fabrique du Net, 118712 ×2, lucasfonseque, Aladom, Infomaniak, avis-verifies Local.fr ×5, Codeur, Mappy, Sortlist Webies).
- "agence web Lyon" : absent (La Fabrique du Net ×2, tool-advisor ×2, digitiz ×2, Semrush ×2, Codeur ×2, Clutch YMHB, Malt, Sortlist, impli, 118712, lucasfonseque, France Num, DesignRush).
- "création site vitrine Haute-Savoie" : absent (lucasfonseque ×3, 118712 ×8, Malt ×3, La Fabrique du Net ×2, Sortlist Webies).
- "freelance création site internet Genève" : absent (Malt ×13, lucasfonseque ×2, Infomaniak ×2, Codeur ×2).
- "refonte site internet Haute-Savoie" : absent (TED ×2, BOAMP ×4, Ametys, 118712, Malt, Kolonell (nouveau), lucasfonseque ×2, Infomaniak ×4).
- `site:kotastudio.fr` : 0 page du domaine. Comparé au 21/12 et aux jours précédents : inchangé.
Après déploiement (`148679a`) : CSS servi avec « Unbounded Fallback » ; CLS mesuré **en prod** (iPhone 13 simulé, réseau lent) = 0,000 sur `/` et Annecy ; `/`, page prix, sitemap en 200. Item 47(b) déjà fait. Pas d'IndexNow (texte inchangé).

### 2026-12-21
- "agence web Lyon création site internet" : absent (La Fabrique du Net ×6, Clutch YMHB, digitiz ×2, PagesJaunes, Codeur blog, tool-advisor, DesignRush Jalis, 118712 ×2, lucasfonseque Lyon).
- "création site internet Saint-Julien-en-Genevois" : absent (Aladom, Infomaniak Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, La Fabrique du Net Wavyew, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`5823626`) : la page IA sert « 21 décembre 2026 » ×2, le lien Steady Demand et le lien Markus en prod ; sitemap servi avec lastmod 2026-12-21 ; llms.txt servi avec « Steady Demand » ; `/` en 200. IndexNow (page IA, sitemap, llms.txt) : HTTP 200. Item 46(a) déjà fait (contrôle de routine seulement au prochain run). **Constat nouveau** : après ~30 requêtes `curl` en quelques minutes depuis l'IP du proxy, Vercel a répondu **403 avec `x-vercel-mitigated: challenge`** (page de challenge JS) sur des pages normales, de façon intermittente → le pare-feu Vercel (Bot Protection ou Attack Challenge Mode) est actif sur le projet. Voir "Hypothèses à vérifier" du 21/12.

### 2026-12-20
- "création site internet Annecy" : absent (La Fabrique du Net, 118712 ×2, lucasfonseque, Aladom, Infomaniak partenaires, avis-verifies Local.fr ×4, IUT Annecy, Codeur, Mappy, Sortlist Webies).
- "création site vitrine Haute-Savoie" : absent (lucasfonseque ×3, 118712 ×8, Malt ×3, La Fabrique du Net ×2, Sortlist Webies).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`9f2cf29`) : les 3 pages servent 2 `href` vers le guide fiscal en prod, `/` en 200. Item 45(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-19
- "refonte site internet Haute-Savoie" : absent (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×3, Wikipédia, Syane, magazine du Département).
- "agence web Annemasse" : absent (La Fabrique du Net ×2, Gralon ×2, Aladom ×2, 118712 ×2, Sortlist ×3, Infomaniak partenaires ×2, Codeur ×2, Malt, Incremys, France Travail).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`1496e6e`) : `/site-internet-charge-ou-immobilisation` en 200 en prod (FAQPage servi), sitemap servi = 37 `<loc>`, page prix sert 2 `href` vers le guide, llms.txt servi avec la nouvelle entrée, `/` en 200. IndexNow (nouvelle page, page prix, sitemap, llms.txt) : HTTP 200. Item 44(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-18
- "création site internet Saint-Julien-en-Genevois" : absent (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web).
- "freelance création site internet Genève" : absent (Malt ×12, lucasfonseque Genève ×2, Infomaniak partenaires ×2, Codeur ×2).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`4e102cf`) : les 3 pages servent 2 `href` vers le guide accessibilité (contexte + footer), `/` en 200. Item 43(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-17
- "création site vitrine Haute-Savoie" : absent (lucasfonseque ×3, Malt ×3, 118712 ×6, Codeur, La Fabrique du Net Annecy/Chambéry, Sortlist Webies).
- "agence web Lyon création site internet" : absent (La Fabrique du Net ×n, Clutch YMHB, digitiz ×2, PagesJaunes, Codeur blog, tool-advisor ×2, 118712, lucasfonseque Lyon).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`1faf5c1`) : `/accessibilite-site-internet-obligatoire` en 200 en prod (FAQPage servi), sitemap servi = 36 `<loc>`, guide mentions légales sert le lien, llms.txt servi avec la nouvelle entrée, `/` en 200. IndexNow (nouvelle page, mentions légales, sitemap, llms.txt) : HTTP 200. Item 42(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-16
- "création site internet Annecy" : absent (La Fabrique du Net, 118712 ×2, lucasfonseque, Aladom, avis-verifies Local.fr ×5, Infomaniak partenaires, Codeur, Mappy, Sortlist Webies).
- "agence web Annemasse" : absent (La Fabrique du Net, Gralon ×2, Aladom, 118712 ×2, Sortlist Clickalpe ×2 / Michel Cheval, Infomaniak partenaires ×2, Codeur ×2, Malt, Incremys, Contra, France Travail).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`95233e4`) : Haute-Savoie sert le lien `projets/magnum-securite` et « 16 décembre 2026 » ; Pays de Gex sert `projets/imperium-hortis` ; guide refonte sert `magnum-securite` ; `/` en 200. IndexNow (Haute-Savoie, sitemap, llms.txt ; Gex et guide refonte non pingés : ajout de liens seulement, texte inchangé) : HTTP 200. Item 41(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-15
- "création site internet Saint-Julien-en-Genevois" : absent (Aladom, Infomaniak partenaire Genevois Informatique ×6, 118712 ×2, haute-savoie-tourisme, PagesJaunes, edana.ch, lucasfonseque Genève, Annecy Web).
- "refonte site internet Haute-Savoie" : absent (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×4, Wikipédia, Syane).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`1b70502`) : le guide aides sert la Q5 « Sallanches, Megève ou Chamonix » et « 15 décembre 2026 » ×3, lien vers `/creation-site-internet-cluses` servi ; sitemap servi avec lastmod 2026-12-15 ; `/` en 200. IndexNow (guide, sitemap, llms.txt) : HTTP 200. Item 40(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-14
- "agence web Lyon création site internet" : absent (La Fabrique du Net ×n, Clutch YMHB, digitiz ×2, lucasfonseque, PagesJaunes, tool-advisor ×2, Codeur blog, 118712).
- "freelance création site internet Genève" : absent (Malt ×11, Infomaniak partenaires ×2, lucasfonseque ×2, Codeur ×3).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`f868e15`) : la page IA sert « Oui, dans certains cas » et « 14 décembre 2026 » ; sitemap servi avec lastmod 2026-12-14 ; `/` en 200. IndexNow (page IA, sitemap, llms.txt) : HTTP 200. Item 39(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-13
- "agence web Annemasse" : absent (La Fabrique du Net, Gralon ×2, 118712 ×2, Infomaniak partenaires ×2, Sortlist ClickAlpe/Michel Cheval, Codeur ×2, Malt, Incremys, Aladom, Contra).
- "création site vitrine Haute-Savoie" : absent (lucasfonseque ×3, Malt ×3, 118712 ×6, Codeur, La Fabrique du Net ×2, Sortlist Webies).
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`40c9afc`) : le guide aides sert « 13 décembre 2026 » et le lien vers Rumilly ; Rumilly sert 2 liens vers le guide ; sitemap servi avec lastmod 2026-12-13. IndexNow (guide, Rumilly, sitemap, llms.txt) : HTTP 200. Item 38(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-12
- "refonte site internet Haute-Savoie" : absent (TED/BOAMP ×4, Ametys, 118712, Malt ×2, lucasfonseque ×2, Infomaniak partenaires ×4, Syane, Wikipédia).
- "création site internet Rumilly Haute-Savoie" : absent (Mappy, lucasfonseque ×3, 118712 ×3, haute-savoie-tourisme, Infomaniak partenaires ×2, Sortlist Webies, La Fabrique du Net Annecy ×3) — page créée ce jour.
- `site:kotastudio.fr` : 0 page du domaine.
Après déploiement (`64126b4`) : `/creation-site-internet-rumilly` en 200 en prod (FAQPage servi), présente dans le sitemap et llms.txt servis ; `/creation-refonte-site-internet-haute-savoie` sert « Sept secteurs », « 12 décembre 2026 » et 3 liens vers Rumilly ; `/` en 200. IndexNow (nouvelle page + Haute-Savoie + sitemap + llms.txt) : HTTP 200. Item 37(a) déjà fait (contrôle de routine seulement au prochain run).

### 2026-12-11
- "agence web Lyon création site internet" : absent (La Fabrique du Net ×n, digitiz ×2, Clutch, PagesJaunes, Codeur blog, lucasfonseque, tool-advisor).
- "création site internet Annecy" : absent (La Fabrique du Net ×2, 118712 ×2, lucasfonseque, Infomaniak partenaires, Aladom, Codeur, avis-verifies Local.fr ×5, Mappy, Sortlist).
- `site:kotastudio.fr` : 0 page du domaine.

_(recherche Google, sans connexion, requêtes commerciales pures — jamais le
nom de marque. Position = rang observé dans les résultats organiques,
"absent" = hors de ce qui a été retourné par la recherche.)_

### 2026-09-07 (premier relevé)

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |

Absent partout — attendu, puisqu'aucune page ne ciblait ces requêtes avant
ce run. Premier point de comparaison pour les prochains runs. Le site étant
nouveau, il faut aussi laisser le temps à Google d'indexer et d'évaluer la
nouvelle page (généralement plusieurs semaines avant d'espérer un
mouvement, même avec un contenu pertinent) — ne pas s'inquiéter si le
relevé de demain est identique.

### 2026-09-08

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |

Identique à hier — attendu, un seul jour s'est écoulé depuis la mise en
ligne de la page ville (indexation Google : plusieurs semaines en général).
Ce run n'a pas ajouté de nouvelle page ciblant ces requêtes ; il a corrigé
un bug technique (canonical erroné, voir "Chantiers faits") qui aurait pu
empêcher la page Saint-Julien-en-Genevois de jamais ranker séparément de
l'accueil, indépendamment du temps d'indexation. Le prochain relevé qui
comptera vraiment est celui de dans plusieurs semaines, une fois Google
repassé sur la page avec le canonical corrigé.

### 2026-09-09

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |

Toujours absent partout, attendu (2 jours depuis la page Saint-Julien, 0
jour depuis la page Annecy créée aujourd'hui — largement en dessous du
délai d'indexation Google de plusieurs semaines évoqué hier). Les
résultats obtenus pour "création site internet Annecy" montrent un
marché déjà occupé par 7 agences/freelances établis (Boondooa, D2b
Consulting, WeComeBack, Webies, Teaminfo, Alpaweb, Julie Web Concept) —
s'attendre à un ranking plus lent et plus difficile que sur Saint-Julien-
en-Genevois, marché moins disputé. Premier relevé qui comptera vraiment :
dans plusieurs semaines, une fois Google indexé et évalué les 2 pages
villes actuelles.

### 2026-09-10

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |

Toujours absent partout, attendu (3 jours depuis Saint-Julien, 1 jour
depuis Annecy — toujours largement sous le délai d'indexation de plusieurs
semaines). Ce run n'a pas ajouté de nouvelle page ville, donc pas de
changement attendu sur ces 7 requêtes précises avant le prochain relevé.
Le contenu ajouté aujourd'hui (page prix/délais) cible des requêtes
informationnelles différentes, non suivies dans ce tableau — à surveiller
séparément une fois indexé (ex. "combien coûte un site internet",
"combien coûte un site vitrine"). Premier relevé qui comptera vraiment
pour le tableau ci-dessus : toujours dans plusieurs semaines.

### 2026-09-14

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle, page du 09-10) | absent |
| combien coûte un site vitrine (informationnelle, page du 09-10) | absent |

Toujours absent partout — attendu, aucun run entre le 09-10 et aujourd'hui
(4 jours d'écart), et 7 jours depuis Saint-Julien / 5 depuis Annecy / 4
depuis la page prix restent sous le délai d'indexation Google de plusieurs
semaines évoqué depuis le premier relevé. Mesure faite via l'outil de
recherche web de cette session (résultats non garantis géolocalisés
France/Haute-Savoie et limités à ~5-8 liens par requête, pas un vrai
rank-tracker) — traiter comme un signal de visibilité approximatif, pas
une position exacte. Concurrents récurrents observés sur les requêtes
Haute-Savoie/Saint-Julien : **Kreaxion** (3 requêtes sur 7), PappleWeb (2),
Boondooa (2), PagesJaunes (2) — première fois que Kreaxion apparaît dans
ce suivi, à garder à l'œil. Sur les 2 requêtes informationnelles liées à
la page prix, la première page est dominée par de gros sites de contenu
(Wix, plateformes) et d'autres guides d'agences, pas d'annuaires locaux —
cohérent avec le caractère national/générique de ces requêtes. Premier
relevé qui comptera vraiment sur les 7 requêtes locales : toujours dans
plusieurs semaines à partir des dates de mise en ligne de chaque page.

---

### 2026-09-15

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, un seul jour depuis le dernier relevé
(09-14) et aucune nouvelle page ville ajoutée aujourd'hui (chantier du jour :
technique, prerendering du corps de page, voir "Chantiers faits"). Kreaxion
toujours présent sur plusieurs requêtes Haute-Savoie/Genevois (Saint-Julien,
vitrine Haute-Savoie, refonte Haute-Savoie), cohérent avec le 09-14, rien de
nouveau à signaler côté concurrence. Premier relevé qui comptera vraiment sur
les 7 requêtes locales : toujours dans plusieurs semaines à partir des dates
de mise en ligne de chaque page (la plus récente, Annemasse, date du 09-14).

---

### 2026-09-16

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, un seul jour depuis le dernier relevé
(09-15). Kreaxion toujours présent sur plusieurs requêtes Haute-Savoie/
Genevois, rien de nouveau côté concurrence. Recherche "agence web Lyon" :
marché très concurrentiel confirmé (Beaucoup Studio, Digital Unicorn,
Alteo, Les Globules, Kailimer, entre autres), cohérent avec la FAQ ajoutée
aujourd'hui sur la page Lyon qui adresse directement cet argument. Premier
relevé qui comptera vraiment sur les 7 requêtes locales : toujours dans
plusieurs semaines à partir des dates de mise en ligne de chaque page (la
plus récente, Lyon, date d'aujourd'hui).

### 2026-09-17

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, un seul jour depuis le dernier relevé
(09-16), et le chantier du jour était technique (JSON-LD), pas une nouvelle
page. Kreaxion toujours présent sur plusieurs requêtes Haute-Savoie/
Genevois, rien de nouveau côté concurrence. Aucun mouvement à attendre avant
plusieurs semaines à partir de la mise en ligne de chaque page (Lyon,
la plus récente, date d'hier).

### 2026-09-20

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 3 jours depuis le dernier relevé (09-17,
pas de run les 18/19), et la page la plus récente avant ce run (Lyon) n'a que
4 jours, largement sous le délai d'indexation Google. Kreaxion toujours
présent sur "création site internet Saint-Julien-en-Genevois", "création site
vitrine Haute-Savoie" et "refonte site internet Haute-Savoie". Aucun nouveau
concurrent observé sur les 9 requêtes par rapport aux runs précédents.
Premier relevé qui comptera vraiment pour la nouvelle page Haute-Savoie :
dans plusieurs semaines à partir d'aujourd'hui.

---

### 2026-09-21

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 1 jour depuis le dernier relevé (09-20),
page la plus récente (Haute-Savoie) n'a qu'un jour. Kreaxion toujours présent
sur les 3 mêmes requêtes qu'hier (Saint-Julien, vitrine Haute-Savoie, refonte
Haute-Savoie), aucun nouveau concurrent observé sur les 9 requêtes. Chantier
du jour (schema.org home) ne cible aucune de ces 9 requêtes directement — pas
de mouvement attendu sur ce tableau avant la prochaine page ville/contenu.

### 2026-09-22

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 1 jour depuis le dernier relevé (09-21),
aucune nouvelle page entre-temps (chantier du jour : audit de contenu, pas
une page ciblant une nouvelle requête). Kreaxion toujours présent sur les 3
mêmes requêtes que les runs précédents (Saint-Julien, vitrine Haute-Savoie,
refonte Haute-Savoie), aucun nouveau concurrent observé sur les 9 requêtes.
Pas de mouvement attendu sur ce tableau avant la prochaine page ville/
contenu ou avant le délai d'indexation Google de plusieurs semaines pour
les pages déjà en ligne.

---

### 2026-09-24

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 2 jours depuis le dernier relevé (09-22),
aucune nouvelle page en ligne entre-temps au moment de la mesure (mesurée
avant le chantier du jour). Kreaxion toujours présent sur les 3 mêmes
requêtes que les runs précédents (Saint-Julien, vitrine Haute-Savoie,
refonte Haute-Savoie), aucun nouveau concurrent direct observé sur les 9
requêtes — nouveau point noté côté tactique de contenu (pas un concurrent
supplémentaire) : Wiizup publie 2 longs guides ciblant spécifiquement
"refonte site internet Haute-Savoie". La nouvelle page "comment choisir une
agence web" du jour ne cible aucune de ces 9 requêtes (requête
informationnelle différente, non trackée dans ce tableau) — à ajouter à un
futur tableau si elle montre un signal de visibilité propre une fois
indexée.

---

### 2026-09-25

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 1 jour depuis le dernier relevé (09-24),
et le chantier du jour était technique (JSON-LD des pages projet), pas une
nouvelle page ciblant l'une de ces requêtes. Kreaxion toujours présent sur
les 3 mêmes requêtes que les runs précédents (Saint-Julien, vitrine
Haute-Savoie, refonte Haute-Savoie). Wiizup toujours présent sur "refonte
site internet Haute-Savoie" (2 guides), comme le 09-24. Aucun nouveau
concurrent observé sur les 9 requêtes. La page "comment choisir une agence
web" (09-24) n'a qu'un jour, toujours largement sous le délai d'indexation
Google — pas encore de signal de visibilité propre à ajouter à ce tableau.

---

### 2026-09-29

Absent sur les 4 requêtes relancées (Saint-Julien, Annemasse, Annecy, freelance
Genève), mesuré avant le chantier.

### 2026-09-27

| Requête | Position kotastudio.fr |
|---|---|
| création site internet Saint-Julien-en-Genevois | absent |
| agence web Annemasse | absent |
| création site internet Annecy | absent |
| agence web Lyon | absent |
| création site vitrine Haute-Savoie | absent |
| freelance création site internet Genève | absent |
| refonte site internet Haute-Savoie | absent |
| combien coûte un site internet (informationnelle) | absent |
| combien coûte un site vitrine (informationnelle) | absent |

Toujours absent partout — attendu, 2 jours depuis le dernier relevé
(09-25), mesuré avant le chantier du jour donc aucune nouvelle page en
ligne au moment de la mesure. Kreaxion toujours présent sur les 3 mêmes
requêtes que les runs précédents (Saint-Julien, vitrine Haute-Savoie,
refonte Haute-Savoie). Wiizup toujours présent sur "refonte site internet
Haute-Savoie" (2 guides), inchangé depuis le 09-24. Aucun nouveau
concurrent observé sur les 9 requêtes. La nouvelle page "quand refaire son
site internet" (chantier du jour) ne cible aucune de ces 9 requêtes
directement (requête informationnelle différente, non trackée dans ce
tableau) — à surveiller pour un signal de visibilité propre une fois
indexée, comme pour "comment choisir une agence web" le 09-24.

### 2026-10-02

Absent sur Saint-Julien, Annemasse, vitrine Haute-Savoie (3 requêtes mesurées). Autres non relancées.

### 2026-09-30

Absent sur Saint-Julien, Annemasse, vitrine Haute-Savoie (3 requêtes mesurées).
Autres non relancées, inchangées attendu. Nouvelle page non encore indexée.

---

### 2026-10-17

Absent sur Saint-Julien ; `site:kotastudio.fr` = home seule. Inchangé.

### 2026-10-18

Absent sur Saint-Julien ; `site:kotastudio.fr` = home seule. Inchangé.

### 2026-10-20

Absent sur Saint-Julien ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-10-22

Absent sur Saint-Julien ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-11-02

Absent sur Saint-Julien ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-11-07

Absent sur Saint-Julien ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-11-11

Absent sur Saint-Julien ; `site:kotastudio.fr` = 0 résultat. Inchangé. TXT Search Console désormais présent dans le DNS.

### 2026-11-12

Absent sur Saint-Julien et Annemasse ; `site:kotastudio.fr` = 0 résultat. Inchangé. Redirection www → apex confirmée en 308.

### 2026-11-13

Absent sur Saint-Julien et Annecy ; `site:kotastudio.fr` = 0 résultat. Inchangé. URL inexistante désormais en 404 (était 200).

### 2026-11-14

Absent sur « refonte site internet Haute-Savoie » et « agence web Lyon création site » ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-11-15

Absent sur « création site vitrine Haute-Savoie » et « freelance création site internet Genève » ; `site:kotastudio.fr` = 0 résultat. Inchangé.

### 2026-11-16

Absent sur « agence web Annemasse création site internet » et « création site internet Annecy » ; `site:kotastudio.fr` = 0 résultat. Inchangé. Core update de novembre en cours (10/11 → ~24/11).

### 2026-11-17

Absent sur « création site internet Saint-Julien-en-Genevois » et « refonte site internet Haute-Savoie agence » ; `site:kotastudio.fr` = 0 résultat. Inchangé. www racine désormais en 308.
Après déploiement : `/creation-site-internet-artisan` en 200 en prod (title + canonical propres), sitemap à 17 URLs, lien footer servi sur `/agence-web-lyon`, `/`, page prix, llms.txt en 200. IndexNow : POST de la nouvelle URL + llms.txt → HTTP 200.

### 2026-11-18

Absent sur « création site vitrine Haute-Savoie » et « agence web Lyon création site internet » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé. SERP « création site internet Thonon-les-Bains » relevée : annuaires/Malt/formations uniquement (cible de la nouvelle page).
Après déploiement : `/creation-site-internet-thonon-les-bains` en 200 en prod (title + canonical propres), sitemap à 18 URLs, lien footer servi sur `/`. IndexNow : POST de la nouvelle URL + page Haute-Savoie + llms.txt → HTTP 200.

### 2026-11-19

Absent sur « création site internet Annecy » et « agence web Annemasse » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé.

### 2026-11-20

Absent sur « création site internet Saint-Julien-en-Genevois » et « refonte site internet Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé. SERP « création site internet Pays de Gex » relevée : annuaires/Malt/partenaires Infomaniak uniquement (cible de la nouvelle page).
Après déploiement : `/creation-site-internet-pays-de-gex` en 200 en prod (title + canonical propres), sitemap à 19 URLs, lien footer servi sur `/`. IndexNow : POST de la nouvelle URL + llms.txt + sitemap → HTTP 200.

### 2026-11-22

Absent sur « création site internet Lyon agence web » et « création site vitrine Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé.

### 2026-11-23

Absent sur « agence web Annemasse création site internet » et « freelance création site internet Genève » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé. **Bing : 0 page indexée** (site: sans résultat du domaine) malgré IndexNow.
Après déploiement : `/apparaitre-dans-chatgpt-et-ia-site-local` sert la Q4 Business Hub en prod (~30 s après push), sitemap lastmod 2026-11-23, llms.txt à jour. IndexNow : POST page + llms.txt + sitemap → HTTP 200.

### 2026-11-24

Absent sur « création site internet Saint-Julien-en-Genevois » et « création site internet Annecy » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé. SERP « création site internet Cluses vallée de l'Arve » et « … La Roche-sur-Foron » relevées : annuaires/tourisme + 2 prestataires locaux, aucune page d'agence avec prix (cible de la nouvelle page Cluses).
Après déploiement : `/creation-site-internet-cluses` en 200 en prod (title + canonical propres), sitemap à 20 URLs, llms.txt à jour. IndexNow : POST page Cluses + page Haute-Savoie + llms.txt + sitemap → HTTP 200.

### 2026-11-25

Absent sur « agence web Annemasse création site internet » et « refonte site internet Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé. SERP « que préparer avant de faire créer son site internet » relevée : blogs nationaux génériques, aucun prestataire ne dit ce qu'il demande au client (cible du nouveau guide).
Après déploiement : `/que-preparer-avant-de-creer-son-site-internet` en 200 en prod (canonical propre, FAQ JSON-LD = visible 6/6), sitemap à 21 URLs, `/` en 200. IndexNow : POST nouvelle page + page prix + llms.txt + sitemap → HTTP 200.

### 2026-11-26

Absent sur « création site vitrine Haute-Savoie » et « agence web Lyon création site internet » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé.
Après déploiement (`030d506`) : guide « Que préparer » sert `dateModified` en prod, Cluses `"dateModified":"2026-11-24"`, date visible de la page prix inchangée, `/` en 200. Pas d'IndexNow (contenu visible identique).

### 2026-11-27

Absent sur « création site internet Saint-Julien-en-Genevois » et « freelance création site internet Genève » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (près de 12 semaines sans aucune page indexée).
Après déploiement (`0c362fc`) : `/agence-web-lyon` sert les nouveaux liens en prod (2 liens « Que préparer » et 2 « ChatGPT/IA » avec le footer, ~40 s après push), `/` en 200. Pas d'IndexNow (liens seuls). Item 23(a) déjà fait.

### 2026-11-28

Absent sur « création site internet Annecy » et « agence web Annemasse » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (12 semaines sans aucune page indexée).
Après déploiement (`5e88c7f`) : `/combien-de-temps-pour-apparaitre-sur-google` en 200 en prod avec son FAQPage, présent dans le sitemap servi, `/` en 200. IndexNow (nouveau guide + page prix) : HTTP 200. Item 24(a) déjà fait.

### 2026-11-29

Absent sur « création site internet Saint-Julien-en-Genevois » et « refonte site internet Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (12 semaines sans aucune page indexée). SERP « création site internet Chambéry » : annuaires uniquement (base de comparaison pour la nouvelle page).
Après déploiement (`c05bd18`) : `/creation-site-internet-chambery` en 200 en prod avec son FAQPage, présente dans le sitemap servi, `/` en 200. IndexNow (nouvelle page + sitemap) : HTTP 200. Item 25(a) déjà fait.

### 2026-11-30

Absent sur « création site internet Saint-Julien-en-Genevois » et « agence web Annemasse création site internet » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (12 semaines sans aucune page indexée). Core update de novembre terminé le 24/11.
Après déploiement (`c815c33`) : `/agence-web-lyon` sert le lien vers le guide délais (2 occurrences : contexte + footer), `/` en 200. Item 26(a) fait. Pas d'IndexNow (seuls des liens ajoutés).

### 2026-12-01

Absent sur « création site internet Annecy » et « freelance création site internet Genève » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`3f3c359`) : `/` en 200 et sert 2 `minPrice` ; `/agence-web-lyon` sert `minPrice` (offres ville + entité) et « À partir de 790 € ». Item 27(a) déjà fait. Pas d'IndexNow (balisage seul).

### 2026-12-02

Absent sur « création site vitrine Haute-Savoie » et « agence web Lyon création site internet » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`1e0f94a`) : `/site-internet-location-ou-achat` en 200 en prod (title + canonical propres, FAQPage servi), présente dans le sitemap et llms.txt servis, lien footer servi sur `/`, `/` en 200. IndexNow (nouvelle page + sitemap + llms.txt) : HTTP 200. Item 28(a) déjà fait.

### 2026-12-03

Absent sur « création site internet Saint-Julien-en-Genevois » et « refonte site internet Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`4e9fe77`) : les 4 pages (prix, propriété/domaine, artisans, choisir une agence) en 200 servent 2 liens vers `/site-internet-location-ou-achat` (contexte + footer). Item 29(a) déjà fait.

### 2026-12-04

Absent sur « agence web Annemasse création site internet » et « création site internet Sallanches » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`3441019`) : `/mentions-legales-obligatoires-site-internet` en 200 en prod (FAQPage servi), présente dans le sitemap et llms.txt servis, `/creation-site-internet-artisan` sert 2 liens vers le guide (contexte + footer), `/` en 200. IndexNow (nouvelle page + sitemap + llms.txt) : HTTP 200. Item 30(a) déjà fait.

### 2026-12-06

Absent sur « création site internet Annecy » et « création site vitrine Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`498646c`) : les 3 pages servent 2 liens vers le guide (contexte + footer), `/` en 200. Item 31(a) déjà fait.

### 2026-12-07

Absent sur « création site internet Saint-Julien-en-Genevois » et « agence web Lyon création site internet » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (13 semaines sans aucune page indexée).
Après déploiement (`04bcbe3`) : `/creation-site-internet-la-roche-sur-foron` en 200 en prod (FAQPage servi), présente dans le sitemap et llms.txt servis, `/` en 200. IndexNow (nouvelle page + sitemap + llms.txt) : HTTP 200. Item 32(a) déjà fait.

### 2026-12-08

Absent sur « création site internet Annecy » et « refonte site internet Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (14 semaines sans aucune page indexée).
Après déploiement (`a89407f`) : `/creation-refonte-site-internet-haute-savoie` en 200 en prod, sert « 8 décembre 2026 », FAQPage, 3 liens vers La Roche-sur-Foron (Q1 + autres zones + footer) ; lastmod 2026-12-08 servi dans le sitemap ; `/` en 200. IndexNow (page + sitemap + llms.txt) : HTTP 200. Item 33(a) déjà fait.


### 2026-12-09

Absent sur « agence web Annemasse création site internet » et « création site vitrine Haute-Savoie » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (14 semaines sans aucune page indexée).
Après déploiement (`9517f53`) : `/aide-subvention-creation-site-internet` en 200 en prod (FAQPage + HowTo servis, « 9 décembre 2026 »), présente dans le sitemap et llms.txt servis, `/` en 200. IndexNow (nouvelle page + sitemap + llms.txt + page prix) : HTTP 200. Item 34(a) déjà fait.

### 2026-12-10

Absent sur « freelance création site internet Genève » et « création site internet Saint-Julien-en-Genevois » ; `site:kotastudio.fr` = 0 résultat du domaine. Inchangé (14 semaines sans aucune page indexée). NAP servi conforme à la nouvelle graphie « 13 avenue du Docteur Palluel ».
Après déploiement (`2d6414c`) : `/agence-web-annemasse`, `/creation-site-internet-artisan`, `/site-internet-location-ou-achat` servent chacune 2 liens vers le guide aides (contexte + footer) ; `/` en 200. Pas d'IndexNow (ajout de liens, aucun texte de réponse modifié). Item 35(a) déjà fait.

## Ce que Yanis doit fournir (résumé, voir aussi "Hypothèses à vérifier")

0vicies-semel. **22/12 (session avec Yanis)** : Search Console est validée et 35 pages sont indexées. Tous les points
« valider Search Console », « TXT DNS » et « aucune page indexée » ci-dessous sont PÉRIMÉS. Reste utile : avis Google.

0vicies. **(PÉRIMÉ)** **22/12 — LE point n° 1** : cliquer « Valider » dans Search Console (le TXT DNS est déjà en place, rien à faire chez OVH), soumettre sitemap.xml, demander l'indexation, puis noter ici le résultat. Ensuite Bing Webmaster Tools. Les mentions « TXT DNS OVH » plus bas sont périmées.

0novodecies. **19/12 — fiscalité** : prévenir si Kota sort de la franchise de TVA (CA > 37 500 € ou option), car le guide fiscal et tous les prix « nets » deviendraient faux ; confirmer que les factures portent « TVA non applicable, art. 293 B du CGI ». Toujours n° 1 : Search Console (TXT DNS OVH) + Bing Webmaster Tools — 15 semaines sans page indexée visible.

0octodecies. **18/12** : rien de nouveau à fournir. Toujours n° 1 : valider Search Console (TXT DNS OVH) + Bing Webmaster Tools — 15 semaines sans aucune page indexée visible ; tout le travail de contenu attend ce déblocage.

0septdecies. **Accessibilité (17/12)** : ce que Kota fait vraiment en accessibilité sur les sites livrés (et sur les CGV d'une boutique en ligne) — voir Hypothèses 17/12. Rappel n° 1 inchangé : Search Console + Bing Webmaster Tools.


0sedecies. **Rumilly (12/12)** : clients ou contacts commerçants dans l'Albanais ? présentiel possible ? prix indicatif d'un site marchand / boutique en ligne ?


0quindecies. **Guide aides (09/12)** : devis non signé possible pour un dossier d'aide ? prix indicatif d'une boutique en ligne ? clients commerçants dans l'agglo d'Annemasse ?


0quattuordecies. **NOUVEAU (07/12)** : (a) une fois Search Console validée, menu Paramètres → « Search generative AI » : vérifier que le site est **inclus**, puis regarder le rapport « Generative AI » (performances dans les AI Overviews / AI Mode) — c'est la première mesure GEO disponible ; (b) La Roche-sur-Foron : clients réels dans le Pays Rochois ? présentiel possible ?

0terdecies. **Mentions légales (04/12)** : numéro de téléphone de l'hébergeur à ajouter sur /mentions-legales (exigence légale) ; dire si Kota fournit mentions légales + politique de confidentialité + bandeau cookies aux clients (pour l'écrire sur le guide).

0duodecies. **Horaires (rappel 01/12)** : le JSON-LD annonce lun–ven 9 h–18 h, la fiche Google dit « sur rendez-vous » : lequel est vrai ? (NAP + horaires doivent être identiques partout).

0undecies. **Guide délais Google (28/11)** : à la mise en ligne d'un site client, Kota crée-t-il la Search Console (et soumet-il le sitemap) et la fiche Google Business ? Si oui, le dire permettrait de l'écrire noir sur blanc dans la Q7.

0decies. **Guide « Que préparer » (25/11)** : qui achète le domaine d'un client et au nom de qui ; coût domaine/hébergement après la 1re année ; délai décalé si le client tarde ? ; photos libres de droits possibles si le client n'en a pas ?

0nonies. **Cluses (24/11)** : client réel dans la vallée de l'Arve ? présentiel à Cluses possible ? le formulaire accepte-t-il un fichier joint ?

0octies. **NOUVEAU (23/11) — 5 min chacun** : (a) **Bing Webmaster Tools** : Bing n'a toujours AUCUNE page du site malgré IndexNow ; ajouter le site (import depuis Search Console une fois validée, sinon vérification par fichier/DNS) et soumettre `sitemap.xml` — ChatGPT Search s'appuie largement sur Bing. (b) **ChatGPT Business Hub** : ouvrir ChatGPT → barre latérale → Business Hub, chercher « Kota Studio » et voir si la revendication est proposée (probablement pas encore pour une entreprise française ; si oui, choisir la vérification par TXT DNS chez OVH comme pour Google, et dire au run suivant ce qui a été renseigné).

0septies. **TOUJOURS URGENT (22/11)** : 2,5 mois sans aucune page indexée. Rien ne bloque côté site (robots Allow, pas de noindex, sitemap OK). Le seul levier qui manque est la validation Search Console (item 0) + soumission du sitemap + « Demander l'indexation » de l'accueil et de la page prix.

0sexies. **Pays de Gex (20/11)** : clients réels dans le Pays de Gex ? présentiel possible ? option langue +390 € = par langue, traduction incluse ou non ?

0quinquies. **Artisans (17/11)** : coût domaine + hébergement après la 1re année (inclus ou non ?) et 1–2 phrases vraies sur le projet HCE BTP.

0quater. **Vercel (16/11)** : si `www.kotastudio.fr/` ne redirige toujours pas après ce déploiement, régler le domaine www en « Redirect to kotastudio.fr » dans Vercel > Settings > Domains.
0ter. **Margaux CDR (15/11)** : margauxcdr.com ne répond plus (DNS cassé) alors que l'accueil y renvoie — faire réparer ou masquer la carte.
0bis. **Adresse (14/11)** : la BAN officielle dit « 13 Avenue du docteur Palluel », le site dit « 13 rue du Docteur Paluel ». Dire ce qu'affiche la fiche Google pour aligner le NAP. Fournir aussi les liens exacts fiche Google / Malt / Contra pour le `sameAs`.
0. **URGENT (11/11, toujours pas d'effet visible au 13/11)** : le TXT DNS est en place → ouvrir Search Console (propriété domaine kotastudio.fr), cliquer « Valider », soumettre `sitemap.xml`, demander l'indexation de la home et des pages villes. Puis Bing Webmaster Tools (import depuis Search Console).
1. Adresse postale complète du siège (mentions légales + cohérence Google
   Business).
2. Infos légales manquantes (SIRET, forme juridique, capital, TVA, email,
   directeur de publication).
3. Confirmation NAP exact de la fiche Google Business.
4. Logos clients réels, `liveUrl` des projets, contenu réel des 4 pages
   projet, vrais témoignages.
5. Positionnement à clarifier pour la future page Genève (freelance vs
   agence).
6. Coût de la maintenance mensuelle et du pack SEO avancé (actuellement
   "sur devis" dans `content.js > offer.extras`) — permettrait de compléter
   la page `/combien-coute-un-site-internet` avec une réponse chiffrée.
7. Localisation réelle des clients "Markus Immobilier" (Lyon/Villeurbanne ?)
   et "Sensoria" (Belgique ?) — retirées de `llms.txt` le 2026-09-16 car
   non vérifiées et absentes de `content.js`. À confirmer pour réintégration
   et, pour Markus Immobilier, pour un éventuel lien vers la page Lyon.
8. Fonctionnalités réelles des projets Tel & Cash (back-office avec SEO et
   statistiques ?) et Markus Immobilier (estimation immobilière en ligne,
   SEO local ?) — retirées de `llms.txt` le 2026-09-22 car non vérifiées et
   absentes de `content.js`. À confirmer pour réintégration dans `llms.txt`
   et, idéalement, pour remplir les pages projet correspondantes.
