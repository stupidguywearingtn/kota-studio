import { useEffect, useRef, useState } from "react";

/* Emplacement vidéo réutilisable (pages projet, futures vidéos du site).
   - Rien n'est téléchargé avant que la vidéo approche de l'écran (preload="none").
   - Le poster (image) s'affiche tout de suite : jamais de carte noire vide.
   - prefers-reduced-motion : poster seul + bouton lecture.
   - Muette, en boucle, sans contrôles (vidéo d'ambiance) ; ratio fixé -> 0 saut de mise en page.
   Fichiers attendus (voir plan-refonte.md, partie vidéos) :
     <base>.webm (VP9) + <base>.mp4 (H.264) + <base>-poster.webp, même ratio. */
export default function VideoSlot({ base, ratio = "16/10", label = "Vidéo", frame = true }) {
  const ref = useRef(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    if (r) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [base]);

  if (!base) return null;

  return (
    <div className={frame ? "k-video" : "relative"} style={{ aspectRatio: ratio }}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={`${base}-poster.webp`}
        aria-label={label}
        controls={reduce}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
