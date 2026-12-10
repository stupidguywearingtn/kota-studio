#!/usr/bin/env python3
"""
Incrustation des vidéos dans un packshot d'appareils à écrans verts.

Entrée : un PNG (MacBook + iPhone, écrans en vert pur #00FF00, fond transparent
ou uni). Sortie :
  public/devices/<name>.webp          appareils, écrans rendus transparents (alpha)
  public/devices/<name>-mobile.webp   recadrage centré sur le téléphone
  public/devices/<name>-poster*.webp  version figée : posters des vidéos collés
                                      dans les écrans (image affichée avant la
                                      lecture et en « mouvement réduit »)
  src/data/devices.json               coins de chaque écran (en px de l'image)

Usage :
  python3 scripts/device-screens.py chemin/packshot.png [--name hero-devices]
    [--laptop-poster public/work/video/hero-d-poster.webp]
    [--phone-poster public/work/video/hero-m-poster.webp]

Méthode : masque du vert (HSV + dominance du canal G), composantes connexes,
4 coins par écran = intersection des droites ajustées sur chaque bord (les
coins arrondis de l'écran ne faussent pas le résultat), puis détourage doux
avec suppression du reflet vert sur les bords.
"""
import argparse, json, os, sys
import numpy as np
import cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def green_mask(rgba):
    """Masque des écrans : teinte verte saturée, même sombre (le packshot peut
    avoir un dégradé plus foncé au centre de l'écran). Le noir (Dynamic
    Island, caméra) a une saturation faible : il est conservé."""
    hsv = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2HSV)
    h, s_, v = hsv[..., 0].astype(np.int16), hsv[..., 1], hsv[..., 2]
    hard = (h >= 42) & (h <= 82) & (s_ > 140) & (v > 35)
    if rgba.shape[2] == 4:
        hard &= rgba[..., 3] > 230  # le liseré vert des boutons latéraux est semi-transparent : exclu
    hard = hard.astype(np.uint8)
    rgb = rgba[..., :3].astype(np.float32)
    excess = rgb[..., 1] - np.maximum(rgb[..., 0], rgb[..., 2])
    return hard, None, excess


def order_quad(pts):
    pts = np.array(pts, dtype=np.float64)
    c = pts.mean(axis=0)
    ang = np.arctan2(pts[:, 1] - c[1], pts[:, 0] - c[0])
    pts = pts[np.argsort(ang)]  # ordre angulaire (y vers le bas)
    # commence par le coin haut-gauche (somme x+y minimale)
    k = int(np.argmin(pts.sum(axis=1)))
    pts = np.roll(pts, -k, axis=0)
    # tl, tr, br, bl
    if pts[1][0] < pts[3][0]:
        pts = pts[[0, 3, 2, 1]]
    return pts


def fit_quad(comp_mask):
    cnts, _ = cv2.findContours(comp_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    cnt = max(cnts, key=cv2.contourArea)
    hull = cv2.convexHull(cnt)
    peri = cv2.arcLength(hull, True)
    approx = None
    for eps in np.linspace(0.005, 0.12, 60):
        a = cv2.approxPolyDP(hull, eps * peri, True)
        if len(a) == 4:
            approx = a.reshape(4, 2)
            break
    if approx is None:
        rect = cv2.minAreaRect(cnt)
        approx = cv2.boxPoints(rect)
    q = order_quad(approx)
    # affinage : droite ajustée sur les points du contour proches de chaque
    # côté, en ignorant 18 % aux extrémités (coins arrondis)
    P = cnt.reshape(-1, 2).astype(np.float64)
    lines = []
    for i in range(4):
        a, b = q[i], q[(i + 1) % 4]
        d = b - a
        L = np.linalg.norm(d)
        u = d / L
        n = np.array([-u[1], u[0]])
        rel = P - a
        t = rel @ u
        dist = np.abs(rel @ n)
        sel = (t > 0.18 * L) & (t < 0.82 * L) & (dist < max(4, 0.03 * L))
        pts = P[sel]
        if len(pts) < 10:
            lines.append((a, u))
            continue
        vx, vy, x0, y0 = cv2.fitLine(pts.astype(np.float32), cv2.DIST_HUBER, 0, 0.01, 0.01).ravel()
        lines.append((np.array([x0, y0]), np.array([vx, vy])))
    corners = []
    for i in range(4):
        p1, d1 = lines[(i - 1) % 4]
        p2, d2 = lines[i]
        A = np.array([d1, -d2]).T
        try:
            s = np.linalg.solve(A, p2 - p1)
            corners.append(p1 + s[0] * d1)
        except np.linalg.LinAlgError:
            corners.append(q[i])
    return order_quad(corners), cv2.contourArea(cnt)


def key_out(rgba, hard, excess):
    """Écrans -> transparents (bord adouci sur ~1 px), puis suppression du
    reflet vert partout ailleurs (liseré, boutons latéraux) : les appareils
    sont gris/noirs, aucun vert légitime n'existe hors des écrans."""
    out = rgba.astype(np.float32).copy()
    if out.shape[2] == 3:
        out = np.dstack([out, np.full(out.shape[:2], 255, np.float32)])
    m = cv2.dilate(hard, np.ones((3, 3), np.uint8)).astype(np.float32)
    m = cv2.GaussianBlur(m, (0, 0), 0.8)
    out[..., 3] *= 1 - np.clip(m, 0, 1)
    rb = np.maximum(out[..., 0], out[..., 2])
    out[..., 1] = np.minimum(out[..., 1], rb + 3)
    # liseré quasi transparent resté vert autour des écrans : retiré
    ring = cv2.dilate(hard, np.ones((7, 7), np.uint8)).astype(bool) & (excess > 25)
    out[..., 3] = np.where(ring, 0, out[..., 3])
    return np.clip(out, 0, 255).astype(np.uint8)


def warp_into(base_rgba, poster_path, quad, mask=None):
    """Colle une image (poster) dans le quadrilatère, sous les appareils."""
    if not poster_path or not os.path.exists(poster_path):
        return base_rgba
    src = np.array(Image.open(poster_path).convert("RGBA"))
    h, w = src.shape[:2]
    H = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), np.float32(quad))
    H_, W_ = base_rgba.shape[:2]
    warped = cv2.warpPerspective(src, H, (W_, H_), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    if mask is not None:
        warped[..., 3] = (warped[..., 3].astype(np.float32) * cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 0.7)).astype(np.uint8)
    under = Image.alpha_composite(Image.new("RGBA", (W_, H_), (0, 0, 0, 0)), Image.fromarray(warped))
    return np.array(Image.alpha_composite(under, Image.fromarray(base_rgba)))


