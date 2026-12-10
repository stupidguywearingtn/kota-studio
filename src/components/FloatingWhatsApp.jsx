import { useEffect, useState } from "react";
import { whatsapp } from "../data/content";

/* Bouton WhatsApp flottant — fixe en bas à droite.
   Refonte 12/2026 : plus compact sur téléphone et masqué quand la section
   contact (formulaire + bouton « Envoyer sur WhatsApp ») ou le pied de page
   est à l'écran, pour ne jamais recouvrir un bouton d'action. */
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);
  const link = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.message)}`;

  useEffect(() => {
    const targets = ["#contact", "#footer"].map((s) => document.querySelector(s)).filter(Boolean);
    if (!targets.length) return;
    const seen = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setHidden(seen.size > 0);
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.label}
      tabIndex={hidden ? -1 : 0}
      className={`group fixed bottom-4 right-4 z-[60] flex items-center gap-0 overflow-hidden rounded-full bg-encre p-2.5 text-creme shadow-soft-lg transition-all duration-300 hover:gap-2 hover:pr-5 sm:bottom-6 sm:right-6 sm:p-3.5 ${
        hidden ? "pointer-events-none translate-y-6 opacity-0" : "opacity-100"
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-or text-encre">
        <iconify-icon icon="mdi:whatsapp" class="text-2xl" aria-hidden="true"></iconify-icon>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[180px] group-hover:opacity-100">
        {whatsapp.label}
      </span>
    </a>
  );
}
