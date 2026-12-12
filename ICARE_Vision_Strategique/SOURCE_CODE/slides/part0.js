// Partie 0 : couverture, sommaire, ICARE en un coup d'œil.
const { C, F, W, H, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "Introduction et cadrage";

  // ---------- 1. Couverture ----------
  {
    const s = d.slide("full", SEC, { notes: "Couverture. ICARE : plateforme de santé numérique portée par LukeHealthTech, bâtie autour d'un système d'information hospitalier, avec l'ambition de relier patients, acteurs de santé et acteurs de soutien." });
    const px = 7.35;
    d.rect(s, px, 0, W - px, H, { fill: C.navy });
    d.circle(s, px + 3.6, -1.6, 4.6, { fill: C.navy2, transparency: 20 });
    d.circle(s, px - 1.2, 5.3, 3.2, { fill: C.cyan, transparency: 88 });
    // Constellation de l'écosystème
    const cx = px + (W - px) / 2, cy = 3.7, R = 2.35;
    d.circle(s, cx - R, cy - R, 2 * R, { line: "3E78A6", lineW: 1, dash: "dash" });
    d.circle(s, cx - 1.35, cy - 1.35, 2.7, { line: "2C6390", lineW: 1 });
    const nodes = [
      ["TbUser", "Patients"], ["TbBuildingHospital", "Établissements"], ["TbMicroscope", "Laboratoires"], ["TbPill", "Pharmacies"],
      ["TbAmbulance", "Urgences"], ["TbHeartHandshake", "Mutuelles"], ["TbDeviceMobile", "Mobile"], ["TbDatabase", "Données"],
    ];
    const nd = 0.66;
    const pos = nodes.map((_, i) => { const a = (-90 + i * 45) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    pos.forEach(([x, y]) => d.line(s, cx, cy, x, y, { color: "3E78A6", width: 1 }));
    for (let i = 0; i < nodes.length; i++) {
      const [x, y] = pos[i];
      await d.round(s, nodes[i][0], x - nd / 2, y - nd / 2, nd, { bg: i % 2 ? C.blue : C.cyan, pad: 0.23, line: C.navy, lineW: 3 });
      const below = y >= cy - 0.1;
      d.text(s, nodes[i][1], { x: x - 0.9, y: below ? y + nd / 2 + 0.05 : y - nd / 2 - 0.3, w: 1.8, h: 0.25, fontSize: 10.5, color: "BFD8EA", align: "center" });
    }
    d.circle(s, cx - 0.78, cy - 0.78, 1.56, { fill: C.white, shadow: { blur: 18, opacity: 0.35 } });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.52, y: cy - 0.52, w: 1.04, h: 1.04 });
    // Bloc titre
    d.logo(s, "icare", MX + 0.1, 0.75, 1.75);
    d.text(s, "PROJET ICARE", { x: MX + 0.1, y: 2.95, w: 6, h: 0.3, fontSize: 12, bold: true, color: C.cyan, charSpacing: 4 });
    d.text(s, "Vision stratégique de la santé numérique", { x: MX + 0.1, y: 3.3, w: 6.3, h: 1.45, fontFace: F.head, fontSize: 36, bold: true, color: C.navy, valign: "top" });
    d.text(s, "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique.", { x: MX + 0.1, y: 4.85, w: 6.0, h: 0.75, fontSize: 17, color: C.slate });
    d.text(s, "UNE INITIATIVE PORTÉE PAR", { x: MX + 0.1, y: 6.35, w: 3, h: 0.22, fontSize: 9, bold: true, color: C.mute, charSpacing: 2 });
    d.logo(s, "luke", MX + 0.1, 6.65, 0.3);
  }

  // ---------- 2. Sommaire ----------
  {
    const s = d.slide("light", SEC, { title: "Sommaire", kicker: "Parcours de lecture", notes: "Six parties : de la genèse du projet à ses perspectives, en passant par l'écosystème, la plateforme et le modèle économique." });
    const parts = [
      ["01", "Genèse et présentation du projet", "TbFlag", "Diapositives 4 à 8"],
      ["02", "Vision, mission et objectifs stratégiques", "TbTarget", "Diapositives 9 à 13"],
      ["03", "Écosystème de santé et interopérabilité", "TbTopologyStar3", "Diapositives 14 à 20"],
      ["04", "Plateforme ICARE et solutions fonctionnelles", "TbLayoutDashboard", "Diapositives 21 à 30"],
      ["05", "Modèle économique et positionnement", "TbChartPie", "Diapositives 31 à 34"],
      ["06", "Perspectives et prochaines étapes", "TbRocket", "Diapositive 35 et annexes"],
    ];
    const cw = 3.85, ch = 2.45, gx = (W - 2 * MX - 3 * cw) / 2, y0 = 1.65, gy = 0.35;
    for (let i = 0; i < 6; i++) {
      const x = MX + (i % 3) * (cw + gx), y = y0 + Math.floor(i / 3) * (ch + gy);
      const dark = i === 0;
      d.card(s, x, y, cw, ch, { fill: dark ? C.navy : C.white, line: dark ? undefined : C.line });
      d.text(s, parts[i][0], { x: x + 0.35, y: y + 0.3, w: 1.4, h: 0.7, fontFace: F.head, fontSize: 38, bold: true, color: dark ? C.cyan : C.cyan });
      await d.tile(s, parts[i][2], x + cw - 0.95, y + 0.35, 0.6, { bg: dark ? C.cyan : C.mist, fg: dark ? C.white : C.blue });
      d.text(s, parts[i][1], { x: x + 0.35, y: y + 1.12, w: cw - 0.7, h: 0.75, fontFace: F.head, fontSize: 16, bold: true, color: dark ? C.white : C.navy });
      d.text(s, parts[i][3], { x: x + 0.35, y: y + ch - 0.48, w: cw - 0.7, h: 0.25, fontSize: 11, color: dark ? "9FC3DD" : C.mute });
    }
  }

  // ---------- 3. ICARE en un coup d'œil ----------
  {
    const s = d.slide("tint", SEC, { title: "ICARE en un coup d'œil", kicker: "Repères clés", notes: "Six repères pour situer ICARE : sa nature, son origine, sa structure porteuse, sa finalité, ses bénéficiaires et son ambition géographique." });
    const cw = 3.3, cx = (W - cw) / 2, cy = 1.6, chh = 5.0;
    d.card(s, cx, cy, cw, chh, { fill: C.white });
    d.logo(s, "icare", cx + (cw - 1.6 * d.L.icare.ratio) / 2, cy + 0.45, 1.6);
    d.text(s, "Plateforme de santé numérique bâtie autour d'un système d'information hospitalier", { x: cx + 0.3, y: cy + 2.35, w: cw - 0.6, h: 1.0, fontSize: 13.5, color: C.slate, align: "center" });
    d.pill(s, "Patients · Acteurs de santé · Soutien", cx + 0.2, cy + 3.7, cw - 0.4, 0.42, { size: 10.5, bold: true, fill: C.mist, color: C.blue });
    d.pill(s, "Côte d'Ivoire  →  UEMOA · CEMAC", cx + 0.2, cy + 4.25, cw - 0.4, 0.42, { size: 10.5, bold: true, fill: C.orangeSoft, color: "B4561C" });
    const items = [
      ["TbStack2", "Nature", "Plateforme multifonctionnelle : un SIH de type ERP, des bases de données synchronisées et une application mobile."],
      ["TbHistory", "Origine", "Capitalise sur ATLANTIS HIS, ERP pour établissement de santé en production depuis 2014."],
      ["TbBuildingCommunity", "Structure porteuse", "LukeHealthTech, start-up affiliée à INEXA SARL, avec KCS et RISKLOGICS comme collaborateurs."],
      ["TbTarget", "Finalité", "Mettre en commun les données des acteurs de santé et améliorer le système d'information sanitaire."],
      ["TbUsers", "Bénéficiaires", "Patients, établissements de soins, pharmacies, laboratoires, imagerie, urgences, mutuelles, État."],
      ["TbWorldPin", "Ambition géographique", "Acteur de référence en santé numérique et en interopérabilité en zone UEMOA et CEMAC."],
    ];
    const bw = 4.05, bh = 1.5, gap = 0.25;
    for (let i = 0; i < 6; i++) {
      const left = i < 3, row = i % 3;
      const x = left ? MX : W - MX - bw, y = cy + row * (bh + gap);
      d.card(s, x, y, bw, bh, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      d.line(s, left ? x + bw : x, y + bh / 2, left ? cx : cx + cw, y + bh / 2, { color: C.cyanSoft, width: 1.5 });
      await d.tile(s, items[i][0] === "TbHistory" ? "TbClockHour4" : items[i][0], x + 0.25, y + 0.3, 0.55, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, items[i][1], { x: x + 1.0, y: y + 0.2, w: bw - 1.2, h: 0.32, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
      d.text(s, items[i][2], { x: x + 1.0, y: y + 0.55, w: bw - 1.2, h: 0.85, fontSize: 12, color: C.slate });
    }
  }
};
