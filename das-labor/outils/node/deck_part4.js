const K = require('./deck_part3.js');
const { pres, C, HX, H, IMG, WEB, M, MC, LM, LOGO, LOGO_R, nbsp, fr, mfc, pct, T, card, rect, icon, glyph, num, sources, demoTag, finalTag, content, CH, grid } = K;
const PA = M.param;
const SC = M.scen;

// ===================== SLIDE 14 · ORGANISATION =====================
{
  const s = content(3, 'Deux formats d’équipe, 4 ou 6 agents terrain, pilotés par le cabinet conseil et un comité de pilotage commun');
  card(s, 3.65, 1.88, 6.03, 0.62, { fill: C.accent3 });
  T(s, [{ text: 'Comité de pilotage : ', options: { bold: true } }, { text: 'direction Das Labor., biologiste responsable (validation) et Cabinet conseil (pilotage)' }],
    { x: 3.8, y: 1.88, w: 5.75, h: 0.62, fontSize: 11, color: C.background1, align: 'center', valign: 'middle' });
  const org = (x, title, tag, nB2C, nB2B, foot) => {
    const W = 5.95;
    card(s, x, 2.75, W, 2.95, { fill: C.background2 });
    T(s, title, { x: x + 0.2, y: 2.85, w: 3.2, h: 0.36, fontSize: 15, bold: true, color: C.accent1, fontFace: H });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + W - 2.35, y: 2.88, w: 2.15, h: 0.3, rectRadius: 0.15, fill: { color: C.background1 }, line: { color: C.accent1, width: 0.75 } });
    T(s, tag, { x: x + W - 2.35, y: 2.88, w: 2.15, h: 0.3, fontSize: 9.5, bold: true, color: C.accent1, align: 'center', valign: 'middle' });
    const sx = x + W / 2 - 1.15; card(s, sx, 3.35, 2.3, 0.6, { fill: C.accent1 });
    glyph(s, 'tie', sx + 0.16, 3.5, 0.3, 'w');
    T(s, [{ text: 'Pilotage', options: { bold: true, breakLine: true } }, { text: 'Cabinet conseil', options: { fontSize: 9.5 } }], { x: sx + 0.56, y: 3.35, w: 1.7, h: 0.6, fontSize: 12, color: C.background1, valign: 'middle', fontFace: H });
    const n = nB2C + nB2B, bw = n === 4 ? 1.25 : 0.85, gap = n === 4 ? 0.15 : 0.1, tot = n * bw + (n - 1) * gap, x0 = x + (W - tot) / 2;
    s.addShape(pres.shapes.LINE, { x: x + W / 2, y: 3.95, w: 0.001, h: 0.25, line: { color: C.accent1, width: 1.25 } });
    s.addShape(pres.shapes.LINE, { x: x0 + bw / 2, y: 4.2, w: tot - bw, h: 0.001, line: { color: C.accent1, width: 1.25 } });
    for (let i = 0; i < n; i++) {
      const bx = x0 + i * (bw + gap), isB2B = i >= nB2C;
      s.addShape(pres.shapes.LINE, { x: bx + bw / 2, y: 4.2, w: 0.001, h: 0.2, line: { color: C.accent1, width: 1.25 } });
      card(s, bx, 4.4, bw, 0.72, { fill: isB2B ? C.accent3 : C.background1, line: isB2B ? undefined : '465F95' });
      T(s, [{ text: 'Agent', options: { breakLine: true } }, { text: isB2B ? 'B2B' : 'B2C', options: { bold: true } }], { x: bx, y: 4.4, w: bw, h: 0.72, fontSize: 11, color: isB2B ? C.background1 : C.accent1, align: 'center', valign: 'middle', fontFace: H });
    }
    T(s, foot, { x: x + 0.2, y: 5.25, w: W - 0.4, h: 0.38, fontSize: 10.5, color: C.accent6, align: 'center', valign: 'middle' });
  };
  const A = M.scen.A, B = M.scen.B;
  org(0.55, 'Format 4 personnes', 'Scénarios A et C', A['Agents B2C'], A['Agents B2B'], `${A['Agents terrain (B2C + B2B)']} agents terrain · ${A['Homme-mois']} hommes-mois par mois · budget A : ${mfc(A.TOTAL)} FCFA`);
  org(6.83, 'Format 6 personnes', 'Scénarios B et D', B['Agents B2C'], B['Agents B2B'], `${B['Agents terrain (B2C + B2B)']} agents terrain · ${B['Homme-mois']} hommes-mois par mois · budget B : ${mfc(B.TOTAL)} FCFA`);
  const roles = [['Pilotage (cabinet conseil)', 'Briefing, répartition des zones, contrôle qualité des fiches, reporting'], ['Agent B2C', 'Rencontres riverains et actifs, consentements, orientation vers le laboratoire'], ['Agent B2B', 'Prospection entreprises et partenaires, rendez-vous RH, suivi du pipeline']];
  roles.forEach(([h, t], i) => { const x = 0.55 + i * 4.16; T(s, [{ text: h + ' : ', options: { bold: true, color: C.accent1 } }, { text: t }], { x, y: 5.88, w: 3.95, h: 0.78, fontSize: 10.5 }); });
  sources(s, 'Composition des équipes et budgets : modèle budgétaire V1, montants arrêtés. Aucun poste de superviseur : l’encadrement relève du pilotage.');
  s.addNotes(`Deux organisations sont retenues. Le format à 4 personnes compte ${A['Agents B2C']} agents B2C et ${A['Agents B2B']} agent B2B ; le format à 6 personnes, ${B['Agents B2C']} agents B2C et ${B['Agents B2B']} agents B2B. Il n'y a pas de superviseur dédié : le briefing, la répartition des zones, le contrôle des fiches et le reporting sont assurés par le pilotage du cabinet conseil. Un comité de pilotage réunit la direction de Das Labor., le biologiste responsable, qui valide les messages et les supports, et le cabinet conseil. Budgets arrêtés : ${mfc(A.TOTAL)} FCFA pour un mois à 4 agents, ${mfc(B.TOTAL)} FCFA pour un mois à 6 agents.`);
}

