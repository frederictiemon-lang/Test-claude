// Partie III : écosystème de santé, interopérabilité et confiance (diapositives 14 à 20).
const { C, F, W, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "III. Écosystème et interopérabilité";
  const K = "Partie III · Écosystème et interopérabilité";

  // ---------- 14. Enjeux ----------
  {
    const s = d.slide("light", SEC, { title: "Les défis auxquels répond ICARE", kicker: K, notes: "À gauche, les défis quotidiens des structures de santé. À droite, les défis propres à un système d'information hospitalier moderne. ICARE est conçu comme un ERP répondant à ces défis." });
    const items = [
      ["TbHeartbeat", "Qualité de la prise en charge des patients"],
      ["TbClock", "Gestion de la file d'attente"],
      ["TbClipboardHeart", "Suivi des malades chroniques"],
      ["TbFolder", "Dossier médical électronique unique"],
      ["TbReceipt", "Facturation et suivi du recouvrement assureurs"],
      ["TbDeviceDesktop", "Intégration du numérique"],
      ["TbPackages", "Lutte contre la fraude, maîtrise des stocks"],
      ["TbCoins", "Maîtrise des honoraires des vacataires"],
      ["TbChartBar", "Pilotage médico-technique et médico-économique"],
      ["TbArrowsExchange", "Interopérabilité (compatibilité DICOM, HL7)"],
    ];
    d.text(s, "Défis des structures de santé", { x: MX, y: 1.5, w: 7.6, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const cw = 3.7, ch = 0.7, gx = 0.2, gy = 0.12;
    for (let i = 0; i < items.length; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const x = MX + col * (cw + gx), y = 2.0 + row * (ch + gy);
      d.rect(s, x, y, cw, ch, { fill: C.cloud, radius: 0.1 });
      await d.tile(s, items[i][0], x + 0.16, y + 0.11, 0.48, { bg: C.white, fg: C.blue });
      d.text(s, items[i][1], { x: x + 0.8, y, w: cw - 0.95, h: ch, fontSize: 12.5, color: C.ink, valign: "middle" });
    }
    // Panneau droit : défis du SIH moderne
    const px = 8.45, pw = W - MX - px;
    d.card(s, px, 1.5, pw, 5.2, { fill: C.navy });
    d.text(s, "Défis du SIH moderne", { x: px + 0.35, y: 1.75, w: pw - 0.7, h: 0.45, fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    const modern = [
      ["TbRoute", "Digitalisation du parcours patient"],
      ["TbDeviceMobile", "Mobilité patient"],
      ["TbShieldLock", "Sécurité des données"],
      ["TbBrain", "Intelligence artificielle : assistance au diagnostic, reconnaissance vocale"],
      ["TbPlugConnected", "Interopérabilité"],
    ];
    for (let i = 0; i < modern.length; i++) {
      const y = 2.45 + i * 0.82;
      await d.round(s, modern[i][0], px + 0.35, y, 0.56, { bg: C.cyan });
      d.text(s, modern[i][1], { x: px + 1.1, y: y - 0.1, w: pw - 1.4, h: 0.76, fontSize: 13, color: C.white, valign: "middle" });
    }
    d.text(s, "Nouveaux relais de croissance : services aux entreprises (location de plateforme, visite médicale) et services internet aux patients (télémédecine, accès distant au dossier médical).", { x: MX, y: 6.2, w: 7.6, h: 0.55, fontSize: 12, italic: true, color: C.slate });
  }

  // ---------- 15. Cartographie de l'écosystème ----------
  {
    const s = d.slide("tint", SEC, { title: "Un écosystème organisé autour du patient", kicker: K, notes: "Le patient est au centre. Autour de lui, les acteurs de santé qui le prennent en charge, puis les acteurs de soutien au système de santé et les institutions. ICARE relie ces acteurs par son SIH, ses bases synchronisées, ses API et son application mobile." });
    const cx = 4.4, cy = 4.1, RI = 1.5, RO = 2.4;
    d.circle(s, cx - RO, cy - RO, 2 * RO, { line: "BFD3E1", lineW: 1, dash: "dash" });
    d.circle(s, cx - RI - 0.05, cy - RI - 0.05, 2 * RI + 0.1, { fill: C.white, line: C.cyanSoft, lineW: 1.5 });
    d.circle(s, cx - 0.7, cy - 0.7, 1.4, { fill: C.orange, shadow: true });
    await d.icon(s, "TbUser", cx - 0.27, cy - 0.5, 0.54, C.white);
    d.text(s, "Patient", { x: cx - 0.7, y: cy + 0.08, w: 1.4, h: 0.32, align: "center", fontFace: F.head, fontSize: 13.5, bold: true, color: C.white });
    const inner = [["TbStethoscope", "Cabinets et\ncliniques"], ["TbBuildingHospital", "Polycliniques\net hôpitaux"], ["TbMicroscope", "Laboratoires"], ["TbScan", "Imagerie"], ["TbPill", "Pharmacies"], ["TbAmbulance", "SAMU, SMUR,\nGSPM"]];
    for (let i = 0; i < inner.length; i++) {
      const a = (-90 + i * 60) * Math.PI / 180, nx = cx + RI * Math.cos(a), ny = cy + RI * Math.sin(a);
      await d.round(s, inner[i][0], nx - 0.28, ny - 0.28, 0.56, { bg: C.cyan, line: C.white, lineW: 2.5 });
      d.text(s, inner[i][1], { x: nx - 0.65, y: ny + 0.3, w: 1.3, h: 0.36, align: "center", fontSize: 9.5, bold: true, color: C.navy });
    }
    // Acteurs de soutien : intercalés entre les acteurs de santé, étiquettes vers l'extérieur
    const outer = [["TbTruckDelivery", "Grossistes répartiteurs"], ["TbUmbrella", "Mutuelles d'assurance santé"], ["TbTruck", "Transport médicalisé"], ["TbBuildingBank", "État de Côte d'Ivoire"], ["TbSchool", "Universités, organismes internationaux, banques"], ["TbBuildingFactory2", "Industries pharmaceutiques"]];
    for (let i = 0; i < outer.length; i++) {
      const deg = -60 + i * 60, a = deg * Math.PI / 180, nx = cx + RO * Math.cos(a), ny = cy + RO * Math.sin(a);
      await d.round(s, outer[i][0], nx - 0.27, ny - 0.27, 0.54, { bg: C.blue, line: C.cloud, lineW: 2.5 });
      const lw = 1.7, o = { h: 0.5, fontSize: 9.5, bold: true, color: C.blue, valign: "middle" };
      if (deg === 0 || deg === 180) d.text(s, outer[i][1], { ...o, x: nx - lw / 2, y: ny + 0.3, w: lw, align: "center", valign: "top" });
      else if (Math.cos(a) > 0) d.text(s, outer[i][1], { ...o, x: nx + 0.34, y: ny - 0.25, w: lw, align: "left" });
      else d.text(s, outer[i][1], { ...o, x: nx - 0.34 - lw, y: ny - 0.25, w: lw, align: "right" });
    }
    // Légende et lecture
    const x = 8.2, w = W - MX - x;
    const blocks = [
      [C.orange, "Le patient", "Au centre : un dossier médical unique, accessible et partagé selon ses autorisations."],
      [C.cyan, "Acteurs de santé", inner.map((e) => e[1].replace("\n", " ")).join(" · ")],
      [C.blue, "Acteurs de soutien et institutions", outer.map((e) => e[1]).join(" · ")],
    ];
    let y = 1.55;
    for (const [col, t, b] of blocks) {
      const h = t === "Le patient" ? 1.15 : t === "Acteurs de santé" ? 1.3 : 1.75;
      d.card(s, x, y, w, h, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      d.circle(s, x + 0.25, y + 0.27, 0.22, { fill: col });
      d.text(s, t, { x: x + 0.6, y: y + 0.18, w: w - 0.8, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy, valign: "middle" });
      d.text(s, b, { x: x + 0.25, y: y + 0.62, w: w - 0.5, h: h - 0.7, fontSize: 12, color: C.slate });
      y += h + 0.18;
    }
    d.text(s, "Le lien entre tous : SIH ICARE, bases synchronisées, API et application mobile.", { x, y: y + 0.05, w, h: 0.6, fontSize: 12.5, bold: true, color: C.blue });
  }

  // ---------- 16. Matrice des besoins ----------
  {
    const s = d.slide("light", SEC, { title: "Les besoins des acteurs et les réponses de la plateforme", kicker: K, notes: "Pour chaque groupe d'acteurs, les besoins exprimés et les fonctions de la plateforme qui y répondent." });
    const rows = [
      ["Population", "Se rapprocher des prestataires · accéder à des soins efficaces à moindre coût · connaître la disponibilité de son praticien · réduire les déplacements", "Application mobile : prise de rendez-vous, gestion du dossier médical, localisation des établissements, pharmacie de garde, conseils santé"],
      ["Hôpitaux et cliniques", "Système de gestion efficace · évaluation régulière de la performance médico-économique · téléexpertise · nouveaux leviers de croissance", "SIH ICARE et zone de pilotage : analyses médico-économiques et médico-techniques, indicateurs, télémédecine"],
      ["Pharmacies, industries et laboratoires", "Gagner du temps dans les commandes · donner la disponibilité du médicament ou de l'examen · communiquer plus vite les résultats", "API de commande et de livraison avec les grossistes · échanges avec les tiers santé"],
      ["État de Côte d'Ivoire", "Données démographiques fiables · améliorer le système sanitaire · expertise en numérisation sanitaire", "Données collectées à des fins statistiques · veille épidémiologique"],
      ["SAMU, SMUR, GSPM et transport médicalisé", "Répondre plus efficacement aux demandes de transport · communiquer avec un urgentiste · vérifier l'assurance du patient", "Évacuation sanitaire et accès au transport médical · accès gratuit pour le SAMU et le GSPM"],
      ["Grossistes répartiteurs", "Meilleure rotation des stocks · augmentation de la clientèle", "API de commande et de livraison"],
    ];
    const hdr = (t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: F.head, fontSize: 12.5 } });
    const data = [[hdr("Acteurs"), hdr("Besoins exprimés"), hdr("Réponses de la plateforme")]];
    rows.forEach((r, i) => {
      const fill = { color: i % 2 ? C.white : C.cloud };
      data.push([
        { text: r[0], options: { bold: true, color: C.navy, fill, fontFace: F.head, fontSize: 12 } },
        { text: r[1], options: { color: C.slate, fill, fontSize: 11.5 } },
        { text: r[2], options: { color: C.blue, fill, fontSize: 11.5 } },
      ]);
    });
    s.addTable(data, {
      x: MX, y: 1.5, w: W - 2 * MX, colW: [2.6, 4.9, W - 2 * MX - 7.5], rowH: [0.45, 0.82, 0.82, 0.72, 0.68, 0.78, 0.55],
      fontFace: F.body, valign: "middle", margin: [0.06, 0.14, 0.06, 0.14],
      border: { type: "solid", pt: 0.75, color: C.line },
    });
  }

  // ---------- 17. Interopérabilité ----------
  {
    const s = d.slide("light", SEC, { title: "De l'environnement cloisonné à l'écosystème interopérable", kicker: K, notes: "À gauche, des structures qui travaillent chacune avec leur propre logiciel : ressaisie, dossiers multiples, échanges lents. À droite, l'approche ICARE : un dossier patient unique et traçable, des bases synchronisées avec une base centrale et des échanges normalisés (HL7, DICOM, PN13, API)." });
    const nodes = [["TbStethoscope", "Clinique"], ["TbMicroscope", "Laboratoire"], ["TbPill", "Pharmacie"], ["TbScan", "Imagerie"], ["TbUmbrella", "Mutuelle"]];
    const half = (W - 2 * MX - 0.5) / 2;
    // Panneau gauche
    const lx = MX, rx = MX + half + 0.5;
    d.rect(s, lx, 1.5, half, 5.25, { fill: C.cloud, radius: 0.12 });
    d.pill(s, "AUJOURD'HUI : ENVIRONNEMENT CLOISONNÉ", lx + 0.3, 1.75, 3.9, 0.38, { fill: "E3E9EF", color: C.slate, bold: true, size: 10.5 });
    const pos = [[0.35, 2.45], [2.2, 2.45], [4.05, 2.45], [1.25, 3.7], [3.1, 3.7]];
    for (let i = 0; i < 5; i++) {
      const [ox, oy] = pos[i];
      d.card(s, lx + ox, oy, 1.55, 1.0, { fill: C.white, line: "C8D3DD", shadow: false });
      await d.icon(s, nodes[i][0], lx + ox + 0.55, oy + 0.12, 0.45, C.mute);
      d.text(s, nodes[i][1], { x: lx + ox, y: oy + 0.6, w: 1.55, h: 0.3, align: "center", fontSize: 11.5, color: C.slate });
    }
    const pains = ["Ressaisie des informations d'un service à l'autre", "Plusieurs dossiers possibles pour un même patient", "Résultats et disponibilités transmis lentement"];
    for (let i = 0; i < 3; i++) {
      const y = 5.0 + i * 0.52;
      await d.icon(s, "TbUnlink", lx + 0.35, y + 0.05, 0.3, C.orange);
      d.text(s, pains[i], { x: lx + 0.8, y, w: half - 1.1, h: 0.42, fontSize: 12.5, color: C.ink, valign: "middle" });
    }
    // Panneau droit
    d.rect(s, rx, 1.5, half, 5.25, { fill: C.navy, radius: 0.12 });
    d.pill(s, "AVEC ICARE : ÉCOSYSTÈME INTEROPÉRABLE", rx + 0.3, 1.75, 3.9, 0.38, { fill: C.cyan, color: C.white, bold: true, size: 10.5 });
    const ccx = rx + half / 2, ccy = 3.45, R = 0.95;
    const angs = [-90, -18, 54, 126, 198];
    for (let i = 0; i < 5; i++) {
      const a = angs[i] * Math.PI / 180, nx = ccx + 1.75 * Math.cos(a) * 1.15, ny = ccy + R * Math.sin(a);
      d.line(s, ccx, ccy, nx, ny, { color: C.cyan, width: 1.5 });
    }
    d.circle(s, ccx - 0.48, ccy - 0.48, 0.96, { fill: C.white });
    s.addImage({ path: d.L.icareMark.path, x: ccx - 0.32, y: ccy - 0.32, w: 0.64, h: 0.64 });
    for (let i = 0; i < 5; i++) {
      const a = angs[i] * Math.PI / 180, nx = ccx + 1.75 * Math.cos(a) * 1.15, ny = ccy + R * Math.sin(a);
      await d.round(s, nodes[i][0], nx - 0.26, ny - 0.26, 0.52, { bg: C.cyan, line: C.navy, lineW: 2 });
      d.text(s, nodes[i][1], { x: nx - 0.7, y: ny + 0.28, w: 1.4, h: 0.28, align: "center", fontSize: 10, color: "9FC3DD" });
    }
    const gains = ["Un dossier patient unique et traçable, partagé entre les services", "Des bases synchronisées avec une base de données centrale", "Des échanges normalisés : HL7, DICOM, PN13 et API"];
    for (let i = 0; i < 3; i++) {
      const y = 5.0 + i * 0.52;
      await d.icon(s, "TbLink", rx + 0.35, y + 0.05, 0.3, "7FD0F0");
      d.text(s, gains[i], { x: rx + 0.8, y, w: half - 1.1, h: 0.42, fontSize: 12.5, color: C.white, valign: "middle" });
    }
    // Flèche de transition
    d.circle(s, MX + half + 0.02, 3.65, 0.46, { fill: C.orange, line: C.white, lineW: 3 });
    await d.icon(s, "TbArrowsExchange", MX + half + 0.12, 3.75, 0.26, C.white);
  }

  // ---------- 18. Standards ----------
  {
    const s = d.slide("tint", SEC, { title: "Des standards d'échange au cœur de l'architecture", kicker: K, notes: "Les flux HL7 et PN13 alimentent les référentiels ; le dossier médical patient reçoit les flux PN13, HL7 et DICOM ; la radiologie dispose d'une worklist DICOM ; les API ouvrent la plateforme aux grossistes et aux tiers santé. HL7 FHIR et IHE sont des axes de recherche et développement." });
    const std = [
      ["HL7", "Échange de messages de santé", "Flux des référentiels patients et médicaments, du laboratoire vers le dossier médical patient, et de la zone d'échange."],
      ["DICOM", "Imagerie médicale", "Flux des explorations fonctionnelles vers le dossier médical patient ; worklist DICOM en radiologie."],
      ["PN13", "Circuit du médicament", "Flux des référentiels, de l'hospitalisation et de la pharmacie vers le dossier médical patient."],
      ["DMP", "Dossier médical patient", "Au centre de l'architecture : il reçoit les flux PN13, HL7 et DICOM."],
      ["API", "Ouverture de la plateforme", "Commande et livraison avec les grossistes ; télémédecine, laboratoires, imagerie, SAMU et transport."],
    ];
    const n = std.length, gx = 0.22, cw = (W - 2 * MX - (n - 1) * gx) / n;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx), y = 1.55, h = 3.15;
      d.card(s, x, y, cw, h, { fill: i === 3 ? C.navy : C.white, shadow: { blur: 6, opacity: 0.08 } });
      const dk = i === 3;
      d.text(s, std[i][0], { x: x + 0.25, y: y + 0.3, w: cw - 0.5, h: 0.7, fontFace: F.head, fontSize: 30, bold: true, color: dk ? C.cyan : C.blue });
      d.text(s, std[i][1], { x: x + 0.25, y: y + 1.05, w: cw - 0.5, h: 0.55, fontFace: F.head, fontSize: 13, bold: true, color: dk ? C.white : C.navy });
      d.text(s, std[i][2], { x: x + 0.25, y: y + 1.7, w: cw - 0.5, h: 1.8, fontSize: 12, color: dk ? "D6E6F2" : C.slate });
    }
    // Bandeau R&D
    const y = 5.0;
    d.rect(s, MX, y, W - 2 * MX, 1.15, { fill: C.white, radius: 0.12, line: C.line });
    await d.tile(s, "TbFlask", MX + 0.3, y + 0.27, 0.6, { bg: C.orangeSoft, fg: C.orange });
    d.text(s, "Axes de recherche et développement", { x: MX + 1.1, y: y + 0.2, w: 4, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy, valign: "middle" });
    d.text(s, "Standards et solutions ouvertes inscrits au programme de R&D.", { x: MX + 1.1, y: y + 0.6, w: 4.2, h: 0.4, fontSize: 11.5, color: C.slate, valign: "middle" });
    ["HL7 FHIR", "IHE", "OpenMRS", "OpenMLIS"].forEach((t, i) => d.pill(s, t, 6.15 + i * 1.65, y + 0.36, 1.45, 0.44, { fill: C.orangeSoft, color: C.orange, bold: true, size: 12 }));
  }

  // ---------- 19. Sécurité ----------
  {
    const s = d.slide("dark", SEC, { title: "Sécurité, confidentialité et traçabilité", kicker: K, notes: "La sécurité des données fait partie des défis du SIH moderne. Dans iCARE, l'accès est individuel et nominatif, les droits sont gérés par profils et rôles, chaque saisie est tracée et le patient gère l'accès à son dossier médical. L'hébergement de données de santé est un objectif de positionnement." });
    // Visuel : bouclier
    d.circle(s, 1.15, 2.05, 3.9, { fill: C.navy2 });
    d.circle(s, 1.65, 2.55, 2.9, { fill: "1A5384" });
    await d.icon(s, "TbShieldLock", 2.3, 3.2, 1.6, C.cyan);
    d.text(s, "La sécurité des données figure parmi les défis du SIH moderne.", { x: MX, y: 6.15, w: 5.0, h: 0.55, fontSize: 12.5, italic: true, color: "9FC3DD" });
    const items = [
      ["TbFingerprint", "Accès individuel et nominatif", "Chaque connexion trace l'identité de l'utilisateur."],
      ["TbUserShield", "Profils et rôles de sécurité", "Des droits d'accès définis finement pour chaque catégorie d'utilisateur."],
      ["TbHistory", "Traçabilité des actes et des saisies", "Habilitation, gestion des accès et traçabilité dans la zone de pilotage."],
      ["TbIdBadge2", "Un seul dossier par patient", "Impossible de créer deux dossiers pour un même patient ou de réutiliser un code."],
      ["TbLockAccess", "Le patient autorise l'accès", "Gestion de l'accès au dossier médical depuis l'application mobile."],
      ["TbMessages", "Messagerie sécurisée", "Échanges entre professionnels dans la zone d'échange."],
    ];
    const x0 = 6.0, cw = (W - MX - x0 - 0.25) / 2, ch = 1.45;
    for (let i = 0; i < items.length; i++) {
      const x = x0 + (i % 2) * (cw + 0.25), y = 1.5 + Math.floor(i / 2) * (ch + 0.2);
      d.card(s, x, y, cw, ch, { fill: C.navy2, shadow: false });
      await d.tile(s, items[i][0], x + 0.22, y + 0.22, 0.5, { bg: C.cyan });
      d.text(s, items[i][1], { x: x + 0.88, y: y + 0.18, w: cw - 1.05, h: 0.58, fontFace: F.head, fontSize: 13, bold: true, color: C.white, valign: "middle" });
      d.text(s, items[i][2], { x: x + 0.22, y: y + 0.82, w: cw - 0.4, h: 0.58, fontSize: 11.5, color: "C9DDEB" });
    }
  }

  // ---------- 20. Certification ANS ----------
  {
    const s = d.slide("light", SEC, { title: "La certification ANS, une ambition de confiance", kicker: K, notes: "La certification ANS est un objectif de positionnement d'ICARE. Elle s'appuie sur une technologie compatible avec les normes internationales, sur l'engagement de KCS au sein d'Interop'Santé et sur les partenariats ciblés avec l'ANS et IHE. Elle se prolonge par un référentiel de certification sous-régional, la labellisation publique et l'hébergement de données de santé." });
    // Bloc central
    const cx = W / 2, cw = 3.6, cy = 1.6, chh = 4.95;
    d.card(s, cx - cw / 2, cy, cw, chh, { fill: C.navy });
    await d.round(s, "TbRosette", cx - 0.6, cy + 0.45, 1.2, { bg: C.cyan, line: C.navy2, lineW: 4 });
    d.text(s, "Certification ANS", { x: cx - cw / 2 + 0.2, y: cy + 1.85, w: cw - 0.4, h: 0.55, align: "center", fontFace: F.head, fontSize: 21, bold: true, color: C.white });
    d.pill(s, "OBJECTIF DE POSITIONNEMENT", cx - 1.45, cy + 2.5, 2.9, 0.38, { fill: C.orange, color: C.white, bold: true, size: 10.5 });
    d.text(s, "Faire reconnaître une plateforme dont la technologie est compatible avec les normes internationales d'interopérabilité.", { x: cx - cw / 2 + 0.35, y: cy + 3.1, w: cw - 0.7, h: 1.5, align: "center", fontSize: 13, color: "D6E6F2" });
    // Colonne gauche : appuis
    const side = (x, title, list, icColor) => {
      d.text(s, title, { x, y: 1.6, w: 3.85, h: 0.4, fontFace: F.head, fontSize: 15, bold: true, color: C.navy });
      return list;
    };
    const lw = 3.85, lx = MX, rx = W - MX - lw;
    const left = side(lx, "Les appuis", [
      ["TbUsersGroup", "Interop'Santé", "KCS, à l'origine de la démarche, est membre de l'association."],
      ["TbHandshake", "ANS et IHE", "Partenaires stratégiques ciblés par le projet."],
      ["TbPresentation", "Ateliers et conférences", "Sur les normes internationales d'interopérabilité des systèmes de santé."],
    ]);
    const right = side(rx, "Les prolongements visés", [
      ["TbWorld", "Référentiel sous-régional", "Conception d'un référentiel de certification sous-régional."],
      ["TbCertificate", "Labellisation publique", "Pour les mutualités sociales et les hôpitaux."],
      ["TbCloudLock", "Hébergement des données", "Positionnement visé : hébergeur de données de santé."],
    ]);
    for (const [arr, x, ar] of [[left, lx, 1], [right, rx, -1]]) {
      for (let i = 0; i < 3; i++) {
        const y = 2.15 + i * 1.5;
        d.card(s, x, y, lw, 1.3, { fill: C.cloud, shadow: false });
        await d.tile(s, arr[i][0] === "TbHandshake" ? "TbUserCheck" : arr[i][0], x + 0.22, y + 0.22, 0.5, { bg: C.white, fg: C.blue, line: C.line });
        d.text(s, arr[i][1], { x: x + 0.9, y: y + 0.2, w: lw - 1.05, h: 0.5, fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy, valign: "middle" });
        d.text(s, arr[i][2], { x: x + 0.9, y: y + 0.68, w: lw - 1.05, h: 0.56, fontSize: 11.5, color: C.slate });
        const ly = y + 0.65;
        if (ar === 1) d.line(s, x + lw, ly, cx - cw / 2, ly, { color: C.cyanSoft, width: 1.5 });
        else d.line(s, cx + cw / 2, ly, x, ly, { color: C.cyanSoft, width: 1.5 });
      }
    }
  }
};
