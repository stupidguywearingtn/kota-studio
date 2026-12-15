import { useEffect, useRef } from "react";
import DeviceDuo from "./DeviceDuo";

/* SECTION — TOUT EST INCLUS (bento façon « What's in every kit » du Wow Sites Club)
   Chaque case = une chose réellement livrée avec chaque site. */
export default function Included() {
  /* Les petites scènes animées ne tournent que quand la section est à l'écran. */
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("ki-live", e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="inclus" ref={ref} className="k-paper relative">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <header className="reveal max-w-5xl">
          <h2 className="k-h2">
            Tout est inclus. <span className="k-hl">Rien à gérer.</span>
          </h2>
        </header>

        <div className="k-bento reveal-stagger mt-12">
          <div className="k-bx k wide tall k-bx--code">
            <b>Codé à la main, ligne par ligne</b>
            <p>Pas de thème acheté, pas de constructeur. Un code propre, rapide, qui vous appartient.</p>
            {/* Refonte 12/2026 : le bloc de code remplit toute la carte (avant :
                moitié basse de la carte noire vide sur ordinateur). */}
            <code className="k-code-fill">{`<section class="hero">
  <h1>Un site qui <em>vend</em></h1>
  <p>Pensé pour vos clients,
     pas pour un template.</p>
  <a href="#appel">Réserver un appel</a>
</section>

<!-- votre fiche d'identité pour
     Google et les IA -->
<script type="application/ld+json">
{
  "@type": "LocalBusiness",
  "name": "Votre entreprise",
  "areaServed": "Haute-Savoie",
  "openingHours": "Mo-Fr 09:00-18:00"
}
</script>`}<span className="k-caret" aria-hidden="true" /></code>
          </div>

          <div className="k-bx y">
            <span className="big">14 j</span>
            <b>de l'appel à la mise en ligne</b>
            <p>Un calendrier clair, annoncé dès le départ.</p>
          </div>

          <div className="k-bx">
            <b>Révisions illimitées</b>
            <p>On ajuste jusqu'à ce que le site vous ressemble vraiment.</p>
          </div>

          <div className="k-bx wide ki-phones">
            <b>Pensé d'abord pour le téléphone</b>
            <p>C'est là que vos clients vous découvrent. Chaque écran est testé sur mobile.</p>
            <div className="ki-phones__row">
              {[
                ["kilnhouse", "Kilnhouse"],
                ["roselle", "Roselle"],
                ["ecorce", "Écorce"],
              ].map(([k, n]) => (
                <DeviceDuo key={k} variant="phone" name={n} media={{ m: `/labo-media/${k}-m.mp4`, mPoster: `/labo-media/${k}-m-poster.webp` }} />
              ))}
            </div>
          </div>

          {/* SEO local : la carte, les épingles, votre fiche qui remonte */}
          <div className="k-bx ki">
            <div className="ki-vis ki-map" aria-hidden="true">
              <i className="ki-map__road r1" /><i className="ki-map__road r2" /><i className="ki-map__road r3" /><i className="ki-map__park" /><i className="ki-map__lake" />
              <span className="ki-pin p1" /><span className="ki-pin p2" /><span className="ki-pin p3" />
              <span className="ki-pin ki-pin--you">K</span>
              <div className="ki-map__list">
                <span className="you"><em>Votre entreprise</em><small>★★★★★ · ouvert</small></span>
                <span><em>Concurrent A</em><small>★★★★ · ouvert</small></span>
                <span><em>Concurrent B</em><small>★★★ · fermé</small></span>
              </div>
            </div>
            <b>SEO local</b>
            <p>Titres, balises, sitemap, fiche Google : les bonnes bases posées dès le premier jour.</p>
          </div>

          {/* Lisible par les IA : un robot lit la page et range les infos */}
          <div className="k-bx ki">
            <div className="ki-vis ki-ai" aria-hidden="true">
              <div className="ki-ai__page"><i /><i /><i /><i /><i className="ki-ai__scan" /></div>
              <ul className="ki-ai__card">
                <li><small>nom</small>Votre entreprise</li>
                <li><small>métier</small>Paysagiste</li>
                <li><small>zone</small>Annecy, Genève</li>
                <li><small>horaires</small>Lun-ven 9h-18h</li>
              </ul>
            </div>
            <b>Lisible par les IA</b>
            <p>Un site structuré pour que ChatGPT & co comprennent qui vous êtes et où vous travaillez. Sans promesse d'être cité : personne ne la tient.</p>
          </div>

          {/* Espace admin : on modifie un texte, on publie */}
          <div className="k-bx ki">
            <div className="ki-vis ki-admin" aria-hidden="true">
              <div className="ki-admin__win">
                <p className="ki-admin__lbl">Horaires d'ouverture</p>
                <p className="ki-admin__field"><span className="old">9h - 18h</span><span className="new">8h - 19h</span><i className="caret" /></p>
                <span className="ki-admin__btn">Publier</span>
              </div>
              <span className="ki-admin__toast">✓ Publié sur le site</span>
              <span className="ki-cursor" />
            </div>
            <b>Espace admin</b>
            <p>Modifiez vos textes et vos photos vous-même, sans nous appeler.</p>
          </div>

          {/* Mise en ligne gérée : tout passe au vert */}
          <div className="k-bx ki">
            <div className="ki-vis ki-ops" aria-hidden="true">
              <ul>
                {["Nom de domaine", "HTTPS", "Hébergement", "Sauvegardes"].map((t, i) => (
                  <li key={t} style={{ "--d": `${0.3 + i * 0.35}s` }}>{t}<i /></li>
                ))}
              </ul>
              <svg className="ki-ops__pulse" viewBox="0 0 200 40" preserveAspectRatio="none">
                <path d="M0 22 H60 L68 22 L74 8 L82 34 L88 22 H130 L136 22 L142 10 L150 32 L156 22 H200" />
              </svg>
              <span className="ki-ops__live">● en ligne</span>
            </div>
            <b>Mise en ligne gérée</b>
            <p>Domaine, hébergement, réglages techniques : on s'occupe de tout.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
