import { useEffect, useRef } from "react";
import devices from "../data/devices.json";
import { prefersStill } from "./Reel";

/* VRAIS APPAREILS — MacBook Pro + iPhone 16 Pro (photo détourée du héros,
   écrans transparents) avec la vidéo d'un site dans chaque écran.
   Même calage que DeviceStage (coins dans data/devices.json), mais avec
   de simples fichiers .mp4 + poster : utilisé pour chaque projet de la
   vitrine 3D. Les vidéos ne se chargent qu'à l'approche de l'écran et se
   mettent en pause hors écran. variant="phone" : iPhone seul. */

function useLazyVideos(rootRef, enabled) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enabled || prefersStill()) return;
    const vids = [...root.querySelectorAll("video[data-src]")];
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            loaded = true;
            vids.forEach((v) => {
              v.src = v.dataset.src;
              v.load();
            });
          }
          vids.forEach((v) => v.play().catch(() => {}));
        } else if (loaded) vids.forEach((v) => v.pause());
      },
      { rootMargin: "250px" }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [rootRef, enabled]);
}

function Screen({ s, W, H, src, poster, label, children }) {
  const [tl, , br] = s.quad;
  const m = `url(${s.mask})`;
  return (
    <div
      className="kd__screen"
      style={{
        left: `${(tl[0] / W) * 100}%`,
        top: `${(tl[1] / H) * 100}%`,
        width: `${((br[0] - tl[0]) / W) * 100}%`,
        height: `${((br[1] - tl[1]) / H) * 100}%`,
        WebkitMaskImage: m,
        maskImage: m,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
      }}
    >
      {children ? (
        <div className="kd__ui">{children}</div>
      ) : src ? (
        <video data-src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
      ) : (
        poster && <img src={poster} alt="" loading="lazy" decoding="async" />
      )}
      <i className="kd__glass" aria-hidden="true" />
    </div>
  );
}

export default function DeviceDuo({ media = {}, name = "", variant = "duo", className = "", live = true, laptop, phone }) {
  const ref = useRef(null);
  useLazyVideos(ref, live);
  const solo = variant === "phone";
  const v = solo ? devices.mobile : devices;
  const W = v.width;
  const H = v.height;
  const stem = v.src.replace(/\.webp$/, "");
  return (
    <div ref={ref} className={`kd kd-duo kd-duo--${variant} ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      {!solo && (laptop || media.d || media.dPoster) && (
        <Screen s={v.screens.laptop} W={W} H={H} src={live ? media.d : null} poster={media.dPoster} label={`Vidéo : le site ${name} sur ordinateur`}>
          {laptop}
        </Screen>
      )}
      {(phone || media.m || media.mPoster) && (
        <Screen s={v.screens.phone} W={W} H={H} src={live ? media.m : null} poster={media.mPoster} label={`Vidéo : le site ${name} sur téléphone`}>
          {phone}
        </Screen>
      )}
      <img
        src={`${stem}.webp`}
        srcSet={`${stem}.webp ${Math.round(W / 2)}w, ${stem}@2x.webp ${W}w`}
        sizes="(min-width:1024px) 40vw, 90vw"
        width={W}
        height={H}
        alt=""
        className="kd__devices"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
