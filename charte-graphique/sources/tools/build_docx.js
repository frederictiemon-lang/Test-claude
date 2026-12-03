// Modèle Word Risklogics Consulting : page de garde + page intérieure vierge, styles de la charte (chapitre 04).
// Usage : node tools/build_docx.js <dossier sources> <fichier .docx de sortie>
// Le fichier produit est ensuite complété par tools/finish_docx.py (polices intégrées, thème, style de tableau, .dotx).
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, SimpleField, PageNumber,
  Tab, TabStopType,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, TextWrappingType,
  AlignmentType, LevelFormat, BorderStyle, SectionType, LineRuleType,
} = require('docx');

const [SRC, OUT] = process.argv.slice(2);
const A = (f) => fs.readFileSync(path.join(SRC, 'docx_assets', f));

// Couleurs de la charte (chapitre 03)
const BLUE = '012D84', GOLD = 'C38706', INK = '1F2430', GREY = '6B7280', LINE = 'E3E6EC', SABLE = 'F6EDDA';
const WHITE80 = 'CCD5E6'; // blanc à 80 % sur bleu institutionnel
const WHITE70 = 'B3C0DA'; // blanc à 70 % sur bleu institutionnel

const mm = (v) => Math.round(v * 1440 / 25.4);   // millimètres vers twips
const px = (v) => Math.round(v / 25.4 * 96);      // millimètres vers pixels (images docx-js)
const pt = (v) => Math.round(v * 2);              // points vers demi-points
const LOGO_RATIO = 1747.19 / 408.12;              // proportions du logo de référence

const svgImage = (name, wmm, hmm, extra = {}) => new ImageRun({
  type: 'svg', data: A(name + '.svg'),
  fallback: { type: 'png', data: A(name + '.png') },
  transformation: { width: px(wmm), height: px(hmm) },
  altText: extra.altText, floating: extra.floating,
});

