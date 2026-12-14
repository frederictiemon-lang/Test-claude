// Partie IV : plateforme ICARE et architecture fonctionnelle.
const { C, F, W, MX, STATUS } = require("../lib/ds");
const { divider } = require("./common");

// Étiquette de flux (standard d'échange)
function flow(d, s, t, x, y, n) {
  d.rect(s, x, y, 0.52, 0.17 * n + 0.12, { fill: C.navy, radius: 0.06 });
  d.text(s, t, { x, y, w: 0.52, h: 0.17 * n + 0.12, align: "center", valign: "middle", fontFace: F.sub, fontSize: 7.5, color: C.white });
}

// Téléphone conceptuel (maquette vectorielle, pas une capture de l'application)
async function phone(d, s, px, py, pw, ph) {
  d.rect(s, px, py, pw, ph, { fill: C.navy, radius: 0.32, shadow: true });
  d.rect(s, px + 0.12, py + 0.12, pw - 0.24, ph - 0.24, { fill: C.white, radius: 0.22 });
  d.rect(s, px + pw / 2 - 0.35, py + 0.2, 0.7, 0.1, { fill: C.navy, radius: 0.05 });
  s.addImage({ path: d.L.icareMark.path, x: px + 0.3, y: py + 0.5, w: 0.38, h: 0.38 });
  d.text(s, "Bonjour", { x: px + 0.78, y: py + 0.5, w: 1.4, h: 0.38, fontFace: F.title, fontSize: 12, color: C.navy, valign: "middle" });
  const tiles = [["TbCalendarEvent", "Rendez-vous"], ["TbHistory", "Consultations"], ["TbFileText", "Ordonnances"], ["TbStethoscope", "Médecins"]];
  const tw = (pw - 0.7) / 2;
  for (let i = 0; i < 4; i++) {
    const tx = px + 0.3 + (i % 2) * (tw + 0.1), ty = py + 1.05 + Math.floor(i / 2) * (tw + 0.1);
    d.rect(s, tx, ty, tw, tw, { fill: i === 0 ? C.cyan : C.mist, radius: 0.12 });
    await d.icon(s, tiles[i][0], tx + tw / 2 - 0.17, ty + 0.13, 0.34, i === 0 ? C.white : C.blue);
    d.text(s, tiles[i][1], { x: tx, y: ty + tw - 0.36, w: tw, h: 0.26, align: "center", fontFace: F.sub, fontSize: 7.5, color: i === 0 ? C.white : C.navy });
  }
  const by = py + 1.05 + 2 * (tw + 0.1) + 0.05;
  d.rect(s, px + 0.3, by, pw - 0.6, 0.8, { fill: C.cloud, radius: 0.1 });
  d.text(s, "Prochain rendez-vous", { x: px + 0.42, y: by + 0.08, w: pw - 0.8, h: 0.24, fontFace: F.sub, fontSize: 7.5, color: C.blue });
  d.rect(s, px + 0.42, by + 0.4, pw - 1.0, 0.11, { fill: C.line, radius: 0.04 });
  d.rect(s, px + 0.42, by + 0.58, pw - 1.4, 0.11, { fill: C.line, radius: 0.04 });
  d.rect(s, px + pw / 2 - 0.4, py + ph - 0.3, 0.8, 0.06, { fill: C.line, radius: 0.03 });
}

