import { useRef } from "react";
import { whatWeDo } from "../data/content";
import Button from "./Button";
import { ReelVideo, BrowserFrame, PhoneFrame, useReelIndex } from "./Reel";

/* SECTION — CE QU'ON FAIT (« 2 formules, 0 template »)
   Refonte v2 : chaque formule montre un VRAI site client qui défile.
   - Landing page : imperiumhortis.com sur téléphone, de haut en bas.
   - Site sur-mesure : 4 pages de markusimmobilier.fr ; l'adresse et
     l'onglet actif suivent la vidéo. */

function SiteVisual({ card }) {
  const ref = useRef(null);
  const { pages, seg, base } = card.reel;
  const i = useReelIndex(ref, { seg, count: pages.length, lead: 0.2 });
  return (
    <div className="kf__visual kf__visual--mat">
      <BrowserFrame url={pages[i].url} className="kf__browser">
        <ReelVideo base={base} videoRef={ref} width="1600" height="900" label="Vidéo : quatre pages du site Markus Immobilier" />
      </BrowserFrame>
      <ol className="kf__tabs" aria-label="Pages montrées">
        {pages.map((p, n) => (
          <li key={p.tab} className={n === i ? "is-on" : ""}>
            {p.tab}
          </li>
        ))}
      </ol>
    </div>
  );
}

function LandingVisual({ card }) {
  return (
    <div className="kf__visual kf__visual--paper">
      <PhoneFrame className="kf__phone kb-phone--onpaper">
        <ReelVideo base={card.reel.base} width="720" height="1280" label="Vidéo : la page d'accueil d'Imperium Hortis sur téléphone, de haut en bas" />
      </PhoneFrame>
      <span className="kf__note hand" aria-hidden="true">
        {card.note}
        <svg viewBox="0 0 60 40" width="60" height="40" aria-hidden="true">
          <path d="M4 6c18 2 34 10 44 26m0 0l-2-10m2 10l-9-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

export default function WhatWeDo() {
  return (
    <section id="ce-quon-fait" className="relative mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-28">
      <header className="reveal max-w-5xl">
        <h2 className="k-h2">
          {whatWeDo.title} <span className="k-hl">{whatWeDo.highlight}</span>
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-taupe">{whatWeDo.subtitle}</p>
      </header>

      <div className="kf mt-12 lg:mt-16">
        {whatWeDo.cards.map((c) => {
          const dark = c.theme === "mat";
          return (
            <article key={c.key} className={`kf__card reveal ${dark ? "kf__card--mat" : "kf__card--paper"}`}>
              {dark ? <SiteVisual card={c} /> : <LandingVisual card={c} />}

              <div className="kf__body">
                <div className="kf__head">
                  <h3 className="kf__title">{c.title}</h3>
                  <span className="kf__price">{c.price}</span>
                </div>
                <p className="kf__text">{c.text}</p>
                <ul className="kf__points">
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="kf__cta">
                  <Button href={c.cta.href} variant={dark ? "primary" : "secondary"}>
                    {c.cta.label}
                  </Button>
                </div>
                <p className="kf__caption">{c.caption}</p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="reveal mt-10 text-center font-hand text-[24px] text-encre/80">
        Pas sûr de la formule ? On vous conseille pendant l'appel, c'est gratuit.
      </p>
    </section>
  );
}
