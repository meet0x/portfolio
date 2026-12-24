"""Turn the one-page resume PDF into public/sheet/sheet.v2.html, used by the print view.

Needs pymupdf, fonttools and pillow.

python scripts/build-print-sheet.py <resume.pdf> <font-dir> <round-photo.png>
"""
import base64, html, io, sys
from pathlib import Path

import fitz
from fontTools import subset
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import newTable
from PIL import Image

pdf, fonts, photo = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
page = fitz.open(pdf)[0]
W, H = page.rect.width, page.rect.height
n = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
b64 = lambda b: base64.b64encode(b).decode()

texts, used = [], {400: set(), 600: set()}
for block in page.get_text("dict")["blocks"]:
    for line in block.get("lines", []):
        spans = line["spans"]
        for i, s in enumerate(spans):
            if not s["text"].strip():
                continue
            # A lone space between two runs is its own span: keep it on the run before it.
            if i + 1 < len(spans) and not spans[i + 1]["text"].strip():
                s["text"] = s["text"].rstrip() + " "
            weight = 600 if "Semi" in s["font"] or "Bold" in s["font"] else 400
            used[weight] |= set(s["text"])
            texts.append(
                f'<text x="{n(s["origin"][0])}" y="{n(s["origin"][1])}" font-size="{n(s["size"])}" '
                f'font-weight="{weight}" fill="#{s["color"]:06x}">{html.escape(s["text"])}</text>'
            )


def to_truetype(font):
    """Chrome saves CFF web fonts as Type 3, which some resume parsers misread. TrueType stays a real font."""
    glyphs, order = font.getGlyphSet(), font.getGlyphOrder()
    out = {}
    for name in order:
        pen = TTGlyphPen(glyphs)
        glyphs[name].draw(Cu2QuPen(pen, 0.5, reverse_direction=True))
        out[name] = pen.glyph()
    font["loca"], font["glyf"] = newTable("loca"), newTable("glyf")
    font["glyf"].glyphOrder, font["glyf"].glyphs = order, out
    for name in order:
        out[name].recalcBounds(font["glyf"])
        font["hmtx"][name] = (font["hmtx"][name][0], getattr(out[name], "xMin", 0))
    maxp = font["maxp"]
    maxp.tableVersion = 0x00010000
    for key in ("maxTwilightPoints", "maxStorage", "maxFunctionDefs", "maxInstructionDefs", "maxStackElements",
                "maxSizeOfInstructions", "maxComponentElements", "maxPoints", "maxContours",
                "maxCompositePoints", "maxCompositeContours", "maxComponentDepth"):
        setattr(maxp, key, 0)
    maxp.maxZones = 1
    font["post"].formatType, font["post"].extraNames, font["post"].mapping = 2.0, [], {}
    del font["CFF "]
    if "VORG" in font:
        del font["VORG"]
    font.sfntVersion = "\x00\x01\x00\x00"


faces = []
for weight, name in ((400, "IBMPlexSans-Regular.otf"), (600, "IBMPlexSans-SemiBold.otf")):
    opts = subset.Options(flavor="woff", layout_features=[])
    font = subset.load_font(str(fonts / name), opts)
    sub = subset.Subsetter(opts)
    sub.populate(text="".join(used[weight]))
    sub.subset(font)
    to_truetype(font)
    out = io.BytesIO()
    font.flavor = "woff"
    font.save(out)
    faces.append(
        f'@font-face{{font-family:Sheet;font-weight:{weight};'
        f'src:url(data:font/woff;base64,{b64(out.getvalue())}) format("woff")}}'
    )

rules = "".join(
    f'<rect x="{n(d["rect"].x0)}" y="{n(d["rect"].y0)}" width="{n(d["rect"].width)}" '
    f'height="{n(max(d["rect"].height, 0.4))}" fill="#1b3e5e"/>'
    for d in page.get_drawings()
)
box = page.get_image_info()[0]["bbox"]
buf = io.BytesIO()
Image.open(photo).resize((400, 400), Image.LANCZOS).save(buf, "WEBP", quality=86)
image = (
    f'<image x="{n(box[0])}" y="{n(box[1])}" width="{n(box[2]-box[0])}" height="{n(box[3]-box[1])}" '
    f'href="data:image/webp;base64,{b64(buf.getvalue())}"/>'
)
links = "".join(
    f'<a href="{html.escape(l["uri"])}" style="left:{n(l["from"].x0/W*100)}%;top:{n(l["from"].y0/H*100)}%;'
    f'width:{n(l["from"].width/W*100)}%;height:{n(l["from"].height/H*100)}%"></a>'
    for l in page.get_links() if l.get("uri")
)
out = (
    f'<style>{"".join(faces)}</style><svg viewBox="0 0 {n(W)} {n(H)}" font-family="Sheet">'
    f'{image}{rules}{"".join(texts)}</svg>{links}'
)
dest = Path(__file__).parent.parent / "public/sheet/sheet.v2.html"
dest.write_text(out, encoding="utf8", newline="\n")
print(dest.name, len(out) // 1024, "KB;", len(texts), "text runs;", links.count("<a "), "links;", rules.count("<rect"), "rules")
