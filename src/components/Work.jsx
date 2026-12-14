import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { work, projects, labo, STATUS_LABEL } from "../data/content";
import { ReelVideo, BrowserFrame, PhoneFrame } from "./Reel";
import GoogleResult from "./GoogleResult";

/* SECTION — NOS RÉALISATIONS (id="realisations")
   Refonte v2 : Tel & Cash en grand (résultat Google + vidéo réelle
   du site), puis 3 projets choisis pour leur rendu, puis le projet en
   cours. Mieux vaut 4 sites superbes que 8 moyens. */

export const domainOf = (url) => (url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "");

function useIsDesk() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

/* Capture desktop dans un navigateur + téléphone posé dessus (images fixes). */
export function DeviceShot({ project, size = "md", eager = false, tone = "paper" }) {
  const { desktop, cover, mobile, name, liveUrl } = project;
  const src = size === "lg" ? desktop || cover : cover || desktop;
  if (!src) return null;
  return (
    <div className={`kw-shot kw-shot--${size}`}>
      <BrowserFrame url={domainOf(liveUrl) || "aperçu"} tone={tone}>
        <img
          src={src}
          alt={`Le site ${name}, version ordinateur`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          width={size === "lg" ? 1600 : 800}
          height={size === "lg" ? 900 : 450}
        />
      </BrowserFrame>
      {mobile && (
        <PhoneFrame className="kw-shot__phone">
          <img src={mobile} alt={`Le site ${name} sur téléphone`} loading={eager ? "eager" : "lazy"} decoding="async" width="600" height="1300" />
        </PhoneFrame>
      )}
    </div>
  );
}

/* Tel & Cash en vidéo : ordinateur (accueil → catalogue → fiche → magasin)
   + téléphone. Sur téléphone, seule la vidéo verticale se charge. */
export function FeaturedReel({ project }) {
  const isDesk = useIsDesk();
  return (
    <div className="kw-reel">
      <BrowserFrame url={domainOf(project.liveUrl)} className="kw-reel__browser">
        <ReelVideo
          base={project.reel.desktop}
          active={isDesk}
          width="1600"
          height="900"
          label={`Vidéo : accueil, catalogue, fiche produit et page magasin du site ${project.name}`}
        />
      </BrowserFrame>
      <PhoneFrame className="kw-reel__phone">
        <ReelVideo base={project.reel.mobile} width="720" height="1280" label={`Vidéo : le site ${project.name} sur téléphone`} />
      </PhoneFrame>
    </div>
  );
}

export function Metrics({ metrics, tone = "mat" }) {
  if (!metrics) return null;
  return (
    <div className={`kw-metrics kw-metrics--${tone}`}>
      <p className="kw-metrics__big">{metrics.headline.big}</p>
      <p className="kw-metrics__head">{metrics.headline.text}</p>
      <p className="kw-metrics__delta">{metrics.headline.delta}</p>
      <dl className="kw-metrics__row">
        {metrics.items.map((m) => (
          <div key={m.text}>
            <dt>{m.big}</dt>
            <dd>{m.text}</dd>
          </div>
        ))}
      </dl>
      <p className="kw-metrics__src">{metrics.source}</p>
    </div>
  );
}


/* LE LABO — sites d'autres devs, en vidéo scroll (ordi + téléphone), crédités.
   Pas de lien vers une étude de cas : ce ne sont pas nos projets. */
function Labo() {
  const isDesk = useIsDesk();
  if (!labo || !labo.items.length) return null;
  const a = labo.author;
  return (
    <div className="kl reveal" id="labo">
      <header className="kl__head">
        <h3 className="kl__title">
          {labo.title} <span className="k-hl">{labo.highlight}</span>
        </h3>
        <p className="kl__sub">{labo.subtitle}</p>
      </header>
      <div className="kl__grid">
        {labo.items.map((it) => (
          <article key={it.slug} className="kl__card">
            <div className="kl__media">
              <div className="kw-reel">
                <BrowserFrame url={it.url} className="kw-reel__browser">
                  <ReelVideo base={it.reel.desktop} active={isDesk} width="1600" height="900" label={`Vidéo : le site concept ${it.name} de ${a.handle}, version ordinateur`} />
                </BrowserFrame>
                <PhoneFrame className="kw-reel__phone">
                  <ReelVideo base={it.reel.mobile} width="720" height="1280" label={`Vidéo : le site concept ${it.name} de ${a.handle}, sur téléphone`} />
                </PhoneFrame>
              </div>
            </div>
            <div className="kl__txt">
              <p className="kl__badge">Projet de {a.handle} · pas réalisé par Kota</p>
              <h4 className="kl__name">{it.name}</h4>
              <p className="kl__pitch">{it.pitch}</p>
              <a className="kl__credit" href={a.url} target="_blank" rel="noopener noreferrer">
                Conçu par {a.name} ({a.handle}) ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured);
  const main = projects.filter((p) => p.home === "main" && !p.featured);
  const more = projects.filter((p) => p.home === "more");

  return (
    <section id="realisations" className="relative mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
      <header className="reveal mb-10 max-w-5xl lg:mb-14">
        <h2 className="k-h2">
          {work.title} <span className="k-hl">{work.highlight}</span>
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-taupe">{work.subtitle}</p>
      </header>

      {featured && (
        <article className="kw-feat mat reveal">
          <div className="kw-feat__media">
            <FeaturedReel project={featured} />
          </div>
          <div className="kw-feat__txt">
            <p className="kw-feat__meta">
              {featured.metaLine || featured.sector}
            </p>
            <h3 className="kw-feat__name">{featured.name}</h3>
            <GoogleResult tone="mat" />
            <p className="kw-feat__ctx">{featured.context}</p>
            <div className="kw-feat__ctas">
              <Link to={`/projets/${featured.slug}`} className="btn-3d group inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
                Lire l'étude de cas
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-xl" aria-hidden="true"></iconify-icon>
              </Link>
              <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="kw-feat__live">
                {domainOf(featured.liveUrl)} ↗
              </a>
            </div>
          </div>
        </article>
      )}

      <div className="kw-grid reveal-stagger">
        {main.map((p) => (
          <Link key={p.slug} to={`/projets/${p.slug}`} className="kw-card group" aria-label={`Étude de cas : ${p.name}`}>
            <DeviceShot project={p} />
            <div className="kw-card__txt">
              <p className="kw-card__win">{p.win}</p>
              <h3 className="kw-card__name">{p.name}</h3>
              <p className="kw-card__sector">{p.sector}</p>
              <span className="kw-card__more">
                {work.cardCta}
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-lg" aria-hidden="true"></iconify-icon>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {more.map((p) => (
        <Link key={p.slug} to={`/projets/${p.slug}`} className="kw-more reveal group" aria-label={`Projet en cours : ${p.name}`}>
          <span className={`k-status k-status--${p.status}`}>{STATUS_LABEL[p.status]}</span>
          <span className="kw-more__name">{p.name}</span>
          <span className="kw-more__pitch">{p.pitch}</span>
          <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance ml-auto shrink-0 text-xl" aria-hidden="true"></iconify-icon>
        </Link>
      ))}

      <Labo />
    </section>
  );
}
