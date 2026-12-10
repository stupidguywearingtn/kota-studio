import { tcResult } from "../data/content";

/* Résultat Tel & Cash, non financier : 1er sur Google à Angers.
   Remplace l'ancien panneau de ventes (retiré le 10/12/2026 : aucun chiffre
   d'affaires client sur le site). tone = "mat" (fond vert) ou "paper". */
export default function GoogleResult({ tone = "mat" }) {
  const r = tcResult;
  return (
    <div className={`ks ks--${tone}`}>
      <p className="ks__big">{r.big}</p>
      <p className="ks__label">{r.label}</p>
      <ul className={`kg__list ks__queries ks__queries--${tone}`}>
        {r.queries.map((q) => (
          <li key={q}>« {q} »</li>
        ))}
      </ul>
      <p className="ks__src">{r.source}</p>
    </div>
  );
}
