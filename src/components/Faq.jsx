import { Link } from "react-router-dom";

/* SECTION — QUESTIONS (id="faq"), style accordéon du Wow Sites Club.
   Les mêmes réponses alimentent le JSON-LD FAQPage (lu par Google et les IA).
   `links` (optionnel) : liens internes affichés sous la réponse, hors JSON-LD. */
export const homeFaqs = [
  {
    q: "Combien coûte un site avec Kota Studio ?",
    a: "Une landing page démarre à 790 €, un site sur-mesure à 1 290 €. Après l'appel, vous recevez un prix fixe, écrit noir sur blanc, avant que quoi que ce soit commence. Les options (langue, logo, rédaction…) sont affichées à part.",
    links: [{ to: "/combien-coute-un-site-internet", label: "Le détail des prix, et ce qui est inclus" }],
  },
  {
    q: "En combien de temps mon site est-il en ligne ?",
    a: "Notre process est calé sur 14 jours, de l'appel découverte à la mise en ligne : maquette, développement, vos retours, puis publication.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Par virement : 50 % d'acompte pour lancer le projet, le solde à la livraison. TVA non applicable (art. 293 B du CGI).",
  },
  {
    q: "Est-ce que je pourrai modifier mon site moi-même ?",
    a: "Oui. Chaque site est livré avec un espace admin pour changer vos textes et vos photos sans nous appeler. On vous montre comment l'utiliser à la livraison.",
  },
  {
    q: "Vous me garantissez la première place sur Google ?",
    a: "Non, et personne ne peut sérieusement le promettre. On pose des bases solides (structure, vitesse, balises, sitemap, fiche Google) et on vous explique ce qui dépend de vous : avis clients, photos, activité.",
  },
  {
    q: "C'est quoi la visibilité dans les IA ?",
    a: "De plus en plus de gens demandent à ChatGPT ou Perplexity « un bon … près de chez moi ». On structure votre site pour que ces IA comprennent clairement ce que vous faites et où vous travaillez.",
  },
  {
    q: "Et après la mise en ligne ?",
    a: "Le site est à vous. Si vous voulez qu'on s'en occupe ensuite (mises à jour, suivi SEO, petites modifications), une maintenance mensuelle est possible, sur devis.",
  },
  {
    q: "Où est basée l'agence Kota Studio ?",
    a: "Kota Studio est une agence web basée au 13 avenue du Docteur Palluel, à Saint-Julien-en-Genevois, en Haute-Savoie, près de Genève. Elle prend des projets dans tout le département, dans le Pays de Gex et à Lyon, et partout en France, en Suisse et en Belgique : tout se fait à distance.",
    links: [
      { to: "/creation-site-internet-saint-julien-en-genevois", label: "Site internet à Saint-Julien-en-Genevois" },
      { to: "/agence-web-annemasse", label: "Agence web à Annemasse" },
      { to: "/creation-site-internet-annecy", label: "Site internet à Annecy" },
      { to: "/creation-site-internet-pays-de-gex", label: "Site internet dans le Pays de Gex" },
      { to: "/creation-refonte-site-internet-haute-savoie", label: "Création et refonte en Haute-Savoie" },
    ],
  },
  {
    q: "Avec quels types d'entreprises travaillez-vous ?",
    a: "Kota Studio travaille avec des artisans, des commerces, des indépendants et des PME. Exemples en ligne : la boutique de Tel & Cash (smartphones reconditionnés, Angers), le site de Markus Immobilier (agence immobilière, Villeurbanne), celui de HCE BTP (travaux publics, Jura et Ain) et celui d'Imperium Hortis (paysagiste, Côte d'Azur).",
  },
];

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="k-paper relative">
      <div className="k-faq mx-auto max-w-7xl px-5 pb-24 pt-4 sm:px-6">
        <h2 className="k-h2 reveal mb-10">
          Vos <span className="k-hl">questions.</span>
        </h2>
        {homeFaqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
            {f.links && (
              <ul className="mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
                {f.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-block py-2 text-sm font-semibold text-or hover:underline">
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
