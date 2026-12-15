import { useEffect, useRef, useState } from "react";
import { process } from "../data/content";
import DeviceDuo from "./DeviceDuo";

const DUR = 5200; // durée d'affichage de chaque étape (ms)

/* ---------- visuels des 5 étapes (HTML/CSS, aucun asset lourd) ---------- */
/* Refonte 15/12/2026 : vrais appareils (photo MacBook + iPhone 16 Pro) et
   mini-scènes animées au rythme « Thomas » (un événement toutes les ~0,3 s).
   Les animations ne tournent que sur l'étape active (.k-scene.on). */
function useTicker(active, every, max) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    const id = setInterval(() => setN((x) => Math.min(x + 1, max)), every);
    return () => clearInterval(id);
  }, [active, every, max]);
  return n;
}

function SceneCall({ active }) {
  const sec = useTicker(active, 300, 15);
  return (
    <div className="pk pk-call">
      <DeviceDuo
        variant="phone"
        className="pk-call__phone"
        phone={
          <div className="pk-callui">
            <p className="pk-callui__top">Appel découverte</p>
            <span className="pk-callui__av">
              K.<i /><i />
            </span>
            <p className="pk-callui__name">Kota Studio</p>
            <p className="pk-callui__time">00:{String(sec).padStart(2, "0")}</p>
            <div className="pk-callui__wave" aria-hidden="true">
              {Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ animationDelay: `${(i % 5) * 0.09}s` }} />)}
            </div>
            <div className="pk-callui__btns" aria-hidden="true"><b /><b className="end" /></div>
          </div>
        }
      />
      <ul className="pk-call__notes">
        {["Votre activité", "Vos clients", "Les sites que vous aimez"].map((t, i) => (
          <li key={t} style={{ "--d": `${0.5 + i * 0.4}s` }}><span className="pk-tick" />{t}</li>
        ))}
      </ul>
      <span className="pk-call__hand hand">15 min, offert</span>
    </div>
  );
}

function SceneQuote() {
  const Row = ({ l, r, strong }) => (
    <div className={`flex items-baseline gap-2 ${strong ? "font-bold" : ""}`}>
      <span>{l}</span>
      <span className="flex-1 translate-y-[-3px] border-b-[1.5px] border-dotted border-encre/35" />
      <span>{r}</span>
    </div>
  );
  return (
    <div className="relative w-full max-w-[400px]">
      <div className="k-plan rc !gap-3 !shadow-[0_14px_26px_#0004]">
        <p className="nm">Devis · exemple</p>
        <Row l="Site sur-mesure" r="1 290 €" />
        <Row l="Options choisies" r="0 €" />
        <div className="dash" />
        <Row l="Total" r="1 290 €" strong />
        <div className="rounded-md bg-hi px-2 py-1.5">
          <Row l="Acompte 50 %" r="645 €" strong />
        </div>
        <Row l="Solde à la livraison" r="645 €" />
        <p className="text-[11.5px] opacity-70">Prix fixe. TVA non applicable, art. 293 B du CGI.</p>
      </div>
      <span className="stamp-ink pointer-events-none absolute -right-2 top-10 rotate-[-14deg] rounded-md border-[3px] border-current px-3 py-1 font-display text-[22px] font-black">
        VALIDÉ
      </span>
    </div>
  );
}

function Wire() {
  return (
    <div className="pk-wire" aria-hidden="true">
      <i className="w-nav" /><i className="w-h1" /><i className="w-h2" /><i className="w-btn" /><i className="w-img" />
    </div>
  );
}

function SceneMockup() {
  return (
    <div className="pk pk-duo pk-mock">
      <DeviceDuo
        laptop={
          <div className="pk-figma">
            <div className="pk-figma__bar"><i />Maquette · Accueil<span>100 %</span></div>
            <div className="pk-figma__side" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="pk-figma__canvas">
              <div className="pk-figma__frame">
                <Wire />
                <img src="/labo-media/ecorce-d-poster.webp" alt="" className="pk-reveal" loading="lazy" />
                <span className="pk-figma__tag">Desktop · 1440</span>
              </div>
              <span className="pk-cursor" aria-hidden="true" />
            </div>
          </div>
        }
        phone={
          <div className="pk-mphone">
            <Wire />
            <img src="/labo-media/ecorce-m-poster.webp" alt="" className="pk-reveal pk-reveal--late" loading="lazy" />
          </div>
        }
      />
      <span className="pk-bubble">« On garde ce doré, il colle à la marque »</span>
      <div className="pk-swatch" aria-hidden="true">
        {["#3B1D14", "#B8892F", "#F3EDE2", "#7A2E1F"].map((c, i) => <i key={c} style={{ background: c, "--d": `${2.9 + i * 0.12}s` }} />)}
      </div>
      <span className="pk-stamp">✓ Style validé</span>
    </div>
  );
}

