const K = require('./deck_part2.js');
const { pres, C, HX, H, IMG, WEB, M, MC, LM, LOGO, LOGO_R, nbsp, fr, mfc, pct, T, card, rect, icon, glyph, num, sources, demoTag, content, CH, grid } = K;

// ===================== SLIDE 6 · LOCALISATION =====================
{
  const s = content(1, 'Rue J107 : un laboratoire inséré dans un quartier mixte, entre résidences, commerces, banques et écoles');
  s.addImage({ path: `${IMG}/map_localisation.png`, x: 0.55, y: 1.88, w: 6.86, h: 4.8, altText: 'Carte de localisation du LBIA, fond OpenStreetMap' });
  card(s, 7.65, 1.88, 5.13, 0.98, { fill: C.accent5 });
  glyph(s, 'pin', 7.82, 2.02, 0.32, 'd');
  T(s, [{ text: 'Repère officiel : 5°22\'16,7"N · 3°59\'22,1"W', options: { bold: true, breakLine: true } },
        { text: 'Carte intégrée à la page Contact de daslabor.com. Confirmé par OpenStreetMap : Rue J107, à côté du bureau « Canada Visa Immigration ».' }],
    { x: 8.25, y: 1.95, w: 4.45, h: 0.86, fontSize: 10.5, color: C.accent3 });
  T(s, 'Repères recensés dans OpenStreetMap (distance à vol d’oiseau)', { x: 7.65, y: 3.0, w: 5.13, h: 0.28, fontSize: 11, bold: true, color: C.accent1 });
  const lm = [...LM].sort((a, b) => a[0] - b[0]);
  const typ = { supermarket: 'supermarché', pharmacy: 'pharmacie', school: 'école', university: 'université', sports_centre: 'centre sportif', clinic: 'clinique', bank: 'banque' };
  lm.forEach(([n, name, d, t], i) => {
    const col = i < 4 ? 0 : 1, row = i % 4; const x = 7.65 + col * 2.6, y = 3.36 + row * 0.5;
    num(s, n, x, y + 0.04, 0.3, { bg: C.background1, fg: C.accent1, ring: C.accent1, fs: 10 });
    T(s, [{ text: name.replace('Société générale Côte d’Ivoire', 'Société Générale CI'), options: { bold: true, breakLine: true } }, { text: `${typ[t] || t} · ${fr(d)}${nbsp}m`, options: { color: C.accent6 } }],
      { x: x + 0.38, y, w: 2.18, h: 0.46, fontSize: 9.5 });
  });
  s.addImage({ path: `${IMG}/map_inset.png`, x: 7.65, y: 5.4, w: 1.68, h: 1.27, altText: "Situation dans l'agglomération d'Abidjan" });
  T(s, [{ text: 'Situation dans Abidjan', options: { bold: true, breakLine: true } }, { text: 'Le cadre indique l’emprise de la carte principale. Axes de desserte : Rue des Jardins, Boulevard André Latrille. Anneaux de 500 m et 1 km autour du laboratoire.' }],
    { x: 9.5, y: 5.42, w: 3.28, h: 1.25, fontSize: 10 });
  sources(s, 'Fond de carte © contributeurs OpenStreetMap (ODbL), aux couleurs Das Labor. ; repère : carte intégrée à la page Contact de daslabor.com ; points d’intérêt : Nominatim, 30/11/2026.');
  s.addNotes("La localisation repose sur deux sources indépendantes. D'abord le repère de la carte intégrée à la page Contact du site officiel : 5 degrés 22 minutes 16,7 secondes nord, 3 degrés 59 minutes 22,1 secondes ouest. Ensuite OpenStreetMap, qui place à ce point la Rue J107 et le bureau Canada Visa Immigration, ce qui est cohérent avec l'adresse « près OIM Canada ». Les repères numérotés sont des lieux réellement recensés dans OpenStreetMap, avec leur distance à vol d'oiseau. Nous n'avons inventé aucun point d'intérêt. La reconnaissance terrain complètera ce recensement, qui n'est pas exhaustif.");
}

