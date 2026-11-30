const K = require('./deck_part1.js');
const { pres, C, HX, H, IMG, WEB, M, MC, LM, LOGO, LOGO_R, nbsp, fr, mfc, pct, T, card, rect, icon, glyph, num, sources, demoTag, content, CH, grid } = K;

// ===================== SLIDE 1 · COUVERTURE =====================
{
  pres.addSection({ title: 'Partie I · Contexte et vision' });
  const s = pres.addSlide({ masterName: 'DL_COVER', sectionTitle: 'Partie I · Contexte et vision' });
  s.addImage({ path: `${WEB}/IMG_9325-1-scaled.jpg`, x: 7.75, y: 0, w: 5.583, h: 7.5, sizing: { type: 'cover', w: 5.583, h: 7.5 }, altText: 'Examen au microscope, photo publiée par Das Labor.' });
  s.addShape(pres.shapes.RECTANGLE, { x: 11.05, y: 7.12, w: 2.2, h: 0.28, fill: { color: '1F2937', transparency: 35 }, line: { type: 'none' } });
  T(s, 'Photo : daslabor.com', { x: 11.05, y: 7.12, w: 2.2, h: 0.28, fontSize: 8.5, color: C.background1, align: 'center', valign: 'middle' });
  s.addImage({ path: LOGO, x: 0.7, y: 0.62, w: 3.1, h: 3.1 / LOGO_R, altText: 'Logo Das Labor.' });
  T(s, 'KCS ADVISORY · PROPOSITION DE MISSION DE CONSEIL', { x: 0.7, y: 1.85, w: 6.8, h: 0.3, fontSize: 11, bold: true, color: C.accent1, charSpacing: 1.5 });
  s.addText('Projet de conquête commerciale territoriale', { placeholder: 'title' });
  T(s, 'Das Labor. · Laboratoire Biodiagnostic Ivoiro-Allemand (LBIA)', { x: 0.7, y: 3.92, w: 6.8, h: 0.4, fontSize: 17, bold: true, fontFace: H });
  T(s, "Stratégie de marketing de proximité, d'acquisition et de fidélisation", { x: 0.7, y: 4.36, w: 6.8, h: 0.35, fontSize: 14, color: C.accent6 });
  card(s, 0.7, 5.0, 6.6, 0.82, { fill: C.background2 });
  T(s, `«${nbsp}Votre laboratoire, c'est aussi votre voisin${nbsp}!${nbsp}»`, { x: 0.95, y: 5.0, w: 6.2, h: 0.82, fontSize: 21, italic: true, bold: true, fontFace: H, color: C.accent1, valign: 'middle' });
  T(s, "Cocody Vallon · Abidjan · Côte d'Ivoire", { x: 0.7, y: 6.35, w: 6.8, h: 0.28, fontSize: 11, bold: true, color: C.text1 });
  T(s, 'Novembre 2026 · Document de travail destiné à la direction de KCS', { x: 0.7, y: 6.65, w: 6.8, h: 0.28, fontSize: 11, color: C.accent6 });
  s.addNotes("Ouverture. Cette présentation propose à la direction de KCS une mission complète de développement commercial territorial pour Das Labor., à travers son laboratoire ivoirien, le LBIA, situé Rue J107 aux II Plateaux Vallon. Il ne s'agit pas d'une campagne publicitaire : c'est un dispositif de conseil qui couvre le diagnostic, la cartographie, la stratégie, l'exécution terrain, le CRM, le modèle financier et le pilotage. Toutes les informations sur Das Labor. proviennent du site officiel, consulté le 30 novembre 2026. Les montants financiers sont des valeurs de démonstration, à remplacer.");
}

