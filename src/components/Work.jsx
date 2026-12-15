import { Link } from "react-router-dom";
import { work, projects, STATUS_LABEL } from "../data/content";
import DeviceDuo from "./DeviceDuo";
import GoogleResult from "./GoogleResult";

/* SECTION — NOS RÉALISATIONS (id="realisations")
   Refonte v2 : Tel & Cash en grand (résultat Google + vidéo réelle
   du site), puis 3 projets choisis pour leur rendu, puis le projet en
   cours. Mieux vaut 4 sites superbes que 8 moyens. */

export const domainOf = (url) => (url ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "");

/* Vrais appareils (MacBook Pro + iPhone 16 Pro) avec les captures du site. */
export function DeviceShot({ project }) {
  const { desktop, cover, mobile, name } = project;
  const src = desktop || cover;
  if (!src) return null;
  return (
    <div className="kw-shot kw-shot--duo">
      <DeviceDuo live={false} name={name} media={{ d: null, dPoster: src, m: null, mPoster: mobile || src }} />
    </div>
  );
}

/* Vidéo réelle du site dans les vrais appareils. */
export function FeaturedReel({ project }) {
  const { desktop } = project.reel;
  const mobile = project.reel.duoMobile || project.reel.mobile;
  return (
    <div className="kw-reel kw-reel--duo">
      <DeviceDuo
        name={project.name}
        media={{ d: `${desktop}.mp4`, dPoster: `${desktop}-poster.webp`, m: `${mobile}.mp4`, mPoster: `${mobile}-poster.webp` }}
      />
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
    </section>
  );
}
