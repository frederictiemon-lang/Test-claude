// Couverture, sommaire, ICARE en un coup d'œil.
const { C, F, W, H, MX } = require("../lib/ds");
const { ecosystem } = require("./common");

module.exports = async (d) => {
  const SEC = "Introduction";

  // ---------- 1. Couverture ----------
  {
    const s = d.slide("full", SEC, { notes: "Couverture. ICARE : plateforme e-santé portée par LukeHealthTech, au service de l'interopérabilité des acteurs de santé en Afrique. Le schéma place le patient au centre : autour de lui, les acteurs de santé, puis les acteurs de soutien, les institutions et les entreprises." });
    const px = 7.0;
    d.rect(s, px, 0, W - px, H, { fill: C.navy });
    d.circle(s, W - 1.5, -1.9, 3.6, { fill: C.navy2, transparency: 35 });
    await ecosystem(d, s, px + (W - px) / 2, 3.75, { dark: true, labelW: 1.3 });
    // Bloc titre
    d.logo(s, "icare", MX + 0.1, 0.7, 1.75);
    d.text(s, "PROJET ICARE", { x: MX + 0.1, y: 2.85, w: 6, h: 0.3, fontSize: 12, bold: true, color: C.cyan, charSpacing: 5 });
    d.text(s, "VISION STRATÉGIQUE DE LA SANTÉ NUMÉRIQUE", { x: MX + 0.1, y: 3.25, w: 6.0, h: 1.45, fontFace: F.head, fontSize: 31, bold: true, color: C.navy, valign: "top", lineSpacingMultiple: 0.95 });
    d.text(s, "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique.", { x: MX + 0.1, y: 4.85, w: 5.8, h: 0.75, fontSize: 16.5, color: C.slate });
    d.text(s, "UNE INITIATIVE PORTÉE PAR", { x: MX + 0.1, y: 6.12, w: 3, h: 0.22, fontSize: 9, bold: true, color: C.mute, charSpacing: 2.5 });
    d.logo(s, "luke", MX + 0.1, 6.48, 0.55);
  }

  // ---------- 2. Sommaire ----------
  {
    const s = d.slide("light", SEC, { title: "Sommaire", kicker: "Parcours de lecture", notes: "Cinq parties : la genèse du projet, la vision et les objectifs, l'écosystème et l'interopérabilité, la plateforme et son architecture, puis les perspectives. Les annexes rassemblent les informations de référence. Les éléments économiques font l'objet d'un document distinct." });
    const parts = [
      ["01", "Genèse et présentation du projet", "TbFlag", "Diapositives 4 à 6"],
      ["02", "Vision, mission et objectifs stratégiques", "TbTarget", "Diapositives 7 à 11"],
      ["03", "Écosystème de santé et interopérabilité", "TbTopologyStar3", "Diapositives 12 à 18"],
      ["04", "Plateforme ICARE et architecture fonctionnelle", "TbLayoutDashboard", "Diapositives 19 à 25"],
      ["05", "Perspectives et prochaines étapes", "TbRocket", "Diapositives 26 et 27"],
      ["A", "Annexes de référence", "TbBooks", "Diapositives 28 à 34"],
    ];
    const cw = 3.85, ch = 2.3, gx = (W - 2 * MX - 3 * cw) / 2, y0 = 1.55, gy = 0.3;
    for (let i = 0; i < 6; i++) {
      const x = MX + (i % 3) * (cw + gx), y = y0 + Math.floor(i / 3) * (ch + gy);
      const dark = i === 0, ann = i === 5;
      d.card(s, x, y, cw, ch, { fill: dark ? C.navy : ann ? C.cloud : C.white, line: dark || ann ? undefined : C.line, shadow: !ann });
      d.text(s, parts[i][0], { x: x + 0.35, y: y + 0.28, w: 1.4, h: 0.7, fontFace: F.head, fontSize: 38, bold: true, color: ann ? C.blue : C.cyan });
      await d.tile(s, parts[i][2], x + cw - 0.95, y + 0.33, 0.6, { bg: dark ? C.cyan : ann ? C.white : C.mist, fg: dark ? C.white : C.blue });
      d.text(s, parts[i][1], { x: x + 0.35, y: y + 1.1, w: cw - 0.7, h: 0.75, fontFace: F.head, fontSize: 16, bold: true, color: dark ? C.white : C.navy });
      d.text(s, parts[i][3], { x: x + 0.35, y: y + ch - 0.47, w: cw - 0.7, h: 0.25, fontSize: 11, color: dark ? "9FC3DD" : C.mute });
    }
    d.text(s, "Les éléments économiques (offres, prévisions financières) sont présentés dans un document distinct.", { x: MX, y: 6.62, w: W - 2 * MX, h: 0.28, fontSize: 11, italic: true, color: C.slate });
  }

  // ---------- 3. ICARE en un coup d'œil ----------
  {
    const s = d.slide("tint", SEC, { title: "ICARE en un coup d'œil", kicker: "Repères clés", notes: "Six repères pour situer ICARE : sa nature, son origine, sa structure porteuse, ses objectifs, ses bénéficiaires et son ambition géographique." });
    const cw = 3.3, cx = (W - cw) / 2, cy = 1.55, chh = 5.05;
    d.card(s, cx, cy, cw, chh, { fill: C.white });
    d.logo(s, "icare", cx + (cw - 1.65 * d.L.icare.ratio) / 2, cy + 0.4, 1.65);
    d.text(s, "Plateforme de santé numérique bâtie autour d'un système d'information hospitalier", { x: cx + 0.3, y: cy + 2.3, w: cw - 0.6, h: 1.0, fontSize: 13.5, color: C.slate, align: "center" });
    d.pill(s, "Patients · Acteurs de santé · Soutien", cx + 0.2, cy + 3.75, cw - 0.4, 0.42, { size: 10.5, bold: true, fill: C.mist, color: C.blue });
    d.pill(s, "Côte d'Ivoire  →  UEMOA · CEMAC", cx + 0.2, cy + 4.3, cw - 0.4, 0.42, { size: 10.5, bold: true, fill: C.orangeSoft, color: "B4561C" });
    const items = [
      ["TbStack2", "Nature", "Plateforme multifonctionnelle et interopérable : un SIH de type ERP, des bases de données synchronisées et une application mobile."],
      ["TbClockHour4", "Origine", "Capitalise sur ATLANTIS HIS, ERP pour établissements de santé en production depuis 2014."],
      ["TbBuildingCommunity", "Structure porteuse", "LukeHealthTech, porteur du projet ICARE."],
      ["TbTarget", "Objectifs", "Mobilité des patients, amélioration des protocoles médicaux, détection épidémiologique précoce."],
      ["TbUsers", "Bénéficiaires", "Patients, établissements de soins, pharmacies, laboratoires, mutuelles et État."],
      ["TbWorldPin", "Ambition géographique", "Acteur de référence en santé numérique et en interopérabilité en zone UEMOA et CEMAC."],
    ];
    const bw = 4.05, bh = 1.55, gap = 0.2;
    for (let i = 0; i < 6; i++) {
      const left = i % 2 === 0, row = Math.floor(i / 2);
      const x = left ? MX : W - MX - bw, y = cy + row * (bh + gap);
      d.line(s, left ? x + bw : x, y + bh / 2, left ? cx : cx + cw, y + bh / 2, { color: C.cyanSoft, width: 1.5 });
      d.circle(s, (left ? cx : cx + cw) - 0.06, y + bh / 2 - 0.06, 0.12, { fill: C.cyan });
      d.card(s, x, y, bw, bh, { fill: C.white, shadow: { blur: 6, opacity: 0.08 } });
      await d.tile(s, items[i][0], x + 0.25, y + 0.28, 0.56, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, items[i][1], { x: x + 1.02, y: y + 0.2, w: bw - 1.2, h: 0.32, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
      d.text(s, items[i][2], { x: x + 1.02, y: y + 0.56, w: bw - 1.2, h: 0.9, fontSize: 12, color: C.slate });
    }
  }
};