module.exports = async (d) => {
  const SEC = "IV. Plateforme et architecture";
  const K = "Partie IV · Plateforme ICARE";

  divider(d, SEC, "04", "Plateforme ICARE et architecture fonctionnelle",
    "Quatre zones organisées autour du dossier médical patient, une application mobile et de nouveaux services en projet.",
    ["La plateforme en un schéma", "Architecture en quatre zones", "Zones de référence et d'échange", "Zone métier et zone de pilotage", "Application mobile", "Nouveaux services"],
    "Quatrième partie : comment la solution est organisée. Elle s'adresse en particulier au chef de projet.");

  // ---------- Schéma de la plateforme ----------
  {
    const s = d.slide("tint", SEC, { title: "La plateforme ICARE en un schéma", kicker: K, notes: "Au centre, la base centrale et les services communs : prise de rendez-vous et checking, dossier médical partagé, évacuation et urgences. À gauche, les centres de soins (dispensaires et infirmeries d'entreprise, cabinets, cliniques, polycliniques) dont les bases sont synchronisées, et les grossistes reliés par API pour la commande et la livraison de médicaments. À droite, l'application mobile pour la demande et la prestation de service médical, les universités, organismes internationaux et banques pour la demande et l'offre de service data, et les tiers santé reliés par API." });
    const cx = W / 2;
    d.card(s, cx - 1.95, 1.5, 3.9, 1.75, { fill: C.white });
    d.text(s, "SERVICES COMMUNS", { x: cx - 1.75, y: 1.63, w: 3.5, h: 0.3, fontFace: F.sub, fontSize: 9.5, color: C.cyan, charSpacing: 2, align: "center" });
    ["Prise de rendez-vous et checking", "Dossier médical partagé (DMP / EMR)", "Évacuation et urgences"].forEach((t, i) =>
      d.pill(s, t, cx - 1.7, 2.0 + i * 0.39, 3.4, 0.33, { fill: C.mist, color: C.navy, size: 10.5 }));
    d.line(s, cx, 3.25, cx, 3.62, { color: C.cyan, width: 2, end: "triangle" });
    d.circle(s, cx - 1.05, 3.65, 2.1, { fill: C.navy, shadow: true });
    d.rect(s, cx - 0.36, 3.88, 0.72, 0.72, { fill: C.white, radius: 0.16 });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.27, y: 3.97, w: 0.54, h: 0.54 });
    d.text(s, "Base centrale\nICARE", { x: cx - 0.95, y: 4.7, w: 1.9, h: 0.65, align: "center", fontFace: F.sub, fontSize: 12, color: C.white });
    const bw = 3.75;
    const blocks = [
      { x: MX, y: 1.5, h: 2.3, ic: "TbBuildingHospital", col: C.blue, t: "Centres de soins", b: "Dispensaires et infirmeries d'entreprise, cabinets, cliniques et polycliniques, chacun avec sa base synchronisée.", flow: "Bases synchronisées", side: "L" },
      { x: MX, y: 4.2, h: 2.4, ic: "TbTruckDelivery", col: C.blue, t: "Grossistes de médicaments", b: "Grossistes privés et publics reliés à la plateforme.", flow: "API · commande et livraison", side: "L" },
      { x: W - MX - bw, y: 1.5, h: 1.6, ic: "TbDeviceMobile", col: C.cyan, t: "Application mobile", b: "Demande et prestation de service médical.", side: "R" },
      { x: W - MX - bw, y: 3.3, h: 1.6, ic: "TbSchool", col: C.cyan, t: "Universités, organismes internationaux, banques", b: "Demande et offre de service data.", side: "R" },
      { x: W - MX - bw, y: 5.1, h: 1.5, ic: "TbApi", col: C.cyan, t: "Tiers santé (via API)", b: "Télémédecine, hôpital, pharmacie, imagerie, laboratoire, SAMU, transport, GSPM.", side: "R" },
    ];
    for (const b of blocks) {
      d.card(s, b.x, b.y, bw, b.h, { fill: C.white, shadow: false, line: C.line });
      await d.tile(s, b.ic, b.x + 0.22, b.y + 0.22, 0.5, { bg: b.col });
      d.text(s, b.t, { x: b.x + 0.88, y: b.y + 0.17, w: bw - 1.0, h: 0.6, fontFace: F.sub, fontSize: 12.5, color: C.navy, valign: "middle" });
      d.text(s, b.b, { x: b.x + 0.22, y: b.y + 0.88, w: bw - 0.44, h: b.h - (b.flow ? 1.45 : 1.0), fontSize: 11, color: C.text });
      if (b.flow) d.pill(s, b.flow, b.x + 0.22, b.y + b.h - 0.52, bw - 0.44, 0.34, { fill: C.mist, color: C.blue, size: 10 });
      const ay = b.y + b.h / 2;
      if (b.side === "L") d.line(s, b.x + bw, ay, b.y < 3 ? cx - 1.95 : cx - 1.0, b.y < 3 ? 2.4 : 4.9, { color: C.sky, width: 1.75, begin: "triangle", end: "triangle" });
      else d.line(s, b.x, ay, b.y < 2 ? cx + 1.95 : cx + 1.0, b.y < 2 ? 2.4 : Math.min(Math.max(ay, 4.1), 5.2), { color: C.sky, width: 1.75, begin: "triangle", end: "triangle" });
    }
  }

  // ---------- Architecture en quatre zones ----------
  {
    const s = d.slide("light", SEC, { title: "Une architecture fonctionnelle en quatre zones", kicker: K, notes: "Quatre zones s'articulent autour du dossier médical patient : la zone de référence (référentiels), la zone métier (production de soins), la zone de pilotage (gestion et analyse) et la zone d'échange (services ouverts vers l'extérieur). Les flux HL7, PN13 et DICOM relient les zones. La zone métier intègre les modules complémentaires retenus : réanimation, dialyse, buanderie et télésurveillance." });
    const y0 = 1.5, hh = 5.2;
    const zr = { x: MX, w: 2.35 };
    d.rect(s, zr.x, y0, zr.w, hh, { fill: C.mist, radius: 0.12 });
    await d.tile(s, "TbDatabase", zr.x + 0.25, y0 + 0.25, 0.5, { bg: C.blue });
    d.text(s, "Zone de référence", { x: zr.x + 0.25, y: y0 + 0.85, w: zr.w - 0.4, h: 0.5, fontFace: F.sub, fontSize: 13.5, color: C.navy });
    ["Référentiel patients", "Référentiel acteurs", "Référentiel médicaments"].forEach((t, i) => {
      d.rect(s, zr.x + 0.25, y0 + 1.55 + i * 1.12, zr.w - 0.5, 0.88, { fill: C.white, radius: 0.1, line: C.line });
      d.text(s, t, { x: zr.x + 0.35, y: y0 + 1.55 + i * 1.12, w: zr.w - 0.7, h: 0.88, fontFace: F.sub, fontSize: 11.5, color: C.blue, align: "center", valign: "middle" });
    });
    const ze = { x: W - MX - 2.6, w: 2.6 };
    d.rect(s, ze.x, y0, ze.w, hh, { fill: C.navy, radius: 0.12 });
    await d.tile(s, "TbWorld", ze.x + 0.25, y0 + 0.25, 0.5, { bg: C.cyan });
    d.text(s, "Zone d'échange", { x: ze.x + 0.25, y: y0 + 0.85, w: ze.w - 0.4, h: 0.5, fontFace: F.sub, fontSize: 13.5, color: C.white });
    d.text(s, "Agenda et coordination · accès DMP · moteur de chat · bases d'interactions médicamenteuses · messagerie sécurisée · bases d'aide au diagnostic · examens externalisés · télétransmission · télémédecine · évacuation sanitaire", { x: ze.x + 0.25, y: y0 + 1.45, w: ze.w - 0.45, h: 3.0, fontSize: 10.5, color: C.onDark });
    d.pill(s, "API vers l'extérieur", ze.x + 0.25, y0 + hh - 0.6, ze.w - 0.5, 0.36, { fill: C.cyan, color: C.white, size: 10.5 });
    const mx = zr.x + zr.w + 0.6, mw = ze.x - 0.6 - mx;
    d.rect(s, mx, y0, mw, 2.0, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone métier", { x: mx + 0.25, y: y0 + 0.13, w: 3, h: 0.36, fontFace: F.sub, fontSize: 13.5, color: C.navy });
    const added = ["Réanimation", "Dialyse", "Buanderie", "Télésurveillance"];
    const metier = ["Admission", "Consultation", "Urgences", "Bloc opératoire", "Réanimation", "Médecine du travail", "Hospitalisation", "Laboratoire", "Dialyse", "Explorations fonctionnelles", "Pharmacie", "Cuisine", "Buanderie", "Moteur de chat", "Télésurveillance"];
    let px = mx + 0.2, py = y0 + 0.55;
    for (const t of metier) {
      const pw = 0.24 + t.length * 0.072;
      if (px + pw > mx + mw - 0.15) { px = mx + 0.2; py += 0.42; }
      const isNew = added.includes(t);
      d.pill(s, t, px, py, pw, 0.32, { fill: isNew ? C.ice : C.white, color: C.blue, size: 9.5, line: isNew ? C.blue : C.line });
      px += pw + 0.08;
    }
    d.rect(s, mx, y0 + 2.2, mw, 0.75, { fill: C.cyan, radius: 0.1 });
    d.text(s, "Dossier médical patient (DMP)", { x: mx, y: y0 + 2.2, w: mw, h: 0.75, align: "center", valign: "middle", fontFace: F.title, fontSize: 16, color: C.white });
    d.rect(s, mx, y0 + 3.15, mw, 2.05, { fill: C.cloud, radius: 0.12 });
    d.text(s, "Zone de pilotage", { x: mx + 0.25, y: y0 + 3.28, w: 3, h: 0.36, fontFace: F.sub, fontSize: 13.5, color: C.navy });
    d.text(s, "Agenda et programmation · habilitation, gestion des accès et traçabilité · facturation · budget · ressources humaines · paramètres de tarification · comptabilité · trésorerie · paie · documents de référence · achats et moyens généraux · analyses médico-économique et médico-technique · maintenance · planning et disponibilités des médecins", { x: mx + 0.25, y: y0 + 3.7, w: mw - 0.5, h: 1.4, fontSize: 10.5, color: C.text });
    // Flux
    const gapL = zr.x + zr.w, gapR = mx + mw;
    d.line(s, gapL - 0.25, y0 + 1.95, mx, y0 + 1.95, { color: C.cyan, width: 1.75, end: "triangle" });
    flow(d, s, "HL7\nPN13", gapL + 0.04, y0 + 1.4, 2);
    d.line(s, gapL - 0.25, y0 + 4.2, mx, y0 + 4.2, { color: C.cyan, width: 1.75, end: "triangle" });
    flow(d, s, "HL7\nPN13", gapL + 0.04, y0 + 3.65, 2);
    d.line(s, gapR, y0 + 1.3, ze.x, y0 + 1.3, { color: C.cyan, width: 1.75, begin: "triangle", end: "triangle" });
    flow(d, s, "HL7\nPN13\nDICOM", gapR + 0.04, y0 + 0.58, 3);
    d.line(s, ze.x, y0 + 2.75, gapR, y0 + 2.75, { color: C.cyan, width: 1.75, end: "triangle" });
    flow(d, s, "HL7\nPN13", gapR + 0.04, y0 + 2.2, 2);
    d.line(s, ze.x, y0 + 4.25, gapR, y0 + 4.25, { color: C.cyan, width: 1.75, end: "triangle" });
    flow(d, s, "HL7", gapR + 0.04, y0 + 3.9, 1);
    // Légende
    d.rect(s, mx, 6.8, 0.36, 0.2, { fill: C.ice, line: C.blue, radius: 0.1 });
    d.text(s, "Modules complémentaires retenus", { x: mx + 0.45, y: 6.76, w: 3.5, h: 0.28, fontSize: 9.5, valign: "middle" });
  }

  // ---------- Zones de référence et d'échange ----------
  {
    const s = d.slide("tint", SEC, { title: "Des référentiels partagés, une zone d'échange ouverte", kicker: K, notes: "La zone de référence garantit une donnée unique et partagée sur les patients, les acteurs et les médicaments. La zone d'échange ouvre la plateforme vers l'extérieur : coordination, accès au dossier médical, aides à la prescription et au diagnostic, télémédecine, évacuation sanitaire et API." });
    const lw = 4.6;
    d.text(s, "Zone de référence", { x: MX, y: 1.5, w: lw, h: 0.4, fontFace: F.sub, fontSize: 15, color: C.navy });
    const refs = [
      ["TbUser", "Référentiel patients", "Gestion des données d'identité et des données administratives du patient."],
      ["TbIdBadge2", "Référentiel acteurs", "Acteurs de santé, personnes physiques (personnel médical et non médical) et structures."],
      ["TbPill", "Référentiel médicaments", "Enregistrement, modification, consultation et import des médicaments."],
    ];
    for (let i = 0; i < 3; i++) {
      const y = 2.05 + i * 1.55;
      d.card(s, MX, y, lw, 1.38, { fill: C.white, shadow: false });
      await d.tile(s, refs[i][0], MX + 0.25, y + 0.25, 0.55, { bg: C.blue });
      d.text(s, refs[i][1], { x: MX + 1.0, y: y + 0.2, w: lw - 1.2, h: 0.4, fontFace: F.sub, fontSize: 13.5, color: C.navy });
      d.text(s, refs[i][2], { x: MX + 1.0, y: y + 0.62, w: lw - 1.2, h: 0.7, fontSize: 11, color: C.text });
    }
    const rx = MX + lw + 0.5, rw = W - MX - rx;
    d.text(s, "Zone d'échange", { x: rx, y: 1.5, w: rw, h: 0.4, fontFace: F.sub, fontSize: 15, color: C.navy });
    const ex = [
      ["TbCalendarEvent", "Agenda et coordination", "Rendez-vous, planning médical"],
      ["TbFolder", "Accès au DMP", "Dossier médical patient"],
      ["TbMessageCircle", "Moteur de chat", "Échanges instantanés"],
      ["TbPill", "Interactions médicamenteuses", "Accès aux bases de données"],
      ["TbMessages", "Messagerie sécurisée", "Échanges entre professionnels"],
      ["TbBrain", "Aide au diagnostic", "Accès aux bases d'aide"],
      ["TbMicroscope", "Examens externalisés", "Service d'examens"],
      ["TbSend", "Télétransmission", "Transmission des données"],
      ["TbDeviceDesktop", "Télémédecine", "Soins à distance"],
      ["TbAmbulance", "Évacuation sanitaire", "Transport des patients"],
    ];
    const cw = (rw - 0.2) / 2, ch = 0.78;
    for (let i = 0; i < ex.length; i++) {
      const x = rx + (i % 2) * (cw + 0.2), y = 2.05 + Math.floor(i / 2) * (ch + 0.1);
      d.rect(s, x, y, cw, ch, { fill: C.white, radius: 0.1 });
      await d.round(s, ex[i][0], x + 0.17, y + 0.14, 0.5, { bg: C.cyan });
      d.text(s, ex[i][1], { x: x + 0.85, y: y + 0.1, w: cw - 1.0, h: 0.34, fontFace: F.sub, fontSize: 12, color: C.navy, valign: "middle" });
      d.text(s, ex[i][2], { x: x + 0.85, y: y + 0.43, w: cw - 1.0, h: 0.28, fontSize: 10.5, color: C.text, valign: "middle" });
    }
    d.pill(s, "API : ouverture de la plateforme vers les grossistes et les tiers santé", rx, 6.45, rw, 0.36, { fill: C.navy, color: C.white, size: 10.5 });
  }

  // ---------- Zone métier ----------
  {
    const s = d.slide("light", SEC, { title: "La zone métier : la production de soins", kicker: K, notes: "La zone métier regroupe les modules de production de soins. Chacun alimente le dossier médical patient ; les étiquettes indiquent le standard des flux décrits : PN13 pour l'hospitalisation et la pharmacie, HL7 pour le laboratoire, DICOM pour les explorations fonctionnelles. Réanimation, dialyse, buanderie et télésurveillance sont les modules complémentaires retenus." });
    const mods = [
      ["TbDoorEnter", "Admission"], ["TbStethoscope", "Consultation"], ["TbAmbulance", "Urgences"], ["TbHeartRateMonitor", "Bloc opératoire"],
      ["TbHeartbeat", "Réanimation", "", true], ["TbBuildingFactory2", "Médecine du travail"], ["TbBed", "Hospitalisation", "PN13"], ["TbMicroscope", "Laboratoire", "HL7"],
      ["TbDroplet", "Dialyse", "", true], ["TbScan", "Explorations fonctionnelles", "DICOM"], ["TbPill", "Pharmacie", "PN13"], ["TbToolsKitchen2", "Cuisine"],
      ["TbWash", "Buanderie", "", true], ["TbMessageCircle", "Moteur de chat"], ["TbDeviceWatchHeart", "Télésurveillance", "", true],
    ];
    const cols = 4, gx = 0.2, gy = 0.16, cw = (W - 2 * MX - (cols - 1) * gx) / cols, ch = 1.1, y0 = 1.5;
    for (let i = 0; i < mods.length; i++) {
      const [ic, t, std, isNew] = mods[i];
      const x = MX + (i % cols) * (cw + gx), y = y0 + Math.floor(i / cols) * (ch + gy);
      d.rect(s, x, y, cw, ch, { fill: isNew ? C.white : C.cloud, radius: 0.1, line: isNew ? C.blue : undefined, lineW: 1.25 });
      await d.tile(s, ic, x + 0.22, y + ch / 2 - 0.3, 0.6, { bg: isNew ? C.blue : C.white, fg: isNew ? C.white : C.blue, line: isNew ? undefined : C.line });
      d.text(s, t, { x: x + 1.0, y, w: cw - 1.2, h: ch, fontFace: F.sub, fontSize: 13, color: C.navy, valign: "middle" });
      if (std) d.pill(s, std, x + cw - 0.82, y + 0.1, 0.7, 0.26, { fill: C.navy, color: C.white, size: 8.5 });
    }
    const lx = MX + 3 * (cw + gx), ly = y0 + 3 * (ch + gy);
    d.rect(s, lx, ly, cw, ch, { fill: C.cyan, radius: 0.1 });
    d.text(s, "Chaque module alimente le dossier médical patient.", { x: lx + 0.25, y: ly, w: cw - 0.5, h: ch, fontFace: F.sub, fontSize: 12, color: C.white, valign: "middle" });
    d.rect(s, MX, 6.62, 0.36, 0.2, { fill: C.white, line: C.blue, radius: 0.1 });
    d.text(s, "Modules complémentaires retenus", { x: MX + 0.45, y: 6.58, w: 3.2, h: 0.28, fontSize: 9.5, valign: "middle" });
    d.pill(s, "HL7", MX + 3.7, 6.59, 0.6, 0.24, { fill: C.navy, color: C.white, size: 8 });
    d.text(s, "Standard du flux vers le dossier médical patient", { x: MX + 4.45, y: 6.58, w: 5, h: 0.28, fontSize: 9.5, valign: "middle" });
  }

  // ---------- Zone de pilotage ----------
  {
    const s = d.slide("tint", SEC, { title: "La zone de pilotage : gérer et décider", kicker: K, notes: "La zone de pilotage regroupe l'organisation (agenda, habilitations, documents de référence, planning des médecins), la gestion financière (facturation, budget, comptabilité, trésorerie, paie, achats, maintenance) et l'analyse médico-économique et médico-technique. À droite, le tableau de bord général du SIH iCARE." });
    const groups = [
      ["TbSettings", "Organisation", ["Agenda, programmation et coordination", "Habilitation, gestion des accès et traçabilité", "Documents de référence", "Planning et disponibilités des médecins"]],
      ["TbCoins", "Gestion financière", ["Facturation et paramètres de tarification", "Budget, comptabilité et trésorerie", "Paie et ressources humaines", "Achats, moyens généraux et maintenance"]],
      ["TbChartBar", "Analyse", ["Pilotage médico-économique", "Pilotage médico-technique"]],
    ];
    let y = 1.5;
    const lw = 5.3;
    for (const [ic, t, list] of groups) {
      const h = list.length > 2 ? 1.62 : 1.2;
      d.card(s, MX, y, lw, h, { fill: C.white, shadow: false });
      await d.tile(s, ic, MX + 0.22, y + 0.2, 0.46, { bg: C.blue });
      d.text(s, t, { x: MX + 0.85, y: y + 0.2, w: 3, h: 0.46, fontFace: F.sub, fontSize: 13.5, color: C.navy, valign: "middle" });
      d.text(s, list.join(" · "), { x: MX + 0.85, y: y + 0.72, w: lw - 1.05, h: h - 0.8, fontSize: 11, color: C.text });
      y += h + 0.2;
    }
    const sx = 6.55, sw = W - MX - sx, img = d.L.dashboard, iw = sw - 0.36, ih = iw / img.ratio, sy = 1.85;
    d.rect(s, sx, sy, sw, ih + 0.4, { fill: C.navy, radius: 0.12, shadow: true });
    s.addImage({ path: img.path, x: sx + 0.18, y: sy + 0.2, w: iw, h: ih, altText: "Tableau de bord général du SIH iCARE" });
    d.rect(s, sx - 0.15, sy + ih + 0.4, sw + 0.3, 0.16, { fill: "C3CCD5", radius: 0.06 });
    d.text(s, "Tableau de bord général du SIH iCARE", { x: sx, y: sy + ih + 0.75, w: sw, h: 0.35, align: "center", fontSize: 11, italic: true, color: C.text });
  }

  // ---------- Domaines complémentaires ----------
  {
    const s = d.slide("light", SEC, { title: "Des domaines fonctionnels au-delà du cœur hospitalier", kicker: K, notes: "Au-delà du cœur hospitalier, le périmètre fonctionnel couvre la médecine du travail, la téléconsultation et le télésoin, la prévention et des fonctions de support transverse. La maternité et la gestion de la visite médicale sportive sont également répertoriées. L'évacuation sanitaire et le service de nursing sont présentés avec les nouveaux services." });
    const dom = [
      ["TbBuildingFactory2", "Médecine du travail", "Dossier individuel de santé au travail, visites d'embauche, de reprise et périodiques, convocations, accidents du travail et maladies professionnelles, enquêtes par questionnaire."],
      ["TbDeviceDesktop", "Téléconsultation et télésoin", "Identification des professionnels et des patients, prise de rendez-vous, vidéotransmission, compte rendu et prescription, paiement et facturation."],
      ["TbVaccine", "Prévention", "Plans opérationnels, stratégies et activités planifiées, bilan et clôture des activités."],
      ["TbArrowsExchange", "Support transverse", "Base de données des interactions médicamenteuses et interconnexion entre hôpitaux et partenaires."],
    ];
    const gx = 0.3, cw = (W - 2 * MX - 3.6 - gx) / 2, ch = 2.35;
    for (let i = 0; i < 4; i++) {
      const x = MX + (i % 2) * (cw + gx), y = 1.55 + Math.floor(i / 2) * (ch + 0.3);
      d.card(s, x, y, cw, ch, { fill: C.cloud, shadow: false });
      await d.round(s, dom[i][0], x + 0.3, y + 0.3, 0.62, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, dom[i][1], { x: x + 1.1, y: y + 0.3, w: cw - 1.3, h: 0.62, fontFace: F.sub, fontSize: 14.5, color: C.navy, valign: "middle" });
      d.text(s, dom[i][2], { x: x + 0.3, y: y + 1.1, w: cw - 0.6, h: 1.15, fontSize: 11.5, color: C.text });
    }
    const px = W - MX - 3.3;
    d.rect(s, px, 1.55, 3.3, 2 * ch + 0.3, { fill: C.navy, radius: 0.12 });
    d.text(s, "ÉGALEMENT RÉPERTORIÉES", { x: px + 0.35, y: 1.9, w: 2.6, h: 0.3, fontFace: F.sub, fontSize: 9.5, color: C.sky, charSpacing: 2 });
    const extra = [["TbBabyCarriage", "Maternité"], ["TbRun", "Gestion de la visite médicale sportive"]];
    for (let i = 0; i < extra.length; i++) {
      const y = 2.45 + i * 1.15;
      await d.round(s, extra[i][0], px + 0.35, y, 0.6, { bg: C.navy3, fg: C.sky });
      d.text(s, extra[i][1], { x: px + 1.1, y, w: 1.95, h: 0.9, fontFace: F.sub, fontSize: 13, color: C.white, valign: "top" });
    }
    d.text(s, "L'évacuation sanitaire et le service de nursing sont présentés avec les nouveaux services.", { x: px + 0.35, y: 5.0, w: 2.6, h: 1.0, fontSize: 10.5, italic: true, color: C.onDark });
  }

  // ---------- Application mobile : services ----------
  {
    const s = d.slide("tint", SEC, { title: "L'application mobile ICARE : les services au patient", kicker: K, notes: "L'application mobile met à la disposition du patient trois familles de services : le suivi de sa santé, l'accès aux soins, et la gestion de son dossier, de ses paiements et de ses échanges. Le téléphone est une maquette conceptuelle. L'état d'avancement de chaque fonction est présenté sur la diapositive suivante." });
    const px = W / 2 - 1.3, py = 1.45, pw = 2.6, ph = 5.05;
    await phone(d, s, px, py, pw, ph);
    d.text(s, "Maquette conceptuelle", { x: px, y: py + ph + 0.05, w: pw, h: 0.28, align: "center", fontSize: 9.5, italic: true, color: C.mute });
    const groups = [
      { t: "Suivi de santé", ic: "TbHeartbeat", x: MX, y: 1.5, items: ["Suivi de la femme enceinte", "Suivi des maladies chroniques", "Prise de médicaments", "Prise de constantes", "Carnet de vaccination"] },
      { t: "Accès aux soins", ic: "TbMapPin", x: W - MX - 4.1, y: 1.5, items: ["Prise de rendez-vous", "Localisation des établissements de santé", "Accès aux pharmacies de garde", "Accès au transport médical", "Médecins : planning et disponibilités"] },
      { t: "Dossier, paiement et échanges", ic: "TbFolder", x: W - MX - 4.1, y: 4.7, items: ["Gestion du DMP : historique des consultations et autorisations", "Paiement du prestataire", "Chat client"] },
    ];
    for (const g of groups) {
      const w = 4.1, h = g.items.length * 0.42 + 0.85;
      d.card(s, g.x, g.y, w, h, { fill: C.white, shadow: false });
      await d.tile(s, g.ic, g.x + 0.25, g.y + 0.22, 0.45, { bg: C.cyan });
      d.text(s, g.t, { x: g.x + 0.85, y: g.y + 0.22, w: w - 1.0, h: 0.45, fontFace: F.sub, fontSize: 13.5, color: C.navy, valign: "middle" });
      d.bullets(s, g.items, g.x + 0.3, g.y + 0.82, w - 0.5, { rh: 0.42, size: 11, gap: 0 });
      const left = g.x < px;
      d.line(s, left ? g.x + w : g.x, g.y + h / 2, left ? px - 0.05 : px + pw + 0.05, Math.min(Math.max(g.y + h / 2, py + 0.6), py + ph - 0.6), { color: C.sky, width: 1.5, end: "oval" });
    }
    // Bloc pied gauche : rappel du lien avec la plateforme
    d.rect(s, MX, 4.7, 4.1, 1.8, { fill: C.navy, radius: 0.1 });
    d.text(s, "Une application reliée au SIH", { x: MX + 0.3, y: 4.9, w: 3.5, h: 0.4, fontFace: F.sub, fontSize: 13.5, color: C.white });
    d.text(s, "Les consultations et ordonnances peuvent être saisies ou importées depuis le dossier médical du serveur.", { x: MX + 0.3, y: 5.35, w: 3.5, h: 1.0, fontSize: 11, color: C.onDark });
  }

  // ---------- Application mobile : état d'avancement ----------
  {
    const s = d.slide("light", SEC, { title: "L'application mobile : un déploiement par étapes", kicker: K, notes: "État d'avancement des fonctions de l'application mobile. Disponibles : la prise de rendez-vous, la file d'attente, les notifications de rendez-vous, l'historique des consultations et ordonnances, la disponibilité du personnel médical. En cours : la gestion du compte utilisateur. Non disponibles : les autres fonctions listées. La gestion des publicités et la visualisation des messages de prévention n'ont pas de statut renseigné." });
    const cols = [
      { k: "ok", x: MX, w: 3.65, items: ["Prise de rendez-vous chez un prestataire : enregistrer, modifier, supprimer", "File d'attente visible par le patient", "Notification des rendez-vous", "Historique des consultations et ordonnances", "Disponibilité du personnel médical"] },
      { k: "wip", x: MX + 3.85, w: 2.75, items: ["Inscription et renseignement du suivi médical", "Connexion au compte", "Modification et suppression du compte"] },
      { k: "todo", x: MX + 6.8, w: W - 2 * MX - 6.8, items: ["Liste des centres de santé", "Pharmacies de garde", "Disponibilité des médicaments en pharmacie", "Cartographie des pharmacies et comparateur de prix", "Prises de médicaments et notifications", "Prises de constantes avec graphiques", "Suivi diabétique et obstétrique", "Carnet de vaccination", "Résultats d'examens", "Paiement mobile et historique", "SMS et courriel avec les médecins et prestataires", "Suivi de la consommation de la famille et de l'assuré", "Groupes de chat sur les maladies rares", "Moteur de chat et support", "Portefeuille de paiement des soins"] },
    ];
    const y0 = 1.5, h = 4.75;
    for (const c of cols) {
      const st = STATUS[c.k];
      d.rect(s, c.x, y0, c.w, h, { fill: c.k === "todo" ? C.white : C.cloud, radius: 0.12, line: c.k === "todo" ? C.mute : undefined, dash: c.k === "todo" ? "dash" : undefined });
      d.status(s, c.k, c.x + 0.25, y0 + 0.25, 1.75, 0.34, 10.5);
      d.text(s, String(c.items.length), { x: c.x + c.w - 0.9, y: y0 + 0.18, w: 0.65, h: 0.48, align: "right", fontFace: F.num, bold: true, fontSize: 20, color: c.k === "todo" ? C.mute : st.fill, valign: "middle" });
      if (c.k === "todo") {
        const half = Math.ceil(c.items.length / 2), sw = (c.w - 0.5) / 2;
        d.bullets(s, c.items.slice(0, half), c.x + 0.25, y0 + 0.85, sw - 0.1, { size: 10, gap: 0.08, dot: C.mute, hollow: true });
        d.bullets(s, c.items.slice(half), c.x + 0.25 + sw + 0.1, y0 + 0.85, sw - 0.1, { size: 10, gap: 0.08, dot: C.mute, hollow: true });
      } else {
        d.bullets(s, c.items, c.x + 0.25, y0 + 0.85, c.w - 0.45, { size: 11, gap: 0.16, dot: st.fill });
      }
    }
    d.rect(s, MX, 6.4, W - 2 * MX, 0.42, { fill: C.cloud, radius: 0.08 });
    d.text(s, "Statut non renseigné : gestion des publicités et visualisation des messages de prévention santé.", { x: MX + 0.25, y: 6.4, w: W - 2 * MX - 0.5, h: 0.42, fontSize: 10.5, color: C.text, valign: "middle" });
  }

  // ---------- Marketplace Ambulance ----------
  {
    const s = d.slide("tint", SEC, { title: "Marketplace Ambulance : relier les cliniques et les patients", kicker: `${K} · Nouveau service`, notes: "Nouveau service en projet. D'un côté, les cliniques qui disposent d'ambulances les référencent sur la plateforme et proposent leur disponibilité. De l'autre, le patient sollicite une ambulance auprès d'une clinique partenaire. Le service s'appuie sur les fonctions décrites dans le domaine évacuation sanitaire : localisation des véhicules proches, affichage du coût de la prestation, vérification de la disponibilité d'accueil du centre." });
    d.status(s, "project", W - MX - 1.5, 0.22, 1.5, 0.3, 9.5);
    const y0 = 1.6, h = 3.4, sw = 3.9;
    // Côté cliniques
    d.card(s, MX, y0, sw, h, { fill: C.white, shadow: false, line: C.line });
    await d.tile(s, "TbBuildingHospital", MX + 0.3, y0 + 0.3, 0.6, { bg: C.blue });
    d.text(s, "MISE À DISPOSITION", { x: MX + 1.1, y: y0 + 0.3, w: 2.6, h: 0.26, fontFace: F.sub, fontSize: 9, color: C.blue, charSpacing: 1.5 });
    d.text(s, "Les cliniques partenaires", { x: MX + 1.1, y: y0 + 0.56, w: 2.7, h: 0.4, fontFace: F.sub, fontSize: 14, color: C.navy });
    d.bullets(s, ["Référencent leurs ambulances sur la plateforme", "Proposent la disponibilité de leurs véhicules"], MX + 0.3, y0 + 1.35, sw - 0.5, { size: 12, gap: 0.22 });
    // Côté patient
    const rx = W - MX - sw;
    d.card(s, rx, y0, sw, h, { fill: C.white, shadow: false, line: C.line });
    await d.tile(s, "TbUser", rx + 0.3, y0 + 0.3, 0.6, { bg: C.cyan });
    d.text(s, "DEMANDE", { x: rx + 1.1, y: y0 + 0.3, w: 2.6, h: 0.26, fontFace: F.sub, fontSize: 9, color: C.cyan, charSpacing: 1.5 });
    d.text(s, "Le patient", { x: rx + 1.1, y: y0 + 0.56, w: 2.7, h: 0.4, fontFace: F.sub, fontSize: 14, color: C.navy });
    d.bullets(s, ["Sollicite une ambulance auprès d'une clinique partenaire", "Depuis la plateforme ICARE"], rx + 0.3, y0 + 1.35, sw - 0.5, { size: 12, gap: 0.22 });
    // Centre
    const cx = W / 2;
    d.circle(s, cx - 1.2, y0 + h / 2 - 1.2, 2.4, { fill: C.navy, shadow: true });
    await d.icon(s, "TbAmbulance", cx - 0.4, y0 + h / 2 - 0.75, 0.8, C.cyan);
    d.text(s, "Marketplace\nAmbulance", { x: cx - 1.1, y: y0 + h / 2 + 0.1, w: 2.2, h: 0.65, align: "center", fontFace: F.sub, fontSize: 13, color: C.white });
    d.line(s, MX + sw + 0.1, y0 + h / 2, cx - 1.25, y0 + h / 2, { color: C.blue, width: 2, end: "triangle", dash: "dash" });
    d.line(s, rx - 0.1, y0 + h / 2, cx + 1.25, y0 + h / 2, { color: C.cyan, width: 2, end: "triangle", dash: "dash" });
    d.text(s, "Offre", { x: MX + sw + 0.1, y: y0 + h / 2 - 0.42, w: cx - 1.25 - MX - sw - 0.1, h: 0.3, align: "center", fontSize: 9.5, color: C.blue, fontFace: F.sub });
    d.text(s, "Demande", { x: cx + 1.25, y: y0 + h / 2 - 0.42, w: rx - 0.1 - cx - 1.25, h: 0.3, align: "center", fontSize: 9.5, color: C.cyan, fontFace: F.sub });
    // Appui fonctionnel
    d.rect(s, MX, 5.3, W - 2 * MX, 1.35, { fill: C.white, radius: 0.1 });
    d.text(s, "APPUI SUR LE DOMAINE ÉVACUATION SANITAIRE", { x: MX + 0.3, y: 5.45, w: 6, h: 0.28, fontFace: F.sub, fontSize: 9.5, color: C.blue, charSpacing: 1.5 });
    ["Localisation des véhicules proches", "Affichage du coût de la prestation", "Localisation du patient et des centres conventionnés", "Vérification de la disponibilité d'accueil du centre"].forEach((t, i) => {
      const x = MX + 0.3 + (i % 2) * 6.0, y = 5.85 + Math.floor(i / 2) * 0.36;
      d.circle(s, x, y + 0.1, 0.1, { fill: C.cyan });
      d.text(s, t, { x: x + 0.24, y, w: 5.6, h: 0.3, fontSize: 11, valign: "middle" });
    });
  }

  // ---------- Marketplace Add-on ----------
  {
    const s = d.slide("light", SEC, { title: "Marketplace Add-on : ouvrir la plateforme aux développeurs", kicker: `${K} · Nouveau service`, notes: "Nouveau service en projet : un espace destiné aux développeurs indépendants. Un développeur crée un module complémentaire et le soumet aux administrateurs de la plateforme. Le module est évalué et validé, puis proposé sur la marketplace. Les clients intéressés peuvent l'acquérir, et les revenus sont partagés entre le développeur et la plateforme." });
    d.status(s, "project", W - MX - 1.5, 0.22, 1.5, 0.3, 9.5);
    const steps = [
      ["TbCode", "Création", "Un développeur indépendant crée un module complémentaire."],
      ["TbUpload", "Soumission", "Il soumet son module aux administrateurs de la plateforme."],
      ["TbClipboardCheck", "Évaluation et validation", "Le module est évalué puis validé."],
      ["TbBuildingStore", "Publication", "Après validation, il est proposé sur la marketplace."],
      ["TbShoppingCart", "Acquisition", "Les clients intéressés peuvent l'acquérir."],
      ["TbArrowsSplit", "Partage des revenus", "Les revenus sont partagés entre le développeur et la plateforme."],
    ];
    const n = 6, gx = 0.18, cw = (W - 2 * MX - (n - 1) * gx) / n, y0 = 2.0, ly = y0 + 0.45;
    d.line(s, MX + cw / 2, ly, W - MX - cw / 2, ly, { color: C.ice, width: 3 });
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx), cx = x + cw / 2, last = i === n - 1;
      await d.round(s, steps[i][0], cx - 0.45, ly - 0.45, 0.9, { bg: last ? C.cyan : C.white, fg: last ? C.white : C.blue, line: last ? C.cyan : C.ice, lineW: 2.5 });
      d.text(s, `0${i + 1}`, { x, y: y0 + 1.1, w: cw, h: 0.35, align: "center", fontFace: F.num, bold: true, fontSize: 14, color: C.cyan });
      d.card(s, x, y0 + 1.55, cw, 2.35, { fill: last ? C.navy : C.cloud, shadow: false });
      d.text(s, steps[i][1], { x: x + 0.2, y: y0 + 1.72, w: cw - 0.4, h: 0.65, fontFace: F.sub, fontSize: 13, color: last ? C.white : C.navy, align: "center", valign: "middle" });
      d.text(s, steps[i][2], { x: x + 0.2, y: y0 + 2.45, w: cw - 0.4, h: 1.35, fontSize: 11, color: last ? C.onDark : C.text, align: "center" });
    }
    // Acteurs
    d.rect(s, MX, 6.1, W - 2 * MX, 0.6, { fill: C.mist, radius: 0.1 });
    d.text(s, "Trois acteurs : le développeur indépendant, les administrateurs de la plateforme, les clients d'ICARE.", { x: MX + 0.3, y: 6.1, w: W - 2 * MX - 0.6, h: 0.6, fontFace: F.sub, fontSize: 12, color: C.blue, valign: "middle" });
  }

  // ---------- Service Nursing ----------
  {
    const s = d.slide("dark", SEC, { title: "Service Nursing : accompagner les patients de la sous-région", kicker: `${K} · Nouveau service`, notes: "Nouveau service en projet : accompagner les patients, notamment ceux des pays de la sous-région, qui souhaitent accéder à des soins spécialisés. Le service peut comprendre l'orientation médicale, la mise en relation avec les établissements, l'organisation des rendez-vous, l'accompagnement du déplacement, l'hébergement, le suivi du séjour et l'organisation du retour. Ces prestations ne sont pas encore opérationnelles." });
    d.pill(s, STATUS.project.label, W - MX - 1.5, 0.22, 1.5, 0.3, { fill: C.navy, color: C.sky, line: C.sky, dash: "dash", size: 9.5 });
    d.text(s, "Pour les patients, notamment des pays de la sous-région, qui souhaitent accéder à des soins spécialisés. Le service peut comprendre :", { x: MX, y: 1.45, w: 8.5, h: 0.7, fontSize: 13.5, color: C.onDark });
    const steps = [
      ["TbStethoscope", "Orientation médicale"], ["TbBuildingHospital", "Mise en relation avec les établissements"], ["TbCalendarEvent", "Organisation des rendez-vous"],
      ["TbPlane", "Accompagnement du déplacement"], ["TbBed", "Hébergement"], ["TbHeartHandshake", "Suivi du séjour"], ["TbHome", "Organisation du retour"],
    ];
    const n = 7, gx = 0.14, cw = (W - 2 * MX - (n - 1) * gx) / n, y0 = 2.6, h = 3.4;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx);
      d.rect(s, x, y0 + (i % 2) * 0.35, cw, h - 0.35, { fill: C.navy2, radius: 0.12, line: C.navy3 });
      await d.round(s, steps[i][0], x + cw / 2 - 0.42, y0 + (i % 2) * 0.35 + 0.35, 0.84, { bg: i === 0 || i === n - 1 ? C.cyan : C.navy3, fg: C.white });
      d.text(s, `0${i + 1}`, { x, y: y0 + (i % 2) * 0.35 + 1.35, w: cw, h: 0.35, align: "center", fontFace: F.num, bold: true, fontSize: 13, color: C.sky });
      d.text(s, steps[i][1], { x: x + 0.06, y: y0 + (i % 2) * 0.35 + 1.75, w: cw - 0.12, h: 1.0, align: "center", fontFace: F.sub, fontSize: 11, color: C.white });
      if (i < n - 1) d.line(s, x + cw, y0 + (i % 2) * 0.35 + 0.77, x + cw + gx, y0 + ((i + 1) % 2) * 0.35 + 0.77, { color: C.sky, width: 1.25 });
    }
    d.text(s, "Un accompagnement de bout en bout, de l'orientation médicale à l'organisation du retour.", { x: MX, y: 6.3, w: 10, h: 0.4, fontFace: F.sub, fontSize: 12.5, color: C.sky });
  }
};
