// Ouverture : couverture, sommaire et repères clés.
const { C, F, W, H, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "Ouverture";

  // ---------- 1. Couverture ----------
  {
    const s = d.slide("full", SEC, { notes: "ICARE est une plateforme de santé numérique portée par LukeHealthTech. Elle est bâtie autour d'un système d'information hospitalier et vise à relier les patients, les acteurs de santé et les acteurs de soutien. Cette présentation expose la genèse du projet, sa vision, l'écosystème qu'il entend connecter, l'organisation fonctionnelle de la plateforme et ses perspectives." });
    const split = 7.55;
    d.rect(s, split, 0, W - split, H, { fill: C.navy });
    d.network(s, split + 0.55, 0.7, W - split - 1.1, 5.9, { scale: 1.1 });
    // Carte centrale : le symbole ICARE posé sur un carré blanc, sans retouche du logo
    const cx = split + (W - split) / 2;
    d.rect(s, cx - 0.95, 2.75, 1.9, 1.9, { fill: C.white, radius: 0.42, shadow: { blur: 24, opacity: 0.35 } });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.62, y: 3.08, w: 1.24, h: 1.24 });
    d.logoW(s, "icare", MX, 0.75, 1.75);
    d.text(s, "PROJET ICARE", { x: MX, y: 2.55, w: 6, h: 0.3, fontFace: F.sub, fontSize: 11, color: C.cyan, charSpacing: 4 });
    d.text(s, "Vision stratégique de la santé numérique", { x: MX, y: 2.95, w: 6.4, h: 1.65, fontFace: F.title, fontSize: 38, color: C.navy, valign: "top", lineSpacingMultiple: 0.95 });
    d.text(s, "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique.", { x: MX, y: 4.75, w: 6.2, h: 0.8, fontSize: 15, color: C.text });
    d.text(s, "Révision 2  ·  Décembre 2026", { x: MX, y: 5.65, w: 5, h: 0.3, fontFace: F.sub, fontSize: 11, color: C.blue });
    d.line(s, MX, 6.35, MX + 6.2, 6.35, { color: C.line, width: 1 });
    d.text(s, "UNE INITIATIVE PORTÉE PAR", { x: MX, y: 6.55, w: 3, h: 0.3, fontFace: F.sub, fontSize: 8.5, color: C.mute, charSpacing: 2, valign: "middle" });
    d.logo(s, "luke", MX + 2.75, 6.5, 0.4);
  }

  // ---------- 2. Sommaire ----------
  {
    const s = d.slide("light", SEC, { title: "Cinq parties pour comprendre le projet ICARE", kicker: "Sommaire", notes: "La présentation suit cinq parties : la genèse du projet, sa vision et ses objectifs, l'écosystème de santé et l'interopérabilité, l'organisation fonctionnelle de la plateforme, puis les perspectives. Les annexes rassemblent les informations de référence. Les éléments économiques font l'objet d'un document séparé." });
    const parts = [
      ["01", "Genèse et présentation du projet", "D'ATLANTIS HIS à la plateforme ICARE, partenaires et rôles", "4"],
      ["02", "Vision, mission et objectifs stratégiques", "Ambition, axes de contribution, objectifs et principes directeurs", "9"],
      ["03", "Écosystème de santé et interopérabilité", "Acteurs, besoins, standards d'échange, sécurité, fonds social", "15"],
      ["04", "Plateforme ICARE et architecture fonctionnelle", "Quatre zones, modules, application mobile, nouveaux services", "24"],
      ["05", "Perspectives et prochaines étapes", "Étapes de développement, expansion sous-régionale, partenariats", "36"],
    ];
    const x0 = MX, y0 = 1.75, rh = 0.88, w = 8.3;
    parts.forEach(([n, t, sub, p], i) => {
      const y = y0 + i * rh;
      d.text(s, n, { x: x0, y, w: 0.9, h: rh - 0.12, fontFace: F.num, bold: true, fontSize: 30, color: i % 2 ? C.blue : C.cyan, valign: "middle" });
      d.text(s, t, { x: x0 + 1.05, y: y + 0.08, w: w - 2, h: 0.36, fontFace: F.sub, fontSize: 16, color: C.navy });
      d.text(s, sub, { x: x0 + 1.05, y: y + 0.44, w: w - 2, h: 0.3, fontSize: 11.5, color: C.text });
      d.text(s, p, { x: x0 + w - 0.6, y, w: 0.6, h: rh - 0.12, fontFace: F.sub, fontSize: 12, color: C.mute, align: "right", valign: "middle" });
      d.line(s, x0, y + rh - 0.06, x0 + w, y + rh - 0.06, { color: C.line, width: 0.75 });
    });
    // Panneau latéral : annexes
    const px = 9.55, pw = W - MX - px;
    d.rect(s, px, y0, pw, 4.35, { fill: C.navy, radius: 0.12 });
    d.text(s, "ANNEXES", { x: px + 0.35, y: y0 + 0.35, w: pw - 0.7, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.sky, charSpacing: 3 });
    ["Glossaire", "Acteurs de l'écosystème", "Modules du SIH iCARE", "Parcours utilisateurs", "Gouvernance du projet", "Risques et leviers"].forEach((t, i) => {
      d.text(s, `A${i + 1}`, { x: px + 0.35, y: y0 + 0.85 + i * 0.44, w: 0.5, h: 0.34, fontFace: F.sub, fontSize: 11, color: C.cyan, valign: "middle" });
      d.text(s, t, { x: px + 0.85, y: y0 + 0.85 + i * 0.44, w: pw - 1.1, h: 0.34, fontSize: 12, color: C.white, valign: "middle" });
    });
    d.text(s, "Les éléments économiques sont présentés dans un document distinct.", { x: px + 0.35, y: y0 + 3.6, w: pw - 0.7, h: 0.55, fontSize: 10, italic: true, color: C.onDark });
  }

  // ---------- 3. Repères clés ----------
  {
    const s = d.slide("tint", SEC, { title: "ICARE en un coup d'œil", kicker: "Repères clés", notes: "Six repères pour situer ICARE : sa nature, son origine, la structure qui le porte, ses objectifs, ses bénéficiaires et son ambition géographique." });
    // Bloc d'identité
    const bx = MX, by = 1.6, bw = 3.6, bh = 5.05;
    d.card(s, bx, by, bw, bh, { fill: C.white });
    d.logoW(s, "icare", bx + 0.45, by + 0.5, 1.45);
    d.text(s, "Plateforme de santé numérique bâtie autour d'un système d'information hospitalier", { x: bx + 0.45, y: by + 2.05, w: bw - 0.9, h: 1.3, fontFace: F.title, fontSize: 17, color: C.navy });
    ["Patients", "Acteurs de santé", "Acteurs de soutien"].forEach((t, i) => d.pill(s, t, bx + 0.45, by + 3.55 + i * 0.44, 2.4, 0.34, { fill: i === 0 ? C.cyan : C.mist, color: i === 0 ? C.white : C.blue, size: 10.5 }));
    // Six repères
    const facts = [
      ["TbStack2", "Nature", "Plateforme interopérable : un SIH de type ERP, des bases de données synchronisées et une application mobile."],
      ["TbClockHour4", "Origine", "Capitalise sur ATLANTIS HIS, ERP pour établissement de santé en production depuis 2014."],
      ["TbBuildingCommunity", "Structure porteuse", "LukeHealthTech, porteur du projet ICARE."],
      ["TbTarget", "Objectifs", "Mobilité des patients, amélioration des protocoles médicaux, détection épidémiologique précoce."],
      ["TbUsers", "Bénéficiaires", "Patients, établissements de soins, pharmacies, laboratoires, mutuelles, État."],
      ["TbWorldPin", "Ambition géographique", "Devenir l'acteur de référence en santé numérique et en interopérabilité en zone UEMOA et CEMAC."],
    ];
    const gx = bx + bw + 0.4, gw = (W - MX - gx - 0.3) / 2, gh = 1.55;
    for (let i = 0; i < 6; i++) {
      const x = gx + (i % 2) * (gw + 0.3), y = by + Math.floor(i / 2) * (gh + 0.2);
      d.card(s, x, y, gw, gh, { fill: C.white, shadow: false, line: C.line });
      await d.tile(s, facts[i][0], x + 0.25, y + 0.25, 0.5, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, facts[i][1], { x: x + 0.95, y: y + 0.22, w: gw - 1.1, h: 0.4, fontFace: F.sub, fontSize: 13.5, color: C.navy, valign: "middle" });
      d.text(s, facts[i][2], { x: x + 0.95, y: y + 0.64, w: gw - 1.2, h: 0.85, fontSize: 11, color: C.text });
    }
  }
};
