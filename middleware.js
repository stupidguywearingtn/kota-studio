/* Protection côté serveur de l'espace privé /prive (Routing Middleware Vercel).

   - S'exécute AVANT que Vercel ne serve le moindre fichier de dist/prive/ :
     page, données, vidéos. Sans le bon mot de passe, rien ne sort.
   - Authentification HTTP Basic, vérifiée sur le serveur. Le mot de passe
     n'est jamais dans le code : il vient de la variable d'environnement
     Vercel KOTA_PRIVE_PASSWORD (identifiant : KOTA_PRIVE_USER, « kota » par défaut).
   - Si la variable n'est pas définie, la galerie est OUVERTE sans mot de passe
     (choix du 15/12/2026), toujours en noindex. La définir suffit à la protéger.
   - Le reste du site n'est pas concerné (matcher limité à /prive). */

export const config = {
  matcher: ["/prive", "/prive/:path*"],
};

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow, noarchive", "Cache-Control": "no-store" };

function safeEqual(a, b) {
  // comparaison à temps constant (évite de deviner le mot de passe caractère par caractère)
  const enc = new TextEncoder();
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

export default function middleware(request) {
  const pass = process.env.KOTA_PRIVE_PASSWORD;
  const user = process.env.KOTA_PRIVE_USER || "kota";

  // MODE OUVERT (choix de Yanis, 15/12/2026) : tant que KOTA_PRIVE_PASSWORD n'est pas
  // définie dans Vercel, la galerie est accessible sans mot de passe (toujours en noindex).
  // Pour la protéger : définir KOTA_PRIVE_PASSWORD (12 caractères minimum) puis redéployer.
  if (!pass) {
    const url = new URL(request.url);
    if (url.pathname === "/prive") {
      url.pathname = "/prive/";
      return new Response(null, { status: 308, headers: { ...NOINDEX, Location: url.toString() } });
    }
    return; // accès libre
  }
  if (pass.length < 12) {
    return new Response("Espace privé fermé : mot de passe trop court (12 caractères minimum).", {
      status: 503,
      headers: { ...NOINDEX, "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const header = request.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    let decoded = "";
    try {
      decoded = atob(header.slice(6));
    } catch {
      decoded = "";
    }
    const i = decoded.indexOf(":");
    if (i > -1 && safeEqual(decoded.slice(0, i), user) & safeEqual(decoded.slice(i + 1), pass)) {
      // « /prive » sans barre finale : on ajoute la barre pour que les chemins relatifs
      // (./style.css, ./app.js, ./data.json, media/…) pointent bien dans /prive/.
      const url = new URL(request.url);
      if (url.pathname === "/prive") {
        url.pathname = "/prive/";
        return new Response(null, { status: 308, headers: { ...NOINDEX, Location: url.toString() } });
      }
      return; // autorisé : Vercel sert le fichier demandé
    }
  }

  return new Response("Accès réservé.", {
    status: 401,
    headers: {
      ...NOINDEX,
      "Content-Type": "text/plain; charset=utf-8",
      "WWW-Authenticate": 'Basic realm="Kota Studio - espace prive", charset="UTF-8"',
    },
  });
}
