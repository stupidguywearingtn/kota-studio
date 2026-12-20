import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import {
  GUIDE_DATES,
  buildRentOrBuyJsonLd,
  rentOrBuyFaqs,
  RENT_OR_BUY_PATH,
  DOMAIN_OWNERSHIP_PATH,
  AGENCY_GUIDE_PATH,
  PRICING_GUIDE_PATH,
  WEBSITE_AID_PATH,
  SITE_TAX_PATH,
  PAGE_SCHEMA_ATTR,
} from "../lib/jsonld";
import { whatsapp } from "../data/content";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const SITE_URL = "https://kotastudio.fr";
const PAGE_PATH = RENT_OR_BUY_PATH;
const META_TITLE = "Site internet en location ou acheté : que choisir ? | Kota Studio";
const META_DESCRIPTION =
  "Site internet en location (abonnement, location financière) ou acheté : coût total, propriété, résiliation, droit de rétractation des petits professionnels et questions à poser avant de signer.";
const UPDATED_AT = GUIDE_DATES[PAGE_PATH].updated;

/* Les 7 questions/réponses affichées ci-dessous + reprises mot pour mot dans
   le JSON-LD FAQPage. Définies une seule fois dans lib/jsonld.js (source de
   vérité partagée avec le pré-rendu statique), réutilisées ici pour
   l'affichage sous le nom `faqs`. */
const faqs = rentOrBuyFaqs;

/* Sources citées dans les réponses (consultées le 02/12/2026). */
const SOURCES = [
  { label: "Légifrance — Code de la consommation, contrats conclus à distance et hors établissement (art. L221-1 à L221-29, dont L221-3, L221-18 et L221-20)", href: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221319/" },
  { label: "Légifrance — Cour de cassation, 1re chambre civile, 12 septembre 2018, n° 17-17.319", href: "https://www.legifrance.gouv.fr/juri/id/JURITEXT000037424982/" },
  { label: "Légifrance — Cour de cassation, chambre mixte, 17 mai 2013, n° 11-22.768", href: "https://www.legifrance.gouv.fr/juri/id/JURITEXT000027424507/" },
  { label: "Ellipsis Avocats — Création de site internet et location financière (4 mai 2026)", href: "https://www.ellipsis-avocats.com/2026/05/04/creation-de-site-internet-et-location-financiere-les-cles-pour-contester-ces-montages-contractuels/" },
];

/* Q6 : les 6 questions à poser avant de signer (reprend la réponse, en cartes). */
const CHECKLIST = [
  { title: "Coût total", text: "Mensualité × nombre de mois d'engagement, frais de mise en service compris." },
  { title: "Qui encaisse", text: "Le prestataire lui-même, ou une société de financement à qui le contrat est transféré." },
  { title: "Ce qui est inclus", text: "Hébergement, modifications, maintenance : ce que couvre vraiment la mensualité." },
  { title: "Nom de domaine", text: "À quel nom il est enregistré, et s'il vous suit si vous partez." },
  { title: "Fin du contrat", text: "Ce que vous récupérez : le site, ses fichiers, ou rien." },
  { title: "Résiliation", text: "Si une sortie anticipée est possible, et ce qu'elle coûte." },
];

export default function RentOrBuyPage() {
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
     (même fonction buildRentOrBuyJsonLd) pour les crawlers sans JS — voir le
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
    script.setAttribute(PAGE_SCHEMA_ATTR, "rent-or-buy");
    script.textContent = JSON.stringify(buildRentOrBuyJsonLd());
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
            <span className="text-encre">Site internet en location ou acheté ?</span>
          </nav>

          <span className="inline-flex items-center gap-2 tag-label">
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
            Guide pratique
          </span>
          <h1 className="kota-title mt-6 text-4xl lg:text-6xl">
            Site internet en location ou acheté : que choisir ?
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-taupe">
            Abonnement, location financière ou achat au forfait : comment comparer le coût réel, qui est propriétaire du site, ce que dit la loi sur la rétractation des petits professionnels, et les questions à poser avant de signer. Textes de loi et décisions vérifiés sur Légifrance.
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

              {/* Q2 : renvoi vers le guide aides (location/leasing jamais subventionnable) */}
              {i === 1 && (
                <p className="mt-4 text-sm">
                  <Link to={WEBSITE_AID_PATH} className="font-semibold text-or hover:underline">
                    Vous comptez sur une aide publique ? Un site loué est exclu des aides de la Région et d'Annemasse Agglo →
                  </Link>
                </p>
              )}

              {/* Q2 (coût total) : renvoi vers le guide fiscal (Q7 location vs achat fiscalement) */}
              {i === 1 && (
                <p className="mt-2 text-sm">
                  <Link to={SITE_TAX_PATH} className="font-semibold text-or hover:underline">
                    Les mensualités se déduisent plus vite : la location est-elle plus avantageuse fiscalement ? →
                  </Link>
                </p>
              )}

              {/* Q3 : renvoi vers le guide propriété du site / nom de domaine */}
              {i === 2 && (
                <p className="mt-4 text-sm">
                  <Link to={DOMAIN_OWNERSHIP_PATH} className="font-semibold text-or hover:underline">
                    Qui est propriétaire de mon site et de mon nom de domaine ? →
                  </Link>
                </p>
              )}

              {/* Q6 : checklist avant de signer */}
              {i === 5 && (
                <>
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
                  <p className="mt-4 text-sm">
                    <Link to={AGENCY_GUIDE_PATH} className="font-semibold text-or hover:underline">
                      Comment choisir une agence de création de site internet ? →
                    </Link>
                  </p>
                </>
              )}

              {/* Q7 : renvoi vers le guide prix */}
              {i === 6 && (
                <p className="mt-4 text-sm">
                  <Link to={PRICING_GUIDE_PATH} className="font-semibold text-or hover:underline">
                    Combien coûte un site internet ? Prix, délais et inclus détaillés →
                  </Link>
                </p>
              )}
            </div>
          ))}
        </section>

        {/* ---- Avertissement : information générale, pas un conseil juridique ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <p className="rounded-2xl border border-encre/10 bg-sable/40 px-6 py-5 text-sm text-taupe">
            Ce guide donne une information générale à partir des textes et décisions cités ci-dessous. Il ne remplace pas l'avis d'un avocat : pour un contrat déjà signé, faites-le relire.
          </p>
        </section>

        {/* ---- Sources officielles (datées) ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
            Sources (consultées le 2 décembre 2026)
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
                <Link to="/creation-site-internet-artisan" className="font-semibold text-or hover:underline">
                  Site internet pour artisan : quoi mettre, quel prix, quel délai ? →
                </Link>
              </li>
              <li>
                <Link to="/que-preparer-avant-de-creer-son-site-internet" className="font-semibold text-or hover:underline">
                  Que préparer avant de faire créer son site internet ? →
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
              Un prix clair avant de signer ?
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
