import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Reveals au scroll, à appeler DANS un gsap.context(scope) :
   les sélecteurs sont relatifs au scope (donc à la page courante). */
export function setupReveals() {
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      // Refonte 12/2026 : déclenchement plus tôt, trajet plus court, plus rapide.
      // Avant (y 48 px / 0,8 s / « top 86% ») on voyait des cases vides
      // (promesses, cartes) au premier coup d'œil pendant le défilement.
      scrollTrigger: { trigger: el, start: "top 94%" },
      y: 24,
      opacity: 0,
      duration: 0.55,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray(".reveal-stagger").forEach((container) => {
    gsap.from(container.children, {
      scrollTrigger: { trigger: container, start: "top 92%" },
      y: 28,
      opacity: 0,
      duration: 0.5,
      stagger: 0.07,
      ease: "power3.out",
    });
  });
}
