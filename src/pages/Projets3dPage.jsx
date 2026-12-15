import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { laboItems, ORIGINS, LaboGrid } from "../components/Labo";

/* Page « Voir tous les projets » des sites 3D (lien depuis l'accueil). */
export default function Projets3dPage() {
  const [tab, setTab] = useState("all");
  useEffect(() => {
    const prev = document.title;
    document.title = "Sites 3D et effets waouh : tous les projets | Kota Studio";
    return () => { document.title = prev; };
  }, []);
  const tabs = ORIGINS.filter((o) => o.key === "all" || laboItems.some((i) => i.origin === o.key));
  const items = useMemo(() => (tab === "all" ? laboItems : laboItems.filter((i) => i.origin === tab)), [tab]);
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main className="mx-auto max-w-[1360px] px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
        <p className="mb-6"><Link to="/#sites-3d" className="kl-back">← Retour à l'accueil</Link></p>
        <h1 className="k-h2">Tous les projets <span className="k-hl">3D.</span></h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-taupe">
          {laboItems.length} sites filmés en vrai défilement. Clique sur un projet pour le voir en grand, ordinateur et téléphone.
        </p>
        <div className="kl-tabs" role="tablist">
          {tabs.map((o) => (
            <button key={o.key} type="button" role="tab" aria-selected={tab === o.key} className="kl-tab" onClick={() => setTab(o.key)}>
              {o.label}
              <span>{o.key === "all" ? laboItems.length : laboItems.filter((i) => i.origin === o.key).length}</span>
            </button>
          ))}
        </div>
        <LaboGrid items={items} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