// ===================== SLIDE 15 · MÉTHODOLOGIE DE PROSPECTION =====================
{
  const s = content(3, 'Une journée type en huit étapes, du briefing au reporting, encadrée par six règles de conduite');
  const st = [['flag', 'Briefing', 'Objectifs, messages, sécurité'], ['map', 'Répartition', 'Secteurs attribués par binôme'], ['route', 'Prospection', 'Rues, commerces, entreprises'], ['comments', 'Échanges', 'Présentation, besoin déclaré'],
    ['mobile', 'Collecte autorisée', 'Formulaire mobile, données commerciales'], ['filter', 'Qualification', 'Statut et prochaine action'], ['sync', 'Relances', 'Contacts consentants uniquement'], ['chart', 'Reporting', 'Synthèse quotidienne']];
  const w = 1.53;
  s.addShape(pres.shapes.LINE, { x: 0.55 + w / 2, y: 2.27, w: 7 * w, h: 0.001, line: { color: C.accent2, width: 2 } });
  st.forEach(([ic, h, t], i) => { const x = 0.55 + i * w; icon(s, ic, x + w / 2 - 0.36, 1.91, 0.72, { bg: i === 4 ? C.accent3 : C.accent1 });
    num(s, i + 1, x + w / 2 + 0.18, 1.86, 0.26, { bg: C.accent2, fg: C.accent3, fs: 9 });
    T(s, h, { x: x + 0.03, y: 2.72, w: w - 0.06, h: 0.28, fontSize: 11.5, bold: true, color: C.accent1, align: 'center', fontFace: H });
    T(s, t, { x: x + 0.05, y: 3.0, w: w - 0.1, h: 0.5, fontSize: 10, color: C.accent6, align: 'center' }); });
  s.addImage({ path: `${IMG}/illus_agents.png`, x: 0.55, y: 3.65, w: 5.15, h: 3.0, altText: 'Illustration : binôme d’agents de proximité en prospection' });
  T(s, 'Illustration', { x: 0.65, y: 6.35, w: 2, h: 0.22, fontSize: 8.5, italic: true, color: C.accent6 });
  card(s, 5.95, 3.65, 6.83, 3.0, { fill: C.background2 });
  T(s, 'Règles de conduite non négociables', { x: 6.15, y: 3.75, w: 6.4, h: 0.34, fontSize: 13, bold: true, color: C.accent1, fontFace: H });
  const rules = [['idcard', 'Tenue et badge visibles ; identité et objet de la visite annoncés'], ['teach', 'Script validé par le biologiste responsable ; aucun conseil médical'], ['ban', 'Aucune donnée de santé collectée, ni motif d’analyse'],
    ['usercheck', 'Consentement exprès avant tout message ; refus respecté immédiatement'], ['gavel', 'Aucune promesse tarifaire ni avantage (déontologie, art. 30 et 31)'], ['lock', 'Fiches saisies le jour même dans l’outil sécurisé ; pas de papier conservé']];
  rules.forEach(([ic, t], i) => { const col = i % 2, row = Math.floor(i / 2); const x = 6.15 + col * 3.3, y = 4.2 + row * 0.78;
    icon(s, ic, x, y + 0.06, 0.42, { bg: C.background1, fg: 'b', ring: '9EC9E3' }); T(s, t, { x: x + 0.52, y, w: 2.68, h: 0.62, fontSize: 10, valign: 'middle' }); });
  sources(s, 'Méthode : proposition du cabinet conseil. Base légale et déontologique : loi n° 2013-450 (art. 14, 16, 21, 22) ; code de déontologie publié par l’Ordre national des pharmaciens de Côte d’Ivoire (art. 30, 31).');
  s.addNotes("La journée type est standardisée en huit étapes, ce qui permet de former vite et de comparer les binômes. Le cœur du dispositif, c'est la collecte autorisée : le formulaire mobile ne contient que des données commerciales. Les six règles de conduite sont non négociables. Elles protègent les personnes rencontrées, le laboratoire et le cabinet conseil : identification claire, script validé, aucune donnée de santé, consentement avant tout message, aucune promesse tarifaire ni avantage, et saisie immédiate dans un outil sécurisé. L'illustration est une mise en situation, pas une photo.");
}