// ===================== SLIDE 7 · SEGMENTATION =====================
{
  const s = content(1, 'Cinq zones de prospection et trois anneaux de distance pour organiser la couverture du territoire');
  s.addImage({ path: `${IMG}/map_segmentation.png`, x: 0.55, y: 1.88, w: 7.05, h: 4.8, altText: 'Carte de segmentation en cinq zones, fond OpenStreetMap' });
  const ct = MC.counts;
  const Z = [
    ['A', 'Habitations et résidences', 'Deux-Plateaux (Vallon), Attoban, Bonoumin, Lauriers 5', null],
    ['B', 'Commerces, restaurants, pharmacies', 'Supermarchés, boulangeries, marchés', ct.B],
    ['C', 'Entreprises, bureaux, professions libérales', 'Banques, cliniques, cabinets', ct.C],
    ['D', 'Écoles et crèches', 'Écoles, collèges, universités', ct.D],
    ['E', 'Sport, beauté, fréquentation', 'Coiffure, hôtels, lieux de culte', ct.E] ];
  const x0 = 7.85;
  T(s, 'Zone', { x: x0, y: 1.9, w: 2.8, h: 0.26, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  ['≤ 500 m', '≤ 1 km', '≤ 1,5 km'].forEach((t, j) => T(s, t, { x: 10.95 + j * 0.62, y: 1.9, w: 0.62, h: 0.26, fontSize: 9.5, bold: true, color: C.accent6, align: 'center' }));
  Z.forEach(([z, lab, ex, c], i) => {
    const y = 2.22 + i * 0.74;
    card(s, x0, y, 4.93, 0.66, { fill: i % 2 ? C.background1 : C.background2 });
    const mx = x0 + 0.12, my = y + 0.18, md = 0.3;
    if (z === 'A') { T(s, 'Aa', { x: mx - 0.04, y: my - 0.02, w: 0.4, h: 0.32, fontSize: 13, bold: true, italic: true, color: C.accent3, fontFace: H }); }
    if (z === 'B') s.addShape(pres.shapes.OVAL, { x: mx, y: my, w: md, h: md, fill: { color: C.accent2 }, line: { color: C.accent3, width: 1.5 } });
    if (z === 'C') s.addShape(pres.shapes.RECTANGLE, { x: mx + 0.02, y: my + 0.02, w: md - 0.04, h: md - 0.04, fill: { color: C.accent1 }, line: { color: C.background1, width: 1 } });
    if (z === 'D') s.addShape(pres.shapes.ISOSCELES_TRIANGLE || 'triangle', { x: mx, y: my, w: md, h: md, fill: { color: C.background2 }, line: { color: C.accent1, width: 1.5 } });
    if (z === 'E') s.addShape(pres.shapes.DIAMOND, { x: mx, y: my, w: md, h: md, fill: { color: C.accent3 }, line: { color: C.background1, width: 1 } });
    T(s, [{ text: `Zone ${z} · ${lab}`, options: { bold: true, color: C.accent1, breakLine: true } }, { text: ex, options: { color: C.accent6 } }], { x: x0 + 0.52, y: y + 0.04, w: 2.6, h: 0.6, fontSize: 9.5, valign: 'middle' });
    if (c) [500, 1000, 1500].forEach((r, j) => T(s, String(c[r]), { x: 10.95 + j * 0.62, y, w: 0.62, h: 0.66, fontSize: 13, bold: true, fontFace: H, color: C.accent3, align: 'center', valign: 'middle' }));
    else T(s, 'à estimer sur le terrain', { x: 10.95, y, w: 1.86, h: 0.66, fontSize: 9.5, italic: true, color: C.accent6, align: 'center', valign: 'middle' });
  });
  T(s, [{ text: 'Lecture : ', options: { bold: true } }, { text: 'nombre de lieux recensés dans OpenStreetMap par zone et par anneau (minimum, la base n’est pas exhaustive). Cartographie indicative, à valider après reconnaissance terrain.' }],
    { x: x0, y: 5.98, w: 4.93, h: 0.68, fontSize: 9.5, color: C.accent6 });
  sources(s, '© contributeurs OpenStreetMap (ODbL) ; requêtes Nominatim par catégorie le 30/11/2026, plafonnées à 50 résultats (les restaurants atteignent ce plafond) ; classement des catégories en zones : cabinet conseil.');
  s.addNotes("La carte de segmentation reprend les cinq zones du cahier des charges. Les zones B à E sont matérialisées par les lieux réellement recensés dans OpenStreetMap, chacun avec une forme distincte. La zone A, l'habitat, est indiquée par les noms de quartiers fournis par OpenStreetMap ; le nombre de ménages n'est pas connu et sera estimé sur le terrain. Les anneaux de 500 mètres, 1 kilomètre et 1,5 kilomètre servent à séquencer la couverture : on commence au plus près. Les comptages sont des minimums, et la requête sur les restaurants a atteint son plafond de 50 résultats.");
}

// ===================== SLIDE 8 · ANALYSE DES CIBLES =====================
{
  const s = content(1, 'Neuf segments et trois niveaux de priorité : familles riveraines, actifs, PME et prescripteurs en premier');
  const mx = 0.75, my = 2.22, mw = 4.6, mh = 3.95;
  card(s, mx, my, mw / 2, mh / 2, { fill: C.background2, r: 0.02 }); card(s, mx + mw / 2, my, mw / 2, mh / 2, { fill: C.accent5, r: 0.02 });
  card(s, mx, my + mh / 2, mw / 2, mh / 2, { fill: C.background1, line: 'E3E9F1', r: 0.02 }); card(s, mx + mw / 2, my + mh / 2, mw / 2, mh / 2, { fill: C.background2, r: 0.02 });
  T(s, 'Priorité 1', { x: mx + mw / 2 + 0.1, y: my + 0.08, w: 2, h: 0.25, fontSize: 10, bold: true, color: C.accent3 });
  T(s, '↑ Valeur potentielle', { x: mx, y: my - 0.3, w: 2.5, h: 0.26, fontSize: 10, bold: true, color: C.accent6 });
  T(s, 'Accessibilité terrain →', { x: mx, y: my + mh + 0.05, w: mw, h: 0.25, fontSize: 10, bold: true, color: C.accent6, align: 'right' });
  const seg = [[1, 0.86, 0.80], [2, 0.80, 0.60], [3, 0.62, 0.46], [4, 0.66, 0.22], [5, 0.62, 0.84], [6, 0.24, 0.80], [7, 0.44, 0.56], [8, 0.38, 0.28], [9, 0.32, 0.64]];
  const prio = { 1: 1, 2: 1, 5: 1, 9: 1, 3: 2, 6: 2, 7: 2, 4: 3, 8: 3 };
  seg.forEach(([n, ax, vy]) => { const d = 0.42; num(s, n, mx + ax * mw - d / 2, my + (1 - vy) * mh - d / 2, d, { bg: prio[n] === 1 ? C.accent1 : prio[n] === 2 ? C.accent4 : C.background1, fg: prio[n] === 3 ? C.accent1 : C.background1, ring: prio[n] === 3 ? C.accent1 : undefined, fs: 12 }); });
  const hd = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, valign: 'middle' } });
  const rows = [
    [1, 'Familles riveraines', 'B2C', 'Bilans de santé, suivi du diabète, grossesse', 'P1'],
    [2, 'Actifs du quartier', 'B2C', 'Ouverture dès 7h30, résultats en ligne', 'P1'],
    [3, 'Jeunes actifs', 'B2C', 'Bilans et dépistages de prévention', 'P2'],
    [4, 'Publics de passage (sport, beauté, culte)', 'B2C', 'Information de prévention', 'P3'],
    [5, 'PME et commerces', 'B2B', 'Médecine du travail : embauche, visites annuelles', 'P1'],
    [6, 'Grandes entreprises et agences', 'B2B', 'Médecine du travail, rapport cumulatif', 'P2'],
    [7, 'Écoles et crèches', 'B2B', 'Bilans du personnel, information des parents', 'P2'],
    [8, 'Associations et communautés', 'B2B', 'Ateliers de prévention', 'P3'],
    [9, 'Professionnels de santé, partenaires', 'B2B', 'Relation d’information, sans contrepartie', 'P1'] ];
  const pc = { P1: C.accent1, P2: C.accent4, P3: C.accent6 };
  s.addTable([[hd('#'), hd('Segment'), hd('Type'), hd('Offre LBIA documentée mobilisable'), hd('Priorité')],
    ...rows.map((r, i) => r.map((v, j) => ({ text: String(v), options: { fill: { color: i % 2 ? C.background1 : C.background2 }, bold: j === 1 || j === 4, color: j === 4 ? pc[v] : C.text1, align: j === 0 || j === 2 || j === 4 ? 'center' : 'left' } })))],
    { x: 5.85, y: 1.9, w: 6.93, colW: [0.35, 2.15, 0.55, 3.13, 0.75], rowH: 0.42, fontSize: 10.5, valign: 'middle', margin: [2, 5, 2, 5], border: { type: 'solid', pt: 0.5, color: 'D5DEEA' } });
  T(s, 'Positionnement indicatif établi à partir des services documentés ; à valider au diagnostic (entretiens, enquête flash).', { x: 5.85, y: 6.18, w: 6.93, h: 0.45, fontSize: 9.5, italic: true, color: C.accent6 });
  sources(s, 'Offre : daslabor.com, pages Service Labo et Conseil santé (30/11/2026). Matrice et priorités : hypothèses du cabinet conseil.');
  s.addNotes("La matrice croise deux critères : la valeur potentielle du segment pour le laboratoire et la facilité à l'atteindre sur le terrain. Les positions sont des hypothèses de travail, pas des mesures. Quatre segments ressortent en priorité 1 : les familles riveraines, les actifs qui travaillent dans le quartier, les PME et commerces pour la médecine du travail, et les professionnels de santé. Pour ces derniers, la relation doit rester purement informative : le code de déontologie interdit les avantages et la sollicitation contraire à la dignité de la profession. Chaque segment est rattaché à une offre déjà documentée sur le site du laboratoire.");
}

