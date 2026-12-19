import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Home from "./pages/Home";
import ProjectPage from "./pages/ProjectPage";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import CityPage from "./pages/CityPage";
import PricingGuidePage from "./pages/PricingGuidePage";
import ChooseAgencyGuidePage from "./pages/ChooseAgencyGuidePage";
import RefonteSignsPage from "./pages/RefonteSignsPage";
import CustomVsCmsPage from "./pages/CustomVsCmsPage";
import SitePagesGuidePage from "./pages/SitePagesGuidePage";
import DomainOwnershipPage from "./pages/DomainOwnershipPage";
import SocialVsSitePage from "./pages/SocialVsSitePage";
import AiVisibilityPage from "./pages/AiVisibilityPage";
import ArtisanSitePage from "./pages/ArtisanSitePage";
import PrepareSitePage from "./pages/PrepareSitePage";
import GoogleDelayPage from "./pages/GoogleDelayPage";
import RentOrBuyPage from "./pages/RentOrBuyPage";
import LegalNoticeGuidePage from "./pages/LegalNoticeGuidePage";
import AccessibilityGuidePage from "./pages/AccessibilityGuidePage";
import SiteTaxGuidePage from "./pages/SiteTaxGuidePage";
import WebsiteAidPage from "./pages/WebsiteAidPage";
import YanisPage from "./pages/YanisPage";
import Projets3dPage from "./pages/Projets3dPage";
import ShowroomPage from "./pages/ShowroomPage";

gsap.registerPlugin(ScrollTrigger);

/* Gère le scroll au changement de route :
   - ancre (#section) -> scroll fluide vers la cible (même après navigation)
   - sinon -> retour en haut. Puis refresh ScrollTrigger. */
function ScrollManager({ lenis }) {
  const location = useLocation();
  useEffect(() => {
    if (!lenis) return;
    if (location.hash) {
      let tries = 0;
      const go = () => {
        const el = document.querySelector(location.hash);
        if (el) lenis.scrollTo(el, { offset: -80, duration: 1.1 });
        else if (tries++ < 12) setTimeout(go, 60);
      };
      go();
    } else {
      lenis.scrollTo(0, { immediate: true });
    }
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, [location, lenis]);
  return null;
}

export default function App() {
  const lenisRef = useRef(null);
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    /* Lenis global (smooth scroll partagé entre toutes les pages) */
    const l = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    l.on("scroll", ScrollTrigger.update);
    const tick = (time) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = l;
    setLenis(l);

    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <>
      <ScrollManager lenis={lenis} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projets/:slug" element={<ProjectPage />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route
          path="/politique-de-confidentialite"
          element={<PolitiqueConfidentialite />}
        />
        <Route
          path="/combien-coute-un-site-internet"
          element={<PricingGuidePage />}
        />
        <Route
          path="/comment-choisir-une-agence-web"
          element={<ChooseAgencyGuidePage />}
        />
        <Route
          path="/quand-refaire-son-site-internet"
          element={<RefonteSignsPage />}
        />
        <Route
          path="/site-sur-mesure-ou-wordpress-wix"
          element={<CustomVsCmsPage />}
        />
        <Route
          path="/quelles-pages-pour-un-site-vitrine"
          element={<SitePagesGuidePage />}
        />
        <Route
          path="/nom-de-domaine-et-propriete-du-site"
          element={<DomainOwnershipPage />}
        />
        <Route
          path="/site-internet-ou-reseaux-sociaux"
          element={<SocialVsSitePage />}
        />
        <Route
          path="/apparaitre-dans-chatgpt-et-ia-site-local"
          element={<AiVisibilityPage />}
        />
        <Route
          path="/creation-site-internet-artisan"
          element={<ArtisanSitePage />}
        />
        <Route
          path="/que-preparer-avant-de-creer-son-site-internet"
          element={<PrepareSitePage />}
        />
        <Route
          path="/combien-de-temps-pour-apparaitre-sur-google"
          element={<GoogleDelayPage />}
        />
        <Route
          path="/site-internet-location-ou-achat"
          element={<RentOrBuyPage />}
        />
        <Route
          path="/mentions-legales-obligatoires-site-internet"
          element={<LegalNoticeGuidePage />}
        />
        <Route
          path="/accessibilite-site-internet-obligatoire"
          element={<AccessibilityGuidePage />}
        />
        <Route
          path="/site-internet-charge-ou-immobilisation"
          element={<SiteTaxGuidePage />}
        />
        <Route
          path="/aide-subvention-creation-site-internet"
          element={<WebsiteAidPage />}
        />
        {/* Pages villes SEO local (src/data/cities.js) — catch-all volontaire,
            gère aussi le 404 propre pour un slug inconnu (comme /projets/:slug). */}
        <Route path="/yanis" element={<YanisPage />} />
        <Route path="/projets-3d" element={<Projets3dPage />} />
        {/* Showroom des concepts 3D (TACHE-006) : aperçu noindex, non relié à l'accueil avant validation de Yanis. */}
        <Route path="/showroom" element={<ShowroomPage />} />
        <Route path="/:citySlug" element={<CityPage />} />
        {/* URL à plusieurs segments inconnue (ex. /a/b) : servie par dist/404.html
            en HTTP 404 ; CityPage sans slug connu affiche « Page introuvable ». */}
        <Route path="*" element={<CityPage />} />
      </Routes>
    </>
  );
}
