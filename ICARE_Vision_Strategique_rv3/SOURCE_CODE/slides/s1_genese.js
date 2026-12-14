// Partie I : genèse et présentation du projet (diapositives 4 à 6).
const { C, F, W, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "I. Genèse et présentation du projet";
  const K = "Partie I · Genèse et contexte";

  // ---------- 4. Contexte ----------
  {
    const s = d.slide("dark", SEC, { title: "Un contexte qui appelle la transformation numérique", kicker: K, notes: "Les crises post-électorales de 2010-2011 ont perturbé l'offre de soins de base. La faible démographie médicale de certaines régions et l'éloignement d'une partie de la population font du système d'information de santé une solution prometteuse. ICARE s'appuie sur l'expérience d'ATLANTIS HIS et sur la démarche d'interopérabilité portée par LukeHealthTech." });
    d.text(s, "Joindre à distance un professionnel de santé permet de répondre plus vite aux besoins d'un patient atteint d'une maladie chronique ou d'une pathologie aiguë, et de réduire les inégalités territoriales de santé.", { x: MX, y: 1.45, w: 6.3, h: 0.9, fontSize: 14, color: "C9DDEB" });
    const rows = [
      ["2010-2011", "Crises post-électorales : systèmes logistiques et financiers déstabilisés, offre de soins de base gravement perturbée."],
      ["8,57", "professionnels de santé prestataires de soins pour 10 000 habitants en 2020, pour une norme OMS de 23."],
      ["29 %", "de la population ivoirienne vit à plus de 15 km d'une structure sanitaire."],
    ];
    for (let i = 0; i < 3; i++) {
      const y = 2.6 + i * 1.38, [v, l] = rows[i];
      d.line(s, MX, y, MX + 6.3, y, { color: "2C5A82", width: 1 });
      d.text(s, v, { x: MX, y: y + 0.12, w: 2.45, h: 0.62, fontFace: F.head, fontSize: i === 0 ? 28 : 36, bold: true, color: C.cyan, valign: "middle" });
      d.text(s, l, { x: MX + 2.6, y: y + 0.14, w: 3.7, h: 0.75, fontSize: 12.5, color: C.white, valign: "middle" });
      // Mini visuel sous le chiffre
      const vy = y + 0.86;
      if (i === 0) {
        await d.icon(s, "TbAlertTriangle", MX, vy, 0.3, C.orange);
        d.text(s, "Offre de soins perturbée", { x: MX + 0.38, y: vy, w: 2.0, h: 0.3, fontSize: 10, color: "9FC3DD", valign: "middle" });
      } else if (i === 1) {
        const bw = 2.2;
        d.rect(s, MX, vy + 0.02, bw, 0.1, { fill: "24527D", radius: 0.05 });
        d.rect(s, MX, vy + 0.02, bw * 8.57 / 23, 0.1, { fill: C.cyan, radius: 0.05 });
        d.text(s, "8,57 sur 23 (norme OMS)", { x: MX, y: vy + 0.15, w: 2.3, h: 0.22, fontSize: 9.5, color: "9FC3DD" });
      } else {
        for (let k = 0; k < 10; k++) await d.icon(s, "TbUser", MX + k * 0.22, vy, 0.22, k < 3 ? C.orange : "3E6E96");
        d.text(s, "près de 3 personnes sur 10", { x: MX, y: vy + 0.24, w: 2.3, h: 0.22, fontSize: 9.5, color: "9FC3DD" });
      }
    }
    // Cartes LukeHealthTech et ATLANTIS HIS
    const x = 7.55, w = W - MX - x;
    d.card(s, x, 1.45, w, 2.2, { fill: C.navy2, shadow: false });
    d.rect(s, x + 0.3, 1.72, 1.95, 0.68, { fill: C.white, radius: 0.08 });
    d.logoW(s, "luke", x + 0.42, 1.72 + (0.68 - 1.71 / d.L.luke.ratio) / 2, 1.71);
    d.text(s, "La démarche initiale de LukeHealthTech", { x: x + 2.5, y: 1.72, w: w - 2.7, h: 0.68, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    d.text(s, "LukeHealthTech a pour ambition de promouvoir et de faire adopter en Côte d'Ivoire les normes internationales d'interopérabilité des systèmes d'information de santé. Elle est membre de l'association Interop'Santé.", { x: x + 0.3, y: 2.55, w: w - 0.6, h: 1.0, fontSize: 12.5, color: "D6E6F2" });
    d.card(s, x, 3.85, w, 2.85, { fill: C.navy2, shadow: false });
    await d.tile(s, "TbBuildingHospital", x + 0.3, 4.1, 0.62, { bg: C.cyan });
    d.text(s, "ATLANTIS HIS, l'ERP déjà en production", { x: x + 1.1, y: 4.1, w: w - 1.3, h: 0.62, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    d.text(s, "En production depuis 2014, il couvre l'ensemble des problématiques métiers des principaux acteurs de la santé :", { x: x + 0.3, y: 4.85, w: w - 0.6, h: 0.55, fontSize: 12.5, color: "D6E6F2" });
    const mods = ["Hôpital", "Hospitalisation", "Prévention", "Laboratoire", "Radiologie", "Dialyse", "Pharmacie", "Caisse", "Trésorerie", "Comptabilité", "Gestion commerciale", "Suivi budgétaire", "Maintenance"];
    let mx = x + 0.3, my = 5.5;
    for (const m of mods) {
      const pw = m.length * 0.058 + 0.24;
      if (mx + pw > x + w - 0.25) { mx = x + 0.3; my += 0.3; }
      d.pill(s, m, mx, my, pw, 0.25, { size: 9.5, fill: "1D527F", color: "9FDCF5" });
      mx += pw + 0.07;
    }
  }

  // ---------- 5. Frise ----------
  {
    const s = d.slide("light", SEC, { title: "De l'ERP ATLANTIS HIS au projet ICARE", kicker: K, notes: "Frise de filiation : ATLANTIS HIS en production depuis 2014, le portefeuille applicatif Atlantis, la nouvelle vision du SIH formalisée en avril 2021, LukeHealthTech comme structure dédiée aux projets de santé, puis la plateforme ICARE." });
    const steps = [
      { k: "2014", t: "ATLANTIS HIS en production", b: "ERP pour établissement de santé, déployé auprès des acteurs de santé et couvrant leurs problématiques métiers.", ic: "TbBuildingHospital" },
      { k: "PORTEFEUILLE", t: "La gamme Atlantis", b: "Atlantis HIS pour les centres hospitaliers, Atlantis SA pour la couverture santé, Atlantis FS pour les fonds de solidarité mutualistes.", inexa: true },
      { k: "AVRIL 2021", t: "Nouvelle vision du SIH", b: "Un ERP médical capable d'interagir avec tous les systèmes de santé, conforme aux normes internationales.", ic: "TbBulb" },
      { k: "STRUCTURE DÉDIÉE", t: "LukeHealthTech", b: "Dédiée aux projets de santé et porteuse de la plateforme ICARE.", logo: "luke" },
      { k: "2026", t: "La plateforme ICARE", b: "SIH web ICARE au cœur d'une plateforme reliant patients, acteurs de santé et acteurs de soutien.", mark: true },
    ];
    const n = steps.length, x0 = MX, x1 = W - MX, ly = 3.05, step = (x1 - x0) / n;
    d.line(s, x0 + step / 2, ly, x1 - step / 2, ly, { color: C.cyan, width: 2.5 });
    for (let i = 0; i < n; i++) {
      const st = steps[i], cx = x0 + step * i + step / 2, cw = step - 0.22, last = i === n - 1;
      if (st.logo) {
        d.rect(s, cx - 0.95, 1.5, 1.9, 0.72, { fill: C.white, radius: 0.1, line: C.line });
        d.logoW(s, "luke", cx - 0.8, 1.5 + (0.72 - 1.6 / d.L.luke.ratio) / 2, 1.6);
      } else if (st.inexa) {
        d.rect(s, cx - 0.95, 1.5, 1.9, 0.72, { fill: C.white, radius: 0.1, line: C.line });
        d.text(s, [{ text: "inex", options: { color: C.slate } }, { text: "@", options: { color: "C0392B" } }], { x: cx - 0.95, y: 1.5, w: 1.9, h: 0.72, align: "center", valign: "middle", fontFace: F.head, fontSize: 24, bold: true });
      } else if (st.mark) {
        s.addImage({ path: d.L.icareMark.path, x: cx - 0.36, y: 1.5, w: 0.72, h: 0.72 });
      } else {
        await d.tile(s, st.ic, cx - 0.36, 1.5, 0.72, { bg: C.mist, fg: C.blue });
      }
      const long = st.k.length > 6;
      d.text(s, st.k, { x: cx - cw / 2, y: 2.36, w: cw, h: 0.35, align: "center", fontFace: F.head, fontSize: long ? 12 : 18, bold: true, color: last ? C.orange : C.blue, charSpacing: long ? 1.5 : 0, valign: "middle" });
      d.circle(s, cx - 0.14, ly - 0.14, 0.28, { fill: last ? C.orange : C.cyan, line: C.white, lineW: 3 });
      d.line(s, cx, ly + 0.16, cx, 3.55, { color: last ? C.orange : C.cyanSoft, width: 1.25 });
      d.card(s, cx - cw / 2, 3.55, cw, 3.05, { fill: last ? C.navy : C.cloud, shadow: last });
      d.text(s, st.t, { x: cx - cw / 2 + 0.22, y: 3.8, w: cw - 0.44, h: 0.7, fontFace: F.head, fontSize: 15, bold: true, color: last ? C.white : C.navy });
      d.text(s, st.b, { x: cx - cw / 2 + 0.22, y: 4.55, w: cw - 0.44, h: 1.9, fontSize: 12.5, color: last ? "D6E6F2" : C.slate });
    }
  }

  // ---------- 6. Partenaires et rôles ----------
  {
    const s = d.slide("tint", SEC, { title: "Les partenaires du projet et leurs rôles", kicker: K, notes: "LukeHealthTech est le porteur du projet ICARE. Kyria Consultancy Services (KCS) intervient comme partenaire pour le développement et RISKLOGICS comme partenaire data science. À droite, les partenaires stratégiques ciblés par la démarche." });
    const lx = MX, lw = 7.3;
    const top = [
      { key: "kcs", role: "Partenaire pour le développement", ic: "TbCode" },
      { key: "risklogics", role: "Partenaire data science", ic: "TbChartDots3" },
    ];
    const cw = 3.4, ch = 2.15, y = 1.55, gap = lw - 2 * cw;
    for (let i = 0; i < 2; i++) {
      const o = top[i], x = lx + i * (cw + gap);
      d.card(s, x, y, cw, ch, { fill: C.white });
      if (o.key === "kcs") d.logo(s, "kcs", x + (cw - 0.62 * d.L.kcs.ratio) / 2, y + 0.3, 0.62);
      else d.logoW(s, "risklogics", x + 0.45, y + 0.3 + (0.62 - (cw - 0.9) / d.L.risklogics.ratio) / 2, cw - 0.9);
      d.line(s, x + 0.35, y + 1.18, x + cw - 0.35, y + 1.18, { color: C.line, width: 0.75 });
      await d.tile(s, o.ic, x + 0.35, y + 1.4, 0.48, { bg: C.mist, fg: C.blue, pad: 0.2 });
      d.text(s, "RÔLE", { x: x + 1.0, y: y + 1.36, w: cw - 1.2, h: 0.22, fontSize: 9, bold: true, color: C.mute, charSpacing: 2 });
      d.text(s, o.role, { x: x + 1.0, y: y + 1.58, w: cw - 1.2, h: 0.36, fontSize: 13, bold: true, color: C.navy });
    }
    // Porteur et plateforme
    const bx = lx + 1.4, bw = lw - 2.8, by = 4.25;
    d.line(s, lx + cw / 2, y + ch, bx + bw / 2 - 0.05, by, { color: C.cyan, width: 1.5, end: "triangle" });
    d.line(s, lx + lw - cw / 2, y + ch, bx + bw / 2 + 0.05, by, { color: C.cyan, width: 1.5, end: "triangle" });
    d.card(s, bx, by, bw, 1.1, { fill: C.white, line: C.cyan, lineW: 1.5 });
    d.logoW(s, "luke", bx + 0.3, by + (1.1 - 1.9 / d.L.luke.ratio) / 2, 1.9);
    d.text(s, "RÔLE", { x: bx + 2.5, y: by + 0.25, w: bw - 2.7, h: 0.22, fontSize: 9, bold: true, color: C.mute, charSpacing: 2 });
    d.text(s, "Porteur du projet ICARE", { x: bx + 2.5, y: by + 0.48, w: bw - 2.7, h: 0.38, fontSize: 13.5, bold: true, color: C.navy });
    d.line(s, bx + bw / 2, by + 1.1, bx + bw / 2, 5.65, { color: C.cyan, width: 1.5, end: "triangle" });
    d.card(s, bx, 5.65, bw, 1.0, { fill: C.navy });
    s.addImage({ path: d.L.icareMark.path, x: bx + 0.3, y: 5.79, w: 0.72, h: 0.72 });
    d.text(s, "Plateforme e-santé ICARE", { x: bx + 1.2, y: 5.65, w: bw - 1.3, h: 1.0, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    // Partenaires stratégiques ciblés
    const px = 8.45, pw = W - MX - px;
    d.card(s, px, 1.55, pw, 5.1, { fill: C.white });
    d.text(s, "Partenaires stratégiques ciblés", { x: px + 0.35, y: 1.8, w: pw - 0.7, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    d.text(s, "Acteurs visés par la démarche de partenariat", { x: px + 0.35, y: 2.2, w: pw - 0.7, h: 0.28, fontSize: 10.5, italic: true, color: C.mute });
    const partners = [
      ["TbBuildingBank", "État de Côte d'Ivoire"], ["TbCertificate", "Ordres des médecins et des pharmaciens"],
      ["TbStethoscope", "Syndicats des médecins privés"], ["TbBuildingHospital", "Association des cliniques privées"],
      ["TbArrowsExchange", "Interop'Santé"], ["TbShieldCheck", "ANS"], ["TbWorld", "IHE"],
    ];
    for (let i = 0; i < partners.length; i++) {
      const yy = 2.68 + i * 0.55;
      await d.tile(s, partners[i][0], px + 0.35, yy, 0.42, { bg: i % 2 ? C.blue : C.cyan, pad: 0.2 });
      d.text(s, partners[i][1], { x: px + 0.95, y: yy, w: pw - 1.2, h: 0.42, fontSize: 13, color: C.ink, valign: "middle" });
    }
  }
};