// ===================== SLIDE 9 · CONCEPT DE CAMPAGNE =====================
{
  const s = content(2, `«${nbsp}Votre laboratoire, c'est aussi votre voisin${nbsp}!${nbsp}» : un concept de proximité décliné sur huit supports`);
  card(s, 0.55, 1.9, 4.0, 1.25, { fill: C.accent1 });
  T(s, `«${nbsp}Votre laboratoire, c'est aussi votre voisin${nbsp}!${nbsp}»`, { x: 0.75, y: 1.9, w: 3.6, h: 1.25, fontSize: 18, bold: true, italic: true, color: C.background1, fontFace: H, valign: 'middle' });
  const pil = [['home', 'Proche', 'Un laboratoire à quelques pas, qui vient à la rencontre du quartier'], ['micro', 'Fiable', 'Standards techniques et qualité du groupe, contrôle externe INSTAND'], ['heart', 'Utile', 'Prévention et information de santé, sans promesse commerciale']];
  pil.forEach(([ic, h, t], i) => { const y = 3.32 + i * 0.72; icon(s, ic, 0.55, y, 0.5); T(s, [{ text: h, options: { bold: true, color: C.accent1, breakLine: true } }, { text: t }], { x: 1.18, y: y - 0.04, w: 3.37, h: 0.66, fontSize: 10.5 }); });
  card(s, 0.55, 5.55, 4.0, 1.1, { fill: C.accent5 });
  T(s, [{ text: 'Garde-fous : ', options: { bold: true } }, { text: 'information sincère, loyale et mesurée ; aucune promotion tarifaire ; maquettes validées par le biologiste responsable avant impression (code de déontologie, art. 40 et 83).' }],
    { x: 0.72, y: 5.6, w: 3.7, h: 1.0, fontSize: 10, color: C.accent3, valign: 'middle' });
  const mocks = [['mock_tshirt_front', 'T-shirt agent, face'], ['mock_tshirt_back', 'T-shirt agent, dos'], ['mock_badge', 'Badge nominatif'], ['mock_flyer', 'Flyer A5'], ['mock_card', 'Carte de proximité'], ['mock_qrstand', 'Chevalet QR code'], ['mock_poster', 'Affiche A3'], ['mock_social', 'Support digital']];
  mocks.forEach(([f, lab], i) => {
    const col = i % 4, row = Math.floor(i / 4); const x = 4.85 + col * 1.99, y = 1.9 + row * 2.4, w = 1.88, h = 2.0;
    card(s, x, y, w, 2.3, { fill: C.background2 });
    s.addImage({ path: `${IMG}/${f}.png`, x: x + 0.08, y: y + 0.06, w: w - 0.16, h: h - 0.1, sizing: { type: 'contain', w: w - 0.16, h: h - 0.1 }, altText: `Maquette : ${lab}` });
    T(s, lab, { x, y: y + 2.0, w, h: 0.26, fontSize: 10, bold: true, color: C.accent1, align: 'center' });
  });
  sources(s, 'Maquettes réalisées pour le projet (logo officiel Das Labor. non modifié ; couleurs #465F95 et #9EC9E3). QR code vers la page Contact de daslabor.com, contenus issus du site.');
  s.addNotes("Le concept tient en une phrase : votre laboratoire, c'est aussi votre voisin. Il repose sur trois messages : proche, fiable, utile. Les maquettes reprennent le logo officiel téléchargé depuis le manuel de marque, sans modification, et les deux couleurs officielles. Le QR code renvoie vers la page Contact officielle du laboratoire. Chaque information inscrite sur les supports provient du site de Das Labor. Point de vigilance : le code de déontologie limite ce qui peut figurer sur les documents émanant d'un laboratoire et exige une information sincère, loyale et formulée avec tact et mesure. Les supports devront donc être validés par le biologiste responsable avant toute impression, et ne contiendront aucune promotion tarifaire.");
}

