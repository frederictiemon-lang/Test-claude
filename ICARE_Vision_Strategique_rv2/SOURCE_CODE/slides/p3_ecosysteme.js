// Partie III : écosystème de santé et interopérabilité.
const { C, F, W, MX } = require("../lib/ds");
const { divider } = require("./common");

module.exports = async (d) => {
  const SEC = "III. Écosystème et interopérabilité";
  const K = "Partie III · Écosystème et interopérabilité";

  divider(d, SEC, "03", "Écosystème de santé et interopérabilité",
    "Le patient au centre, des acteurs qui échangent selon des standards, des données protégées et un engagement social.",
    ["Défis des établissements", "Besoins des acteurs", "Écosystème autour du patient", "Standards d'échange", "Sécurité et confidentialité", "Fonds social ICARE", "Ambition stratégique"],
    "Troisième partie : les acteurs que la plateforme relie, leurs besoins, et les conditions de confiance de leurs échanges.");

  // ---------- Défis des établissements ----------
  {
    const s = d.slide("light", SEC, { title: "Les défis auxquels répond ICARE", kicker: K, notes: "Les défis des structures de santé, regroupés en trois familles : la prise en charge des patients, la gestion et le pilotage, le numérique et l'interopérabilité. En bas, les nouveaux relais de croissance identifiés : services aux entreprises et services internet aux patients." });
    const cols = [
      ["TbHeartbeat", "Prise en charge des patients", ["Qualité de la prise en charge des patients", "Suivi des malades chroniques", "Gestion de la file d'attente", "Dossier médical patient unique", "Assistance au diagnostic du médecin", "Médecine du sport"]],
      ["TbChartBar", "Gestion et pilotage", ["Facturation : clients particuliers, entreprises, assureurs", "Lutte contre la fraude, maîtrise des stocks", "Maîtrise des honoraires des vacataires", "Pilotage médico-technique et médico-économique"]],
      ["TbArrowsExchange", "Numérique et interopérabilité", ["Intégration du numérique", "Interopérabilité (compatibilité DICOM, HL7)", "Intégration de capteurs connectés pour la télésurveillance"]],
    ];
    const gx = 0.3, cw = (W - 2 * MX - 2 * gx) / 3, y0 = 1.55, ch = 4.3;
    for (let i = 0; i < 3; i++) {
      const x = MX + i * (cw + gx);
      d.card(s, x, y0, cw, ch, { fill: C.cloud, shadow: false });
      await d.tile(s, cols[i][0], x + 0.3, y0 + 0.3, 0.55, { bg: [C.cyan, C.blue, C.navy][i] });
      d.text(s, cols[i][1], { x: x + 1.0, y: y0 + 0.3, w: cw - 1.2, h: 0.55, fontFace: F.sub, fontSize: 14.5, color: C.navy, valign: "middle" });
      cols[i][2].forEach((t, j) => {
        const y = y0 + 1.1 + j * 0.52;
        d.line(s, x + 0.3, y - 0.04, x + cw - 0.3, y - 0.04, { color: C.line, width: 0.75 });
        d.text(s, t, { x: x + 0.3, y, w: cw - 0.6, h: 0.48, fontSize: 11.5, color: C.text, valign: "middle" });
      });
    }
    d.rect(s, MX, 6.05, W - 2 * MX, 0.62, { fill: C.navy, radius: 0.1 });
    d.text(s, "NOUVEAUX RELAIS DE CROISSANCE", { x: MX + 0.3, y: 6.05, w: 3.2, h: 0.62, fontFace: F.sub, fontSize: 9.5, color: C.sky, charSpacing: 1.5, valign: "middle" });
    d.text(s, "Services aux entreprises (location de plateforme, visite médicale) et services internet aux patients (télémédecine, accès distant au dossier médical).", { x: MX + 3.5, y: 6.05, w: W - 2 * MX - 3.8, h: 0.62, fontSize: 11, color: C.white, valign: "middle" });
  }

  // ---------- Besoins des acteurs (2 diapositives) ----------
  const needs = [
    [
      ["TbUsers", "Population", ["Se rapprocher des prestataires de santé", "Accéder à des soins efficaces à moindre coût", "Connaître la disponibilité de son praticien", "Réduire les dépenses de déplacement"], "Application mobile : rendez-vous, dossier médical, localisation des établissements, pharmacies de garde, conseils santé."],
      ["TbBuildingHospital", "Établissements de santé", ["Bénéficier d'un système de gestion efficace", "Évaluer régulièrement la performance médico-économique", "Pratiquer la téléexpertise", "Disposer de nouveaux leviers de croissance"], "SIH iCARE et zone de pilotage : analyses médico-économiques et médico-techniques, télémédecine."],
      ["TbFlask", "Pharmacies, industries et laboratoires", ["Gagner du temps dans les commandes", "Donner la disponibilité du médicament ou de l'examen", "Communiquer plus vite les résultats aux prestataires et aux patients"], "API de commande et de livraison avec les grossistes ; échanges avec les tiers santé."],
      ["TbUmbrella", "Mutuelles d'assurance santé", ["Une facturation et un recouvrement adaptés au contexte", "Le suivi des indicateurs de performance des mutuelles"], "Prise en charge par l'assurance validée avant facturation ; évaluation des indicateurs de performance."],
    ],
    [
      ["TbBuildingBank", "Institutions publiques", ["Disposer de données démographiques fiables", "Améliorer le système sanitaire", "Réduire le manque de praticiens sur le territoire", "Bénéficier d'une expertise en numérisation sanitaire"], "Données collectées à des fins statistiques ; veille épidémiologique."],
      ["TbBriefcase", "Entreprises", ["Organiser la médecine du travail et les visites médicales", "Équiper leurs dispensaires et infirmeries"], "Médecine du travail, location de plateforme et visite médicale ; dispensaires reliés à la base centrale."],
      ["TbAmbulance", "Transport médicalisé", ["Répondre plus efficacement aux demandes de transport", "Permettre une description aisée de la pathologie", "Communiquer avec un urgentiste ou un réanimateur", "Savoir si l'assurance du patient est acceptée à l'arrivée"], "Évacuation sanitaire ; accès gratuit pour le SAMU et le GSPM ; Marketplace Ambulance en projet."],
      ["TbTruckDelivery", "Grossistes répartiteurs", ["Améliorer la rotation des stocks", "Accroître leur clientèle"], "API de commande et de livraison avec les pharmacies et les établissements."],
    ],
  ];
  for (let p = 0; p < 2; p++) {
    const s = d.slide(p ? "tint" : "light", SEC, {
      title: p ? "Institutions, entreprises, logistique : d'autres besoins" : "Des besoins concrets, des réponses fonctionnelles",
      kicker: `${K} · ${p + 1}/2`,
      notes: p ? "Suite de la lecture par acteur : institutions publiques, entreprises, transport médicalisé et grossistes répartiteurs. Pour les entreprises, les éléments sont tirés des fonctions prévues pour elles (médecine du travail, dispensaires et infirmeries, location de plateforme et visite médicale). La Marketplace Ambulance est un projet." :
        "Pour chaque groupe d'acteurs : ses besoins, puis la réponse de la plateforme. Population, établissements de santé, pharmacies et laboratoires, mutuelles d'assurance santé.",
    });
    const gx = 0.22, cw = (W - 2 * MX - 3 * gx) / 4, y0 = 1.55, ch = 5.1;
    for (let i = 0; i < 4; i++) {
      const [ic, t, items, resp] = needs[p][i];
      const x = MX + i * (cw + gx);
      d.card(s, x, y0, cw, ch, { fill: C.white, shadow: p === 1, line: p === 0 ? C.line : undefined });
      await d.tile(s, ic, x + 0.25, y0 + 0.25, 0.5, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, t, { x: x + 0.25, y: y0 + 0.85, w: cw - 0.5, h: 0.62, fontFace: F.sub, fontSize: 13.5, color: C.navy, valign: "top" });
      d.text(s, "BESOINS", { x: x + 0.25, y: y0 + 1.5, w: cw - 0.5, h: 0.22, fontFace: F.sub, fontSize: 8.5, color: C.mute, charSpacing: 2 });
      d.bullets(s, items, x + 0.25, y0 + 1.78, cw - 0.4, { size: 10.5, gap: 0.07 });
      // Réponse
      d.rect(s, x + 0.12, y0 + 3.75, cw - 0.24, ch - 3.87, { fill: C.mist, radius: 0.08 });
      d.text(s, "RÉPONSE ICARE", { x: x + 0.3, y: y0 + 3.85, w: cw - 0.6, h: 0.22, fontFace: F.sub, fontSize: 8.5, color: C.blue, charSpacing: 2 });
      d.text(s, resp, { x: x + 0.3, y: y0 + 4.1, w: cw - 0.55, h: ch - 4.2, fontSize: 10.5, color: C.navy });
    }
  }

  // ---------- Écosystème autour du patient ----------
  {
    const s = d.slide("tint", SEC, { title: "Un écosystème organisé autour du patient", kicker: K, notes: "Le patient est au centre. Autour de lui, quatre familles : les acteurs de santé qui le prennent en charge, les acteurs de soutien au système de santé, les institutions, et les entreprises partenaires. ICARE les relie par son SIH, ses bases synchronisées, ses API et son application mobile. Les opérateurs mobiles sont des partenariats à tisser." });
    const cx = W / 2, cy = 4.15;
    d.circle(s, cx - 2.05, cy - 2.05, 4.1, { line: C.ice, lineW: 2 });
    d.circle(s, cx - 1.3, cy - 1.3, 2.6, { fill: C.white, line: C.ice, lineW: 1.5 });
    d.circle(s, cx - 0.85, cy - 0.85, 1.7, { fill: C.cyan, shadow: true });
    await d.icon(s, "TbUser", cx - 0.32, cy - 0.62, 0.64, C.white);
    d.text(s, "Patient", { x: cx - 0.8, y: cy + 0.08, w: 1.6, h: 0.4, align: "center", fontFace: F.sub, fontSize: 15, color: C.white });
    d.text(s, "SIH · bases synchronisées · API · application mobile", { x: cx - 1.25, y: cy + 1.3, w: 2.5, h: 0.5, align: "center", fontSize: 9, color: C.blue, fontFace: F.sub });
    const fam = [
      { t: "Acteurs de santé", ic: "TbStethoscope", col: C.cyan, items: "Cabinets et cliniques · polycliniques et hôpitaux · laboratoires · imagerie · pharmacies · SAMU, SMUR, GSPM", x: MX, y: 1.55 },
      { t: "Acteurs de soutien", ic: "TbTruckDelivery", col: C.blue, items: "Grossistes répartiteurs · industries pharmaceutiques · mutuelles d'assurance santé · transport médicalisé · universités et organismes internationaux", x: W - MX - 3.9, y: 1.55 },
      { t: "Institutions", ic: "TbBuildingBank", col: C.navy, items: "État de Côte d'Ivoire · ordres des médecins et des pharmaciens · organisations de l'interopérabilité (Interop'Santé, ANS, IHE)", x: MX, y: 4.35 },
      { t: "Entreprises partenaires", ic: "TbBriefcase", col: C.navy3, items: "Entreprises et leurs dispensaires · banques · opérateurs mobiles (Orange CI, Moov CI, MTN CI), partenariats à tisser", x: W - MX - 3.9, y: 4.35, dash: true },
    ];
    for (const f of fam) {
      const w = 3.9, h = 2.3;
      d.card(s, f.x, f.y, w, h, { fill: C.white, shadow: false, line: f.dash ? C.blue : C.line, dash: f.dash ? "dash" : undefined });
      await d.tile(s, f.ic, f.x + 0.25, f.y + 0.25, 0.52, { bg: f.col });
      d.text(s, f.t, { x: f.x + 0.95, y: f.y + 0.25, w: w - 1.1, h: 0.52, fontFace: F.sub, fontSize: 14.5, color: C.navy, valign: "middle" });
      d.text(s, f.items, { x: f.x + 0.25, y: f.y + 0.95, w: w - 0.5, h: h - 1.05, fontSize: 11, color: C.text });
      const left = f.x < cx, top = f.y < 3;
      const ex = left ? f.x + w : f.x, ey = f.y + h / 2;
      const tx = cx + (left ? -1 : 1) * 1.45, ty = cy + (top ? -1 : 1) * 1.05;
      d.line(s, ex, ey, tx, ty, { color: C.sky, width: 1.5, end: "oval" });
    }
  }

  // ---------- Standards d'échange ----------
  {
    const s = d.slide("light", SEC, { title: "Des flux normalisés alimentent le dossier médical patient", kicker: K, notes: "Les flux HL7 alimentent le DMP depuis les référentiels patients et médicaments, le laboratoire et la zone d'échange. Les flux PN13 viennent des référentiels, de l'hospitalisation et de la pharmacie. Les flux DICOM viennent des explorations fonctionnelles, et la radiologie dispose d'une worklist DICOM. Les API ouvrent la plateforme aux grossistes et aux tiers santé." });
    const rows = [
      ["Référentiel patients", [1, 1, 0]],
      ["Référentiel médicaments", [1, 1, 0]],
      ["Laboratoire", [1, 0, 0]],
      ["Hospitalisation", [0, 1, 0]],
      ["Pharmacie", [0, 1, 0]],
      ["Explorations fonctionnelles", [0, 0, 1]],
      ["Zone d'échange", [1, 0, 0]],
    ];
    const std = ["HL7", "PN13", "DICOM"];
    const x0 = MX, lw = 3.0, colw = 1.05, y0 = 1.55, rh = 0.6;
    d.text(s, "SOURCE DU FLUX", { x: x0, y: y0, w: lw, h: 0.45, fontFace: F.sub, fontSize: 9.5, color: C.mute, charSpacing: 2, valign: "middle" });
    std.forEach((t, j) => d.pill(s, t, x0 + lw + j * colw + 0.1, y0 + 0.04, colw - 0.2, 0.38, { fill: C.navy, color: C.white, size: 11 }));
    rows.forEach(([src, v], i) => {
      const y = y0 + 0.6 + i * rh;
      d.rect(s, x0, y, lw + 3 * colw, rh - 0.08, { fill: i % 2 ? C.white : C.cloud, radius: 0.06 });
      d.text(s, src, { x: x0 + 0.2, y, w: lw - 0.3, h: rh - 0.08, fontFace: F.sub, fontSize: 12, color: C.navy, valign: "middle" });
      v.forEach((on, j) => { if (on) d.circle(s, x0 + lw + j * colw + colw / 2 - 0.13, y + (rh - 0.08) / 2 - 0.13, 0.26, { fill: C.cyan }); });
    });
    // Flèche vers le DMP
    const ax = x0 + lw + 3 * colw + 0.15, dmpx = ax + 0.75, ymid = y0 + 0.6 + 3.5 * rh;
    d.line(s, ax, ymid, dmpx, ymid, { color: C.cyan, width: 2.5, end: "triangle" });
    d.rect(s, dmpx, y0 + 0.6, 1.9, 7 * rh - 0.08, { fill: C.cyan, radius: 0.12 });
    await d.icon(s, "TbFolderHeart", dmpx + 0.6, ymid - 0.85, 0.7, C.white);
    d.text(s, "Dossier médical patient", { x: dmpx + 0.1, y: ymid, w: 1.7, h: 0.8, align: "center", fontFace: F.sub, fontSize: 13, color: C.white });
    d.text(s, "Worklist DICOM en radiologie", { x: x0, y: y0 + 0.65 + 7 * rh, w: 6, h: 0.35, fontSize: 11, italic: true, color: C.text });
    // Définitions
    const rx = dmpx + 2.25, rw = W - MX - rx;
    const defs = [
      ["HL7", "Health Level 7 : protocole international de transmission des données médicales."],
      ["PN13", "Standard d'échange de données relatif au circuit du médicament."],
      ["DICOM", "Format standard des images médicales numérisées."],
      ["API", "Commande et livraison avec les grossistes ; télémédecine, laboratoires, imagerie, SAMU et transport."],
    ];
    defs.forEach(([t, b], i) => {
      const y = y0 + i * 1.22;
      d.text(s, t, { x: rx, y, w: rw, h: 0.4, fontFace: F.title, fontSize: 18, color: i === 3 ? C.blue : C.cyan });
      d.text(s, b, { x: rx, y: y + 0.42, w: rw, h: 0.72, fontSize: 11, color: C.text });
    });
  }

  // ---------- Sécurité ----------
  {
    const s = d.slide("dark", SEC, { title: "Des données protégées, des accès maîtrisés", kicker: K, notes: "Quatre mesures de sécurité et de confidentialité. L'identité des patients politiquement exposés est chiffrée à l'interface et en base de données : il s'agit de chiffrement, pas d'anonymisation. Les habilitations reposent sur des profils et des rôles. Une piste d'audit trace les actes et les saisies. Le patient gère l'accès à son dossier et peut l'autoriser ou non à un tiers." });
    d.circle(s, 0.95, 2.0, 3.9, { fill: C.navy2 });
    d.circle(s, 1.45, 2.5, 2.9, { fill: C.navy3 });
    await d.icon(s, "TbShieldLock", 2.05, 3.1, 1.7, C.cyan);
    const items = [
      ["TbLock", "Identité chiffrée", "L'identité des patients politiquement exposés est chiffrée sur l'interface et en base de données."],
      ["TbUserShield", "Profils et habilitations", "Des droits d'accès définis finement pour chaque catégorie d'utilisateur, par profils et rôles de sécurité."],
      ["TbHistory", "Piste d'audit", "Traçabilité des actes et des saisies."],
      ["TbLockAccess", "Accès géré par le patient", "Le patient autorise ou non l'accès de son dossier à un tiers."],
    ];
    const x0 = 5.6, cw = (W - MX - x0 - 0.3) / 2, ch = 2.35;
    for (let i = 0; i < 4; i++) {
      const x = x0 + (i % 2) * (cw + 0.3), y = 1.65 + Math.floor(i / 2) * (ch + 0.3);
      d.rect(s, x, y, cw, ch, { fill: C.navy2, radius: 0.12 });
      await d.tile(s, items[i][0], x + 0.3, y + 0.3, 0.55, { bg: C.cyan });
      d.text(s, items[i][1], { x: x + 0.3, y: y + 1.0, w: cw - 0.6, h: 0.42, fontFace: F.sub, fontSize: 14.5, color: C.white });
      d.text(s, items[i][2], { x: x + 0.3, y: y + 1.45, w: cw - 0.6, h: 0.85, fontSize: 11.5, color: C.onDark });
    }
  }

  // ---------- Fonds social ----------
  {
    const s = d.slide("light", SEC, { title: "Le fonds social ICARE, pilier de responsabilité sociale", kicker: K, notes: "Dans la vision du porteur du projet, 20 % des bénéfices de la plateforme sont destinés à un fonds de prise en charge des personnes vulnérables. Il s'agit bien des bénéfices, et non du chiffre d'affaires. Un comité d'action sociale gère le fonds : il examine les dossiers, apprécie les situations et détermine les prises en charge possibles." });
    // Visuel : part des bénéfices
    s.addChart(d.pres.charts.DOUGHNUT, [{ name: "Bénéfices", labels: ["Fonds social", "Autres affectations"], values: [20, 80] }], {
      x: MX, y: 1.6, w: 4.0, h: 4.0, holeSize: 68, chartColors: [C.cyan, C.ice], showLegend: false, showValue: false, showLabel: false, showPercent: false, showTitle: false,
      dataBorder: { pt: 2, color: "FFFFFF" },
    });
    d.text(s, "20 %", { x: MX, y: 2.95, w: 4.0, h: 0.8, align: "center", fontFace: F.num, bold: true, fontSize: 40, color: C.navy, valign: "middle" });
    d.text(s, "des bénéfices", { x: MX, y: 3.7, w: 4.0, h: 0.35, align: "center", fontFace: F.sub, fontSize: 13, color: C.text });
    d.text(s, "Une part des bénéfices de la plateforme, et non de son chiffre d'affaires.", { x: MX + 0.2, y: 5.75, w: 3.6, h: 0.7, align: "center", fontSize: 11, italic: true, color: C.text });
    // Processus
    const steps = [
      ["TbPigMoney", "Alimentation du fonds", "20 % des bénéfices de la plateforme sont destinés au fonds de prise en charge des personnes vulnérables."],
      ["TbUsersGroup", "Comité d'action sociale", "Le comité est chargé de la gestion du fonds et de l'examen des dossiers."],
      ["TbClipboardCheck", "Examen des situations", "Le comité apprécie chaque situation présentée."],
      ["TbHeartHandshake", "Prise en charge", "Le comité détermine les prises en charge possibles."],
    ];
    const x0 = 5.2, w = W - MX - x0, rh = 1.18;
    d.line(s, x0 + 0.36, 1.95, x0 + 0.36, 1.95 + 3 * rh, { color: C.ice, width: 2.5 });
    for (let i = 0; i < 4; i++) {
      const y = 1.6 + i * rh;
      await d.round(s, steps[i][0], x0, y, 0.72, { bg: i === 0 ? C.cyan : C.blue, line: C.white, lineW: 3 });
      d.text(s, steps[i][1], { x: x0 + 0.95, y: y + 0.02, w: w - 1.0, h: 0.36, fontFace: F.sub, fontSize: 14, color: C.navy });
      d.text(s, steps[i][2], { x: x0 + 0.95, y: y + 0.4, w: w - 1.0, h: 0.62, fontSize: 11.5, color: C.text });
    }
  }

  // ---------- Ambition stratégique ----------
  {
    const s = d.slide("tint", SEC, { title: "Une ambition soutenue par des actions stratégiques", kicker: K, notes: "Les actions qui portent l'ambition d'ICARE : promouvoir l'interopérabilité, organiser des ateliers et des conférences sur les normes internationales, développer un référentiel de certification sous-régional, viser une labellisation publique pour les mutualités sociales et les hôpitaux, et devenir hébergeur de données de santé. En bas, le rôle des organisations de référence : LukeHealthTech est membre d'Interop'Santé ; l'ANS et IHE sont des partenaires stratégiques ciblés, la certification ANS étant visée." });
    const acts = [
      ["TbArrowsExchange", "Promotion de l'interopérabilité", "Promouvoir et faire adopter en Côte d'Ivoire les normes internationales d'interopérabilité."],
      ["TbPresentation", "Ateliers et conférences", "Sur les normes internationales d'interopérabilité des systèmes de santé."],
      ["TbWorld", "Référentiel sous-régional", "Conception d'un référentiel de certification sous-régional."],
      ["TbCertificate", "Labellisation publique", "Pour les mutualités sociales et les hôpitaux."],
      ["TbCloudLock", "Hébergeur de données de santé", "Ambition de devenir hébergeur de données de santé."],
    ];
    const n = 5, gx = 0.2, cw = (W - 2 * MX - (n - 1) * gx) / n, y0 = 1.6, ch = 2.85;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx);
      d.card(s, x, y0, cw, ch, { fill: C.white, shadow: false, line: C.blue, dash: "dash" });
      await d.tile(s, acts[i][0], x + 0.25, y0 + 0.28, 0.52, { bg: C.white, fg: C.blue, line: C.ice, lineW: 1.5 });
      d.text(s, acts[i][1], { x: x + 0.25, y: y0 + 0.95, w: cw - 0.45, h: 0.68, fontFace: F.sub, fontSize: 13, color: C.navy });
      d.text(s, acts[i][2], { x: x + 0.25, y: y0 + 1.65, w: cw - 0.45, h: 1.1, fontSize: 10.5, color: C.text });
    }
    // Organisations de référence
    const y1 = 4.75;
    d.text(s, "LE RÔLE DES ORGANISATIONS DE RÉFÉRENCE", { x: MX, y: y1, w: 8, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.blue, charSpacing: 2 });
    const orgs = [
      ["Interop'Santé", "LukeHealthTech est membre de l'association.", false],
      ["ANS", "Partenaire stratégique ciblé ; certification ANS visée.", true],
      ["IHE", "Partenaire stratégique ciblé.", true],
    ];
    const ow = (W - 2 * MX - 2 * 0.25) / 3;
    orgs.forEach(([t, b, dash], i) => {
      const x = MX + i * (ow + 0.25);
      d.rect(s, x, y1 + 0.45, ow, 1.4, { fill: dash ? C.white : C.navy, radius: 0.1, line: dash ? C.blue : undefined, dash: dash ? "dash" : undefined });
      d.text(s, t, { x: x + 0.3, y: y1 + 0.6, w: ow - 0.6, h: 0.45, fontFace: F.title, fontSize: 17, color: dash ? C.navy : C.white });
      d.text(s, b, { x: x + 0.3, y: y1 + 1.07, w: ow - 0.6, h: 0.6, fontSize: 11.5, color: dash ? C.text : C.onDark });
    });
  }
};
