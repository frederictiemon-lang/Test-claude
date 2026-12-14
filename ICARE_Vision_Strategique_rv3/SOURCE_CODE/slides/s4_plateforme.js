// Partie IV : plateforme ICARE et architecture fonctionnelle (diapositives 19 à 25).
const { C, F, W, H, MX } = require("../lib/ds");
const { badge } = require("./common");

module.exports = async (d) => {
  const SEC = "IV. Plateforme et architecture";
  const K = "Partie IV · La plateforme ICARE";
  const P = d.pres.shapes;

  // Base de données (cylindre)
  const db = (s, x, y, w, h, fill, line) => s.addShape(P.CAN, { x, y, w, h, fill: { color: fill }, line: { color: line ?? C.white, width: 1 }, adjustPoint: 0.3 });
  // Étiquette posée sur un flux
  const flowTag = (s, t, x, y, w, col) => {
    d.rect(s, x, y, w, 0.3, { fill: C.white, radius: 0.15, line: col, lineW: 1.25 });
    d.text(s, t, { x, y, w, h: 0.3, align: "center", valign: "middle", fontSize: 9.5, bold: true, color: col });
  };
  const arrow = (s, x1, y1, x2, y2, col, both) => d.line(s, x1, y1, x2, y2, { color: col, width: 2.25, end: "triangle", begin: both ? "triangle" : undefined });

  // ---------- 19. Plateforme ICARE ----------
  {
    const s = d.slide("tint", SEC, { title: "La plateforme ICARE et ses flux", kicker: K, notes: "Vue d'ensemble de la plateforme. Les centres de soins (dispensaires et infirmeries d'entreprise, cabinets, cliniques, polycliniques) disposent chacun de leur base, synchronisée avec la base centrale ICARE. Les services partagés (prise de rendez-vous, DMP, évacuation) alimentent les centres et la base. L'application mobile adresse des demandes de service médical et reçoit les prestations. Les universités, organismes internationaux et banques demandent et reçoivent une offre de service data. Les grossistes et les tiers santé sont reliés par API. Les logos des grossistes présents dans la version précédente ne sont pas reproduits." });
    // Centres de soins
    const cx0 = MX, cy0 = 1.45, cw0 = 4.15, ch0 = 2.55;
    d.rect(s, cx0, cy0, cw0, ch0, { fill: C.white, radius: 0.12, line: C.blueLine, lineW: 1.25 });
    d.text(s, "CENTRES DE SOINS", { x: cx0 + 0.2, y: cy0 + 0.1, w: 3, h: 0.26, fontSize: 9.5, bold: true, color: C.blue, charSpacing: 2 });
    const centres = [
      ["TbBuildingFactory2", "Dispensaire\nd'entreprise", 1.05, 0], ["TbFirstAidKit", "Infirmerie\nd'entreprise", 2.4, 0],
      ["TbStethoscope", "Cabinet", 0.4, 1], ["TbBuildingHospital", "Clinique", 1.75, 1], ["TbBuildingSkyscraper", "Polyclinique", 3.1, 1],
    ];
    for (const [ic, lab, ox, row] of centres) {
      const x = cx0 + ox, y = cy0 + 0.45 + row * 1.05;
      await d.tile(s, ic, x, y, 0.5, { bg: C.mist, fg: C.blue });
      db(s, x + 0.56, y + 0.06, 0.32, 0.44, C.blue);
      d.text(s, lab, { x: x - 0.25, y: y + 0.52, w: 1.4, h: 0.4, align: "center", fontSize: 9, bold: true, color: C.navy, lineSpacingMultiple: 0.9 });
    }
    // Services partagés
    const sx = 5.15, sy = 1.45, sw = 3.1, sh = 1.95;
    d.card(s, sx, sy, sw, sh, { fill: C.white, line: C.cyan, lineW: 1.5 });
    const svc = [["TbCalendarEvent", "Prise de RDV", "Checking"], ["TbFolder", "DMP (dossier médical partagé)", "EMR (electronic medical record)"], ["TbAmbulance", "Évacuation", "Emergency"]];
    for (let i = 0; i < 3; i++) {
      const y = sy + 0.18 + i * 0.58;
      await d.tile(s, svc[i][0], sx + 0.18, y + 0.05, 0.4, { bg: C.cyan, pad: 0.2 });
      d.text(s, [{ text: svc[i][1] + "\n", options: { bold: true, color: C.navy } }, { text: svc[i][2], options: { italic: true, color: C.slate } }], { x: sx + 0.7, y, w: sw - 0.8, h: 0.5, fontSize: 10.5, valign: "middle" });
    }
    arrow(s, sx - 0.05, sy + 0.95, cx0 + cw0 + 0.08, sy + 0.95, C.orange);
    arrow(s, sx + sw / 2, sy + sh + 0.05, sx + sw / 2, 3.78, C.orange);
    // Base centrale
    const bx = 6.0, bw = 1.4;
    db(s, bx, 4.45, bw, 0.68, "E06A1E", "FBD9C3");
    db(s, bx, 4.12, bw, 0.68, "EE7D37", "FBD9C3");
    db(s, bx, 3.8, bw, 0.68, "F59A55", "FBD9C3");
    d.text(s, "Base centrale\nICARE", { x: 4.7, y: 4.05, w: 1.2, h: 0.6, align: "right", fontFace: F.head, fontSize: 11, bold: true, color: "B4561C" });
    // Application mobile
    const px = 10.7, py = 1.42, pw = 0.85, ph = 1.6;
    d.rect(s, px, py, pw, ph, { fill: C.navy, radius: 0.14, shadow: true });
    d.rect(s, px + 0.07, py + 0.12, pw - 0.14, ph - 0.24, { fill: C.white, radius: 0.08 });
    d.rect(s, px + pw / 2 - 0.15, py + 0.05, 0.3, 0.06, { fill: "1D527F", radius: 0.03 });
    s.addImage({ path: d.L.icareMark.path, x: px + pw / 2 - 0.22, y: py + 0.45, w: 0.44, h: 0.44 });
    d.text(s, "ICARE", { x: px, y: py + 0.95, w: pw, h: 0.25, align: "center", fontFace: F.head, fontSize: 9.5, bold: true, color: C.blue });
    d.text(s, "APPLICATION MOBILE", { x: px - 0.5, y: py + ph + 0.05, w: pw + 1.0, h: 0.25, align: "center", fontSize: 9, bold: true, color: C.blue, charSpacing: 1 });
    arrow(s, px - 0.1, 2.35, bx + bw + 0.1, 3.8, C.blue);
    arrow(s, bx + bw + 0.15, 4.08, px - 0.1, 2.75, C.orange);
    flowTag(s, "Demande de service médical", 8.75, 2.68, 2.0, C.blue);
    flowTag(s, "Prestation de service médical", 7.6, 3.47, 2.1, C.orange);
    // Universités, organismes internationaux, banques
    const ux = 11.15, uy = 3.5, uw = W - MX - ux, uh = 1.95;
    d.rect(s, ux, uy, uw, uh, { fill: C.white, radius: 0.12, line: C.blueLine });
    const parts = [["TbSchool", "Universités"], ["TbWorld", "Organismes\ninternationaux"], ["TbBuildingBank", "Banques"]];
    for (let i = 0; i < 3; i++) {
      const y = uy + 0.15 + i * 0.6;
      await d.tile(s, parts[i][0], ux + 0.12, y, 0.42, { bg: C.blue, pad: 0.2 });
      d.text(s, parts[i][1], { x: ux + 0.6, y: y - 0.04, w: uw - 0.65, h: 0.5, fontSize: 9, bold: true, color: C.navy, valign: "middle", lineSpacingMultiple: 0.9 });
    }
    arrow(s, ux - 0.08, 4.35, bx + bw + 0.12, 4.35, C.blue);
    arrow(s, bx + bw + 0.12, 4.95, ux - 0.08, 4.95, C.orange);
    flowTag(s, "Demande de service data", 8.75, 4.2, 1.85, C.blue);
    flowTag(s, "Offre de service data", 8.85, 4.8, 1.65, C.orange);
    // Grossistes de médicaments
    const gx = MX, gy = 5.0, gw = cw0, gh = 1.85;
    d.rect(s, gx, gy, gw, gh, { fill: C.white, radius: 0.12, line: C.blueLine });
    d.rect(s, gx, gy, gw, 0.38, { fill: C.blue, radius: 0.12 });
    d.rect(s, gx, gy + 0.2, gw, 0.18, { fill: C.blue });
    d.text(s, "GROSSISTES DE MÉDICAMENTS", { x: gx + 0.2, y: gy, w: gw - 1.0, h: 0.38, valign: "middle", fontSize: 10.5, bold: true, color: C.white, charSpacing: 1.5 });
    await d.tile(s, "TbTruckDelivery", gx + 0.3, gy + 0.65, 0.5, { bg: C.mist, fg: C.blue });
    d.text(s, "Grossistes privés", { x: gx + 0.9, y: gy + 0.65, w: 1.3, h: 0.5, fontSize: 11, bold: true, color: C.navy, valign: "middle" });
    await d.tile(s, "TbBuildingWarehouse", gx + 2.2, gy + 0.65, 0.5, { bg: C.mist, fg: C.blue });
    d.text(s, "Grossiste public", { x: gx + 2.8, y: gy + 0.65, w: 1.3, h: 0.5, fontSize: 11, bold: true, color: C.navy, valign: "middle" });
    d.text(s, "Connexion par API : commande et livraison", { x: gx + 0.3, y: gy + 1.3, w: gw - 0.6, h: 0.35, fontSize: 10.5, italic: true, color: C.slate });
    d.pill(s, "API", gx + gw - 0.85, gy + 0.06, 0.7, 0.26, { fill: C.orange, color: C.white, bold: true, size: 9.5 });
    arrow(s, cx0 + 1.1, cy0 + ch0 + 0.05, cx0 + 1.1, gy - 0.05, C.orange);
    arrow(s, cx0 + 3.05, gy - 0.05, cx0 + 3.05, cy0 + ch0 + 0.05, C.blue);
    flowTag(s, "Commande médicaments", cx0 + 0.25, 4.35, 1.75, C.orange);
    flowTag(s, "Livraison médicaments", cx0 + 2.2, 4.35, 1.75, C.blue);
    // Tiers santé
    const tx = 7.0, ty = 5.5, tw = W - MX - tx, th = 1.38;
    d.rect(s, tx, ty, tw, th, { fill: C.white, radius: 0.12, line: C.blueLine });
    d.rect(s, tx, ty, tw, 0.34, { fill: C.blue, radius: 0.12 });
    d.rect(s, tx, ty + 0.17, tw, 0.17, { fill: C.blue });
    d.text(s, "TIERS SANTÉ", { x: tx + 0.2, y: ty, w: 3, h: 0.34, valign: "middle", fontSize: 10.5, bold: true, color: C.white, charSpacing: 1.5 });
    d.pill(s, "API", tx + tw - 0.85, ty + 0.04, 0.7, 0.26, { fill: C.orange, color: C.white, bold: true, size: 9.5 });
    const tiers = [
      ["Service médical", [["TbDeviceDesktop", "Télémédecine"], ["TbBuildingHospital", "Hôpital"]]],
      ["Service support médical", [["TbPill", "Pharmacie"], ["TbScan", "Imagerie"], ["TbMicroscope", "Laboratoire"]]],
      ["Transport médical", [["TbAmbulance", "SAMU"], ["TbTruck", "Société de transport"], ["TbFlame", "Pompiers GSPM"]]],
    ];
    const colW = [1.55, 1.95, 2.0];
    let cxx = tx + 0.2;
    for (let i = 0; i < 3; i++) {
      d.text(s, tiers[i][0], { x: cxx, y: ty + 0.4, w: colW[i], h: 0.24, fontSize: 9.5, bold: true, color: C.blue });
      for (let j = 0; j < tiers[i][1].length; j++) {
        const yy = ty + 0.65 + j * 0.23;
        await d.icon(s, tiers[i][1][j][0], cxx, yy + 0.02, 0.18, C.cyan);
        d.text(s, tiers[i][1][j][1], { x: cxx + 0.25, y: yy, w: colW[i] - 0.3, h: 0.22, fontSize: 9.5, color: C.navy, valign: "middle" });
      }
      cxx += colW[i];
    }
    arrow(s, bx + bw / 2, 5.18, bx + bw / 2, ty + th / 2, C.orange, true);
    d.line(s, bx + bw / 2, ty + th / 2, tx - 0.02, ty + th / 2, { color: C.orange, width: 2.25, end: "triangle" });
  }

  // ---------- 20. Architecture en quatre zones ----------
  {
    const s = d.slide("light", SEC, { title: "Une architecture fonctionnelle en quatre zones", kicker: K, notes: "Quatre zones s'articulent autour du dossier médical patient : la zone de référence (référentiels), la zone métier (production de soins), la zone de pilotage (gestion et analyse) et la zone d'échange (services ouverts vers l'extérieur). Les flux HL7, PN13 et DICOM relient les zones. Quatre modules complémentaires enrichissent la zone métier : réanimation, buanderie, dialyse et télésurveillance." });
    const y0 = 1.45, hh = 5.35;
    const zr = { x: MX, w: 2.35 };
    d.rect(s, zr.x, y0, zr.w, hh, { fill: C.mist, radius: 0.12 });
    await d.tile(s, "TbDatabase", zr.x + 0.25, y0 + 0.25, 0.5, { bg: C.blue });
    d.text(s, "Zone de référence", { x: zr.x + 0.25, y: y0 + 0.85, w: zr.w - 0.4, h: 0.5, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const refs = [["TbUser", "Référentiel patients"], ["TbIdBadge2", "Référentiel acteurs"], ["TbPill", "Référentiel médicaments"]];
    for (let i = 0; i < 3; i++) {
      const y = y0 + 1.55 + i * 1.2;
      d.rect(s, zr.x + 0.25, y, zr.w - 0.5, 0.98, { fill: C.white, radius: 0.1, line: C.line });
      await d.icon(s, refs[i][0], zr.x + zr.w / 2 - 0.15, y + 0.12, 0.3, C.blue);
      d.text(s, refs[i][1], { x: zr.x + 0.3, y: y + 0.45, w: zr.w - 0.6, h: 0.45, fontSize: 11.5, bold: true, color: C.blue, align: "center", valign: "middle" });
    }
    const ze = { x: W - MX - 2.6, w: 2.6 };
    d.rect(s, ze.x, y0, ze.w, hh, { fill: C.navy, radius: 0.12 });
    await d.tile(s, "TbWorld", ze.x + 0.25, y0 + 0.25, 0.5, { bg: C.cyan });
    d.text(s, "Zone d'échange", { x: ze.x + 0.25, y: y0 + 0.85, w: ze.w - 0.4, h: 0.5, fontFace: F.head, fontSize: 14, bold: true, color: C.white });
    d.bullets(s, ["Agenda et coordination", "Accès au DMP", "Moteur de chat", "Interactions médicamenteuses", "Messagerie sécurisée", "Aide au diagnostic", "Examens externalisés", "Télétransmission", "Télémédecine", "Évacuation sanitaire"], ze.x + 0.25, y0 + 1.42, ze.w - 0.4, { size: 11, gap: 0.04, color: "C9DDEB" });
    d.pill(s, "API vers l'extérieur", ze.x + 0.25, y0 + hh - 0.55, ze.w - 0.5, 0.36, { fill: C.cyan, color: C.white, bold: true, size: 11 });
    // Centre
    const mx = zr.x + zr.w + 0.6, mw = ze.x - 0.6 - mx;
    const mh = 2.7;
    d.rect(s, mx, y0, mw, mh, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone métier", { x: mx + 0.25, y: y0 + 0.12, w: 3, h: 0.36, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const metier = ["Admission", "Consultation", "Urgences", "Bloc opératoire", "Médecine du travail", "Hospitalisation", "Laboratoire", "Explorations fonctionnelles", "Pharmacie", "Cuisine", "Moteur de chat"];
    let px = mx + 0.25, py = y0 + 0.55;
    for (const t of metier) {
      const pw = 0.24 + t.length * 0.068;
      if (px + pw > mx + mw - 0.2) { px = mx + 0.25; py += 0.4; }
      d.pill(s, t, px, py, pw, 0.3, { fill: C.white, color: C.blue, size: 10, line: C.line });
      px += pw + 0.09;
    }
    // Modules complémentaires
    const ky = y0 + 1.72, kh = 0.85;
    d.rect(s, mx + 0.18, ky, mw - 0.36, kh, { fill: C.orangeSoft, radius: 0.1, line: C.orange, dash: "dash", lineW: 1 });
    d.text(s, "MODULES COMPLÉMENTAIRES", { x: mx + 0.35, y: ky + 0.06, w: 3, h: 0.24, valign: "middle", fontSize: 8.5, bold: true, color: "B4561C", charSpacing: 1.5 });
    const comp = [["TbHeartRateMonitor", "Réanimation"], ["TbWashMachine", "Buanderie"], ["TbDroplet", "Dialyse"], ["TbDeviceWatch", "Télésurveillance"]];
    let kx = mx + 0.35;
    for (const [ic, t] of comp) {
      const pw = 0.45 + t.length * 0.07;
      d.rect(s, kx, ky + 0.38, pw, 0.34, { fill: C.white, radius: 0.17, line: C.orange });
      await d.icon(s, ic, kx + 0.09, ky + 0.44, 0.22, C.orange);
      d.text(s, t, { x: kx + 0.35, y: ky + 0.38, w: pw - 0.38, h: 0.34, valign: "middle", fontSize: 10.5, bold: true, color: "B4561C" });
      kx += pw + 0.12;
    }
    const dy = y0 + mh + 0.15;
    d.rect(s, mx, dy, mw, 0.62, { fill: C.cyan, radius: 0.1 });
    d.text(s, "Dossier médical patient (DMP)", { x: mx, y: dy, w: mw, h: 0.62, align: "center", valign: "middle", fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    const py0 = dy + 0.77, ph = y0 + hh - py0;
    d.rect(s, mx, py0, mw, ph, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone de pilotage", { x: mx + 0.25, y: py0 + 0.12, w: 3, h: 0.36, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    d.text(s, "Agenda et programmation · habilitation, gestion des accès et traçabilité · facturation · budget · ressources humaines · paramètres de tarification · comptabilité · trésorerie · paie · documents de référence · achats et moyens généraux · analyses médico-économique et médico-technique · maintenance · planning et disponibilités des médecins", { x: mx + 0.25, y: py0 + 0.52, w: mw - 0.5, h: ph - 0.6, fontSize: 11.5, color: C.slate });
    // Flux
    const flow = (t, x, y, n) => { d.rect(s, x, y, 0.5, 0.17 * n + 0.1, { fill: C.orange, radius: 0.06 }); d.text(s, t, { x, y, w: 0.5, h: 0.17 * n + 0.1, align: "center", valign: "middle", fontSize: 8, bold: true, color: C.white }); };
    const gapL = zr.x + zr.w, gapR = mx + mw;
    d.line(s, gapL, y0 + 1.95, mx, y0 + 1.95, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapL + 0.05, y0 + 1.42, 2);
    d.line(s, gapL, y0 + 4.5, mx, y0 + 4.5, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapL + 0.05, y0 + 3.97, 2);
    d.line(s, gapR, y0 + 1.25, ze.x, y0 + 1.25, { color: C.orange, width: 1.75, begin: "triangle", end: "triangle" });
    flow("HL7\nPN13\nDICOM", gapR + 0.05, y0 + 0.55, 3);
    d.line(s, ze.x, y0 + 3.18, gapR, y0 + 3.18, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7\nPN13", gapR + 0.05, y0 + 2.65, 2);
    d.line(s, ze.x, y0 + 4.5, gapR, y0 + 4.5, { color: C.orange, width: 1.75, end: "triangle" });
    flow("HL7", gapR + 0.05, y0 + 4.14, 1);
  }

  // ---------- 21. Domaines fonctionnels ----------
  {
    const s = d.slide("tint", SEC, { title: "Des domaines fonctionnels complémentaires", kicker: K, notes: "Au-delà du cœur hospitalier, le périmètre fonctionnel couvre la médecine du travail, la téléconsultation et le télésoin, la prévention et des fonctions de support transverse. Deux services sont en projet : la location d'ambulance, également orientée vers les cliniques, et le service de nursing. La maternité et la visite médicale sportive sont également répertoriées." });
    const dom = [
      ["TbBuildingFactory2", "Médecine du travail", "Dossier individuel de santé au travail, visites d'embauche, de reprise et périodiques, convocations, accidents du travail et maladies professionnelles, enquêtes par questionnaire.", false],
      ["TbAmbulance", "Service de location d'ambulance", "Demande d'évacuation, localisation des véhicules proches et du patient, coût de la prestation affiché, vérification de la disponibilité du centre d'accueil. Également orienté vers les cliniques.", true],
      ["TbDeviceDesktop", "Téléconsultation et télésoin", "Identification des professionnels et des patients, prise de rendez-vous, vidéotransmission, compte rendu et prescription, paiement et facturation.", false],
      ["TbVaccine", "Prévention", "Plans opérationnels, stratégies et activités planifiées, bilan et clôture des activités.", false],
      ["TbLifebuoy", "Support transverse", "Base de données des interactions médicamenteuses et interconnexion entre hôpitaux et partenaires.", false],
      ["TbUserHeart", "Service de nursing", "Accompagnement du patient en mobilité, de l'orientation jusqu'au retour (voir la diapositive dédiée).", true],
    ];
    const cw = (W - 2 * MX - 2 * 0.25) / 3, ch = 2.45;
    for (let i = 0; i < 6; i++) {
      const x = MX + (i % 3) * (cw + 0.25), y = 1.45 + Math.floor(i / 3) * (ch + 0.25), proj = dom[i][3];
      d.card(s, x, y, cw, ch, { fill: C.white, line: proj ? C.orange : undefined, lineW: 1.25 });
      await d.tile(s, dom[i][0], x + 0.25, y + 0.25, 0.6, { bg: proj ? C.orange : i % 2 ? C.blue : C.cyan });
      if (proj) badge(d, s, "project", x + cw - 1.45, y + 0.3, { w: 1.2, h: 0.28, size: 8.5 });
      d.text(s, dom[i][1], { x: x + 0.25, y: y + 1.0, w: cw - 0.5, h: 0.38, fontFace: F.head, fontSize: 14.5, bold: true, color: C.navy });
      d.text(s, dom[i][2], { x: x + 0.25, y: y + 1.4, w: cw - 0.5, h: 1.0, fontSize: 11.5, color: C.slate });
    }
    d.text(s, "Également répertoriées : la maternité et la gestion de la visite médicale sportive.", { x: MX, y: 6.62, w: 9, h: 0.3, fontSize: 11.5, italic: true, color: C.slate });
  }

  // ---------- 22. Application mobile ----------
  {
    const s = d.slide("light", SEC, { title: "L'application mobile ICARE", kicker: K, notes: "L'application mobile met le patient en relation avec la plateforme. À gauche, le suivi et la gestion : suivi de la femme enceinte, suivi des maladies chroniques, prise de rendez-vous, paiement des prestations, gestion du DMP avec l'historique des consultations et les autorisations. À droite, l'accès aux services : localisation des établissements de santé, pharmacie de garde, prise de médicaments, prise de constantes, carnet de vaccination. En bas : le chat client, l'accès au transport médical et l'espace médecin avec son planning et ses disponibilités." });
    // Logos
    d.logo(s, "icare", W - MX - 0.75 * d.L.icare.ratio - 1.75, 0.42, 0.75);
    d.logoW(s, "luke", W - MX - 1.55, 0.55, 1.55);
    // Téléphone
    const fw = 2.15, fh = 4.2, fx = W / 2 - fw / 2, fy = 1.4;
    d.rect(s, fx + fw - 0.02, fy + 0.9, 0.06, 0.5, { fill: "2B3A49", radius: 0.03 });
    d.rect(s, fx - 0.04, fy + 0.8, 0.06, 0.35, { fill: "2B3A49", radius: 0.03 });
    d.rect(s, fx - 0.04, fy + 1.25, 0.06, 0.35, { fill: "2B3A49", radius: 0.03 });
    d.rect(s, fx, fy, fw, fh, { fill: "1B2733", radius: 0.3, shadow: { blur: 18, offset: 6, opacity: 0.25 } });
    const sx = fx + 0.1, sy = fy + 0.1, sw = fw - 0.2, sh = fh - 0.2;
    d.rect(s, sx, sy, sw, sh, { fill: "F4F8FB", radius: 0.22 });
    d.rect(s, fx + fw / 2 - 0.4, fy + 0.1, 0.8, 0.17, { fill: "1B2733", radius: 0.085 });
    // Barre d'état
    d.text(s, "09:41", { x: sx + 0.18, y: sy + 0.05, w: 0.6, h: 0.2, fontSize: 8, bold: true, color: C.ink });
    await d.icon(s, "TbWifi", sx + sw - 0.62, sy + 0.06, 0.17, C.ink);
    await d.icon(s, "TbBattery3", sx + sw - 0.4, sy + 0.05, 0.2, C.ink);
    // En-tête d'appel
    d.rect(s, sx, sy + 0.35, sw, 1.45, { fill: C.mist });
    s.addImage({ path: d.L.icareMark.path, x: sx + 0.15, y: sy + 0.42, w: 0.24, h: 0.24 });
    d.text(s, "Téléconsultation", { x: sx + 0.45, y: sy + 0.42, w: 1.3, h: 0.24, fontSize: 8.5, bold: true, color: C.blue, valign: "middle" });
    d.circle(s, sx + sw / 2 - 0.36, sy + 0.75, 0.72, { fill: C.white, line: C.cyanSoft, lineW: 3 });
    await d.icon(s, "TbStethoscope", sx + sw / 2 - 0.19, sy + 0.92, 0.38, C.blue);
    d.text(s, "Médecin", { x: sx, y: sy + 1.5, w: sw, h: 0.22, align: "center", fontSize: 9.5, bold: true, color: C.navy });
    d.text(s, "Appel vidéo", { x: sx, y: sy + 1.86, w: sw, h: 0.2, align: "center", fontSize: 8, color: C.slate });
    const ctrl = [["TbVideo", "Vidéo"], ["TbBluetooth", "Bluetooth"], ["TbMicrophoneOff", "Muet"], ["TbVolume", "Haut-parleur"]];
    for (let i = 0; i < 4; i++) {
      const cx = sx + sw / 2 + (i % 2 ? 0.45 : -0.45), cy = sy + 2.35 + Math.floor(i / 2) * 0.6;
      d.circle(s, cx - 0.19, cy - 0.19, 0.38, { fill: C.white, line: C.line });
      await d.icon(s, ctrl[i][0], cx - 0.1, cy - 0.1, 0.2, C.blue);
      d.text(s, ctrl[i][1], { x: cx - 0.45, y: cy + 0.2, w: 0.9, h: 0.16, align: "center", fontSize: 7, color: C.slate });
    }
    d.circle(s, sx + sw / 2 - 0.24, sy + 3.35, 0.48, { fill: C.rose, shadow: { blur: 6, opacity: 0.25 } });
    await d.icon(s, "TbPhoneOff", sx + sw / 2 - 0.12, sy + 3.47, 0.24, C.white);
    d.rect(s, sx + sw / 2 - 0.35, sy + sh - 0.1, 0.7, 0.04, { fill: "2B3A49", radius: 0.02 });
    // Fonctions
    const pill = (t, x, y, w, h, kind, sub) => {
      const k = { b: [C.blueBubble, C.blueLine, C.navy], r: [C.roseSoft, C.roseLine, "8E1F28"], g: [C.greenSoft, C.greenLine, "245E2F"] }[kind];
      d.rect(s, x, y, w, h, { fill: k[0], radius: h / 2, line: k[1], lineW: 1.25, shadow: { blur: 4, opacity: 0.08 } });
      if (sub) d.text(s, [{ text: t, options: { bold: true, breakLine: true } }, { text: sub, options: { fontSize: 10.5 } }], { x: x + 0.2, y, w: w - 0.4, h, align: "center", valign: "middle", fontSize: 12.5, color: k[2] });
      else d.text(s, t, { x: x + 0.2, y, w: w - 0.4, h, align: "center", valign: "middle", fontSize: 12.5, bold: true, color: k[2] });
    };
    const left = [["Suivi femme enceinte"], ["Suivi maladie chronique"], ["Prise de rendez-vous"], ["Paiement des prestations"], ["Gestion du DMP", "historique de consultation et autorisation"]];
    const right = [["Localisation des établissements de santé"], ["Accès pharmacie de garde"], ["Prise de médicaments"], ["Prise de constantes"], ["Carnet de vaccination"]];
    const pw = 3.3, ph = 0.62, lx = MX + 0.3, rx = W - MX - 0.3 - pw;
    for (let i = 0; i < 5; i++) {
      const y = 1.45 + i * 0.8;
      pill(left[i][0], lx, y, pw, ph, "b", left[i][1]);
      pill(right[i][0], rx, y, pw, ph, "r");
      const ty = Math.min(Math.max(y + ph / 2, fy + 0.45), fy + fh - 0.45);
      d.line(s, lx + pw + 0.06, y + ph / 2, fx - 0.08, ty, { color: C.blue, width: 1.5, begin: "triangle", end: "triangle" });
      d.line(s, fx + fw + 0.08, ty, rx - 0.06, y + ph / 2, { color: C.rose, width: 1.5, begin: "triangle", end: "triangle" });
    }
    // Groupe vert
    pill("Client chat", W / 2 - 0.9, 5.98, 1.8, 0.45, "g");
    d.line(s, W / 2, fy + fh + 0.06, W / 2, 5.92, { color: C.green, width: 1.5, begin: "triangle", end: "triangle" });
    const gw = 2.75, gy2 = 6.08;
    pill("Accès transport médical", 2.6, gy2, gw, 0.62, "g");
    pill("Médecin", W - 2.6 - gw, gy2, gw, 0.62, "g", "planning et disponibilités");
    const lgx = fx + 0.45, rgx = fx + fw - 0.45;
    d.line(s, lgx, fy + fh + 0.06, lgx, 5.85, { color: C.green, width: 1.5, begin: "triangle" });
    d.line(s, 2.6 + gw / 2, 5.85, lgx, 5.85, { color: C.green, width: 1.5 });
    d.line(s, 2.6 + gw / 2, 5.85, 2.6 + gw / 2, gy2 - 0.05, { color: C.green, width: 1.5, end: "triangle" });
    d.line(s, rgx, fy + fh + 0.06, rgx, 5.85, { color: C.green, width: 1.5, begin: "triangle" });
    d.line(s, rgx, 5.85, W - 2.6 - gw / 2, 5.85, { color: C.green, width: 1.5 });
    d.line(s, W - 2.6 - gw / 2, 5.85, W - 2.6 - gw / 2, gy2 - 0.05, { color: C.green, width: 1.5, end: "triangle" });
  }

  // ---------- 23. Marketplace Ambulance ----------
  {
    const s = d.slide("light", SEC, { title: "Marketplace Ambulance", kicker: K, notes: "Service en projet. La marketplace Ambulance réunit les cliniques partenaires et leurs ambulances disponibles ; le patient formule une demande de transport et la plateforme le met en relation avec une ambulance. Le service n'est pas présenté comme opérationnel." });
    badge(d, s, "project", W - MX - 1.25, 0.24);
    d.text(s, "Mettre en relation les patients et les ambulances disponibles des cliniques partenaires.", { x: MX, y: 1.35, w: 9, h: 0.4, fontSize: 14, color: C.slate });
    const steps = [
      ["TbBuildingHospital", "Cliniques partenaires", "Réseau de cliniques partenaires de la plateforme."],
      ["TbAmbulance", "Ambulances disponibles", "Localisation des véhicules proches et de leur disponibilité."],
      ["TbDeviceMobile", "Demande de transport", "Demande d'évacuation du patient, coût de la prestation affiché."],
      ["TbUsersGroup", "Mise en relation avec le patient", "Vérification de la disponibilité du centre d'accueil."],
    ];
    const n = 4, gx = 0.5, cw = (W - 2 * MX - (n - 1) * gx) / n, y = 2.3;
    // Hub de la plateforme
    d.rect(s, MX, 5.55, W - 2 * MX, 0.95, { fill: C.navy, radius: 0.12 });
    s.addImage({ path: d.L.icareMark.path, x: MX + 0.3, y: 5.75, w: 0.55, h: 0.55 });
    d.text(s, "Plateforme ICARE", { x: MX + 1.05, y: 5.55, w: 3, h: 0.95, valign: "middle", fontFace: F.head, fontSize: 15, bold: true, color: C.white });
    d.text(s, "Localisation du patient et des véhicules · affichage du coût · vérification du centre d'accueil", { x: MX + 4.0, y: 5.55, w: W - 2 * MX - 4.3, h: 0.95, valign: "middle", fontSize: 12, color: "C9DDEB" });
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx);
      d.card(s, x, y, cw, 2.85, { fill: i === 3 ? C.orangeSoft : C.cloud, shadow: false });
      d.circle(s, x + cw / 2 - 0.55, y - 0.4, 1.1, { fill: C.white, line: i === 3 ? C.orange : C.cyan, lineW: 2 });
      await d.icon(s, steps[i][0], x + cw / 2 - 0.3, y - 0.15, 0.6, i === 3 ? C.orange : C.blue);
      d.text(s, `${i + 1}`, { x: x + 0.2, y: y + 0.15, w: 0.5, h: 0.45, fontFace: F.head, fontSize: 22, bold: true, color: i === 3 ? C.orange : C.cyan });
      d.text(s, steps[i][1], { x: x + 0.2, y: y + 0.85, w: cw - 0.4, h: 0.62, align: "center", valign: "middle", fontFace: F.head, fontSize: 14.5, bold: true, color: C.navy });
      d.text(s, steps[i][2], { x: x + 0.25, y: y + 1.55, w: cw - 0.5, h: 1.1, align: "center", fontSize: 12, color: C.slate });
      if (i < n - 1) await d.icon(s, "TbArrowNarrowRight", x + cw + 0.07, y + 1.15, 0.36, C.cyan);
      d.line(s, x + cw / 2, y + 2.85, x + cw / 2, 5.55, { color: C.cyanSoft, width: 1.25, dash: "dash" });
    }
  }

  // ---------- 24. Marketplace Add-on ----------
  {
    const s = d.slide("tint", SEC, { title: "Marketplace Add-on", kicker: K, notes: "Service en projet. La marketplace Add-on suit six étapes : création de l'add-on, soumission aux administrateurs, évaluation et validation, publication, commercialisation, puis partage des revenus. Les règles de partage ne sont pas précisées à ce stade." });
    badge(d, s, "project", W - MX - 1.25, 0.24);
    const steps = [
      ["TbPuzzle", "Création", "de l'add-on"], ["TbSend", "Soumission", "aux administrateurs"], ["TbChecklist", "Évaluation", "et validation"],
      ["TbWorldUpload", "Publication", "sur la marketplace"], ["TbShoppingCart", "Commercialisation", "de l'add-on"], ["TbCoins", "Partage", "des revenus"],
    ];
    const cx = 4.0, cy = 4.15, R = 2.05;
    d.circle(s, cx - R, cy - R, 2 * R, { line: C.cyanSoft, lineW: 2.5, dash: "dash" });
    d.circle(s, cx - 1.0, cy - 1.0, 2.0, { fill: C.navy, shadow: true });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.3, y: cy - 0.72, w: 0.6, h: 0.6 });
    d.text(s, "Marketplace\nAdd-on", { x: cx - 0.95, y: cy - 0.05, w: 1.9, h: 0.65, align: "center", fontFace: F.head, fontSize: 13.5, bold: true, color: C.white });
    for (let i = 0; i < 6; i++) {
      const a = (-90 + i * 60) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
      await d.round(s, steps[i][0], x - 0.38, y - 0.38, 0.76, { bg: i === 5 ? C.orange : i % 2 ? C.blue : C.cyan, line: C.cloud, lineW: 4 });
      d.circle(s, x + 0.18, y - 0.44, 0.3, { fill: C.white, line: C.line });
      d.text(s, `${i + 1}`, { x: x + 0.18, y: y - 0.44, w: 0.3, h: 0.3, align: "center", valign: "middle", fontSize: 10, bold: true, color: C.navy });
    }
    // Liste des étapes
    const lx = 7.7, lw = W - MX - lx;
    for (let i = 0; i < 6; i++) {
      const y = 1.5 + i * 0.86;
      d.rect(s, lx, y, lw, 0.72, { fill: C.white, radius: 0.1, shadow: { blur: 4, opacity: 0.06 } });
      d.text(s, `0${i + 1}`, { x: lx + 0.2, y, w: 0.6, h: 0.72, valign: "middle", fontFace: F.head, fontSize: 17, bold: true, color: i === 5 ? C.orange : C.cyan });
      d.text(s, [{ text: steps[i][1] + " ", options: { bold: true, color: C.navy } }, { text: steps[i][2], options: { color: C.slate } }], { x: lx + 0.85, y, w: lw - 1.0, h: 0.72, valign: "middle", fontSize: 14 });
      if (i < 5) await d.icon(s, "TbChevronDown", lx + 0.33, y + 0.7, 0.18, C.cyanSoft);
    }
  }

  // ---------- 25. Service Nursing ----------
  {
    const s = d.slide("light", SEC, { title: "Service Nursing : accompagner la mobilité des patients", kicker: K, notes: "Service en projet. Le service Nursing accompagne le patient en sept étapes : orientation, mise en relation, prise de rendez-vous, organisation du déplacement, hébergement, suivi du séjour et retour. Il prolonge la mission d'ICARE : favoriser la mobilité des patients." });
    badge(d, s, "project", W - MX - 1.25, 0.24);
    const steps = [
      ["TbCompass", "Orientation"], ["TbLink", "Mise en relation"], ["TbCalendarEvent", "Rendez-vous"], ["TbPlane", "Organisation du déplacement"],
      ["TbBed", "Hébergement"], ["TbHeartRateMonitor", "Suivi du séjour"], ["TbHome", "Retour"],
    ];
    const n = 7, x0 = MX + 0.55, x1 = W - MX - 0.55, ly = 4.0, step = (x1 - x0) / (n - 1);
    // Parcours aller et retour
    d.line(s, x0, ly, x1, ly, { color: C.cyan, width: 3 });
    d.line(s, x1, ly + 1.75, x0, ly + 1.75, { color: C.orange, width: 2, dash: "dash", end: "triangle" });
    d.line(s, x1, ly + 0.95, x1, ly + 1.75, { color: C.orange, width: 2, dash: "dash" });
    d.line(s, x0, ly + 0.95, x0, ly + 1.75, { color: C.orange, width: 2, dash: "dash" });
    d.pill(s, "Parcours aller et retour", (W - 2.6) / 2, ly + 1.6, 2.6, 0.32, { fill: C.white, line: C.orange, color: "B4561C", size: 11, bold: true });
    for (let i = 0; i < n; i++) {
      const x = x0 + i * step, last = i === n - 1;
      await d.round(s, steps[i][0], x - 0.42, ly - 0.42, 0.84, { bg: last ? C.orange : i % 2 ? C.blue : C.cyan, line: C.white, lineW: 4, shadow: { blur: 6, opacity: 0.15 } });
      d.text(s, `${i + 1}`, { x: x - 0.4, y: ly - 1.4, w: 0.8, h: 0.5, align: "center", fontFace: F.head, fontSize: 22, bold: true, color: last ? C.orange : C.cyan });
      d.text(s, steps[i][1], { x: x - 0.82, y: ly + 0.5, w: 1.64, h: 0.6, align: "center", fontFace: F.head, fontSize: 12.5, bold: true, color: C.navy });
    }
    d.rect(s, MX, 1.4, W - 2 * MX, 0.6, { fill: C.mist, radius: 0.1 });
    d.text(s, "Un accompagnement de bout en bout du patient qui se déplace pour se soigner, en lien avec la mission d'ICARE : favoriser la mobilité des patients.", { x: MX + 0.25, y: 1.4, w: W - 2 * MX - 0.5, h: 0.6, valign: "middle", fontSize: 13, color: C.navy });
  }
};