// ===================== SLIDE 16 · GANTT =====================
{
  const s = content(3, 'Un mois ferme, un mois optionnel : deux semaines de préparation et un point de décision à J+15');
  const lx = 0.55, lw = 3.35, gx = 3.95, cols = ['S-2', 'S-1', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'], cw = (12.78 - gx) / cols.length, top = 1.9;
  const grp = [['Préparation', 0, 2, C.accent6], ['Mois 1 · ferme', 2, 6, C.accent1], ['Mois 2 · optionnel', 6, 10, C.accent4]];
  grp.forEach(([t, a, b, col]) => { card(s, gx + a * cw + 0.02, top, (b - a) * cw - 0.04, 0.3, { fill: col, r: 0.04 }); T(s, t, { x: gx + a * cw, y: top, w: (b - a) * cw, h: 0.3, fontSize: 10.5, bold: true, color: C.background1, align: 'center', valign: 'middle' }); });
  cols.forEach((c, i) => T(s, c, { x: gx + i * cw, y: top + 0.34, w: cw, h: 0.24, fontSize: 9.5, bold: true, color: C.accent6, align: 'center' }));
  const rows = [['Formalités données et déontologie', [[0, 2]], 'f'], ['Préparation : supports, outils, CRM', [[0, 2]], 'f'], ['Recrutement', [[0, 1.6]], 'f'], ['Formation', [[1, 2]], 'f'],
    ['Reconnaissance terrain', [[1.5, 2.5]], 'f'], ['Lancement', [[2, 2]], 'm'], ['Déploiement terrain', [[2, 6]], 'f'], ['Évaluation intermédiaire J+15', [[4, 4]], 'm'], ['Ajustement', [[4, 5]], 'f'],
    ['Consolidation', [[5, 6]], 'f'], ['Bilan mois 1 et décision de prolongation', [[6, 6]], 'm'], ['Mois 2 : deuxième vague terrain', [[6, 9.4]], 'o'], ['Bilan final', [[9.85, 9.85]], 'm']];
  const rh = 0.287, y0 = top + 0.62;
  rows.forEach(([lab, bars, kind], i) => {
    const y = y0 + i * rh;
    if (i % 2 === 0) rect(s, lx, y, 12.78 - lx, rh, HX.lt2);
    T(s, lab, { x: lx + 0.08, y, w: lw - 0.1, h: rh, fontSize: 9.5, valign: 'middle', bold: kind === 'm', color: kind === 'm' ? C.accent3 : C.text1 });
    bars.forEach(([a, b]) => {
      if (kind === 'm') { const x = gx + a * cw - 0.13; s.addShape(pres.shapes.DIAMOND, { x, y: y + 0.04, w: 0.26, h: rh - 0.08, fill: { color: C.accent3 }, line: { color: C.background1, width: 1 } }); }
      else s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: gx + a * cw + 0.03, y: y + 0.07, w: (b - a) * cw - 0.06, h: rh - 0.14, rectRadius: 0.06, fill: { color: kind === 'o' ? C.accent2 : C.accent1 }, line: { type: 'none' } });
    });
  });
  for (let i = 0; i <= cols.length; i++) s.addShape(pres.shapes.LINE, { x: gx + i * cw, y: top + 0.6, w: 0.001, h: rows.length * rh, line: { color: 'D5DEEA', width: 0.5 } });
  T(s, [{ text: 'Point critique : ', options: { bold: true, color: 'C0504D' } }, { text: 'le délai d’instruction de l’Autorité de protection n’est pas connu. Aucune collecte avant autorisation (loi n° 2013-450, art. 7) : le démarrage peut glisser.' }],
    { x: lx, y: 6.33, w: 12.23, h: 0.34, fontSize: 10.5, valign: 'middle' });
  sources(s, 'Planning indicatif ; semaines S-2 et S-1 avant lancement. Le mois 2 est activé uniquement sur décision du comité au bilan du mois 1.');
  s.addNotes("Le planning prévoit deux semaines de préparation, un mois de terrain ferme et un mois optionnel. Les jalons clés sont le lancement, l'évaluation intermédiaire à J+15, qui permet d'ajuster les zones, les messages et la répartition, puis le bilan du mois 1 qui conditionne l'activation du mois 2. Le point critique est réglementaire : la loi 2013-450 soumet à autorisation préalable un fichier contenant des numéros de téléphone et un éventuel transfert hors de la CEDEAO. Le délai d'instruction n'est pas connu : il faut déposer les formalités dès la décision de lancement.");
}

