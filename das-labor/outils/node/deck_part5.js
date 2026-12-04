const K = require('./deck_part4.js');
const { pres, THEME, C, HX, H, IMG, WEB, M, MC, LM, LOGO, LOGO_R, nbsp, fr, mfc, pct, T, card, rect, icon, glyph, num, sources, demoTag, content, CH, grid, OUTFILE } = K;
const R = M.roi.real;

// ===================== SLIDE 22 · DASHBOARD =====================
{
  const s = content(5, 'Un tableau de bord hebdomadaire de douze indicateurs pour piloter, ajuster et décider');
  demoTag(s, 9.03, 1.5 - 0.02, 3.75, 'ILLUSTRATIF · DONNÉES FICTIVES');
  const kpi = [['Visites réalisées', fr(Math.round(880 * R['Personnes rencontrées'] / 1540)), 'portes et lieux'], ['Personnes rencontrées', fr(R['Personnes rencontrées']), 'cumul 4 semaines'], ['Contacts qualifiés', fr(R['Contacts qualifiés']), `${pct(R['Taux de contacts qualifiés'])} des rencontres`],
    ['Consentements', fr(R['Consentements obtenus']), `${pct(R['Taux de consentement (parmi les qualifiés)'])} des qualifiés`], ['Opportunités B2B', '9', 'dans le pipeline'], ['Nouveaux clients B2C', fr(R['Nouveaux clients B2C']), 'codes campagne'],
    ['Nouveaux clients B2B', String(R['Conventions B2B signées']), 'conventions signées'], ['CA attribuable', mfc(R['CA incrémental total']), 'FCFA, projection 12 mois'], ['Panier moyen', `${fr(R['Panier moyen par visite'] / 1000)}${nbsp}k`, 'FCFA par visite'],
    ['Coût d’acquisition', `${fr(R["Coût d'acquisition par nouveau client (B2C + salariés couverts)"] / 1000)}${nbsp}k`, 'FCFA par client'], ['Taux de conversion', pct(R['Taux de conversion en première visite (parmi les consentants)']), 'consentants → visite'], ['ROI', pct(R['ROI sur 12 mois']), 'projection 12 mois']];
  kpi.forEach(([l, v, sub], i) => { const x = 0.55 + (i % 6) * 2.05, y = 1.9 + Math.floor(i / 6) * 1.08;
    card(s, x, y, 1.93, 0.98, { fill: i === 11 ? C.accent1 : C.background2 });
    T(s, l, { x: x + 0.12, y: y + 0.08, w: 1.75, h: 0.24, fontSize: 9.5, bold: true, color: i === 11 ? C.background1 : C.accent6 });
    T(s, v, { x: x + 0.12, y: y + 0.3, w: 1.75, h: 0.4, fontSize: 20, bold: true, fontFace: H, color: i === 11 ? C.background1 : C.accent1 });
    T(s, sub, { x: x + 0.12, y: y + 0.7, w: 1.75, h: 0.22, fontSize: 8.5, color: i === 11 ? C.background1 : C.accent6 }); });
  const wk = ['S1', 'S2', 'S3', 'S4'], base = [310, 380, 410, 440], tot = Math.round(R['Personnes rencontrées']), met = base.map(v => Math.round(v * tot / 1540)); met[3] += tot - met.reduce((a, b) => a + b, 0); const q = met.map(v => Math.round(v * R['Taux de contacts qualifiés']));
  s.addChart(pres.charts.LINE, [{ name: 'Personnes rencontrées', labels: wk, values: met }, { name: 'Contacts qualifiés', labels: wk, values: q }],
    Object.assign({}, CH, { x: 0.55, y: 4.1, w: 4.3, h: 2.56, chartColors: ['465F95', '9EC9E3'], lineSize: 2.5, lineDataSymbol: 'circle', lineDataSymbolSize: 7, showLegend: true, legendPos: 'b',
      valGridLine: grid(), catGridLine: { style: 'none' }, showValue: false, showTitle: true, title: 'Activité hebdomadaire' }));
  const fun = [['Rencontrées', R['Personnes rencontrées']], ['Qualifiés', R['Contacts qualifiés']], ['Consentants', R['Consentements obtenus']], ['Clients B2C', R['Nouveaux clients B2C']]];
  s.addChart(pres.charts.BAR, [{ name: 'Entonnoir', labels: fun.map(f => f[0]), values: fun.map(f => Math.round(f[1])) }],
    Object.assign({}, CH, { x: 5.05, y: 4.1, w: 4.1, h: 2.56, barDir: 'bar', chartColors: ['465F95'], showLegend: false, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, valAxisHidden: true,
      showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0', catAxisOrientation: 'maxMin', showTitle: true, title: 'Entonnoir de conversion B2C', barGapWidthPct: 45 }));
  const cr = R['Taux de consentement (parmi les qualifiés)'];
  s.addChart(pres.charts.DOUGHNUT, [{ name: 'Consentement', labels: ['Consentants', 'Autres'], values: [cr, 1 - cr] }],
    Object.assign({}, CH, { x: 9.35, y: 4.1, w: 3.43, h: 2.56, holeSize: 70, chartColors: ['465F95', 'E3E9F1'], showLegend: false, showValue: false, showPercent: false, showTitle: true, title: 'Taux de consentement', dataLabelColor: 'FFFFFF' }));
  T(s, pct(cr), { x: 9.35, y: 5.08, w: 3.43, h: 0.6, fontSize: 22, bold: true, fontFace: H, color: C.accent1, align: 'center', valign: 'middle' });
  sources(s, 'Valeurs fictives tirées du scénario « réaliste » du modèle V1 (onglet ROI). En réel : base CRM et codes campagne comptés à l’accueil.');
  s.addNotes("Le tableau de bord suit les douze indicateurs demandés, chaque semaine. Toutes les valeurs affichées sont fictives : elles illustrent la lecture du tableau à partir du scénario réaliste de démonstration. Trois lectures sont prévues : l'activité, avec les rencontres et les contacts qualifiés par semaine ; l'entonnoir de conversion, qui montre où l'on perd des contacts ; et le taux de consentement, indicateur de qualité de la relation et de conformité. En réel, le tableau sera alimenté automatiquement par la base CRM et par le comptage agrégé des codes campagne à l'accueil du laboratoire.");
}

// ===================== SLIDE 23 · COMMUNAUTÉ ET FIDÉLISATION =====================
{
  const s = content(5, 'Une communauté WhatsApp sans exposition des numéros, nourrie par la prévention et pilotée par le consentement');
  const ct = [['flask', 'Informations sur les services', 'horaires, analyses disponibles, service à domicile'], ['heart', 'Campagnes de prévention', 'diabète, hépatite, grossesse : dépliants existants'], ['calendar', 'Invitations aux événements', 'portes ouvertes, ateliers, rencontres'],
    ['bullhorn', 'Communications périodiques', 'rythme proposé : une à deux par semaine au plus'], ['smile', 'Satisfaction client', 'enquête courte après la première visite'], ['sync', 'Relances autorisées', 'uniquement les contacts consentants, jamais de résultat médical']];
  T(s, 'Contenus de la chaîne', { x: 0.55, y: 1.88, w: 4.4, h: 0.3, fontSize: 12.5, bold: true, color: C.accent1, fontFace: H });
  ct.forEach(([ic, h, t], i) => { const y = 2.26 + i * 0.73; icon(s, ic, 0.55, y + 0.05, 0.48);
    T(s, [{ text: h, options: { bold: true, color: C.accent1, breakLine: true } }, { text: t }], { x: 1.15, y, w: 3.8, h: 0.66, fontSize: 10.5 }); });
  // lifecycle
  T(s, 'Cycle de vie du consentement', { x: 5.3, y: 1.88, w: 3.6, h: 0.3, fontSize: 12.5, bold: true, color: C.accent1, fontFace: H });
  const lc = [['Accord exprès', 'case cochée, date, canal, agent'], ['Message d’accueil', 'information art. 28 et lien de désinscription'], ['Contenus', 'selon les préférences déclarées'], ['Préférences', 'thèmes et fréquence modifiables'], ['« STOP »', 'désinscription immédiate et gratuite'], ['Effacement', 'suppression de la base (art. 33)']];
  lc.forEach(([h, t], i) => { const y = 2.26 + i * 0.73;
    card(s, 5.3, y, 3.6, 0.6, { fill: i === 4 ? C.accent3 : i === 0 ? C.accent1 : C.background2 });
    T(s, [{ text: h, options: { bold: true, breakLine: true } }, { text: t, options: { fontSize: 9.5 } }], { x: 5.45, y, w: 3.35, h: 0.6, fontSize: 11, color: i === 0 || i === 4 ? C.background1 : C.text1, valign: 'middle' });
    if (i < 5) s.addShape(pres.shapes.DOWN_ARROW, { x: 7.0, y: y + 0.6, w: 0.2, h: 0.13, fill: { color: C.accent2 }, line: { type: 'none' } }); });
  // why channel
  card(s, 9.2, 1.88, 3.58, 4.78, { fill: C.accent5 });
  icon(s, 'whatsapp', 9.38, 2.02, 0.5, { bg: C.accent1 });
  T(s, 'Pourquoi une chaîne plutôt qu’un groupe', { x: 9.98, y: 2.0, w: 2.7, h: 0.56, fontSize: 12, bold: true, color: C.accent3, fontFace: H, valign: 'middle' });
  T(s, [
    { text: 'Suivre une chaîne ne révèle pas le numéro de l’abonné à l’administrateur ni aux autres abonnés (WhatsApp, 2023).', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Exception : l’administrateur voit le numéro d’un abonné déjà enregistré dans ses contacts : utiliser un téléphone dédié, sans import de contacts.', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Diffusion à sens unique : pas d’échanges entre membres, pas de partage de données de santé.', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Les échanges individuels passent par WhatsApp Business, uniquement à l’initiative de la personne.', options: { bullet: { indent: 12 } } }],
    { x: 9.38, y: 2.68, w: 3.25, h: 3.9, fontSize: 10.5, color: C.accent3, paraSpaceAfter: 6 });
  sources(s, 'WhatsApp, « Introducing WhatsApp Channels » (blog.whatsapp.com, 2023) et politique de confidentialité des Chaînes ; loi n° 2013-450, art. 14, 22, 28, 30 et 33. Comportement de l’application à revérifier au lancement.');
  s.addNotes("La communauté repose sur une chaîne WhatsApp plutôt que sur un groupe. Selon WhatsApp, suivre une chaîne ne révèle pas le numéro de l'abonné à l'administrateur ni aux autres abonnés, sauf si l'administrateur l'a déjà dans ses contacts : d'où la recommandation d'un téléphone dédié sans import de contacts. Les contenus s'appuient sur la prévention, déjà produite par le laboratoire, et sur les événements. Le consentement est géré sur tout son cycle de vie : accord exprès et tracé, message d'accueil qui délivre l'information exigée par l'article 28, préférences, désinscription gratuite par STOP, puis effacement. Ces fonctionnalités de WhatsApp évoluent : elles seront revérifiées au lancement.");
}

// ===================== SLIDE 24 · PROGRAMME TRIMESTRIEL =====================
{
  const s = content(5, 'Un cycle trimestriel qui étend la couverture anneau par anneau et réactive les prospects consentants');
  const cx = 3.45, cy = 4.3, R0 = 1.78;
  const ph = [['Mois 1', 'Conquête territoriale', 'Terrain intensif sur l’anneau ciblé'], ['Mois 2', 'Conversion et consolidation', 'Relances consenties, pipeline B2B'], ['Mois 3', 'Fidélisation et animation', 'Chaîne WhatsApp, événement, satisfaction'], ['Mois 4', 'Nouvelle opération terrain', 'Anneau suivant et réactivation']];
  s.addShape(pres.shapes.OVAL, { x: cx - R0, y: cy - R0, w: 2 * R0, h: 2 * R0, fill: { type: 'none' }, line: { color: C.accent2, width: 3 } });
  [-45, 45, 135, 225].forEach(a => { const r = a * Math.PI / 180; s.addShape(pres.shapes.CHEVRON, { x: cx + R0 * Math.cos(r) - 0.13, y: cy + R0 * Math.sin(r) - 0.13, w: 0.26, h: 0.26, rotate: a + 90, fill: { color: C.accent1 }, line: { type: 'none' } }); });
  s.addShape(pres.shapes.OVAL, { x: cx - 0.62, y: cy - 0.62, w: 1.24, h: 1.24, fill: { color: C.background2 }, line: { color: C.accent2, width: 1 } });
  T(s, 'Cycle de trois mois', { x: cx - 0.55, y: cy - 0.4, w: 1.1, h: 0.8, fontSize: 10.5, bold: true, color: C.accent3, align: 'center', valign: 'middle', fontFace: H });
  const P4 = [[0, -R0], [R0, 0], [0, R0], [-R0, 0]];
  ph.forEach(([m, h, t], i) => { const [dx, dy] = P4[i]; const w = 2.1, hh = 0.95, x = cx + dx - w / 2, y = cy + dy - hh / 2;
    card(s, x, y, w, hh, { fill: i === 3 ? C.accent3 : C.accent1, shadow: true });
    T(s, [{ text: m, options: { bold: true, fontSize: 10, breakLine: true, color: C.accent2 } }, { text: h, options: { bold: true, fontSize: 11.5, breakLine: true } }, { text: t, options: { fontSize: 9 } }], { x: x + 0.1, y, w: w - 0.2, h: hh, color: C.background1, align: 'center', valign: 'middle', fontFace: H }); });
  // rings
  const rx = 9.0, ry = 3.9;
  const rings = [[1.75, 'Anneau 3 · 1 à 1,5 km', MC.counts], [1.18, 'Anneau 2 · 500 m à 1 km'], [0.62, 'Anneau 1 · moins de 500 m']];
  const tot = r => ['B', 'C', 'D', 'E'].reduce((a, z) => a + MC.counts[z][r], 0);
  const n1 = tot(500), n2 = tot(1000) - tot(500), n3 = tot(1500) - tot(1000);
  [[1.75, HX.lt2], [1.18, HX.accent5], [0.62, HX.accent2]].forEach(([r, col]) => s.addShape(pres.shapes.OVAL, { x: rx - r, y: ry - r, w: 2 * r, h: 2 * r, fill: { color: col }, line: { color: C.background1, width: 2 } }));
  s.addShape(pres.shapes.OVAL, { x: rx - 0.12, y: ry - 0.12, w: 0.24, h: 0.24, fill: { color: C.accent1 }, line: { color: C.background1, width: 2 } });
  T(s, `${n1}`, { x: rx - 0.4, y: ry - 0.52, w: 0.8, h: 0.34, fontSize: 14, bold: true, fontFace: H, color: C.accent3, align: 'center' });
  T(s, `${n2}`, { x: rx - 0.4, y: ry - 1.12, w: 0.8, h: 0.34, fontSize: 14, bold: true, fontFace: H, color: C.accent3, align: 'center' });
  T(s, `${n3}`, { x: rx - 0.4, y: ry - 1.68, w: 0.8, h: 0.34, fontSize: 14, bold: true, fontFace: H, color: C.accent3, align: 'center' });
  const leg = [['T1', 'Anneau 1 · moins de 500 m', n1], ['T2', 'Anneau 2 · 500 m à 1 km', n2], ['T3', 'Anneau 3 · 1 à 1,5 km', n3]];
  leg.forEach(([t, l, n], i) => { const y = 5.82 + i * 0.28; num(s, t, 7.25, y, 0.25, { fs: 8, bg: [HX.accent2, HX.accent5, 'D5DEEA'][i], fg: C.accent3 }); T(s, `${l} : ${n} lieux B à E recensés`, { x: 7.6, y, w: 3.2, h: 0.26, fontSize: 9.5, valign: 'middle' }); });
  T(s, 'Logique de réactivation', { x: 11.0, y: 2.15, w: 1.78, h: 0.3, fontSize: 11, bold: true, color: C.accent1 });
  T(s, [{ text: 'Prospects consentants non convertis relancés en mois 2 puis au trimestre suivant', options: { bullet: { indent: 10 }, breakLine: true } }, { text: 'Contacts sans réponse sortis de la base à l’échéance de conservation', options: { bullet: { indent: 10 }, breakLine: true } }, { text: 'Chaque trimestre : un nouvel anneau et une mise à jour de la carte', options: { bullet: { indent: 10 } } }],
    { x: 11.0, y: 2.5, w: 1.78, h: 3.2, fontSize: 9.5, paraSpaceAfter: 6 });
  sources(s, 'Comptages : lieux des zones B à E recensés dans OpenStreetMap (Nominatim, 30/11/2026), minimum non exhaustif. Séquencement : proposition du cabinet conseil.');
  s.addNotes(`Le programme devient récurrent sur un cycle de trois mois : conquête, conversion, fidélisation, puis une nouvelle opération terrain. À chaque trimestre, la couverture s'étend d'un anneau. Le premier trimestre traite le cœur du quartier, à moins de 500 mètres, où OpenStreetMap recense au moins ${n1} commerces, entreprises, écoles et lieux de vie ; le deuxième l'anneau de 500 mètres à 1 kilomètre, avec au moins ${n2} lieux ; le troisième l'anneau jusqu'à 1,5 kilomètre, avec au moins ${n3} lieux. Les prospects consentants non convertis sont relancés, et les contacts inactifs sont supprimés à l'échéance de conservation.`);
}

// ===================== SLIDE 25 · RECOMMANDATIONS ET DÉCISION =====================
{
  const s = content(5, 'Dix décisions pour lancer l’expérimentation et statuer sur sa prolongation à partir de faits');
  const D = [['Valider le concept « Votre laboratoire, c’est aussi votre voisin ! »', 'Direction Das Labor.', 'S-3'], ['Valider le périmètre géographique (anneau 1, puis 1 km)', 'Das Labor. et CC', 'S-3'],
    ['Lancer le diagnostic du laboratoire (offre, données, conformité)', 'CC', 'S-3 à S-2'], ['Fixer les objectifs à partir de la ligne de base', 'Comité de pilotage', 'S-2'],
    ['Valider le budget : scénario A, B, C ou D', 'Direction Das Labor.', 'S-2'], ['Mettre en place le CRM et déposer les formalités', 'CC et Das Labor.', 'S-2'],
    ['Recruter et former l’équipe', 'CC', 'S-2 à S-1'], ['Lancer l’expérimentation terrain', 'CC', 'S1'],
    ['Tenir l’évaluation intermédiaire à J+15', 'Comité de pilotage', 'S2'], ['Décider de la prolongation : mois 2 et cycle trimestriel', 'Direction Das Labor.', 'S4'] ];
  D.forEach(([t, who, when], i) => { const col = Math.floor(i / 5), row = i % 5; const x = 0.55 + col * 6.2, y = 1.9 + row * 0.69;
    card(s, x, y, 6.03, 0.6, { fill: row % 2 ? C.background1 : C.background2, line: row % 2 ? 'E3E9F1' : undefined });
    num(s, i + 1, x + 0.1, y + 0.1, 0.4, { bg: i >= 7 ? C.accent3 : C.accent1 });
    T(s, t, { x: x + 0.62, y, w: 3.75, h: 0.6, fontSize: 10.5, bold: true, valign: 'middle' });
    T(s, [{ text: who, options: { breakLine: true } }, { text: when, options: { bold: true, color: C.accent1 } }], { x: x + 4.42, y, w: 1.55, h: 0.6, fontSize: 9, color: C.accent6, valign: 'middle', align: 'right' }); });
  card(s, 0.55, 5.45, 12.23, 1.2, { fill: C.accent1 });
  T(s, '« Faire de Das Labor le laboratoire de proximité de référence à Cocody Vallon, grâce à une présence territoriale continue, une relation de confiance et une performance commerciale mesurable. »',
    { x: 0.9, y: 5.45, w: 11.53, h: 1.2, fontSize: 17, italic: true, bold: true, color: C.background1, fontFace: H, align: 'center', valign: 'middle' });
  sources(s, 'Calendrier indicatif en semaines relatives au lancement (S1). Décision 6 : formalités auprès de l’Autorité de protection (loi n° 2013-450, art. 7 et 26).');
  s.addNotes("Pour conclure, dix décisions jalonnent la mission, dans l'ordre. Les six premières se prennent avant le lancement : concept, périmètre, diagnostic, objectifs, budget, puis CRM et formalités réglementaires, qui sont sur le chemin critique. Viennent ensuite le recrutement et la formation, le lancement, l'évaluation à J+15 et la décision de prolongation au bilan du mois 1. L'ambition finale : faire de Das Labor le laboratoire de proximité de référence à Cocody Vallon, par une présence territoriale continue, une relation de confiance et une performance commerciale mesurable.");
}

// ===================== ANNEXE A · OFFRE RÉPLICABLE =====================
{
  const s = content(6, 'Annexe A · Au-delà de Das Labor. : une offre standardisée et réplicable de conquête territoriale de proximité');
  const mods = [['search', 'Diagnostic express', 'Offre, données, conformité, enquête flash'], ['map', 'Cartographie et ciblage', 'OpenStreetMap, zones A à E, anneaux'], ['shirt', 'Concept et kit de campagne', 'Charte client, supports, scripts validés'],
    ['users', 'Déploiement terrain', 'Recrutement, formation, supervision'], ['shield', 'CRM et conformité', 'Formulaire, consentements, formalités'], ['chart', 'Pilotage et ROI', 'Tableau de bord, revues J+15 et J+30'], ['sync', 'Cycle trimestriel', 'Communauté, réactivation, extension']];
  const w = 1.72;
  mods.forEach(([ic, h, t], i) => { const x = 0.55 + i * (w + 0.03);
    card(s, x, 1.9, w, 2.1, { fill: i % 2 ? C.background2 : C.accent5 });
    num(s, i + 1, x + 0.12, 2.02, 0.32, { fs: 10 }); icon(s, ic, x + w / 2 - 0.3, 2.42, 0.6, { bg: C.background1, fg: 'b', ring: '9EC9E3' });
    T(s, h, { x: x + 0.08, y: 3.1, w: w - 0.16, h: 0.42, fontSize: 11, bold: true, color: C.accent1, align: 'center', fontFace: H, valign: 'middle' });
    T(s, t, { x: x + 0.08, y: 3.5, w: w - 0.16, h: 0.46, fontSize: 9, color: C.accent6, align: 'center' }); });
  const cols = [
    ['copy', 'Actifs industrialisables', ['Script de cartographie OpenStreetMap', 'Modèle budgétaire et ROI Excel', 'Formulaire et base CRM types', 'Tableau de bord type', 'Kit conformité : mentions, registre des consentements', 'Guide de formation des agents']],
    ['bullseye', 'Secteurs cibles (hypothèses)', ['Laboratoires et établissements de santé privés, sous réserve déontologique', 'Écoles et établissements privés', 'Assurances et mutuelles', 'Banques de détail', 'Enseignes de distribution', 'Salles de sport et services de proximité']],
    ['coins', 'Modèle économique proposé', ['Forfait de diagnostic et de conception', 'Déploiement facturé à l’homme-mois', 'Abonnement trimestriel : pilotage, CRM, communauté', 'Tarifs à définir']] ];
  cols.forEach(([ic, h, items], i) => { const x = 0.55 + i * 4.16;
    card(s, x, 4.18, 3.91, 2.48, { fill: C.background1, line: 'D5DEEA', shadow: true });
    icon(s, ic, x + 0.15, 4.3, 0.44); T(s, h, { x: x + 0.68, y: 4.3, w: 3.1, h: 0.44, fontSize: 12, bold: true, color: C.accent1, fontFace: H, valign: 'middle' });
    T(s, items.map((t, j) => ({ text: t, options: { bullet: { indent: 10 }, breakLine: j < items.length - 1 } })), { x: x + 0.18, y: 4.85, w: 3.6, h: 1.76, fontSize: 10, paraSpaceAfter: 2 }); });
  sources(s, 'Proposition : Les secteurs cibles sont des hypothèses non étudiées ; aucun tarif n’est avancé.');
  s.addNotes("Cette mission peut devenir une offre standardisée du cabinet conseil. Elle se découpe en sept modules, du diagnostic express au cycle trimestriel, que l'on peut vendre ensemble ou séparément. Les actifs développés pour Das Labor. sont réutilisables : le script de cartographie OpenStreetMap, le modèle budgétaire et de ROI, le formulaire CRM, le tableau de bord, le kit de conformité et le guide de formation. Les secteurs cibles listés sont des hypothèses de marché à étudier. Le modèle économique combine un forfait de conception, un déploiement facturé à l'homme-mois et un abonnement trimestriel ; les tarifs restent à définir.");
}

// ===================== ANNEXE B · SOURCES =====================
{
  const s = content(6, 'Annexe B · Sources consultées, hypothèses et points à valider avec Das Labor.');
  card(s, 0.55, 1.9, 7.05, 4.76, { fill: C.background2 });
  T(s, 'Sources consultées le 30 novembre 2026', { x: 0.75, y: 1.98, w: 6.7, h: 0.32, fontSize: 12.5, bold: true, color: C.accent1, fontFace: H });
  const src = [
    ['Das Labor. : ', 'daslabor.com, pages Siège social, Vision & Mission, Partenaires, Service Labo, Analyses biologiques, Conseil santé, Contact, Design manual'],
    ['Cartographie : ', '© contributeurs OpenStreetMap (ODbL), tuiles tile.openstreetmap.org, points d’intérêt nominatim.openstreetmap.org'],
    ['Données personnelles : ', 'loi n° 2013-450 du 19 juin 2013, JORCI du 8 août 2013 (texte via lexterra.ci) ; autoritedeprotection.ci'],
    ['Déontologie : ', 'code de déontologie publié par l’Ordre national des pharmaciens de Côte d’Ivoire, ordrepharmacien.ci (page du 3 mai 2024)'],
    ['WhatsApp : ', 'blog.whatsapp.com, « Introducing WhatsApp Channels » (2023) ; whatsapp.com/channels'],
    ['SMIG : ', 'communiqué du Conseil des ministres du 21/12/2022 (gouv.ci) ; OIT, projet SAW Côte d’Ivoire'],
    ['Visuels : ', 'photos publiées sur daslabor.com (façade du LBIA, scène au microscope), droits d’usage à confirmer ; maquettes et illustration réalisées pour le projet'], ['Budget : ', 'modèle budgétaire V1, montants arrêtés ; hypothèses de performance du ROI : valeurs de démonstration'] ];
  T(s, src.map(([a, b], i) => [{ text: a, options: { bold: true, color: C.accent3 } }, { text: b, options: { breakLine: i < src.length - 1 } }]).flat(), { x: 0.75, y: 2.42, w: 6.7, h: 4.2, fontSize: 11, paraSpaceAfter: 9 });
  card(s, 7.85, 1.9, 4.93, 4.76, { fill: C.background1, line: 'C0504D', lw: 1 });
  T(s, 'Points à valider avec le laboratoire', { x: 8.05, y: 1.98, w: 4.6, h: 0.32, fontSize: 12.5, bold: true, color: 'C0504D', fontFace: H });
  const pv = ['Actualité de l’offre (médecine du travail, service à domicile, partenaires d’assurance)', 'Statut du biologiste responsable et code de déontologie applicable', 'Données de fréquentation, panier moyen, marge', 'Existence d’une fiche Google Maps et d’un compte WhatsApp Business',
    'Piscine sur le site : existence et conformité', 'Droits d’usage des photos du site', 'Calibrage des hypothèses de performance du ROI à J+15', 'Délai d’instruction de l’Autorité de protection', 'Veille : projet de loi sur la biologie médicale évoqué en 2026 (AIP)'];
  T(s, pv.map((t, j) => ({ text: t, options: { bullet: { indent: 10 }, breakLine: j < pv.length - 1 } })), { x: 8.05, y: 2.42, w: 4.6, h: 4.2, fontSize: 11, paraSpaceAfter: 8 });
  sources(s, 'Toute information non listée ici comme sourcée est une hypothèse ou une proposition du cabinet conseil, identifiée comme telle dans les slides.');
  s.addNotes("Cette annexe permet de vérifier chaque affirmation. Les informations sur Das Labor. proviennent exclusivement de son site officiel ; la carte, d'OpenStreetMap ; le cadre juridique, du texte de la loi 2013-450 et du code de déontologie publié par l'Ordre des pharmaciens. La colonne de droite liste ce qui doit être confirmé avec le laboratoire avant toute diffusion externe, notamment l'actualité de l'offre, le statut du biologiste responsable, la piscine et les droits d'usage des photos.");
}

(async () => {
  await pres.writeFile({ fileName: OUTFILE });
  const { applyTheme } = require('/root/.claude/skills/synced/264bb811-9d13-4dd7-8fc1-03af533e7802_e2e44a3b-7bdf-4cd0-82e8-eb2f0916b742/pptx/scripts/apply_theme.js');
  await applyTheme(OUTFILE, THEME);
  console.log('written', OUTFILE);
})();
