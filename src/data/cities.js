/* ============================================================================
   KOTA STUDIO — PAGES VILLES (SEO local)
   Une entrée par page "création de site internet à <ville>". Le composant
   src/pages/CityPage.jsx affiche 5 sections en questions/réponses directes
   (format GEO : réponse en 2-3 phrases en tête de chaque H2), reprises telles
   quelles dans le JSON-LD FAQPage (aucun écart entre le texte visible et le
   schema.org).
   Les prix, délais et inclus viennent de `content.js` (offer/process) : une
   seule source de vérité, jamais dupliqués ici en dur.
   Pour ajouter une ville : nouvelle entrée + route automatique via
   /:citySlug dans App.jsx (aucune autre modif nécessaire).
   ============================================================================ */

export const cities = [
  {
    slug: "creation-site-internet-saint-julien-en-genevois",
    cityName: "Saint-Julien-en-Genevois",
    badge: "Saint-Julien-en-Genevois",
    metaTitle: "Création de site internet à Saint-Julien-en-Genevois | Kota Studio",
    metaDescription:
      "Agence web basée à Saint-Julien-en-Genevois (74160) : site internet dès 790 €, boutique en ligne, refonte. Prix fixe, livré en 14 jours, révisions illimitées.",
    h1: "Création de site internet à Saint-Julien-en-Genevois",
    intro:
      "Kota Studio est une agence web installée au 13 avenue du Docteur Palluel, à Saint-Julien-en-Genevois. Elle crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants de la commune et du Genevois : dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours.",
    updatedAt: "22 décembre 2026",
    /* Q1 : études de cas réelles (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    priceRelatedLinks: [
      { to: "/aide-subvention-creation-site-internet", label: "Quelles aides pour financer un site internet en Haute-Savoie ?" },
    ],
    answerLinks: {
      3: [{ to: "/projets/tel-and-cash", label: "Cas réel : Tel & Cash, la boutique en ligne d'un magasin de centre-ville" }],
      4: [{ to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues" }],
      5: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Saint-Julien-en-Genevois ?",
        a: "Choisissez une agence qui vous montre des sites réellement en ligne, annonce ses prix et vous laisse propriétaire de votre site. Kota Studio travaille depuis Saint-Julien-en-Genevois : vous pouvez vous rencontrer sur place, et vous gardez le même interlocuteur, Yanis Ouammou, du premier appel à la mise en ligne. Les réalisations sont consultables en ligne : une entreprise de travaux publics du Jura, une boutique de smartphones à Angers, une agence immobilière près de Lyon.",
      },
      {
        q: "Combien coûte un site internet à Saint-Julien-en-Genevois ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €, tout compris. Le prix exact dépend du nombre de pages et des options : un devis à prix fixe est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour avoir mon site ?",
        a: "14 jours, du premier échange à la mise en ligne, avec un processus en 5 étapes présenté ci-dessous. Ce qui fait tenir le délai, c'est surtout la rapidité de vos retours et de l'envoi de vos textes et photos.",
      },
      {
        q: "Pouvez-vous créer une boutique en ligne pour un commerce de Saint-Julien ?",
        a: "Oui. Une boutique en ligne permet à un commerce de centre-ville de vendre au-delà de sa rue, tout en gardant le retrait en magasin. C'est ce que Kota Studio a fait pour Tel & Cash, un magasin de smartphones : catalogue, paiement sécurisé, livraison suivie et retrait gratuit en boutique avec un code. Le prix d'une boutique dépend du nombre de produits et des modes de livraison : il est chiffré après l'appel de 15 minutes.",
      },
      {
        q: "Mes clients viennent de France et de Suisse : que doit prévoir mon site ?",
        a: "À Saint-Julien, la frontière est à côté : votre site doit dire clairement où vous intervenez, dans quelle monnaie vous facturez et comment vous joindre depuis la Suisse, avec un numéro au format international (+33) et un bouton WhatsApp. Si une partie de vos clients ne lit pas le français, une langue supplémentaire est proposée en option (+390 € par langue).",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place. À Saint-Julien, plusieurs agences et artisans visent les mêmes recherches : ce qui fait la différence ensuite, ce sont une fiche Google complète, des avis réguliers et des pages qui répondent aux vraies questions de vos clients. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
      {
        q: "Intervenez-vous aussi autour de Saint-Julien-en-Genevois ?",
        a: "Oui. Kota Studio travaille avec les entreprises du Genevois haut-savoyard (Viry, Archamps, Collonges-sous-Salève, Neydens, Valleiry), du Pays de Gex, d'Annemasse et d'Annecy. Le rendez-vous se fait sur place ou en visio, au même prix et dans le même délai.",
      },
    ],
  },
  {
    slug: "creation-site-internet-annecy",
    cityName: "Annecy",
    badge: "Annecy",
    metaTitle: "Création de site internet à Annecy | Kota Studio",
    metaDescription:
      "Site internet à Annecy dès 790 €, prix fixe, livré en 14 jours. Clientèle étrangère, location saisonnière, immobilier : nos réponses.",
    h1: "Création de site internet à Annecy",
    intro:
      "Kota Studio crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants d'Annecy et de son agglomération : Épagny Metz-Tessy, Poisy, Argonay, Sevrier, Saint-Jorioz. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à moins d'une heure de route.",
    updatedAt: "26 décembre 2026",
    /* Q1 : étude de cas réelle (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    /* Sources lues le 26/12/2026 : Ville d'Annecy, portrait international
       (données 2022, campings 2019) ; Grand Annecy, plateforme Déclaloc. */
    answerLinks: {
      3: [
        { href: "https://www.annecy.fr/fileadmin/mediatheque_annecy/kiosque/profil_international_du_terrotoire_d_annecy_2023_V5__1_.pdf", label: "Source : Ville d'Annecy, portrait international, données 2022-2023 (PDF)" },
        { to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues" },
      ],
      4: [{ href: "https://grandannecy.declaloc.fr/macommune/annecy/", label: "Source : Grand Annecy, réglementation des meublés de tourisme" }],
      5: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, un site avec outil d'estimation" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Annecy ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et dit clairement où elle est installée. L'offre est large à Annecy : comparez surtout ce que le prix comprend et qui sera votre interlocuteur. Kota Studio n'a pas de bureau à Annecy : le studio est à Saint-Julien-en-Genevois, à moins d'une heure de route. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin, et vous parlez à la même personne, Yanis Ouammou, du premier appel à la mise en ligne.",
      },
      {
        q: "Combien coûte un site internet à Annecy ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €. Chaque langue supplémentaire coûte 390 €. Le montant exact dépend du nombre de pages et des options, pas de votre quartier ni de votre secteur : un devis à prix fixe est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Annecy ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous. Ce qui fait tenir ce délai, c'est la rapidité de vos retours et de l'envoi de vos textes et photos. Si votre activité dépend de l'été, ne visez pas une mise en ligne en juin : Google a besoin de temps pour découvrir et classer un nouveau site.",
      },
      {
        q: "Faut-il traduire mon site pour les touristes à Annecy ?",
        a: "Oui si vous vivez du tourisme, non si vos clients sont surtout des habitants. En 2022, 24 % des nuitées dans les hôtels du bassin annécien venaient de visiteurs étrangers, d'abord suisses, britanniques, allemands, américains et italiens (Ville d'Annecy). L'anglais est donc la première langue à ajouter. Pour un camping, pensez aussi au néerlandais : en hôtellerie de plein air, la clientèle néerlandaise arrive en tête, avec 42 % du volume des nuitées (données 2019 citées par la Ville). Traduisez en priorité les tarifs, les horaires, l'accès et la réservation.",
      },
      {
        q: "Je loue un meublé de tourisme à Annecy : que doit afficher mon site ?",
        a: "Votre numéro d'enregistrement, en plus des photos, des tarifs et du calendrier. Le Grand Annecy l'exige dans toutes les annonces en ligne, quel que soit le site, dès le premier jour de location, pour une résidence principale comme secondaire. Son absence expose à une amende pouvant aller jusqu'à 5 000 €. Une résidence secondaire demande aussi une autorisation de changement d'usage dès la première nuit. Ces règles évoluent : vérifiez votre cas sur la plateforme du Grand Annecy avant de publier. Ajoutez ensuite un bouton pour réserver ou vous écrire en direct.",
      },
      {
        q: "Quel site pour une agence immobilière à Annecy ?",
        a: "Un site qui fait venir des vendeurs, pas seulement une liste d'annonces. Il doit donner à un propriétaire une raison de vous confier son bien. Pour Markus Immobilier, une agence de Villeurbanne, Kota Studio a créé un outil d'estimation en 5 étapes qui compare le bien aux ventes réelles publiées par l'État, des pages par quartier et un blog. D'après l'agence, le site lui a déjà apporté un client, et 3 à 5 personnes l'ont trouvée par ChatGPT et les IA (point fait fin octobre 2026).",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT à Annecy ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place, et la concurrence est forte à Annecy. Visez d'abord des recherches précises, votre métier avec votre quartier ou votre commune, plutôt que « Annecy » seul. La suite se joue sur une fiche Google complète et des avis réguliers. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "agence-web-annemasse",
    cityName: "Annemasse",
    badge: "Annemasse",
    crossLinkLabel: "Agence web à Annemasse",
    /* Q1 : étude de cas réelle d'un commerce de centre-ville (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/tel-and-cash", label: "Cas réel : Tel & Cash, la boutique en ligne d'un magasin de centre-ville" },
    ],
    /* Sources lues le 24/12/2026 : règlement d'aide CC_2024_0150 (Annemasse Agglo),
       tram-pietonnisation.fr, hautesavoie.fr (inauguration du 17/10/2026), Insee. */
    answerLinks: {
      3: [
        { to: "/aide-subvention-creation-site-internet", label: "Toutes les conditions de l'aide d'Annemasse Agglo et de la Région" },
        { href: "https://www.annemasse-agglo.fr/sites/default/files/2024-12/AA_nouveau_r%C3%A8glement_2024.pdf", label: "Source : règlement d'attribution d'Annemasse Agglo, 27 novembre 2024 (PDF)" },
      ],
      4: [
        { href: "https://www.tram-pietonnisation.fr/les-projets/la-pietonnisation/un-centre-ville-apaise/", label: "Source : les rues piétonnes d'Annemasse, site officiel du projet" },
        { href: "https://hautesavoie.fr/inauguration-du-prolongement-du-tramway-dannemasse/", label: "Source : Département de la Haute-Savoie, prolongement du tram, 17 octobre 2026" },
      ],
      5: [{ href: "https://www.insee.fr/fr/statistiques/6444379", label: "Source : Insee Analyses Auvergne-Rhône-Alpes n° 145, mai 2022" }],
      6: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    metaTitle: "Agence web à Annemasse | Kota Studio",
    metaDescription:
      "Site internet à Annemasse dès 790 €, prix fixe, livré en 14 jours. Aide d'Annemasse Agglo, centre-ville piéton, clientèle frontalière : nos réponses.",
    h1: "Agence web à Annemasse",
    intro:
      "Kota Studio crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants d'Annemasse et de son agglomération : Ambilly, Gaillard, Ville-la-Grand, Vétraz-Monthoux, Cranves-Sales. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à environ 30 minutes de route.",
    updatedAt: "24 décembre 2026",
    faqs: [
      {
        q: "Quelle agence web choisir à Annemasse ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et dit clairement où elle est installée. Une page « agence web Annemasse » ne prouve pas que l'agence y est installée : regardez l'adresse dans ses mentions légales. Kota Studio n'a pas non plus de bureau à Annemasse : le studio est à Saint-Julien-en-Genevois, à environ 30 minutes de route. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin et un seul interlocuteur, Yanis Ouammou, du premier appel à la mise en ligne.",
      },
      {
        q: "Combien coûte un site internet à Annemasse ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €. Le prix est le même à Annemasse, à Gaillard ou à Ville-la-Grand : il dépend du nombre de pages et des options, pas de la commune. Un devis à prix fixe est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Annemasse ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous. Ce qui fait tenir ce délai, c'est la rapidité de vos retours et de l'envoi de vos textes et photos. Si vous demandez une aide publique, ajoutez le temps du dossier : il doit être déposé avant de signer le devis.",
      },
      {
        q: "Annemasse Agglo peut-elle financer mon site internet ?",
        a: "En partie, si vous tenez un commerce avec point de vente et si le site est un site marchand. Le règlement de l'agglomération (novembre 2024) couvre 25 % des dépenses, jusqu'à 5 000 € d'aide, à partir de 5 000 € HT de dépenses. Un site à 790 € ou 1 290 € n'atteint donc pas ce minimum seul : il faut l'intégrer à un projet plus large, comme la rénovation de la vitrine. Les professions libérales, les agences immobilières et la restauration rapide sont exclues. Envoyez votre lettre d'intention avant de signer le moindre devis, et vérifiez auprès de l'agglomération qu'il reste des crédits pour l'année.",
      },
      {
        q: "Mon commerce est dans le centre piéton d'Annemasse : que doit dire mon site ?",
        a: "Il doit expliquer comment venir jusqu'à vous aujourd'hui, car les anciens repères ont changé. Les rues René Blanc, Paul Bert, du Commerce et des Vétérans sont piétonnes, ainsi qu'une partie de l'avenue Pasteur, et le prolongement du tram 17 jusqu'au Perrier a été inauguré le 17 octobre 2026. Indiquez l'arrêt de tram et le parking les plus proches, vos horaires et, si vous le proposez, le retrait en magasin. Mettez les mêmes informations sur votre fiche Google. En cas de travaux dans votre rue, une ligne en haut du site suffit : « ouvert pendant les travaux », avec l'accès à utiliser.",
      },
      {
        q: "Mes clients travaillent à Genève : qu'est-ce que mon site doit prévoir ?",
        a: "Il doit leur permettre de vous contacter ou de réserver en dehors des heures de bureau. Dans l'agglomération d'Annemasse, une personne en emploi sur deux travaille en Suisse, soit environ 20 000 habitants (Insee, chiffres 2018). Affichez donc sur téléphone vos horaires du soir et du samedi, un bouton WhatsApp et un formulaire court. Si vous recevez aussi des clients suisses, donnez votre numéro au format international (+33) et précisez la monnaie de vos prix.",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT à Annemasse ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place, et la concurrence est réelle sur Annemasse. La suite se joue sur une fiche Google complète, des avis réguliers et des pages qui nomment vos services et vos communes. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "agence-web-lyon",
    cityName: "Lyon",
    badge: "Lyon",
    crossLinkLabel: "Agence web à Lyon",
    metaTitle: "Agence web à Lyon | Kota Studio",
    metaDescription:
      "Site internet à Lyon dès 790 €, prix fixe, livré en 14 jours. Client à Villeurbanne, commerce dans la ZTL, recherche par arrondissement : nos réponses.",
    h1: "Agence web à Lyon",
    intro:
      "Kota Studio crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants de Lyon et de son agglomération. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à environ 1h30 de route : le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin.",
    updatedAt: "28 décembre 2026",
    /* Q1 : guide de choix. Q4 et Q6 : faits de content.js > projects.
       Q5 : lue le 28/12/2026 sur deux pages de la Métropole de Lyon
       (assouplissement de la ZTL au 09/12/2026). À relire chaque trimestre. */
    firstAnswerLinks: [
      { to: "/comment-choisir-une-agence-web", label: "Les questions à poser à une agence avant de signer" },
    ],
    answerLinks: {
      3: [{ to: "/projets/markus-immobilier", label: "Voir l'étude de cas : Markus Immobilier, à Villeurbanne" }],
      4: [
        { href: "https://mobilites.grandlyon.com/presquile-les-acces", label: "Source : Métropole de Lyon, les accès à la Presqu'île" },
        { href: "https://www.grandlyon.com/actualite/de-nouvelles-mesures-pour-sauver-les-commerces-et-rouvrir-la-presquile", label: "Source : Métropole de Lyon, les nouveaux horaires depuis le 9 décembre 2026" },
        { to: "/projets/tel-and-cash", label: "Cas réel : Tel & Cash, vente en ligne et retrait gratuit en boutique" },
      ],
      5: [{ href: "https://support.google.com/business/answer/7091?hl=fr", label: "Source : Google, comment améliorer son classement local" }],
      6: [{ to: "/site-internet-location-ou-achat", label: "Location ou achat d'un site : le guide complet" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Lyon ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et vous dit qui fera le travail. L'offre est très large à Lyon : demandez à chacune ce que le prix comprend, le délai écrit dans le devis et à quel nom sera le nom de domaine. Kota Studio n'a pas de bureau à Lyon. Si vous tenez à des réunions régulières sur place, une agence lyonnaise vous conviendra mieux. Si vous cherchez un prix fixe et une seule personne du premier appel à la mise en ligne, Yanis Ouammou, la distance ne change rien au travail livré.",
      },
      {
        q: "Combien coûte un site internet à Lyon ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €, au même prix à Lyon qu'en Haute-Savoie. Le montant exact dépend du nombre de pages et des options, pas de votre arrondissement ni de votre secteur. Un devis à prix fixe est donné après un appel de 15 minutes, sans engagement. Une boutique en ligne se chiffre sur devis.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Lyon ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous. Le travail à distance n'allonge pas ce délai : la maquette se valide en visio, avant la moindre ligne de code. Ce qui peut le rallonger, ce sont des textes, des photos ou des validations qui tardent.",
      },
      {
        q: "Kota Studio a-t-il déjà travaillé avec une entreprise de l'agglomération lyonnaise ?",
        a: "Oui : Markus Immobilier, une agence immobilière de Villeurbanne, dont le site est en ligne. Elle voulait attirer des propriétaires vendeurs, pas seulement afficher des annonces. Kota Studio a créé un outil d'estimation en 5 étapes qui compare le bien aux ventes réelles publiées par l'État et envoie un rapport PDF, des pages par quartier et un blog. D'après l'agence, le site lui a déjà apporté un client, et 3 à 5 personnes l'ont trouvée par ChatGPT et les IA (point fait fin octobre 2026).",
      },
      {
        q: "Mon commerce est dans la ZTL de la Presqu'île : que doit indiquer mon site ?",
        a: "Quand et comment venir, avec les horaires à jour. Depuis le 9 décembre 2026, la zone à trafic limité est ouverte à tous les véhicules du lundi au vendredi de 6 h à 20 h. L'accès reste réservé aux véhicules autorisés la nuit, le week-end et les jours fériés (Métropole de Lyon). Un client qui a gardé l'ancienne règle en tête peut donc renoncer à venir pour rien. Affichez sur votre page contact les horaires d'accès en voiture, le parking et l'arrêt de métro les plus proches : les parkings de la Presqu'île restent accessibles à tous. Pour le samedi, proposez de réserver ou de commander en ligne avant de passer. Ces horaires ont déjà changé : vérifiez-les avant de publier.",
      },
      {
        q: "Faut-il une page par arrondissement pour être trouvé sur Google à Lyon ?",
        a: "Non, sauf si vous avez quelque chose de différent à dire sur chacun. Pour les résultats de la carte, Google s'appuie sur la pertinence, la distance et la notoriété : une page « 6e arrondissement » ne rapproche pas votre adresse du client. Commencez par une fiche Google complète, des avis réguliers et une page par service, avec votre quartier écrit en toutes lettres. Une page de quartier devient utile quand elle contient de vraies informations locales, comme des prix de vente pour une agence immobilière. Personne ne peut garantir une première place, surtout dans une ville aussi concurrentielle.",
      },
      {
        q: "Site à 0 € avec abonnement ou site acheté, comment comparer ?",
        a: "Comparez le coût total sur la même durée, pas le prix de départ. Exemple purement arithmétique : 100 € par mois pendant 36 mois font 3 600 €, même si la création est affichée à 0 €. Pour un site acheté, ajoutez au prix de création le nom de domaine, l'hébergement et la maintenance éventuelle. Demandez aussi, par écrit, ce que vous gardez si vous arrêtez de payer : le site, les textes, le nom de domaine. Chez Kota Studio, vous payez la création en deux fois, 50 % à la commande et 50 % à la livraison.",
      },
    ],
  },
  {
    slug: "creation-site-internet-thonon-les-bains",
    cityName: "Thonon-les-Bains",
    badge: "Thonon-les-Bains · Chablais",
    metaTitle: "Création de site internet à Thonon-les-Bains et dans le Chablais | Kota Studio",
    metaDescription:
      "Site internet à Thonon-les-Bains dès 790 €, prix fixe, livré en 14 jours. Touristes du Léman, clientèle suisse, meublé de tourisme : nos réponses.",
    h1: "Création de site internet à Thonon-les-Bains",
    intro:
      "Kota Studio crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants de Thonon-les-Bains et du Chablais : Évian-les-Bains, Publier, Sciez, Douvaine, vallées d'Abondance et d'Aulps. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à un peu moins d'une heure de route.",
    updatedAt: "29 décembre 2026",
    /* Q1 : étude de cas réelle (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    /* Sources lues le 29/12/2026 : Guide partenaires 2026 des offices de
       Thonon et Destination Léman (p. 5 : 43,3 % de touristes étrangers, dont
       Suisse 41 %, Allemagne 4 %, Italie 3 %, du 01/01 au 17/10/2025 ; p. 10 :
       Apidae ; p. 17 : adhésion annuelle 2026) ; Insee Analyses ARA n° 145
       (13 652 frontaliers sur 39 812 actifs occupés, 2018) ; portail
       thonon.taxesejour.fr (numéro national « premier trimestre 2027 » : à
       relire au printemps 2027). */
    answerLinks: {
      3: [
        { href: "https://www.thonon-leman-tourisme.com/app/uploads/2026/08/guide-partenaire-2026.pdf", label: "Source : offices de tourisme de Thonon et Destination Léman, guide partenaires 2026 (PDF)" },
        { to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues" },
      ],
      4: [{ href: "https://www.insee.fr/fr/statistiques/6444379", label: "Source : Insee, travailleurs frontaliers vers la Suisse (données 2018)" }],
      6: [{ href: "https://thonon.taxesejour.fr/portail/homepage-declaloc", label: "Source : Commune de Thonon-les-Bains, déclaration des meublés de tourisme" }],
      7: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Thonon-les-Bains ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et dit où elle est installée. Une page « agence web à Thonon » ne prouve pas qu'il y a un bureau à Thonon : cherchez l'adresse dans les mentions légales. Kota Studio n'en a pas sur place : le studio est à Saint-Julien-en-Genevois, à environ 45 km. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin, et vous parlez à la même personne, Yanis Ouammou, du premier appel à la mise en ligne.",
      },
      {
        q: "Combien coûte un site internet à Thonon-les-Bains ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €. Chaque langue supplémentaire coûte 390 €. Le montant exact dépend du nombre de pages et des options : un devis à prix fixe est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Thonon ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous, si vos textes, photos et validations arrivent vite. Au bord du Léman, le pic de fréquentation de 2025 est tombé la semaine du 2 août. Pour une activité d'été, lancez donc le projet en hiver ou au début du printemps : Google a besoin de temps pour découvrir et classer un nouveau site.",
      },
      {
        q: "Que doit prévoir mon site pour les touristes du Léman ?",
        a: "Trois réponses visibles dès l'accueil : êtes-vous ouvert, où êtes-vous, comment réserver ou appeler. Pensez d'abord aux Suisses : autour de Thonon, Sciez, Douvaine et Yvoire, 43 % des touristes venaient de l'étranger en 2025, et la Suisse arrive loin devant, avec 41 % de ces visiteurs étrangers, contre 4 % pour l'Allemagne et 3 % pour l'Italie (offices de tourisme, du 1er janvier au 17 octobre 2025). Un numéro au format international (+33) et des horaires de saison à jour passent donc avant la traduction. Si vous accueillez aussi des visiteurs qui ne lisent pas le français, l'anglais est la première langue à ajouter.",
      },
      {
        q: "Mes clients habitent le Chablais et travaillent en Suisse : qu'est-ce que ça change pour mon site ?",
        a: "Ils vous contacteront surtout en dehors de leurs heures de travail : votre site doit prendre les demandes quand vous êtes fermé. Dans Thonon Agglomération, 34 % des personnes en emploi travaillaient en Suisse en 2018, soit 13 652 personnes (Insee). Concrètement : un formulaire court ou un bouton WhatsApp utilisable depuis un téléphone, vos horaires du soir et du samedi bien visibles, et le délai dans lequel vous répondez.",
      },
      {
        q: "Où être visible en ligne à Thonon, en plus de mon site ?",
        a: "Sur votre fiche Google d'abord, puis sur le site de l'office de tourisme si vous recevez des visiteurs. Les offices de Thonon et de Destination Léman publient leurs partenaires sur leurs sites, qui ont reçu 347 000 visites en 2025, et dans la base touristique Apidae, reprise par d'autres portails. L'adhésion annuelle 2026 était à 100 € HT pour un commerce de proximité et 135 € HT pour un restaurant : demandez le tarif 2027. Partout, indiquez les mêmes nom, adresse et téléphone, et un lien vers votre site.",
      },
      {
        q: "Je loue un meublé de tourisme à Thonon : que dois-je prévoir avant de publier mon site ?",
        a: "Déclarez d'abord le logement : la commune propose un service en ligne gratuit qui délivre aussitôt un numéro de déclaration. Si ce n'est pas votre résidence principale, voyez aussi avec la mairie la demande de changement d'usage. Un numéro d'enregistrement national doit suivre : au 29 décembre 2026, la commune l'annonce pour le premier trimestre 2027. Prévoyez donc sur votre site un emplacement pour ce numéro, à côté des tarifs et du calendrier, que vous pourrez modifier vous-même.",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT à Thonon ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place. Visez d'abord des recherches précises, votre métier avec votre commune (Thonon, Évian, Publier, Sciez), et répondez sur le site aux questions que vos clients vous posent déjà. La suite se joue sur une fiche Google complète et des avis réguliers. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "creation-site-internet-pays-de-gex",
    cityName: "Pays de Gex",
    badge: "Pays de Gex · Ain",
    areaType: "AdministrativeArea",
    crossLinkLabel: "Création de site internet dans le Pays de Gex",
    metaTitle: "Création de site internet dans le Pays de Gex (Saint-Genis, Ferney, Gex) | Kota Studio",
    metaDescription:
      "Site internet dans le Pays de Gex dès 790 €, prix fixe, livré en 14 jours. Clientèle frontalière, anglais, .fr ou .ch : nos réponses.",
    h1: "Création de site internet dans le Pays de Gex",
    intro:
      "Kota Studio crée des sites internet et des boutiques en ligne sur-mesure pour les commerces, artisans et indépendants du Pays de Gex : Saint-Genis-Pouilly, Ferney-Voltaire, Prévessin-Moëns, Thoiry, Cessy, Gex, Divonne-les-Bains. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, de l'autre côté de Genève, à environ 20 km de Saint-Genis-Pouilly et de Ferney-Voltaire.",
    updatedAt: "23 décembre 2026",
    /* Q1 : étude de cas réelle dans l'Ain (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    /* `href` = source officielle externe qui appuie la réponse. */
    answerLinks: {
      3: [{ href: "https://www.insee.fr/fr/statistiques/6444379", label: "Source : Insee Analyses Auvergne-Rhône-Alpes n° 145, mai 2022" }],
      4: [{ to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues (français, anglais, italien)" }],
      5: [{ href: "https://www.economie.gouv.fr/entreprises/gerer-son-entreprise-au-quotidien/gerer-sa-comptabilite-et-ses-demarches/comment-facturer-dans-une-monnaie-etrangere", label: "Source : economie.gouv.fr, facturer dans une monnaie étrangère" }],
      6: [
        { href: "https://www.nic.ch/export/shared/.content/files/SWITCH_AGB_fr.pdf", label: "Source : conditions générales du registre .ch (SWITCH), article 2.6" },
        { to: "/nom-de-domaine-et-propriete-du-site", label: "Qui est propriétaire de votre nom de domaine ?" },
      ],
    },
    faqs: [
      {
        q: "Quelle agence web choisir dans le Pays de Gex ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et comprend une clientèle qui vit entre la France et Genève. Kota Studio n'a pas de bureau dans le Pays de Gex : le studio est à Saint-Julien-en-Genevois, à environ 20 km de Saint-Genis-Pouilly et de Ferney-Voltaire et 30 km de Gex. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin et un seul interlocuteur du premier appel à la mise en ligne. Côté Ain, le studio a déjà livré le site de HCE BTP, une entreprise de travaux publics du Jura et de l'Ain.",
      },
      {
        q: "Combien coûte un site internet dans le Pays de Gex ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €, que vous soyez à Saint-Genis-Pouilly, à Ferney-Voltaire ou à Gex. Une version anglaise s'ajoute pour 390 €. Le montant exact dépend du nombre de pages et des options : un devis à prix fixe, en euros, est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet dans le Pays de Gex ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous. Tout se pilote à distance : le passage de la frontière ne rallonge rien. Ce qui compte, c'est la rapidité de vos retours et de l'envoi de vos textes et photos.",
      },
      {
        q: "Mes clients sont surtout des frontaliers : qu'est-ce que mon site doit leur dire ?",
        a: "Dites-leur tout de suite quand et comment vous joindre en dehors des heures de bureau. Dans le Pays de Gex, 62 % des personnes en emploi travaillent en Suisse, soit 29 400 habitants (Insee, chiffres 2018) : beaucoup de vos clients ne sont donc pas sur place en journée. Affichez dès le haut de la page, sur téléphone, vos horaires du soir et du samedi, vos communes d'intervention, un bouton WhatsApp et un formulaire court qui permet de demander un devis ou un créneau à toute heure.",
      },
      {
        q: "Mon site doit-il être en anglais dans le Pays de Gex ?",
        a: "Pas forcément : si vos clients lisent le français, un bon site en français suffit. L'anglais devient utile si vous recevez déjà des appels ou des messages en anglais, ce qui peut arriver près du CERN et des organisations internationales de Genève. Un moyen simple de décider : comptez ces demandes pendant un mois. Si elles existent, commencez par une version anglaise complète plutôt que quelques phrases mélangées au français. Chez Kota Studio, chaque langue supplémentaire coûte 390 €.",
      },
      {
        q: "Puis-je afficher mes prix en francs suisses et facturer en CHF ?",
        a: "Oui, une entreprise française peut facturer un client suisse en francs suisses. La facture doit alors indiquer aussi la contre-valeur en euros et le taux de change appliqué, et c'est vous qui supportez la variation du cours jusqu'au paiement. Sur votre site, le plus clair est de garder un prix en euros comme référence et de préciser si vous acceptez les francs suisses : un prix en CHF laissé tel quel devient faux dès que le cours bouge. Pour la TVA, faites valider votre cas par votre comptable.",
      },
      {
        q: "Faut-il un nom de domaine en .fr ou en .ch dans le Pays de Gex ?",
        a: "Un .fr ou un .com, si votre activité est installée côté français : une adresse en .ch indique à Google et à vos visiteurs que le site s'adresse à la Suisse. Le .ch reste accessible à une entreprise française : le registre n'exige pas d'adresse en Suisse au départ, mais il peut, à la demande d'une autorité suisse, vous obliger à en désigner une sous 30 jours. Vous pouvez donc le réserver pour protéger votre nom et le rediriger vers votre site principal, sans payer un second site.",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT dans le Pays de Gex ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place, et plusieurs agences et entreprises visent déjà les recherches du Pays de Gex. La suite se joue sur une fiche Google complète, des avis réguliers et des pages qui nomment vos communes et vos services. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "creation-site-internet-cluses",
    cityName: "Cluses",
    badge: "Cluses · Vallée de l'Arve",
    crossLinkLabel: "Création de site internet à Cluses et dans la vallée de l'Arve",
    metaTitle: "Création de site internet à Cluses et dans la vallée de l'Arve | Kota Studio",
    metaDescription:
      "Site internet à Cluses dès 790 €, prix fixe, livré en 14 jours. Décolletage, sous-traitance, recrutement, artisans de la vallée de l'Arve : nos réponses.",
    h1: "Création de site internet à Cluses et dans la vallée de l'Arve",
    intro:
      "Kota Studio crée des sites internet sur-mesure pour les sous-traitants industriels, artisans, commerces et indépendants de Cluses et de la vallée de l'Arve : Scionzier, Marnaz, Thyez, Magland, Bonneville, Sallanches. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à environ 50 km de Cluses par l'autoroute.",
    updatedAt: "30 décembre 2026",
    /* Q1 : étude de cas réelle (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    /* Sources lues le 30/12/2026 : Insee RP2023, EMP2, CC Cluses-Arve et
       Montagnes (métallurgie et produits métalliques 5 053 emplois sur 21 491,
       soit 23,5 % ; industrie 7 005, soit 32,6 %) ; SNDEC, chiffres-clés
       (69 % des entreprises en Haute-Savoie, page de 2020 environ) ; Soutraico,
       À propos (CCI Haute-Savoie : 450 sous-traitants, 250 donneurs d'ordres)
       et agenda (Global Industrie, Lyon, 15-18/03/2027 : à retirer de la Q3
       après cette date) ; salon-simodec.com (7-10/03/2028). */
    answerLinks: {
      3: [
        { href: "https://www.insee.fr/fr/statistiques/8996661?geo=EPCI-200033116", label: "Source : Insee, emplois par secteur dans Cluses-Arve et Montagnes (2023)" },
        { href: "https://www.sndec.com/chiffres-cles/", label: "Source : Syndicat national du décolletage, chiffres-clés" },
        { to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues" },
      ],
      5: [{ href: "https://www.soutraico.fr/a-propos/", label: "Source : Soutraico, place de marché de la CCI Haute-Savoie" }],
      7: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Cluses ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et dit où elle est installée. Kota Studio n'a pas de bureau à Cluses : le studio est à Saint-Julien-en-Genevois, à environ 50 km de Cluses et 35 km de Bonneville. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin, et vous parlez à la même personne, Yanis Ouammou, du premier appel à la mise en ligne. Parmi les réalisations en ligne, la plus proche d'un métier d'atelier ou de chantier est HCE BTP, une entreprise de travaux publics dont le site sert à recevoir des demandes de devis.",
      },
      {
        q: "Combien coûte un site internet à Cluses ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €. Une version anglaise ou allemande s'ajoute pour 390 € par langue. Pour un atelier, comptez plutôt un site complet : il faut de la place pour les pièces, les machines et le recrutement. Le montant exact est fixé dans un devis après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet avant un salon professionnel ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous, si vos textes, photos et validations arrivent vite. Dans un atelier, ce sont souvent les photos des pièces et des machines qui prennent du temps : commencez par là. Deux dates à avoir en tête dans la région : Global Industrie à Lyon, du 15 au 18 mars 2027, et le SIMODEC à La Roche-sur-Foron, du 7 au 10 mars 2028. Visez une mise en ligne au moins un mois avant, pour avoir le temps de corriger et d'imprimer l'adresse du site sur vos supports.",
      },
      {
        q: "Que doit montrer le site d'un sous-traitant en décolletage ou en mécanique de précision ?",
        a: "Un acheteur doit savoir en une minute si vous pouvez fabriquer sa pièce. Affichez vos procédés, les diamètres et les matières que vous travaillez, vos tailles de série, votre parc machines, vos moyens de contrôle et les certifications que vous détenez réellement. Ajoutez un formulaire de devis qui demande la matière, les dimensions, la quantité et le délai. Ces détails comptent ici plus qu'ailleurs : autour de Cluses, près d'un emploi sur quatre est dans la métallurgie et les produits métalliques (Insee, 2023), et la Haute-Savoie regroupe 69 % des entreprises françaises de décolletage selon leur syndicat. « Précision et qualité » ne vous distingue donc de personne.",
      },
      {
        q: "Puis-je montrer sur mon site les pièces que je fabrique pour mes clients ?",
        a: "Seulement avec leur accord écrit : une photo de pièce peut révéler un plan ou un projet, et votre contrat peut comporter une clause de confidentialité. Relisez-le avant de publier. Sans accord, il reste de quoi convaincre : des pièces de démonstration usinées pour l'occasion, vos machines, votre salle de contrôle, ou une description sans nom de client, avec la matière, la taille de série et le secteur. Même règle pour les logos : ne citez un client que s'il a dit oui.",
      },
      {
        q: "Où être visible en ligne quand on est sous-traitant dans la vallée de l'Arve ?",
        a: "Sur votre site d'abord, puis sur Soutraico, la place de marché de la CCI Haute-Savoie réservée à l'industrie. Elle annonce 450 sous-traitants haut-savoyards et plus de 250 donneurs d'ordres, et permet de créer une fiche si vous êtes basé dans le département. Demandez à la CCI les conditions d'inscription. Partout, indiquez les mêmes nom, adresse et téléphone, et un lien vers votre site : la fiche vous fait trouver, le site donne le détail qui déclenche la demande de devis.",
      },
      {
        q: "Mon site peut-il m'aider à recruter à Cluses ?",
        a: "Oui, si une page est écrite pour les candidats et pas pour les acheteurs. Dites quel poste, dans quelle commune, sur quelles machines, avec quels horaires (journée, 2x8, nuit) et quelle fourchette de salaire, puis laissez postuler depuis un téléphone, sans CV obligatoire au premier contact. Mettez de vraies photos de l'atelier et retirez les offres pourvues. Avec l'espace admin livré avec le site, vous modifiez ces contenus vous-même.",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT à Cluses ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place. Pour un artisan ou un commerce, visez votre métier avec votre commune (Cluses, Scionzier, Bonneville, Sallanches), avec une fiche Google complète et des avis réguliers. Pour un industriel, visez plutôt le procédé et la matière, par exemple « décolletage inox petite série » : vos acheteurs ne cherchent pas forcément une ville. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "creation-site-internet-chambery",
    cityName: "Chambéry",
    badge: "Chambéry · Aix-les-Bains · Savoie",
    crossLinkLabel: "Création de site internet à Chambéry et Aix-les-Bains",
    metaTitle: "Création de site internet à Chambéry et Aix-les-Bains | Kota Studio",
    metaDescription:
      "Site internet à Chambéry et Aix-les-Bains dès 790 €, prix fixe, livré en 14 jours. Commerces, cabinets de santé, hébergeurs, curistes : nos réponses.",
    h1: "Création de site internet à Chambéry",
    intro:
      "Kota Studio crée des sites internet sur-mesure pour les commerces, artisans, cabinets et hébergeurs de Chambéry, d'Aix-les-Bains et des communes voisines : La Motte-Servolex, Cognin, La Ravoire, Le Bourget-du-Lac. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, en Haute-Savoie, à environ 80 km de Chambéry et 65 km d'Aix-les-Bains par l'autoroute.",
    updatedAt: "31 décembre 2026",
    /* Sources lues le 31/12/2026 : Insee RP2023, EMP2, Grand Chambéry (santé
       humaine 7 513 emplois sur 72 505, soit 10,4 %) ; code de la santé publique,
       R. 4127-19-1 (médecins, site de l'Ordre) et R. 4321-67-1 (kinés, PDF de
       l'Ordre) ; guide du partenaire 2026 de Grand Chambéry Alpes Tourisme, p. 4-5
       (tarifs TTC 2026 : à relire en 2027) ; Aix-les-Bains Riviera des Alpes,
       bilan de l'été 2024 (17,7 % de nuitées étrangères ; 6,95 jours ; curistes
       mai-septembre : Chevalley 10 879 + Marlioz 1 364 = 12 243) ; justice.fr,
       fiche cure thermale (18 jours de soins). */
    answerLinks: {
      3: [
        { href: "https://www.conseil-national.medecin.fr/code-deontologie/devoirs-generaux-medecins-art-2-31/article-19-1-communication-professionnelle", label: "Source : Ordre des médecins, article 19-1 sur la communication" },
        { href: "https://www.insee.fr/fr/statistiques/8996661?geo=EPCI-200069110", label: "Source : Insee, emplois par secteur dans le Grand Chambéry (2023)" },
      ],
      4: [
        { href: "https://www.chamberymontagnes.com/app/uploads/chambery/2026/01/DEF_GCAT-GUIDE-PARTENAIRES-2026.pdf", label: "Source : Grand Chambéry Alpes Tourisme, guide du partenaire 2026 (PDF)" },
        { to: "/projets/tel-and-cash", label: "Cas réel : Tel & Cash, un magasin de centre-ville qui vend aussi en ligne" },
      ],
      5: [
        { href: "https://www.aixlesbains-rivieradesalpes.com/content/uploads/2024/10/BILAN-SAISON-24.pdf", label: "Source : Aix-les-Bains Riviera des Alpes, bilan de l'été 2024 (PDF)" },
        { to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site traduit en trois langues" },
      ],
      6: [{ href: "https://www.justice.fr/fiche/cure-thermale-prise-charge-assurance-maladie", label: "Source : fiche officielle, prise en charge d'une cure thermale" }],
      7: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à Chambéry ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et écrit le délai dans le devis. Plusieurs agences sont installées à Chambéry : si vous tenez à des réunions régulières sur place, l'une d'elles vous conviendra mieux. Kota Studio n'a pas de bureau en Savoie. Le studio est à Saint-Julien-en-Genevois, à environ une heure de route, et le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin. En échange, vous avez un prix fixe et une seule personne du premier appel à la mise en ligne, Yanis Ouammou.",
      },
      {
        q: "Combien coûte un site internet à Chambéry ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €, à Chambéry comme à Aix-les-Bains. Une page suffit souvent à un artisan ou à un indépendant qui propose un seul service. Un cabinet à plusieurs praticiens, un restaurant ou un hébergement a plutôt besoin d'un site complet. Le montant exact est fixé dans un devis après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Chambéry ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous, si vos textes, photos et validations arrivent vite. Pour un commerce ou un hébergement d'Aix-les-Bains, lancez le projet en hiver : le site a le temps d'être trouvé par Google avant les beaux jours. Pour un cabinet à plusieurs, décidez dès le départ qui valide les textes, car c'est là que le planning glisse.",
      },
      {
        q: "Que peut dire le site d'un médecin ou d'un kiné à Chambéry ?",
        a: "Vos compétences, votre parcours et vos conditions d'exercice, mais pas d'avis de patients. Le code de la santé publique autorise les médecins et les kinésithérapeutes à avoir un site, à condition qu'il reste loyal, sans témoignages de tiers ni comparaison avec des confrères. Affichez donc l'essentiel : horaires, accès, parking, prise de rendez-vous, tarifs et motifs de consultation. La santé représente plus d'un emploi sur dix dans l'agglomération de Chambéry (Insee, 2023). Pour une autre profession, vérifiez les règles de votre ordre avant de publier.",
      },
      {
        q: "Où être visible en ligne quand on a un commerce à Chambéry ?",
        a: "Sur votre fiche Google et votre site d'abord, puis sur celui de l'office de tourisme si vous recevez des visiteurs. En 2026, devenir partenaire de Grand Chambéry Alpes Tourisme coûtait 148 € TTC par an pour un commerce ou un artisan de l'agglomération et 178,50 € pour un restaurant, avec une présence sur chamberymontagnes.com et sur sa carte interactive. Demandez le tarif 2027 avant de vous engager. Donnez partout les mêmes nom, adresse, téléphone et horaires, avec un lien vers votre site.",
      },
      {
        q: "Faut-il traduire mon site pour les touristes d'Aix-les-Bains ?",
        a: "Pas en priorité, sauf si vous êtes hôtelier, loueur ou restaurateur au bord du lac. Pendant l'été 2024, 17,7 % des nuitées autour d'Aix-les-Bains étaient étrangères, avec les Suisses en tête, devant les Allemands et les Néerlandais (office de tourisme). Plus de huit nuitées sur dix étaient donc françaises : soignez d'abord la version française sur téléphone. Si vous ajoutez une langue, commencez par l'anglais ou l'allemand selon vos clients réels. Chez Kota Studio, c'est une option à 390 € par langue.",
      },
      {
        q: "Je loue un logement à des curistes à Aix-les-Bains : que doit montrer mon site ?",
        a: "Un prix pour trois semaines et des détails de confort, pas seulement de belles photos. Une cure remboursée comporte 18 jours de soins : votre locataire cherche un logement pour y vivre, pas pour un week-end. Indiquez la distance jusqu'aux thermes, l'étage, l'ascenseur, la douche, la cuisine, le lave-linge, le parking et le montant de la taxe de séjour. De mai à septembre 2024, les thermes Chevalley et Marlioz ont accueilli environ 12 200 curistes. Laissez votre numéro de téléphone bien visible, en plus du formulaire.",
      },
      {
        q: "Mon agence web doit-elle être à Chambéry pour que je sois visible sur Google ?",
        a: "Non. Pour les résultats de la carte, Google regarde la pertinence de votre fiche, la distance entre votre établissement et la personne qui cherche, et votre notoriété. L'adresse de votre agence web n'entre pas en compte. Ce qui aide : une fiche Google complète, des avis réguliers quand votre profession le permet, et un site qui nomme vos services et vos communes. La base technique est incluse, pour Google comme pour les IA telles que ChatGPT. Personne ne peut garantir une première place. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    slug: "creation-site-internet-la-roche-sur-foron",
    cityName: "La Roche-sur-Foron",
    badge: "La Roche-sur-Foron · Pays Rochois",
    crossLinkLabel: "Création de site internet à La Roche-sur-Foron et dans le Pays Rochois",
    metaTitle: "Création de site internet à La Roche-sur-Foron | Kota Studio",
    metaDescription:
      "Site internet à La Roche-sur-Foron dès 790 €, prix fixe, livré en 14 jours. Artisans, commerces du centre, exposants de la Foire : nos réponses.",
    h1: "Création de site internet à La Roche-sur-Foron",
    intro:
      "Kota Studio crée des sites internet sur-mesure pour les artisans, commerces, entreprises et indépendants de La Roche-sur-Foron et du Pays Rochois : Saint-Pierre-en-Faucigny, Amancy, Éteaux, Arenthon, Cornier. Dès 790 € pour une page, dès 1 290 € pour un site complet, livré en 14 jours. L'agence est à Saint-Julien-en-Genevois, à environ 36 km, soit une trentaine de minutes de route.",
    updatedAt: "2 janvier 2027",
    /* Q1 : étude de cas réelle (content.js > projects). */
    firstAnswerLinks: [
      { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, travaux publics dans le Jura et l'Ain, première demande de devis en 2 jours" },
    ],
    /* Sources lues le 02/01/2027 : Insee RP2023, EMP2, CC du Pays Rochois
       (construction 900 emplois sur 9 368, soit 9,6 %) ; Ville, livret d'accueil
       commerçants 2025-2026 (p. 5-9 : site de la Ville, UCAPR, OT, autorisation
       de travaux ERP 4 mois, enseigne, avis ABF + 1 mois en centre-ville) ;
       rochexpo.com (Foire du 1er au 10/05/2027) ; hautesavoie2027.com,
       calendrier PDF du 05/11/2026 (La Roche : cycle speedway le 30/08, cyclisme
       en salle du 3 au 5/09 ; Saint-Pierre : pump track les 30 et 31/08 ; le
       polo-vélo est passé à Vétraz-Monthoux). À RETIRER : la Foire de la Q3 après
       le 10/05/2027, la Q6 après le 05/09/2027. */
    answerLinks: {
      2: [{ href: "https://www.rochexpo.com/foire-internationale-haute-savoie-mont-blanc/", label: "Source : Rochexpo, dates de la Foire internationale 2027" }],
      3: [{ href: "https://www.insee.fr/fr/statistiques/8996661?geo=EPCI-247400724", label: "Source : Insee, emplois par secteur dans le Pays Rochois (2023)" }],
      4: [
        { href: "https://larochesurforon.fr/wp-content/uploads/2026/02/LivretCommercant-2025-2026VF.pdf", label: "Source : Ville de La Roche-sur-Foron, livret d'accueil des commerçants 2025-2026 (PDF)" },
        { to: "/projets/tel-and-cash", label: "Cas réel : Tel & Cash, un magasin de centre-ville qui vend aussi en ligne" },
      ],
      5: [{ href: "https://www.paysrochoistourisme.com/pratique/commerces-et-entreprises/", label: "Voir l'annuaire des commerces et entreprises de Pays Rochois Tourisme" }],
      6: [{ href: "https://www.hautesavoie2027.com/programme-des-competitions", label: "Source : programme officiel des Championnats du monde de cyclisme 2027" }],
      7: [{ to: "/projets/markus-immobilier", label: "Cas réel : Markus Immobilier, trouvée par des clients dans ChatGPT" }],
    },
    faqs: [
      {
        q: "Quelle agence web choisir à La Roche-sur-Foron ?",
        a: "Choisissez une agence qui montre des sites réellement en ligne, affiche ses prix et dit à qui appartient le site à la fin. Cette dernière question compte : certaines offres sont des abonnements, et le site peut s'arrêter avec les paiements. Kota Studio n'a pas de bureau à La Roche-sur-Foron : le studio est à Saint-Julien-en-Genevois, à une trentaine de minutes. Le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin, et vous parlez à la même personne, Yanis Ouammou, du premier appel à la mise en ligne.",
      },
      {
        q: "Combien coûte un site internet à La Roche-sur-Foron ?",
        a: "Chez Kota Studio, une landing page démarre à 790 € et un site sur-mesure complet à 1 290 €, à La Roche-sur-Foron comme à Saint-Pierre-en-Faucigny. Une page suffit souvent à un artisan qui propose un seul métier ou à une boutique qui veut surtout montrer ses horaires et son adresse. Si vous avez plusieurs métiers, plusieurs équipes ou des chantiers à présenter, prenez un site complet. Le montant exact est fixé dans un devis après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour avoir un site avant la Foire de La Roche-sur-Foron ?",
        a: "14 jours du premier échange à la mise en ligne, en 5 étapes détaillées ci-dessous, si vos textes, photos et validations arrivent vite. La prochaine Foire internationale Haute-Savoie Mont-Blanc se tient à Rochexpo du 1er au 10 mai 2027. Si vous y exposez, visez une mise en ligne fin mars : vous aurez le temps d'imprimer l'adresse du site sur vos cartes et votre stand. Prévoyez aussi une page courte avec votre offre de la Foire et un formulaire, pour que les visiteurs vous retrouvent une fois rentrés chez eux.",
      },
      {
        q: "Que doit montrer le site d'un artisan du bâtiment dans le Pays Rochois ?",
        a: "Vos chantiers, vos communes d'intervention et un moyen simple de demander un devis. Ajoutez des photos avant/après avec la commune et le type de travaux, votre assurance décennale, vos labels si vous en avez, et votre délai habituel de réponse. Nommez les communes où vous allez vraiment : La Roche-sur-Foron, Saint-Pierre-en-Faucigny, Amancy, Éteaux, Arenthon, Cornier. Vous n'êtes pas seul sur ce marché : la construction représente près d'un emploi sur dix dans le Pays Rochois (Insee, 2023). De vraies photos de chantier vous distinguent mieux qu'un texte sur la qualité.",
      },
      {
        q: "J'ouvre un commerce à La Roche-sur-Foron : quand créer mon site internet ?",
        a: "Pendant que vous attendez vos autorisations, pas après l'ouverture. D'après le livret d'accueil de la Ville, une autorisation de travaux dans un local qui reçoit du public demande 4 mois d'instruction. L'enseigne doit aussi être autorisée. En centre-ville, les déclarations de travaux passent par l'Architecte des Bâtiments de France, ce qui ajoute un mois. Ce temps suffit largement pour mettre en ligne une page avec l'adresse, la date d'ouverture prévue, vos produits et un contact. Le jour de l'ouverture, vous ajoutez les horaires et les photos. Attendez en revanche que votre nom et votre logo soient définitifs avant de commencer.",
      },
      {
        q: "Où être visible en ligne à La Roche-sur-Foron, en plus de mon site ?",
        a: "Sur votre fiche Google d'abord, puis dans trois relais locaux. La Ville propose aux commerçants d'intégrer leurs informations à son site : il suffit de les lui transmettre. L'office de tourisme, Pays Rochois Tourisme, tient un annuaire en ligne des commerces et des artisans, avec une page dédiée pour ses adhérents. L'Union des Commerçants et Artisans du Pays Rochois (UCAPR) organise des actions de communication et des événements. Demandez-leur les tarifs d'adhésion. Donnez partout les mêmes nom, adresse, téléphone et horaires, avec un lien vers votre site.",
      },
      {
        q: "Faut-il adapter mon site pour les Mondiaux de cyclisme 2027 à La Roche-sur-Foron ?",
        a: "Oui si vous êtes restaurateur, hébergeur ou commerçant près de Rochexpo ; pour les autres métiers, ce n'est pas utile. Selon le programme officiel, La Roche-sur-Foron accueille le cycle speedway le 30 août 2027 et le cyclisme en salle du 3 au 5 septembre, ainsi que le centre des médias. Saint-Pierre-en-Faucigny reçoit le pump track les 30 et 31 août. Mettez à jour avant l'été vos horaires de ces journées, votre accès, le stationnement et la réservation, avec au moins une page en anglais. Chez Kota Studio, une langue supplémentaire est une option à 390 €. N'utilisez pas le logo de l'événement sans l'accord de l'organisateur.",
      },
      {
        q: "Mon site sera-t-il visible sur Google et dans ChatGPT à La Roche-sur-Foron ?",
        a: "La base est incluse : un site rapide, adapté au téléphone et lisible par Google comme par les IA. Personne ne peut garantir une première place. Visez votre métier avec votre commune, par exemple « paysagiste Saint-Pierre-en-Faucigny », plutôt que toute la Haute-Savoie, où la concurrence est plus large. Ajoutez une fiche Google complète et demandez un avis après chaque chantier ou chaque vente. Un accompagnement SEO avancé est proposé en option, sur devis.",
      },
    ],
  },
  {
    /* Q4 sourcée le 2026-12-12 à la source primaire : règlement « Aide au
       développement des entreprises du commerce, de l'artisanat et des
       services avec point de vente » de la Ville de Rumilly (dernière
       modification par délibération du 12/12/2024), PDF publié sur
       mairie-rumilly74.fr (fichier « …prolongation-jusquau-31-12-26-vf.pdf ») :
       art. 3 (0-49 salariés, CA ≤ 1 M€, point de vente < 400 m²), art. 4
       (exclusions : professions libérales, agences immobilières, artisans du
       BTP…), art. 5 (« création de sites internet marchands » éligible ;
       étude préalable, mise à jour/maintenance et leasing exclus), art. 6
       (5 000 à 50 000 € HT, 30 % secteur prioritaire 1 / 10 % prioritaire 2,
       Région 20 % en cofinancement), art. 7 (l'accusé de réception de la
       lettre d'intention ouvre l'éligibilité). Enveloppes prévues jusqu'en
       2026, puis dispositif renouvelé pour 2027 et 2028 (délibération 2026-10-15
       du 05/11/2026, lue le 01/01/2027, crédits à voter chaque année). Exemple :
       délibération 2026-10-16 du même jour (entreprise non nommée exprès).
       Distance OSRM 13 av. du Docteur Palluel → mairie de Rumilly : 54,2 km,
       46 min. Communes : liste officielle rumilly-terredesavoie.fr (17). */
    slug: "creation-site-internet-rumilly",
    cityName: "Rumilly",
    badge: "Rumilly · Albanais",
    crossLinkLabel: "Création de site internet à Rumilly et dans l'Albanais",
    /* Lien sous la Q prix (CityPage) : le guide aides traite Rumilly (Q4)
       depuis le 2026-12-13 — règle 35b respectée. */
    priceRelatedLinks: [
      {
        to: "/aide-subvention-creation-site-internet",
        label: "Aides de la Ville de Rumilly et de la Région pour financer votre site : montants et conditions",
      },
    ],
    answerLinks: {
      3: [
        { href: "https://www.mairie-rumilly74.fr/wp-content/uploads/2026/11/2026-10-15-convention-cci-instruction-dossiers-demandes-daides-au-developpement-des-entreprises-du-commerce.pdf", label: "Source : conseil municipal de Rumilly, 5 novembre 2026, aide reconduite pour 2027 et 2028 (PDF)" },
        { href: "https://www.mairie-rumilly74.fr/wp-content/uploads/2026/11/2026-10-16-dispositif-ade-developpement-entreprises-commerce-attribution-de-deux-aides.pdf", label: "Source : conseil municipal de Rumilly, 5 novembre 2026, aides attribuées (PDF)" },
      ],
    },
    metaTitle: "Création de site internet à Rumilly (Albanais) | Kota Studio",
    metaDescription:
      "Sites sur-mesure pour les commerces, artisans et indépendants de Rumilly et de l'Albanais : prix fixe dès 790 €, livraison en 14 jours, et l'aide de la Ville aux sites marchands, reconduite pour 2027 et 2028.",
    h1: "Création de site internet à Rumilly",
    intro:
      "Kota Studio conçoit des sites internet sur-mesure pour les commerces, artisans, entreprises et indépendants de Rumilly et des 17 communes de Rumilly Terre de Savoie (Marcellaz-Albanais, Massingy, Boussy, Étercy, Bloye…). L'agence est basée à Saint-Julien-en-Genevois, à environ 55 km de Rumilly, soit trois quarts d'heure de route : le projet se suit en visio, avec un rendez-vous en présentiel possible si besoin.",
    updatedAt: "1er janvier 2027",
    faqs: [
      {
        q: "Kota Studio a-t-il un bureau à Rumilly ?",
        a: "Non : Kota Studio est basé à Saint-Julien-en-Genevois, à environ 55 km de Rumilly, soit trois quarts d'heure de route. Les entreprises de Rumilly et de l'Albanais sont suivies en visio du premier appel à la mise en ligne, avec un rendez-vous en présentiel possible si votre activité le demande. Vous avez un seul interlocuteur sur tout le projet.",
      },
      {
        q: "Combien coûte un site internet à Rumilly ?",
        a: "Une landing page démarre à 790 € et un site sur-mesure complet à partir de 1 290 €, tout compris, que vous soyez à Rumilly, à Marcellaz-Albanais ou ailleurs dans l'Albanais. Le montant exact dépend du nombre de pages et des options choisies : un devis à prix fixe est donné après un appel de 15 minutes, sans engagement.",
      },
      {
        q: "Combien de temps faut-il pour créer un site internet à Rumilly ?",
        a: "14 jours du premier échange à la mise en ligne, avec un processus cadré en 5 étapes détaillé ci-dessous. La distance ne rallonge pas ce délai : brief, maquettes, retours et validations se font à distance, et c'est la rapidité de vos retours (textes, photos, validations) qui fait tenir le planning.",
      },
      {
        q: "Je suis commerçant à Rumilly : une aide de la Ville peut-elle financer mon site internet ?",
        a: "Oui, en partie, si vous avez un point de vente dans les secteurs prioritaires de la Ville et que vous vendez en ligne. Le conseil municipal a reconduit son aide aux commerces pour 2027 et 2028 le 5 novembre 2026 ; les sommes restent à voter dans le budget de chaque année. Le règlement cite la « création de sites internet marchands » et couvre 30 % des dépenses dans le secteur « prioritaire 1 », 10 % dans le secteur « prioritaire 2 », pour un projet de 5 000 à 50 000 € HT. Un site seul atteint rarement ce minimum : il se finance avec les autres investissements de la boutique. C'est ce qu'a fait une mercerie du centre : la Ville lui a accordé 6 682,62 € pour un projet de 22 275,40 € HT, avec réaménagement du local, devanture et vente en ligne avec retrait en boutique. L'aide vise les entreprises de moins de 50 salariés, au chiffre d'affaires d'un million d'euros au plus, avec un point de vente de moins de 400 m² ; les professions libérales, les agences immobilières et les artisans du BTP sont exclus. Envoyez votre lettre d'intention et attendez l'accusé de réception avant de signer le moindre devis.",
      },
      {
        q: "Qu'est-ce qui est inclus dans un projet Kota Studio ?",
        a: "Un site 100% codé sur-mesure (aucun template), un design responsive pensé mobile en premier, un espace admin pour modifier le contenu vous-même, l'optimisation des performances et des révisions illimitées jusqu'à validation.",
      },
    ],
  },
  {
    slug: "creation-refonte-site-internet-haute-savoie",
    cityName: "Haute-Savoie",
    badge: "Haute-Savoie",
    areaType: "AdministrativeArea",
    crossLinkLabel: "Création & refonte de site en Haute-Savoie",
    metaTitle: "Création et refonte de site internet en Haute-Savoie | Kota Studio",
    metaDescription:
      "Refonte de site en Haute-Savoie dès 1 290 €, création dès 790 €, prix fixe, en 14 jours. Garder ses positions Google, quitter Wix : nos réponses.",
    h1: "Création et refonte de site internet en Haute-Savoie",
    intro:
      "Kota Studio refait et crée des sites internet sur-mesure pour les entreprises, artisans et indépendants de toute la Haute-Savoie. Refonte ou site complet dès 1 290 €, page unique dès 790 €, livraison en 14 jours, au même prix dans tout le département. L'agence est basée à Saint-Julien-en-Genevois.",
    updatedAt: "27 décembre 2026",
    /* Liens contextuels affichés sous la Q1 (CityPage) : les pages dédiées,
       groupées par secteur. À tenir à jour avec le texte de la Q1. */
    localPages: [
      { area: "Genevois", slugs: ["creation-site-internet-saint-julien-en-genevois", "agence-web-annemasse"] },
      { area: "Bassin annécien et Albanais", slugs: ["creation-site-internet-annecy", "creation-site-internet-rumilly"] },
      { area: "Chablais", slugs: ["creation-site-internet-thonon-les-bains"] },
      { area: "Faucigny", slugs: ["creation-site-internet-cluses", "creation-site-internet-la-roche-sur-foron"] },
      { area: "Hors Haute-Savoie", slugs: ["creation-site-internet-pays-de-gex", "creation-site-internet-chambery", "agence-web-lyon"] },
    ],
    /* Sources lues le 27/12/2026 : Google Search Central (déplacement de site,
       màj 20/08/2026 ; règles antispam, màj 23/11/2026), aide Wix.
       Q4 et Q6 : faits de content.js > projects. */
    answerLinks: {
      3: [
        { to: "/projets/imperium-hortis", label: "Cas réel : Imperium Hortis, un site existant rafraîchi sans tout recommencer" },
        { to: "/projets/magnum-securite", label: "Cas réel : Magnum Sécurité, la refonte complète d'un site daté et lent" },
      ],
      4: [{ href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=fr", label: "Source : Google Search Central, déplacer un site en changeant ses adresses" }],
      5: [
        { href: "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere", label: "Source : aide de Wix, exporter son site ailleurs (en anglais)" },
        { to: "/nom-de-domaine-et-propriete-du-site", label: "Vérifier à qui appartiennent votre site et votre nom de domaine" },
      ],
      6: [
        { to: "/projets/hce-btp", label: "Cas réel : HCE BTP, une page par métier pour une entreprise de travaux publics" },
        { href: "https://developers.google.com/search/docs/essentials/spam-policies?hl=fr#doorways", label: "Source : règles de Google sur les pages satellites" },
      ],
    },
    faqs: [
      {
        q: "Kota Studio intervient-il dans toute la Haute-Savoie ?",
        a: "Oui. Depuis Saint-Julien-en-Genevois, Kota Studio crée et refait des sites pour toute la Haute-Savoie, au même prix et dans le même délai quelle que soit la commune. Sept secteurs du département ont une page dédiée, avec des réponses locales : Saint-Julien-en-Genevois, Annemasse, Annecy, Rumilly, Thonon-les-Bains, Cluses et La Roche-sur-Foron. Pour les autres communes (Sallanches, Évian-les-Bains, Megève…), les réponses de cette page s'appliquent.",
      },
      {
        q: "Combien coûte la refonte d'un site internet en Haute-Savoie ?",
        a: "Chez Kota Studio, une refonte suit la même grille qu'un site sur-mesure neuf : à partir de 1 290 €. Créer une page unique (landing page) démarre à 790 €. Le prix est fixe et écrit dans le devis, avec 50 % d'acompte et le solde à la livraison. Ce qui fait monter le montant : une langue supplémentaire (+390 €), un nouveau logo (+490 €) ou des textes à réécrire (+290 €). Si vos textes et vos photos sont encore bons, on les reprend, et vous évitez cette dernière option.",
      },
      {
        q: "Combien de temps prend la refonte d'un site internet ?",
        a: "14 jours entre le premier appel et la mise en ligne, comme pour une création, dans la plupart des cas. Une refonte commence par un audit rapide du site existant : ce qu'on garde, ce qu'on refait. Vous validez ensuite la maquette avant que le code commence. Pour ne pas perdre de temps, retrouvez avant l'appel vos accès au nom de domaine, à l'hébergement et à l'administration du site actuel.",
      },
      {
        q: "Refonte, création ou simple mise à jour : que choisir ?",
        a: "Une mise à jour suffit si le site est rapide, lisible sur téléphone et que seuls les textes ou les images ont vieilli. Une refonte se justifie s'il est lent, daté ou mal placé sur Google : on le reconstruit en gardant ce qui fonctionne (textes, images, nom de domaine). Une création part de zéro. Deux projets réels montrent l'écart. Imperium Hortis, paysagiste sur la Côte d'Azur, a gardé la base de son site : trois langues, nouvel en-tête, portfolio ajouté. Magnum Sécurité, société de sécurité événementielle à Cagnes-sur-Mer, avait un site daté, lent et peu visible hors de sa ville : la refonte complète est en cours.",
      },
      {
        q: "Comment refaire son site sans perdre ses positions sur Google ?",
        a: "Gardez les mêmes adresses de pages quand c'est possible. Sinon, redirigez chaque ancienne adresse vers la page équivalente du nouveau site, avec une redirection permanente (301). Google recommande de conserver ces redirections au moins un an et déconseille d'envoyer toutes les anciennes pages vers l'accueil, ce qu'il peut traiter comme une page introuvable. Avant de commencer, listez vos pages actuelles et repérez dans Search Console celles qui amènent des visites : ce sont elles qu'il ne faut pas supprimer. Des variations temporaires de classement restent normales, et Google parle de quelques semaines ou plus pour un site de taille moyenne. Personne ne peut garantir une position.",
      },
      {
        q: "Peut-on refaire un site créé par une autre agence ou avec Wix ?",
        a: "Oui, à condition d'avoir la main sur le nom de domaine : c'est lui qui permet de garder votre adresse et vos visiteurs. Pour Magnum Sécurité, Kota Studio a par exemple repris en main le nom de domaine et l'hébergement en plus du site. Avec Wix, le site lui-même ne se déplace généralement pas : Wix indique qu'il doit rester hébergé sur ses serveurs. On reconstruit donc les pages, en reprenant vos textes et vos images, puis on branche votre nom de domaine sur le nouveau site. Ne résiliez pas l'ancien contrat avant que le nouveau site soit en ligne.",
      },
      {
        q: "Faut-il une page par ville quand on travaille dans toute la Haute-Savoie ?",
        a: "Seulement si vous avez quelque chose de différent à dire pour chaque ville : un chantier réalisé sur place, des délais, une règle locale. Recopier la même page en changeant le nom de la commune est risqué : Google classe dans ses pratiques abusives les pages créées pour se placer sur des recherches presque identiques. Commencez plutôt par une page par métier ou par service, avec vos communes d'intervention et des photos de vrais chantiers. C'est la structure du site de HCE BTP, dans le Jura et l'Ain : une page par métier et une galerie avant / après.",
      },
    ],
  },
];