// ===================== SLIDE 17 · DIGITAL ET CRM =====================
{
  const s = content(3, 'Un CRM léger et évolutif, conçu pour la loi n° 2013-450 : aucune donnée de santé, des consentements tracés');
  // phone mockup
  const px = 0.6, py = 1.88, pw = 2.75, ph = 4.8;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: py, w: pw, h: ph, rectRadius: 0.3, fill: { color: '1F2937' }, line: { type: 'none' }, shadow: K.shadow() });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 0.12, w: pw - 0.2, h: ph - 0.24, rectRadius: 0.22, fill: { color: C.background1 }, line: { type: 'none' } });
  rect(s, px + 0.1, py + 0.3, pw - 0.2, 0.42, HX.accent1);
  T(s, 'Fiche contact · Campagne Vallon', { x: px + 0.2, y: py + 0.3, w: pw - 0.4, h: 0.42, fontSize: 10, bold: true, color: C.background1, valign: 'middle' });
  const f = ['Nom et prénom', 'Téléphone', 'Type : B2C · B2B · partenaire', 'Entreprise ou organisation', 'Zone (A à E) et anneau', 'Date de visite', 'Statut commercial', 'Prochaine action'];
  f.forEach((t, i) => { const y = py + 0.82 + i * 0.37; T(s, t, { x: px + 0.22, y, w: pw - 0.44, h: 0.16, fontSize: 8.5, color: C.accent6 });
    s.addShape(pres.shapes.RECTANGLE, { x: px + 0.22, y: y + 0.16, w: pw - 0.44, h: 0.17, fill: { color: C.background2 }, line: { color: 'D5DEEA', width: 0.5 } }); });
  const cy = py + 3.8; s.addShape(pres.shapes.RECTANGLE, { x: px + 0.22, y: cy + 0.03, w: 0.15, h: 0.15, fill: { color: C.background1 }, line: { color: C.accent1, width: 1 } });
  T(s, 'J’accepte de recevoir des informations du LBIA (WhatsApp, SMS)', { x: px + 0.42, y: cy, w: pw - 0.62, h: 0.34, fontSize: 8, color: C.text1 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.5, y: cy + 0.44, w: pw - 1.0, h: 0.3, rectRadius: 0.15, fill: { color: C.accent1 }, line: { type: 'none' } });
  T(s, 'Enregistrer', { x: px + 0.5, y: cy + 0.44, w: pw - 1.0, h: 0.3, fontSize: 9.5, bold: true, color: C.background1, align: 'center', valign: 'middle' });
  // architecture
  const ax = 3.7, aw = 2.95;
  const arch = [['mobile', 'Google Forms', 'Collecte mobile par les agents'], ['database', 'Google Sheets ou CRM', 'Base unique, accès par rôle'], ['chart', 'Looker Studio ou Power BI', 'Tableau de bord automatisé'], ['file', 'Reporting', 'Hebdomadaire, comité de pilotage']];
  arch.forEach(([ic, h, t], i) => { const y = 1.9 + i * 0.92; card(s, ax, y, aw, 0.72, { fill: i === 1 ? C.accent5 : C.background2 }); icon(s, ic, ax + 0.12, y + 0.13, 0.46);
    T(s, [{ text: h, options: { bold: true, color: C.accent1, breakLine: true } }, { text: t, options: { color: C.accent6 } }], { x: ax + 0.68, y, w: aw - 0.75, h: 0.72, fontSize: 10.5, valign: 'middle' });
    if (i < 3) s.addShape(pres.shapes.DOWN_ARROW, { x: ax + aw / 2 - 0.1, y: y + 0.74, w: 0.2, h: 0.16, fill: { color: C.accent2 }, line: { type: 'none' } }); });
  card(s, ax + aw + 0.2, 2.35, 1.35, 1.95, { fill: C.background1, line: '9EC9E3' });
  icon(s, 'map', ax + aw + 0.2 + 0.43, 2.48, 0.5, { bg: C.accent2, fg: 'd' });
  T(s, [{ text: 'Google Maps', options: { bold: true, color: C.accent1, breakLine: true } }, { text: 'Zones, visites et itinéraires des binômes' }], { x: ax + aw + 0.28, y: 3.05, w: 1.2, h: 1.2, fontSize: 9.5, align: 'center' });
  card(s, ax, 5.65, 4.5, 1.0, { fill: C.accent3 });
  glyph(s, 'ban', ax + 0.15, 5.85, 0.36, 'w');
  T(s, [{ text: 'Jamais dans la base commerciale : ', options: { bold: true } }, { text: 'données de santé, motif de visite, prescription, résultat, numéro de dossier patient.' }],
    { x: ax + 0.62, y: 5.65, w: 3.78, h: 1.0, fontSize: 10.5, color: C.background1, valign: 'middle' });
  // rules
  const rx = 8.45, rw = 4.33;
  card(s, rx, 1.88, rw, 4.78, { fill: C.background2 });
  T(s, 'Règles de protection des données', { x: rx + 0.18, y: 1.96, w: rw - 0.3, h: 0.32, fontSize: 12.5, bold: true, color: C.accent1, fontFace: H });
  const R = [['Formalités', 'autorisation préalable : numéros de téléphone, transfert hors CEDEAO', 'art. 7, 26'], ['Information', 'identité, finalité, destinataires, durée, droits, transferts', 'art. 28'],
    ['Consentement', 'exprès, préalable, horodaté', 'art. 14, 22'], ['Minimisation', 'données commerciales strictement nécessaires', 'art. 16'], ['Droits', 'accès, rectification, opposition gratuite, effacement, « STOP »', 'art. 29 à 33'],
    ['Sécurité', 'comptes nominatifs, accès par rôle, double authentification, journalisation', 'art. 41'], ['Conservation', 'durée à fixer avec l’Autorité ; proposition : 12 mois sans interaction', 'art. 43'], ['Séparation', 'aucune passerelle avec le système du laboratoire', 'principe']];
  R.forEach(([h, t, a], i) => { const y = 2.36 + i * 0.535;
    T(s, [{ text: h + ' : ', options: { bold: true, color: C.accent3 } }, { text: t }], { x: rx + 0.18, y, w: rw - 1.15, h: 0.5, fontSize: 9.5, valign: 'middle' });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rx + rw - 0.92, y: y + 0.12, w: 0.8, h: 0.26, rectRadius: 0.13, fill: { color: C.background1 }, line: { color: C.accent1, width: 0.75 } });
    T(s, a, { x: rx + rw - 0.92, y: y + 0.12, w: 0.8, h: 0.26, fontSize: 8.5, bold: true, color: C.accent1, align: 'center', valign: 'middle' }); });
  sources(s, 'Loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel (JORCI, 8 août 2013) ; notion de pays tiers hors CEDEAO : notice de l’Autorité de protection (autoritedeprotection.ci).');
  s.addNotes("L'architecture reste volontairement simple : un formulaire mobile pour la collecte, une base unique, un tableau de bord automatisé et un reporting hebdomadaire, plus une carte partagée des zones. Elle peut évoluer vers un CRM dédié si l'expérimentation est prolongée. La conformité est intégrée dès la conception. Trois points de la loi 2013-450 sont structurants : l'article 7 soumet à autorisation préalable un traitement portant sur des numéros de téléphone et tout transfert vers un pays tiers ; l'article 22 interdit la prospection sans consentement préalable ; l'article 28 impose d'informer la personne dès la collecte. Si l'outil retenu héberge les données hors de la CEDEAO, il faudra l'autorisation prévue par l'article 26, ou choisir un hébergement local. Aucune donnée de santé n'entre dans la base commerciale.");
}

