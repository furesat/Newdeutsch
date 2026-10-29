"""Turkish supplement fonts for Estate Wars (dev-only; needs `pip install fonttools brotli`).

Lilita One and Fredoka (Google Fonts, OFL) have no Ğ ğ İ Ş ş. This builds tiny fonts that hold
only those five letters, composed from each font's own base letters and marks, so the page can
list them right after the original family and the browser takes just these characters from them.
OFL: modified versions must not use a Reserved Font Name (Lilita One reserves "Lilita"), hence "EW Display TR" and "EW Fredoka TR".

    python3 scripts/estate-fonts/build_tr_fonts.py <LilitaOne-Regular.ttf> <Fredoka[wdth,wght].ttf> <out-dir>
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent, GlyphCoordinates
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.subset import Subsetter, Options
from fontTools.varLib.instancer import instantiateVariableFont

TR = {0x011E: 'Gbreve', 0x011F: 'gbreve', 0x0130: 'Idotaccent', 0x015E: 'Scedilla', 0x015F: 'scedilla'}


def register(font, name):
    if name not in font.getGlyphOrder():
        order = font.getGlyphOrder() + [name]
        font.setGlyphOrder(order)
        font['glyf'].glyphOrder = order


def bounds(font, name):
    g = font['glyf'][name]
    g.recalcBounds(font['glyf'])
    return g.xMin, g.yMin, g.xMax, g.yMax


def composite(font, name, parts):
    """parts: [(glyph, dx, dy)]; advance and side bearing follow the first (base) glyph."""
    g = Glyph()
    g.numberOfContours = -1
    g.components = []
    for i, (child, dx, dy) in enumerate(parts):
        c = GlyphComponent()
        c.glyphName, c.x, c.y, c.flags = child, round(dx), round(dy), 0
        if i == 0:
            c.flags |= 0x0200  # USE_MY_METRICS
        g.components.append(c)
    register(font, name)
    font['glyf'][name] = g
    font['hmtx'][name] = font['hmtx'][parts[0][0]]


def add_outline(font, name, draw):
    pen = TTGlyphPen(font.getGlyphSet())
    draw(pen)
    register(font, name)
    font['glyf'][name] = pen.glyph()
    font['hmtx'][name] = (0, 0)


def cx(b):
    return (b[0] + b[2]) / 2


def finish(font, family, out):
    for table in ('cmap',):
        for sub in font[table].tables:
            if sub.isUnicode():
                sub.cmap.update(TR)
    name = font['name']
    for rec in list(name.names):
        if rec.nameID in (1, 3, 4, 6, 16, 17, 21, 22, 25):
            name.removeNames(nameID=rec.nameID)
    ps = family.replace(' ', '')
    for nid, val in ((1, family), (2, 'Regular'), (3, f'{ps}-TR'), (4, family), (6, ps)):
        name.setName(val, nid, 3, 1, 0x409)
    opts = Options()
    opts.flavor = 'woff2'
    opts.layout_features = []
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    opts.notdef_outline = False
    s = Subsetter(opts)
    s.populate(unicodes=list(TR))
    s.subset(font)
    font.flavor = 'woff2'
    font.save(out)
    print('wrote', out)


def lilita(path, fredoka_path, out_dir):
    f = TTFont(path)
    S, s, I, i, cedilla = (bounds(f, n) for n in ('S', 's', 'I', 'i', 'cedilla'))
    # Ç: the cedilla sits 10 units lower than the bare cedilla glyph (Ccedilla yMin -180 vs -170).
    composite(f, 'Scedilla', [('S', 0, 0), ('cedilla', cx(S) - cx(cedilla), -10)])
    composite(f, 'scedilla', [('s', 0, 0), ('cedilla', cx(s) - cx(cedilla), -10)])
    # Dot: the contour of "i" above the x-height; on capitals it sits where Ü's dieresis sits (bottom 746).
    gi = f['glyf']['i']
    coords, ends, _ = gi.getCoordinates(f['glyf'])
    start = 0
    dot = None
    for end in ends:
        pts = coords[start:end + 1]
        if min(y for _, y in pts) > f['OS/2'].sxHeight:
            dot = (start, end)
        start = end + 1
    dot_pts = coords[dot[0]:dot[1] + 1]
    dot_flags = gi.flags[dot[0]:dot[1] + 1]
    g = Glyph()
    g.numberOfContours = 1
    g.coordinates = GlyphCoordinates(dot_pts)
    g.flags = bytearray(dot_flags)
    g.endPtsOfContours = [len(dot_pts) - 1]
    g.program = None
    from fontTools.ttLib.tables import ttProgram
    g.program = ttProgram.Program()
    g.program.fromBytecode(b'')
    register(f, 'uni0307.ew')
    f['glyf']['uni0307.ew'] = g
    f['hmtx']['uni0307.ew'] = (0, 0)
    d = bounds(f, 'uni0307.ew')
    composite(f, 'Idotaccent', [('I', 0, 0), ('uni0307.ew', cx(I) - cx(d), 746 - d[1])])
    # Breve: Lilita has none; borrow Fredoka Bold's breve, scaled to Lilita's heavier strokes.
    fr = instantiateVariableFont(TTFont(fredoka_path), {'wght': 700, 'wdth': 100})
    fb = fr.getGlyphSet()['uni0306']
    k = 1.3

    def draw_breve(pen):
        fb.draw(TransformPen(pen, (k, 0, 0, k, 0, 0)))

    add_outline(f, 'uni0306.ew', draw_breve)
    b = bounds(f, 'uni0306.ew')
    G, g_ = bounds(f, 'G'), bounds(f, 'g')
    # Same baseline for the mark as the dieresis: lowercase bottom 546 (ü), capitals 746 (Ü).
    composite(f, 'Gbreve', [('G', 0, 0), ('uni0306.ew', cx(G) - cx(b), 746 - b[1])])
    composite(f, 'gbreve', [('g', 0, 0), ('uni0306.ew', cx(g_) - cx(b), 546 - b[1])])
    finish(f, 'EW Display TR', f'{out_dir}/ew-display-tr.woff2')


def fredoka(path, out_dir):
    for wght in (500, 600, 700):
        f = instantiateVariableFont(TTFont(path), {'wght': wght, 'wdth': 100})
        gl = f['glyf']
        # Marks are drawn for lowercase; Ü raises its dieresis by the same amount the capitals need.
        cap_shift = next(c.y for c in gl['Udieresis'].components if c.glyphName == 'uni0308')
        ced_y = {n: next(c.y for c in gl[n].components if c.glyphName == 'uni0327') for n in ('Ccedilla', 'ccedilla')}
        m = {n: bounds(f, n) for n in ('uni0306', 'uni0307', 'uni0327', 'uni0308', 'G', 'g', 'I', 'S', 's')}
        composite(f, 'Gbreve', [('G', 0, 0), ('uni0306', cx(m['G']) - cx(m['uni0306']), cap_shift)])
        composite(f, 'gbreve', [('g', 0, 0), ('uni0306', cx(m['g']) - cx(m['uni0306']), 0)])
        # The dot sits on the dieresis' line, not 200 units over the dot's own lowercase height.
        composite(f, 'Idotaccent', [('I', 0, 0), ('uni0307', cx(m['I']) - cx(m['uni0307']), m['uni0308'][1] + cap_shift - m['uni0307'][1])])
        composite(f, 'Scedilla', [('S', 0, 0), ('uni0327', cx(m['S']) - cx(m['uni0327']), ced_y['Ccedilla'])])
        composite(f, 'scedilla', [('s', 0, 0), ('uni0327', cx(m['s']) - cx(m['uni0327']), ced_y['ccedilla'])])
        finish(f, 'EW Fredoka TR', f'{out_dir}/ew-fredoka-tr-{wght}.woff2')


if __name__ == '__main__':
    lilita_path, fredoka_path, out = sys.argv[1:4]
    lilita(lilita_path, fredoka_path, out)
    fredoka(fredoka_path, out)
