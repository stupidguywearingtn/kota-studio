import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import {
  GUIDE_DATES,
  buildWebsiteAidJsonLd,
  websiteAidFaqs,
  websiteAidSteps,
  WEBSITE_AID_PATH,
  PRICING_GUIDE_PATH,
  RENT_OR_BUY_PATH,
  ACCESSIBILITY_PATH,
  PAGE_SCHEMA_ATTR,
} from "../lib/jsonld";
import { whatsapp } from "../data/content";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const SITE_URL = "https://kotastudio.fr";
const PAGE_PATH = WEBSITE_AID_PATH;
const META_TITLE = "Aide et subvention pour créer son site internet en 2027 | Kota Studio";
const META_DESCRIPTION =
  "Aide pour créer son site internet en 2027 : Région, Annemasse Agglo, Rumilly, Pays du Mont-Blanc. Montants, exclusions et démarches, lus dans les règlements.";
const UPDATED_AT = GUIDE_DATES[PAGE_PATH].updated;

/* Les 9 questions/réponses affichées ci-dessous + reprises mot pour mot dans
   le JSON-LD FAQPage, et les 5 étapes (Q8) reprises dans le HowTo. Définies une
   seule fois dans lib/jsonld.js (source de vérité partagée avec le pré-rendu). */
const faqs = websiteAidFaqs;

