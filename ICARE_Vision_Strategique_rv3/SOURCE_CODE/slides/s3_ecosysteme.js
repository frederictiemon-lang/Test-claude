// Partie III : écosystème de santé et interopérabilité (diapositives 12 à 18).
const { C, F, W, MX } = require("../lib/ds");
const { ecosystem } = require("./common");

module.exports = async (d) => {
  const SEC = "III. Écosystème et interopérabilité";
  const K = "Partie III · Écosystème et interopérabilité";

  // ---------- 12. Défis ----------
  {
    const s = d.slide("light", SEC, { title: "Les défis auxquels répond ICARE", kicker: K, notes: "À gauche, les défis quotidiens des structures de santé. À droite, les défis propres à un système d'information hospitalier moderne : assistance au diagnostic, médecine du sport, capteurs connectés pour la télésurveillance, sécurité des données et interopérabilité. ICARE est conçu comme un ERP répondant à ces défis. En bas, les nouveaux relais de croissance identifiés." });
    const items = [
      ["TbHeartbeat", "Qualité de la prise en charge des patients"], ["TbChartBar", "Pilotage médico-technique et médico-économique"],
      ["TbClipboardHeart", "Suivi des malades chroniques"], ["TbFolder", "Dossier médical patient unique"],
      ["TbReceipt", "Facturation : clients particuliers, entreprises, assureurs"], ["TbDeviceDesktop", "Intégration du numérique"],
      ["TbPackages", "Lutte contre la fraude, maîtrise des stocks"], ["TbCoins", "Maîtrise des honoraires des vacataires"],
      ["TbClock", "Gestion de la file d'attente"], ["TbArrowsExchange", "Interopérabilité (compatibilité DICOM, HL7)"],
    ];
    d.text(s, "Défis des structures de santé", { x: MX, y: 1.45, w: 7.6, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const cw = 3.7, ch = 0.7, gx = 0.2, gy = 0.12;
    for (let i = 0; i < items.length; i++) {
      const x = MX + (i % 2) * (cw + gx), y = 1.95 + Math.floor(i / 2) * (ch + gy);
      d.rect(s, x, y, cw, ch, { fill: C.cloud, radius: 0.1 });
      await d.tile(s, items[i][0], x + 0.16, y + 0.11, 0.48, { bg: C.white, fg: C.blue });
      d.text(s, items[i][1], { x: x + 0.8, y, w: cw - 0.95, h: ch, fontSize: 12.5, color: C.ink, valign: "middle" });
    }
    const px = 8.45, pw = W - MX - px;
    d.card(s, px, 1.45, pw, 4.4, { fill: C.navy });
    d.text(s, "Défis du SIH moderne", { x: px + 0.35, y: 1.65, w: pw - 0.7, h: 0.45, fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    const modern = [
      ["TbBrain", "Assistance au diagnostic du médecin"], ["TbRun", "Médecine du sport"],
      ["TbDeviceWatch", "Intégration de capteurs connectés pour la télésurveillance"], ["TbShieldLock", "Sécurité des données"],
      ["TbPlugConnected", "Interopérabilité"],
    ];
    for (let i = 0; i < modern.length; i++) {
      const y = 2.25 + i * 0.7;
      await d.round(s, modern[i][0], px + 0.35, y, 0.5, { bg: C.cyan });
      d.text(s, modern[i][1], { x: px + 1.05, y: y - 0.08, w: pw - 1.3, h: 0.66, fontSize: 12.5, color: C.white, valign: "middle" });
    }
    // Relais de croissance
    const ry = 6.05;
    d.rect(s, MX, ry, W - 2 * MX, 0.72, { fill: C.mist, radius: 0.12 });
    await d.tile(s, "TbTrendingUp", MX + 0.2, ry + 0.14, 0.44, { bg: C.orange });
    d.text(s, [{ text: "Nouveaux relais de croissance : ", options: { bold: true, color: C.navy } }, { text: "services aux entreprises (location de plateforme, visite médicale) et services internet aux patients (télémédecine, accès distant au dossier médical).", options: { color: C.slate } }], { x: MX + 0.85, y: ry, w: W - 2 * MX - 1.05, h: 0.72, fontSize: 12.5, valign: "middle" });
  }

  // ---------- 13. Écosystème ----------
  {
    const s = d.slide("tint", SEC, { title: "Un écosystème organisé autour du patient", kicker: K, notes: "Le patient est au centre. Autour de lui, les acteurs de santé qui le prennent en charge, puis les acteurs de soutien au système de santé, les institutions et les entreprises. ICARE relie ces acteurs par son SIH, ses bases synchronisées, ses API et son application mobile." });
    await ecosystem(d, s, 4.15, 4.2, { RO: 2.3, RI: 1.45, disk: 1.85, labelW: 1.6 });
    const x = 8.3, w = W - MX - x;
    const groups = [
      [C.orange, "Le patient", "Au centre : un dossier médical unique, accessible et partagé selon ses autorisations."],
      [C.cyan, "Acteurs de santé", "Cabinets et cliniques · Polycliniques et hôpitaux · Laboratoires · Imagerie · Pharmacies · SAMU, SMUR, GSPM"],
      [C.blue, "Acteurs de soutien", "Grossistes répartiteurs · Mutuelles d'assurance santé · Sociétés de transport médicalisé · Industries pharmaceutiques · Universités, organismes internationaux, banques"],
      [C.navy, "Institutions et entreprises", "État de Côte d'Ivoire · Entreprises"],
    ];
    const hs = [0.95, 1.12, 1.3, 0.8];
    let y = 1.45;
    for (let i = 0; i < 4; i++) {
      d.card(s, x, y, w, hs[i], { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      d.circle(s, x + 0.22, y + 0.2, 0.2, { fill: groups[i][0] });
      d.text(s, groups[i][1], { x: x + 0.55, y: y + 0.13, w: w - 0.75, h: 0.32, fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy });
      d.text(s, groups[i][2], { x: x + 0.22, y: y + 0.45, w: w - 0.4, h: hs[i] - 0.5, fontSize: 11, color: C.slate });
      y += hs[i] + 0.14;
    }
    d.rect(s, x, y + 0.04, w, 0.78, { fill: C.navy, radius: 0.12 });
    s.addImage({ path: d.L.icareMark.path, x: x + 0.2, y: y + 0.18, w: 0.5, h: 0.5 });
    d.text(s, "Le lien entre tous : SIH ICARE, bases synchronisées, API et application mobile.", { x: x + 0.85, y: y + 0.04, w: w - 1.0, h: 0.78, fontSize: 12, bold: true, color: C.white, valign: "middle" });
  }

  // ---------- 14. Besoins et réponses ----------
  {
    const s = d.slide("light", SEC, { title: "Les besoins des acteurs et les réponses de la plateforme", kicker: K, notes: "Pour chaque groupe d'acteurs, les besoins exprimés et les fonctions de la plateforme ICARE qui y répondent : de la population, servie par l'application mobile, jusqu'aux grossistes répartiteurs, reliés par les API de commande et de livraison." });
    const rows = [
      ["TbUsers", "Population", "Se rapprocher des prestataires · accéder à des soins efficaces à moindre coût · connaître la disponibilité de son praticien · réduire les déplacements", "Application mobile : prise de rendez-vous, gestion du dossier médical, localisation des établissements, pharmacie de garde, conseils santé"],
      ["TbBuildingHospital", "Hôpitaux et cliniques", "Système de gestion efficace · évaluation régulière de la performance médico-économique · téléexpertise · nouveaux leviers de croissance", "SIH ICARE et zone de pilotage : analyses médico-économiques et médico-techniques, indicateurs, télémédecine"],
      ["TbFlask", "Pharmacies, industries et laboratoires", "Gagner du temps dans les commandes · donner la disponibilité du médicament ou de l'examen · communiquer plus vite les résultats", "API de commande et de livraison avec les grossistes · échanges avec les tiers santé"],
      ["TbBuildingBank", "État de Côte d'Ivoire", "Données démographiques fiables · améliorer le système sanitaire · expertise en numérisation sanitaire", "Données collectées à des fins statistiques · veille épidémiologique"],
      ["TbAmbulance", "SAMU, SMUR, GSPM et transport médicalisé", "Répondre plus efficacement aux demandes de transport · communiquer avec un urgentiste", "Évacuation sanitaire et accès au transport médical · accès gratuit pour le SAMU et le GSPM"],
      ["TbTruckDelivery", "Grossistes répartiteurs", "Meilleure rotation des stocks · augmentation de la clientèle", "API de commande et de livraison"],
    ];
    const ax = MX, aw = 3.05, nx = ax + aw + 0.2, nw = 4.35, rx = nx + nw + 0.55, rw = W - MX - rx;
    const hy = 1.42;
    [["ACTEURS", ax, aw, C.navy], ["BESOINS EXPRIMÉS", nx, nw, C.slate], ["RÉPONSES D'ICARE", rx, rw, C.blue]].forEach(([t, x, w, col]) => {
      d.text(s, t, { x, y: hy, w, h: 0.28, fontSize: 10.5, bold: true, color: col, charSpacing: 2 });
    });
    s.addImage({ path: d.L.icareMark.path, x: rx + 1.95, y: hy, w: 0.28, h: 0.28 });
    const y0 = 1.8, rh = 0.78, gap = 0.08;
    for (let i = 0; i < rows.length; i++) {
      const [ic, a, n, r] = rows[i], y = y0 + i * (rh + gap);
      d.rect(s, ax, y, aw, rh, { fill: C.white, radius: 0.1, line: C.line, shadow: { blur: 4, opacity: 0.06 } });
      await d.round(s, ic, ax + 0.14, y + (rh - 0.52) / 2, 0.52, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, a, { x: ax + 0.78, y, w: aw - 0.88, h: rh, fontFace: F.head, fontSize: 11.5, bold: true, color: C.navy, valign: "middle" });
      d.line(s, ax + aw, y + rh / 2, nx, y + rh / 2, { color: C.line, width: 1.25 });
      d.rect(s, nx, y, nw, rh, { fill: C.cloud, radius: 0.1 });
      d.text(s, n, { x: nx + 0.18, y, w: nw - 0.3, h: rh, fontSize: 10.5, color: C.slate, valign: "middle" });
      d.line(s, nx + nw + 0.04, y + rh / 2, rx - 0.04, y + rh / 2, { color: C.cyan, width: 2, end: "triangle" });
      d.rect(s, rx, y, rw, rh, { fill: C.mist, radius: 0.1, line: C.cyanSoft });
      await d.icon(s, "TbCircleCheck", rx + 0.14, y + (rh - 0.3) / 2, 0.3, C.cyan);
      d.text(s, r, { x: rx + 0.52, y, w: rw - 0.64, h: rh, fontSize: 10.5, color: C.navy, valign: "middle" });
    }
  }

  // ---------- 15. Standards ----------
  {
    const s = d.slide("tint", SEC, { title: "Des standards d'échange au cœur de l'architecture", kicker: K, notes: "Les flux HL7 et PN13 alimentent les référentiels ; le dossier médical patient reçoit les flux PN13, HL7 et DICOM ; la radiologie dispose d'une worklist DICOM ; les API ouvrent la plateforme aux grossistes et aux tiers santé. HL7 FHIR et IHE sont des axes de recherche et développement." });
    const cards = [
      ["HL7", "Échange de messages de santé", "Référentiels patients et médicaments, laboratoire et zone d'échange."],
      ["DICOM", "Imagerie médicale", "Explorations fonctionnelles ; worklist DICOM en radiologie."],
      ["PN13", "Circuit du médicament", "Référentiels, hospitalisation et pharmacie."],
      ["DMP", "Dossier médical patient", "Au centre de l'architecture : il reçoit les flux PN13, HL7 et DICOM."],
      ["API", "Ouverture de la plateforme", "Commande et livraison avec les grossistes ; tiers santé."],
    ];
    const n = 5, gx = 0.22, cw = (W - 2 * MX - (n - 1) * gx) / n, y = 1.45, h = 2.45;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx), hi = i === 3;
      d.card(s, x, y, cw, h, { fill: hi ? C.navy : C.white });
      d.text(s, cards[i][0], { x: x + 0.25, y: y + 0.2, w: cw - 0.5, h: 0.6, fontFace: F.head, fontSize: 28, bold: true, color: hi ? C.cyan : C.blue });
      d.text(s, cards[i][1], { x: x + 0.25, y: y + 0.85, w: cw - 0.5, h: 0.5, fontFace: F.head, fontSize: 12.5, bold: true, color: hi ? C.white : C.navy });
      d.text(s, cards[i][2], { x: x + 0.25, y: y + 1.4, w: cw - 0.5, h: 0.95, fontSize: 11.5, color: hi ? "D6E6F2" : C.slate });
    }
    // Schéma des flux vers le DMP
    const by = 4.15, bh = 2.6;
    d.rect(s, MX, by, W - 2 * MX, bh, { fill: C.white, radius: 0.12, line: C.line });
    d.text(s, "LES FLUX QUI ALIMENTENT LE DOSSIER MÉDICAL PATIENT", { x: MX + 0.3, y: by + 0.18, w: 7, h: 0.28, fontSize: 10.5, bold: true, color: C.blue, charSpacing: 1.5 });
    const flows = [
      ["Référentiel patients", ["HL7", "PN13"]], ["Référentiel médicaments", ["HL7", "PN13"]], ["Laboratoire", ["HL7"]], ["Hospitalisation", ["PN13"]],
      ["Pharmacie", ["PN13"]], ["Explorations fonctionnelles", ["DICOM"]], ["Zone d'échange", ["HL7"]],
    ];
    const tag = { HL7: C.cyan, PN13: C.blue, DICOM: C.orange };
    const dx = 10.55, dy = by + bh / 2 + 0.1;
    const colW = 4.05, rowH = 0.4;
    for (let i = 0; i < flows.length; i++) {
      const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4;
      const x = MX + 0.3 + col * (colW + 0.3), y = by + 0.58 + row * (rowH + 0.07) + (col ? 0.24 : 0);
      d.rect(s, x, y, colW, rowH, { fill: C.cloud, radius: 0.08 });
      d.text(s, flows[i][0], { x: x + 0.15, y, w: 2.4, h: rowH, fontSize: 11.5, bold: true, color: C.navy, valign: "middle" });
      flows[i][1].forEach((t, j) => d.pill(s, t, x + colW - 0.72 * (flows[i][1].length - j) - 0.05, y + 0.07, 0.66, 0.26, { size: 9, bold: true, fill: tag[t], color: C.white }));
      d.line(s, x + colW, y + rowH / 2, dx - 0.75, dy, { color: C.cyanSoft, width: 1 });
    }
    d.circle(s, dx - 0.75, dy - 0.75, 1.5, { fill: C.navy, shadow: true });
    await d.icon(s, "TbFileText", dx - 0.25, dy - 0.55, 0.5, C.cyan);
    d.text(s, "DMP", { x: dx - 0.75, y: dy - 0.02, w: 1.5, h: 0.35, align: "center", fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    d.text(s, "dossier médical patient", { x: dx - 0.75, y: dy + 0.3, w: 1.5, h: 0.25, align: "center", fontSize: 9, color: "9FC3DD" });
    [["HL7", C.cyan], ["PN13", C.blue], ["DICOM", C.orange]].forEach(([t, c], i) => {
      d.pill(s, t, W - MX - 0.95, by + 0.6 + i * 0.4, 0.75, 0.28, { size: 9, bold: true, fill: c, color: C.white });
    });
  }

  // ---------- 16. Sécurité ----------
  {
    const s = d.slide("dark", SEC, { title: "Sécurité, confidentialité et traçabilité", kicker: K, notes: "Quatre dimensions de sécurité : l'identité du patient est chiffrée sur l'interface et en base de données ; l'accès au dossier est géré par le patient, qui autorise ou non un tiers ; une piste d'audit trace les actes et les saisies ; les habilitations sont gérées par profils et rôles. Le chiffrement protège l'identité : il ne s'agit pas d'une anonymisation des données. L'hébergement de données de santé reste un objectif de positionnement." });
    const cx = 3.0, cy = 4.0;
    d.circle(s, cx - 1.75, cy - 1.75, 3.5, { fill: C.navy2 });
    d.circle(s, cx - 1.3, cy - 1.3, 2.6, { fill: "1C4F7E" });
    await d.icon(s, "TbShieldLock", cx - 0.72, cy - 0.72, 1.44, C.cyan);
    const lab = [["Chiffrement", -60], ["Consentement", 30], ["Traçabilité", 150], ["Habilitations", 240]];
    for (const [t, a] of lab) {
      const r = a * Math.PI / 180, x = cx + 1.75 * Math.cos(r), y = cy + 1.75 * Math.sin(r);
      d.pill(s, t, x - 0.7, y - 0.17, 1.4, 0.34, { size: 10, bold: true, fill: C.cyan, color: C.white });
    }
    const dims = [
      ["TbLock", "Identité du patient chiffrée", "L'identité du patient est chiffrée sur l'interface et en base de données."],
      ["TbUserCheck", "Accès au dossier géré par le patient", "Le patient autorise ou non l'accès d'un tiers à son dossier."],
      ["TbHistory", "Piste d'audit", "Traçabilité des actes et des saisies."],
      ["TbUserShield", "Gestion des habilitations", "Des profils et des rôles de sécurité définissent les droits d'accès de chaque catégorie d'utilisateur."],
    ];
    const x0 = 6.0, cw = 3.25, ch = 2.15, gx = 0.22, gy = 0.22, y0 = 1.65;
    for (let i = 0; i < 4; i++) {
      const x = x0 + (i % 2) * (cw + gx), y = y0 + Math.floor(i / 2) * (ch + gy);
      d.card(s, x, y, cw, ch, { fill: C.navy2, shadow: false });
      d.text(s, `0${i + 1}`, { x: x + cw - 0.75, y: y + 0.2, w: 0.55, h: 0.4, align: "right", fontFace: F.head, fontSize: 16, bold: true, color: "3E78A6" });
      await d.tile(s, dims[i][0], x + 0.25, y + 0.25, 0.55, { bg: C.cyan });
      d.text(s, dims[i][1], { x: x + 0.25, y: y + 0.9, w: cw - 0.5, h: 0.5, valign: "middle", fontFace: F.head, fontSize: 13, bold: true, color: C.white });
      d.text(s, dims[i][2], { x: x + 0.25, y: y + 1.45, w: cw - 0.5, h: 0.65, fontSize: 11.5, color: "D6E6F2" });
    }
    d.text(s, "La sécurité des données figure parmi les défis du SIH moderne.", { x: MX, y: 6.3, w: 5.0, h: 0.4, fontSize: 12.5, italic: true, color: "9FC3DD" });
  }

  // ---------- 17. Fonds social ----------
  {
    const s = d.slide("light", SEC, { title: "Une dimension sociale : le fonds social ICARE", kicker: K, notes: "Vingt pour cent des bénéfices, et non du chiffre d'affaires, alimentent un fonds social. Un comité d'action sociale examine les dossiers, évalue les situations, étudie les besoins et décide des prises en charge. Les modalités détaillées (composition du comité, critères d'éligibilité) restent à préciser." });
    // Anneau 20 %
    const cx = 3.35, cy = 4.05;
    d.circle(s, cx - 2.05, cy - 2.05, 4.1, { fill: C.mist });
    s.addChart(d.pres.charts.DOUGHNUT, [{ name: "Répartition des bénéfices", labels: ["Fonds social", "Autres affectations"], values: [20, 80] }], {
      x: cx - 1.75, y: cy - 1.75, w: 3.5, h: 3.5, holeSize: 72, chartColors: [C.orange, C.blueSoft], showLegend: false, showValue: false, showPercent: false, showTitle: false, firstSliceAng: 0, dataBorder: { pt: 2, color: "FFFFFF" },
    });
    d.text(s, "20 %", { x: cx - 1.1, y: cy - 0.62, w: 2.2, h: 0.75, align: "center", fontFace: F.head, fontSize: 40, bold: true, color: C.orange });
    d.text(s, "des bénéfices", { x: cx - 1.1, y: cy + 0.12, w: 2.2, h: 0.35, align: "center", fontSize: 14, bold: true, color: C.navy });
    d.text(s, "Base de calcul : les bénéfices, et non le chiffre d'affaires.", { x: MX, y: 6.3, w: 5.5, h: 0.35, fontSize: 11.5, italic: true, color: C.slate, align: "center" });
    // Comité
    const x = 6.55, w = W - MX - x;
    await d.tile(s, "TbHeartHandshake", x, 1.5, 0.62, { bg: C.orange });
    d.text(s, "Le comité d'action sociale", { x: x + 0.8, y: 1.45, w: w - 0.8, h: 0.4, fontFace: F.head, fontSize: 17, bold: true, color: C.navy });
    d.text(s, "Ses quatre missions :", { x: x + 0.8, y: 1.85, w: w - 0.8, h: 0.32, fontSize: 12.5, color: C.slate });
    const steps = [
      ["TbFolders", "Examen des dossiers"], ["TbScale", "Évaluation des situations"],
      ["TbListSearch", "Étude des besoins"], ["TbGavel", "Décision sur les prises en charge"],
    ];
    for (let i = 0; i < 4; i++) {
      const y = 2.6 + i * 1.0, last = i === 3;
      if (i < 3) d.line(s, x + 0.31, y + 0.62, x + 0.31, y + 1.0, { color: C.orange, width: 1.5, dash: "dash" });
      await d.round(s, steps[i][0], x, y, 0.62, { bg: last ? C.orange : C.white, fg: last ? C.white : C.orange, line: C.orange, lineW: 1.5 });
      d.rect(s, x + 0.85, y - 0.02, w - 0.85, 0.66, { fill: last ? C.orangeSoft : C.cloud, radius: 0.1 });
      d.text(s, `ÉTAPE ${i + 1}`, { x: x + 1.05, y: y - 0.02, w: 1.0, h: 0.66, fontSize: 9.5, bold: true, color: C.orange, charSpacing: 1.5, valign: "middle" });
      d.text(s, steps[i][1], { x: x + 2.05, y: y - 0.02, w: w - 2.2, h: 0.66, fontFace: F.head, fontSize: 14, bold: true, color: C.navy, valign: "middle" });
    }
  }

  // ---------- 18. Ambition ----------
  {
    const s = d.slide("tint", SEC, { title: "Une ambition soutenue par des actions stratégiques", kicker: K, notes: "Cinq actions portent l'ambition d'ICARE : ateliers et conférences sur les normes d'interopérabilité, labellisation publique, hébergement des données de santé, promotion de l'interopérabilité et conception d'un référentiel de certification sous-régional. LukeHealthTech est membre d'Interop'Santé ; l'ANS et IHE sont des partenaires stratégiques ciblés." });
    const acts = [
      ["TbPresentation", "Ateliers et conférences", "Sur les normes internationales d'interopérabilité des systèmes de santé."],
      ["TbCertificate", "Labellisation publique", "Pour les mutualités sociales et les hôpitaux."],
      ["TbCloudLock", "Hébergement des données de santé", "Positionnement visé : hébergeur de données de santé."],
      ["TbArrowsExchange", "Promotion de l'interopérabilité", "Faire adopter en Côte d'Ivoire les normes internationales d'interopérabilité."],
      ["TbMap2", "Référentiel sous-régional", "Conception d'un référentiel de certification sous-régional."],
    ];
    const n = 5, gx = 0.22, cw = (W - 2 * MX - (n - 1) * gx) / n, y = 1.85, h = 2.9;
    d.line(s, MX + cw / 2, y, W - MX - cw / 2, y, { color: C.cyanSoft, width: 2 });
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx);
      d.card(s, x, y, cw, h, { fill: C.white });
      await d.round(s, acts[i][0], x + cw / 2 - 0.42, y - 0.42, 0.84, { bg: i % 2 ? C.blue : C.cyan, line: C.cloud, lineW: 4 });
      d.text(s, acts[i][1], { x: x + 0.2, y: y + 0.6, w: cw - 0.4, h: 0.7, align: "center", valign: "middle", fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy });
      d.text(s, acts[i][2], { x: x + 0.22, y: y + 1.38, w: cw - 0.44, h: 1.35, align: "center", fontSize: 12, color: C.slate });
    }
    // Partenaires de la démarche
    const py = 5.05, ph = 1.7;
    d.rect(s, MX, py, W - 2 * MX, ph, { fill: C.navy, radius: 0.12 });
    d.text(s, "PARTENAIRES DE LA DÉMARCHE", { x: MX + 0.35, y: py + 0.2, w: 5, h: 0.28, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    const parts = [
      ["TbArrowsExchange", "Interop'Santé", "LukeHealthTech est membre de l'association", C.green],
      ["TbShieldCheck", "ANS", "Partenaire stratégique ciblé", C.orange],
      ["TbWorld", "IHE", "Partenaire stratégique ciblé", C.orange],
    ];
    const pw = (W - 2 * MX - 0.7 - 2 * 0.25) / 3;
    for (let i = 0; i < 3; i++) {
      const x = MX + 0.35 + i * (pw + 0.25), yy = py + 0.62;
      d.rect(s, x, yy, pw, 0.85, { fill: C.navy2, radius: 0.1 });
      await d.tile(s, parts[i][0], x + 0.2, yy + 0.17, 0.5, { bg: C.cyan });
      d.text(s, parts[i][1], { x: x + 0.88, y: yy + 0.1, w: pw - 1.0, h: 0.36, fontFace: F.head, fontSize: 14, bold: true, color: C.white });
      d.circle(s, x + 0.9, yy + 0.56, 0.1, { fill: parts[i][3] });
      d.text(s, parts[i][2], { x: x + 1.08, y: yy + 0.45, w: pw - 1.2, h: 0.32, fontSize: 11, color: "C9DDEB", valign: "middle" });
    }
  }
};
