// Partie II : vision, mission et objectifs stratégiques (diapositives 9 à 13).
const { C, F, W, MX } = require("../lib/ds");
const { africaFeatures, projectCountries, UEMOA, CEMAC, FR_NAMES } = require("../lib/map");

function drawCountries(d, s, countries, style) {
  for (const c of countries) {
    const st = style(c.name);
    s.addShape(d.pres.shapes.CUSTOM_GEOMETRY, {
      x: c.x, y: c.y, w: c.w, h: c.h, points: c.points,
      fill: { color: st.fill, transparency: st.transparency ?? 0 },
      line: { color: st.line, width: st.lineW ?? 0.5 },
      objectName: `Pays : ${c.name}`,
    });
  }
}

function legend(d, s, items, x, y, dark) {
  items.forEach(([color, label], i) => {
    d.rect(s, x, y + i * 0.42 + 0.06, 0.26, 0.26, { fill: color, radius: 0.05 });
    d.text(s, label, { x: x + 0.4, y: y + i * 0.42, w: 4.2, h: 0.38, fontSize: 12.5, color: dark ? "D6E6F2" : C.ink, valign: "middle" });
  });
}

module.exports = async (d) => {
  const SEC = "II. Vision, mission et objectifs";
  const K = "Partie II · Vision et mission";
  const all = africaFeatures();

  // ---------- 9. Vision stratégique ----------
  {
    const s = d.slide("dark", SEC, { title: "Devenir la référence de la santé numérique", kicker: K, notes: "La vision : être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC, à partir de la Côte d'Ivoire. La carte représente une ambition de développement, pas une implantation existante." });
    const box = { x: 7.45, y: 1.35, w: 5.3, h: 5.45 };
    const countries = projectCountries(all, box);
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.orange, line: C.navy } :
      UEMOA.includes(n) ? { fill: C.cyan, line: C.navy } : CEMAC.includes(n) ? { fill: "5FA8E0", line: C.navy } : { fill: "1C4A74", line: C.navy });
    const ci = countries.find((c) => c.name === "Côte d'Ivoire");
    d.circle(s, ci.cx - 0.32, ci.cy - 0.32, 0.64, { line: C.orange, lineW: 2 });
    d.circle(s, ci.cx - 0.55, ci.cy - 0.55, 1.1, { line: C.orange, lineW: 1, dash: "dash" });
    d.text(s, "« Être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC. »", { x: MX, y: 1.6, w: 6.2, h: 1.7, fontFace: F.head, fontSize: 21, bold: true, color: C.white });
    d.text(s, "Une ambition affirmée au niveau national, sous-régional et africain, et une contribution à la réussite du projet e-santé de Côte d'Ivoire.", { x: MX, y: 3.45, w: 6.0, h: 0.9, fontSize: 14, color: "C9DDEB" });
    d.text(s, "AMBITION DE DÉVELOPPEMENT", { x: MX, y: 4.65, w: 5, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    legend(d, s, [[C.orange, "Côte d'Ivoire : point d'ancrage du projet"], [C.cyan, "Zone UEMOA"], ["5FA8E0", "Zone CEMAC"]], MX, 5.05, true);
  }

  // ---------- 10. Mission ----------
  {
    const s = d.slide("light", SEC, { title: "La mission d'ICARE", kicker: K, notes: "Trois piliers : l'interopérabilité entre acteurs de santé, un accès plus transparent aux soins, et la veille épidémiologique appuyée sur les données collectées." });
    const pillars = [
      ["TbArrowsExchange", "Interopérabilité entre les acteurs de santé", ["Promouvoir l'interopérabilité des systèmes de santé", "Un écosystème qui communique dans tout l'environnement médical", "Des bases synchronisées avec une base de données centrale"]],
      ["TbHeartHandshake", "Accès transparent aux soins", ["Rapprocher les praticiens des populations", "Réduire la mobilité du patient", "Réduire l'asymétrie d'information"]],
      ["TbActivity", "Veille épidémiologique", ["Effectuer une veille épidémiologique", "Utiliser les données collectées à des fins statistiques", "Évaluer les indicateurs de performance des mutuelles et des hôpitaux"]],
    ];
    const cw = 3.7, gx = 0.45, x0 = (W - 3 * cw - 2 * gx) / 2, y = 1.55, h = 4.45;
    for (let i = 0; i < 3; i++) {
      const x = x0 + i * (cw + gx);
      d.card(s, x, y, cw, h, { fill: i === 1 ? C.navy : C.white, line: i === 1 ? undefined : C.line });
      const dk = i === 1;
      await d.round(s, pillars[i][0], x + cw / 2 - 0.55, y + 0.35, 1.1, { bg: C.cyan, line: dk ? C.navy : C.white, lineW: 3 });
      d.text(s, pillars[i][1], { x: x + 0.3, y: y + 1.6, w: cw - 0.6, h: 0.75, align: "center", fontFace: F.head, fontSize: 17, bold: true, color: dk ? C.white : C.navy, valign: "middle" });
      pillars[i][2].forEach((t, j) => {
        const yy = y + 2.5 + j * 0.62;
        d.circle(s, x + 0.35, yy + 0.12, 0.13, { fill: C.cyan });
        d.text(s, t, { x: x + 0.62, y: yy, w: cw - 0.95, h: 0.58, fontSize: 12.5, color: dk ? "D6E6F2" : C.slate });
      });
    }
    d.rect(s, x0 - 0.25, y + h + 0.2, 3 * cw + 2 * gx + 0.5, 0.62, { fill: C.mist, radius: 0.1 });
    d.text(s, "Relier patients, acteurs de santé et acteurs de soutien autour d'une même plateforme", { x: x0 - 0.25, y: y + h + 0.2, w: 3 * cw + 2 * gx + 0.5, h: 0.62, align: "center", valign: "middle", fontFace: F.head, fontSize: 14, bold: true, color: C.blue });
  }

  // ---------- 11. Objectifs stratégiques ----------
  {
    const s = d.slide("tint", SEC, { title: "Six objectifs stratégiques", kicker: K, notes: "Six objectifs : qualité des soins, mobilité des patients, prévention, détection épidémiologique, partage des protocoles de soins, et position de solution de référence." });
    const goals = [
      ["TbStethoscope", "Améliorer la qualité des soins", "Grâce à un système d'information sanitaire efficace."],
      ["TbDeviceMobile", "Faciliter la mobilité des patients", "Réduire les déplacements des usagers grâce à l'application mobile."],
      ["TbVaccine", "Développer la prévention santé", "Campagnes de prévention, conseils santé, suivi des maladies chroniques."],
      ["TbActivity", "Favoriser la détection épidémiologique", "Veille épidémiologique et exploitation statistique des données."],
      ["TbBooks", "Améliorer et partager les protocoles de soins", "Identifier et partager les meilleurs protocoles médicaux entre praticiens."],
      ["TbTargetArrow", "Devenir une solution de référence", "En zone UEMOA et CEMAC, en contribuant au projet e-santé de Côte d'Ivoire."],
    ];
    const cx = W / 2, cy = 4.15, R = 1.95;
    d.circle(s, cx - R, cy - R, 2 * R, { line: C.cyanSoft, lineW: 2 });
    d.circle(s, cx - 1.05, cy - 1.05, 2.1, { fill: C.navy, shadow: true });
    d.text(s, "6", { x: cx - 1, y: cy - 0.78, w: 2, h: 0.8, align: "center", fontFace: F.head, fontSize: 44, bold: true, color: C.cyan });
    d.text(s, "objectifs stratégiques", { x: cx - 0.9, y: cy + 0.05, w: 1.8, h: 0.55, align: "center", fontSize: 12.5, color: C.white });
    const angles = [-145, 180, 145, -35, 0, 35];
    const bw = 3.75, bh = 1.32;
    for (let i = 0; i < 6; i++) {
      const a = angles[i] * Math.PI / 180, nx = cx + R * Math.cos(a), ny = cy + R * Math.sin(a);
      const left = i < 3, row = i % 3;
      const bx = left ? MX : W - MX - bw, by = 1.55 + row * (bh + 0.32);
      d.line(s, nx, ny, left ? bx + bw : bx, by + bh / 2, { color: C.cyanSoft, width: 1.5 });
      d.card(s, bx, by, bw, bh, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      d.text(s, `0${i + 1}`, { x: bx + 0.25, y: by + 0.2, w: 0.6, h: 0.4, fontFace: F.head, fontSize: 18, bold: true, color: C.cyan });
      d.text(s, goals[i][1], { x: bx + 0.85, y: by + 0.18, w: bw - 1.05, h: 0.5, fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy, valign: "middle" });
      d.text(s, goals[i][2], { x: bx + 0.85, y: by + 0.7, w: bw - 1.05, h: 0.55, fontSize: 11.5, color: C.slate });
      await d.round(s, goals[i][0], nx - 0.36, ny - 0.36, 0.72, { bg: i % 2 ? C.blue : C.cyan, line: C.cloud, lineW: 3 });
    }
  }

  // ---------- 12. Principes directeurs ----------
  {
    const s = d.slide("light", SEC, { title: "Les principes directeurs de la plateforme", kicker: K, notes: "Cinq principes guident la conception d'ICARE : interopérabilité, paramétrage, centralité du patient, ouverture des échanges et adaptation à chaque structure de santé." });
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
      const y = hi ? 1.75 : 2.05, h = hi ? 4.85 : 4.55;
      d.card(s, x, y, cw, h, { fill: hi ? C.navy : C.cloud, shadow: hi });
      await d.round(s, pr[i][0], x + cw / 2 - 0.5, y - 0.3, 1.0, { bg: hi ? C.orange : C.cyan, line: C.white, lineW: 4 });
      d.text(s, pr[i][1], { x: x + 0.2, y: y + 0.95, w: cw - 0.4, h: 0.65, align: "center", fontFace: F.head, fontSize: 15.5, bold: true, color: hi ? C.white : C.navy, valign: "middle" });
      d.text(s, pr[i][2], { x: x + 0.25, y: y + 1.75, w: cw - 0.5, h: 2.5, fontSize: 12.5, color: hi ? "D6E6F2" : C.slate });
    }
  }

  // ---------- 13. Positionnement géographique et institutionnel ----------
  {
    const s = d.slide("tint", SEC, { title: "Positionnement géographique et institutionnel", kicker: K, notes: "Un marché d'abord national, avec une internationalisation envisagée vers l'UEMOA et la CEMAC. Sur le plan institutionnel : certification ANS, référentiel de certification sous-régional, labellisation publique et hébergement de données de santé. La carte montre les zones visées, pas des implantations." });
    const box = { x: MX, y: 1.45, w: 6.6, h: 5.3 };
    const target = all.filter((f) => UEMOA.includes(f.properties.name) || CEMAC.includes(f.properties.name));
    const countries = projectCountries(all, box, { fitFeatures: target, tol: 0.008, clip: true });
    d.rect(s, box.x, box.y, box.w, box.h, { fill: "DCEEF8", radius: 0.12 });
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.orange, line: C.white, lineW: 0.75 } :
      UEMOA.includes(n) ? { fill: C.cyan, line: C.white, lineW: 0.75 } : CEMAC.includes(n) ? { fill: C.blue, line: C.white, lineW: 0.75 } : { fill: "F3F7FA", line: "BFD3E1", lineW: 0.5 });
    const off = { "Togo": [0, 0.25], "Benin": [0.1, 0.05], "Guinea-Bissau": [-0.25, 0.12], "Eq. Guinea": [-0.35, 0.05], "Senegal": [-0.05, -0.05], "Gabon": [-0.05, 0.05], "Congo": [0.12, -0.12], "Côte d'Ivoire": [0, 0.05] };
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
    // Colonne de droite
    const x = 7.75, w = W - MX - x;
    d.text(s, "Une ambition par cercles successifs", { x, y: 1.5, w, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const steps = [["National", "Marché privé ivoirien d'abord, puis marché public avec l'État de Côte d'Ivoire."], ["Sous-régional", "Zones UEMOA et CEMAC ; conception d'un référentiel de certification sous-régional."], ["Africain", "Être un acteur de référence de la politique de santé numérique."]];
    steps.forEach(([t, b], i) => {
      const yy = 2.05 + i * 0.95;
      d.pill(s, t, x, yy + 0.215, 1.55, 0.42, { fill: [C.orange, C.cyan, C.blue][i], color: C.white, bold: true, size: 11.5 });
      d.text(s, b, { x: x + 1.75, y: yy, w: w - 1.75, h: 0.85, fontSize: 12, color: C.slate, valign: "middle" });
    });
    d.text(s, "Positionnement institutionnel visé", { x, y: 5.0, w, h: 0.35, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const inst = [["TbShieldCheck", "Certification ANS"], ["TbCertificate", "Labellisation publique"], ["TbCloudLock", "Hébergeur de données de santé"], ["TbArrowsExchange", "Promotion de l'interopérabilité"]];
    for (let i = 0; i < 4; i++) {
      const xx = x + (i % 2) * (w / 2), yy = 5.45 + Math.floor(i / 2) * 0.6;
      await d.tile(s, inst[i][0], xx, yy, 0.42, { bg: C.white, fg: C.blue, line: C.line });
      d.text(s, inst[i][1], { x: xx + 0.55, y: yy, w: w / 2 - 0.6, h: 0.42, fontSize: 11.5, color: C.ink, valign: "middle" });
    }
  }
};
