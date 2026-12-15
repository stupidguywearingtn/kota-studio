import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import showcase from "../data/showcase.json";
import { prefersStill } from "./Reel";
import DeviceDuo from "./DeviceDuo";

/* SECTION — SITES 3D & EFFETS (accueil) + page /projets-3d.
   Données : src/data/showcase.json, générées par scripts/labo/make-showcase.py
   à partir de la galerie /prive (champs publics seulement). Chaque projet
   affiche son origine (Kota Studio, Gen Z Web Developer, Wow Sites Club).
   Vidéos filmées en vrai défilement molette ; chargées seulement près de l'écran. */

export const laboItems = showcase.items;

export const ORIGINS = [
  { key: "all", label: "Tous" },
  { key: "genz", label: "Gen Z Web Developer" },
  { key: "kota", label: "Kota Studio" },
  { key: "wsc", label: "Wow Sites Club" },
];

export function LaboVideo({ src, poster, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || prefersStill()) return;
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            loaded = true;
            v.src = src;
            v.load();
          }
          v.play().catch(() => {});
        } else if (loaded) v.pause();
      },
      { rootMargin: "200px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload="none" poster={poster} aria-label={label} />
  );
}

function Badge({ item, tone = "paper" }) {
  return <span className={`kl-badge kl-badge--${item.origin} kl-badge--${tone}`}>{item.credit.label}</span>;
}

/* Carte d'un projet : vrais appareils (MacBook + iPhone) sur papier,
   même gabarit que les cartes « Résultats clients ». */
export function LaboCard({ item, onOpen }) {
  return (
    <button type="button" className="kw-card ks3-card group" onClick={() => onOpen(item)} aria-label={`Voir ${item.name} en grand`}>
      <span className="ks3-card__media">
        <DeviceDuo media={item.media} name={item.name} />
      </span>
      <span className="kw-card__txt">
        <Badge item={item} />
        <span className="kw-card__name">{item.name}</span>
        <span className="kw-card__sector">{item.sector}</span>
        <span className="kl-card__credit">{item.credit.text}</span>
        <span className="kw-card__more">
          Voir en grand
          <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-lg" aria-hidden="true"></iconify-icon>
        </span>
      </span>
    </button>
  );
}

export function LaboModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.documentElement.classList.add("kl-lock");
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.classList.remove("kl-lock");
    };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="kl-modal" role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose} data-lenis-prevent>
      <div className="kl-modal__box mat" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="kl-modal__close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="kl-modal__media">
          <DeviceDuo key={item.id} media={item.media} name={item.name} />
        </div>
        <div className="kl-modal__txt">
          <Badge item={item} tone="mat" />
          <h3 className="kl-modal__name">{item.name}</h3>
          <p className="kl-modal__sector">{item.sector}</p>
          {item.effects?.length > 0 && (
            <ul className="kg__list">
              {item.effects.map((f) => <li key={f}>{f}</li>)}
            </ul>
          )}
          <p className="kl-modal__credit">
            {item.credit.url ? (
              <a href={item.credit.url} target="_blank" rel="noopener noreferrer">{item.credit.text} ↗</a>
            ) : (
              item.credit.text
            )}
          </p>
          {item.live && (
            <a className="kl-modal__live" href={item.live} target="_blank" rel="noopener noreferrer">Voir le site en ligne ↗</a>
          )}
          <a href="/#contact" onClick={onClose} className="btn-3d mt-2 inline-flex items-center justify-center gap-2.5 self-start rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
            Je veux un site comme ça
          </a>
        </div>
      </div>
    </div>
  );
}

export function LaboGrid({ items, onOpen }) {
  const [open, setOpen] = useState(null);
  const handle = onOpen || setOpen;
  return (
    <>
      <div className="kw-grid ks3-grid">
        {items.map((it) => <LaboCard key={it.id} item={it} onOpen={handle} />)}
      </div>
      {!onOpen && <LaboModal item={open} onClose={() => setOpen(null)} />}
    </>
  );
}

/* SECTION ACCUEIL — même modèle que « Résultats clients » : un projet en
   grand sur fond vert (vrais appareils + effets), 3 cartes, puis « Voir
   plus » qui déplie tous les autres projets au même format. */
export default function Labo() {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const favs = laboItems.filter((p) => p.featured);
  const rest = laboItems.filter((p) => !p.featured);
  const [feat, ...others] = favs;
  const three = others.slice(0, 3);
  const more = [...others.slice(3), ...rest];
  return (
    <section id="sites-3d" className="relative mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
      <header className="reveal mb-10 max-w-5xl lg:mb-14">
        <h2 className="k-h2">
          Sites 3D <span className="k-hl">et effets waouh.</span>
        </h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-taupe">
          Des sites qui bougent au scroll : 3D, vidéo, transitions. Chaque vidéo est filmée en vrai, ordinateur et téléphone. L'origine de chaque projet est indiquée.
        </p>
      </header>

      {feat && (
        <article className="kw-feat ks3-feat mat reveal">
          <div className="kw-feat__media">
            <DeviceDuo media={feat.media} name={feat.name} />
          </div>
          <div className="kw-feat__txt">
            <p className="kw-feat__meta">{feat.sector} · {feat.tech?.join(" + ")}</p>
            <h3 className="kw-feat__name">{feat.name}</h3>
            {feat.effects?.length > 0 && (
              <ul className="kg__list ks3-fx">
                {feat.effects.map((f) => <li key={f}>{f}</li>)}
              </ul>
            )}
            <p className="kw-feat__ctx">
              {feat.credit.url ? (
                <a href={feat.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{feat.credit.text} ↗</a>
              ) : (
                feat.credit.text
              )}
            </p>
            <div className="kw-feat__ctas">
              <a href="#contact" className="btn-3d group inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
                Je veux un site comme ça
                <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-xl" aria-hidden="true"></iconify-icon>
              </a>
              <button type="button" onClick={() => setOpen(feat)} className="kw-feat__live">Voir en grand ↗</button>
            </div>
          </div>
        </article>
      )}

      <LaboGrid items={all ? [...three, ...more] : three} onOpen={setOpen} />

      <div className="mt-12 flex justify-center">
        {all ? (
          <Link to="/projets-3d" className="kl-back">Voir la page avec les filtres par origine →</Link>
        ) : (
          <button type="button" onClick={() => setAll(true)} className="btn-3d group inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
            Voir plus ({more.length} autres projets)
            <iconify-icon icon="solar:alt-arrow-down-linear" class="text-xl" aria-hidden="true"></iconify-icon>
          </button>
        )}
      </div>
      <LaboModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
