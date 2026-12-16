import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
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

/* Un site n'apparaît que s'il est en ligne ET qu'il a sa vidéo de scroll. */
const items = concepts.items.filter((i) => i.status === "live" && i.live && i.media?.d);

/* Vidéo du site qui défile : chargée à l'approche de l'écran, lue en boucle
   muette, mise en pause hors écran. */
function ScrollVideo({ src, poster, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) { loaded = true; v.src = src; v.load(); }
          v.play().catch(() => {});
        } else if (loaded) v.pause();
      },
      { rootMargin: "300px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} muted loop playsInline autoPlay preload="none" poster={poster} aria-label={label} />;
}

function ConceptCard({ item }) {
  return (
    <article className="kw-card ksr-card">
      <a href={item.live} target="_blank" rel="noopener noreferrer" className="ksr-media" aria-label={`Ouvrir le site ${item.name}`}>
        <ScrollVideo src={item.media.d} poster={item.media.dPoster} label={`Vidéo : le site ${item.name} qui défile`} />
        <span className="ksr-tag">Concept Kota Studio</span>
      </a>
      <span className="kw-card__txt">
        <span className="ksr-metier">{item.metier}</span>
        <span className="kw-card__name">{item.name}</span>
        <span className="ksr-benefit">{item.benefit}</span>
        <span className="ksr-ctas">
          <a href={item.live} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex items-center justify-center gap-2 rounded-xl bg-hi px-5 py-3 text-[15px] font-semibold text-encre">
            Voir le site
            <iconify-icon icon="solar:arrow-right-up-linear" class="text-lg" aria-hidden="true"></iconify-icon>
          </a>
          <a href="/#contact" className="kl-back text-[15px]">Le même pour mon métier</a>
        </span>
      </span>
    </article>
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
  const live = useMemo(() => (tab === "all" ? items : items.filter((i) => i.filter === tab)), [tab]);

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

        <div className="ksr-grid">
          {live.map((it) => <ConceptCard key={it.id} item={it} />)}
        </div>

        <aside className="ksr-final mat">
          <h2 className="ksr-final__t">Ton métier n'est pas encore là ?</h2>
          <p className="ksr-final__p">Dis-nous ce que tu fais. On imagine le prochain site pour ton métier.</p>
          <a href="/#contact" className="btn-3d inline-flex items-center justify-center gap-2.5 rounded-xl bg-hi px-6 py-3.5 text-[15px] font-semibold text-encre">
            C'est quoi ton métier ?
            <iconify-icon icon="solar:arrow-right-linear" class="arrow-advance text-xl" aria-hidden="true"></iconify-icon>
          </a>
        </aside>
        <details className="ksr-legal">
          <summary>Mentions et crédits</summary>
          <p>Concepts Kota Studio : marques et données fictives, aucun de ces sites ne représente un client réel. Chaque concept part d'un code sous licence libre, adapté par Kota Studio.</p>
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                <b>{it.name}</b> :{" "}
                {it.source ? <>code d'origine {it.source.repo} ({it.source.license}).{" "}</> : null}
                {(it.attributions || []).join(" ")}
              </li>
            ))}
          </ul>
        </details>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