// ===================== SLIDE 18 · STRUCTURE BUDGÉTAIRE =====================
{
  const A = SC.A;
  const share = (A['Rémunération des agents'] + A['Pilotage']) / A.TOTAL;
  const s = content(4, `Quatre postes de coût : la rémunération des agents et le pilotage pèsent ${fr(share * 100)}${nbsp}% du budget`);
  const hd = (t, al) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, valign: 'middle', align: al || 'left' } });
  const P = [['Rémunération des agents', `B2C ${fr(PA['Agent B2C'])} et B2B ${fr(PA['Agent B2B'])} FCFA par mois`, 'Variable', A['Rémunération des agents']],
    ['Téléphonie et data', `${fr(PA['Téléphonie et data'])} FCFA par personne et par mois`, 'Variable', A['Déplacements et téléphonie']],
    ['Pilotage', `${fr(PA['Pilotage et reporting (encadrement)'])} FCFA par mois`, 'Fixe par mois', A['Pilotage']],
    ['Imprévus', `${fr(PA['Imprévus'] * 100)}${nbsp}% du sous-total`, 'Variable', A['Imprévus']]];
  const nc = { 'Variable': C.accent1, 'Fixe par mois': C.accent3 };
  s.addTable([[hd('#'), hd('Poste'), hd('Paramètre arrêté'), hd('Nature'), hd('Scénario A (FCFA)', 'right')],
    ...P.map((r, i) => [{ text: String(i + 1), options: { align: 'center', color: C.accent6 } }, { text: r[0], options: { bold: true } }, { text: r[1] }, { text: r[2], options: { bold: true, color: nc[r[2]] } }, { text: fr(r[3]), options: { align: 'right', bold: true } }]
      .map(c => ({ text: c.text, options: Object.assign({ fill: { color: i % 2 ? C.background1 : C.background2 } }, c.options) }))),
    [{ text: '' }, { text: 'Total', options: { bold: true, color: C.background1 } }, { text: '' }, { text: '' }, { text: fr(A.TOTAL), options: { bold: true, color: C.background1, align: 'right' } }].map(c => ({ text: c.text, options: Object.assign({ fill: { color: C.accent3 } }, c.options) }))],
    { x: 0.55, y: 1.9, w: 7.1, colW: [0.4, 2.0, 2.45, 1.1, 1.15], rowH: 0.5, fontSize: 11, valign: 'middle', margin: [2, 6, 2, 6], border: { type: 'solid', pt: 0.5, color: 'D5DEEA' } });
  card(s, 0.55, 5.1, 7.1, 1.55, { fill: C.accent5 });
  glyph(s, 'check', 0.75, 5.28, 0.32, 'd');
  T(s, [{ text: 'Contrôle : ', options: { bold: true } }, { text: `les rémunérations arrêtées (${fr(PA['Agent B2C'])} et ${fr(PA['Agent B2B'])} FCFA par mois) sont supérieures au SMIG de ${fr(PA['Référence : SMIG mensuel (plancher légal)'])} FCFA.`, options: { breakLine: true } },
        { text: 'Lecture : ', options: { bold: true } }, { text: 'la rémunération et la téléphonie varient avec l’effectif et la durée ; le pilotage est fixe par mois, d’où l’effet d’échelle de la slide 19. Seuls les postes dotés d’un montant dans le modèle V1 figurent ici.' }],
    { x: 1.2, y: 5.18, w: 6.3, h: 1.4, fontSize: 10.5, color: C.accent3, valign: 'middle', paraSpaceAfter: 4 });
  s.addChart(pres.charts.DOUGHNUT, [{ name: 'Scénario A', labels: P.map(p => p[0]), values: P.map(p => Math.round(p[3] / 1000) / 1000) }],
    Object.assign({}, CH, { x: 7.95, y: 1.9, w: 4.83, h: 3.5, holeSize: 58, chartColors: ['2E3F66', '9EC9E3', '465F95', 'B8C2D1'], showLegend: true, legendPos: 'r', showPercent: true, showValue: false, dataLabelColor: 'FFFFFF', dataLabelFontSize: 10,
      showTitle: true, title: `Scénario A : répartition du budget (${mfc(A.TOTAL)} FCFA)` }));
  finalTag(s, 8.6, 5.55, 3.55);
  sources(s, 'Modèle budgétaire V1 (onglets Paramètres et Scénarios), montants arrêtés. SMIG : communiqué du Conseil des ministres du 21/12/2022 (gouv.ci).');
  s.addNotes(`Le budget arrêté repose sur quatre postes. La rémunération des agents : ${fr(PA['Agent B2C'])} FCFA par mois pour un agent B2C et ${fr(PA['Agent B2B'])} FCFA pour un agent B2B. La téléphonie : ${fr(PA['Téléphonie et data'])} FCFA par personne et par mois. Le pilotage : ${fr(PA['Pilotage et reporting (encadrement)'])} FCFA par mois. Et ${fr(PA['Imprévus'] * 100)} % d'imprévus. Pour le scénario A, un mois à 4 agents, le total atteint ${fr(A.TOTAL)} FCFA, dont ${fr(share * 100)} % pour la rémunération et le pilotage. Les rémunérations sont supérieures au SMIG de 75 000 FCFA.`);
}

