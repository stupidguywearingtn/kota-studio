#!/usr/bin/env python3
"""Génère src/data/showcase.json (vitrine publique : accueil + /projets-3d)
à partir de public/prive/data.json. Ne garde que les champs publics
(pas de notes internes, licences ni commandes de build) et que les projets filmés.

Réglages : FAVORIS (ordre en tête), CACHES (jamais en public), WSC_GARDES
(meilleurs sites Wow Sites Club, choisis à la main)."""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = f"{ROOT}/public/prive/data.json"
OUT = f"{ROOT}/src/data/showcase.json"

GENZ_IG = "https://www.instagram.com/genz.webdeveloper/"

FAVORIS = [
    "genz-kilnhouse-tin-can-playbook", "genz-perfume-ecorce-showcase", "genz-lays-crunch-experience",
    "genz-restaurant-premium", "genz-lipstick-3d-site-notes", "genz-matchday-arena-showcase",
    "genz-vikram-nila-wedding-showcase", "genz-vinara-website-build-story", "genz-aeriongt-master",
]
# Fan-sites de marques (Marvel, Disney, HBO, Toho…) : affichés (choix de Yanis, 15/12/2026) avec la mention « fan-site non officiel ».
# Démos prospects : jamais en vitrine publique (filtrées plus bas).
CACHES = {"kota-montage"}
MARQUES = {"genz-spiderman", "genz-moana", "genz-avatar", "genz-game-of-thrones", "genz-godzilla"}
# Wow Sites Club : seulement les meilleurs, proches de nos sites (liste à la main).
WSC_GARDES = [s for s in os.environ.get("WSC_GARDES", "").split(",") if s]
try:
    WSC_GARDES = WSC_GARDES or json.load(open(f"{os.path.dirname(__file__)}/wsc-gardes.json"))
except FileNotFoundError:
    pass

PUBLIC_NAME = {
    "genz-lays-crunch-experience": "Crunch Lab (chips)",
    "genz-ktm-bikeville-showcase": "Bikeville Moto",
}

def clean_name(it):
    n = PUBLIC_NAME.get(it["id"], it["name"])
    return re.sub(r"\s*\(.*\)$", "", n).strip()

def credit(it):
    o = it["origin"]
    if o == "kota":
        return {"label": "Kota Studio", "text": "Site réalisé par Kota Studio"}
    if o == "genz":
        rebuilt = not it.get("hasSource")
        return {
            "label": "Gen Z Web Developer",
            "text": ("Design de Gen Z Web Developer, reconstruit par Kota Studio" if rebuilt
                     else "Fan-site non officiel, projet de Gen Z Web Developer" if it["id"] in MARQUES
                     else "Projet de Gen Z Web Developer"),
            "url": GENZ_IG,
        }
    if o == "wsc":
        return {"label": "Wow Sites Club", "text": "Démo Wow Sites Club, par Kota Studio"}
    return None

d = json.load(open(SRC))
pool = []
for it in d["items"]:
    md = it.get("media") or {}
    if not md.get("d") or it["origin"] in ("ref", "prospect"):
        continue
    if it["id"] in CACHES:
        continue
    if it["origin"] == "wsc" and it["id"] not in WSC_GARDES:
        continue
    cr = credit(it)
    if not cr:
        continue
    pool.append({
        "id": it["id"], "name": clean_name(it), "sector": re.sub(r"\s*\(fan-site[^)]*\)", "", it.get("sector") or ""),
        "origin": it["origin"], "credit": cr, "tech": (it.get("tech") or [])[:4], "effects": (it.get("effects") or [])[:3],
        "live": it.get("demo") if it["origin"] == "kota" and str(it.get("demo") or "").startswith("http") else None,
        "media": {k: md[k] for k in ("d", "dPoster", "m", "mPoster", "ratio") if md.get(k)},
    })

# Wow Sites Club filmés à part (dossier projet labo/wow-sites-club, sélection du
# 15/12/2026, classée du plus fort au moins fort) : médias wsc-<slug>-*.
WSC_VITRINE = json.load(open(f"{os.path.dirname(__file__)}/wsc-vitrine.json"))
for slug, name, sector in WSC_VITRINE:
    b = f"/labo-media/wsc-{slug}"
    pool.append({
        "id": f"wsc-{slug}", "name": name, "sector": sector, "origin": "wsc", "credit": credit({"origin": "wsc"}),
        "tech": [], "effects": [], "live": None,
        "media": {"d": f"{b}-d.mp4", "dPoster": f"{b}-d-poster.webp", "m": f"{b}-m.mp4", "mPoster": f"{b}-m-poster.webp", "ratio": "1280/800"},
    })
    WSC_GARDES.append(f"wsc-{slug}")

# Vidéos ordinateur « tournées comme un humain » (souris, 1920x1080 ramené à
# 1280, 30 i/s ; sources : dossier projet labo/videos-humain) : remplacent la
# version ordinateur des 10 favoris. Le téléphone garde l'ancienne vidéo.
HUMAIN = {
    "genz-kilnhouse-tin-can-playbook": "kilnhouse", "genz-perfume-ecorce-showcase": "ecorce",
    "genz-lays-crunch-experience": "crunch-lab", "genz-restaurant-premium": "the-wok",
    "genz-lipstick-3d-site-notes": "roselle", "genz-matchday-arena-showcase": "matchday",
    "genz-vikram-nila-wedding-showcase": "vikram-nila", "genz-vinara-website-build-story": "vinara",
    "genz-aeriongt-master": "aerion-gt", "genz-drift-ecommerce": "drify",
}
for p_ in pool:
    h = HUMAIN.get(p_["id"])
    if h:
        p_["media"]["d"] = f"/labo-media/h-{h}-d.mp4"
        p_["media"]["dPoster"] = f"/labo-media/h-{h}-d-poster.webp"

rank = {k: i for i, k in enumerate(FAVORIS)}
wrank = {k: i for i, k in enumerate(WSC_GARDES)}
ORIG = {"genz": 1, "kota": 2, "wsc": 3}
pool.sort(key=lambda p: (0, rank[p["id"]]) if p["id"] in rank else (ORIG[p["origin"]], wrank.get(p["id"], 0)))
for p in pool:
    p["featured"] = p["id"] in rank
json.dump({"items": pool}, open(OUT, "w"), ensure_ascii=False, indent=1)
print(f"{len(pool)} projets publics -> {OUT}")
