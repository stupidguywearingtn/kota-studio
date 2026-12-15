import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupReveals } from "../lib/reveal";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MarqueeLogos from "../components/MarqueeLogos";
import WhatWeDo from "../components/WhatWeDo";
import Promises from "../components/Promises";
import Work from "../components/Work";
import Labo from "../components/Labo";
import Process from "../components/Process";
import Offer from "../components/Offer";
import FinalCta from "../components/FinalCta";
import Included from "../components/Included";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

export default function Home() {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Reveals au scroll */
      setupReveals();

      /* Ligne de progression dorée du Process (si présente) */
      const line = mainRef.current?.querySelector(".process-line");
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: { trigger: line, start: "top 85%", end: "+=420", scrub: true },
          }
        );
      }
    }, mainRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      ctx.revert();
      clearTimeout(refreshId);
    };
  }, []);

  return (
    <div ref={mainRef} className="relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <MarqueeLogos />
        {/* Les sites 3D remplacent « 2 formules, 0 template » à cette place (15/12/2026) */}
        <Labo />
        <Promises />
        <Work />
        <Process />
        <Included />
        {/* « 2 formules, 0 template » : place provisoire, Yanis choisira où la mettre */}
        <WhatWeDo />
        <Offer />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
