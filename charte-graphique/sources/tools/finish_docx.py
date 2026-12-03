"""Complète le .docx produit par build_docx.js et écrit le modèle en .docx et en .dotx.

Ajouts : styles de base explicites (Normal, police de paragraphe par défaut, tableau normal),
style de tableau « Tableau Risklogics » (style par défaut des nouveaux tableaux), liste à puces
liée au style « List Bullet », niveaux hiérarchiques des titres, langue française, thème de couleurs
et de polices de la charte (repris du modèle PowerPoint), polices EB Garamond et Poppins intégrées
au fichier (obfuscation prévue par la norme Office Open XML).

Usage, depuis le dossier sources :
python3 tools/finish_docx.py <base.docx> <modele.pptx> <chemin de sortie sans extension>
"""
import os, re, sys, uuid, zipfile

BASE, PPTX, OUT = sys.argv[1:4]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TTF = os.path.join(HERE, 'fonts', 'ttf')

zin = zipfile.ZipFile(BASE)
parts = {i.filename: zin.read(i.filename) for i in zin.infolist() if not i.filename.endswith('/')}
get = lambda p: parts[p].decode('utf-8')
def put(p, s): parts[p] = s.encode('utf-8')
def once(s, old, new):
    assert s.count(old) == 1, f'motif introuvable ou multiple : {old[:60]}'
    return s.replace(old, new)

BLUE, GOLD, LINE = '012D84', 'C38706', 'E3E6EC'

# ------------------------------------------------------------------ polices intégrées
EMBED = [  # nom de famille vu par Word, famille générique, fichiers par emplacement
    ('EB Garamond', 'roman', {'Regular': 'eb-garamond-400-normal', 'Bold': 'eb-garamond-700-normal', 'Italic': 'eb-garamond-400-italic'}),
    ('EB Garamond Medium', 'roman', {'Regular': 'eb-garamond-500-normal', 'Italic': 'eb-garamond-500-italic'}),
    ('EB Garamond SemiBold', 'roman', {'Regular': 'eb-garamond-600-normal'}),
    ('Poppins Light', 'swiss', {'Regular': 'poppins-300-normal'}),
    ('Poppins', 'swiss', {'Regular': 'poppins-400-normal', 'Bold': 'poppins-700-normal'}),
    ('Poppins SemiBold', 'swiss', {'Regular': 'poppins-600-normal'}),
]

def obfuscate(data, key):
    """XOR des 32 premiers octets avec la clé GUID lue de droite à gauche (ECMA-376, polices intégrées)."""
    k = bytes.fromhex(key.strip('{}').replace('-', ''))[::-1]
    b = bytearray(data)
    for i in range(32):
        b[i] ^= k[i % 16]
    return bytes(b)

ft = get('word/fontTable.xml')
root_open = re.match(r'(<\?xml[^>]*\?>)?\s*<w:fonts[^>]*>', ft).group(0)
root_open = re.sub(r'\s*/>$', '>', root_open)  # la table d'origine peut être un élément vide
ours = {name for name, _, _ in EMBED}
kept = [m.group(0) for m in re.finditer(r'<w:font w:name="([^"]+)".*?</w:font>', ft, re.S) if m.group(1) not in ours]
entries, rels, n = [], [], 0
for name, fam, slots in EMBED:
    emb = ''
    for slot in ('Regular', 'Bold', 'Italic', 'BoldItalic'):  # ordre imposé par le schéma
        if slot not in slots:
            continue
        n += 1
        key = '{' + str(uuid.uuid5(uuid.NAMESPACE_URL, f'risklogics-consulting/{name}/{slot}')).upper() + '}'
        data = open(os.path.join(TTF, slots[slot] + '.ttf'), 'rb').read()
        parts[f'word/fonts/font{n}.odttf'] = obfuscate(data, key)
        rels.append(f'<Relationship Id="rIdFont{n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font{n}.odttf"/>')
        emb += f'<w:embed{slot} r:id="rIdFont{n}" w:fontKey="{key}"/>'
    entries.append(f'<w:font w:name="{name}"><w:charset w:val="00"/><w:family w:val="{fam}"/><w:pitch w:val="variable"/>{emb}</w:font>')