// ===================== SLIDE 10 · ACQUISITION B2C =====================
{
  const s = content(2, 'Un parcours B2C en huit étapes, du premier contact à la fidélisation, mesuré à chaque transition');
  const st = [['Identification', 'Cibler rues et lieux selon la carte des zones', 'Rues et lieux couverts'],
    ['Rencontre', 'Aborder avec tenue et badge identifiables', 'Personnes rencontrées'],
    ['Présentation', 'Présenter le laboratoire et ses services documentés', 'Présentations complètes'],
    ['Qualification', 'Noter le besoin déclaré, sans aucune donnée de santé', 'Contacts qualifiés'],
    ['Consentement', 'Recueillir un accord exprès et tracé pour les messages', 'Taux de consentement'],
    ['Orientation', 'Remettre carte et QR code : accès, horaires, contact', 'Cartes remises, scans QR'],
    ['Première visite', 'Accueil au laboratoire avec un code campagne', 'Premières visites attribuées'],
    ['Fidélisation', 'Chaîne WhatsApp, prévention, enquête de satisfaction', 'Taux de retour'] ];
  const fills = ['2E3F66', '3A4F7E', '465F95', '5A73A6', '6F86B5', '86A3C9', '9EC9E3', 'B9D9EC'];
  T(s, 'Étape', { x: 0.55, y: 1.86, w: 5.9, h: 0.24, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1, align: 'center' });
  T(s, 'Ce que fait l’agent', { x: 6.75, y: 1.86, w: 3.6, h: 0.24, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  T(s, 'Indicateur', { x: 10.45, y: 1.86, w: 2.3, h: 0.24, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  st.forEach(([n, a, k], i) => {
    const y = 2.14 + i * 0.5, w = 5.9 - i * 0.42, x = 0.55 + (5.9 - w) / 2;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.44, fill: { color: fills[i] }, line: { type: 'none' } });
    T(s, `${i + 1}. ${n}`, { x, y, w, h: 0.44, fontSize: 11.5, bold: true, fontFace: H, color: i < 6 ? C.background1 : C.accent3, align: 'center', valign: 'middle' });
    if (i % 2 === 0) rect(s, 6.62, y, 6.16, 0.44, HX.lt2);
    T(s, a, { x: 6.75, y, w: 3.6, h: 0.44, fontSize: 10.5, valign: 'middle' });
    T(s, k, { x: 10.45, y, w: 2.3, h: 0.44, fontSize: 10.5, bold: true, color: C.accent1, valign: 'middle' });
  });
  card(s, 0.55, 6.18, 12.23, 0.48, { fill: C.accent5 });
  glyph(s, 'ban', 0.72, 6.27, 0.3, 'd');
  T(s, 'Le parcours ne recueille aucune information médicale : le besoin est déclaré librement et le conseil relève exclusivement du biologiste. Aucun message sans consentement préalable (loi n° 2013-450, art. 22).',
    { x: 1.15, y: 6.18, w: 11.5, h: 0.48, fontSize: 10.5, color: C.accent3, valign: 'middle' });
  sources(s, 'Parcours et indicateurs : proposition du cabinet conseil. Base légale : loi n° 2013-450 du 19 juin 2013, art. 14 (consentement préalable exprès) et 22 (prospection directe).');
  s.addNotes("Le parcours de conversion compte huit étapes, de l'identification des rues à la fidélisation. Chaque transition a son indicateur, ce qui permet de savoir précisément où le dispositif perd des contacts. Deux étapes sont critiques sur le plan juridique. La qualification : l'agent ne note que le besoin déclaré par la personne, jamais d'information de santé. Le consentement : l'article 22 de la loi 2013-450 punit la prospection directe sans consentement préalable, donc aucun message ne part sans accord exprès et tracé. La première visite est attribuée grâce à un code campagne présenté à l'accueil, compté de manière agrégée.");
}

// ===================== SLIDE 11 · DÉVELOPPEMENT B2B =====================
{
  const s = content(2, 'Côté entreprises, l’offre de médecine du travail déjà documentée est le levier B2B le plus direct');
  const pipe = [['Prospect identifié', 'Fiche entreprise créée (zone C)'], ['Contact établi', 'Dirigeant ou RH joint'], ['Rendez-vous', 'Besoin santé au travail qualifié'], ['Proposition', 'Offre écrite validée par le LBIA'],
    ['Négociation', 'Conditions et calendrier arrêtés'], ['Convention', 'Convention signée'], ['Suivi', 'Revue trimestrielle, rapport cumulatif']];
  const w = 1.84;
  pipe.forEach(([h, c], i) => {
    const x = 0.55 + i * (w - 0.1);
    s.addShape(i === 0 ? pres.shapes.PENTAGON : pres.shapes.CHEVRON, { x, y: 1.92, w, h: 0.72, fill: { color: i === 5 ? HX.accent3 : i === 6 ? HX.accent4 : HX.accent1 }, line: { color: C.background1, width: 1.5 } });
    T(s, h, { x: x + (i === 0 ? 0.08 : 0.3), y: 1.92, w: w - 0.5, h: 0.72, fontSize: 10.5, bold: true, color: C.background1, align: 'center', valign: 'middle', fontFace: H });
    T(s, c, { x: x + 0.12, y: 2.72, w: w - 0.3, h: 0.5, fontSize: 9.5, color: C.accent6, align: 'center' });
  });
  const opp = [['handshake', 'Conventions entreprises', 'Formaliser la médecine du travail documentée : examens d’embauche, visites annuelles, toxicologie.'],
    ['tie', 'Responsables RH', 'Interlocuteurs clés pour la santé au travail et les examens d’embauche.'],
    ['list', 'Bilans de santé en entreprise', 'Paquet clinique et biologique avec rapport individuel confidentiel et rapport cumulatif, sous réserve de validation de l’offre actuelle.'],
    ['bank', 'PME de proximité', '5 agences bancaires à moins de 350 m et 48 commerces à moins de 1 km recensés dans OpenStreetMap.'],
    ['hands', 'Partenariats locaux', 'Pharmacies, cliniques, écoles : relation d’information, sans contrepartie ni avantage.'],
    ['teach', 'Sensibilisation', 'Ateliers sur site à partir des dépliants de prévention existants : diabète, hépatite, grossesse.'] ];
  opp.forEach(([ic, h, t], i) => {
    const x = 0.55 + (i % 3) * 4.16, y = 3.4 + Math.floor(i / 3) * 1.62;
    card(s, x, y, 3.91, 1.48, { fill: i === 0 ? C.accent5 : C.background2 });
    icon(s, ic, x + 0.18, y + 0.18, 0.5);
    T(s, h, { x: x + 0.82, y: y + 0.2, w: 2.95, h: 0.46, fontSize: 13, bold: true, color: C.accent1, fontFace: H, valign: 'middle' });
    T(s, t, { x: x + 0.18, y: y + 0.74, w: 3.58, h: 0.7, fontSize: 10.5 });
  });
  sources(s, 'Offre entreprises : daslabor.com, page Service Labo (30/11/2026, à confirmer avec le LBIA). Comptages : OpenStreetMap via Nominatim (30/11/2026). Pipeline : proposition du cabinet conseil.');
  s.addNotes("Le développement B2B suit un pipeline en sept étapes, chacune avec un critère de passage objectif : on ne passe à la proposition que si le besoin est qualifié, et à la convention que si les conditions sont arrêtées. L'opportunité principale est déjà documentée par le laboratoire : la médecine du travail, avec examens d'embauche, visites annuelles et examens toxicologiques, conclue par un rapport individuel confidentiel et un rapport cumulatif pour l'entreprise. Le tissu local s'y prête : cinq agences bancaires à moins de 350 mètres selon OpenStreetMap. Les partenariats avec les professionnels de santé restent des relations d'information, sans contrepartie.");
}

// ===================== SLIDE 12 · COMMUNICATION 360° =====================
{
  const s = content(2, 'Huit canaux coordonnés autour d’un message unique, tracés par QR code par zone et par agent');
  const cx = 6.67, cy = 4.28;
  const ch = [['users', 'Prospection physique', 'Rencontres et remise des supports'], ['whatsapp', 'WhatsApp Business', 'Réponses et chaîne d’information'], ['print', 'Supports imprimés', 'Flyers, cartes, affiches'],
    ['qr', 'QR codes', 'Traçage par zone et par agent'], ['comments', 'Réseaux sociaux', 'Page Facebook existante'], ['map', 'Google Maps', 'Fiche, itinéraire, avis'],
    ['calendar', 'Événementiel', 'Portes ouvertes, ateliers'], ['hands', 'Partenaires locaux', 'Chevalets QR, relais d’information']];
  const pos = [[-4.25, -1.55], [0, -1.92], [4.25, -1.55], [4.6, 0.12], [4.25, 1.78], [0, 1.95], [-4.25, 1.78], [-4.6, 0.12]];
  pos.forEach(([dx, dy]) => s.addShape(pres.shapes.LINE, { x: Math.min(cx, cx + dx * 0.8), y: Math.min(cy, cy + dy * 0.8), w: Math.abs(dx * 0.8) || 0.001, h: Math.abs(dy * 0.8) || 0.001, flipH: dx < 0 && dy > 0 || dx > 0 && dy < 0 ? true : false, line: { color: C.accent2, width: 1.5, dashType: 'dash' } }));
  s.addShape(pres.shapes.OVAL, { x: cx - 1.05, y: cy - 1.05, w: 2.1, h: 2.1, fill: { color: C.background1 }, line: { color: C.accent1, width: 2 }, shadow: K.shadow() });
  s.addImage({ path: LOGO, x: cx - 0.68, y: cy - 0.58, w: 1.36, h: 1.36 / LOGO_R });
  T(s, 'Message unique et QR code tracé', { x: cx - 0.85, y: cy - 0.18, w: 1.7, h: 0.7, fontSize: 11, bold: true, color: C.accent1, align: 'center', valign: 'middle', fontFace: H });
  ch.forEach(([ic, h, t], i) => {
    const [dx, dy] = pos[i]; const w = 2.75, hh = 0.78; const x = cx + dx - w / 2, y = cy + dy - hh / 2;
    card(s, x, y, w, hh, { fill: C.background1, line: 'D5DEEA', shadow: true });
    icon(s, ic, x + 0.12, y + 0.15, 0.48);
    T(s, [{ text: h, options: { bold: true, color: C.accent1, breakLine: true } }, { text: t, options: { color: C.accent6 } }], { x: x + 0.7, y: y + 0.06, w: w - 0.78, h: hh - 0.12, fontSize: 10.5, valign: 'middle' });
  });
  sources(s, 'Page Facebook : citée sur daslabor.com (Conseil santé). Fiche Google Maps et compte WhatsApp Business : à auditer, existence non vérifiée. Dispositif : proposition du cabinet conseil.');
  s.addNotes("La communication 360 degrés coordonne huit canaux autour d'un message unique. Le fil rouge est le QR code : chaque support porte un code propre à une zone ou à un agent, ce qui permet de savoir quel canal et quel secteur génèrent les contacts, sans collecter de donnée personnelle. La page Facebook existe d'après le site officiel ; en revanche, nous n'avons pas vérifié l'existence d'une fiche Google Maps optimisée ni d'un compte WhatsApp Business : ce sera un point du diagnostic.");
}

// ===================== SLIDE 13 · ANIMATION LOCALE =====================
{
  const s = content(2, 'Animer le quartier en commençant par les formats à fort impact et faible coût ; la natation reste conditionnelle');
  const mx = 0.95, my = 1.95, mw = 5.3, mh = 4.1;
  card(s, mx, my, mw / 2, mh / 2, { fill: C.accent5, r: 0.02 }); card(s, mx + mw / 2, my, mw / 2, mh / 2, { fill: C.background2, r: 0.02 });
  card(s, mx, my + mh / 2, mw / 2, mh / 2, { fill: C.background2, r: 0.02 }); card(s, mx + mw / 2, my + mh / 2, mw / 2, mh / 2, { fill: C.background1, line: 'E3E9F1', r: 0.02 });
  T(s, 'Gains rapides', { x: mx + 0.1, y: my + 0.07, w: 2.4, h: 0.25, fontSize: 10, bold: true, color: C.accent3 });
  T(s, 'Projets structurants', { x: mx + mw / 2 + 0.1, y: my + 0.07, w: 2.4, h: 0.25, fontSize: 10, bold: true, color: C.accent3 });
  T(s, 'Compléments', { x: mx + 0.1, y: my + mh - 0.32, w: 2.4, h: 0.25, fontSize: 10, bold: true, color: C.accent6 });
  T(s, 'À différer ou conditionner', { x: mx + mw / 2 + 0.1, y: my + mh - 0.32, w: 2.5, h: 0.25, fontSize: 10, bold: true, color: C.accent6 });
  T(s, 'Impact attendu ↑', { x: 0.25, y: my + mh / 2 - 0.15, w: 1.2, h: 0.3, fontSize: 10, bold: true, color: C.accent6, rotate: 270, align: 'center' });
  T(s, 'Coût et complexité →', { x: mx, y: my + mh + 0.05, w: mw, h: 0.25, fontSize: 10, bold: true, color: C.accent6, align: 'center' });
  const an = [[1, 0.58, 0.86], [2, 0.18, 0.72], [3, 0.26, 0.84], [4, 0.40, 0.66], [5, 0.12, 0.58], [6, 0.34, 0.56], [7, 0.62, 0.40], [8, 0.46, 0.34], [9, 0.84, 0.36]];
  an.forEach(([n, ax, iy]) => num(s, n, mx + ax * mw - 0.21, my + (1 - iy) * mh - 0.21, 0.42, { bg: n === 9 ? C.background1 : C.accent1, fg: n === 9 ? C.accent1 : C.background1, ring: n === 9 ? C.accent1 : undefined }));
  const L = [['Journées portes ouvertes', 'découvrir le laboratoire et ses équipes'], ['Visites guidées', 'du prélèvement au résultat, en petits groupes'], ['Rencontres avec les biologistes', 'questions et réponses de prévention'],
    ['Petits-déjeuners dirigeants', 'présenter l’offre de médecine du travail'], ['Ateliers de sensibilisation', 'diabète, hépatite, grossesse'], ['Actions de prévention', 'journées thématiques d’information'],
    ['Animations familiales', 'stands d’information et jeux'], ['Activités pour enfants', 'ateliers ludiques hygiène et santé'], ['Initiation à la natation', 'sous quatre conditions préalables'] ];
  L.forEach(([h, t], i) => { const y = 1.92 + i * 0.4; num(s, i + 1, 6.75, y + 0.04, 0.3, { bg: i === 8 ? C.background1 : C.accent1, fg: i === 8 ? C.accent1 : C.background1, ring: i === 8 ? C.accent1 : undefined, fs: 10 });
    T(s, [{ text: h + ' : ', options: { bold: true, color: C.accent1 } }, { text: t }], { x: 7.15, y, w: 5.63, h: 0.38, fontSize: 10.5, valign: 'middle' }); });
  card(s, 6.75, 5.62, 6.03, 1.04, { fill: C.background2, line: 'C0504D', lw: 1 });
  glyph(s, 'swim', 6.92, 5.74, 0.36, 'b');
  T(s, [{ text: 'Natation : piscine mentionnée par le commanditaire, non vérifiée. ', options: { bold: true, color: 'C0504D' } },
        { text: 'Prérequis : infrastructure confirmée et conforme, maître-nageur diplômé, assurance responsabilité civile, autorisations parentales écrites.' }],
    { x: 7.38, y: 5.68, w: 5.3, h: 0.94, fontSize: 10, valign: 'middle' });
  sources(s, 'Positionnement impact et coût : estimation qualitative du cabinet conseil, à confirmer avec Das Labor. Dépliants de prévention : daslabor.com, page Conseil santé.');
  s.addNotes("Le programme d'animation propose neuf formats, positionnés sur une matrice impact et coût. Il s'agit d'une estimation qualitative, à confirmer. Les gains rapides sont les visites guidées, les rencontres avec les biologistes et les ateliers de sensibilisation, qui s'appuient sur les dépliants de prévention déjà produits par le laboratoire. La journée portes ouvertes est plus coûteuse mais très visible. L'initiation à la natation a été suggérée par le commanditaire, qui a mentionné une piscine sur le site : nous ne l'avons pas vérifiée, et elle ne pourra être envisagée qu'avec quatre prérequis : infrastructure conforme, encadrement diplômé, assurance et autorisations parentales.");
}
module.exports = K;
