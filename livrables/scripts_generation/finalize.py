"""Nettoyage du paquet DOCX : ordre des reglages, polices du theme, table des polices, puces.
Objectif : aucune police declaree autre que Broaven et Manrope."""
import re, sys, zipfile, shutil, os

FONT_TABLE = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
              '<w:fonts xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
              'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
              '<w:font w:name="Manrope"><w:family w:val="swiss"/><w:pitch w:val="variable"/></w:font>'
              '<w:font w:name="Broaven"><w:family w:val="swiss"/><w:pitch w:val="variable"/></w:font>'
              '</w:fonts>')
AFTER = ['hdrShapeDefaults', 'footnotePr', 'endnotePr', 'compat', 'docVars', 'rsids', 'mathPr', 'attachedSchema',
         'themeFontLang', 'clrSchemeMapping', 'doNotIncludeSubdocsInStats', 'doNotAutoCompressPictures', 'forceUpgrade',
         'captions', 'readModeInkLockDown', 'smartTagType', 'schemaLibrary', 'shapeDefaults', 'doNotEmbedSmartTags',
         'decimalSymbol', 'listSeparator']


def fix_settings(x):
    x = re.sub(r'<w:updateFields [^>]*/>', '', x)
    pos = min((x.find('<w:' + t) for t in AFTER if x.find('<w:' + t) >= 0), default=x.find('</w:settings>'))
    x = x[:pos] + '<w:updateFields w:val="true"/>' + x[pos:]
    x = re.sub(r'<w:zoom(?![^>]*w:percent)([^>]*)/>', r'<w:zoom w:percent="100"\1/>', x)
    x = re.sub(r'<m:mathPr>.*?</m:mathPr>', '', x, flags=re.S)
    return x


def fix_theme(x):
    x = re.sub(r'(<a:majorFont>\s*<a:latin typeface=")[^"]*"', r'\1Broaven"', x)
    x = re.sub(r'(<a:minorFont>\s*<a:latin typeface=")[^"]*"', r'\1Manrope"', x)
    x = re.sub(r'<a:font script="[^"]*" typeface="[^"]*"/>', '', x)
    return x


def fix_fonts_attr(x):
    def one(m):
        return re.sub(r'(w:(?:ascii|hAnsi|cs|eastAsia))="(?!Broaven|Manrope)[^"]*"', r'\1="Manrope"', m.group(0))
    return re.sub(r'<w:rFonts [^>]*/>', one, x)


ORDER = {
    'pPr': 'pStyle keepNext keepLines pageBreakBefore framePr widowControl numPr suppressLineNumbers pBdr shd tabs '
           'suppressAutoHyphens kinsoku wordWrap overflowPunct topLinePunct autoSpaceDE autoSpaceDN bidi adjustRightInd '
           'snapToGrid spacing ind contextualSpacing mirrorIndents suppressOverlap jc textDirection textAlignment '
           'textboxTightWrap outlineLvl divId cnfStyle rPr sectPr pPrChange',
    'rPr': 'rStyle rFonts b bCs i iCs caps smallCaps strike dstrike outline shadow emboss imprint noProof snapToGrid '
           'vanish webHidden color spacing w kern position sz szCs highlight u effect bdr shd fitText vertAlign rtl cs em '
           'lang eastAsianLayout specVanish oMath',
    'tcPr': 'cnfStyle tcW gridSpan hMerge vMerge tcBorders shd noWrap tcMar textDirection tcFitText vAlign hideMark',
    'tblPr': 'tblStyle tblpPr tblOverlap bidiVisual tblStyleRowBandSize tblStyleColBandSize tblW jc tblCellSpacing '
             'tblInd tblBorders shd tblLayout tblCellMar tblLook tblCaption tblDescription',
    'trPr': 'cnfStyle divId gridBefore gridAfter wBefore wAfter cantSplit trHeight tblHeader tblCellSpacing jc hidden',
}
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'


def reorder(data):
    from lxml import etree
    root = etree.fromstring(data)
    for tag, seq in ORDER.items():
        rank = {W + n: i for i, n in enumerate(seq.split())}
        for el in root.iter(W + tag):
            kids = list(el)
            if any(k.tag not in rank for k in kids if isinstance(k.tag, str)):
                continue
            srt = sorted(kids, key=lambda k: rank.get(k.tag, 999))
            if srt != kids:
                for k in kids:
                    el.remove(k)
                for k in srt:
                    el.append(k)
    return etree.tostring(root, xml_declaration=True, encoding='UTF-8', standalone=True)


def fix_numbering(x):
    x = fix_fonts_attr(x).replace('w:val=""', 'w:val="•"').replace('w:val=""', 'w:val="▪"')
    return re.sub(r'<w:lvlText w:val="o"/>', '<w:lvlText w:val="◦"/>', x)


def finalize(path):
    tmp = path + '.tmp'
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
        for it in zin.infolist():
            if it.filename.endswith('/'):
                continue
            data = zin.read(it.filename)
            n = it.filename
            if n == 'word/settings.xml':
                data = fix_settings(data.decode()).encode()
            elif n == 'word/theme/theme1.xml':
                data = fix_theme(data.decode()).encode()
            elif n == 'word/fontTable.xml':
                data = FONT_TABLE.encode()
            elif n == 'word/numbering.xml':
                data = fix_numbering(data.decode()).encode()
            elif n in ('word/styles.xml', 'word/stylesWithEffects.xml'):
                data = fix_fonts_attr(data.decode()).encode()
            if re.fullmatch(r'word/(document|header\d+|footer\d+|styles)\.xml', n):
                data = reorder(data)
            zout.writestr(it, data)
    shutil.move(tmp, path)


if __name__ == '__main__':
    finalize(sys.argv[1])