// ---------------------------------------------------------------- styles
const styles = {
  default: {
    document: {
      run: { font: 'Poppins Light', size: pt(10), color: INK },
      paragraph: { spacing: { after: 120, line: 300, lineRule: LineRuleType.AT_LEAST } },
    },
    heading1: {
      run: { font: 'EB Garamond Medium', size: pt(28), color: BLUE, bold: false },
      paragraph: { spacing: { before: 360, after: 160, line: Math.round(28 * 20 * 1.15), lineRule: LineRuleType.EXACT }, keepNext: true, keepLines: true },
    },
    heading2: {
      run: { font: 'EB Garamond SemiBold', size: pt(16), color: BLUE, bold: false },
      paragraph: { spacing: { before: 280, after: 100, line: Math.round(16 * 20 * 1.2), lineRule: LineRuleType.EXACT }, keepNext: true, keepLines: true },
    },
    heading3: {
      run: { font: 'Poppins SemiBold', size: pt(10), color: BLUE, bold: false },
      paragraph: { spacing: { before: 200, after: 60 }, keepNext: true, keepLines: true },
    },
    heading4: {
      run: { font: 'Poppins SemiBold', size: pt(9), color: INK, bold: false, italics: false },
      paragraph: { spacing: { before: 160, after: 40 }, keepNext: true, keepLines: true },
    },
    heading5: {
      run: { font: 'Poppins SemiBold', size: pt(9), color: GREY, bold: false, italics: false },
      paragraph: { spacing: { before: 120, after: 40 }, keepNext: true, keepLines: true },
    },
    heading6: {
      run: { font: 'Poppins', size: pt(9), color: GREY, bold: false, italics: false },
      paragraph: { spacing: { before: 120, after: 40 }, keepNext: true, keepLines: true },
    },
    title: {
      run: { font: 'EB Garamond Medium', size: pt(40), color: BLUE },
      paragraph: { spacing: { before: 0, after: 240, line: Math.round(40 * 20 * 1.08), lineRule: LineRuleType.EXACT } },
    },
    hyperlink: { run: { color: BLUE, underline: { type: 'single', color: GOLD } } },
  },
  paragraphStyles: [
    { id: 'Surtitre', name: 'Surtitre', basedOn: 'Normal', next: 'Heading1', quickFormat: true,
      run: { font: 'Poppins SemiBold', size: pt(7), color: GOLD, allCaps: true, characterSpacing: 35 },
      paragraph: { spacing: { before: 240, after: 40 }, keepNext: true } },
    { id: 'ChiffreCle', name: 'Chiffre clé', basedOn: 'Normal', next: 'Caption', quickFormat: true,
      run: { font: 'EB Garamond', size: pt(36), color: GOLD },
      paragraph: { spacing: { before: 120, after: 0, line: Math.round(36 * 20 * 1.05), lineRule: LineRuleType.EXACT }, keepNext: true } },
    { id: 'Encadre', name: 'Encadré', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { font: 'EB Garamond', size: pt(13), color: BLUE },
      paragraph: {
        spacing: { before: 240, after: 240, line: Math.round(13 * 20 * 1.3), lineRule: LineRuleType.AT_LEAST },
        indent: { left: mm(4), right: mm(4) },
        // filets couleur sable en haut, en bas et à droite : marge intérieure de l'encadré (ordre imposé : haut, gauche, bas, droite)
        border: {
          top: { style: BorderStyle.SINGLE, size: 4, color: SABLE, space: 6 },
          left: { style: BorderStyle.SINGLE, size: 11, color: GOLD, space: 8 },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: SABLE, space: 6 },
          right: { style: BorderStyle.SINGLE, size: 4, color: SABLE, space: 8 },
        },
        shading: { type: 'clear', color: 'auto', fill: SABLE },
      } },
    { id: 'Caption', name: 'caption', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { font: 'Poppins', size: pt(7), color: GREY, italics: false, bold: false },
      paragraph: { spacing: { before: 60, after: 200, line: 204, lineRule: LineRuleType.AT_LEAST } } },
    { id: 'ListBullet', name: 'List Bullet', basedOn: 'Normal', next: 'ListBullet', quickFormat: true,
      paragraph: { spacing: { after: 60 }, indent: { left: mm(5), hanging: mm(4) } } },
    // page de garde
    { id: 'CouvSurtitre', name: 'Couverture Surtitre', basedOn: 'Normal', next: 'CouvTitre',
      run: { font: 'Poppins SemiBold', size: pt(8), color: GOLD, allCaps: true, characterSpacing: 45 },
      paragraph: { spacing: { before: 0, after: 0 }, keepNext: true } },
    { id: 'CouvTitre', name: 'Couverture Titre', basedOn: 'Normal', next: 'CouvSousTitre',
      run: { font: 'EB Garamond Medium', size: pt(40), color: 'FFFFFF' },
      paragraph: { spacing: { before: 0, after: mm(4), line: Math.round(40 * 20 * 1.08), lineRule: LineRuleType.EXACT }, keepNext: true } },
    { id: 'CouvSousTitre', name: 'Couverture Sous-titre', basedOn: 'Normal', next: 'CouvSousTitre',
      run: { font: 'EB Garamond', size: pt(15), color: WHITE80, italics: true },
      paragraph: { spacing: { before: 0, after: 0, line: Math.round(15 * 20 * 1.3), lineRule: LineRuleType.AT_LEAST } } },
    { id: 'CouvMentions', name: 'Couverture Mentions', basedOn: 'Normal', next: 'CouvMentions',
      run: { font: 'Poppins Light', size: pt(7.5), color: WHITE70 },
      paragraph: { spacing: { before: 0, after: 0 } } },
    // en-tête et pied de page des pages intérieures
    { id: 'EnteteRL', name: 'En-tête Risklogics', basedOn: 'Normal', next: 'EnteteRL',
      run: { font: 'Poppins', size: pt(7.5), color: GREY },
      paragraph: { spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO } } },
    { id: 'PiedRL', name: 'Pied de page Risklogics', basedOn: 'Normal', next: 'PiedRL',
      run: { font: 'Poppins', size: pt(7), color: GREY },
      paragraph: { spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO },
        border: { top: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 6 } } } },
  ],
};

const numbering = {
  config: [{
    reference: 'puces-risklogics',
    levels: [
      { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: mm(5), hanging: mm(4) } }, run: { color: GOLD, font: 'Poppins' } } },
      { level: 1, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: mm(10), hanging: mm(4) } }, run: { color: GREY, font: 'Poppins' } } },
    ],
  }],
};

// ---------------------------------------------------------------- section 1 : page de garde
const LOGO_W = 70, LOGO_H = LOGO_W / LOGO_RATIO;
const coverBackground = svgImage('couverture_fond', 210, 297, {
  altText: { name: 'Fond de couverture', title: 'Fond de couverture', description: 'Fond bleu institutionnel, motifs réseau et faisceau or' },
  floating: {
    horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 },
    verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 },
    behindDocument: true, allowOverlap: true, lockAnchor: true, layoutInCell: true,
    wrap: { type: TextWrappingType.NONE },
    zIndex: 0,
  },
});
const coverLogo = svgImage('logo_fond_fonce', LOGO_W, LOGO_H, {
  altText: { name: 'Logo Risklogics Consulting', title: 'Logo Risklogics Consulting', description: 'Logo Risklogics Consulting, version pour fond foncé' },
});

