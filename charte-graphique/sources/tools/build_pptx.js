// Modèle de présentation Risklogics Consulting (16:9), construit avec pptxgenjs.
// Usage : NODE_PATH=<node_modules> node build_pptx.js <dossier sources> <fichier .pptx> <apply_theme.js>
const path = require('path');
const pptxgen = require('pptxgenjs');
const [SRC, OUT, THEME_JS] = process.argv.slice(2);
const { applyTheme } = require(THEME_JS);
const A = (f) => path.join(SRC, 'pptx_assets', f);
const L = (f) => path.join(SRC, '..', 'logos', 'png', f);

const THEME = {
  name: 'Risklogics Consulting', headFontFace: 'EB Garamond', bodyFontFace: 'Poppins',
  colors: { dk1: '1F2430', lt1: 'FFFFFF', dk2: '012D84', lt2: 'E6EAF3',
    accent1: '012D84', accent2: 'C38706', accent3: '011E5A', accent4: '6B7280', accent5: '2E7D5B', accent6: '9B2226',
    hlink: '012D84', folHlink: '6B7280' },
};
(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';               // 13,333 × 7,5 pouces
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = 'Risklogics Consulting, modèle de présentation';
  pres.author = 'Risklogics Consulting';
  pres.company = 'Risklogics Consulting';
  const C = pres.SchemeColor;
  const LOGO_W = 'Risklogics_07b_logo_couleur-fond-fonce_800px.png';
  const LOGO = 'Risklogics_01_logo_principal_800px.png';
  const RATIO = 4.2811;                       // largeur / hauteur du logo
  const SYM = 348.8 / 386.5;                  // largeur / hauteur du symbole

  pres.defineSlideMaster({
    title: 'RL Couverture', background: { path: A('bg_cover.png') },
    objects: [
      { image: { path: L(LOGO_W), x: 0.6, y: 0.6, w: 3.6, h: 3.6 / RATIO } },
      { rect: { x: 0.62, y: 3.98, w: 0.65, h: 0.025, fill: { color: C.accent2 }, line: { type: 'none' } } },
      { placeholder: { options: { name: 'surtitre', type: 'body', x: 0.6, y: 3.45, w: 9, h: 0.4, fontSize: 12, bold: true, color: C.accent2, charSpacing: 5, margin: 0 }, text: '[Type de réunion]' } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 4.15, w: 11.5, h: 1.6, fontSize: 40, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '[Titre de la présentation]' } },
      { placeholder: { options: { name: 'soustitre', type: 'body', x: 0.6, y: 5.9, w: 11, h: 0.5, fontSize: 18, italic: true, fontFace: 'EB Garamond', color: C.background2, margin: 0 }, text: '[Client] · [date]' } },
    ],
  });
  pres.defineSlideMaster({
    title: 'RL Intercalaire', background: { path: A('bg_section.png') },
    objects: [
      { image: { path: L('Risklogics_08b_symbole_phare_bleu_512px.png'), x: 11.75, y: 0.6, w: 1.1 * SYM, h: 1.1 } },
      { placeholder: { options: { name: 'numero', type: 'body', x: 0.8, y: 1.9, w: 4, h: 1.4, fontSize: 80, fontFace: 'EB Garamond', color: C.accent2, margin: 0, valign: 'bottom' }, text: '02' } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 3.45, w: 10.5, h: 1.3, fontSize: 36, color: C.text2, valign: 'top', align: 'left', margin: 0 }, text: '[Titre de section]' } },
    ],
  });
  pres.defineSlideMaster({
    title: 'RL Contenu', background: { color: C.background1 },
    margin: [0.5, 0.6, 0.7, 0.6],
    objects: [
      { placeholder: { options: { name: 'surtitre', type: 'body', x: 0.6, y: 0.5, w: 9, h: 0.35, fontSize: 11, bold: true, color: C.accent2, charSpacing: 4, margin: 0 }, text: '[Rubrique]' } },
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.85, w: 12, h: 0.9, fontSize: 32, color: C.text2, valign: 'top', align: 'left', margin: 0 }, text: '[Titre de la diapositive]' } },
      { text: { text: 'Risklogics Consulting · [Titre de la présentation]', options: { x: 0.6, y: 6.95, w: 7, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
      { image: { path: L(LOGO), x: 10.75, y: 6.9, w: 1.45, h: 1.45 / RATIO } },
    ],
    slideNumber: { x: 12.4, y: 6.95, w: 0.4, h: 0.3, fontSize: 10, bold: true, color: C.text2, margin: 0 },
  });
  pres.defineSlideMaster({
    title: 'RL Conclusion', background: { path: A('bg_end.png') },
    objects: [
      { image: { path: L('Risklogics_08_symbole_phare_512px.png'), x: (13.333 - 1.3 * SYM) / 2, y: 1.0, w: 1.3 * SYM, h: 1.3 } },
      { placeholder: { options: { name: 'title', type: 'title', x: 1.5, y: 2.6, w: 10.333, h: 0.9, fontSize: 40, color: C.background1, align: 'center', margin: 0 }, text: 'Merci' } },
      { placeholder: { options: { name: 'contacts', type: 'body', x: 1.5, y: 3.7, w: 10.333, h: 1.2, fontSize: 14, color: C.background1, align: 'center', margin: 0 }, text: 'Coordonnées' } },
    ],
  });

  // 1. Couverture
  pres.addSection({ title: 'Ouverture' });
  let s = pres.addSlide({ masterName: 'RL Couverture', sectionTitle: 'Ouverture' });
  s.addText('[TYPE DE RÉUNION]', { placeholder: 'surtitre' });
  s.addText('[Titre de la présentation]', { placeholder: 'title' });
  s.addText('[Client] · [date]', { placeholder: 'soustitre' });
  s.addNotes('Couverture : remplacer les champs entre crochets. Titre sur deux lignes au maximum. Ne pas déplacer le logo.');

  // 2. Sommaire
  s = pres.addSlide({ masterName: 'RL Contenu', sectionTitle: 'Ouverture' });
  s.addText('PROGRAMME', { placeholder: 'surtitre' });
  s.addText('Sommaire', { placeholder: 'title' });
  ['Contexte', 'Diagnostic', 'Recommandations', 'Feuille de route'].forEach((t, i) => {
    const x = 0.6 + i * 3.08;
    s.addText(`0${i + 1}`, { x, y: 2.6, w: 2.8, h: 0.9, fontSize: 44, fontFace: 'EB Garamond', color: C.accent2, margin: 0, isTextBox: true, objectName: `Numéro ${i + 1}` });
    s.addText(`[${t}]`, { x, y: 3.55, w: 2.8, h: 0.9, fontSize: 20, fontFace: 'EB Garamond', color: C.text2, margin: 0, valign: 'top', isTextBox: true, objectName: `Partie ${i + 1}` });
  });
  s.addNotes('Sommaire : quatre parties au maximum. Les numéros restent en or.');

  // 3. Intercalaire
  pres.addSection({ title: 'Partie type' });
  s = pres.addSlide({ masterName: 'RL Intercalaire', sectionTitle: 'Partie type' });
  s.addText('02', { placeholder: 'numero' });
  s.addText('[Titre de section]', { placeholder: 'title' });
  s.addNotes('Intercalaire : un par grande partie. Numéro en or, titre court.');

  // 4. Contenu en trois idées
  s = pres.addSlide({ masterName: 'RL Contenu', sectionTitle: 'Partie type' });
  s.addText('[RUBRIQUE]', { placeholder: 'surtitre' });
  s.addText('[Titre de la diapositive]', { placeholder: 'title' });
  [['icon_carto.png', 'Idée 1'], ['icon_data.png', 'Idée 2'], ['icon_cyber.png', 'Idée 3']].forEach(([ic, n], i) => {
    const x = 0.6 + i * 4.11;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.15, w: 3.81, h: 4.2, rectRadius: 0.08, fill: { color: C.background2 }, line: { type: 'none' }, objectName: `Carte ${n}` });
    s.addImage({ path: A(ic), x: x + 0.4, y: 2.5, w: 0.75, h: 0.75, altText: 'Pictogramme', objectName: `Pictogramme ${n}` });
    s.addText('[Point clé]', { x: x + 0.4, y: 3.5, w: 3.0, h: 0.6, fontSize: 22, fontFace: 'EB Garamond', color: C.text2, margin: 0, isTextBox: true, objectName: `Titre ${n}` });
    s.addText('[Une ou deux phrases d’explication, sans surcharge.]', { x: x + 0.4, y: 4.15, w: 3.0, h: 1.6, fontSize: 14, color: C.text1, margin: 0, valign: 'top', isTextBox: true, objectName: `Texte ${n}` });
  });
  s.addNotes('Contenu : trois idées au maximum, un pictogramme par idée (dossier des pictogrammes de la charte).');

  // 5. Chiffres clés
  s = pres.addSlide({ masterName: 'RL Contenu', sectionTitle: 'Partie type' });
  s.addText('RÉSULTATS', { placeholder: 'surtitre' });
  s.addText('[Chiffres clés de la mission]', { placeholder: 'title' });
  [0, 1, 2].forEach((i) => {
    const x = 0.6 + i * 4.11;
    s.addText('[ ]', { x, y: 2.5, w: 3.8, h: 1.3, fontSize: 60, fontFace: 'EB Garamond', color: C.text2, margin: 0, isTextBox: true, objectName: `Chiffre ${i + 1}` });
    s.addText('[Libellé de l’indicateur]', { x, y: 3.9, w: 3.6, h: 0.8, fontSize: 16, color: C.text1, margin: 0, valign: 'top', isTextBox: true, objectName: `Libellé ${i + 1}` });
    s.addText('Source : [source, date]', { x, y: 4.75, w: 3.6, h: 0.4, fontSize: 10, color: C.accent4, margin: 0, isTextBox: true, objectName: `Source ${i + 1}` });
  });
  s.addNotes('Chiffres clés : n’afficher un chiffre qu’avec sa source et sa date. Aucun chiffre non vérifié.');

  // 6. Texte et visuel
  s = pres.addSlide({ masterName: 'RL Contenu', sectionTitle: 'Partie type' });
  s.addText('[RUBRIQUE]', { placeholder: 'surtitre' });
  s.addText('[Titre de la diapositive]', { placeholder: 'title' });
  s.addText([
    { text: '[Premier point, une ligne]', options: { bullet: true, breakLine: true } },
    { text: '[Deuxième point, une ligne]', options: { bullet: true, breakLine: true } },
    { text: '[Troisième point, une ligne]', options: { bullet: true } },
  ], { x: 0.6, y: 2.2, w: 5.6, h: 3.0, fontSize: 16, color: C.text1, paraSpaceAfter: 12, valign: 'top', margin: 0, isTextBox: true, objectName: 'Liste' });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.9, y: 2.0, w: 5.83, h: 4.4, rectRadius: 0.06, fill: { color: C.background2 }, line: { type: 'none' }, objectName: 'Zone visuel' });
  s.addText('[Emplacement : graphique, schéma ou photo]', { x: 6.9, y: 3.9, w: 5.83, h: 0.6, fontSize: 14, color: C.accent4, align: 'center', margin: 0, isTextBox: true, objectName: 'Consigne visuel' });
  s.addNotes('Texte et visuel : remplacer la zone grise par un graphique natif PowerPoint aux couleurs de la charte, ou par une photo conforme au style photographique.');

  // 7. Conclusion
  pres.addSection({ title: 'Clôture' });
  s = pres.addSlide({ masterName: 'RL Conclusion', sectionTitle: 'Clôture' });
  s.addText('Merci', { placeholder: 'title' });
  s.addText('+225 01 03 95 95 52 · +225 01 02 51 14 73\ncontact@risklogicsconsult.com · www.risklogicsconsult.com', { placeholder: 'contacts' });
  s.addNotes('Conclusion : coordonnées reprises du site officiel ; adresse électronique à confirmer par la direction.');

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('ok', OUT);
})();
