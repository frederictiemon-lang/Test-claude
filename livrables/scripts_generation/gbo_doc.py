"""Moteur de mise en page Word GBO AFRICA GROUP (python-docx)."""
import re, copy
from docx import Document
from docx.shared import Pt, Cm, RGBColor, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.enum.section import WD_SECTION, WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

HEAD, BODY = 'Broaven', 'Manrope'
VERT, NOIR, BLANC = 'C6F202', '000000', 'FFFFFF'
GC, GM, GF, CARD, LINE, TINT = 'ECECEC', '9A9A9A', '3A3A3A', 'F3F3F3', 'E0E0E0', 'F4FAD6'
A4W, A4H = Cm(21.0), Cm(29.7)
ML = MR = Cm(2.0)
TEXTW = 17.0
DOC_NAME = "GBÔ AFRICA GROUP · Document institutionnel et modèle global d'organisation · v1.0"


def rgb(h):
    return RGBColor.from_string(h)


def set_fonts(rpr_or_run, name):
    r = rpr_or_run
    rpr = r.get_or_add_rPr() if hasattr(r, 'get_or_add_rPr') else r
    rf = rpr.find(qn('w:rFonts'))
    if rf is None:
        rf = OxmlElement('w:rFonts'); rpr.insert(0, rf)
    for a in list(rf.attrib):
        del rf.attrib[a]
    for a in ('w:ascii', 'w:hAnsi', 'w:eastAsia', 'w:cs'):
        rf.set(qn(a), name)


def shade(el, fill):
    pr = el.get_or_add_tcPr() if hasattr(el, 'get_or_add_tcPr') else el
    s = pr.find(qn('w:shd'))
    if s is None:
        s = OxmlElement('w:shd'); pr.append(s)
    s.set(qn('w:val'), 'clear'); s.set(qn('w:color'), 'auto'); s.set(qn('w:fill'), fill)


def cell_borders(cell, **kw):
    """kw: top/bottom/left/right = (sz_eighths, color) or None (nil)."""
    tcPr = cell._tc.get_or_add_tcPr()
    b = tcPr.find(qn('w:tcBorders'))
    if b is None:
        b = OxmlElement('w:tcBorders'); tcPr.append(b)
    for side in ('top', 'left', 'bottom', 'right'):
        if side not in kw:
            continue
        e = b.find(qn(f'w:{side}'))
        if e is None:
            e = OxmlElement(f'w:{side}'); b.append(e)
        v = kw[side]
        if v is None:
            e.set(qn('w:val'), 'nil')
        else:
            e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), str(v[0])); e.set(qn('w:space'), '0'); e.set(qn('w:color'), v[1])
    # ordre schema : top, left, bottom, right
    order = {qn('w:top'): 0, qn('w:left'): 1, qn('w:bottom'): 2, qn('w:right'): 3}
    for e in sorted(list(b), key=lambda x: order.get(x.tag, 9)):
        b.remove(e); b.append(e)


def cell_margins(cell, top=60, bottom=60, left=100, right=100):
    tcPr = cell._tc.get_or_add_tcPr()
    m = OxmlElement('w:tcMar')
    for k, v in (('top', top), ('left', left), ('bottom', bottom), ('right', right)):
        e = OxmlElement(f'w:{k}'); e.set(qn('w:w'), str(v)); e.set(qn('w:type'), 'dxa'); m.append(e)
    tcPr.append(m)


def para_border(p, side='left', sz=24, color=VERT, space=6):
    pPr = p._p.get_or_add_pPr()
    b = pPr.find(qn('w:pBdr'))
    if b is None:
        b = OxmlElement('w:pBdr'); pPr.append(b)
    e = OxmlElement(f'w:{side}')
    e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), str(sz)); e.set(qn('w:space'), str(space)); e.set(qn('w:color'), color)
    b.append(e)


def keep_next(p, on=True):
    p.paragraph_format.keep_with_next = on


