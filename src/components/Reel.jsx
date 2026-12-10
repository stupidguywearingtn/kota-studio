import { useEffect, useRef, useState } from "react";

/* REEL — vidéo muette en boucle, générée image par image à partir de
   captures pleine page des sites clients (aucune zone vide, voir
   livrables/site-v2/direction.md). Chaque reel enchaîne N « tranches »
   de `seg` secondes : useReelIndex() renvoie la tranche affichée, pour
   synchroniser un texte (mot du titre, adresse du site, page en cours).

   Chargement : rien n'est téléchargé tant que la vidéo n'approche pas
   de l'écran (sources injectées à la demande) ; le poster s'affiche tout
   de suite. Mouvement réduit / économie de données : poster seul. */

export function prefersStill() {
  if (typeof window === "undefined") return true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const save = navigator.connection && navigator.connection.saveData;
  return reduce || !!save;
}

/* Lit currentTime à chaque image (rAF) tant que la vidéo joue : le texte
   change pile au moment du fondu entre deux sites. `lead` = avance en
   secondes (le fondu dure ~0,4 s en fin de tranche). */
export function useReelIndex(videoRef, { seg, count, lead = 0.25 }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !count) return;
    let raf = 0;
    let last = -1;
    const tick = () => {
      const i = Math.floor((v.currentTime + lead) / seg) % count;
      if (i !== last) {
        last = i;
        setIdx(i);
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => cancelAnimationFrame(raf);
    v.addEventListener("playing", start);
    v.addEventListener("pause", stop);
    if (!v.paused) start();
    return () => {
      stop();
      v.removeEventListener("playing", start);
      v.removeEventListener("pause", stop);
    };
  }, [videoRef, seg, count, lead]);
  return idx;
}

/* <ReelVideo base="/work/video/hero-d" /> -> base.webm / base.mp4 / base-poster.webp
   `active` = false : la vidéo n'est jamais chargée (ex. version ordinateur
   sur téléphone). `onReady(video)` est appelé quand la lecture démarre. */
export function ReelVideo({ base, label, active = true, className = "", videoRef, eager = false, width, height }) {
  const local = useRef(null);
  const ref = videoRef || local;

  useEffect(() => {
    const v = ref.current;
    if (!v || !active || prefersStill()) return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      [
        [`${base}.webm`, "video/webm"],
        [`${base}.mp4`, "video/mp4"],
      ].forEach(([src, type]) => {
        const s = document.createElement("source");
        s.src = src;
        s.type = type;
        v.appendChild(s);
      });
      v.load();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          v.play().catch(() => {});
        } else if (loaded) v.pause();
      },
      { rootMargin: eager ? "400px" : "150px" }
    );
    // Hero : on laisse d'abord la page s'afficher (titre, poster), puis on charge.
    const begin = () => io.observe(v);
    let t;
    if (eager && document.readyState !== "complete") {
      const onLoad = () => (t = setTimeout(begin, 150));
      window.addEventListener("load", onLoad, { once: true });
      return () => {
        window.removeEventListener("load", onLoad);
        clearTimeout(t);
        io.disconnect();
      };
    }
    begin();
    return () => io.disconnect();
  }, [base, active, eager, ref]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={`${base}-poster.webp`}
      aria-label={label}
      width={width}
      height={height}
    />
  );
}

/* Fenêtre de navigateur « atelier » : bord encre, ombre dure, adresse du
   site en direct (elle change avec la vidéo). */
export function BrowserFrame({ url, children, className = "", tone = "paper" }) {
  return (
    <div className={`kb-browser kb-browser--${tone} ${className}`}>
      <div className="kb-browser__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="kb-browser__url">
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
            <path d="M3.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5M2.5 5.5h7v5h-7z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span className="kb-browser__u">{url}</span>
        </span>
      </div>
      <div className="kb-browser__screen">{children}</div>
    </div>
  );
}

/* Téléphone : bord épais, coins arrondis, écran 9:16. */
export function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`kb-phone ${className}`}>
      <div className="kb-phone__screen">{children}</div>
      <span className="kb-phone__pill" aria-hidden="true" />
    </div>
  );
}
