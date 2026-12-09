import { Link } from "react-router-dom";
import { work, projects, STATUS_LABEL } from "../data/content";

/* SECTION — NOS RÉALISATIONS (id="realisations")
   Refonte 12/2026 : 1 projet phare en grand + une grille + une rangée compacte.
   Chaque carte mène à SA page /projets/<slug> (étude de cas en 4 temps) ;
   le lien vers le site en ligne est sur la page projet. Visuels = captures
   réelles des sites en ligne (desktop + mobile). */

const domainOf = (url) => (url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "");

function StatusChip({ status }) {
  return <span className={`k-status k-status--${status}`}>{STATUS_LABEL[status]}</span>;
}

/* Capture desktop dans un cadre navigateur + téléphone posé dessus. */
export function DeviceShot({ project, size = "md", eager = false }) {
  const { desktop, cover, mobile, name, liveUrl } = project;
  const src = size === "lg" ? desktop || cover : cover || desktop;
  if (!src) {
    return (
      <div className="k-shot k-shot--empty" aria-hidden="true">
        <span className="k-shot__wip">Maquette en cours de validation</span>
      </div>
    );
  }
  return (
    <div className={`k-shot k-shot--${size}`}>
      <div className="k-shot__browser">
        <div className="k-shot__bar" aria-hidden="true">
          <i /><i /><i />
          <span>{domainOf(liveUrl) || "aperçu"}</span>
        </div>
        <img
          src={src}
          alt={`Page d'accueil du site ${name}, version ordinateur`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          width={size === "lg" ? 1440 : 800}
          height={size === "lg" ? 900 : 500}
        />
      </div>
      {mobile && (
        <div className="k-shot__phone">
          <img src={mobile} alt={`Le site ${name} sur téléphone`} loading="lazy" decoding="async" width="585" height="1266" />
        </div>
      )}
    </div>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured);
  const main = projects.filter((p) => p.home === "main" && !p.featured);
  const more = projects.filter((p) => p.home === "more");

  return (
    <section id="realisations" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
      <header className="reveal mb-10 max-w-5xl lg:mb-14">
        <p className="k-eyebrow">{work.tag}</p>
        <h2 className="k-h2">
          {work.title} <span className="k-hl">{work.highlight}</span>
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-taupe">{work.subtitle}</p>
      </header>

      {/* Projet phare */}
      {featured && (
        <Link to={`/projets/${featured.slug}`} className="k-feat reveal group" aria-label={`Étude de cas : ${featured.name}`}>
          <DeviceShot project={featured} size="lg" />
          <div className="k-feat__txt">
            <div className="flex flex-wrap items-center gap-2">
              <span className="k-type">{featured.type}</span>
              <StatusChip status={featured.status} />
              <span className="k-hand-note font-hand">projet phare</span>
            </div>
            <h3 className="k-feat__name">{featured.name}</h3>
            <p className="k-feat__sector">{featured.sector}</p>
            <p className="k-feat__pitch">{featured.pitch}</p>
            <ul className="k-tags">
              {featured.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <span className="btn-3d k-feat__cta">
              Voir l'étude de cas
              <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-xl" aria-hidden="true"></iconify-icon>
            </span>
          </div>
        </Link>
      )}

      {/* Grille principale */}
      <div className="reveal-stagger mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-8">
        {main.map((p) => (
          <Link key={p.slug} to={`/projets/${p.slug}`} className="k-card group" aria-label={`Étude de cas : ${p.name}`}>
            <DeviceShot project={p} />
            <div className="k-card__txt">
              <div className="flex flex-wrap items-center gap-2">
                <span className="k-type">{p.type}</span>
                <StatusChip status={p.status} />
              </div>
              <h3 className="k-card__name">{p.name}</h3>
              <p className="k-card__sector">{p.sector}</p>
              <p className="k-card__pitch">{p.pitch}</p>
              <span className="k-card__more">
                {work.cardCta}
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-lg" aria-hidden="true"></iconify-icon>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Rangée compacte : projets en cours / sans lien public */}
      {more.length > 0 && (
        <div className="reveal mt-12">
          <p className="k-eyebrow mb-4">{work.moreTitle}</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} to={`/projets/${p.slug}`} className="k-mini group" aria-label={`Projet : ${p.name}`}>
                <div className="k-mini__img" aria-hidden="true">
                  {p.cover ? <img src={p.cover} alt="" loading="lazy" decoding="async" width="800" height="500" /> : <span>en cours</span>}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="k-type k-type--sm">{p.type}</span>
                    <StatusChip status={p.status} />
                  </div>
                  <p className="k-mini__name">{p.name}</p>
                  <p className="k-mini__sector">{p.sector}</p>
                </div>
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance ml-auto shrink-0 text-xl" aria-hidden="true"></iconify-icon>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