// ===================== SLIDE 19 · QUATRE SIMULATIONS =====================
{
  const s = content(4, 'Le coût par homme-mois baisse avec la taille de l’équipe, pas avec la durée : le pilotage mensuel est réparti sur plus d’agents');
  const keys = ['A', 'B', 'C', 'D'], lab = { A: 'A · 4 pers. · 1 mois', B: 'B · 6 pers. · 1 mois', C: 'C · 4 pers. · 2 mois', D: 'D · 6 pers. · 2 mois' };
  const hd = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, valign: 'middle', align: 'center' } });
  s.addTable([[hd('Scénario'), hd('Effectif'), hd('Durée'), hd('Hommes-mois'), hd('Total (FCFA)'), hd('Coût / homme-mois')],
    ...keys.map((k, i) => [k, SC[k]['Effectif total'], SC[k]['Homme-mois'] / SC[k]['Effectif total'], SC[k]['Homme-mois'], fr(SC[k].TOTAL), fr(SC[k]['Coût par homme-mois'])].map((v, j) => ({ text: j === 0 ? lab[k] : j === 2 ? `${v} mois` : String(v), options: { fill: { color: i % 2 ? C.background1 : C.background2 }, bold: j === 0 || j === 4, align: j === 0 ? 'left' : 'center', color: j === 5 ? C.accent1 : C.text1 } })))],
    { x: 0.55, y: 1.9, w: 7.0, colW: [1.95, 0.85, 0.85, 1.05, 1.15, 1.15], rowH: 0.34, fontSize: 10.5, valign: 'middle', margin: [2, 5, 2, 5], border: { type: 'solid', pt: 0.5, color: 'D5DEEA' } });
  const cats = [['Rémunération des agents', 'Rémunération des agents'], ['Téléphonie et data', 'Déplacements et téléphonie'], ['Pilotage', 'Pilotage'], ['Imprévus', 'Imprévus']];
  s.addChart(pres.charts.BAR, cats.map(([nm, key]) => ({ name: nm, labels: keys.map(k => `Scénario ${k}`), values: keys.map(k => Math.round(SC[k][key] / 1e4) / 100) })),
    Object.assign({}, CH, { x: 0.55, y: 3.75, w: 7.0, h: 2.92, barDir: 'col', barGrouping: 'stacked', chartColors: ['2E3F66', '9EC9E3', '465F95', 'B8C2D1'], showLegend: true, legendPos: 'r',
      valGridLine: grid(), catGridLine: { style: 'none' }, valAxisLabelFormatCode: '0', showValue: false, showTitle: true, title: 'Ventilation des coûts (M FCFA)', barGapWidthPct: 60 }));
  s.addChart(pres.charts.BAR, [{ name: 'Coût par homme-mois', labels: keys.map(k => `Scén. ${k}`), values: keys.map(k => Math.round(SC[k]['Coût par homme-mois'] / 1e3)) }],
    Object.assign({}, CH, { x: 7.85, y: 1.9, w: 4.93, h: 3.35, barDir: 'col', chartColors: ['465F95'], showLegend: false, valGridLine: grid(), catGridLine: { style: 'none' }, showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0',
      valAxisLabelFormatCode: '0', valAxisMinVal: 0, showTitle: true, title: 'Coût par homme-mois (k FCFA)', barGapWidthPct: 70 }));
  finalTag(s, 8.55, 5.38, 3.55);
  const gain = 1 - SC.B['Coût par homme-mois'] / SC.A['Coût par homme-mois'];
  T(s, [{ text: `−${fr(gain * 100)}${nbsp}%`, options: { bold: true, fontSize: 22, color: C.accent1, fontFace: H } }, { text: `  de coût par homme-mois entre les formats 4 et 6 personnes : le pilotage (${fr(PA['Pilotage et reporting (encadrement)'])} FCFA par mois) est réparti sur 6 agents au lieu de 4. À format égal, la durée ne change pas ce coût.`, options: { fontSize: 10.5 } }],
    { x: 7.85, y: 5.75, w: 4.93, h: 0.92, color: C.accent3, valign: 'middle' });
  sources(s, 'Modèle budgétaire V1, onglet Scénarios (montants arrêtés).');
  s.addNotes(`Quatre simulations croisent la taille de l'équipe et la durée, avec les montants arrêtés : ${mfc(SC.A.TOTAL)} FCFA pour le scénario A, ${mfc(SC.B.TOTAL)} pour B, ${mfc(SC.C.TOTAL)} pour C et ${mfc(SC.D.TOTAL)} FCFA pour D. Le coût par homme-mois est de ${fr(SC.A['Coût par homme-mois'])} FCFA à 4 agents et de ${fr(SC.B['Coût par homme-mois'])} FCFA à 6 agents, soit ${fr(gain * 100)} % de moins : le pilotage, fixe par mois, est réparti sur plus d'agents. La durée ne modifie pas ce coût, car aucun coût de lancement n'est retenu : doubler la durée double le budget.`);
}