// ===================== SLIDE 2 · EXECUTIVE SUMMARY =====================
{
  const s = content(0, 'Une mission de un à deux mois pour installer Das Labor. comme laboratoire de proximité de référence à Cocody Vallon');
  const blocks = [
    ['globe', 'Contexte', "Le LBIA, centre diagnostique du groupe allemand Das Labor. en Côte d'Ivoire, sert déjà particuliers, entreprises, médecins, cliniques et assurances depuis la Rue J107."],
    ['bullseye', 'Enjeu commercial', 'Transformer la proximité géographique en relation durable. Aucune donnée de fréquentation n’a été communiquée : le diagnostic établira la ligne de base.'],
    ['rocket', 'Solution proposée', `Un dispositif territorial «${nbsp}Votre laboratoire, c'est aussi votre voisin${nbsp}!${nbsp}» : présence terrain, offre entreprises, communauté WhatsApp, animations locales.`],
    ['route', 'Dispositif', 'Équipe de 4 ou 6 personnes, un mois ferme et un mois optionnel, cinq zones cibles dans un rayon de 1,5 km, CRM léger et revue à J+15.'],
    ['coins', 'Ressources', 'Quatre scénarios budgétaires en FCFA, construits dans un modèle Excel paramétrable. Les montants affichés sont des valeurs de démonstration.'],
    ['chart', 'Résultats mesurés', 'Douze indicateurs suivis chaque semaine : contacts qualifiés, consentements, nouveaux clients B2C et B2B, CA attribuable, coût d’acquisition, ROI.'] ];
  blocks.forEach(([ic, h, t], i) => {
    const x = 0.55 + (i % 3) * 4.16, y = 1.92 + Math.floor(i / 3) * 2.07, w = 3.91, hh = 1.92;
    card(s, x, y, w, hh, { fill: C.background2 });
    icon(s, ic, x + 0.22, y + 0.22, 0.56);
    T(s, `${i + 1}`, { x: x + w - 0.5, y: y + 0.2, w: 0.3, h: 0.3, fontSize: 12, bold: true, color: C.accent2, fontFace: H, align: 'right' });
    T(s, h, { x: x + 0.92, y: y + 0.3, w: w - 1.4, h: 0.4, fontSize: 15, bold: true, color: C.accent1, fontFace: H });
    T(s, t, { x: x + 0.22, y: y + 0.9, w: w - 0.44, h: hh - 1.0, fontSize: 12 });
  });
  card(s, 0.55, 6.1, 12.23, 0.55, { fill: C.accent5 });
  glyph(s, 'shield', 0.75, 6.2, 0.35, 'd');
  T(s, [{ text: 'Prérequis non négociables : ', options: { bold: true, color: C.accent3 } },
        { text: 'autorisation préalable de l’Autorité de protection des données (loi n° 2013-450, art. 7) et communication « sincère, loyale, formulée avec tact et mesure » (code de déontologie pharmaceutique, art. 40).', options: { color: C.accent3 } }],
    { x: 1.25, y: 6.1, w: 11.4, h: 0.55, fontSize: 12, valign: 'middle' });
  sources(s, 'Sources : daslabor.com (pages consultées le 30/11/2026) ; loi n° 2013-450 du 19 juin 2013 (JORCI du 8 août 2013) ; code de déontologie publié par l’Ordre national des pharmaciens de Côte d’Ivoire.');
  s.addNotes("Synthèse en six points. Le message clé : Das Labor. dispose d'une offre déjà large et d'un emplacement au cœur d'un quartier mixte, mais aucune donnée ne permet aujourd'hui de mesurer sa notoriété ou sa fréquentation locale. La mission propose donc une expérimentation courte, mesurée, et une décision de prolongation fondée sur des faits. Deux prérequis conditionnent tout : la conformité à la loi ivoirienne sur les données personnelles, qui impose une autorisation préalable pour un fichier contenant des numéros de téléphone, et le respect de la déontologie des laboratoires en matière de communication.");
}

