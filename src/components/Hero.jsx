import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { hero } from "../data/content";
import Button from "./Button";
import { ReelVideo, BrowserFrame, PhoneFrame, useReelIndex } from "./Reel";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* HERO v2 — « la preuve d'abord ».
   Le mot surligné du titre, l'adresse affichée dans le navigateur et le
   résultat mis en avant changent ENSEMBLE, au rythme de la vidéo des
   vrais sites clients (voir content.js > hero.slides).
   Mobile : titre, phrase, bouton, puis le téléphone qui joue la vidéo
   verticale, au-dessus de la ligne de flottaison. */
export default function Hero() {
  const { slides, reel } = hero;
  const [isDesk, setIsDesk] = useState(false);
  const laptopRef = useRef(null);
  const phoneRef = useRef(null);
  const master = isDesk ? laptopRef : phoneRef;
  const idx = useReelIndex(master, { seg: reel.seg, count: slides.length });
  const s = slides[idx];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setIsDesk(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* Ordinateur : le téléphone suit l'écran principal (même montage). */
  useEffect(() => {
    if (!isDesk) return;
    const a = laptopRef.current;
    const b = phoneRef.current;
    if (!a || !b || a.paused) return;
    if (Math.abs(a.currentTime - b.currentTime) > 0.2) b.currentTime = a.currentTime;
    if (b.paused) b.play().catch(() => {});
  }, [idx, isDesk]);

  /* Bloc jaune : sa largeur épouse le mot affiché (mesurée, police chargée). */
  const cardRef = useRef(null);
  const wordRefs = useRef([]);
  const [widths, setWidths] = useState(null);
  useIso(() => {
    const measure = () => {
      const w = wordRefs.current.map((el) => (el ? Math.ceil(el.scrollWidth) : 0));
      if (w.every(Boolean)) setWidths(w);
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    let t;
    const onR = () => {
      clearTimeout(t);
      t = setTimeout(measure, 120);
    };
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  const [prev, setPrev] = useState(-1);
  const lastIdx = useRef(0);
  useEffect(() => {
    if (idx !== lastIdx.current) {
      setPrev(lastIdx.current);
      lastIdx.current = idx;
    }
  }, [idx]);

  return (
    <section id="top" className="kh mat relative overflow-hidden">
      <div className="kh__grid relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* ---------- Texte ---------- */}
        <div className="kh__copy">
          <p className="kh__where">{hero.badge}</p>

          <h1 className="kh__title">
            <span className="sr-only">
              {hero.titleBefore} {slides.map((x) => x.word).join(", ")}
            </span>
            <span className="kh__l1" aria-hidden="true">
              {hero.titleBefore}
            </span>
            <span className="kh__rotor" aria-hidden="true">
              <span
                ref={cardRef}
                className="kh__card"
                style={widths ? { width: `calc(${widths[idx]}px + var(--kh-padx) * 2)` } : undefined}
              >
                {slides.map((x, i) => (
                  <span
                    key={x.word}
                    ref={(el) => (wordRefs.current[i] = el)}
                    className={`kh__word ${i === idx ? "is-on" : i === prev ? "is-out" : ""}`}
                  >
                    {x.word}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="kh__sub">{hero.subtitle}</p>

          <div className="kh__ctas">
            <Button href={hero.primaryCta.href} variant="primary" className="hero-cta">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="light" className="hero-cta kh__cta2">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className="kh__facts">
            {hero.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        {/* ---------- Vrais sites, en marche ---------- */}
        <div className="kh__stage">
          <BrowserFrame url={s.site} className="kh__laptop" tone="paper">
            <ReelVideo
              base={reel.desktop}
              videoRef={laptopRef}
              active={isDesk}
              eager
              width="1600"
              height="900"
              label="Vidéo : défilement des sites Tel & Cash, Markus Immobilier et HCE BTP, version ordinateur"
            />
          </BrowserFrame>

          <PhoneFrame className="kh__phone">
            <ReelVideo
              base={reel.mobile}
              videoRef={phoneRef}
              eager
              width="720"
              height="1280"
              label="Vidéo : les mêmes sites sur téléphone"
            />
          </PhoneFrame>

          <p className="kh__ticket" aria-live="polite">
            <span className="kh__ticket-url">{s.site}</span>
            <span className="kh__ticket-kind">{s.kind}</span>
          </p>

          <span className="kh__note hand" aria-hidden="true">
            vrais sites clients, en ligne
          </span>
        </div>
      </div>

      {/* ---------- La preuve : un résultat par site ---------- */}
      <div className="kh__proofs relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        <ol className="kh__proofgrid">
          {slides.map((x, i) => (
            <li key={x.site} className={`kh__proof ${i === idx ? "is-on" : ""}`}>
              <Link to={x.href} className="kh__prooflink">
                <span className="kh__big">{x.big}</span>
                <span className="kh__ptext">{x.text}</span>
                <span className="kh__psrc">{x.source}</span>
                {i === idx && <i key={`bar-${idx}`} className="kh__pbar" style={{ animationDuration: `${reel.seg}s` }} aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