const CODE = [
  ["c", "// fait main, sans template"],
  ["t", '<section class="hero">'],
  ["", '  <h1>Un rouge qui <em>reste</em></h1>'],
  ["", '  <Lipstick3D scroll="rotate" />'],
  ["", '  <a href="#shop">Découvrir</a>'],
  ["t", "</section>"],
  ["c", "// version mobile : testée ✓"],
];

function SceneCode() {
  return (
    <div className="pk pk-duo pk-code">
      <DeviceDuo
        media={{ m: "/labo-media/roselle-m.mp4", mPoster: "/labo-media/roselle-m-poster.webp" }}
        name="Roselle"
        laptop={
          <div className="pk-ide">
            <div className="pk-ide__tabs"><i />hero.jsx<i className="off" />styles.css</div>
            <div className="pk-ide__body">
              <ol className="pk-ide__code">
                {CODE.map(([k, l], i) => (
                  <li key={i} className={k} style={{ "--d": `${0.2 + i * 0.32}s`, "--n": l.length }}><span>{l}</span></li>
                ))}
              </ol>
              <div className="pk-ide__preview">
                <img src="/labo-media/roselle-d-poster.webp" alt="" loading="lazy" />
                <span>aperçu en direct</span>
              </div>
            </div>
          </div>
        }
      />
      <span className="pk-chip pk-chip--1">retour n°3 → corrigé ✓</span>
      <span className="pk-chip pk-chip--2">mobile ajusté ✓</span>
    </div>
  );
}

function SceneLive() {
  const notes = [
    ["Domaine", "votre-site.fr est branché"],
    ["Google", "sitemap reçu"],
    ["IA", "fiche d'identité publiée"],
    ["Espace admin", "vos accès sont prêts"],
  ];
  return (
    <div className="pk pk-duo pk-live">
      <DeviceDuo
        laptop={
          <div className="pk-web">
            <div className="pk-web__bar">
              <i /><i /><i />
              <span className="pk-web__url"><b className="pk-lock" /> <em>www.votre-site.fr</em></span>
            </div>
            <div className="pk-web__page">
              <img src="/labo-media/the-wok-d-poster.webp" alt="" loading="lazy" />
            </div>
          </div>
        }
        phone={
          <div className="pk-lockscreen">
            <p className="pk-lockscreen__time">14:00</p>
            <p className="pk-lockscreen__date">Jour 14</p>
            <ul>
              {notes.map(([a, b], i) => (
                <li key={a} style={{ "--d": `${1.6 + i * 0.45}s` }}><b>{a}</b>{b}</li>
              ))}
            </ul>
          </div>
        }
      />
      <span className="pk-online">● en ligne</span>
    </div>
  );
}

const SCENES = [SceneCall, SceneQuote, SceneMockup, SceneCode, SceneLive];

/* SECTION — COMMENT ÇA SE PASSE (id="process")
   Même mécanique que « How it works » du Wow Sites Club : liste des 5 étapes
   à gauche (l'étape active s'ouvre, une barre jaune se remplit), visuel de
   l'étape à droite. Avance tout seul, pause au survol, clic pour choisir. */
export default function Process() {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setTimeout(() => setCur((c) => (c + 1) % process.steps.length), DUR);
    return () => clearTimeout(id);
  }, [cur, seen, paused]);

  return (
    <section id="process" ref={ref} className="mat relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <header className="reveal max-w-5xl">
          <h2 className="k-h2">
            {process.title} <span className="k-hl">{process.highlight}</span>
          </h2>
        </header>

        <div
          className={`k-how mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] ${paused ? "paused" : ""}`}
          style={{ "--dur": `${DUR}ms` }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol>
            {process.steps.map((s, i) => (
              <li key={s.title} className={i === cur ? "on" : ""}>
                <button type="button" onClick={() => setCur(i)} aria-current={i === cur ? "step" : undefined}>
                  <em className={i === cur ? "" : "k-num-dim"}>{i + 1}</em>
                  <div>
                    <small>{s.day}</small>
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </div>
                </button>
                <div className="bar"><i key={`${cur}-${i}`} /></div>
              </li>
            ))}
          </ol>

          <div className="k-stage order-first lg:order-none" aria-live="polite">
            <span className="tape" />
            <div className="relative h-[300px] sm:h-[440px]">
              {SCENES.map((Scene, i) => (
                <div key={i} className={`k-scene ${i === cur ? "on" : ""}`} aria-hidden={i !== cur}>
                  <Scene key={i === cur ? "on" : "off"} active={i === cur && seen} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
