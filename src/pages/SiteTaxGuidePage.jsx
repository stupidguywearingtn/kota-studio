import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import {
  GUIDE_DATES,
  buildSiteTaxJsonLd,
  siteTaxFaqs,
  SITE_TAX_PATH,
  PRICING_GUIDE_PATH,
  DOMAIN_OWNERSHIP_PATH,
  RENT_OR_BUY_PATH,
  WEBSITE_AID_PATH,
  PAGE_SCHEMA_ATTR,
} from "../lib/jsonld";
import { whatsapp } from "../data/content";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const SITE_URL = "https://kotastudio.fr";
const PAGE_PATH = SITE_TAX_PATH;
const META_TITLE = "Site internet : charge, amortissement ou TVA ? | Kota Studio";
const META_DESCRIPTION =
  "Achat d'un site internet : charge ou immobilisation, durée d'amortissement, TVA récupérable ou non, cas du micro-entrepreneur, hébergement et maintenance. Vérifié au BOFiP et sur impots.gouv.fr (2026).";
const UPDATED_AT = GUIDE_DATES[PAGE_PATH].updated;

/* Les 7 questions/réponses affichées ci-dessous + reprises mot pour mot dans
   le JSON-LD FAQPage. Définies une seule fois dans lib/jsonld.js (source de
   vérité partagée avec le pré-rendu statique). */
const faqs = siteTaxFaqs;

/* Sources citées dans les réponses (consultées le 19/12/2026). */
const SOURCES = [
  { label: "BOFiP — BOI-BIC-CHG-20-30-30 : dépenses de création de site internet (version en vigueur depuis le 1er mars 2017, § 150 à 210)", href: "https://bofip.impots.gouv.fr/bofip/1818-PGP.html" },
  { label: "impots.gouv.fr — Je suis micro-entrepreneur, puis-je déduire des charges ? (modifié le 14 octobre 2026)", href: "https://www.impots.gouv.fr/professionnel/questions/je-suis-micro-entrepreneur-puis-je-deduire-des-charges" },
  { label: "impots.gouv.fr — Les régimes réservés aux petites entreprises (fiche 2026 : abattements, franchise en base de TVA)", href: "https://www.impots.gouv.fr/sites/default/files/media/3_Documentation/depliants/pro_fiche_regimes_reserves_aux_petites_entreprises_2026.pdf" },
  { label: "Bpifrance Création — Dépenses de création de site Internet : quel traitement comptable et fiscal ? (janvier 2026)", href: "https://bpifrance-creation.fr/encyclopedie/vendre-ligne/fiscalite-comptabilite/depenses-creation-site-internet-quel-traitement" },
];

/* Q1 : le résumé en 4 cartes. */
const CHECKLIST = [
  { title: "Régime réel", text: "Site acheté et utilisé plusieurs années : en principe immobilisé et amorti." },
  { title: "Micro-entreprise", text: "Rien à déduire : l'abattement forfaitaire couvre déjà toutes les charges." },
  { title: "Hébergement, maintenance", text: "Charges de l'année, au régime réel." },
  { title: "TVA", text: "Récupérable seulement si vous êtes assujetti et si la facture en contient." },
];

export default function SiteTaxGuidePage() {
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
     (même fonction buildSiteTaxJsonLd) pour les crawlers sans JS — voir le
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
    script.setAttribute(PAGE_SCHEMA_ATTR, "site-tax");
    script.textContent = JSON.stringify(buildSiteTaxJsonLd());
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
            <span className="text-encre">Site : charge ou amortissement</span>
          </nav>

          <span className="inline-flex items-center gap-2 tag-label">
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
            Guide pratique
          </span>
          <h1 className="kota-title mt-6 text-4xl lg:text-6xl">
            Site internet : charge ou amortissement, et quelle TVA ?
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-taupe">
            Ce que coûte vraiment un site une fois la TVA et les impôts pris en compte : charge ou immobilisation, durée d'amortissement, cas du micro-entrepreneur, hébergement et maintenance. Vérifié dans la doctrine fiscale (BOFiP) et sur impots.gouv.fr, barèmes 2026.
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

              {/* Q1 : résumé en 4 cartes */}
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

              {/* Q4 : renvoi vers le guide prix (ce qui est inclus) */}
              {i === 3 && (
                <p className="mt-4 text-sm">
                  <Link to={PRICING_GUIDE_PATH} className="font-semibold text-or hover:underline">
                    Ce qui est inclus dans le prix d'un site Kota Studio →
                  </Link>
                </p>
              )}

              {/* Q6 : renvoi vers le guide nom de domaine et propriété */}
              {i === 5 && (
                <p className="mt-4 text-sm">
                  <Link to={DOMAIN_OWNERSHIP_PATH} className="font-semibold text-or hover:underline">
                    Nom de domaine : comment vérifier qu'il est bien à votre nom →
                  </Link>
                </p>
              )}

              {/* Q7 : renvoi vers le guide location ou achat */}
              {i === 6 && (
                <p className="mt-4 text-sm">
                  <Link to={RENT_OR_BUY_PATH} className="font-semibold text-or hover:underline">
                    Site en location ou site acheté : le coût total comparé →
                  </Link>
                </p>
              )}
            </div>
          ))}
        </section>

        {/* ---- Avertissement : information générale, pas un conseil juridique ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <p className="rounded-2xl border border-encre/10 bg-sable/40 px-6 py-5 text-sm text-taupe">
            Ce guide donne une information générale à partir des textes officiels cités ci-dessous. Il ne remplace pas l'avis de votre expert-comptable, qui décide du traitement de votre site selon votre régime et l'usage réel du site.
          </p>
        </section>

        {/* ---- Sources officielles (datées) ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
            Sources (consultées le 19 décembre 2026)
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
                <Link to={PRICING_GUIDE_PATH} className="font-semibold text-or hover:underline">
                  Combien coûte un site internet ? →
                </Link>
              </li>
              <li>
                <Link to={WEBSITE_AID_PATH} className="font-semibold text-or hover:underline">
                  Existe-t-il une aide pour financer son site internet ? →
                </Link>
              </li>
              <li>
                <Link to={RENT_OR_BUY_PATH} className="font-semibold text-or hover:underline">
                  Site en location ou site acheté : lequel revient le moins cher ? →
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales-obligatoires-site-internet" className="font-semibold text-or hover:underline">
                  Mentions légales obligatoires d'un site professionnel →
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
