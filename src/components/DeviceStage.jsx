import { useEffect, useRef, useState } from "react";
import devices from "../data/devices.json";
import { ReelVideo } from "./Reel";

/* Packshot photo des appareils (MacBook Pro + iPhone 16 Pro) avec les
   vidéos des sites incrustées dans les écrans.
   Calques, du bas vers le haut :
     1. image figée (appareils + posters déjà collés dans les écrans) :
        s'affiche tout de suite, sert aussi en « mouvement réduit » ;
     2. vidéos placées sur les écrans (coins lus dans data/devices.json,
        générés par scripts/device-screens.py) + reflet de vitre ;
     3. appareils détourés (écrans transparents) : leurs bords et coins
        arrondis recouvrent exactement le bord des vidéos.
   Écran de face = rectangle en %. Écran en perspective = matrix3d. */

const pad = 0; // le masque de l'écran déborde déjà de 2 px sous le cadre

function isRect(q) {
  const [tl, tr, br, bl] = q;
  return Math.abs(tl[1] - tr[1]) < 1 && Math.abs(bl[1] - br[1]) < 1 && Math.abs(tl[0] - bl[0]) < 1 && Math.abs(tr[0] - br[0]) < 1;
}

/* Homographie : rectangle (0,0,w,h) -> quadrilatère q (px), en matrix3d. */
function homography(w, h, q) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // élimination de Gauss
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k];
      b[r] -= f * b[c];
    }
  }
  const [a1, a2, a3, b1, b2, b3, c1, c2] = b.map((v, i) => v / A[i][i]);
  return `matrix3d(${a1},${b1},0,${c1},${a2},${b2},0,${c2},0,0,1,0,${a3},${b3},0,1)`;
}

function Screen({ quad, mask, W, H, children }) {
  const ref = useRef(null);
  const rect = isRect(quad);
  const [tf, setTf] = useState(null);

  useEffect(() => {
    if (rect) return;
    const el = ref.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const s = e.contentRect.width / W;
      const q = quad.map(([x, y]) => [x * s, y * s]);
      setTf({ w: 1000, h: 1000, m: homography(1000, 1000, q) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [rect, quad, W]);

  let style;
  if (rect) {
    const [tl, , br] = quad;
    style = {
      left: `${(tl[0] / W - pad) * 100}%`,
      top: `${(tl[1] / H - pad) * 100}%`,
      width: `${((br[0] - tl[0]) / W + 2 * pad) * 100}%`,
      height: `${((br[1] - tl[1]) / H + 2 * pad) * 100}%`,
    };
  } else {
    style = tf ? { left: 0, top: 0, width: tf.w, height: tf.h, transform: tf.m, transformOrigin: "0 0" } : { display: "none" };
  }
  if (mask) {
    // forme réelle de l'écran : coins arrondis + partie cachée par l'autre appareil
    const m = `url(${mask})`;
    style = { ...style, WebkitMaskImage: m, maskImage: m, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" };
  }
  return (
    <div ref={ref} className="kd__screen" style={style}>
      {children}
      <i className="kd__glass" aria-hidden="true" />
    </div>
  );
}

function Img({ base, w, h, alt, className, eager }) {
  // base = "/devices/x.webp" -> x.avif / x.webp en 1x et 2x
  const stem = base.replace(/\.webp$/, "");
  return (
    <picture>
      <source type="image/avif" srcSet={`${stem}.avif ${Math.round(w / 2)}w, ${stem}@2x.avif ${w}w`} sizes="(min-width:1024px) 52vw, 70vw" />
      <img
        src={`${stem}.webp`}
        srcSet={`${stem}.webp ${Math.round(w / 2)}w, ${stem}@2x.webp ${w}w`}
        sizes="(min-width:1024px) 52vw, 70vw"
        width={w}
        height={h}
        alt={alt}
        className={className}
        decoding="async"
        // « lazy » : la variante masquée (ordinateur sur téléphone et
        // inversement) n'est jamais téléchargée ; la visible part tout de suite.
        loading="lazy"
      />
    </picture>
  );
}

/* variant = "desktop" (MacBook + iPhone) | "mobile" (iPhone recadré) */
export default function DeviceStage({ variant = "desktop", reel, laptopRef, phoneRef, active = true, className = "" }) {
  const v = variant === "mobile" ? devices.mobile : devices;
  const W = v.width;
  const H = v.height;
  const { laptop, phone } = v.screens;

  return (
    <div className={`kd kd--${variant} ${className}`} style={{ aspectRatio: `${W} / ${H}` }}>
      <Img base={v.poster} w={W} h={H} className="kd__poster" alt={variant === "mobile" ? "iPhone affichant le site 3D Kilnhouse" : "MacBook et iPhone affichant le site 3D Kilnhouse"} />
      {active && (
        <div className="kd__live">
          {laptop && (
            <Screen quad={laptop.quad} mask={laptop.mask} W={W} H={H}>
              <ReelVideo base={reel.desktop} videoRef={laptopRef} eager width="1600" height="952" label="Vidéo : les sites 3D Kilnhouse, Écorce, Roselle et Matchday Arena sur ordinateur" />
            </Screen>
          )}
          {phone && (
            <Screen quad={phone.quad} mask={phone.mask} W={W} H={H}>
              <ReelVideo
                base={variant === "mobile" && v.solo && reel.phoneSolo ? reel.phoneSolo : reel.mobile}
                videoRef={phoneRef}
                eager
                width="720"
                height={variant === "mobile" && v.solo ? "1524" : "1808"}
                label="Vidéo : les sites 3D Kilnhouse, Écorce, Roselle et Matchday Arena sur téléphone"
              />
            </Screen>
          )}
          <Img base={v.src} w={W} h={H} alt="" className="kd__devices" eager />
        </div>
      )}
    </div>
  );
}