// ===================== SLIDE 20 · CAMPAGNES TRIMESTRIELLES =====================
{
  const CP = M.camp, L4 = CP.L4['TOTAL TRIMESTRE'], L6 = CP.L6['TOTAL TRIMESTRE'];
  const s = content(4, `Sans coût de lancement retenu, chaque trimestre coûte le même montant : ${mfc(L4)} FCFA à 4 agents, ${mfc(L6)} FCFA à 6`);
  const cats = [['Mois 1 : rémunération et téléphonie', 'Mois 1 : équipe et terrain'], ['Mois 1 : coûts de lancement', 'Mois 1 : coûts de lancement et de renouvellement'], ['Mois 1 : pilotage', 'Mois 1 : digital et pilotage'], ['Mois 2 et 3 : pilotage allégé', 'Mois 2 et 3 : relation et communauté'], ['Imprévus', 'Imprévus']]
    .filter(([, key]) => CP.L4[key] + CP.L6[key] > 0);
  const colors = ['2E3F66', '465F95', '6F86B5', '7D8799'];
  s.addChart(pres.charts.BAR, cats.map(([nm, key]) => ({ name: nm, labels: [`Format 4 agents : ${mfc(L4)}`, `Format 6 agents : ${mfc(L6)}`], values: ['L4', 'L6'].map(k => Math.round(CP[k][key] / 1e4) / 100) })),
    Object.assign({}, CH, { x: 0.55, y: 1.9, w: 7.2, h: 4.75, barDir: 'col', barGrouping: 'stacked', chartColors: colors.slice(0, cats.length), showLegend: true, legendPos: 'b',
      valGridLine: grid(), catGridLine: { style: 'none' }, valAxisLabelFormatCode: '0.0', showValue: true, dataLabelPosition: 'ctr', dataLabelFormatCode: '0.00', dataLabelColor: 'FFFFFF',
      showTitle: true, title: 'Coût d’un trimestre de campagne (M FCFA)', barGapWidthPct: 90 }));
  card(s, 8.05, 1.9, 4.73, 1.25, { fill: C.accent1 });
  T(s, [{ text: `${mfc(L4)} et ${mfc(L6)} FCFA`, options: { fontSize: 24, bold: true, fontFace: H, breakLine: true } }, { text: 'par trimestre, formats 4 et 6 agents : même montant d’un trimestre à l’autre', options: { fontSize: 10.5 } }],
    { x: 8.25, y: 1.92, w: 4.4, h: 1.2, color: C.background1, valign: 'middle' });
  const blocks = [['sync', 'Identique à chaque trimestre', 'Le modèle V1 ne retient aucun coût de lancement : le premier trimestre et les suivants ont le même coût.'],
    ['users', 'Mois 1 : opération terrain', `Rémunération et téléphonie des agents, pilotage de ${fr(PA['Pilotage et reporting (encadrement)'])} FCFA.`],
    ['chart', 'Mois 2 et 3 : consolidation', `Pilotage allégé de ${fr(PA['Pilotage allégé (mois 2 et 3)'])} FCFA par mois, puis ${fr(PA['Imprévus'] * 100)}${nbsp}% d’imprévus sur le trimestre.`]];
  blocks.forEach(([ic, h, t], i) => { const y = 3.3 + i * 0.78; icon(s, ic, 8.05, y + 0.04, 0.46, { bg: i === 0 ? C.accent2 : C.accent1, fg: i === 0 ? 'd' : 'w' });
    T(s, [{ text: h, options: { bold: true, color: C.accent1, breakLine: true } }, { text: t }], { x: 8.65, y, w: 4.13, h: 0.74, fontSize: 10.5 }); });
  card(s, 8.05, 5.68, 4.73, 0.6, { fill: C.background2 });
  T(s, [{ text: 'Sur quatre trimestres : ', options: { bold: true, color: C.accent3 } }, { text: `${mfc(4 * L4)} FCFA (4 agents) ou ${mfc(4 * L6)} FCFA (6 agents)` }], { x: 8.2, y: 5.68, w: 4.5, h: 0.6, fontSize: 10.5, valign: 'middle' });
  finalTag(s, 8.05, 6.36, 4.73);
  sources(s, 'Modèle budgétaire V1, onglet Campagnes : trimestre = mois 1 terrain, mois 2 conversion, mois 3 fidélisation. Total sur quatre trimestres : 4 × coût trimestriel.');
  s.addNotes(`Une campagne trimestrielle comprend un mois de terrain puis deux mois de consolidation et de fidélisation, assurés par un pilotage allégé. Avec les montants arrêtés, aucun coût de lancement n'est retenu : le premier trimestre et les suivants coûtent donc le même montant, ${fr(L4)} FCFA pour le format à 4 agents et ${fr(L6)} FCFA pour le format à 6 agents. Sur une année de quatre trimestres, cela représente ${mfc(4 * L4)} FCFA ou ${mfc(4 * L6)} FCFA.`);
}

