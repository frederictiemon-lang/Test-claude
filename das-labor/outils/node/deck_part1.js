// ===== Das Labor. · Projet de conquête commerciale territoriale · générateur pptxgenjs =====
const pptxgen = require('pptxgenjs');
const fs = require('fs');
const S = process.argv[2];
const OUTFILE = process.argv[3];
const IMG = `${S}/build/img`, WEB = `${S}/web/assets`;
const M = JSON.parse(fs.readFileSync(process.argv[4] || `${S}/build/model_values.json`, 'utf8'));
const MC = JSON.parse(fs.readFileSync(`${IMG}/map_counts.json`, 'utf8'));
const LM = JSON.parse(fs.readFileSync(`${IMG}/map_landmarks.json`, 'utf8'));
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.author = 'Cabinet conseil'; pres.company = 'Cabinet conseil'; pres.subject = 'Proposition de mission de conseil';
pres.title = 'Projet de conquête commerciale territoriale · Das Labor.';
const THEME = { name: 'Das Labor', headFontFace: 'Cabin', bodyFontFace: 'Arial',
  colors: { dk1: '2B3445', lt1: 'FFFFFF', dk2: '465F95', lt2: 'F2F5F8', accent1: '465F95', accent2: '9EC9E3', accent3: '2E3F66', accent4: '6F86B5', accent5: 'C9E1F0', accent6: '5B6474', hlink: '465F95', folHlink: '2E3F66' } };
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const HX = THEME.colors;
const H = '+mj-lt';           // police de titre du thème (Cabin)
const LOGO = `${WEB}/logozip/Das Labor DE.png`; const LOGO_R = 1896 / 367;
const nbsp = ' ';
const fr = (n, d = 0) => { const s = Math.abs(n).toFixed(d).split('.'); const i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (n < 0 ? '−' : '') + i + (d ? ',' + s[1] : ''); };
const mfc = n => fr(n / 1e6, 1) + nbsp + 'M';
const pct = (n, d = 0) => fr(n * 100, d) + nbsp + '%';