// ===================== SLIDE 3 · PRÉSENTATION DAS LABOR. =====================
{
  const s = content(0, 'Das Labor. adosse un laboratoire ivoirien déjà outillé pour les particuliers et les entreprises à un standard qualité allemand');
  s.addImage({ path: `${WEB}/Lab-Abidjan2.jpg`, x: 0.55, y: 1.9, w: 4.3, h: 2.846, altText: 'Façade du Laboratoire Biodiagnostic Ivoiro-Allemand à Abidjan' });
  card(s, 0.55, 4.9, 4.3, 1.72, { fill: C.background2 });
  const info = [['pin', 'II Plateaux Vallon-Cocody, Rue J107, près OIM Canada, Abidjan'], ['phone', '+225 07 58 82 70 67'], ['mail', 'abidjan@daslabor.com · www.daslabor.com'], ['clock', 'Lun. au ven. 7h30 à 17h30 · sam. 7h30 à 12h00']];
  info.forEach(([ic, t], i) => { glyph(s, ic, 0.75, 5.04 + i * 0.38, 0.24); T(s, t, { x: 1.12, y: 5.02 + i * 0.38, w: 3.6, h: 0.34, fontSize: 11, valign: 'middle' }); });
  // groupe
  card(s, 5.1, 1.9, 3.72, 2.85, { fill: C.background1, line: 'D5DEEA', shadow: true });
  T(s, 'Le groupe', { x: 5.3, y: 2.03, w: 3.3, h: 0.25, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  T(s, 'Das Labor. GmbH', { x: 5.3, y: 2.28, w: 3.3, h: 0.36, fontSize: 16, bold: true, color: C.accent1, fontFace: H });
  T(s, [
    { text: 'Société allemande basée à Potsdam', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Mission : créer et faire fonctionner des laboratoires d’analyses médicales de qualité en Afrique subsaharienne', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Trois laboratoires : Abidjan, Lomé, Conakry', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Contrôle qualité externe avec INSTAND e.V.', options: { bullet: { indent: 12 } } }],
    { x: 5.3, y: 2.72, w: 3.36, h: 1.95, fontSize: 11, paraSpaceAfter: 3 });
  // LBIA
  card(s, 9.06, 1.9, 3.72, 2.85, { fill: C.background1, line: 'D5DEEA', shadow: true });
  T(s, 'Le laboratoire', { x: 9.26, y: 2.03, w: 3.3, h: 0.25, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  T(s, 'LBIA · Abidjan', { x: 9.26, y: 2.28, w: 3.3, h: 0.36, fontSize: 16, bold: true, color: C.accent1, fontFace: H });
  T(s, [
    { text: 'Clients cités : particuliers, entreprises, médecins, cliniques, assurances', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Résultats sécurisés en ligne ; service mobile, à domicile ou en entreprise', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Médecine du travail : embauche, visites annuelles, toxicologie', options: { bullet: { indent: 12 }, breakLine: true } },
    { text: 'Dépliants de prévention : diabète, hépatite, grossesse', options: { bullet: { indent: 12 } } }],
    { x: 9.26, y: 2.72, w: 3.36, h: 1.95, fontSize: 11, paraSpaceAfter: 3 });
  // disciplines
  T(s, 'Disciplines documentées au catalogue en ligne (près de 150 analyses décrites)', { x: 5.1, y: 4.92, w: 7.68, h: 0.28, fontSize: 11, bold: true, color: C.accent1 });
  const chips = ['Hématologie', 'Hémostase', 'Immuno-hématologie', 'Biochimie sanguine', 'Biochimie urinaire', 'Biologie moléculaire (PCR)', 'Immunologie et infectiologie', 'Hormonologie', 'Marqueurs tumoraux', 'Bactériologie', 'Parasitologie', 'Dépistage des drogues'];
  let cx = 5.1, cy = 5.22;
  chips.forEach(c => { const w = 0.22 + c.length * 0.068; if (cx + w > 12.78) { cx = 5.1; cy += 0.33; }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w, h: 0.27, rectRadius: 0.13, fill: { color: C.accent5 }, line: { type: 'none' } });
    T(s, c, { x: cx, y: cy, w, h: 0.27, fontSize: 9.5, color: C.accent3, align: 'center', valign: 'middle' }); cx += w + 0.1; });
  T(s, [{ text: 'Assurances partenaires citées : ', options: { bold: true } }, { text: 'AMSA, ASCOMA, Atlantique Assurance, MCI, MUGEF-CI, MUPEMENET-CI, NSIA, Vitalys Assurances, Willis Towers. ' },
        { text: 'Aucune certification ISO n’est mentionnée sur le site : ne pas en revendiquer.', options: { italic: true, color: C.accent6 } }],
    { x: 5.1, y: 6.2, w: 7.68, h: 0.46, fontSize: 9.5 });
  sources(s, 'Sources : daslabor.com, pages Siège social, Vision & Mission, Service Labo, Analyses biologiques, Conseil santé, Contact (consultées le 30/11/2026, date de mise à jour non indiquée). Photo de façade : daslabor.com.');
  s.addNotes("Il faut distinguer deux niveaux. Le groupe, Das Labor. GmbH, est une société allemande basée à Potsdam dont la mission est de créer et d'exploiter des laboratoires d'analyses médicales de qualité en Afrique subsaharienne ; son site présente trois laboratoires, à Abidjan, Lomé et Conakry, et indique un contrôle qualité externe avec INSTAND e.V. Le laboratoire local, le LBIA, est le centre diagnostique du groupe en Côte d'Ivoire. Point important pour la stratégie : le site documente déjà une offre entreprises, avec la médecine du travail, et un service mobile, à domicile ou en entreprise. Ces éléments datent d'une page dont la date de mise à jour n'est pas indiquée : ils doivent être confirmés avec le laboratoire. Aucune certification ISO n'apparaît sur le site, nous n'en revendiquons donc aucune.");
}

// ===================== SLIDE 4 · ENJEUX ET OPPORTUNITÉS =====================
{
  const s = content(0, 'Un potentiel de proximité réel mais non mesuré : le diagnostic doit convertir six hypothèses en faits');
  const hd = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.accent1 }, fontSize: 11.5, valign: 'middle' } });
  const rows = [
    ['Notoriété locale', 'Enseigne visible en façade ; site web et page Facebook existants', 'Notoriété faible auprès des riverains et des actifs du quartier : à mesurer par une enquête flash'],
    ['Accessibilité', 'Rue J107, à environ 80 m de la Rue des Jardins (axe secondaire) ; ouvert du lundi au samedi matin', 'Signalétique d’approche à renforcer ; attentes horaires des actifs à tester'],
    ['Développement commercial', '30 commerces, services et lieux de vie recensés à moins de 500 m, 114 à moins de 1 km ; au moins deux établissements nommés « laboratoire » à moins de 1 km', 'Aucune démarche de proximité structurée à ce jour ; concurrence à qualifier'],
    ['Relations entreprises', 'Offre de médecine du travail documentée ; 5 agences bancaires à moins de 350 m', 'Faible pénétration B2B locale ; décisions RH parfois prises hors du quartier'],
    ['Acquisition et fidélisation', 'Aucune donnée de fréquentation, de chiffre d’affaires ou de base clients communiquée', 'Base existante peu exploitée pour la relation ; consentements à auditer'],
    ['Canaux digitaux', 'Site en français et en anglais ; carte Google intégrée à la page Contact', 'Fiche Google Maps, avis clients et WhatsApp Business à auditer'] ];
  const body = rows.map((r, i) => [
    { text: r[0], options: { bold: true, color: C.accent1, fill: { color: i % 2 ? C.background1 : C.background2 } } },
    { text: r[1], options: { fill: { color: i % 2 ? C.background1 : C.background2 } } },
    { text: r[2], options: { fill: { color: i % 2 ? C.background1 : C.background2 }, color: C.accent3, italic: true } }]);
  s.addTable([[hd('Enjeu'), hd('Ce qui est établi (sources vérifiables)'), hd('Hypothèse à confirmer au diagnostic')], ...body],
    { x: 0.55, y: 1.9, w: 12.23, colW: [2.3, 5.2, 4.73], rowH: [0.36, 0.6, 0.6, 0.66, 0.6, 0.6, 0.6], fontSize: 11, color: C.text1, valign: 'middle', margin: [3, 6, 3, 6], border: { type: 'solid', pt: 0.5, color: 'D5DEEA' } });
  card(s, 0.55, 6.0, 12.23, 0.62, { fill: C.accent5 });
  glyph(s, 'gavel', 0.75, 6.13, 0.36, 'd');
  T(s, [{ text: 'Contrainte structurante : ', options: { bold: true } }, { text: 'la communication d’un laboratoire est encadrée (code de déontologie pharmaceutique, art. 30, 31, 40 et 83 ; loi n° 2013-450, art. 7, 14 et 22). Chaque action sera validée par le biologiste responsable.' }],
    { x: 1.25, y: 6.0, w: 11.4, h: 0.62, fontSize: 11.5, color: C.accent3, valign: 'middle' });
  sources(s, 'Sources : daslabor.com (30/11/2026) ; OpenStreetMap via Nominatim (30/11/2026, recensement non exhaustif, distances à vol d’oiseau) ; ordrepharmacien.ci ; loi n° 2013-450.');
  s.addNotes("Ce tableau sépare volontairement ce que nous savons de ce que nous supposons. Colonne du milieu : uniquement des faits vérifiables, issus du site officiel ou d'OpenStreetMap. Colonne de droite : des hypothèses, que le diagnostic devra confirmer ou infirmer. Les chiffres OpenStreetMap sont des minimums : la base collaborative n'est pas exhaustive. Le dernier encadré est essentiel : un laboratoire d'analyses ne communique pas comme un commerce. Le code de déontologie publié par l'Ordre des pharmaciens de Côte d'Ivoire interdit par exemple de solliciter la clientèle par des procédés contraires à la dignité de la profession et d'accorder des avantages à certains patients. Le code applicable dépendra du statut du biologiste responsable, pharmacien ou médecin : à vérifier.");
}