// ===================== SLIDE 21 · RENTABILITÉ ET ROI =====================
{
  const s = content(4, 'La rentabilité dépend de la conversion, de la fidélité et des conventions B2B : le modèle donne le seuil à atteindre');
  const R = M.roi, ks = ['pess', 'real', 'opt'];
  const hd = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, valign: 'middle', align: 'center' } });
  const rows = [
    ['Personnes rencontrées par agent B2C et par jour', k => fr(R[k]['Personnes rencontrées par agent B2C et par jour']), 'h'],
    ['Conversion en première visite (parmi les consentants)', k => pct(R[k]['Taux de conversion en première visite (parmi les consentants)']), 'h'],
    ['Panier moyen × visites par an', k => `${fr(R[k]['Panier moyen par visite'] / 1000)}${nbsp}k × ${fr(R[k]['Visites par client sur 12 mois'], 1)}`, 'h'],
    ['Conventions B2B × salariés couverts', k => `${R[k]['Conventions B2B signées']} × ${R[k]['Salariés couverts par convention']}`, 'h'],
    ['Nouveaux clients B2C', k => fr(R[k]['Nouveaux clients B2C']), 'r'],
    ['CA incrémental sur 12 mois (FCFA)', k => mfc(R[k]['CA incrémental total']), 'r'],
    ['Marge incrémentale (FCFA)', k => mfc(R[k]['Marge incrémentale']), 'r'],
    ['ROI sur 12 mois', k => pct(R[k]['ROI sur 12 mois']), 'k'],
    ['Coût d’acquisition par nouveau client', k => `${fr(R[k]["Coût d'acquisition par nouveau client (B2C + salariés couverts)"] / 1000)}${nbsp}k`, 'r'],
    ['Délai de récupération (mois)', k => fr(R[k]['Délai de récupération (mois)']), 'r'],
    ['Seuil : clients B2C nécessaires sans B2B', k => fr(R[k]['Seuil : nouveaux clients B2C nécessaires sans B2B']), 'k'] ];
  s.addTable([[hd(`Scénario A · ${mfc(R.cost)} FCFA`), hd('Pessimiste'), hd('Réaliste'), hd('Optimiste')],
    ...rows.map(([l, f, t], i) => [{ text: l, options: { bold: t === 'k', color: t === 'h' ? C.accent6 : C.text1, italic: t === 'h' } }, ...ks.map(k => ({ text: f(k), options: { align: 'center', bold: t === 'k', color: t === 'k' ? C.accent1 : t === 'h' ? C.accent6 : C.text1 } }))].map(c => ({ text: c.text, options: Object.assign({ fill: { color: t === 'h' ? C.background1 : i % 2 ? C.background1 : C.background2 } }, c.options) })))],
    { x: 0.55, y: 1.9, w: 7.1, colW: [3.5, 1.2, 1.2, 1.2], rowH: 0.36, fontSize: 10.5, valign: 'middle', margin: [2, 5, 2, 5], border: { type: 'solid', pt: 0.5, color: 'D5DEEA' } });
  s.addChart(pres.charts.BAR, [{ name: 'Coût de la campagne', labels: ['Pessimiste', 'Réaliste', 'Optimiste'], values: ks.map(() => Math.round(R.cost / 1e4) / 100) },
    { name: 'Marge incrémentale 12 mois', labels: ['Pessimiste', 'Réaliste', 'Optimiste'], values: ks.map(k => Math.round(R[k]['Marge incrémentale'] / 1e4) / 100) }],
    Object.assign({}, CH, { x: 7.95, y: 1.9, w: 4.83, h: 2.95, barDir: 'col', chartColors: ['B8C2D1', '465F95'], showLegend: true, legendPos: 'b', valGridLine: grid(), catGridLine: { style: 'none' },
      showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0.0', valAxisLabelFormatCode: '0', showTitle: true, title: 'Coût et marge, scénario A (M FCFA)', barGapWidthPct: 60 }));
  card(s, 7.95, 4.98, 4.83, 1.06, { fill: C.background2 });
  T(s, [{ text: 'Seuil de rentabilité', options: { bold: true, color: C.accent1, breakLine: true } }, { text: 'Clients nécessaires = coût de la campagne ÷ (panier moyen × visites par an × taux de marge)', options: { fontSize: 10.5 } }],
    { x: 8.12, y: 5.02, w: 4.55, h: 1.0, fontSize: 12, valign: 'middle' });
  demoTag(s, 7.95, 6.18, 4.83, 'HYPOTHÈSES DE PERFORMANCE : DÉMONSTRATION');
  sources(s, 'Modèle budgétaire V1, onglet ROI : coût arrêté, performance en démonstration. Attribution par code campagne compté à l’accueil, sans lien avec les dossiers patients. Horizon 12 mois.');
  s.addNotes(`Le modèle de rentabilité est entièrement paramétrable. Avec le coût arrêté du scénario A, soit ${fr(R.cost)} FCFA, et des hypothèses de performance qui restent des valeurs de démonstration, le ROI à 12 mois va de ${pct(R.pess['ROI sur 12 mois'])} en pessimiste à ${pct(R.opt['ROI sur 12 mois'])} en optimiste. Ces chiffres ne sont pas des prévisions : ils montrent quels leviers comptent. Une campagne d'un mois a un coût immédiat, alors que la marge se construit dans la durée, par la fidélité des clients et par les conventions d'entreprise. L'indicateur de décision est le seuil de rentabilité : le nombre de nouveaux clients à atteindre compte tenu du panier moyen, de la fréquence de visite et de la marge. Ces paramètres seront mesurés dès J+15, avec un comptage agrégé des codes campagne, sans lien avec les dossiers médicaux.`);
}
module.exports = K;
