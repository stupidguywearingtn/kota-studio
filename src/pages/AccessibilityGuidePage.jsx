import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import {
  GUIDE_DATES,
  buildAccessibilityJsonLd,
  accessibilityFaqs,
  ACCESSIBILITY_PATH,
  LEGAL_NOTICE_PATH,
  AGENCY_GUIDE_PATH,
  PAGE_SCHEMA_ATTR,
} from "../lib/jsonld";
import { whatsapp } from "../data/content";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const SITE_URL = "https://kotastudio.fr";
const PAGE_PATH = ACCESSIBILITY_PATH;
const META_TITLE = "Accessibilité d'un site internet : obligatoire pour une TPE ? | Kota Studio";
const META_DESCRIPTION =
  "Loi accessibilité 2025 : site vitrine, boutique en ligne, exemption des microentreprises (moins de 10 salariés, 2 M€), sanctions, jugement Carrefour de juin 2026, widgets. Textes officiels vérifiés.";
const UPDATED_AT = GUIDE_DATES[PAGE_PATH].updated;

/* Les 8 questions/réponses affichées ci-dessous + reprises mot pour mot dans
   le JSON-LD FAQPage. Définies une seule fois dans lib/jsonld.js (source de
   vérité partagée avec le pré-rendu statique). */
const faqs = accessibilityFaqs;

/* Sources citées dans les réponses (consultées le 17/12/2026). */
const SOURCES = [
  { label: "Entreprendre.Service-Public.gouv.fr — Accessibilité des produits et services : de nouvelles obligations depuis le 28 juin 2025 (27 novembre 2025)", href: "https://entreprendre.service-public.gouv.fr/actualites/A18669" },
  { label: "EUR-Lex — Directive (UE) 2019/882 du 17 avril 2019 relative aux exigences en matière d'accessibilité applicables aux produits et services (art. 3 : définition du commerce électronique)", href: "https://eur-lex.europa.eu/eli/dir/2019/882/oj" },
  { label: "Access42 — Chronologie des évolutions de la réglementation sur l'accessibilité numérique en France (loi n° 2023-171, décret n° 2023-931, sanctions)", href: "https://access42.net/ressources/chronologie-evolutions-accessibilite-numerique-france/" },
  { label: "Victoris Avocat — Décret n° 2026-883 du 23 septembre 2026 : articles L. 412-13, D. 412-57 et R. 451-4 du code de la consommation", href: "https://www.victorisavocat.com/blog/accessibilite-produits-services-decret-2026-883-e-commerce" },
  { label: "Informations.handicap.fr — Accessibilité web : Carrefour condamné par la justice (tribunal judiciaire de Caen, 4 juin 2026)", href: "https://informations.handicap.fr/a-accessibilite-web-carrefour-condamne-par-la-justice-39309.php" },
  { label: "FTC — Final order requiring accessiBe to pay $1 million (22 avril 2025)", href: "https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million" },
];

/* Q1 : les deux questions qui décident si un site est concerné. */
const CHECKLIST = [
  { title: "Site vitrine + formulaire", text: "Présentation, contact, devis : en principe pas concerné par la directive de 2025." },
  { title: "Vente ou paiement en ligne", text: "Boutique, réservation payée en ligne : concerné, sauf exemption des microentreprises." },
  { title: "Microentreprise", text: "Moins de 10 personnes et CA ou bilan ≤ 2 M€ : dispensée pour ses services." },
  { title: "Organisme public", text: "Concerné depuis la loi de 2005, avec un contrôle de l'Arcom." },
];

