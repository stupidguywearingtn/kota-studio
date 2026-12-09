import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";
import { buildProjectJsonLd, PAGE_SCHEMA_ATTR } from "../lib/jsonld";
import { projects, projectPage, isProjectPlaceholder, STATUS_LABEL } from "../data/content";
import { DeviceShot, FeaturedReel, domainOf } from "../components/Work";
import { SalesPanel } from "../components/SalesStats";
import { BrowserFrame } from "../components/Reel";
import VideoSlot from "../components/VideoSlot";
import Logo from "../components/Logo";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const mainRef = useRef(null);
  const t = projectPage;

  useEffect(() => {
    if (!project) return;
    const ctx = gsap.context(() => setupReveals(), mainRef);
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      ctx.revert();
      clearTimeout(id);
    };
  }, [slug, project]);

  /* SEO : titre + description + canonical par projet (SPA sans SSR, donc mis
     à jour côté client, même pattern que CityPage.jsx). Le canonical était
     oublié ici avant : il restait sur l'accueil pour toutes les pages
     projet, y compris dans le DOM rendu vu par Google. */
  useEffect(() => {
    if (!project) return;
    const prevTitle = document.title;
    document.title = `${project.name} — ${project.type} | Réalisation Kota Studio`;

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute("content") : null;
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `${project.name} (${project.sector}) : ${project.pitch} Étude de cas Kota Studio.`.slice(0, 300)
      );
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute("href") : null;
    if (canonical) canonical.setAttribute("href", `https://kotastudio.fr/projets/${project.slug}`);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) metaDesc.setAttribute("content", prevDesc);
      if (canonical && prevCanonical !== null) canonical.setAttribute("href", prevCanonical);
    };
  }, [project]);

  /* SEO : noindex tant que le contenu du projet n'est pas rempli (voir
     isProjectPlaceholder dans data/content.js). Le HTML pré-rendu porte déjà
     la balise ; ici on la pose/retire aussi pour la navigation SPA. */
  useEffect(() => {
    if (!project || !isProjectPlaceholder(project)) return;
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, follow");
    // En quittant la page (navigation SPA), on retire la balise : aucune
    // autre page du site n'en porte (accueil, villes, guides indexables).
    return () => meta.remove();
  }, [project]);

  /* SEO/GEO : données structurées (BreadcrumbList + CreativeWork), absentes
     jusqu'ici sur les pages projet (voir commentaire dans lib/jsonld.js).
     Même pré-rendu statique côté scripts/generate-static-heads.mjs (même
     fonction buildProjectJsonLd) et même retrait de tout <script
     data-page-schema> existant avant d'ajouter le sien, comme CityPage.jsx. */
  useEffect(() => {
    if (!project) return;
    document.querySelectorAll(`script[${PAGE_SCHEMA_ATTR}]`).forEach((el) => el.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute(PAGE_SCHEMA_ATTR, `project:${project.slug}`);
    script.textContent = JSON.stringify(buildProjectJsonLd(project));
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [project]);

  /* Projet introuvable */
  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-or">404</span>
        <h1 className="kota-title text-4xl lg:text-5xl">Projet introuvable</h1>
        <Button href="/#realisations" variant="primary" icon="solar:arrow-left-linear">
          {t.back}
        </Button>
      </div>
    );
  }

  const isLive = project.status === "live" && project.liveUrl;
  const domain = isLive ? project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "";
  // « Projet suivant » : uniquement parmi les projets montrés sur l'accueil.
  const shown = projects.filter((p) => p.home);
  const idx = shown.findIndex((p) => p.slug === project.slug);
  const next = shown[(idx + 1) % shown.length];
  const st = project.story || {};
  const steps = [
    { key: "client", n: "01", title: t.steps.client, text: st.client },
    { key: "done", n: "02", title: t.steps.done, text: st.done },
    { key: "result", n: "03", title: t.steps.result, text: st.result || t.noResult[project.status] },
  ];

  return (
    <div ref={mainRef} className="relative overflow-x-hidden">
      {/* ---- Barre du haut : logo + retour ---- */}
      <header className="sticky top-0 z-50 border-b border-grid2 bg-mat2/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
          <Logo onDark className="text-lg sm:text-xl" />
          <Link
            to="/#realisations"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-creme px-4 text-sm font-semibold text-encre"
          >
            <iconify-icon icon="solar:arrow-left-linear" class="text-lg transition-transform group-hover:-translate-x-0.5" aria-hidden="true"></iconify-icon>
            <span className="hidden sm:inline">{t.back}</span>
            <span className="sm:hidden">Réalisations</span>
          </Link>
        </div>
      </header>

      <main>
        {/* ---- Hero projet (tapis vert) ---- */}
        <section className="mat relative overflow-hidden">
          <div className="reveal mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:pb-24 lg:pt-16">
            <div>
              <nav aria-label="Fil d'Ariane" className="k-proj-crumb mb-6 flex flex-wrap items-center gap-2 text-onmat2">
                <Link to="/" className="hover:text-hi">Accueil</Link>
                <span aria-hidden="true">/</span>
                <Link to="/#realisations" className="hover:text-hi">Réalisations</Link>
                <span aria-hidden="true">/</span>
                <span className="text-onmat">{project.name}</span>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                <span className="k-type k-type--light">{project.type}</span>
                <span className={`k-status k-status--${project.status}`}>{STATUS_LABEL[project.status]}</span>
                <span className="k-type k-type--ghost">{project.year}</span>
              </div>
              <h1 className="k-proj-title">{project.name}</h1>
              <p className="mt-3 text-lg text-onmat2">{project.sector}</p>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-onmat">{project.pitch}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                {isLive ? (
                  <Button href={project.liveUrl} variant="primary" icon="solar:arrow-right-up-linear" target="_blank" rel="noopener noreferrer">
                    {t.liveCta}
                  </Button>
                ) : (
                  <Button href="/#contact" variant="primary">Réserver un appel</Button>
                )}
                {isLive && <span className="self-start font-mono text-[13px] text-onmat2 sm:self-center">{domain} ↗</span>}
              </div>
            </div>
            {project.reel ? <FeaturedReel project={project} /> : <DeviceShot project={project} size="lg" eager />}
          </div>
        </section>

        {/* ---- Résultats chiffrés (sources indiquées) ---- */}
        {project.sales && (
          <section className="k-paper">
            <div className="kc-results mx-auto max-w-7xl px-5 pt-16 sm:px-6 lg:pt-24">
              <h2 className="k-h2 reveal">
                Le résultat, <span className="k-hl">en chiffres.</span>
              </h2>
              <div className="kc-sales reveal mt-6">
                <SalesPanel tone="paper" showMonths />
              </div>
              <p className="reveal kc-context">{project.context}</p>

              {/* Captures du back-office : affichées seulement quand elles existent */}
              {project.proofs && project.proofs.length > 0 && (
                <div className="kc-proofs reveal">
                  {project.proofs.map((pr) => (
                    <figure key={pr.src}>
                      <BrowserFrame url="back-office" tone="paper" className="kb-browser--onpaper">
                        <img src={pr.src} alt={pr.alt} loading="lazy" decoding="async" />
                      </BrowserFrame>
                      {pr.caption && <figcaption>{pr.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ---- Étude de cas en 4 temps + carte sticky ---- */}
        <section className="k-paper">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-6 lg:grid-cols-3 lg:gap-14 lg:py-24">
            <div className="lg:col-span-2">
              <h2 className="k-h2 reveal">
                L'étude <span className="k-hl">de cas.</span>
              </h2>
              <ol className="k-story mt-10">
                {steps.map((s) =>
                  s.text ? (
                    <li key={s.key} className="reveal">
                      <span className="k-story__n" aria-hidden="true">{s.n}</span>
                      <div>
                        <h3 className="k-story__t">{s.title}</h3>
                        <p className="k-story__p">{s.text}</p>
                      </div>
                    </li>
                  ) : null
                )}
                {st.quote && (
                  <li className="reveal">
                    <span className="k-story__n" aria-hidden="true">04</span>
                    <div>
                      <h3 className="k-story__t">{t.steps.quote}</h3>
                      <blockquote className="k-quote">« {st.quote} »</blockquote>
                    </div>
                  </li>
                )}
              </ol>

              <ul className="k-tags reveal mt-10">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              {/* Vidéo du projet : bloc affiché seulement si une vidéo existe */}
              {project.video && (
                <div className="reveal mt-12">
                  <VideoSlot {...project.video} label={`Vidéo du site ${project.name}`} />
                </div>
              )}

              {/* Captures réelles d'autres pages / sections du site */}
              {(project.gallery || (project.extra ? [{ src: project.extra, alt: `Une autre section du site ${project.name}`, caption: "Capture du site, plus bas dans la page" }] : [])).map((g) => (
                <figure key={g.src} className="reveal kc-fig">
                  <BrowserFrame url={domain || domainOf(project.liveUrl) || "aperçu"} className="kb-browser--onpaper">
                    <img src={g.src} alt={g.alt} loading="lazy" decoding="async" width="1600" height="900" />
                  </BrowserFrame>
                  {g.caption && <figcaption>{g.caption}</figcaption>}
                </figure>
              ))}
            </div>

            {/* Carte sticky */}
            <aside className="lg:col-span-1">
              <div className="k-sticky reveal lg:sticky lg:top-24">
                <h3 className="font-display text-[24px] font-extrabold uppercase leading-none tracking-[-.04em]">{t.sticky.title}</h3>
                <p className="mt-3 text-taupe">{t.sticky.text}</p>
                <div className="mt-6 flex flex-col gap-3">
                  <Button href={t.sticky.primary.href} variant="primary" className="w-full">
                    {t.sticky.primary.label}
                  </Button>
                  <Button href={t.sticky.secondary.href} variant="secondary" className="w-full">
                    {t.sticky.secondary.label}
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ---- Projet suivant ---- */}
        {next && next.slug !== project.slug && (
          <section className="mat">
            <Link to={`/projets/${next.slug}`} className="group mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-12 sm:px-6 lg:py-16">
              <div>
                <p className="text-[15px] font-medium text-onmat2">{t.next}</p>
                <p className="mt-2 font-display text-[clamp(28px,5vw,56px)] font-black uppercase leading-none tracking-[-.05em] text-onmat transition-colors group-hover:text-hi">
                  {next.name}
                </p>
                <p className="mt-2 text-onmat2">{next.sector}</p>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-hi text-encre shadow-[4px_4px_0_#0b1a14]">
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-2xl" aria-hidden="true"></iconify-icon>
              </span>
            </Link>
          </section>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
