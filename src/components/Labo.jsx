import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import showcase from "../data/showcase.json";
import { BrowserFrame, PhoneFrame, prefersStill } from "./Reel";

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

function Badge({ item }) {
  return <span className={`kl-badge kl-badge--${item.origin}`}>{item.credit.label}</span>;
}

export function LaboCard({ item, onOpen }) {
  return (
    <button type="button" className="kl-card group" onClick={() => onOpen(item)} aria-label={`Voir ${item.name} en grand`}>
      <BrowserFrame url={item.live ? item.live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : item.name.toLowerCase()} tone="paper">
        <LaboVideo src={item.media.d} poster={item.media.dPoster} label={`Vidéo : défilement du site ${item.name}`} />
      </BrowserFrame>
      <span className="kl-card__txt">
        <Badge item={item} />
        <span className="kl-card__name">{item.name}</span>
        <span className="kl-card__sector">{item.sector}</span>
        <span className="kl-card__credit">{item.credit.text}</span>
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
      <div className="kl-modal__box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="kl-modal__close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="kl-modal__media">
          <BrowserFrame url={item.live ? item.live.replace(/^https?:\/\/(www\.)?/, "") : item.name.toLowerCase()} className="kl-modal__browser">
            <video src={item.media.d} poster={item.media.dPoster} muted loop playsInline autoPlay />
          </BrowserFrame>
          {item.media.m && (
            <PhoneFrame className="kl-modal__phone">
              <video src={item.media.m} poster={item.media.mPoster} muted loop playsInline autoPlay />
            </PhoneFrame>
          )}
        </div>
        <div className="kl-modal__txt">
          <Badge item={item} />
          <h3 className="kl-modal__name">{item.name}</h3>
          <p className="kl-modal__sector">{item.sector}</p>
          {item.effects?.length > 0 && (
            <ul className="kl-modal__fx">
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
        </div>
      </div>
    </div>
  );
}

export function LaboGrid({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="kl-grid">
        {items.map((it) => <LaboCard key={it.id} item={it} onOpen={setOpen} />)}
      </div>
      <LaboModal item={open} onClose={() => setOpen(null)} />
    </>
  );
}

export default function Labo() {
  const [all, setAll] = useState(false);
  const top = all ? laboItems : laboItems.filter((p) => p.featured);
  return (
    <section id="sites-3d" className="relative mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
      <header className="reveal mb-10 max-w-5xl lg:mb-14">
        <h2 className="k-h2">
          Sites 3D <span className="k-hl">et effets waouh.</span>
        </h2>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-taupe">
          Des sites qui bougent au scroll : 3D, vidéo, transitions. Chaque vidéo est filmée en vrai, à la molette. L'origine de chaque projet est indiquée.
        </p>
      </header>
      <LaboGrid items={top} />
      <div className="mt-12 flex justify-center">
        {all ? (
          <Link to="/projets-3d" className="kl-back">Voir la page avec les filtres par origine →</Link>
        ) : (
          <button type="button" onClick={() => setAll(true)} className="btn-3d group inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
            Voir tous les projets ({laboItems.length})
            <iconify-icon icon="solar:alt-arrow-down-linear" class="text-xl" aria-hidden="true"></iconify-icon>
          </button>
        )}
      </div>
    </section>
  );
}
