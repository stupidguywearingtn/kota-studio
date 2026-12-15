#!/usr/bin/env python3
"""Captures d'écran section par section -> vidéo 60 i/s qui « défile » de l'une à l'autre :
pause sur chaque section, puis glissement adouci vers la suivante (comme un vrai scroll).
Usage : python3 -I shots2video.py out_base img1 img2 ... [--w 1280]
Sortie : out_base.mp4, out_base.webm, out_base-poster.webp"""
import subprocess, sys
from PIL import Image

args = sys.argv[1:]
W = 1280
if "--w" in args:
    i = args.index("--w"); W = int(args[i + 1]); del args[i:i + 2]
out, files = args[0], args[1:]
FPS, HOLD, MOVE = 60, 1.5, 0.85

imgs = []
for f in files:
    im = Image.open(f).convert("RGB")
    imgs.append(im.resize((W, round(im.height * W / im.width)), Image.LANCZOS))
H = sorted(i.height for i in imgs)[len(imgs) // 2]
H -= H % 2
# Chaque section est recadrée à la même hauteur (centre) puis empilée.
tiles = []
for im in imgs:
    if im.height >= H:
        top = (im.height - H) // 2
        tiles.append(im.crop((0, top, W, top + H)))
    else:
        c = Image.new("RGB", (W, H), (10, 10, 10)); c.paste(im, (0, (H - im.height) // 2)); tiles.append(c)
canvas = Image.new("RGB", (W, H * len(tiles)))
for k, t in enumerate(tiles):
    canvas.paste(t, (0, k * H))

ease = lambda t: 4 * t * t * t if t < 0.5 else 1 - (-2 * t + 2) ** 3 / 2
seg = HOLD + MOVE
dur = seg * (len(tiles) - 1) + HOLD + 0.6
frames = int(dur * FPS)
ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                       "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out + ".mp4"], stdin=subprocess.PIPE)
for f in range(frames):
    t = f / FPS
    k = min(int(t // seg), len(tiles) - 1)
    local = t - k * seg
    y = k * H
    if local > HOLD and k < len(tiles) - 1:
        y += ease(min(1, (local - HOLD) / MOVE)) * H
    y = round(y)
    ff.stdin.write(canvas.crop((0, y, W, y + H)).tobytes())
    if f == 0:
        tiles[0].save(out + "-poster.webp", quality=80)
ff.stdin.close(); ff.wait()
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", out + ".mp4", "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1", "-cpu-used", "3", out + ".webm"])
print(out, W, H, round(dur, 1))
