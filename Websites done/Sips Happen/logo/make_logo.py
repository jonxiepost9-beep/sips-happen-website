"""Builds the Sips Happen logo (SVG with outlined text, plus PNG). Font: Cooper Black."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from PIL import Image, ImageDraw, ImageFont

FONT = "C:/Windows/Fonts/COOPBL.TTF"
BLUSH, WINE, ROSE = "#F3C2C6", "#55182B", "#C8385F"
S = 1000
f = TTFont(FONT); gs = f.getGlyphSet(); cmap = f.getBestCmap()
kern = {}
if "kern" in f:
    for t in f["kern"].kernTables: kern.update(t.kernTable)
assert 0x131 in cmap, "no dotless i"

def layout(text):
    x, out, prev = 0, [], None
    for c in text:
        g = cmap[ord(c)]
        x += kern.get((prev, g), 0)
        out.append((g, x, c)); x += gs[g].width; prev = g
    return out

def bounds(line):
    bp = BoundsPen(gs)
    for g, x, _ in line: gs[g].draw(TransformPen(bp, (1, 0, 0, 1, x, 0)))
    return bp.bounds

top, bot = layout("S\u0131ps"), layout("Happen")
scale = 660 / (bounds(bot)[2] - bounds(bot)[0])

def place(line, baseline):
    b = bounds(line)
    return S / 2 - scale * (b[0] + b[2]) / 2, baseline

pt, pb = place(top, 512), place(bot, 690)
paths = []
for line, (ox, oy) in ((top, pt), (bot, pb)):
    for g, x, _ in line:
        p = SVGPathPen(gs)
        gs[g].draw(TransformPen(p, (scale, 0, 0, -scale, ox + x * scale, oy)))
        paths.append(p.getCommands())

# wine drop sits where the dot of the i would be
g, x, _ = top[1]
bp = BoundsPen(gs); gs[g].draw(bp); ib = bp.bounds
cx = pt[0] + scale * (x + (ib[0] + ib[2]) / 2)
base = pt[1] - scale * ib[3] - 13          # bottom of the drop
r, h = 28, 84
def cubic(p0, p1, p2, p3, n=60):
    return [tuple((1-t)**3*p0[k] + 3*(1-t)**2*t*p1[k] + 3*(1-t)*t*t*p2[k] + t**3*p3[k] for k in (0, 1))
            for t in (i / n for i in range(n + 1))]
tip, cy = (cx + 8, base - h), base - r
segs = [
    (tip, (cx + 14, cy - 40), (cx + r, cy - 24), (cx + r, cy)),
    ((cx + r, cy), (cx + r, cy + .55*r), (cx + .55*r, cy + r), (cx, cy + r)),
    ((cx, cy + r), (cx - .55*r, cy + r), (cx - r, cy + .55*r), (cx - r, cy)),
    ((cx - r, cy), (cx - r, cy - 30), (cx - 6, cy - 34), tip),
]
drop = "M%.1f %.1f" % tip + "".join("C%.1f %.1f %.1f %.1f %.1f %.1f" % (*a, *b, *c) for _, a, b, c in segs) + "Z"

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" role="img" aria-label="Sips Happen">'
       f'<circle cx="500" cy="500" r="500" fill="{BLUSH}"/>'
       f'<path fill="{WINE}" d="{"".join(paths)}"/><path fill="{ROSE}" d="{drop}"/></svg>')
open("sips-happen-logo.svg", "w").write(svg)

K = 3
img = Image.new("RGBA", (S*K, S*K), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
d.ellipse((0, 0, S*K - 1, S*K - 1), fill=BLUSH)
font = ImageFont.truetype(FONT, round(f["head"].unitsPerEm * scale * K), layout_engine=ImageFont.Layout.BASIC)
for line, (ox, oy) in ((top, pt), (bot, pb)):
    for _, x, c in line: d.text(((ox + x*scale)*K, oy*K), c, font=font, fill=WINE, anchor="ls")
d.polygon([(px*K, py*K) for s in segs for px, py in cubic(*s)], fill=ROSE)
img.resize((2000, 2000), Image.LANCZOS).save("sips-happen-logo.png")