/* Sources citées dans les réponses (toutes relues le 01/01/2027, sauf le décret France Num : 09/12/2026). */
const SOURCES = [
  { label: "Région Auvergne-Rhône-Alpes — [Région Commerce et Artisanat] Financer l'investissement de mon point de vente", href: "https://www.auvergnerhonealpes.fr/aides/region-commerce-et-artisanat-financer-linvestissement-de-mon-point-de-vente" },
  { label: "Région Auvergne-Rhône-Alpes — Règlement du Fonds Région Commerce et Artisanat, révisé le 29 mai 2026 (PDF)", href: "https://www.auvergnerhonealpes.fr/media/221/download?inline" },
  { label: "Annemasse Agglo — Règlement d'attribution « Aide aux entreprises de proximité avec point de vente » (délibération du 27 novembre 2024)", href: "https://www.annemasse-agglo.fr/sites/default/files/2024-12/AA_nouveau_r%C3%A8glement_2024.pdf" },
  { label: "Annemasse Agglo — Délibération CC_2025_0088 du 18 juin 2025 : avance remboursable « (Re)bond centre-ville »", href: "https://www.annemasse-agglo.fr/sites/default/files/actes-administratifs/CC_2025_0088.pdf" },
  { label: "Ville de Rumilly — Règlement « Aide au développement des entreprises du commerce, de l'artisanat et des services avec point de vente » (dernière modification du 12 décembre 2024)", href: "https://www.mairie-rumilly74.fr/wp-content/uploads/2020/02/reglement-aides-directes-au-commerce-de-centre-ville-rumilly-prolongation-jusquau-31-12-26-vf.pdf" },
  { label: "Ville de Rumilly — Délibération n° 2026-10-15 du 5 novembre 2026 : aide reconduite pour 2027 et 2028", href: "https://www.mairie-rumilly74.fr/wp-content/uploads/2026/11/2026-10-15-convention-cci-instruction-dossiers-demandes-daides-au-developpement-des-entreprises-du-commerce.pdf" },
  { label: "Ville de Rumilly — Délibération n° 2026-10-16 du 5 novembre 2026 : deux aides attribuées, dont un projet avec vente en ligne", href: "https://www.mairie-rumilly74.fr/wp-content/uploads/2026/11/2026-10-16-dispositif-ade-developpement-entreprises-commerce-attribution-de-deux-aides.pdf" },
  { label: "Communauté de communes Pays du Mont-Blanc — Règlement de l'aide aux commerçants et artisans (conseil communautaire du 23 septembre 2026, valable jusqu'au 31 décembre 2027)", href: "https://2026.ccpmb.fr/wp-content/uploads/2026/09/ReglementAttributionCommerces2026.pdf" },
  { label: "Communauté de communes de la Vallée de Chamonix-Mont-Blanc — Règlement d'attribution ECOPROX 2024-2026 (modifié le 5 février 2026)", href: "https://www.cc-valleedechamonixmontblanc.fr/wp-content/uploads/sites/2/2026/02/Reglement-ecoprox-2024-2026-1.2-fev-26.pdf" },
  { label: "Légifrance — Décret n° 2021-69 du 27 janvier 2021 relatif à l'aide exceptionnelle à la numérisation (chèque France Num de 500 €)", href: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043059724" },
];

export default function WebsiteAidPage() {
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
     (même fonction buildWebsiteAidJsonLd) pour les crawlers sans JS — voir le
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
    script.setAttribute(PAGE_SCHEMA_ATTR, "website-aid");
    script.textContent = JSON.stringify(buildWebsiteAidJsonLd());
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
            <span className="text-encre">Aide pour financer son site</span>
          </nav>

          <span className="inline-flex items-center gap-2 tag-label">
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
            Guide pratique
          </span>
          <h1 className="kota-title mt-6 text-4xl lg:text-6xl">
            Aide et subvention pour créer son site internet : ce qui existe vraiment en 2027
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-taupe">
            Aide nationale, aide de la Région Auvergne-Rhône-Alpes, règlements d'Annemasse Agglo, de la Ville de Rumilly et des intercommunalités du Mont-Blanc : qui peut en bénéficier, à partir de quel montant, et l'erreur qui fait perdre l'aide. Lu dans les règlements officiels, pas dans des articles de blog.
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

              {/* Q2 et Q6 : renvoi vers le guide prix */}
              {(i === 1 || i === 5) && (
                <p className="mt-4 text-sm">
                  <Link to={PRICING_GUIDE_PATH} className="font-semibold text-or hover:underline">
                    Combien coûte un site internet ? Prix, délais, ce qui est inclus →
                  </Link>
                </p>
              )}

              {/* Q6 (boutique en ligne = « site marchand ») : obligation d'accessibilité */}
              {i === 5 && (
                <p className="mt-2 text-sm">
                  <Link to={ACCESSIBILITY_PATH} className="font-semibold text-or hover:underline">
                    Une boutique en ligne doit-elle être accessible ? Obligation, exemption des petites entreprises, sanctions →
                  </Link>
                </p>
              )}

              {/* Q3 : renvoi vers la page Annemasse */}
              {i === 2 && (
                <p className="mt-4 text-sm">
                  <Link to="/agence-web-annemasse" className="font-semibold text-or hover:underline">
                    Création de site internet à Annemasse →
                  </Link>
                </p>
              )}

              {/* Q4 : renvoi vers la page Rumilly */}
              {i === 3 && (
                <p className="mt-4 text-sm">
                  <Link to="/creation-site-internet-rumilly" className="font-semibold text-or hover:underline">
                    Création de site internet à Rumilly et dans l'Albanais →
                  </Link>
                </p>
              )}

              {/* Q5 : renvoi vers la page Cluses / vallée de l'Arve (Sallanches) */}
              {i === 4 && (
                <p className="mt-4 text-sm">
                  <Link to="/creation-site-internet-cluses" className="font-semibold text-or hover:underline">
                    Création de site internet à Cluses et dans la vallée de l'Arve →
                  </Link>
                </p>
              )}

              {/* Q7 : renvoi vers le guide location ou achat (leasing exclu) */}
              {i === 6 && (
                <p className="mt-4 text-sm">
                  <Link to={RENT_OR_BUY_PATH} className="font-semibold text-or hover:underline">
                    Site internet en location ou acheté : que choisir ? →
                  </Link>
                </p>
              )}

              {/* Q8 : les 5 étapes, dans l'ordre (reprises dans le HowTo) */}
              {i === 7 && (
                <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {websiteAidSteps.map((step, n) => (
                    <li
                      key={step.name}
                      className="rounded-2xl border border-encre/10 bg-creme px-5 py-4 shadow-soft"
                    >
                      <p className="text-sm font-bold uppercase tracking-widest text-or">
                        {n + 1}. {step.name}
                      </p>
                      <p className="mt-2 text-sm text-taupe">{step.text}</p>
                    </li>
                  ))}
                </ol>
              )}

              {/* Q9 : renvoi vers la page Saint-Julien */}
              {i === 8 && (
                <p className="mt-4 text-sm">
                  <Link to="/creation-site-internet-saint-julien-en-genevois" className="font-semibold text-or hover:underline">
                    Création de site internet à Saint-Julien-en-Genevois →
                  </Link>
                </p>
              )}
            </div>
          ))}
        </section>

        {/* ---- Avertissement : information générale, pas un conseil juridique ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <p className="rounded-2xl border border-encre/10 bg-sable/40 px-6 py-5 text-sm text-taupe">
            Ce guide résume les règlements officiels cités ci-dessous, tels qu'ils étaient publiés le 1er janvier 2027. Les aides locales dépendent d'enveloppes votées chaque année et peuvent changer : seul le service qui instruit le dossier peut confirmer votre éligibilité. Kota Studio n'instruit aucune demande d'aide.
          </p>
        </section>

        {/* ---- Sources officielles (datées) ---- */}
        <section className="reveal mx-auto max-w-4xl px-6 pb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-encre">
            Sources (consultées le 1er janvier 2027, décret France Num le 9 décembre 2026)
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
