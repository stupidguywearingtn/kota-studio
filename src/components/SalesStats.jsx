import { useId, useState } from "react";
import { tcSales } from "../data/content";

/* Chiffres Tel & Cash avec sélecteur de période (30 jours / 90 jours /
   depuis le lancement). Les chiffres viennent de content.js > tcSales
   (export du back-office, 09/12/2026). */

export function PeriodTabs({ value, onChange, idBase, tone = "mat" }) {
  return (
    <div className={`ks-tabs ks-tabs--${tone}`} role="tablist" aria-label="Période">
      {tcSales.periods.map((p, i) => (
        <button
          key={p.key}
          type="button"
          role="tab"
          id={`${idBase}-tab-${p.key}`}
          aria-selected={value === i}
          aria-controls={`${idBase}-panel`}
          tabIndex={value === i ? 0 : -1}
          className={value === i ? "is-on" : ""}
          onClick={() => onChange(i)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const n = tcSales.periods.length;
              const next = (i + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
              onChange(next);
              document.getElementById(`${idBase}-tab-${tcSales.periods[next].key}`)?.focus();
            }
          }}
        >
          {p.tab}
        </button>
      ))}
    </div>
  );
}

/* Version compacte : carte de preuve du hero. */
export function HeroSales() {
  const [i, setI] = useState(0);
  const id = useId().replace(/:/g, "");
  const p = tcSales.periods[i];
  return (
    <div>
      <PeriodTabs value={i} onChange={setI} idBase={id} tone="card" />
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${p.key}`} aria-live="polite">
        <span className="kh__big">{p.amount}</span>
        <span className="kh__ptext">
          {p.label}, {p.orders} commandes
        </span>
      </div>
    </div>
  );
}

/* Version complète : réalisations (accueil) et page Tel & Cash. */
export function SalesPanel({ tone = "mat", showMonths = false, showGoogle = true }) {
  const [i, setI] = useState(0);
  const id = useId().replace(/:/g, "");
  const p = tcSales.periods[i];
  return (
    <div className={`ks ks--${tone}`}>
      <PeriodTabs value={i} onChange={setI} idBase={id} tone={tone} />
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${p.key}`} aria-live="polite" className="ks__panel">
        <p className="ks__big">{p.amount}</p>
        <p className="ks__label">{p.label}</p>
        <dl className="ks__row">
          <div>
            <dt>{p.orders}</dt>
            <dd>commandes en ligne</dd>
          </div>
          <div>
            <dt>{p.basket}</dt>
            <dd>panier moyen</dd>
          </div>
        </dl>
        <p className="ks__note">{p.note}</p>
      </div>
      {showMonths && <MonthlyBars tone={tone} />}
      <p className="ks__src">{tcSales.source}</p>
      {showGoogle && <GoogleRank tone={tone} />}
    </div>
  );
}

const fmt = (v) => `${v.toLocaleString("fr-FR").replace(/ | /g, " ")} €`;

/* Ventes en ligne par mois : barres verticales, une seule couleur,
   décembre hachuré (mois en cours). Tableau caché pour les lecteurs d'écran. */
export function MonthlyBars({ tone = "paper" }) {
  const max = Math.max(...tcSales.months.map((m) => m.v));
  return (
    <figure className={`kmb kmb--${tone}`}>
      <figcaption className="kmb__title">Ventes en ligne par mois, 2026</figcaption>
      <div className="kmb__plot" aria-hidden="true">
        {tcSales.months.map((m) => (
          <div key={m.m} className={`kmb__col ${m.partial ? "is-partial" : ""}`} title={`${m.m}${m.note ? ` (${m.note})` : ""} : ${fmt(m.v)}`}>
            <span className="kmb__val">{fmt(m.v)}</span>
            <span className="kmb__bar" style={{ height: `${(m.v / max) * 100}%` }} />
            <span className="kmb__m">
              {m.m}
              {m.partial && <em> en cours</em>}
            </span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>Ventes en ligne de Tel & Cash par mois en 2026</caption>
        <tbody>
          {tcSales.months.map((m) => (
            <tr key={m.m}>
              <th scope="row">{m.m}{m.partial ? ` (en cours, ${m.note})` : ""}</th>
              <td>{fmt(m.v)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export function GoogleRank({ tone = "mat" }) {
  const g = tcSales.google;
  return (
    <div className={`kg kg--${tone}`}>
      <p className="kg__title">
        <span className="kg__one">1er</span>
        <span>{g.title.charAt(0).toUpperCase() + g.title.slice(1)}</span>
      </p>
      <ul className="kg__list">
        {g.queries.map((q) => (
          <li key={q}>« {q} »</li>
        ))}
      </ul>
      <p className="kg__src">{g.source}</p>
    </div>
  );
}