// ---------- layouts ----------
pres.defineSlideMaster({ title: 'DL_COVER', background: { color: 'FFFFFF' },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 2.3, w: 6.7, h: 1.55, fontSize: 40, bold: true, color: C.accent1, valign: 'top', align: 'left', margin: 0 }, text: '' } }] });
pres.defineSlideMaster({ title: 'DL_CONTENT', background: { color: 'FFFFFF' },
  margin: [0.5, 0.55, 0.8, 0.55],
  objects: [
    { image: { x: 0.55, y: 0.34, w: 1.75, h: 1.75 / LOGO_R, path: LOGO, altText: 'Logo Das Labor.' } },
    { placeholder: { options: { name: 'kicker', type: 'body', x: 5.6, y: 0.36, w: 7.18, h: 0.3, fontSize: 10, bold: true, color: C.accent1, align: 'right', valign: 'middle', charSpacing: 1, margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.55, y: 0.8, w: 12.23, h: 0.95, fontSize: 24, bold: true, color: C.accent1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: 12.18, y: 7.06, w: 0.6, h: 0.28, fontSize: 9, color: '5B6474', align: 'right' } });

// ---------- helpers ----------
function T(slide, text, o) { slide.addText(text, Object.assign({ isTextBox: true, margin: 0, valign: 'top', color: C.text1, fontSize: 12 }, o)); }
function shadow() { return { type: 'outer', blur: 8, offset: 2, angle: 90, color: '1F2937', opacity: 0.12 }; }
function card(slide, x, y, w, h, o = {}) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: o.r ?? 0.08,
    fill: { color: o.fill ?? C.background2 }, line: o.line ? { color: o.line, width: o.lw ?? 0.75 } : { type: 'none' }, shadow: o.shadow ? shadow() : undefined });
}
function rect(slide, x, y, w, h, fill, o = {}) { slide.addShape(pres.shapes.RECTANGLE, Object.assign({ x, y, w, h, fill: { color: fill }, line: { type: 'none' } }, o)); }
function icon(slide, name, x, y, d, o = {}) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: o.bg ?? C.accent1 }, line: o.ring ? { color: o.ring, width: 1 } : { type: 'none' } });
  const p = d * 0.25; slide.addImage({ path: `${IMG}/icons/${name}_${o.fg ?? 'w'}.png`, x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p });
}
function glyph(slide, name, x, y, d, col = 'b') { slide.addImage({ path: `${IMG}/icons/${name}_${col}.png`, x, y, w: d, h: d }); }
function num(slide, n, x, y, d, o = {}) {
  slide.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: o.bg ?? C.accent1 }, line: o.ring ? { color: o.ring, width: 1.25 } : { type: 'none' } });
  slide.addText(String(n), { x, y, w: d, h: d, align: 'center', valign: 'middle', margin: 0, fontFace: H, bold: true, fontSize: o.fs ?? 12, color: o.fg ?? C.background1, isTextBox: true });
}
function sources(slide, txt) { T(slide, txt, { x: 0.55, y: 6.74, w: 12.23, h: 0.28, fontSize: 9, italic: true, color: C.accent6 }); }
function demoTag(slide, x, y, w, txt = 'MONTANTS DE DÉMONSTRATION · À REMPLACER') {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.3, rectRadius: 0.15, fill: { color: C.background1 }, line: { color: 'C0504D', width: 1 } });
  T(slide, txt, { x, y, w, h: 0.3, fontSize: 9.5, bold: true, color: 'C0504D', align: 'center', valign: 'middle', charSpacing: 0.5 });
}
function finalTag(slide, x, y, w, txt = 'MONTANTS ARRÊTÉS · MODÈLE BUDGÉTAIRE V1') {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.3, rectRadius: 0.15, fill: { color: C.background1 }, line: { color: C.accent1, width: 1 } });
  T(slide, txt, { x, y, w, h: 0.3, fontSize: 9.5, bold: true, color: C.accent1, align: 'center', valign: 'middle', charSpacing: 0.5 });
}
const SEC = ['Partie I · Contexte et vision', 'Partie II · Analyse territoriale', 'Partie III · Stratégie commerciale', 'Partie IV · Dispositif opérationnel', 'Partie V · Modèle financier', 'Partie VI · Performance et pérennisation', 'Annexes'];
const KICK = ['PARTIE I · CONTEXTE ET VISION', 'PARTIE II · ANALYSE TERRITORIALE', 'PARTIE III · STRATÉGIE COMMERCIALE', 'PARTIE IV · DISPOSITIF OPÉRATIONNEL', 'PARTIE V · MODÈLE FINANCIER', 'PARTIE VI · PERFORMANCE ET PÉRENNISATION', 'ANNEXES'];
let curSec = -1;
function content(part, title) {
  if (part !== curSec) { pres.addSection({ title: SEC[part] }); curSec = part; }
  const s = pres.addSlide({ masterName: 'DL_CONTENT', sectionTitle: SEC[part] });
  s.addText(title, { placeholder: 'title' });
  s.addText(KICK[part], { placeholder: 'kicker' });
  return s;
}
const CH = { // style commun des graphiques
  catAxisLabelColor: '5B6474', valAxisLabelColor: '5B6474', catAxisLabelFontSize: 10, valAxisLabelFontSize: 9,
  catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt', dataLabelFontFace: '+mn-lt', legendFontFace: '+mn-lt', titleFontFace: '+mj-lt',
  dataLabelFontSize: 9, legendFontSize: 9, titleFontSize: 12, titleColor: '465F95', dataLabelColor: '2B3445', legendColor: '2B3445',
  catAxisLineShow: false, valAxisLineShow: false };
const grid = () => ({ color: 'E3E9F1', size: 0.5 });
module.exports = { pres, THEME, C, HX, H, IMG, WEB, M, MC, LM, LOGO, LOGO_R, nbsp, fr, mfc, pct, T, card, rect, icon, glyph, num, sources, demoTag, finalTag, content, CH, grid, shadow, S, OUTFILE };