def build(rgba):
    """Masque, coins des écrans, détourage et recadrage sur les appareils."""
    hard, _, excess = green_mask(rgba)
    hard = cv2.morphologyEx(hard, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    # bouche les trous (dégradé sombre, reflets) à l'intérieur des écrans,
    # sans toucher au noir (Dynamic Island, caméra)
    filled = np.zeros_like(hard)
    cs, _ = cv2.findContours(hard, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    for c in cs:
        if cv2.contourArea(c) > 0.004 * hard.size:
            cv2.drawContours(filled, [c], -1, 1, -1)
    hole = filled.astype(bool) & ~hard.astype(bool)
    hsv_ = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2HSV)
    hh = hsv_[..., 0].astype(np.int16)
    # trou rempli seulement s'il est encore vert (dégradé sombre) : la lentille
    # de la caméra (bleutée) et la Dynamic Island (noire) restent visibles
    dark_hole = hole & (hh >= 38) & (hh <= 86) & (hsv_[..., 1] > 90) & (hsv_[..., 2] > 18)
    hard = (hard.astype(bool) | dark_hole).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(hard, 8)
    comps = sorted([i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > 0.004 * hard.size], key=lambda i: -stats[i, cv2.CC_STAT_AREA])
    if not comps:
        sys.exit("Aucun écran vert trouvé.")
    k = max(1, round(rgba.shape[1] / 1600))  # épaisseur des marges, proportionnelle à la résolution
    screens = []
    for i in comps[:2]:
        comp = (lab == i).astype(np.uint8)
        x, y, w, h = stats[i, :4]
        (_, _), (_, _), ang = cv2.minAreaRect(cv2.findNonZero(comp))
        tilt = min(abs(ang) % 90, 90 - abs(ang) % 90)
        if tilt < 2.5:
            # appareil de face : l'écran est un rectangle droit. Les extrêmes
            # du masque tombent sur les bords droits (pas sur les coins
            # arrondis) et restent justes même si un autre appareil masque
            # une partie de l'écran (iPhone posé devant le MacBook).
            q = np.array([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], np.float64)
        else:
            q, _ = fit_quad(comp)
        fm = np.zeros_like(comp)
        cs_, _ = cv2.findContours(comp, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        cv2.drawContours(fm, cs_, -1, 1, -1)
        fm = cv2.dilate(fm, np.ones((2 * k + 3, 2 * k + 3), np.uint8))  # passe ~2 px sous le cadre
        screens.append({"quad": q, "tall": h > w, "mask": fm})
    keyed = key_out(rgba, hard, excess)
    ys, xs = np.where(keyed[..., 3] > 8)
    pad = 12 * k
    x0, y0 = max(0, xs.min() - pad), max(0, ys.min() - pad)
    x1, y1 = min(keyed.shape[1], xs.max() + pad), min(keyed.shape[0], ys.max() + pad)
    keyed = keyed[y0:y1, x0:x1]
    for sc in screens:
        sc["quad"] = sc["quad"] - np.array([x0, y0], np.float64)
        sc["mask"] = sc["mask"][y0:y1, x0:x1]
    laptop = next((sc for sc in screens if not sc["tall"]), None)
    phone = next((sc for sc in screens if sc["tall"]), None)
    return keyed, laptop, phone


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("png")
    ap.add_argument("--name", default="hero-devices")
    ap.add_argument("--laptop-poster", default=os.path.join(ROOT, "public/work/video/hero-screen-d-poster.webp"))
    ap.add_argument("--phone-poster", default=os.path.join(ROOT, "public/work/video/hero-screen-m-poster.webp"))
    ap.add_argument("--max-width", type=int, default=2400)
    ap.add_argument("--mobile-scale", type=float, default=2.6,
                    help="la version téléphone est détourée sur une image agrandie (bords lisses en 3x)")
    ap.add_argument("--phone-image", default=None,
                    help="image d'un iPhone seul (plus grand) pour la version téléphone")
    ap.add_argument("--phone-solo-poster", default=os.path.join(ROOT, "public/work/video/hero-solo-m-poster.webp"))
    ap.add_argument("--debug", default=None, help="chemin d'une image de contrôle (coins dessinés)")
    a = ap.parse_args()

    im = Image.open(a.png).convert("RGBA")
    if im.width > a.max_width:
        im = im.resize((a.max_width, round(im.height * a.max_width / im.width)), Image.LANCZOS)

    out_dir = os.path.join(ROOT, "public/devices")
    os.makedirs(out_dir, exist_ok=True)

    def save(arr, fname, q=88, half=True):
        """Taille native = @2x ; moitié = 1x. WebP + AVIF."""
        img = Image.fromarray(arr)
        base = fname.rsplit(".", 1)[0]
        variants = [("@2x", img)]
        if half:
            variants.append(("", img.resize((img.width // 2, img.height // 2), Image.LANCZOS)))
        for suffix, v in variants:
            v.save(os.path.join(out_dir, f"{base}{suffix}.webp"), "WEBP", quality=q, method=6)
            try:
                v.save(os.path.join(out_dir, f"{base}{suffix}.avif"), "AVIF", quality=max(50, q - 25))
            except Exception:
                pass

    def save_mask(sc, key, suffix=""):
        q = sc["quad"]
        qx0, qy0 = int(round(q[:, 0].min())), int(round(q[:, 1].min()))
        qx1, qy1 = int(round(q[:, 0].max())), int(round(q[:, 1].max()))
        m = cv2.GaussianBlur(sc["mask"][qy0:qy1, qx0:qx1].astype(np.float32), (0, 0), 0.7)
        al = (np.clip(m, 0, 1) * 255).astype(np.uint8)
        mfile = f"{a.name}-{key}{suffix}-mask.png"
        # les masques CSS lisent la transparence (canal alpha), pas la luminosité
        Image.fromarray(np.dstack([np.zeros_like(al)] * 3 + [al]), "RGBA").save(os.path.join(out_dir, mfile), optimize=True)
        return f"/devices/{mfile}"

    quad_json = lambda q, dx=0, dy=0: [[round(float(x - dx), 1), round(float(y - dy), 1)] for x, y in q]

    # ---- ordinateur (MacBook + iPhone) ----
    keyed, laptop, phone = build(np.array(im))
    H, W = keyed.shape[:2]
    poster = keyed
    if laptop:
        poster = warp_into(poster, a.laptop_poster, laptop["quad"], laptop["mask"])
    if phone:
        poster = warp_into(poster, a.phone_poster, phone["quad"], phone["mask"])
    save(keyed, f"{a.name}.webp")
    save(poster, f"{a.name}-poster.webp", 84)
    cfg = {"name": a.name, "width": W, "height": H, "src": f"/devices/{a.name}.webp", "poster": f"/devices/{a.name}-poster.webp", "screens": {}}
    for key, sc in (("laptop", laptop), ("phone", phone)):
        if sc:
            cfg["screens"][key] = {"quad": quad_json(sc["quad"]), "mask": save_mask(sc, key)}

    # ---- téléphone seul (mobile) depuis une image dédiée ----
    if a.phone_image:
        pi = np.array(Image.open(a.phone_image).convert("RGBA"))
        # halo gris semi-transparent autour du téléphone : supprimé. On garde la
        # silhouette (alpha franc), trous bouchés, bord antialiasé propre.
        sil = (pi[..., 3] > 180).astype(np.uint8)
        sil = cv2.morphologyEx(sil, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        n_, lab_, st_, _ = cv2.connectedComponentsWithStats(sil, 8)
        keep = 1 + int(np.argmax(st_[1:, cv2.CC_STAT_AREA]))
        sil = (lab_ == keep).astype(np.uint8)
        cs2, _ = cv2.findContours(sil, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        silf = np.zeros_like(sil)
        cv2.drawContours(silf, cs2, -1, 1, -1)
        soft = cv2.GaussianBlur(silf.astype(np.float32), (0, 0), 0.9)
        pi[..., 3] = (np.clip(soft, 0, 1) * 255).astype(np.uint8)
        kb, _, ph = build(pi)
        pb = warp_into(kb, a.phone_solo_poster, ph["quad"], ph["mask"])
        h_, w_ = kb.shape[:2]
        save(kb, f"{a.name}-mobile.webp")
        save(pb, f"{a.name}-mobile-poster.webp", 84)
        cfg["mobile"] = {
            "src": f"/devices/{a.name}-mobile.webp",
            "poster": f"/devices/{a.name}-mobile-poster.webp",
            "width": w_,
            "height": h_,
            "solo": True,
            "screens": {"phone": {"quad": quad_json(ph["quad"]), "mask": save_mask(ph, "phone", "-mobile")}},
        }
        q = ph["quad"]
        print("ecran iphone seul : %.0f x %.0f, ratio %.4f" % (np.ptp(q[:, 0]), np.ptp(q[:, 1]), np.ptp(q[:, 0]) / np.ptp(q[:, 1])), file=sys.stderr)

    # ---- téléphone seul (mobile), détouré sur une image agrandie ----
    big = None if a.phone_image else im.resize((round(im.width * a.mobile_scale), round(im.height * a.mobile_scale)), Image.LANCZOS)
    kb, _, ph = (None, None, None) if a.phone_image else build(np.array(big))
    if ph:
        pb = warp_into(kb, a.phone_poster, ph["quad"], ph["mask"])
        q = ph["quad"]
        cx0, cy0, cx1, cy1 = q[:, 0].min(), q[:, 1].min(), q[:, 0].max(), q[:, 1].max()
        sw, sh = cx1 - cx0, cy1 - cy0
        # silhouette du téléphone seul (rectangle arrondi autour de l'écran,
        # boutons latéraux compris) : le bout d'ordinateur derrière disparaît
        sil = np.zeros(kb.shape[:2], np.uint8)
        x0i, x1i = int(cx0 - sw * 0.095), int(cx1 + sw * 0.07)
        y0i, y1i = int(cy0 - sh * 0.027), int(cy1 + sh * 0.033)
        rad = int(sw * 0.25)
        cv2.rectangle(sil, (x0i + rad, y0i), (x1i - rad, y1i), 1, -1)
        cv2.rectangle(sil, (x0i, y0i + rad), (x1i, y1i - rad), 1, -1)
        for cx, cy in ((x0i + rad, y0i + rad), (x1i - rad, y0i + rad), (x0i + rad, y1i - rad), (x1i - rad, y1i - rad)):
            cv2.circle(sil, (cx, cy), rad, 1, -1)
        sil = cv2.GaussianBlur(sil.astype(np.float32), (0, 0), 1.5)

        def only_phone(arr):
            o = arr.copy()
            o[..., 3] = (o[..., 3].astype(np.float32) * sil).astype(np.uint8)
            return o

        mw, mh = sw * 0.1, sh * 0.045
        bx0, by0 = int(max(0, cx0 - mw)), int(max(0, cy0 - mh))
        bx1, by1 = int(min(kb.shape[1], cx1 + mw)), int(min(kb.shape[0], cy1 + mh))
        save(only_phone(kb)[by0:by1, bx0:bx1], f"{a.name}-mobile.webp")
        save(only_phone(pb)[by0:by1, bx0:bx1], f"{a.name}-mobile-poster.webp", 84)
        cfg["mobile"] = {
            "src": f"/devices/{a.name}-mobile.webp",
            "poster": f"/devices/{a.name}-mobile-poster.webp",
            "width": bx1 - bx0,
            "height": by1 - by0,
            "screens": {"phone": {"quad": quad_json(q, bx0, by0), "mask": save_mask(ph, "phone", "-mobile")}},
        }

    with open(os.path.join(ROOT, "src/data/devices.json"), "w") as f:
        json.dump(cfg, f, indent=2)
        f.write("\n")

    if a.debug:
        dbg = cv2.cvtColor(poster, cv2.COLOR_RGBA2BGRA)
        for sc in (laptop, phone):
            if sc:
                cv2.polylines(dbg, [sc["quad"].astype(np.int32)], True, (0, 0, 255, 255), 2)
        cv2.imwrite(a.debug, dbg)
    print(json.dumps(cfg, indent=1))


if __name__ == "__main__":
    main()
