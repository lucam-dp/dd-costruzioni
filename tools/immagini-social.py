"""Anteprime social 1200x630 (assets/og/). Serve dopo aver aggiunto una pagina.
pip install pillow fonttools brotli
node tools/build.mjs && python3 tools/immagini-social.py && node tools/build.mjs"""
import io, json, os
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont, ImageOps
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
NAVY, TERRA = (28, 37, 64), (193, 96, 47)
def carattere(nome, size, peso):
    f = TTFont(f'{R}/assets/fonts/{nome}-latin.woff2'); f.flavor = None
    b = io.BytesIO(); f.save(b); b.seek(0)
    t = ImageFont.truetype(b, size)
    assi = t.get_variation_axes()
    t.set_variation_by_axes([peso if b'eight' in a['name'] else a['default'] for a in assi])
    return t
def righe(d, testo, font, larg):
    out = ['']
    for p in testo.split():
        prova = (out[-1] + ' ' + p).strip()
        if d.textlength(prova, font=font) <= larg: out[-1] = prova
        else: out.append(p)
    return [x for x in out if x]
os.makedirs(f'{R}/assets/og', exist_ok=True)
piccolo, grassetto = carattere('inter', 26, 500), carattere('inter', 26, 700)
for p in json.load(open(f'{R}/tools/pagine.json')):
    im = Image.new('RGB', (1200, 630), NAVY); d = ImageDraw.Draw(im)
    im.paste(ImageOps.fit(Image.open(f"{R}/assets/{p['foto']}.jpg"), (470, 630), centering=(0.5, 0.4)), (730, 0))
    for size in (62, 56, 50, 44):
        f = carattere('archivo', size, 700); rr = righe(d, p['titolo'], f, 600)
        if len(rr) <= 5 and all(d.textlength(r, font=f) <= 600 for r in rr): break
    d.rectangle((64, 80, 124, 86), fill=TERRA)
    y = 120
    for r in rr: d.text((64, y), r, font=f, fill='white'); y += int(size * 1.18)
    d.text((64, 500), 'DD Costruzioni Srls', font=grassetto, fill='white')
    d.text((64, 538), 'Sopralluogo e preventivo gratuiti', font=piccolo, fill=(200, 205, 220))
    im.save(f"{R}/assets/og/{p['file']}.jpg", quality=82, optimize=True)