put('word/fontTable.xml', root_open + ''.join(kept + entries) + '</w:fonts>')
put('word/_rels/fontTable.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + ''.join(rels) + '</Relationships>')

# ------------------------------------------------------------------ réglages du document
st = get('word/settings.xml')
st = once(st, '<w:displayBackgroundShape/>', '<w:displayBackgroundShape/><w:embedTrueTypeFonts/>')
st = once(st, '<w:evenAndOddHeaders w:val="false"/>',
          '<w:defaultTabStop w:val="709"/><w:defaultTableStyle w:val="TableauRisklogics"/><w:evenAndOddHeaders w:val="false"/>')
st = once(st, '</w:compat>', '</w:compat><w:themeFontLang w:val="fr-FR"/>'
          '<w:clrSchemeMapping w:bg1="light1" w:t1="dark1" w:bg2="light2" w:t2="dark2" w:accent1="accent1" w:accent2="accent2" '
          'w:accent3="accent3" w:accent4="accent4" w:accent5="accent5" w:accent6="accent6" w:hyperlink="hyperlink" '
          'w:followedHyperlink="followedHyperlink"/><w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/>')
put('word/settings.xml', st)

# ------------------------------------------------------------------ styles
sy = get('word/styles.xml')
sy = once(sy, '<w:szCs w:val="20"/></w:rPr></w:rPrDefault>',
          '<w:szCs w:val="20"/><w:lang w:val="fr-FR" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault>')
base_styles = (
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
    '<w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/>'
    '<w:uiPriority w:val="1"/><w:semiHidden/><w:unhideWhenUsed/></w:style>'
    '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/>'
    '<w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/>'
    '<w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
    '<w:style w:type="numbering" w:default="1" w:styleId="NoList"><w:name w:val="No List"/><w:uiPriority w:val="99"/>'
    '<w:semiHidden/><w:unhideWhenUsed/></w:style>')
first = sy.index('<w:style ')
sy = sy[:first] + base_styles + sy[first:]
# « Strong » est un style de caractère dans Word (docx-js l'écrit en style de paragraphe)
sy, k = re.subn(r'<w:style w:type="paragraph" w:styleId="Strong">.*?</w:style>',
                '<w:style w:type="character" w:styleId="Strong"><w:name w:val="Strong"/><w:basedOn w:val="DefaultParagraphFont"/>'
                '<w:uiPriority w:val="22"/><w:qFormat/><w:rPr><w:rFonts w:ascii="Poppins SemiBold" w:hAnsi="Poppins SemiBold" '
                'w:cs="Poppins SemiBold"/></w:rPr></w:style>', sy, flags=re.S)
assert k == 1
# niveaux hiérarchiques des titres (navigation et table des matières)
for lvl in range(1, 7):
    sy, k = re.subn(rf'(<w:style w:type="paragraph" w:styleId="Heading{lvl}">.*?)</w:pPr>',
                    rf'\1<w:outlineLvl w:val="{lvl - 1}"/></w:pPr>', sy, count=1, flags=re.S)
    assert k == 1, lvl
# liste à puces : le style « List Bullet » porte la numérotation or de la charte
sy, k = re.subn(r'(<w:style w:type="paragraph" w:styleId="ListBullet">.*?<w:pPr>)', r'\1<w:numPr><w:numId w:val="2"/></w:numPr>', sy, count=1, flags=re.S)
assert k == 1
table_style = (
    '<w:style w:type="table" w:styleId="TableauRisklogics"><w:name w:val="Tableau Risklogics"/><w:basedOn w:val="TableNormal"/>'
    '<w:uiPriority w:val="40"/><w:qFormat/>'
    '<w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>'
    '<w:rPr><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr>'
    '<w:tblPr><w:tblStyleRowBandSize w:val="1"/><w:tblStyleColBandSize w:val="1"/>'
    f'<w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="{LINE}"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="{LINE}"/>'
    f'<w:insideH w:val="single" w:sz="4" w:space="0" w:color="{LINE}"/></w:tblBorders>'
    '<w:tblCellMar><w:top w:w="85" w:type="dxa"/><w:left w:w="113" w:type="dxa"/><w:bottom w:w="85" w:type="dxa"/>'
    '<w:right w:w="113" w:type="dxa"/></w:tblCellMar></w:tblPr>'
    '<w:tblStylePr w:type="firstRow"><w:rPr><w:rFonts w:ascii="Poppins SemiBold" w:hAnsi="Poppins SemiBold" w:cs="Poppins SemiBold"/>'
    '<w:color w:val="FFFFFF"/></w:rPr><w:trPr><w:tblHeader/></w:trPr>'
    f'<w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="{BLUE}"/></w:tcPr></w:tblStylePr>'
    '<w:tblStylePr w:type="lastRow"><w:rPr><w:rFonts w:ascii="Poppins SemiBold" w:hAnsi="Poppins SemiBold" w:cs="Poppins SemiBold"/>'
    f'<w:color w:val="{BLUE}"/></w:rPr><w:tcPr><w:tcBorders><w:top w:val="single" w:sz="8" w:space="0" w:color="{BLUE}"/></w:tcBorders></w:tcPr></w:tblStylePr>'
    '<w:tblStylePr w:type="firstCol"><w:rPr><w:rFonts w:ascii="Poppins" w:hAnsi="Poppins" w:cs="Poppins"/></w:rPr></w:tblStylePr>'
    '</w:style>')
sy = once(sy, '</w:styles>', table_style + '</w:styles>')
put('word/styles.xml', sy)

nb = get('word/numbering.xml')
assert '<w:abstractNum w:abstractNumId="2"' in nb and '•' in nb
nb = once(nb, '</w:numbering>', '<w:num w:numId="2"><w:abstractNumId w:val="2"/></w:num></w:numbering>')
put('word/numbering.xml', nb)

# ------------------------------------------------------------------ thème (repris du modèle PowerPoint)
theme = zipfile.ZipFile(PPTX).read('ppt/theme/theme1.xml').decode('utf-8')
theme = re.sub(r'(<a:majorFont><a:latin typeface=")[^"]*', r'\1EB Garamond Medium', theme, count=1)
theme = re.sub(r'(<a:minorFont><a:latin typeface=")[^"]*', r'\1Poppins Light', theme, count=1)
put('word/theme/theme1.xml', theme)
dr = get('word/_rels/document.xml.rels')
dr = once(dr, '</Relationships>', '<Relationship Id="rIdTheme1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/></Relationships>')
put('word/_rels/document.xml.rels', dr)

ct = get('[Content_Types].xml')
ct = once(ct, '</Types>', '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/>'
          '<Override PartName="/word/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/></Types>')

# ------------------------------------------------------------------ ordre des bordures de paragraphe
# docx-js écrit haut, bas, gauche, droite ; le schéma impose haut, gauche, bas, droite, entre, barre.
BDR_ORDER = ['top', 'left', 'bottom', 'right', 'between', 'bar']
def reorder_pbdr(xml):
    def fix(m):
        items = re.findall(r'<w:(top|left|bottom|right|between|bar)\b[^>]*/>', m.group(1))
        elems = re.findall(r'<w:(?:top|left|bottom|right|between|bar)\b[^>]*/>', m.group(1))
        assert len(items) == len(elems) and ''.join(elems) == m.group(1)
        return '<w:pBdr>' + ''.join(e for _, e in sorted(zip(items, elems), key=lambda t: BDR_ORDER.index(t[0]))) + '</w:pBdr>'
    return re.sub(r'<w:pBdr>(.*?)</w:pBdr>', fix, xml, flags=re.S)
for name in list(parts):
    if name.startswith('word/') and name.endswith('.xml'):
        put(name, reorder_pbdr(get(name)))

# ------------------------------------------------------------------ écriture .docx et .dotx
MAIN_DOC = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml'
MAIN_TPL = 'application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml'
assert ct.count(MAIN_DOC) == 1
for ext, content_types in (('docx', ct), ('dotx', ct.replace(MAIN_DOC, MAIN_TPL))):
    path = f'{OUT}.{ext}'
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', content_types)
        for name in sorted(p for p in parts if p != '[Content_Types].xml'):
            z.writestr(name, parts[name])
    print(ext, path, os.path.getsize(path))
