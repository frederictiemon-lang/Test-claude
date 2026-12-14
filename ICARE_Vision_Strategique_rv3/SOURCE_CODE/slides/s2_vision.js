// Partie II : vision, mission et objectifs stratégiques (diapositives 7 à 11).
const { C, F, W, MX } = require("../lib/ds");
const { africaFeatures, projectCountries, UEMOA, CEMAC, FR_NAMES } = require("../lib/map");
const { drawCountries } = require("./common");

module.exports = async (d) => {
  const SEC = "II. Vision, mission et objectifs";
  const K = "Partie II · Vision et mission";
  const all = africaFeatures();

  // ---------- 7. Vision ----------
  {
    const s = d.slide("dark", SEC, { kicker: K, notes: "La vision : être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC, à partir de la Côte d'Ivoire. La carte représente une ambition de développement, pas une implantation existante." });
    const box = { x: 7.45, y: 0.9, w: 5.3, h: 5.75 };
    const countries = projectCountries(all, box);
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.orange, line: C.navy } :
      UEMOA.includes(n) ? { fill: C.cyan, line: C.navy } : CEMAC.includes(n) ? { fill: "5FA8E0", line: C.navy } : { fill: "1C4A74", line: C.navy });
    const ci = countries.find((c) => c.name === "Côte d'Ivoire");
    d.circle(s, ci.cx - 0.32, ci.cy - 0.32, 0.64, { line: C.orange, lineW: 2 });
    d.circle(s, ci.cx - 0.55, ci.cy - 0.55, 1.1, { line: C.orange, lineW: 1, dash: "dash" });
    d.text(s, "NOTRE VISION", { x: MX, y: 0.95, w: 4, h: 0.3, fontSize: 11, bold: true, color: C.orange, charSpacing: 3 });
    d.text(s, "« Être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC. »", { x: MX, y: 1.35, w: 6.4, h: 2.0, fontFace: F.head, fontSize: 24, bold: true, color: C.white });
    d.text(s, "Une ambition affirmée au niveau national, sous-régional et africain, et une contribution à la réussite du projet e-santé de Côte d'Ivoire.", { x: MX, y: 3.55, w: 6.0, h: 0.8, fontSize: 14, color: "C9DDEB" });
    d.text(s, "AMBITION DE DÉVELOPPEMENT", { x: MX, y: 4.75, w: 5, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    [[C.orange, "Côte d'Ivoire : point d'ancrage du projet"], [C.cyan, "Zone UEMOA"], ["5FA8E0", "Zone CEMAC"]].forEach(([color, label], i) => {
      d.rect(s, MX, 5.15 + i * 0.42 + 0.06, 0.26, 0.26, { fill: color, radius: 0.05 });
      d.text(s, label, { x: MX + 0.4, y: 5.15 + i * 0.42, w: 4.2, h: 0.38, fontSize: 12.5, color: "D6E6F2", valign: "middle" });
    });
  }

  // ---------- 8. Mission ----------
  {
    const s = d.slide("light", SEC, { title: "La mission d'ICARE", kicker: K, notes: "La mission : améliorer la prise en charge des patients et favoriser leur mobilité en Afrique. Quatre axes la déclinent : l'interopérabilité entre acteurs de santé, un accès plus transparent aux soins, la veille et le pilotage de la performance, et la promotion de l'entrepreneuriat des jeunes. Ce quatrième axe a été ajouté lors de la revue ; son contenu reste à préciser." });
    // Bandeau de mission
    d.rect(s, MX, 1.45, W - 2 * MX, 0.95, { fill: C.navy, radius: 0.12, shadow: true });
    await d.tile(s, "TbHeartbeat", MX + 0.3, 1.63, 0.6, { bg: C.orange });
    d.text(s, "Améliorer la prise en charge des patients et favoriser leur mobilité en Afrique.", { x: MX + 1.15, y: 1.45, w: W - 2 * MX - 1.4, h: 0.95, valign: "middle", fontFace: F.head, fontSize: 19, bold: true, color: C.white });
    const axes = [
      ["TbArrowsExchange", "Interopérabilité entre les acteurs de santé", ["Promouvoir l'interopérabilité des systèmes de santé", "Un écosystème qui communique dans tout l'environnement médical", "Des bases synchronisées avec une base de données centrale"]],
      ["TbHeartHandshake", "Accès transparent aux soins", ["Rapprocher les praticiens des populations", "Réduire les déplacements du patient", "Réduire l'asymétrie d'information"]],
      ["TbChartLine", "Veille et pilotage de la performance", ["Effectuer une veille épidémiologique", "Utiliser les données collectées à des fins statistiques", "Évaluer les indicateurs de performance des mutuelles, cliniques et hôpitaux"]],
      ["TbBulb", "Promouvoir l'entrepreneuriat des jeunes", null],
    ];
    const gx = 0.25, cw = (W - 2 * MX - 3 * gx) / 4, y = 2.62, h = 3.45;
    for (let i = 0; i < 4; i++) {
      const x = MX + i * (cw + gx), a = axes[i], dk = i === 1, open = !a[2];
      d.card(s, x, y, cw, h, { fill: dk ? C.navy : open ? C.cloud : C.white, line: dk ? undefined : open ? C.blueLine : C.line, shadow: !open });
      if (open) d.rect(s, x, y, cw, h, { radius: 0.12, line: C.blueLine, dash: "dash" });
      await d.round(s, a[0], x + 0.3, y + 0.3, 0.72, { bg: open ? C.blue : C.cyan, line: dk ? C.navy : C.white, lineW: 3 });
      d.text(s, a[1], { x: x + 1.12, y: y + 0.27, w: cw - 1.3, h: 0.78, valign: "middle", fontFace: F.head, fontSize: 14, bold: true, color: dk ? C.white : C.navy });
      if (a[2]) d.bullets(s, a[2], x + 0.3, y + 1.25, cw - 0.5, { size: 11.5, gap: 0.12, color: dk ? "D6E6F2" : C.slate });
      else d.text(s, "Axe ajouté lors de la revue du 14 décembre. Contenu à préciser par le porteur du projet.", { x: x + 0.3, y: y + 1.3, w: cw - 0.6, h: 0.9, fontSize: 12, italic: true, color: C.slate });
    }
    d.rect(s, MX, 6.25, W - 2 * MX, 0.55, { fill: C.mist, radius: 0.1 });
    d.text(s, "Relier patients, acteurs de santé et acteurs de soutien autour d'une même plateforme", { x: MX, y: 6.25, w: W - 2 * MX, h: 0.55, align: "center", valign: "middle", fontFace: F.head, fontSize: 14, bold: true, color: C.blue });
  }

  // ---------- 9. Sept objectifs ----------
  {
    const s = d.slide("tint", SEC, { title: "Sept objectifs stratégiques", kicker: K, notes: "Sept objectifs : améliorer la qualité des soins, faciliter la mobilité des patients, développer la prévention en santé, favoriser la détection épidémiologique, améliorer et partager les protocoles de soins, devenir une solution de référence, et accompagner le pilotage de la performance des cliniques et des hôpitaux. Le septième objectif a été ajouté lors de la revue du 14 décembre." });
    const goals = [
      ["TbStethoscope", "Améliorer la qualité des soins", "Grâce à un système d'information sanitaire efficace."],
      ["TbDeviceMobile", "Faciliter la mobilité des patients", "Réduire les déplacements des usagers grâce à l'application mobile."],
      ["TbVaccine", "Développer la prévention en santé", "Campagnes de prévention, conseils santé, suivi des maladies chroniques."],
      ["TbActivity", "Favoriser la détection épidémiologique", "Veille épidémiologique et exploitation statistique des données."],
      ["TbBooks", "Améliorer et partager les protocoles de soins", "Identifier et partager les meilleurs protocoles médicaux entre praticiens."],
      ["TbTargetArrow", "Devenir une solution de référence", "En zone UEMOA et CEMAC, en contribuant au projet e-santé de Côte d'Ivoire."],
      ["TbChartBar", "Accompagner le pilotage de la performance des cliniques et des hôpitaux", "Une assistance au pilotage destinée aux managers des établissements."],
    ];
    const cx = W / 2, cy = 3.5, R = 1.62;
    d.circle(s, cx - R, cy - R, 2 * R, { line: C.cyanSoft, lineW: 2 });
    d.circle(s, cx - 0.95, cy - 0.95, 1.9, { fill: C.navy, shadow: true });
    d.text(s, "7", { x: cx - 1, y: cy - 0.75, w: 2, h: 0.8, align: "center", fontFace: F.head, fontSize: 44, bold: true, color: C.cyan });
    d.text(s, "objectifs stratégiques", { x: cx - 0.85, y: cy + 0.08, w: 1.7, h: 0.5, align: "center", fontSize: 12, color: C.white });
    const angles = [-145, 180, 145, -35, 0, 35, 90];
    const bw = 3.75, bh = 1.3;
    for (let i = 0; i < 7; i++) {
      const a = angles[i] * Math.PI / 180, nx = cx + R * Math.cos(a), ny = cy + R * Math.sin(a);
      let bx, by, bww = bw;
      if (i < 6) { const left = i < 3; bx = left ? MX : W - MX - bw; by = 1.5 + (i % 3) * (bh + 0.2); d.line(s, nx, ny, left ? bx + bw : bx, by + bh / 2, { color: C.cyanSoft, width: 1.5 }); }
      else { bww = 4.5; bx = cx - bww / 2; by = 5.6; d.line(s, nx, ny, nx, by, { color: C.orange, width: 1.5 }); }
      const last = i === 6;
      d.card(s, bx, by, bww, bh, { fill: C.white, line: last ? C.orange : undefined, lineW: 1.25, shadow: { blur: 6, opacity: 0.08 } });
      d.text(s, `0${i + 1}`, { x: bx + 0.2, y: by + 0.17, w: 0.5, h: 0.4, fontFace: F.head, fontSize: 18, bold: true, color: last ? C.orange : C.cyan });
      d.text(s, goals[i][1], { x: bx + 0.72, y: by + 0.12, w: bww - 0.88, h: 0.52, fontFace: F.head, fontSize: last ? 12 : 13.5, bold: true, color: C.navy, valign: "middle" });
      d.text(s, goals[i][2], { x: bx + 0.72, y: by + 0.7, w: bww - 0.88, h: 0.5, fontSize: 11, color: C.slate });
      await d.round(s, goals[i][0], nx - 0.34, ny - 0.34, 0.68, { bg: last ? C.orange : i % 2 ? C.blue : C.cyan, line: C.cloud, lineW: 3 });
    }
  }

  // ---------- 10. Principes ----------
  {
    const s = d.slide("light", SEC, { title: "Les principes directeurs de la plateforme", kicker: K, notes: "Cinq principes guident la conception d'ICARE : interopérabilité, paramétrage, centralité du patient, ouverture des échanges et adaptation à chaque structure de santé. La plateforme peut être déployée sur le site du client ou en ligne." });
    const pr = [
      ["TbArrowsExchange", "Interopérabilité", "Des flux HL7, DICOM et PN13 entre les zones de la plateforme : un écosystème qui communique dans tout l'environnement médical."],
      ["TbAdjustments", "Paramétrage", "Référentiels, règles de gestion et circuits de validation configurés lors de la mise en production chez chaque client."],
      ["TbUser", "Centralité du patient", "Le dossier médical patient au cœur de l'architecture ; un même patient ne peut pas avoir plusieurs dossiers."],
      ["TbApi", "Ouverture des échanges", "Des API vers les grossistes et les tiers santé ; des bases spécifiques synchronisées avec la base centrale."],
      ["TbBuildingCommunity", "Adaptation aux structures", "Du cabinet à la polyclinique : un SIH web multi tenant et une facturation selon le niveau et le nombre de lits."],
    ];
    const n = 5, gx = 0.25, cw = (W - 2 * MX - (n - 1) * gx) / n;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx), hi = i === 2;
      const y = hi ? 1.75 : 2.0, h = hi ? 4.0 : 3.75;
      d.card(s, x, y, cw, h, { fill: hi ? C.navy : C.cloud, shadow: hi });
      await d.round(s, pr[i][0], x + cw / 2 - 0.48, y - 0.3, 0.96, { bg: hi ? C.orange : C.cyan, line: C.white, lineW: 4 });
      d.text(s, pr[i][1], { x: x + 0.2, y: y + 0.85, w: cw - 0.4, h: 0.62, align: "center", fontFace: F.head, fontSize: 15.5, bold: true, color: hi ? C.white : C.navy, valign: "middle" });
      d.text(s, pr[i][2], { x: x + 0.25, y: y + 1.6, w: cw - 0.5, h: 2.0, fontSize: 12.5, color: hi ? "D6E6F2" : C.slate });
    }
    // Deux modes de déploiement
    const by = 6.0, bw = 7.6, bx = (W - bw) / 2;
    d.rect(s, bx, by, bw, 0.72, { fill: C.mist, radius: 0.12 });
    d.text(s, "DEUX MODES DE DÉPLOIEMENT", { x: bx + 0.3, y: by, w: 2.6, h: 0.72, valign: "middle", fontSize: 10.5, bold: true, color: C.blue, charSpacing: 1.5 });
    await d.tile(s, "TbServer", bx + 3.05, by + 0.15, 0.42, { bg: C.white, fg: C.blue, line: C.line });
    d.text(s, "Sur le site du client", { x: bx + 3.58, y: by, w: 1.8, h: 0.72, valign: "middle", fontSize: 13, bold: true, color: C.navy });
    await d.tile(s, "TbCloud", bx + 5.4, by + 0.15, 0.42, { bg: C.white, fg: C.blue, line: C.line });
    d.text(s, "En ligne", { x: bx + 5.93, y: by, w: 1.5, h: 0.72, valign: "middle", fontSize: 13, bold: true, color: C.navy });
  }

  // ---------- 11. Positionnement ----------
  {
    const s = d.slide("tint", SEC, { title: "Positionnement géographique et institutionnel", kicker: K, notes: "Un marché d'abord national, avec une internationalisation envisagée vers l'UEMOA et la CEMAC. Sur le plan institutionnel : labellisation publique, hébergement de données de santé, promotion de l'interopérabilité et conception d'un référentiel de certification sous-régional. La carte montre les zones visées, pas des implantations." });
    const box = { x: MX, y: 1.45, w: 6.6, h: 5.3 };
    const target = all.filter((f) => UEMOA.includes(f.properties.name) || CEMAC.includes(f.properties.name));
    const countries = projectCountries(all, box, { fitFeatures: target, tol: 0.008, clip: true });
    d.rect(s, box.x, box.y, box.w, box.h, { fill: "DCEEF8", radius: 0.12 });
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.orange, line: C.white, lineW: 0.75 } :
      UEMOA.includes(n) ? { fill: C.cyan, line: C.white, lineW: 0.75 } : CEMAC.includes(n) ? { fill: C.blue, line: C.white, lineW: 0.75 } : { fill: "F3F7FA", line: "BFD3E1", lineW: 0.5 });
    const off = { "Togo": [0, 0.25], "Benin": [0.1, 0.05], "Guinea-Bissau": [0.2, 0.16], "Eq. Guinea": [-0.35, 0.05], "Senegal": [-0.05, -0.05], "Gabon": [-0.05, 0.05], "Congo": [0.12, -0.12], "Côte d'Ivoire": [0, 0.05] };
    for (const c of countries) {
      if (!FR_NAMES[c.name]) continue;
      const [ox, oy] = off[c.name] || [0, 0];
      const small = ["Togo", "Benin", "Guinea-Bissau", "Eq. Guinea"].includes(c.name);
      d.text(s, FR_NAMES[c.name], { x: c.cx + ox - 0.7, y: c.cy + oy - 0.13, w: 1.4, h: 0.26, align: "center", valign: "middle", fontSize: small ? 8 : 9.5, bold: true, color: small ? C.navy : C.white });
    }
    d.rect(s, box.x + 0.2, box.y + box.h - 1.2, 2.6, 1.0, { fill: C.white, radius: 0.08, transparency: 5 });
    [[C.orange, "Côte d'Ivoire"], [C.cyan, "UEMOA"], [C.blue, "CEMAC"]].forEach(([col, lab], i) => {
      d.rect(s, box.x + 0.35, box.y + box.h - 1.08 + i * 0.29, 0.2, 0.2, { fill: col, radius: 0.04 });
      d.text(s, lab, { x: box.x + 0.65, y: box.y + box.h - 1.12 + i * 0.29, w: 2, h: 0.28, fontSize: 10.5, color: C.ink, valign: "middle" });
    });
    const x = 7.75, w = W - MX - x;
    d.text(s, "Une ambition par cercles successifs", { x, y: 1.5, w, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const steps = [["National", "Marché privé ivoirien d'abord, puis marché public avec l'État de Côte d'Ivoire."], ["Sous-régional", "Zones UEMOA et CEMAC ; conception d'un référentiel de certification sous-régional."], ["Africain", "Être un acteur de référence de la politique de santé numérique."]];
    d.line(s, x + 0.775, 2.45, x + 0.775, 4.3, { color: C.line, width: 1.5, dash: "dash" });
    steps.forEach(([t, b], i) => {
      const yy = 2.05 + i * 0.95;
      d.pill(s, t, x, yy + 0.215, 1.55, 0.42, { fill: [C.orange, C.cyan, C.blue][i], color: C.white, bold: true, size: 11.5 });
      d.text(s, b, { x: x + 1.75, y: yy, w: w - 1.75, h: 0.85, fontSize: 12, color: C.slate, valign: "middle" });
    });
    d.text(s, "Positionnement institutionnel visé", { x, y: 5.0, w, h: 0.35, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const inst = [["TbCertificate", "Labellisation publique"], ["TbCloudLock", "Hébergeur de données de santé"], ["TbArrowsExchange", "Promotion de l'interopérabilité"], ["TbMap2", "Référentiel sous-régional"]];
    for (let i = 0; i < 4; i++) {
      const xx = x + (i % 2) * (w / 2), yy = 5.45 + Math.floor(i / 2) * 0.6;
      await d.tile(s, inst[i][0], xx, yy, 0.42, { bg: C.white, fg: C.blue, line: C.line });
      d.text(s, inst[i][1], { x: xx + 0.55, y: yy, w: w / 2 - 0.6, h: 0.42, fontSize: 11.5, color: C.ink, valign: "middle" });
    }
  }
};
