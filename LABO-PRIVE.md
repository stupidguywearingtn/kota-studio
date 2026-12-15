# Labo privé (`/prive`)

Espace interne de Kota Studio : nos réalisations, les projets de Gen Z Web Developer, d'autres références immersives et, à terme, les démos faites pour les prospects. Chaque projet est présenté comme dans un reel : ordinateur + téléphone qui défilent ensemble.

## Protection

- `middleware.js` (Routing Middleware Vercel) s'exécute **avant** que le moindre fichier de `/prive` ne soit servi (page, `data.json`, vidéos).
- Authentification HTTP Basic vérifiée côté serveur. Identifiant : `KOTA_PRIVE_USER` (par défaut `kota`). Mot de passe : `KOTA_PRIVE_PASSWORD` (12 caractères minimum).
- **Mode ouvert (choix du 15/12/2026) : si `KOTA_PRIVE_PASSWORD` n'est pas défini, la galerie est accessible sans mot de passe** (toujours en noindex). Pour la protéger : définir la variable dans Vercel › Project › Settings › Environment Variables (Production et Preview), puis redéployer.
- La démo prospect Middlemen (non officielle, logo et textes de Middlemen) n'est PAS dans la version ouverte. Pour la remettre une fois le mot de passe réglé : `WITH_PROSPECTS = True` dans le script de données et recopier la démo dans `public/prive/demos/pr-hass/`.
- En-têtes `X-Robots-Tag: noindex` et `Cache-Control: private, no-store` sur `/prive/*` (vercel.json). Aucun lien depuis le site public, absent du sitemap.
- Rien du labo n'est dans le bundle JS du site public : ce sont des fichiers statiques à part (`public/prive/`).
- En local (`npm run dev`), la page est servie sans mot de passe : ouvrir `http://localhost:5173/prive/index.html`.

## Ajouter un projet

1. Filmer le site (voir ci-dessous) : on obtient `<id>-d.mp4` (ordinateur) et `<id>-m.mp4` (téléphone), de même durée.
2. Les copier dans `public/prive/media/`.
3. Ajouter une entrée dans `public/prive/data.json` :

```json
{
  "id": "prospect-exemple", "origin": "prospect", "name": "Nom", "category": "Restauration", "sector": "Bistrot, Annecy",
  "demo": "https://…", "repo": null, "tech": ["Three.js", "GSAP"], "effects": ["…"],
  "fit": "tres", "reuse": "autorise", "license": "Kota Studio",
  "media": { "d": "media/prospect-exemple-d.mp4", "m": "media/prospect-exemple-m.mp4", "dPoster": "…", "mPoster": "…" }
}
```

`origin` : `kota` · `genz` · `ref` · `prospect`. `fit` : `tres` · `adapt` · `explorer` · `non`. `reuse` : `autorise` · `a-verifier` · `reference`. `confidence` (correspondance avec une vidéo) : `confirmee` · `probable` · `possible` · `nv`.

## Filmer un site (`scripts/labo/record.mjs`)

Le script ouvre le site dans Chrome sans interface, le fait défiler image par image (60 i/s, vitesse constante, départ et arrivée adoucis) et encode la vidéo : aucune saccade, quelle que soit la puissance de la machine. Il filme ensuite la version téléphone avec exactement la même durée et la même progression, pour que les deux restent synchronisées.

```bash
cd scripts/labo && npm install
# Windows : CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe" ; ffmpeg doit être installé
node record.mjs hce-btp https://www.hcetp.com ../../public/prive/media --speed 650
```

Options : `--speed` (px/s), `--maxdur` (durée max du défilement, 36 s), `--wait` (attente du chargement, ms), `--mobile 0` (ordinateur seul).
Sites sans barre de défilement (pilotés à la molette ou à la souris) : le script le détecte et simule molette + balayage de souris.

`shots2video.py` transforme une série de captures (une par section) en vidéo qui défile de section en section.

## Filmer « comme un humain » (`scripts/labo/human.mjs`)

Pour les vidéos de démonstration : écran 1920×1080 à 60 i/s, curseur visible, intro gardée en entier, défilement continu à la molette avec un arrêt très court à chaque section, clics sur les flèches « suivant » et jusqu'à 3 ajouts au panier.
L'horloge du site est virtuelle (`vtime.js`) : chaque image vaut exactement 1/60 s de la vie du site, donc les animations gardent leur vraie vitesse même sur une machine lente (plus de héros qui « tourne à toute vitesse »).

```bash
cd scripts/labo && npm install
node human.mjs crunch-lab http://localhost:4173/ ./videos            # 1920×1080, 60 i/s
# options : --speed (px/s), --intro (s max), --maxdur (s), --crf, --cursor 0, --plan plan.json
# Windows avec carte graphique : set CHROME_GPU=1 (calcul plus rapide)
```

`plan.json` (facultatif) : `{ "speed": 1500, "intro": 6, "maxClicks": 4, "clicksPerStop": 3, "noInteract": false, "escapeAfterBuy": false }`.