class GBODoc:
    def __init__(self, assets):
        self.A = assets
        self.doc = Document()
        self.fig_n = 0
        self.tab_n = 0
        self.docpr = 9000
        self._pbb = False
        _add = self.doc.add_paragraph
        def add_paragraph(*a, **k):
            par = _add(*a, **k)
            if self._pbb:
                par.paragraph_format.page_break_before = True
                self._pbb = False
            return par
        self.doc.add_paragraph = add_paragraph
        self._setup()

    # ------------------------------------------------------------------ styles
    def _style(self, name, font, size, color=NOIR, bold=False, before=0, after=6, line=None, keep=False, base=None, char=None):
        st = self.doc.styles
        try:
            s = st[name]
        except KeyError:
            from docx.enum.style import WD_STYLE_TYPE
            s = st.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
            s.base_style = st['Normal']
            s.quick_style = True
        s.font.size = Pt(size); s.font.bold = bold; s.font.italic = False
        s.font.color.rgb = rgb(color)
        set_fonts(s.element.get_or_add_rPr(), font)
        pf = s.paragraph_format
        pf.space_before = Pt(before); pf.space_after = Pt(after)
        if line:
            pf.line_spacing = line
        pf.keep_with_next = keep
        if char is not None:
            rpr = s.element.get_or_add_rPr()
            sp = OxmlElement('w:spacing'); sp.set(qn('w:val'), str(char)); rpr.append(sp)
        return s

    def _setup(self):
        d = self.doc
        sec = d.sections[0]
        sec.page_width, sec.page_height = A4W, A4H
        sec.left_margin, sec.right_margin = ML, MR
        sec.top_margin, sec.bottom_margin = Cm(2.6), Cm(2.0)
        sec.header_distance, sec.footer_distance = Cm(0.9), Cm(0.9)
        # theme fonts neutralises dans docDefaults
        rpd = d.styles.element.find(qn('w:docDefaults')).find(qn('w:rPrDefault')).find(qn('w:rPr'))
        set_fonts(rpd, BODY)
        lang = rpd.find(qn('w:lang'))
        if lang is None:
            lang = OxmlElement('w:lang'); rpd.append(lang)
        lang.set(qn('w:val'), 'fr-FR'); lang.set(qn('w:eastAsia'), 'fr-FR')
        n = self._style('Normal', BODY, 10, GF, after=7, line=1.22)
        n.paragraph_format.widow_control = True
        self._style('Heading 1', HEAD, 30, NOIR, before=0, after=14, line=1.0, keep=True)
        self._style('Heading 2', HEAD, 21, NOIR, before=0, after=12, line=1.02, keep=True)
        self._style('Heading 3', HEAD, 13, NOIR, before=16, after=7, line=1.05, keep=True)
        self._style('Heading 4', BODY, 10.5, NOIR, bold=True, before=11, after=4, keep=True)
        for i in (1, 2, 3, 4):
            self.doc.styles[f'Heading {i}'].paragraph_format.widow_control = True
        self._style('Surtitre', BODY, 8, GF, bold=True, before=0, after=6, keep=True, char=30)
        self._style('Chapeau', BODY, 11.5, NOIR, before=0, after=12, line=1.25)
        self._style('Caption', BODY, 8, GF, before=4, after=12)
        self._style('Source', BODY, 7.5, GM, before=0, after=8)
        self._style('List Bullet', BODY, 10, GF, after=4, line=1.2)
        self._style('Cellule', BODY, 8.5, GF, after=0, line=1.12)
        self._style('TOC Heading', HEAD, 21, NOIR, after=12)
        t1 = self._style('TOC 1', BODY, 10.5, NOIR, bold=True, before=9, after=3)
        t2 = self._style('TOC 2', BODY, 9.5, GF, before=0, after=2)
        for t in (t1, t2):
            t.paragraph_format.tab_stops.add_tab_stop(Cm(TEXTW), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)
        t2.paragraph_format.left_indent = Cm(0.6)
        # puces : couleur noire, retrait
        lb = d.styles['List Bullet']
        lb.paragraph_format.left_indent = Cm(0.6)
        lb.paragraph_format.first_line_indent = Cm(-0.4)
        # settings : mise a jour des champs a l'ouverture, langue
        st = d.settings.element
        uf = OxmlElement('w:updateFields'); uf.set(qn('w:val'), 'true'); st.append(uf)
        # proprietes
        cp = d.core_properties
        cp.title = "GBÔ AFRICA GROUP · Document institutionnel et modèle global d'organisation"
        cp.subject = "Document de référence : identité, architecture des pôles, gouvernance, organisation, pilotage"
        cp.author = 'GBÔ AFRICA GROUP'
        cp.keywords = 'GBÔ AFRICA GROUP; organisation; gouvernance; pôles; institutionnel'
        cp.language = 'fr-FR'
        for sn in ('Header', 'Footer'):
            self.doc.styles[sn].paragraph_format.tab_stops.clear_all()
        self._header_footer(sec, TEXTW)
        sec.different_first_page_header_footer = True

    # ---------------------------------------------------------- en-tete/pied
    def _header_footer(self, sec, width_cm):
        sec.header.is_linked_to_previous = False
        sec.footer.is_linked_to_previous = False
        h = sec.header
        p = h.paragraphs[0]
        p.text = ''
        p.paragraph_format.tab_stops.add_tab_stop(Cm(width_cm), WD_TAB_ALIGNMENT.RIGHT)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(); r.add_picture(self.A['logotype_black'], height=Cm(0.95))
        r = p.add_run('\tDOCUMENT INSTITUTIONNEL ET MODÈLE D\'ORGANISATION')
        self._fmt(r, BODY, 6.8, GM, bold=True, char=20)
        f = sec.footer
        p = f.paragraphs[0]; p.text = ''
        p.paragraph_format.tab_stops.add_tab_stop(Cm(width_cm), WD_TAB_ALIGNMENT.RIGHT)
        r = p.add_run(DOC_NAME); self._fmt(r, BODY, 7, GM)
        r = p.add_run('\t'); self._fmt(r, BODY, 7.5, GM)
        self._field(p, 'PAGE', NOIR, bold=True)
        r = p.add_run(' / '); self._fmt(r, BODY, 7.5, GM)
        self._field(p, 'NUMPAGES', GM)

    def _field(self, p, instr, color, bold=False):
        def mk(t):
            r = p.add_run(); self._fmt(r, BODY, 7.5, color, bold=bold)
            fc = OxmlElement('w:fldChar'); fc.set(qn('w:fldCharType'), t); r._r.append(fc)
        mk('begin')
        r = p.add_run(); self._fmt(r, BODY, 7.5, color, bold=bold)
        it = OxmlElement('w:instrText'); it.set(qn('xml:space'), 'preserve'); it.text = f' {instr} '; r._r.append(it)
        mk('separate')
        r = p.add_run('1'); self._fmt(r, BODY, 7.5, color, bold=bold)
        mk('end')

    def _fmt(self, r, font=None, size=None, color=None, bold=None, italic=None, char=None):
        if font:
            set_fonts(r._r, font)
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = rgb(color)
        if bold is not None:
            r.font.bold = bold
        if italic is not None:
            r.font.italic = italic
        if char:
            rpr = r._r.get_or_add_rPr(); sp = OxmlElement('w:spacing'); sp.set(qn('w:val'), str(char)); rpr.append(sp)
        return r

    # ------------------------------------------------------------- inline
    TOK = re.compile(r'(\*\*.+?\*\*|\[\[[VCAE]\]\]|\[\[S:[^\]]+\]\]|\[(?:CHA|FIT|ACA|EVE|SEC|TEC|DIR|EXT)[^\]]*\])')
    PILLS = {'V': 'À VALIDER', 'C': 'À CONFIRMER', 'A': 'À ARBITRER', 'E': 'EXISTANT'}

    @staticmethod
    def typo(text):
        text = re.sub(r' ([:;?!»])', '\u00a0\\1', text)
        text = text.replace('« ', '«\u00a0')
        for _ in range(2):
            text = re.sub(r'(\d) (\d{3})', '\\1\u00a0\\2', text)
        text = text.replace(' F CFA', '\u00a0F\u00a0CFA').replace(' %', '\u00a0%')
        assert '\u2014' not in text and '\u2013' not in text, text
        return text

    def rich(self, p, text, size=None, color=None, bold=False, font=None):
        text = self.typo(text)
        for part in self.TOK.split(text):
            if not part:
                continue
            if part.startswith('**'):
                r = p.add_run(part[2:-2]); self._fmt(r, font, size, NOIR if color in (None, GF) else color, bold=True)
            elif re.fullmatch(r'\[(?:CHA|FIT|ACA|EVE|SEC|TEC|DIR|EXT)[^\]]*\]', part):
                r = p.add_run(part.replace(' ', '\u00a0')); self._fmt(r, BODY, (size or 10) - 1.5, GM)
            elif part.startswith('[[S:'):
                r = p.add_run(' [' + part[4:-2] + ']'); self._fmt(r, BODY, (size or 10) - 2, GM)
            elif part.startswith('[['):
                lab = self.PILLS[part[2]]
                r = p.add_run(' ' + lab + ' ')
                self._fmt(r, BODY, max(6.5, (size or 10) - 2.5), NOIR, bold=True)
                shade(r._r.get_or_add_rPr(), VERT if part[2] != 'E' else GC)
            else:
                r = p.add_run(part); self._fmt(r, font, size, color, bold=bold or None)
        return p

    # --------------------------------------------------------------- blocs
    def p(self, text, style=None, align=None, after=None, before=None, keep=False, size=None, color=None):
        par = self.doc.add_paragraph(style=style)
        self.rich(par, text, size=size, color=color)
        if align == 'j':
            par.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        elif align == 'c':
            par.alignment = WD_ALIGN_PARAGRAPH.CENTER
        if after is not None:
            par.paragraph_format.space_after = Pt(after)
        if before is not None:
            par.paragraph_format.space_before = Pt(before)
        if keep:
            keep_next(par)
        return par

    def chapeau(self, text):
        par = self.p(text, 'Chapeau')
        return par

    def bullets(self, items, keep_last=False):
        out = []
        for i, it in enumerate(items):
            par = self.doc.add_paragraph(style='List Bullet')
            self.rich(par, it)
            out.append(par)
        if out:
            out[-1].paragraph_format.space_after = Pt(9)
        return out

    def numbered(self, items):
        for i, it in enumerate(items, 1):
            par = self.doc.add_paragraph()
            par.paragraph_format.left_indent = Cm(0.75); par.paragraph_format.first_line_indent = Cm(-0.75)
            par.paragraph_format.space_after = Pt(4)
            par.paragraph_format.tab_stops.add_tab_stop(Cm(0.75))
            r = par.add_run(f'{i:02d}\t'); self._fmt(r, BODY, 10, NOIR, bold=True)
            self.rich(par, it)
        par.paragraph_format.space_after = Pt(9)

    def h(self, level, text, label=None, page_break=False):
        if page_break:
            self.page_break()
        if label:
            s = self.doc.add_paragraph(style='Surtitre')
            r = s.add_run(label.upper()); self._fmt(r, BODY, 8, GF, bold=True)
            para_border(s, 'left', 28, VERT, 6)
        par = self.doc.add_paragraph(style=f'Heading {level}')
        r = par.add_run(text)
        return par

    def _trim_tail(self):
        """Supprime un paragraphe vide final (espaceur) qui pourrait deborder seul sur une page."""
        body = self.doc.element.body
        kids = [e for e in body if e.tag != qn('w:sectPr')]
        if not kids:
            return
        last = kids[-1]
        if last.tag != qn('w:p') or ''.join(last.itertext()).strip():
            return
        for tag in ('w:sectPr', 'w:drawing', 'w:br', 'w:fldChar', 'w:pict'):
            if last.findall('.//' + qn(tag)):
                return
        body.remove(last)

    def page_break(self):
        self._trim_tail()
        self._pbb = True

    def status(self, kind, text):
        """Ligne de statut : FAIT DOCUMENTÉ / PROPOSITION / ..."""
        par = self.doc.add_paragraph()
        par.paragraph_format.space_after = Pt(10)
        r = par.add_run(' ' + kind + ' '); self._fmt(r, BODY, 7, BLANC if kind != 'PROPOSITION' else NOIR, bold=True, char=10)
        shade(r._r.get_or_add_rPr(), NOIR if kind != 'PROPOSITION' else VERT)
        r = par.add_run('  '); self._fmt(r, BODY, 8)
        self.rich(par, text, size=8, color=GF)
        keep_next(par)
        return par

    # ------------------------------------------------------------ tableaux
    def _tbl_base(self, ncols, widths):
        t = self.doc.add_table(rows=0, cols=ncols)
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        t.autofit = False
        tblPr = t._tbl.tblPr
        pass  # tblLayout fixe deja pose par autofit=False
        tw = OxmlElement('w:tblW'); tw.set(qn('w:w'), str(int(sum(widths) * 567))); tw.set(qn('w:type'), 'dxa')
        old = tblPr.find(qn('w:tblW'))
        if old is not None:
            tblPr.remove(old)
        tblPr.append(tw)
        grid = t._tbl.tblGrid
        for gc, w in zip(grid.findall(qn('w:gridCol')), widths):
            gc.set(qn('w:w'), str(int(w * 567)))
        return t

    def table(self, headers, rows, widths, size=8.5, first_bold=True, caption=None, zebra=True, header_fill=NOIR,
              align_center_cols=(), keep=False):
        assert abs(sum(widths) - TEXTW) < 0.6 or sum(widths) <= 25.8, sum(widths)
        rows_all = ([headers] if headers else []) + rows
        keep = keep or len(rows_all) <= 9
        if caption:
            self.tab_n += 1
            cp = self.doc.add_paragraph(style='Caption')
            cp.paragraph_format.space_before = Pt(8); cp.paragraph_format.space_after = Pt(4)
            keep_next(cp)
            r = cp.add_run(f'Tableau {self.tab_n}. '); self._fmt(r, BODY, 8, NOIR, bold=True)
            self.rich(cp, caption, size=8, color=GF)
        t = self._tbl_base(len(widths), widths)
        for i, row in enumerate(rows_all):
            hdr = headers is not None and i == 0
            cells = t.add_row().cells
            tr = t.rows[-1]._tr
            trPr = tr.get_or_add_trPr()
            cs = OxmlElement('w:cantSplit'); trPr.append(cs)
            if hdr:
                th = OxmlElement('w:tblHeader'); trPr.append(th)
            for j, (c, val) in enumerate(zip(cells, row)):
                c.width = Cm(widths[j])
                cell_margins(c, 70, 70, 110, 110)
                c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER if hdr else WD_CELL_VERTICAL_ALIGNMENT.TOP
                par = c.paragraphs[0]; par.style = self.doc.styles['Cellule']
                if j in align_center_cols:
                    par.alignment = WD_ALIGN_PARAGRAPH.CENTER
                vals = val if isinstance(val, list) else [val]
                for k, v in enumerate(vals):
                    if k:
                        par = c.add_paragraph(style='Cellule')
                        par.paragraph_format.space_before = Pt(2)
                    if hdr:
                        r = par.add_run(str(v)); self._fmt(r, BODY, size - 0.5, BLANC, bold=True)
                    else:
                        self.rich(par, str(v), size=size, color=NOIR if (first_bold and j == 0) else GF,
                                  bold=first_bold and j == 0)
                if hdr:
                    shade(c._tc, header_fill)
                    cell_borders(c, top=None, bottom=None, left=None, right=None)
                else:
                    fill = (CARD if (i % 2 == (0 if headers else 1)) else BLANC) if zebra else BLANC
                    if first_bold and j == 0:
                        fill = GC if zebra else CARD
                    shade(c._tc, fill)
                    cell_borders(c, top=None, left=None, right=None, bottom=(4, LINE))
            if keep and i < len(rows_all) - 1:
                for c in cells:
                    for par in c.paragraphs:
                        keep_next(par)
        self._after_table(None)
        return t

    def _after_table(self, caption):
        if caption:
            self.tab_n += 1
            par = self.doc.add_paragraph(style='Caption')
            r = par.add_run(f'Tableau {self.tab_n}. '); self._fmt(r, BODY, 8, NOIR, bold=True)
            self.rich(par, caption, size=8, color=GF)
        else:
            par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(4)
            par.paragraph_format.line_spacing = 0.8

    def kv(self, rows, widths=(4.2, 12.8), size=8.8, caption=None):
        return self.table(None, rows, list(widths), size=size, first_bold=True, caption=caption)

    def callout(self, title, body, kind='principe', width=TEXTW):
        """kind: principe (gris), decision (vert pale), dark (noir), alerte (blanc borde)"""
        t = self._tbl_base(1, [width])
        c = t.add_row().cells[0]
        c.width = Cm(width)
        trPr = t.rows[0]._tr.get_or_add_trPr(); trPr.append(OxmlElement('w:cantSplit'))
        cell_margins(c, 150, 150, 240, 200)
        fill = {'principe': CARD, 'decision': TINT, 'dark': NOIR, 'alerte': BLANC}[kind]
        shade(c._tc, fill)
        cell_borders(c, top=None, bottom=None, right=None, left=(36, VERT))
        if kind == 'alerte':
            cell_borders(c, top=(6, GM), bottom=(6, GM), right=(6, GM), left=(36, VERT))
        par = c.paragraphs[0]; par.style = self.doc.styles['Cellule']
        par.paragraph_format.space_after = Pt(4)
        keep_next(par)
        r = par.add_run(title.upper()); self._fmt(r, BODY, 8, VERT if kind == 'dark' else NOIR, bold=True, char=15)
        items = body if isinstance(body, list) else [body]
        for it in items:
            pp = c.add_paragraph(style='Cellule')
            pp.paragraph_format.space_after = Pt(3)
            pp.paragraph_format.line_spacing = 1.2
            self.rich(pp, it, size=9.2, color=BLANC if kind == 'dark' else GF)
        par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(6)
        return t

    def keyfigs(self, figs, note=None):
        n = len(figs); w = TEXTW / n
        t = self._tbl_base(n, [w] * n)
        cells = t.add_row().cells
        for c, (num, lab) in zip(cells, figs):
            c.width = Cm(w)
            cell_margins(c, 120, 120, 120, 120)
            shade(c._tc, BLANC)
            cell_borders(c, top=(24, VERT), bottom=None, left=None, right=None)
            par = c.paragraphs[0]; par.style = self.doc.styles['Cellule']
            r = par.add_run(num.replace(' ', '\u00a0')); self._fmt(r, HEAD, 26 if n <= 4 else 22, NOIR)
            pp = c.add_paragraph(style='Cellule')
            self.rich(pp, lab, size=8, color=GF)
        self._after_table(None)
        if note:
            self.p(note, 'Source')

    def figure(self, path, caption, width=16.6, source=None):
        self.fig_n += 1
        par = self.doc.add_paragraph()
        par.alignment = WD_ALIGN_PARAGRAPH.CENTER
        par.paragraph_format.space_before = Pt(6); par.paragraph_format.space_after = Pt(2)
        keep_next(par)
        par.add_run().add_picture(path, width=Cm(width))
        cp = self.doc.add_paragraph(style='Caption')
        r = cp.add_run(f'Figure {self.fig_n}. '); self._fmt(r, BODY, 8, NOIR, bold=True)
        self.rich(cp, caption, size=8, color=GF)
        if source:
            self.rich(cp, '  ' + source, size=7.5, color=GM)

    # ------------------------------------------------------------- dessin
    def _anchor_bg(self, run, path, w=A4W, h=A4H):
        rId, _ = self.doc.part.get_or_add_image(path)
        self.docpr += 1
        xml = f'''<w:drawing {nsdecls('w', 'wp', 'a', 'pic', 'r')}><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="0" behindDoc="1" locked="1" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV><wp:extent cx="{int(w)}" cy="{int(h)}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="{self.docpr}" name="Fond {self.docpr}"/><wp:cNvGraphicFramePr/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="{self.docpr}" name="fond.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="{rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{int(w)}" cy="{int(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing>'''
        run._r.append(parse_xml(xml))

    def new_section(self, landscape=False, dark_first=False):
        self._trim_tail()
        sec = self.doc.add_section(WD_SECTION.NEW_PAGE)
        # le paragraphe qui porte la fin de section precedente : hauteur minimale
        for e in reversed(list(self.doc.element.body)):
            if e.tag == qn('w:p') and e.find('.//' + qn('w:sectPr')) is not None:
                pPr = e.find(qn('w:pPr'))
                sp = OxmlElement('w:spacing'); sp.set(qn('w:before'), '0'); sp.set(qn('w:after'), '0')
                sp.set(qn('w:line'), '20'); sp.set(qn('w:lineRule'), 'exact')
                pPr.insert(0, sp)
                rpr = OxmlElement('w:rPr'); sz = OxmlElement('w:sz'); sz.set(qn('w:val'), '2'); rpr.append(sz)
                pPr.find(qn('w:sectPr')).addprevious(rpr)
                break
        if landscape:
            sec.orientation = WD_ORIENT.LANDSCAPE
            sec.page_width, sec.page_height = A4H, A4W
            self._header_footer(sec, 25.7)
        else:
            sec.orientation = WD_ORIENT.PORTRAIT
            sec.page_width, sec.page_height = A4W, A4H
            self._header_footer(sec, TEXTW)
        sec.left_margin, sec.right_margin = ML, MR
        sec.top_margin, sec.bottom_margin = Cm(2.6), Cm(2.0)
        sec.different_first_page_header_footer = dark_first
        if dark_first:
            sec.first_page_header.is_linked_to_previous = False
            sec.first_page_footer.is_linked_to_previous = False
        return sec

    def divider(self, num, title, intro, chapters):
        """Page de transition noire (nouvelle section, 1re page sans en-tete)."""
        self.new_section(dark_first=True)
        par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(0)
        self._anchor_bg(par.add_run(), self.A['bg_divider'])
        par.paragraph_format.space_before = Pt(70)
        r = par.add_run('PARTIE'); self._fmt(r, BODY, 9, VERT, bold=True, char=60)
        par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(0); par.paragraph_format.line_spacing = 0.9
        r = par.add_run(num); self._fmt(r, HEAD, 96, VERT)
        hp = self.doc.add_paragraph(style='Heading 1')
        hp.paragraph_format.space_before = Pt(18)
        r = hp.add_run(f'{title}'); r.font.color.rgb = rgb(BLANC)
        par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(28)
        self.rich(par, intro, size=11.5, color=GC)
        for ch in chapters:
            par = self.doc.add_paragraph(); par.paragraph_format.space_after = Pt(5)
            par.paragraph_format.tab_stops.add_tab_stop(Cm(1.3))
            n, t = ch
            r = par.add_run(n + '\t'); self._fmt(r, BODY, 9.5, VERT, bold=True)
            r = par.add_run(t); self._fmt(r, BODY, 9.5, BLANC, bold=True)
        self.page_break()

    def toc(self, cached=None):
        par = self.doc.add_paragraph(style='TOC Heading')
        par.add_run('Sommaire')
        par = self.doc.add_paragraph()
        def fc(t):
            r = par.add_run(); e = OxmlElement('w:fldChar'); e.set(qn('w:fldCharType'), t)
            if t == 'begin':
                e.set(qn('w:dirty'), 'true')
            r._r.append(e); return r
        fc('begin')
        r = par.add_run(); it = OxmlElement('w:instrText'); it.set(qn('xml:space'), 'preserve')
        it.text = ' TOC \\o "1-2" \\h \\z \\u '; r._r.append(it)
        fc('separate')
        if cached:
            first = True
            for lvl, text, page in cached:
                pp = par if first else self.doc.add_paragraph()
                pp.style = self.doc.styles[f'TOC {lvl}']
                r = pp.add_run(f'{text}\t{page}')
                first = False
            par = pp
        else:
            r = par.add_run('Sommaire à générer : clic droit, puis « Mettre à jour les champs ».')
            self._fmt(r, BODY, 9, GM)
        fc('end')

    def save(self, path):
        self.doc.save(path)
        from finalize import finalize
        finalize(path)
