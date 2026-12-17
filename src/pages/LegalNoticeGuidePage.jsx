import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import {
  GUIDE_DATES,
  buildLegalNoticeJsonLd,
  legalNoticeFaqs,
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
const PAGE_PATH = LEGAL_NOTICE_PATH;
const META_TITLE = "Mentions légales obligatoires d'un site internet pro | Kota Studio";
const META_DESCRIPTION =
  "Mentions légales obligatoires d'un site professionnel en 2026 : entrepreneur individuel, société, hébergeur, cookies, CGV, sanctions. Textes vérifiés sur Légifrance, à jour de la loi SREN.";
const UPDATED_AT = GUIDE_DATES[PAGE_PATH].updated;

/* Les 8 questions/réponses affichées ci-dessous + reprises mot pour mot dans
   le JSON-LD FAQPage. Définies une seule fois dans lib/jsonld.js (source de
   vérité partagée avec le pré-rendu statique). */
const faqs = legalNoticeFaqs;

/* Sources citées dans les réponses (consultées le 04/12/2026). */
const SOURCES = [
  { label: "Légifrance — Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (art. 1-1 et 1-2, créés par la loi n° 2024-449 du 21 mai 2024, en vigueur depuis le 23 mai 2024)", href: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000801164" },
  { label: "Justice.fr — Mentions obligatoires sur le site internet d'un entrepreneur individuel (mise à jour le 31 juillet 2023)", href: "https://www.justice.fr/fiche/mentions-obligatoires-site-internet-entrepreneur-individuel" },
  { label: "CNIL — Cookies : solutions pour les outils de mesure d'audience (4 juillet 2025)", href: "https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience" },
  { label: "Entreprendre.Service-Public.gouv.fr — Cookies et autres traceurs sur le site d'une entreprise", href: "https://entreprendre.service-public.gouv.fr/vosdroits/F31228" },
];

/* Q1 : les 5 blocs exigés par l'article 1-1, I de la LCEN (reprend la réponse, en cartes). */
const CHECKLIST = [
  { title: "Qui publie", text: "Nom ou dénomination, adresse ou siège social, téléphone." },
  { title: "Immatriculation", text: "Numéro RCS ou RNE si l'entreprise y est inscrite (+ capital pour une société)." },
  { title: "Directeur de publication", text: "Le nom de la personne responsable du contenu publié." },
  { title: "Hébergeur", text: "Nom ou raison sociale, adresse et numéro de téléphone." },
  { title: "Stockage de données", text: "Le cas échéant, nom et adresse de ceux qui stockent les données du site." },
];

export default function LegalNoticeGuidePage() {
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
     (même fonction buildLegalNoticeJsonLd) pour les crawlers sans JS — voir le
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
    script.setAttribute(PAGE_SCHEMA_ATTR, "legal-notice");
    script.textContent = JSON.stringify(buildLegalNoticeJsonLd());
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
            <span className="text-encre">Mentions légales obligatoires</span>
          </nav>

          <span className="inline-flex items-center gap-2 tag-label">
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
            Guide pratique
          </span>
          <h1 className="kota-title mt-6 text-4xl lg:text-6xl">
            Mentions légales obligatoires : ce que doit afficher un site professionnel
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-taupe">
            Entrepreneur individuel, micro-entrepreneur ou société : les informations à publier, l'hébergeur, le bandeau cookies, les CGV et ce que l'on risque sans mentions légales. À jour de la réforme du 21 mai 2024 (loi SREN), textes vérifiés sur Légifrance.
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

              {/* Q2 : renvoi vers le guide « Que préparer » (infos à fournir à l'agence) */}
              {i === 1 && (
                <p className="mt-4 text-sm">
                  <Link to="/que-preparer-avant-de-creer-son-site-internet" className="font-semibold text-or hover:underline">
                    Que préparer avant de faire créer son site internet ? →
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
            Ce guide donne une information générale à partir des textes officiels cités ci-dessous. Il ne remplace pas l'avis d'un avocat ou d'un expert-comptable pour une activité réglementée ou un site marchand.
          </p>
        </section>

        {/* ---- Sources officielles (datées) ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
            Sources (consultées le 4 décembre 2026)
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
                <Link to="/quelles-pages-pour-un-site-vitrine" className="font-semibold text-or hover:underline">
                  Quelles pages pour un site vitrine ? →
                </Link>
              </li>
              <li>
                <Link to="/accessibilite-site-internet-obligatoire" className="font-semibold text-or hover:underline">
                  Accessibilité d'un site internet : est-ce obligatoire pour une petite entreprise ? →
                </Link>
              </li>
              <li>
                <Link to="/creation-site-internet-artisan" className="font-semibold text-or hover:underline">
                  Site internet pour artisan : quoi mettre, quel prix, quel délai ? →
                </Link>
              </li>
              <li>
                <Link to="/nom-de-domaine-et-propriete-du-site" className="font-semibold text-or hover:underline">
                  Qui est propriétaire de mon site et de mon nom de domaine ? →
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
