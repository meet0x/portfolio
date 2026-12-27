"""Turn the one-page resume PDF into public/sheet/sheet.v3.html, used by the print view.

Needs pymupdf, fonttools and pillow.

python scripts/build-print-sheet.py <resume.pdf> <regular.otf> <bold.otf> [round-photo.png]

Text stays real text in the two fonts given (pick ones metric-compatible with the PDF's fonts).
Everything else on the page (rules, icons, symbol-font glyphs) is copied as vector paths.
"""
import base64, html, io, re, sys
from pathlib import Path

import fitz
from fontTools import subset
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import newTable
from PIL import Image

pdf, regular, bold = sys.argv[1:4]
photo = sys.argv[4] if len(sys.argv) > 4 else None
doc = fitz.open(pdf)
page = doc[0]
LIGATURES = str.maketrans({"\ufb00": "ff", "\ufb01": "fi", "\ufb02": "fl", "\ufb03": "ffi", "\ufb04": "ffl"})
is_text_font = lambda name: "Awesome" not in name and "Symbol" not in name
W, H = page.rect.width, page.rect.height
n = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
b64 = lambda b: base64.b64encode(b).decode()

texts, used, text_boxes = [], {400: set(), 600: set()}, []
for block in page.get_text("dict")["blocks"]:
    for line in block.get("lines", []):
        spans = line["spans"]
        for i, s in enumerate(spans):
            s["text"] = s["text"].translate(LIGATURES)
            if not s["text"].strip() or not is_text_font(s["font"]):
                continue
            text_boxes.append(fitz.Rect(s["bbox"]))
            # A lone space between two runs is its own span: keep it on the run before it.
            nxt = next((t["text"] for t in spans[i + 2:] if t["text"].strip()), "")
            end = s["bbox"][2]
            if i + 1 < len(spans) and not spans[i + 1]["text"].strip() and not nxt.startswith(" "):
                s["text"] = s["text"].rstrip() + " "
                end = spans[i + 1]["bbox"][2]
            weight = 600 if "Semi" in s["font"] or "Bold" in s["font"] else 400
            used[weight] |= set(s["text"])
            # Pin each run to its PDF width, so small metric differences never eat a word gap.
            texts.append(
                f'<text x="{n(s["origin"][0])}" y="{n(s["origin"][1])}" font-size="{n(s["size"])}" '
                f'font-weight="{weight}" fill="#{s["color"]:06x}" textLength="{n(end - s["origin"][0])}" '
                f'lengthAdjust="spacing">{html.escape(s["text"])}</text>'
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
for weight, file in ((400, regular), (600, bold)):
    opts = subset.Options(flavor="woff", layout_features=[])
    font = subset.load_font(file, opts)
    sub = subset.Subsetter(opts)
    sub.populate(text="".join(used[weight]))
    sub.subset(font)
    if "CFF " in font:
        to_truetype(font)
    out = io.BytesIO()
    font.flavor = "woff"
    font.save(out)
    faces.append(
        f'@font-face{{font-family:Sheet;font-weight:{weight};'
        f'src:url(data:font/woff;base64,{b64(out.getvalue())}) format("woff")}}'
    )

links = "".join(
    f'<a href="{html.escape(l["uri"])}" style="left:{n(l["from"].x0/W*100)}%;top:{n(l["from"].y0/H*100)}%;'
    f'width:{n(l["from"].width/W*100)}%;height:{n(l["from"].height/H*100)}%"></a>'
    for l in page.get_links() if l.get("uri")
)

# Graphics layer: the page with its text removed, exported as paths.
for box in text_boxes:
    page.add_redact_annot(box)
page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
image = ""
if photo and page.get_image_info():
    box = page.get_image_info()[0]["bbox"]
    page.add_redact_annot(fitz.Rect(box))
    page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_REMOVE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
    buf = io.BytesIO()
    Image.open(photo).resize((400, 400), Image.LANCZOS).save(buf, "WEBP", quality=86)
    image = (
        f'<image x="{n(box[0])}" y="{n(box[1])}" width="{n(box[2]-box[0])}" height="{n(box[3]-box[1])}" '
        f'href="data:image/webp;base64,{b64(buf.getvalue())}"/>'
    )
art = page.get_svg_image(text_as_path=True)
art = art[art.index("<svg"):]
head, rest = art.split(">", 1)
head = re.sub(r'\s(width|height)="[^"]*"', "", head).replace("<svg", '<svg x="0" y="0" width="100%" height="100%"', 1)
art = head + ">" + rest
out = (
    f'<style>{"".join(faces)}</style><svg viewBox="0 0 {n(W)} {n(H)}" font-family="Sheet">'
    f'{art}{image}{"".join(texts)}</svg>{links}'
)
dest = Path(__file__).parent.parent / "public/sheet/sheet.v3.html"
dest.write_text(out, encoding="utf8", newline="\n")
print(dest.name, len(out) // 1024, "KB;", len(texts), "text runs;", links.count("<a "), "links")
