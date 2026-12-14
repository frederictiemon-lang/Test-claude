// Partie II : vision, mission et objectifs stratégiques.
const { C, F, W, MX } = require("../lib/ds");
const { africaFeatures, projectCountries, UEMOA, CEMAC, FR_NAMES } = require("../lib/map");
const { divider, drawCountries } = require("./common");

module.exports = async (d) => {
  const SEC = "II. Vision, mission et objectifs";
  const K = "Partie II · Vision et mission";
  const all = africaFeatures();

  divider(d, SEC, "02", "Vision, mission et objectifs stratégiques",
    "Une ambition sous-régionale, une mission centrée sur le patient et sept objectifs pour la mettre en œuvre.",
    ["Vision", "Mission et axes de contribution", "Sept objectifs stratégiques", "Principes directeurs", "Développement géographique"],
    "Deuxième partie : ce que le projet veut devenir, ce qu'il cherche à accomplir et selon quels principes.");

  // ---------- Vision ----------
  {
    const s = d.slide("dark", SEC, { title: "Une vision : devenir la référence de la santé numérique", kicker: K, notes: "La vision : être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC, à partir de la Côte d'Ivoire. La carte représente une ambition de développement, pas une implantation existante." });
    const box = { x: 7.3, y: 1.45, w: 5.4, h: 5.3 };
    const countries = projectCountries(all, box);
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.cyan, line: C.navy } :
      UEMOA.includes(n) ? { fill: C.blue, line: C.navy } : CEMAC.includes(n) ? { fill: "4E8DBF", line: C.navy } : { fill: C.navy2, line: C.navy });
    const ci = countries.find((c) => c.name === "Côte d'Ivoire");
    d.circle(s, ci.cx - 0.3, ci.cy - 0.3, 0.6, { line: C.white, lineW: 1.75 });
    d.circle(s, ci.cx - 0.55, ci.cy - 0.55, 1.1, { line: C.sky, lineW: 1, dash: "dash" });
    d.text(s, "«", { x: MX - 0.05, y: 1.2, w: 1, h: 0.9, fontFace: F.title, fontSize: 60, color: C.cyan });
    d.text(s, "Être l'acteur de référence en santé numérique et en interopérabilité des systèmes d'information de santé en zone UEMOA et CEMAC.", { x: MX, y: 2.2, w: 6.2, h: 2.0, fontFace: F.title, fontSize: 23, color: C.white, lineSpacingMultiple: 1.0 });
    d.text(s, "Une ambition affirmée aux niveaux national, sous-régional et africain, et une contribution à la réussite du projet e-santé de Côte d'Ivoire.", { x: MX, y: 4.35, w: 6.0, h: 0.85, fontSize: 13.5, color: C.onDark });
    [[C.cyan, "Côte d'Ivoire : point d'ancrage du projet"], [C.blue, "Zone UEMOA"], ["4E8DBF", "Zone CEMAC"]].forEach(([col, lab], i) => {
      d.rect(s, MX, 5.55 + i * 0.4 + 0.05, 0.24, 0.24, { fill: col, radius: 0.05 });
      d.text(s, lab, { x: MX + 0.4, y: 5.55 + i * 0.4, w: 4.5, h: 0.34, fontSize: 12, color: C.onDark, valign: "middle" });
    });
  }

  // ---------- Mission et axes de contribution ----------
  {
    const s = d.slide("light", SEC, { title: "Une mission centrée sur le patient, quatre axes de contribution", kicker: K, notes: "La mission centrale d'ICARE : améliorer la prise en charge médicale des patients et favoriser leur mobilité en Afrique. La plateforme y contribue selon quatre axes : l'interopérabilité des acteurs de santé, l'amélioration de l'accès et de la continuité des soins, le pilotage de la performance des établissements de santé, et la promotion de l'entrepreneuriat des jeunes." });
    d.rect(s, MX, 1.55, W - 2 * MX, 1.05, { fill: C.navy, radius: 0.12 });
    d.text(s, "MISSION", { x: MX + 0.45, y: 1.55, w: 1.6, h: 1.05, fontFace: F.sub, fontSize: 11, color: C.sky, charSpacing: 3, valign: "middle" });
    d.text(s, "Améliorer la prise en charge médicale des patients et favoriser leur mobilité en Afrique.", { x: MX + 2.0, y: 1.55, w: W - 2 * MX - 2.4, h: 1.05, fontFace: F.title, fontSize: 20, color: C.white, valign: "middle" });
    const axes = [
      ["TbArrowsExchange", "Interopérabilité des acteurs de santé", ["Promouvoir l'interopérabilité des systèmes de santé", "Un écosystème qui communique dans tout l'environnement médical", "Des bases synchronisées avec une base centrale"]],
      ["TbHeartHandshake", "Accès et continuité des soins", ["Rapprocher les praticiens des populations", "Réduire les déplacements du patient", "Réduire l'asymétrie d'information"]],
      ["TbChartHistogram", "Pilotage de la performance des établissements", ["Piloter la performance des cliniques", "Évaluer les indicateurs de performance des mutuelles et des hôpitaux", "Exploiter les données à des fins statistiques et de veille épidémiologique"]],
      ["TbBulb", "Entrepreneuriat des jeunes", ["Promouvoir l'entrepreneuriat des jeunes"]],
    ];
    const n = 4, gx = 0.25, cw = (W - 2 * MX - (n - 1) * gx) / n, y = 2.85, h = 3.85;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx);
      d.card(s, x, y, cw, h, { fill: C.cloud, shadow: false });
      await d.tile(s, axes[i][0], x + 0.3, y + 0.3, 0.6, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, `0${i + 1}`, { x: x + cw - 0.9, y: y + 0.3, w: 0.6, h: 0.6, fontFace: F.num, bold: true, fontSize: 18, color: C.line, align: "right", valign: "middle" });
      d.text(s, axes[i][1], { x: x + 0.3, y: y + 1.05, w: cw - 0.6, h: 0.75, fontFace: F.sub, fontSize: 14, color: C.navy, valign: "top" });
      d.bullets(s, axes[i][2], x + 0.3, y + 1.85, cw - 0.5, { size: 10.5, gap: 0.12 });
    }
  }

  // ---------- Sept objectifs ----------
  {
    const s = d.slide("tint", SEC, { title: "Sept objectifs stratégiques", kicker: K, notes: "Sept objectifs, formulés comme des actions : améliorer la qualité des soins, faciliter la mobilité des patients, développer la prévention, favoriser la détection épidémiologique, améliorer et partager les protocoles de soins, devenir une solution de référence, et assister les managers des cliniques et des hôpitaux dans le pilotage de la performance." });
    const goals = [
      ["TbStethoscope", "Améliorer la qualité des soins", "Grâce à un système d'information sanitaire efficace."],
      ["TbDeviceMobile", "Faciliter la mobilité des patients", "Réduire les déplacements des usagers grâce à l'application mobile."],
      ["TbVaccine", "Développer la prévention santé", "Campagnes de prévention, conseils santé, suivi des maladies chroniques."],
      ["TbActivity", "Favoriser la détection épidémiologique", "Veille épidémiologique et exploitation statistique des données."],
      ["TbBooks", "Améliorer et partager les protocoles de soins", "Identifier et partager les meilleurs protocoles médicaux entre praticiens."],
      ["TbTargetArrow", "Devenir une solution de référence", "En zone UEMOA et CEMAC, en contribuant au projet e-santé de Côte d'Ivoire."],
      ["TbPresentationAnalytics", "Assister le pilotage de la performance", "Accompagner les managers des cliniques et des hôpitaux dans le pilotage de leur performance."],
    ];
    // Colonne d'accroche
    d.rect(s, MX, 1.55, 3.35, 5.1, { fill: C.navy, radius: 0.12 });
    d.text(s, "7", { x: MX + 0.4, y: 1.8, w: 2, h: 1.6, fontFace: F.num, bold: true, fontSize: 96, color: C.cyan });
    d.text(s, "objectifs pour traduire la mission en résultats concrets pour les patients, les praticiens et les établissements.", { x: MX + 0.4, y: 3.55, w: 2.6, h: 1.9, fontFace: F.sub, fontSize: 14, color: C.white });
    // Liste des objectifs
    const x0 = MX + 3.65, w = W - MX - x0, rh = 0.73;
    for (let i = 0; i < 7; i++) {
      const y = 1.55 + i * rh;
      d.rect(s, x0, y, w, rh - 0.1, { fill: C.white, radius: 0.08 });
      d.text(s, `0${i + 1}`, { x: x0 + 0.2, y, w: 0.6, h: rh - 0.1, fontFace: F.num, bold: true, fontSize: 16, color: C.cyan, valign: "middle" });
      await d.icon(s, goals[i][0], x0 + 0.85, y + (rh - 0.1) / 2 - 0.17, 0.34, C.blue);
      d.text(s, goals[i][1], { x: x0 + 1.4, y, w: 3.9, h: rh - 0.1, fontFace: F.sub, fontSize: 13, color: C.navy, valign: "middle" });
      d.text(s, goals[i][2], { x: x0 + 5.35, y, w: w - 5.55, h: rh - 0.1, fontSize: 11, color: C.text, valign: "middle" });
    }
  }

  // ---------- Principes directeurs ----------
  {
    const s = d.slide("light", SEC, { title: "Cinq principes directeurs guident la conception", kicker: K, notes: "Cinq principes guident la conception d'ICARE : l'interopérabilité, le paramétrage, la centralité du patient, l'ouverture des échanges et l'adaptation à chaque structure de santé. La solution peut être déployée sur le site du client ou en ligne." });
    const pr = [
      ["TbArrowsExchange", "Interopérabilité", "Des flux HL7, DICOM et PN13 entre les zones de la plateforme : un écosystème qui communique dans tout l'environnement médical."],
      ["TbAdjustments", "Paramétrage", "Référentiels, règles de gestion et circuits de validation configurés lors de la mise en production chez chaque client."],
      ["TbUser", "Centralité du patient", "Le dossier médical patient au cœur de l'architecture ; un même patient ne peut pas avoir plusieurs dossiers."],
      ["TbApi", "Ouverture des échanges", "Des API vers les grossistes et les tiers santé ; des bases spécifiques synchronisées avec la base centrale."],
      ["TbBuildingCommunity", "Adaptation aux structures", "Du cabinet à la polyclinique : un SIH web multi tenant et une facturation selon le niveau et le nombre de lits."],
    ];
    const n = 5, gx = 0.22, cw = (W - 2 * MX - (n - 1) * gx) / n;
    for (let i = 0; i < n; i++) {
      const x = MX + i * (cw + gx), hi = i === 2, y = 1.95, h = 3.85;
      d.card(s, x, y, cw, h, { fill: hi ? C.navy : C.cloud, shadow: false });
      await d.round(s, pr[i][0], x + 0.3, y - 0.35, 0.8, { bg: hi ? C.cyan : C.white, fg: hi ? C.white : C.blue, line: hi ? C.white : C.ice, lineW: 2.5 });
      d.text(s, pr[i][1], { x: x + 0.3, y: y + 0.65, w: cw - 0.5, h: 0.65, fontFace: F.sub, fontSize: 14.5, color: hi ? C.white : C.navy, valign: "middle" });
      d.text(s, pr[i][2], { x: x + 0.3, y: y + 1.4, w: cw - 0.55, h: 2.3, fontSize: 11.5, color: hi ? C.onDark : C.text });
    }
    d.rect(s, MX, 6.05, W - 2 * MX, 0.6, { fill: C.mist, radius: 0.1 });
    await d.icon(s, "TbCloudComputing", MX + 0.3, 6.18, 0.34, C.blue);
    d.text(s, "Deux modes de déploiement : sur le site du client ou en ligne.", { x: MX + 0.8, y: 6.05, w: 9, h: 0.6, fontFace: F.sub, fontSize: 13, color: C.blue, valign: "middle" });
  }

  // ---------- Développement géographique ----------
  {
    const s = d.slide("tint", SEC, { title: "Une stratégie de développement par cercles successifs", kicker: K, notes: "Le développement est pensé par cercles : d'abord le marché privé ivoirien, puis le marché public avec l'État de Côte d'Ivoire ; ensuite les zones UEMOA et CEMAC, avec la conception d'un référentiel de certification sous-régional ; enfin, à l'échelle africaine, l'ambition d'être un acteur de référence de la politique de santé numérique. La carte montre des zones visées, pas des implantations." });
    const box = { x: MX, y: 1.5, w: 6.5, h: 5.15 };
    const target = all.filter((f) => UEMOA.includes(f.properties.name) || CEMAC.includes(f.properties.name));
    const countries = projectCountries(all, box, { fitFeatures: target, tol: 0.008, clip: true });
    d.rect(s, box.x, box.y, box.w, box.h, { fill: C.ice, radius: 0.12 });
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.navy, line: C.white, lineW: 0.75 } :
      UEMOA.includes(n) ? { fill: C.cyan, line: C.white, lineW: 0.75 } : CEMAC.includes(n) ? { fill: C.blue, line: C.white, lineW: 0.75 } : { fill: C.cloud, line: "BFD3E1", lineW: 0.5 });
    const off = { "Togo": [0, 0.25], "Benin": [0.1, 0.05], "Guinea-Bissau": [-0.25, 0.12], "Eq. Guinea": [-0.35, 0.05], "Senegal": [-0.05, -0.05], "Gabon": [-0.05, 0.05], "Congo": [0.12, -0.12], "Côte d'Ivoire": [0, 0.05] };
    for (const c of countries) {
      if (!FR_NAMES[c.name]) continue;
      const [ox, oy] = off[c.name] || [0, 0];
      const small = ["Togo", "Benin", "Guinea-Bissau", "Eq. Guinea"].includes(c.name);
      d.text(s, FR_NAMES[c.name], { x: c.cx + ox - 0.7, y: c.cy + oy - 0.13, w: 1.4, h: 0.26, align: "center", valign: "middle", fontFace: F.sub, fontSize: small ? 7.5 : 9, color: small ? C.navy : C.white });
    }
    // Cercles
    const x = 7.6, w = W - MX - x;
    const steps = [
      ["1", "National", "Le marché privé ivoirien d'abord, puis le marché public avec l'État de Côte d'Ivoire.", C.navy],
      ["2", "Sous-régional", "Les zones UEMOA et CEMAC, avec la conception d'un référentiel de certification sous-régional.", C.cyan],
      ["3", "Africain", "Être un acteur de référence de la politique de santé numérique.", C.blue],
    ];
    steps.forEach(([n, t, b, col], i) => {
      const y = 1.6 + i * 1.6;
      d.card(s, x, y, w, 1.4, { fill: C.white, shadow: false });
      d.circle(s, x + 0.3, y + 0.35, 0.7, { fill: col });
      d.text(s, n, { x: x + 0.3, y: y + 0.35, w: 0.7, h: 0.7, align: "center", valign: "middle", fontFace: F.num, bold: true, fontSize: 18, color: C.white });
      d.text(s, t, { x: x + 1.25, y: y + 0.2, w: w - 1.45, h: 0.4, fontFace: F.sub, fontSize: 15, color: C.navy });
      d.text(s, b, { x: x + 1.25, y: y + 0.62, w: w - 1.45, h: 0.7, fontSize: 11.5, color: C.text });
    });
  }
};