const COVER_TOP = 20; // marge haute de la page de garde (mm)
const TITLE_BLOCK_Y = 150; // position du surtitre, comme sur la couverture de rapport de la charte (mm)
const coverChildren = [
  new Paragraph({ spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO }, children: [coverBackground, coverLogo] }),
  new Paragraph({ style: 'CouvSurtitre', spacing: { before: mm(TITLE_BLOCK_Y - COVER_TOP - LOGO_H - 1.5) }, children: [new TextRun('[Type de document]')] }),
  // filet or de 16 mm sous le surtitre (bordure de paragraphe, retrait droit = largeur utile moins 16 mm)
  new Paragraph({
    spacing: { before: mm(5), after: mm(6), line: 40, lineRule: LineRuleType.EXACT },
    indent: { right: mm(170 - 16) },
    border: { bottom: { style: BorderStyle.SINGLE, size: 10, color: GOLD, space: 0 } },
    children: [new TextRun({ text: '', size: 2 })],
  }),
  new Paragraph({ style: 'CouvTitre', children: [new TextRun('[Titre du document]')] }),
  new Paragraph({ style: 'CouvSousTitre', children: [new TextRun('[Client] · [Période]')] }),
];

const coverFooter = new Footer({ children: [new Paragraph({ style: 'CouvMentions', tabStops: [{ type: TabStopType.RIGHT, position: mm(170) }], children: [
  new TextRun('Version [x] · [date]'),
  new TextRun({ children: [new Tab()] }),
  new TextRun('Confidentiel'),
] })] });
const emptyHeader = new Header({ children: [new Paragraph({ style: 'EnteteRL', children: [] })] });

// ---------------------------------------------------------------- section 2 : page intérieure vierge
const HLOGO_W = 36, HLOGO_H = HLOGO_W / LOGO_RATIO;
const innerHeader = new Header({ children: [
  new Paragraph({ style: 'EnteteRL', tabStops: [{ type: TabStopType.RIGHT, position: mm(165) }], children: [
    svgImage('logo_principal', HLOGO_W, HLOGO_H, { altText: { name: 'Logo Risklogics Consulting', title: 'Logo Risklogics Consulting', description: 'Logo Risklogics Consulting' } }),
    new TextRun({ children: [new Tab()] }),
    // reprend automatiquement le titre saisi sur la page de garde
    new SimpleField('STYLEREF  "Couverture Titre"  \\* MERGEFORMAT', '[Titre du document]'),
  ] }),
  new Paragraph({ style: 'EnteteRL', spacing: { before: mm(2.5) }, children: [
    svgImage('filet_entete', 165, 0.6, { altText: { name: 'Filet', title: 'Filet', description: 'Double filet bleu et or' } }),
  ] }),
] });
const innerFooter = new Footer({ children: [new Paragraph({ style: 'PiedRL', tabStops: [{ type: TabStopType.RIGHT, position: mm(165) }], children: [
  new TextRun('Risklogics Consulting · 25 BP 2305 Abidjan 25 · www.risklogicsconsult.com'),
  new TextRun({ children: [new Tab()] }),
  new TextRun({ children: [PageNumber.CURRENT], font: 'Poppins SemiBold', size: pt(8), color: BLUE }),
] })] });

const doc = new Document({
  creator: 'Risklogics Consulting',
  title: 'Modèle de document Risklogics Consulting',
  subject: 'Charte graphique v1.0',
  description: 'Page de garde et page intérieure. Saisir le titre sur la page de garde : il est repris dans l’en-tête des pages suivantes.',
  styles, numbering,
  sections: [
    {
      properties: {
        page: { size: { width: mm(210), height: mm(297) },
                margin: { top: mm(COVER_TOP), bottom: mm(22), left: mm(20), right: mm(20), header: mm(10), footer: mm(14) } },
      },
      headers: { default: emptyHeader },
      footers: { default: coverFooter },
      children: coverChildren,
    },
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: { width: mm(210), height: mm(297) },
                margin: { top: mm(32), bottom: mm(25), left: mm(25), right: mm(20), header: mm(12), footer: mm(10) } },
      },
      headers: { default: innerHeader },
      footers: { default: innerFooter },
      children: [new Paragraph({ children: [] })],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(OUT, buf); console.log('ok', OUT); });
