// Partie IV : la plateforme ICARE et ses solutions fonctionnelles (diapositives 21 à 30).
const { C, F, W, MX } = require("../lib/ds");

// Petite étiquette de statut (disponible, en cours, non encore disponible).
const STATUS = {
  ok: { label: "Disponible", fill: "DDF3E6", color: "1E7B4A" },
  wip: { label: "En cours", fill: C.orangeSoft, color: "B85A1E" },
  todo: { label: "Non encore disponible", fill: "E8EDF2", color: C.slate },
};

module.exports = async (d) => {
  const SEC = "IV. Plateforme et solutions";
  const K = "Partie IV · La plateforme ICARE";

  // ---------- 21. Vue d'ensemble de la plateforme ----------
  {
    const s = d.slide("tint", SEC, { title: "La plateforme ICARE en un schéma", kicker: K, notes: "Au centre, la base centrale et les services communs : prise de rendez-vous, dossier médical partagé, évacuation. À gauche, les centres de soins équipés de l'ERP, dont les bases sont synchronisées, et les grossistes reliés par API pour la commande et la livraison de médicaments. À droite, l'application mobile, les tiers santé reliés par API, et les universités, organismes internationaux et banques pour les services de données." });
    const cx = W / 2;
    // Bloc central
    d.card(s, cx - 1.95, 1.5, 3.9, 1.75, { fill: C.white });
    d.text(s, "SERVICES COMMUNS", { x: cx - 1.75, y: 1.65, w: 3.5, h: 0.3, fontSize: 10.5, bold: true, color: C.cyan, charSpacing: 2, align: "center" });
    ["Prise de rendez-vous et checking", "Dossier médical partagé (DMP / EMR)", "Évacuation et urgences"].forEach((t, i) =>
      d.pill(s, t, cx - 1.7, 2.02 + i * 0.39, 3.4, 0.33, { fill: C.mist, color: C.navy, size: 11.5, bold: true }));
    d.line(s, cx, 3.25, cx, 3.6, { color: C.cyan, width: 2, end: "triangle" });
    d.circle(s, cx - 1.05, 3.65, 2.1, { fill: C.navy, shadow: true });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.35, y: 3.92, w: 0.7, h: 0.7 });
    d.text(s, "Base centrale\nICARE", { x: cx - 0.95, y: 4.68, w: 1.9, h: 0.65, align: "center", fontFace: F.head, fontSize: 13, bold: true, color: C.white });
    // Blocs périphériques
    const bw = 3.75;
    const blocks = [
      { x: MX, y: 1.5, h: 2.3, ic: "TbBuildingHospital", col: C.blue, t: "Centres de soins", b: "Dispensaires et infirmeries d'entreprise, cabinets, cliniques et polycliniques, chacun avec sa base synchronisée.", flow: "ERP · bases synchronisées", side: "L" },
      { x: MX, y: 4.2, h: 2.4, ic: "TbTruckDelivery", col: C.blue, t: "Grossistes de médicaments", b: "Grossistes privés et public reliés par API.", flow: "API · commande et livraison", side: "L" },
      { x: W - MX - bw, y: 1.5, h: 1.6, ic: "TbDeviceMobile", col: C.cyan, t: "Application mobile", b: "Demande et prestation de service médical.", flow: "", side: "R" },
      { x: W - MX - bw, y: 3.3, h: 1.6, ic: "TbSchool", col: C.cyan, t: "Universités, organismes internationaux, banques", b: "Demande et offre de service data.", flow: "", side: "R" },
      { x: W - MX - bw, y: 5.1, h: 1.5, ic: "TbApi", col: C.cyan, t: "Tiers santé", b: "Télémédecine, hôpital, pharmacie, imagerie, laboratoire, SAMU, transport, GSPM.", flow: "", side: "R" },
    ];
    for (const b of blocks) {
      d.card(s, b.x, b.y, bw, b.h, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      await d.tile(s, b.ic, b.x + 0.22, b.y + 0.22, 0.52, { bg: b.col });
      d.text(s, b.t, { x: b.x + 0.9, y: b.y + 0.17, w: bw - 1.05, h: 0.62, fontFace: F.head, fontSize: 13, bold: true, color: C.navy, valign: "middle" });
      d.text(s, b.b, { x: b.x + 0.22, y: b.y + 0.9, w: bw - 0.44, h: b.h - (b.flow ? 1.45 : 1.0), fontSize: 11.5, color: C.slate });
      if (b.flow) d.pill(s, b.flow, b.x + 0.22, b.y + b.h - 0.52, bw - 0.44, 0.34, { fill: C.blueSoft, color: C.blue, bold: true, size: 10.5 });
      const ay = b.y + b.h / 2;
      if (b.side === "L") d.line(s, b.x + bw, ay, b.y < 3 ? cx - 1.95 : cx - 1.0, b.y < 3 ? 2.4 : 4.9, { color: "9CCDE8", width: 1.75, begin: "triangle", end: "triangle" });
      else d.line(s, b.x, ay, b.y < 2 ? cx + 1.95 : cx + 1.0, b.y < 2 ? 2.4 : Math.min(Math.max(ay, 4.1), 5.2), { color: "9CCDE8", width: 1.75, begin: "triangle", end: "triangle" });
    }
  }

  // ---------- 22. Architecture fonctionnelle ----------
  {
    const s = d.slide("light", SEC, { title: "Une architecture fonctionnelle en quatre zones", kicker: K, notes: "Quatre zones s'articulent autour du dossier médical patient : la zone de référence (référentiels), la zone métier (production de soins), la zone de pilotage (gestion et analyse) et la zone d'échange (services ouverts vers l'extérieur). Les flux HL7, PN13 et DICOM relient les zones." });
    const y0 = 1.5, hh = 5.2;
    // Zone de référence (gauche)
    const zr = { x: MX, w: 2.35 };
    d.rect(s, zr.x, y0, zr.w, hh, { fill: C.mist, radius: 0.12 });
    await d.tile(s, "TbDatabase", zr.x + 0.25, y0 + 0.25, 0.5, { bg: C.blue });
    d.text(s, "Zone de référence", { x: zr.x + 0.25, y: y0 + 0.85, w: zr.w - 0.4, h: 0.5, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    ["Référentiel patients", "Référentiel acteurs", "Référentiel médicaments"].forEach((t, i) => {
      d.rect(s, zr.x + 0.25, y0 + 1.55 + i * 1.12, zr.w - 0.5, 0.88, { fill: C.white, radius: 0.1, line: C.line });
      d.text(s, t, { x: zr.x + 0.35, y: y0 + 1.55 + i * 1.12, w: zr.w - 0.7, h: 0.88, fontSize: 12, bold: true, color: C.blue, align: "center", valign: "middle" });
    });
    // Zone d'échange (droite)
    const ze = { x: W - MX - 2.6, w: 2.6 };
    d.rect(s, ze.x, y0, ze.w, hh, { fill: C.navy, radius: 0.12 });
    await d.tile(s, "TbWorld", ze.x + 0.25, y0 + 0.25, 0.5, { bg: C.cyan });
    d.text(s, "Zone d'échange", { x: ze.x + 0.25, y: y0 + 0.85, w: ze.w - 0.4, h: 0.5, fontFace: F.head, fontSize: 14, bold: true, color: C.white });
    d.text(s, "Agenda et coordination · accès DMP · moteur de chat · bases d'interactions médicamenteuses · messagerie sécurisée · bases d'aide au diagnostic · examens externalisés · télétransmission · télémédecine · évacuation sanitaire", { x: ze.x + 0.25, y: y0 + 1.45, w: ze.w - 0.5, h: 2.9, fontSize: 11.5, color: "C9DDEB" });
    d.pill(s, "API vers l'extérieur", ze.x + 0.25, y0 + hh - 0.6, ze.w - 0.5, 0.36, { fill: C.cyan, color: C.white, bold: true, size: 11 });
    // Centre : métier, DMP, pilotage
    const mx = zr.x + zr.w + 0.55, mw = ze.x - 0.55 - mx;
    d.rect(s, mx, y0, mw, 1.95, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone métier", { x: mx + 0.25, y: y0 + 0.15, w: 3, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const metier = ["Admission", "Consultation", "Urgences", "Bloc opératoire", "Médecine du travail", "Hospitalisation", "Laboratoire", "Explorations fonctionnelles", "Pharmacie", "Cuisine", "Moteur de chat"];
    let px = mx + 0.25, py = y0 + 0.62;
    for (const t of metier) {
      const pw = 0.22 + t.length * 0.075;
      if (px + pw > mx + mw - 0.2) { px = mx + 0.25; py += 0.42; }
      d.pill(s, t, px, py, pw, 0.32, { fill: C.white, color: C.blue, size: 10.5, line: C.line });
      px += pw + 0.1;
    }
    d.rect(s, mx, y0 + 2.2, mw, 0.75, { fill: C.cyan, radius: 0.1 });
    d.text(s, "Dossier médical patient (DMP)", { x: mx, y: y0 + 2.2, w: mw, h: 0.75, align: "center", valign: "middle", fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    d.rect(s, mx, y0 + 3.2, mw, 2.0, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone de pilotage", { x: mx + 0.25, y: y0 + 3.35, w: 3, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    d.text(s, "Agenda et programmation · habilitation, gestion des accès et traçabilité · facturation · budget · ressources humaines · paramètres de tarification · comptabilité · trésorerie · paie · documents de référence · achats et moyens généraux · analyses médico-économique et médico-technique · maintenance · planning et disponibilités des médecins", { x: mx + 0.25, y: y0 + 3.8, w: mw - 0.5, h: 1.3, fontSize: 11.5, color: C.slate });
    // Flux (étiquettes compactes placées dans les interstices)
    const flow = (t, x, y, n) => { d.rect(s, x, y, 0.5, 0.17 * n + 0.1, { fill: C.orange, radius: 0.06 }); d.text(s, t, { x, y, w: 0.5, h: 0.17 * n + 0.1, align: "center", valign: "middle", fontSize: 8, bold: true, color: C.white }); };
    const gapL = zr.x + zr.w, gapR = mx + mw;
    d.line(s, gapL - 0.25, y0 + 1.75, mx, y0 + 1.75, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapL + 0.025, y0 + 1.25, 2);
    d.line(s, gapL - 0.25, y0 + 4.25, mx, y0 + 4.25, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapL + 0.025, y0 + 3.75, 2);
    d.line(s, gapR, y0 + 1.3, ze.x, y0 + 1.3, { color: C.orange, width: 1.75, begin: "triangle", end: "triangle" });
    flow("HL7\nPN13\nDICOM", gapR + 0.025, y0 + 0.62, 3);
    d.line(s, ze.x, y0 + 2.75, gapR, y0 + 2.75, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapR + 0.025, y0 + 2.25, 2);
    d.line(s, ze.x, y0 + 4.25, gapR, y0 + 4.25, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7", gapR + 0.025, y0 + 3.9, 1);
  }

  // ---------- 23. Zones de référence et d'échange ----------
  {
    const s = d.slide("tint", SEC, { title: "Zones de référence et d'échange", kicker: K, notes: "La zone de référence garantit une donnée unique et partagée sur les patients, les acteurs et les médicaments. La zone d'échange ouvre la plateforme vers l'extérieur : coordination, accès au dossier médical, aides à la prescription et au diagnostic, télémédecine, évacuation sanitaire et API." });
    const lw = 4.6;
    d.text(s, "Zone de référence", { x: MX, y: 1.5, w: lw, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const refs = [
      ["TbUser", "Référentiel patients", "Gestion des données d'identité et des données administratives du patient."],
      ["TbIdBadge2", "Référentiel acteurs", "Acteurs de santé, personnes physiques (personnel médical et non médical) et structures."],
      ["TbPill", "Référentiel médicaments", "Enregistrement, modification, consultation et import des médicaments."],
    ];
    for (let i = 0; i < 3; i++) {
      const y = 2.05 + i * 1.55;
      d.card(s, MX, y, lw, 1.38, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      await d.tile(s, refs[i][0], MX + 0.25, y + 0.25, 0.55, { bg: C.blue });
      d.text(s, refs[i][1], { x: MX + 1.0, y: y + 0.2, w: lw - 1.2, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
      d.text(s, refs[i][2], { x: MX + 1.0, y: y + 0.62, w: lw - 1.2, h: 0.7, fontSize: 12, color: C.slate });
    }
    const rx = MX + lw + 0.5, rw = W - MX - rx;
    d.text(s, "Zone d'échange", { x: rx, y: 1.5, w: rw, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const ex = [
      ["TbCalendarEvent", "Agenda et coordination", "Rendez-vous, planning médical"],
      ["TbFolder", "Accès au DMP", "Dossier médical patient"],
      ["TbMessageCircle", "Moteur de chat", "Échanges instantanés"],
      ["TbPill", "Interactions médicamenteuses", "Accès aux bases de données"],
      ["TbMessages", "Messagerie sécurisée", "Échanges entre professionnels"],
      ["TbBrain", "Aide au diagnostic", "Accès aux bases d'aide"],
      ["TbMicroscope", "Examens externalisés", "Service d'examens"],
      ["TbReceipt", "Télétransmission", "Transmission des données"],
      ["TbDeviceDesktop", "Télémédecine", "Soins à distance"],
      ["TbAmbulance", "Évacuation sanitaire", "Transport des patients"],
    ];
    const cw = (rw - 0.2) / 2, ch = 0.78;
    for (let i = 0; i < ex.length; i++) {
      const x = rx + (i % 2) * (cw + 0.2), y = 2.05 + Math.floor(i / 2) * (ch + 0.1);
      d.rect(s, x, y, cw, ch, { fill: C.white, radius: 0.1 });
      await d.round(s, ex[i][0], x + 0.17, y + 0.15, 0.52, { bg: C.cyan });
      d.text(s, ex[i][1], { x: x + 0.85, y: y + 0.1, w: cw - 1.0, h: 0.36, fontSize: 12.5, bold: true, color: C.navy, valign: "middle" });
      d.text(s, ex[i][2], { x: x + 0.85, y: y + 0.44, w: cw - 1.0, h: 0.3, fontSize: 11, color: C.slate, valign: "middle" });
    }
    d.pill(s, "API : ouverture de la plateforme vers les grossistes et les tiers santé", rx, 6.42, rw, 0.36, { fill: C.navy, color: C.white, bold: true, size: 11 });
  }

  // ---------- 24. Zone métier ----------
  {
    const s = d.slide("light", SEC, { title: "La zone métier : la production de soins", kicker: K, notes: "La zone métier regroupe les modules de production de soins, de l'admission à la pharmacie. Ils alimentent le dossier médical patient par des flux normalisés : PN13 pour l'hospitalisation et la pharmacie, HL7 pour le laboratoire, DICOM pour les explorations fonctionnelles." });
    const mods = [
      ["TbDoorEnter", "Admission", ""], ["TbStethoscope", "Consultation", ""], ["TbAmbulance", "Urgences", ""], ["TbHeartRateMonitor", "Bloc opératoire", ""],
      ["TbBuildingFactory2", "Médecine du travail", ""], ["TbBed", "Hospitalisation", "PN13"], ["TbMicroscope", "Laboratoire biomédical", "HL7"], ["TbScan", "Explorations fonctionnelles", "DICOM"],
      ["TbPill", "Pharmacie", "PN13"], ["TbToolsKitchen2", "Cuisine", ""], ["TbMessageCircle", "Moteur de chat", ""],
    ];
    const cols = 4, gx = 0.25, gy = 0.3, cw = (W - 2 * MX - (cols - 1) * gx) / cols, ch = 1.4;
    for (let i = 0; i < mods.length; i++) {
      const x = MX + (i % cols) * (cw + gx), y = 1.55 + Math.floor(i / cols) * (ch + gy);
      d.card(s, x, y, cw, ch, { fill: C.cloud, shadow: false });
      await d.tile(s, mods[i][0], x + 0.25, y + 0.48, 0.6, { bg: C.white, fg: C.blue, line: C.line });
      d.text(s, mods[i][1], { x: x + 1.05, y: y + 0.42, w: cw - 1.2, h: 0.72, fontFace: F.head, fontSize: 14, bold: true, color: C.navy, valign: "middle" });
      if (mods[i][2]) d.pill(s, mods[i][2], x + cw - 0.95, y + 0.12, 0.8, 0.28, { fill: C.orange, color: C.white, bold: true, size: 9.5 });
    }
    // Cellule de lecture
    const x = MX + 3 * (cw + gx), y = 1.55 + 2 * (ch + gy);
    d.card(s, x, y, cw, ch, { fill: C.navy });
    d.text(s, "Chaque module alimente le dossier médical patient.", { x: x + 0.25, y, w: cw - 0.5, h: ch, fontSize: 13, bold: true, color: C.white, valign: "middle" });
    d.text(s, "Les étiquettes orange indiquent le standard du flux vers le dossier médical patient.", { x: MX, y: 6.4, w: 9, h: 0.35, fontSize: 12, italic: true, color: C.slate });
  }

  // ---------- 25. Zone de pilotage ----------
  {
    const s = d.slide("tint", SEC, { title: "La zone de pilotage : gérer et décider", kicker: K, notes: "La zone de pilotage couvre la gestion administrative, financière et des ressources, ainsi que l'analyse médico-économique et médico-technique. La capture montre le tableau de bord général du SIH iCARE." });
    const groups = [
      ["TbSettings", "Organisation", ["Agenda, programmation et coordination", "Habilitation, gestion des accès et traçabilité", "Documents de référence", "Planning et disponibilités des médecins"]],
      ["TbCoins", "Gestion financière", ["Facturation et paramètres de tarification", "Budget, comptabilité et trésorerie", "Paie et ressources humaines", "Achats, moyens généraux et maintenance"]],
      ["TbChartBar", "Analyse", ["Analyse médico-économique", "Analyse médico-technique"]],
    ];
    let y = 1.5;
    const lw = 5.3;
    for (const [ic, t, list] of groups) {
      const h = list.length > 2 ? 1.55 : 1.25;
      d.card(s, MX, y, lw, h, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      await d.tile(s, ic, MX + 0.22, y + 0.2, 0.46, { bg: C.blue });
      d.text(s, t, { x: MX + 0.85, y: y + 0.2, w: 3, h: 0.46, fontFace: F.head, fontSize: 14, bold: true, color: C.navy, valign: "middle" });
      d.text(s, list.join(" · "), { x: MX + 0.85, y: y + 0.72, w: lw - 1.05, h: h - 0.8, fontSize: 12, color: C.slate });
      y += h + 0.2;
    }
    // Ordinateur portable avec la capture réelle
    const sx = 6.55, sw = W - MX - sx, img = d.L.dashboard, iw = sw - 0.36, ih = iw / img.ratio;
    const sy = 1.85;
    d.rect(s, sx, sy, sw, ih + 0.4, { fill: "1B2733", radius: 0.12, shadow: true });
    s.addImage({ path: img.path, x: sx + 0.18, y: sy + 0.2, w: iw, h: ih, altText: "Tableau de bord général du SIH iCARE" });
    d.rect(s, sx - 0.15, sy + ih + 0.4, sw + 0.3, 0.16, { fill: "C3CCD5", radius: 0.06 });
    d.text(s, "Tableau de bord général du SIH iCARE", { x: sx, y: sy + ih + 0.75, w: sw, h: 0.35, align: "center", fontSize: 12, italic: true, color: C.slate });
  }

  // ---------- 26. Autres domaines fonctionnels ----------
  {
    const s = d.slide("light", SEC, { title: "Des domaines fonctionnels complémentaires", kicker: K, notes: "Au-delà du cœur hospitalier, le périmètre fonctionnel couvre la médecine du travail, l'évacuation sanitaire, la téléconsultation et le télésoin, la prévention, ainsi que des fonctions de support transverse. La maternité et la visite médicale sportive sont également répertoriées." });
    const dom = [
      ["TbBuildingFactory2", "Médecine du travail", "Dossier individuel de santé au travail, visites d'embauche, de reprise et périodiques, convocations, accidents du travail et maladies professionnelles, enquêtes par questionnaire."],
      ["TbAmbulance", "Évacuation sanitaire", "Demande d'évacuation, localisation des véhicules proches et du patient, coût de la prestation affiché, vérification de la disponibilité du centre d'accueil."],
      ["TbDeviceDesktop", "Téléconsultation et télésoin", "Identification des professionnels et des patients, prise de rendez-vous, vidéotransmission, compte rendu et prescription, paiement et facturation."],
      ["TbVaccine", "Prévention", "Plans opérationnels, stratégies et activités planifiées, bilan et clôture des activités."],
      ["TbArrowsExchange", "Support transverse", "Base de données des interactions médicamenteuses et interconnexion entre hôpitaux et partenaires."],
      ["TbBox", "Soutien à la production", "Pharmacie, hospitalisation, laboratoire, explorations fonctionnelles, bloc opératoire, cuisine, buanderie et gestion des déchets."],
    ];
    const cols = 3, gx = 0.3, gy = 0.3, cw = (W - 2 * MX - (cols - 1) * gx) / cols, ch = 2.15;
    for (let i = 0; i < dom.length; i++) {
      const x = MX + (i % cols) * (cw + gx), y = 1.5 + Math.floor(i / cols) * (ch + gy);
      const hi = i === 1;
      d.card(s, x, y, cw, ch, { fill: hi ? C.navy : C.cloud, shadow: hi });
      await d.round(s, dom[i][0], x + 0.25, y + 0.25, 0.62, { bg: hi ? C.orange : C.cyan });
      d.text(s, dom[i][1], { x: x + 1.05, y: y + 0.25, w: cw - 1.25, h: 0.62, fontFace: F.head, fontSize: 15, bold: true, color: hi ? C.white : C.navy, valign: "middle" });
      d.text(s, dom[i][2], { x: x + 0.25, y: y + 1.05, w: cw - 0.5, h: 1.1, fontSize: 12, color: hi ? "D6E6F2" : C.slate });
    }
    d.text(s, "Également répertoriées : la maternité et la gestion de la visite médicale sportive.", { x: MX, y: 6.4, w: 11, h: 0.35, fontSize: 12, italic: true, color: C.slate });
  }

  // ---------- 27. Fonctionnalités du SIH ----------
  {
    const s = d.slide("tint", SEC, { title: "Le SIH iCARE : des modules pour tout le parcours patient", kicker: K, notes: "Le SIH web iCARE, version v1.13.9, numérise le parcours administratif et clinique du patient, de l'accueil à la sortie. Il est organisé en espaces de travail. L'espace Médecine Générale regroupe les modules cliniques, techniques et de gestion ; des modules complémentaires couvrent le laboratoire, la kinésithérapie, la comptabilité, les indicateurs, l'importation de données et les sondages de satisfaction." });
    // Colonne gauche
    const lw = 3.4;
    d.card(s, MX, 1.5, lw, 5.2, { fill: C.navy });
    d.text(s, "iCARE v1.13.9", { x: MX + 0.3, y: 1.75, w: lw - 0.6, h: 0.5, fontFace: F.head, fontSize: 20, bold: true, color: C.white });
    d.text(s, "Application web : de l'accueil à la sortie du patient, un dossier unique et traçable partagé entre tous les services.", { x: MX + 0.3, y: 2.3, w: lw - 0.6, h: 1.25, fontSize: 12.5, color: "C9DDEB" });
    d.text(s, "ESPACES DE TRAVAIL", { x: MX + 0.3, y: 3.75, w: lw - 0.6, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    ["Médecine Générale", "Médecine du Travail", "Administration"].forEach((t, i) =>
      d.pill(s, t, MX + 0.3, 4.15 + i * 0.5, lw - 0.6, 0.38, { fill: i === 0 ? C.cyan : C.navy2, color: C.white, bold: true, size: 12 }));
    d.text(s, "Accès sur navigateur web moderne, avec identifiants fournis par l'administrateur.", { x: MX + 0.3, y: 5.75, w: lw - 0.6, h: 0.8, fontSize: 11, italic: true, color: "9FC3DD" });
    // Grille des modules
    const mods = [
      ["TbBuildingHospital", "Hôpital", "Dossier patient, accueil, consultation, planification"],
      ["TbAmbulance", "Urgences", "Triage CIMU, box et lits, pré-hospitalier"],
      ["TbHeartRateMonitor", "Chirurgie", "Programmation, salles, qualité"],
      ["TbHeartbeat", "Réanimation", "Régulation, lits, SOFA, LATA"],
      ["TbScan", "Radiologie", "Worklist, saisie DICOM"],
      ["TbBed", "Hospitalisation", "Chambres, soins infirmiers"],
      ["TbReceipt", "Gestion commerciale", "Facturation, recouvrement, paiement mobile"],
      ["TbPill", "Pharmacie", "Vente et gestion des médicaments"],
      ["TbCash", "Trésoreries", "Caisses et transactions"],
      ["TbSettings", "Paramétrages", "Référentiels et règles de gestion"],
    ];
    const gx0 = MX + lw + 0.3, gw = W - MX - gx0, cols = 2, cw = (gw - 0.2) / cols, ch = 0.78;
    for (let i = 0; i < mods.length; i++) {
      const x = gx0 + (i % cols) * (cw + 0.2), y = 1.5 + Math.floor(i / cols) * (ch + 0.1);
      d.rect(s, x, y, cw, ch, { fill: C.white, radius: 0.1 });
      await d.tile(s, mods[i][0], x + 0.15, y + 0.15, 0.48, { bg: C.mist, fg: C.blue });
      d.text(s, mods[i][1], { x: x + 0.78, y: y + 0.08, w: cw - 0.9, h: 0.32, fontSize: 13, bold: true, color: C.navy, valign: "middle" });
      d.text(s, mods[i][2], { x: x + 0.78, y: y + 0.4, w: cw - 0.9, h: 0.32, fontSize: 11, color: C.slate, valign: "middle" });
    }
    const yb = 1.5 + 5 * (ch + 0.1) + 0.05;
    d.text(s, "Modules complémentaires", { x: gx0, y: yb, w: 3, h: 0.3, fontSize: 12, bold: true, color: C.navy, valign: "middle" });
    ["Laboratoire", "Kinésithérapie", "Comptabilité", "KPI", "Importation", "Sondage"].forEach((t, i) =>
      d.pill(s, t, gx0 + (i % 6) * 1.42, yb + 0.38, 1.3, 0.34, { fill: C.blueSoft, color: C.blue, bold: true, size: 11 }));
  }

  // ---------- 28. Application mobile ----------
  {
    const s = d.slide("light", SEC, { title: "L'application mobile ICARE", kicker: K, notes: "Maquette conceptuelle. L'application mobile est déployée par étapes : la prise de rendez-vous, l'historique des consultations et des ordonnances et la disponibilité du personnel médical sont disponibles ; la gestion du compte utilisateur est en cours ; les autres fonctions ne sont pas encore disponibles." });
    // Téléphone conceptuel
    const px = 1.25, py = 1.4, pw = 2.7, ph = 5.15;
    d.rect(s, px, py, pw, ph, { fill: C.navy, radius: 0.35, shadow: true });
    d.rect(s, px + 0.13, py + 0.13, pw - 0.26, ph - 0.26, { fill: C.white, radius: 0.25 });
    d.rect(s, px + pw / 2 - 0.4, py + 0.22, 0.8, 0.12, { fill: C.navy, radius: 0.06 });
    s.addImage({ path: d.L.icareMark.path, x: px + 0.35, y: py + 0.55, w: 0.42, h: 0.42 });
    d.text(s, "Bonjour", { x: px + 0.88, y: py + 0.55, w: 1.5, h: 0.42, fontFace: F.head, fontSize: 13, bold: true, color: C.navy, valign: "middle" });
    const tiles = [["TbCalendarEvent", "Rendez-vous"], ["TbHistory", "Consultations"], ["TbFileText", "Ordonnances"], ["TbStethoscope", "Médecins"]];
    for (let i = 0; i < 4; i++) {
      const tx = px + 0.35 + (i % 2) * 1.08, ty = py + 1.2 + Math.floor(i / 2) * 1.1;
      d.rect(s, tx, ty, 0.98, 0.98, { fill: i === 0 ? C.cyan : C.mist, radius: 0.14 });
      await d.icon(s, tiles[i][0], tx + 0.3, ty + 0.14, 0.38, i === 0 ? C.white : C.blue);
      d.text(s, tiles[i][1], { x: tx, y: ty + 0.6, w: 0.98, h: 0.28, align: "center", fontSize: 8.5, bold: true, color: i === 0 ? C.white : C.navy });
    }
    d.rect(s, px + 0.35, py + 3.5, pw - 0.7, 0.95, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Prochain rendez-vous", { x: px + 0.5, y: py + 3.58, w: pw - 1.0, h: 0.28, fontSize: 9, bold: true, color: C.blue });
    d.rect(s, px + 0.5, py + 3.95, pw - 1.2, 0.14, { fill: C.line, radius: 0.05 });
    d.rect(s, px + 0.5, py + 4.18, pw - 1.6, 0.14, { fill: C.line, radius: 0.05 });
    d.rect(s, px + pw / 2 - 0.45, py + ph - 0.35, 0.9, 0.07, { fill: C.line, radius: 0.03 });
    d.text(s, "Maquette conceptuelle", { x: px, y: py + ph + 0.05, w: pw, h: 0.3, align: "center", fontSize: 10.5, italic: true, color: C.mute });
    // Fonctions et statut
    const x = 5.0, w = W - MX - x;
    const cols3 = [
      ["ok", ["Prise de rendez-vous chez un prestataire", "File d'attente et notifications de rendez-vous", "Historique des consultations et ordonnances", "Disponibilité du personnel médical"]],
      ["wip", ["Inscription, connexion et gestion du compte utilisateur"]],
      ["todo", ["Centres de santé, pharmacies de garde, disponibilité et prix des médicaments", "Prises de médicaments et de constantes, suivi diabétique et obstétrique, carnet de vaccination", "Résultats d'examens, paiement mobile, messagerie, chat et portefeuille santé"]],
    ];
    let y = 1.5;
    for (const [k, list] of cols3) {
      const st = STATUS[k], rh = 0.38, h = 0.7 + list.length * rh;
      d.rect(s, x, y, w, h, { fill: k === "ok" ? "F2FAF5" : C.cloud, radius: 0.1 });
      d.pill(s, st.label, x + 0.2, y + 0.15, 2.3, 0.32, { fill: st.fill, color: st.color, bold: true, size: 10.5 });
      list.forEach((l, i) => {
        d.circle(s, x + 0.3, y + 0.62 + i * rh + rh / 2 - 0.045, 0.09, { fill: st.color });
        d.text(s, l, { x: x + 0.5, y: y + 0.62 + i * rh, w: w - 0.7, h: rh, fontSize: 12, color: C.ink, valign: "middle" });
      });
      y += h + 0.12;
    }
  }

  // ---------- 29. Services aux patients ----------
  {
    const s = d.slide("dark", SEC, { title: "Ce que la plateforme apporte aux patients", kicker: K, notes: "À gauche, ce que le SIH iCARE assure déjà au sein de l'établissement de santé. À droite, l'offre de la plateforme pour les patients, dont une partie passe par l'application mobile déployée par étapes." });
    const half = (W - 2 * MX - 0.4) / 2;
    const cols = [
      { x: MX, t: "Dans l'établissement de santé", sub: "SIH iCARE", ic: "TbBuildingHospital", col: C.cyan, items: [
        "Un dossier unique, avec un identifiant patient permanent",
        "Un tri des urgences selon la gravité clinique",
        "Un infirmier référent identifié pendant l'hospitalisation",
        "Une prise en charge par l'assurance validée avant facturation",
        "Un règlement par virement, espèces, chèque, Mobile Money ou carte" ] },
      { x: MX + half + 0.4, t: "Avec la plateforme ICARE", sub: "Offre patients", ic: "TbDeviceMobile", col: C.orange, items: [
        "Une application mobile gratuite",
        "La gestion de l'accès à son dossier médical",
        "Des conseils santé et des campagnes de prévention",
        "Le suivi des maladies chroniques et du carnet de vaccination",
        "Le paiement en ligne des prestations" ] },
    ];
    for (const c of cols) {
      d.card(s, c.x, 1.5, half, 5.2, { fill: C.navy2, shadow: false });
      await d.round(s, c.ic, c.x + 0.3, 1.75, 0.7, { bg: c.col });
      d.text(s, c.t, { x: c.x + 1.2, y: 1.72, w: half - 1.4, h: 0.42, fontFace: F.head, fontSize: 16, bold: true, color: C.white, valign: "middle" });
      d.text(s, c.sub.toUpperCase(), { x: c.x + 1.2, y: 2.12, w: half - 1.4, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
      c.items.forEach((t, i) => {
        const y = 2.75 + i * 0.72;
        d.line(s, c.x + 0.3, y - 0.08, c.x + half - 0.3, y - 0.08, { color: "2C5A82", width: 0.75 });
        bulletRow(d, s, c, y, t);
      });
    }
    d.text(s, "Les fonctions mobiles sont mises à disposition par étapes.", { x: MX + half + 0.7, y: 6.25, w: half - 0.6, h: 0.35, fontSize: 11.5, italic: true, color: "9FC3DD" });
  }

  // ---------- 30. Services aux médecins ----------
  {
    const s = d.slide("light", SEC, { title: "Ce que la plateforme apporte aux médecins", kicker: K, notes: "Pour les médecins : un outil de consultation et de coordination, l'accès au dossier médical, des aides à la prescription et au diagnostic, la télémédecine, et une offre d'accès adaptée aux petits cabinets." });
    const items = [
      ["TbStethoscope", "Consultation et avis", "Patients reçus, consultation, demande d'avis et historique dans le SIH."],
      ["TbCalendarStats", "Planning et disponibilités", "Planning et horaires des prestataires ; disponibilités visibles depuis l'application mobile."],
      ["TbFolder", "Dossier médical patient", "Un dossier unique, alimenté par les laboratoires, l'imagerie et la pharmacie."],
      ["TbPill", "Aide à la prescription", "Accès aux bases d'interactions médicamenteuses et d'aide au diagnostic."],
      ["TbDeviceDesktop", "Télémédecine", "Téléconsultation, télétransmission et service d'examens externalisés."],
      ["TbMessages", "Messagerie sécurisée", "Échanges entre professionnels et moteur de chat."],
    ];
    const lw = 8.1, cw = (lw - 0.25) / 2, ch = 1.5;
    for (let i = 0; i < items.length; i++) {
      const x = MX + (i % 2) * (cw + 0.25), y = 1.5 + Math.floor(i / 2) * (ch + 0.2);
      d.card(s, x, y, cw, ch, { fill: C.cloud, shadow: false });
      await d.tile(s, items[i][0], x + 0.22, y + 0.22, 0.52, { bg: C.cyan });
      d.text(s, items[i][1], { x: x + 0.9, y: y + 0.22, w: cw - 1.05, h: 0.52, fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy, valign: "middle" });
      d.text(s, items[i][2], { x: x + 0.22, y: y + 0.85, w: cw - 0.44, h: 0.6, fontSize: 11.5, color: C.slate });
    }
    // Offre
    const x = MX + lw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 4.9, { fill: C.navy });
    d.text(s, "OFFRE AUX PARTENAIRES", { x: x + 0.3, y: 1.75, w: w - 0.6, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    d.text(s, "1 licence gratuite", { x: x + 0.3, y: 2.15, w: w - 0.6, h: 0.6, fontFace: F.head, fontSize: 24, bold: true, color: C.cyan });
    d.text(s, "pour les cabinets médicaux de trois médecins au plus.", { x: x + 0.3, y: 2.75, w: w - 0.6, h: 0.6, fontSize: 13, color: C.white });
    ["Un accès par abonnement ou par acquisition.", "Un service data pour les études en économie de la santé.", "Un accès gratuit pour le SAMU et le GSPM."].forEach((t, i) => {
      d.line(s, x + 0.3, 3.6 + i * 0.9, x + w - 0.3, 3.6 + i * 0.9, { color: "2C5A82", width: 1 });
      d.text(s, t, { x: x + 0.3, y: 3.7 + i * 0.9, w: w - 0.6, h: 0.7, fontSize: 13, color: "D6E6F2", valign: "middle" });
    });
  }
};

// Ligne d'avantage avec puce (utilisée sur la diapositive 29).
function bulletRow(d, s, c, y, t) {
  d.circle(s, c.x + 0.35, y + 0.16, 0.16, { fill: c.col });
  d.text(s, t, { x: c.x + 0.7, y: y, w: (W - 2 * MX - 0.4) / 2 - 1.0, h: 0.5, fontSize: 13, color: C.white, valign: "middle" });
}
