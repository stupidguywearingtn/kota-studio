// Petit serveur statique (repli SPA sur index.html) : node serve.mjs <dist> <port>
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const [root, port] = process.argv.slice(2);
const T = { ".html":"text/html", ".js":"text/javascript", ".mjs":"text/javascript", ".css":"text/css", ".json":"application/json", ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".webp":"image/webp", ".avif":"image/avif", ".glb":"model/gltf-binary", ".gltf":"model/gltf+json", ".hdr":"application/octet-stream", ".exr":"application/octet-stream", ".mp4":"video/mp4", ".webm":"video/webm", ".woff2":"font/woff2", ".woff":"font/woff", ".ktx2":"image/ktx2", ".wasm":"application/wasm" };
http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); let f = path.join(root, p);
  if (!f.startsWith(path.resolve(root))) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) f = path.join(root, "index.html");
  r.writeHead(200, { "content-type": T[path.extname(f).toLowerCase()] || "application/octet-stream", "access-control-allow-origin": "*" });
  fs.createReadStream(f).pipe(r);
}).listen(+port, "127.0.0.1", () => console.log("serve", root, port));