export default function AccessibilityGuidePage() {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => setupReveals(), mainRef);
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      ctx.revert();
      clearTimeout(id);
    };
  }, []);

  /* SEO : titre, meta description, canonical + JSON-LD (BreadcrumbList, FAQPage).
     Le JSON-LD est aussi pré-rendu statiquement par scripts/generate-static-heads.mjs
     (même fonction buildAccessibilityJsonLd) pour les crawlers sans JS — voir le
     commentaire équivalent dans CityPage.jsx pour pourquoi on retire d'abord tout
     <script data-page-schema> existant avant d'ajouter le sien. Le FAQPage reprend
     mot pour mot le texte affiché plus bas. */
  useEffect(() => {
    const pageUrl = `${SITE_URL}${PAGE_PATH}`;

    const prevTitle = document.title;
    document.title = META_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute("content") : null;
    if (metaDesc) metaDesc.setAttribute("content", META_DESCRIPTION);

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute("href") : null;
    if (canonical) canonical.setAttribute("href", pageUrl);

    document.querySelectorAll(`script[${PAGE_SCHEMA_ATTR}]`).forEach((el) => el.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute(PAGE_SCHEMA_ATTR, "accessibility");
    script.textContent = JSON.stringify(buildAccessibilityJsonLd());
    document.head.appendChild(script);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) metaDesc.setAttribute("content", prevDesc);
      if (canonical && prevCanonical !== null) canonical.setAttribute("href", prevCanonical);
      script.remove();
    };
  }, []);

  const whatsappHref =
    "https://wa.me/" + whatsapp.number + "?text=" + encodeURIComponent(whatsapp.message);

  return (
    <div ref={mainRef} className="relative overflow-x-hidden">
      {/* ---- Barre du haut : logo + retour ---- */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo className="text-2xl" />
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-full border border-encre/15 bg-creme px-5 py-2.5 text-sm font-semibold text-encre shadow-soft transition-colors hover:border-encre/30"
        >
          <iconify-icon
            icon="solar:arrow-left-linear"
            class="text-lg transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          ></iconify-icon>
          Retour à l'accueil
        </Link>
      </header>

      <main>
        {/* ---- Intro ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-14 pt-6 lg:pt-12">
          <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-taupe">
            <Link to="/" className="hover:text-or">Accueil</Link>
            <span aria-hidden="true">/</span>
            <span className="text-encre">Accessibilité d'un site</span>
          </nav>

          <span className="inline-flex items-center gap-2 tag-label">
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
            Guide pratique
          </span>
          <h1 className="kota-title mt-6 text-4xl lg:text-6xl">
            Accessibilité d'un site internet : est-ce obligatoire pour une petite entreprise ?
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-taupe">
            Site vitrine, boutique en ligne, microentreprise : qui est concerné par la loi entrée en application le 28 juin 2025, ce qu'il faut faire, ce que l'on risque et pourquoi un widget ne suffit pas. À jour du décret du 23 septembre 2026 et de la décision Carrefour du 4 juin 2026.
          </p>
          <p className="mt-3 text-sm text-taupe/70">Dernière mise à jour : {UPDATED_AT}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/#contact" variant="primary">
              Réserver un appel
            </Button>
            <Button href={whatsappHref} variant="secondary" icon="mdi:whatsapp">
              Discuter sur WhatsApp
            </Button>
          </div>
        </section>

        {/* ---- Questions / réponses directes (format GEO) ---- */}
        <section className="mx-auto max-w-4xl space-y-14 px-6 pb-14">
          {faqs.map((f, i) => (
            <div key={f.q} className="reveal">
              <h2 className="kota-title text-2xl lg:text-3xl">{f.q}</h2>
              <p className="mt-4 leading-relaxed text-taupe">{f.a}</p>

              {/* Q1 : les 5 blocs de l'article 1-1 */}
              {i === 0 && (
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {CHECKLIST.map((card) => (
                    <li
                      key={card.title}
                      className="rounded-2xl border border-encre/10 bg-creme px-5 py-4 shadow-soft"
                    >
                      <p className="text-sm font-bold uppercase tracking-widest text-or">{card.title}</p>
                      <p className="mt-2 text-sm text-taupe">{card.text}</p>
                    </li>
                  ))}
                </ul>
              )}

              {/* Q2 : renvoi vers « quelles pages pour un site vitrine » */}
              {i === 1 && (
                <p className="mt-4 text-sm">
                  <Link to="/quelles-pages-pour-un-site-vitrine" className="font-semibold text-or hover:underline">
                    Quelles pages pour un site vitrine ? →
                  </Link>
                </p>
              )}

              {/* Q4 : renvoi vers le guide mentions légales (CGV, informations obligatoires) */}
              {i === 3 && (
                <p className="mt-4 text-sm">
                  <Link to={LEGAL_NOTICE_PATH} className="font-semibold text-or hover:underline">
                    Mentions légales obligatoires : ce que doit afficher un site professionnel →
                  </Link>
                </p>
              )}

              {/* Q8 : renvoi vers le guide « choisir une agence » */}
              {i === 7 && (
                <p className="mt-4 text-sm">
                  <Link to={AGENCY_GUIDE_PATH} className="font-semibold text-or hover:underline">
                    Comment choisir une agence de création de site internet ? →
                  </Link>
                </p>
              )}
            </div>
          ))}
        </section>

        {/* ---- Avertissement : information générale, pas un conseil juridique ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <p className="rounded-2xl border border-encre/10 bg-sable/40 px-6 py-5 text-sm text-taupe">
            Ce guide donne une information générale à partir des textes officiels cités ci-dessous. Il ne remplace pas l'avis d'un avocat pour savoir si votre site marchand entre dans le champ de la loi ou dans une exemption.
          </p>
        </section>

        {/* ---- Sources officielles (datées) ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
            Sources (consultées le 17 décembre 2026)
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-taupe">
            {SOURCES.map((src) => (
              <li key={src.href} className="break-words">
                <a href={src.href} target="_blank" rel="noopener noreferrer" className="underline decoration-encre/20 underline-offset-2 hover:text-or">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- Maillage interne ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-24">
          <div className="rounded-2xl border border-encre/10 bg-sable/40 px-6 py-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
              Pour aller plus loin
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/site-sur-mesure-ou-wordpress-wix" className="font-semibold text-or hover:underline">
                  Site sur-mesure ou WordPress / Wix : que choisir ? →
                </Link>
              </li>
              <li>
                <Link to="/combien-coute-un-site-internet" className="font-semibold text-or hover:underline">
                  Combien coûte un site internet ? →
                </Link>
              </li>
              <li>
                <Link to="/quand-refaire-son-site-internet" className="font-semibold text-or hover:underline">
                  Quand refaire son site internet ? →
                </Link>
              </li>
              <li>
                <Link to="/creation-refonte-site-internet-haute-savoie" className="font-semibold text-or hover:underline">
                  Création et refonte de site internet en Haute-Savoie →
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* ---- CTA final ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-24">
          <div className="rounded-[28px] bg-encre px-8 py-12 text-center shadow-soft-lg lg:px-14 lg:py-16">
            <h2 className="kota-title mt-0 text-3xl text-creme lg:text-4xl">
              Un site professionnel livré en 14 jours ?
            </h2>
            <p className="mt-4 text-creme/70">
              15 minutes pour parler de votre projet et obtenir un prix clair avant tout engagement. Sans engagement.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/#contact" variant="light">
                Réserver un appel
              </Button>
              <Button href={whatsappHref} variant="light" icon="mdi:whatsapp">
                WhatsApp
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
