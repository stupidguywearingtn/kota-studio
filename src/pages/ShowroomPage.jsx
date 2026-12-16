import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import DeviceDuo from "../components/DeviceDuo";
import concepts from "../data/concepts.json";

/* PAGE /showroom — « tous les sites 3D » (TACHE-006).
   Concepts Kota Studio construits à partir de code source sous licence libre,
   rebrandés en français et déployés. Une seule source de données :
   src/data/concepts.json (ajouter une entrée = ajouter une carte).
   Page en aperçu : noindex, absente du sitemap et non reliée à l'accueil
   tant que Yanis ne l'a pas validée. */

const FILTERS = [
  { key: "all", label: "Tous" },
  { key: "auto", label: "Auto" },
  { key: "luxe", label: "Luxe" },
  { key: "immobilier", label: "Immobilier" },
  { key: "architecte", label: "Architecte & construction" },
  { key: "hotel", label: "Hôtel" },
  { key: "restaurant", label: "Resto & boissons" },
  { key: "beaute", label: "Beauté" },
  { key: "ecommerce", label: "E-commerce" },
];

const items = concepts.items;
const liveItems = items.filter((i) => i.status === "live" && i.live);
const soonItems = items.filter((i) => !(i.status === "live" && i.live));

function Credits({ item }) {
  const a = item.attributions || [];
  if (!item.source && !a.length) return null;
  return (
    <span className="ksr-credits">
      {item.source && <>Code d'origine : {item.source.repo} ({item.source.license})</>}
      {a.map((t) => <span key={t} className="block">{t}</span>)}
    </span>
  );
}

function ConceptCard({ item }) {
  return (
    <article className="kw-card ks3-card ksr-card">
      <a href={item.live} target="_blank" rel="noopener noreferrer" className="ks3-card__media" aria-label={`Ouvrir le site ${item.name}`}>
        <DeviceDuo media={item.media || {}} name={item.name} />
      </a>
      <span className="kw-card__txt">
        <span className="kl-badge kl-badge--kota kl-badge--paper">Concept Kota Studio</span>
        <span className="kw-card__name">{item.name}</span>
        <span className="kw-card__sector">{item.metier}</span>
        <span className="ksr-benefit">{item.benefit}</span>
        <span className="ksr-ctas">
          <a href={item.live} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex items-center justify-center gap-2 rounded-xl bg-hi px-5 py-3 text-[15px] font-semibold text-encre">
            Voir le site
            <iconify-icon icon="solar:arrow-right-up-linear" class="text-lg" aria-hidden="true"></iconify-icon>
          </a>
          <a href="/#contact" className="kl-back text-[15px]">Le même pour mon métier</a>
        </span>
        <Credits item={item} />
      </span>
    </article>
  );
}

function SoonCard({ item }) {
  return (
    <li className="ksr-soon">
      <span className="ksr-soon__metier">{item.metier}</span>
      <span className="ksr-soon__name">{item.name}</span>
      <span className="ksr-soon__benefit">{item.benefit}</span>
      <span className="ksr-soon__tag">Mise en ligne en cours</span>
    </li>
  );
}

export default function ShowroomPage() {
  const [tab, setTab] = useState("all");
  useEffect(() => {
    const prev = document.title;
    document.title = "Showroom : tous nos sites 3D par métier | Kota Studio";
    let robots = document.querySelector('meta[name="robots"]');
    const created = !robots;
    if (created) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    const prevRobots = robots.content;
    robots.content = "noindex, follow";
    return () => {
      document.title = prev;
      if (created) robots.remove();
      else robots.content = prevRobots;
    };
  }, []);

  const tabs = FILTERS.filter((f) => f.key === "all" || items.some((i) => i.filter === f.key));
  const count = (k) => (k === "all" ? items.length : items.filter((i) => i.filter === k).length);
  const live = useMemo(() => (tab === "all" ? liveItems : liveItems.filter((i) => i.filter === tab)), [tab]);
  const soon = useMemo(() => (tab === "all" ? soonItems : soonItems.filter((i) => i.filter === tab)), [tab]);

  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main className="mx-auto max-w-[1360px] px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        <p className="mb-6"><Link to="/#sites-3d" className="kl-back">← Retour à l'accueil</Link></p>
        <span className="tag-label inline-block">Showroom Kota</span>
        <h1 className="k-h2 mt-6">Un site 3D <span className="k-hl">pour chaque métier.</span></h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-taupe">
          Des concepts imaginés par Kota Studio, métier par métier : concession, parfumerie, architecte, hôtel, institut… Chaque site est en ligne, ouvre-le et scrolle comme un client.
        </p>

        <div className="kl-tabs" role="tablist" aria-label="Filtrer par métier">
          {tabs.map((f) => (
            <button key={f.key} type="button" role="tab" aria-selected={tab === f.key} className="kl-tab" onClick={() => setTab(f.key)}>
              {f.label}
              <span>{count(f.key)}</span>
            </button>
          ))}
        </div>

        {live.length > 0 && (
          <div className="kw-grid ks3-grid">
            {live.map((it) => <ConceptCard key={it.id} item={it} />)}
          </div>
        )}

        {soon.length > 0 && (
          <section className={live.length ? "mt-20" : "mt-2"}>
            <h2 className="ksr-h3">{live.length ? "Bientôt en ligne" : "Les premiers concepts arrivent"}</h2>
            <ul className="ksr-soon-grid">
              {soon.map((it) => <SoonCard key={it.id} item={it} />)}
            </ul>
          </section>
        )}

        <aside className="ksr-final mat">
          <h2 className="ksr-final__t">Ton métier n'est pas encore là ?</h2>
          <p className="ksr-final__p">Dis-nous ce que tu fais. On imagine le prochain site pour ton métier.</p>
          <a href="/#contact" className="btn-3d inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
            C'est quoi ton métier ?
            <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-xl" aria-hidden="true"></iconify-icon>
          </a>
        </aside>
        <p className="ksr-legal">
          Concepts Kota Studio : marques et données fictives, aucun de ces sites ne représente un client réel. Code d'origine sous licence libre, crédité sur chaque carte.
        </p>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