// ===================== SLIDE 5 · VISION ET MODÈLE STRATÉGIQUE =====================
{
  const s = content(0, 'Cinq piliers enchaînés pour passer de la visibilité à une performance commerciale mesurable');
  const cx = 3.55, cy = 4.28, R = 1.78, d = 1.18;
  const P = [['eye', 'Notoriété'], ['userplus', 'Acquisition'], ['comments', 'Relation'], ['sync', 'Fidélisation'], ['chart', 'Performance']];
  const pos = P.map((_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  s.addShape(pres.shapes.OVAL, { x: cx - R, y: cy - R, w: 2 * R, h: 2 * R, fill: { type: 'none' }, line: { color: C.accent2, width: 2.5, dashType: 'dash' } });
  s.addShape(pres.shapes.OVAL, { x: cx - 0.98, y: cy - 0.98, w: 1.96, h: 1.96, fill: { color: C.background1 }, line: { color: C.accent1, width: 1.5 } });
  T(s, 'Laboratoire de proximité de référence', { x: cx - 0.8, y: cy - 0.55, w: 1.6, h: 1.1, fontSize: 12.5, bold: true, color: C.accent1, fontFace: H, align: 'center', valign: 'middle' });
  pos.forEach(([x, y], i) => {
    s.addShape(pres.shapes.OVAL, { x: x - d / 2, y: y - d / 2, w: d, h: d, fill: { color: i === 4 ? C.accent3 : C.accent1 }, line: { color: C.background1, width: 3 } });
    s.addImage({ path: `${IMG}/icons/${P[i][0]}_w.png`, x: x - 0.2, y: y - 0.36, w: 0.4, h: 0.4 });
    T(s, P[i][1], { x: x - 0.62, y: y + 0.08, w: 1.24, h: 0.3, fontSize: 11, bold: true, color: C.background1, align: 'center', fontFace: H });
  });
  const rows = [
    ['Notoriété', 'Être identifié comme le laboratoire du quartier', 'Taux de reconnaissance (enquête), scans QR'],
    ['Acquisition', 'Transformer les rencontres en premières visites', 'Contacts qualifiés, nouveaux clients B2C et B2B'],
    ['Relation', 'Installer un lien permanent et consenti', 'Consentements, abonnés à la chaîne WhatsApp'],
    ['Fidélisation', 'Faire revenir et recommander', 'Taux de retour, satisfaction'],
    ['Performance', 'Mesurer la contribution économique', 'CA attribuable, coût d’acquisition, ROI'] ];
  T(s, 'Objectif', { x: 8.62, y: 1.92, w: 2.3, h: 0.26, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  T(s, 'Indicateur clé', { x: 10.65, y: 1.92, w: 2.18, h: 0.26, fontSize: 10, bold: true, color: C.accent6, charSpacing: 1 });
  rows.forEach((r, i) => {
    const y = 2.24 + i * 0.86;
    card(s, 6.85, y, 5.93, 0.76, { fill: i % 2 ? C.background1 : C.background2 });
    num(s, i + 1, 6.98, y + 0.19, 0.38, { bg: i === 4 ? C.accent3 : C.accent1 });
    T(s, r[0], { x: 7.45, y, w: 1.15, h: 0.76, fontSize: 11.5, bold: true, color: C.accent1, valign: 'middle', fontFace: H });
    T(s, r[1], { x: 8.62, y, w: 1.95, h: 0.76, fontSize: 11, valign: 'middle' });
    T(s, r[2], { x: 10.65, y, w: 2.05, h: 0.76, fontSize: 11, color: C.accent3, valign: 'middle' });
  });
  sources(s, 'Modèle KCS Advisory. Les indicateurs sont détaillés dans le tableau de bord (slide 22).');
  s.addNotes("Le modèle relie cinq piliers dans un cycle. La notoriété crée les occasions de contact, l'acquisition les transforme en premières visites, la relation installe un lien consenti, la fidélisation fait revenir et recommander, et la performance mesure la contribution économique, ce qui permet de réinvestir dans la notoriété. Chaque pilier a un objectif et un indicateur clé : c'est ce qui distingue un dispositif de conseil d'une campagne ponctuelle.");
}
module.exports = K;
