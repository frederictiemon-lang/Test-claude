// Partie I : genèse et présentation du projet.
const { C, F, W, MX } = require("../lib/ds");
const { divider } = require("./common");

module.exports = async (d) => {
  const SEC = "I. Genèse et présentation du projet";
  const K = "Partie I · Genèse du projet";

  divider(d, SEC, "01", "Genèse et présentation du projet",
    "D'un ERP hospitalier en production depuis 2014 à une plateforme de santé numérique ouverte à tout l'écosystème.",
    ["Contexte et enjeux", "Limites des outils existants", "D'ATLANTIS HIS à ICARE", "Partenaires et rôles"],
    "Première partie : pourquoi le projet ICARE existe, d'où il vient et qui le porte.");

  // ---------- Contexte ----------
  {
    const s = d.slide("light", SEC, { title: "Un accès aux soins encore inégal en Côte d'Ivoire", kicker: K, notes: "Les crises post-électorales de 2010 et 2011 ont déstabilisé les systèmes logistiques et financiers du pays et perturbé l'offre de soins de base. En 2020, la Côte d'Ivoire comptait 8,57 professionnels de santé prestataires de soins pour 10 000 habitants, pour une norme OMS de 23. 29 % de la population vit à plus de 15 km d'une structure sanitaire. Face à cette faible démographie médicale, le système d'information sanitaire est une solution prometteuse : joindre à distance un professionnel de santé permet de répondre plus vite aux besoins d'un patient." });
    const lw = 5.3;
    d.text(s, "Les crises post-électorales de 2010 et 2011 ont déstabilisé les systèmes logistiques et financiers du pays et gravement perturbé l'offre de soins de base.", { x: MX, y: 1.65, w: lw, h: 1.1, fontSize: 14, color: C.navy });
    d.text(s, "Face à la faible démographie médicale de certaines régions, le système d'information sanitaire apparaît comme une solution prometteuse.", { x: MX, y: 2.85, w: lw, h: 0.95, fontSize: 13, color: C.text });
    // Encadré de synthèse du besoin
    d.rect(s, MX, 4.2, lw, 2.35, { fill: C.navy, radius: 0.12 });
    await d.round(s, "TbDeviceMobileMessage", MX + 0.35, 4.5, 0.7, { bg: C.cyan });
    d.text(s, "Joindre à distance un professionnel de santé", { x: MX + 1.25, y: 4.48, w: lw - 1.5, h: 0.75, fontFace: F.sub, fontSize: 15, color: C.white, valign: "middle" });
    d.text(s, "pour répondre plus vite aux besoins d'un patient atteint d'une maladie chronique ou d'une pathologie aiguë, et réduire les inégalités territoriales de santé.", { x: MX + 0.35, y: 5.35, w: lw - 0.7, h: 1.0, fontSize: 12, color: C.onDark });
    // Indicateur 1 : densité de professionnels
    const rx = 6.6, rw = W - MX - rx;
    d.text(s, "PROFESSIONNELS DE SANTÉ POUR 10 000 HABITANTS (2020)", { x: rx, y: 1.65, w: rw, h: 0.28, fontFace: F.sub, fontSize: 9.5, color: C.blue, charSpacing: 1.5 });
    const bar = (y, val, max, label, col, txtCol) => {
      const bw = rw - 1.6;
      d.rect(s, rx, y, bw, 0.42, { fill: C.cloud, radius: 0.08 });
      d.rect(s, rx, y, bw * val / max, 0.42, { fill: col, radius: 0.08 });
      d.text(s, label, { x: rx + 0.15, y, w: bw, h: 0.42, fontFace: F.sub, fontSize: 11, color: txtCol, valign: "middle" });
      d.text(s, String(val).replace(".", ","), { x: rx + bw + 0.15, y: y - 0.1, w: 1.4, h: 0.62, fontFace: F.num, bold: true, fontSize: 24, color: col === C.cyan ? C.cyan : C.navy, valign: "middle" });
    };
    bar(2.1, 8.57, 23, "Côte d'Ivoire", C.cyan, C.white);
    bar(2.7, 23, 23, "Norme OMS", C.navy, C.white);
    // Indicateur 2 : accessibilité géographique (graphique natif)
    d.text(s, "DISTANCE À UNE STRUCTURE SANITAIRE (PART DE LA POPULATION)", { x: rx, y: 3.6, w: rw, h: 0.28, fontFace: F.sub, fontSize: 9.5, color: C.blue, charSpacing: 1.5 });
    s.addChart(d.pres.charts.BAR, [
      { name: "Moins de 5 km", labels: ["Population"], values: [44] },
      { name: "De 5 à 15 km", labels: ["Population"], values: [27] },
      { name: "Plus de 15 km", labels: ["Population"], values: [29] },
    ], {
      x: rx - 0.1, y: 3.9, w: rw + 0.1, h: 1.55, barDir: "bar", barGrouping: "percentStacked", barGapWidthPct: 25,
      chartColors: [C.ice, C.sky, C.cyan], showValue: true, dataLabelPosition: "ctr", dataLabelFormatCode: "0\" %\"",
      dataLabelColor: C.navy, dataLabelFontFace: "+mn-lt", dataLabelFontSize: 12, dataLabelFontBold: true,
      catAxisHidden: true, valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
      showLegend: true, legendPos: "b", legendFontFace: "+mn-lt", legendFontSize: 10, legendColor: C.text,
    });
    d.text(s, "29 % de la population vit à plus de 15 km d'une structure sanitaire.", { x: rx, y: 5.65, w: rw, h: 0.6, fontFace: F.sub, fontSize: 14, color: C.navy });
  }

  // ---------- Limites des outils existants ----------
  {
    const s = d.slide("tint", SEC, { title: "Des outils existants qui ne répondent pas aux besoins", kicker: K, notes: "L'analyse du marché relève plusieurs limites des logiciels utilisés par les structures de santé : un support et une maintenance de qualité insuffisante, une couverture fonctionnelle faible, des licences coûteuses, une facturation et un recouvrement auprès des assureurs non adaptés au contexte, et des éditeurs qui ne sont pas locaux. À droite, les atouts sur lesquels ICARE s'appuie, tels qu'ils ressortent de l'analyse des forces du projet." });
    const cw = (W - 2 * MX - 1.0) / 2, y0 = 1.6, ch = 4.95;
    // Colonne constat
    d.card(s, MX, y0, cw, ch, { fill: C.white, shadow: false, line: C.line });
    d.text(s, "CE QUE L'ON OBSERVE SUR LE MARCHÉ", { x: MX + 0.4, y: y0 + 0.35, w: cw - 0.8, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.text, charSpacing: 2 });
    const issues = [
      ["TbTool", "Un support et une maintenance de qualité insuffisante"],
      ["TbPuzzle", "Une couverture fonctionnelle faible"],
      ["TbCoin", "Un coût de licence élevé"],
      ["TbReceiptOff", "Une facturation et un recouvrement des assureurs non adaptés au contexte"],
      ["TbWorldOff", "Des éditeurs qui ne sont pas locaux"],
    ];
    for (let i = 0; i < issues.length; i++) {
      const y = y0 + 0.9 + i * 0.78;
      await d.round(s, issues[i][0], MX + 0.4, y, 0.5, { bg: C.cloud, fg: C.text });
      d.text(s, issues[i][1], { x: MX + 1.1, y, w: cw - 1.5, h: 0.5, fontSize: 13, color: C.navy, valign: "middle" });
    }
    // Flèche de passage
    const ax = MX + cw + 0.18;
    await d.round(s, "TbArrowRight", ax, y0 + ch / 2 - 0.32, 0.64, { bg: C.cyan });
    // Colonne atouts
    const x2 = MX + cw + 1.0;
    d.card(s, x2, y0, cw, ch, { fill: C.navy, shadow: false });
    d.text(s, "LES ATOUTS SUR LESQUELS ICARE S'APPUIE", { x: x2 + 0.4, y: y0 + 0.35, w: cw - 0.8, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.sky, charSpacing: 2 });
    const assets = [
      ["TbAdjustmentsDollar", "Un prix adapté à chaque structure"],
      ["TbWorldCheck", "Une technologie compatible avec les normes internationales"],
      ["TbDatabaseShare", "La mise en commun des données des prestataires et les outils pour les gérer"],
      ["TbUsersGroup", "Une expertise locale de niveau international"],
      ["TbFolderCheck", "Un seul dossier médical possible par patient"],
    ];
    for (let i = 0; i < assets.length; i++) {
      const y = y0 + 0.9 + i * 0.78;
      await d.round(s, assets[i][0], x2 + 0.4, y, 0.5, { bg: C.cyan });
      d.text(s, assets[i][1], { x: x2 + 1.1, y, w: cw - 1.5, h: 0.5, fontSize: 13, color: C.white, valign: "middle" });
    }
  }

  // ---------- Filiation ----------
  {
    const s = d.slide("light", SEC, { title: "D'ATLANTIS HIS à la plateforme ICARE", kicker: K, notes: "ATLANTIS HIS est un ERP pour établissement de santé en production depuis 2014. Il s'inscrit dans une gamme : Atlantis HIS pour les centres hospitaliers, Atlantis SA pour la couverture santé, Atlantis FS pour les fonds de solidarité mutualistes. En avril 2021, une nouvelle vision du SIH est formalisée : un ERP médical capable d'interagir avec tous les systèmes de santé, conforme aux normes internationales. LukeHealthTech est la structure dédiée aux projets de santé qui porte ICARE. En 2026, le SIH web iCARE est en version v1.13.9, au cœur d'une plateforme reliant patients, acteurs de santé et acteurs de soutien. La date de création de LukeHealthTech n'est pas précisée." });
    const steps = [
      { y: "2014", t: "ATLANTIS HIS en production", b: "ERP pour établissement de santé, déployé auprès des acteurs de santé et couvrant leurs problématiques métiers.", ic: "TbBuildingHospital" },
      { y: "Gamme", t: "Le portefeuille Atlantis", b: "Atlantis HIS pour les centres hospitaliers, Atlantis SA pour la couverture santé, Atlantis FS pour les fonds de solidarité mutualistes.", ic: "TbApps" },
      { y: "Avril 2021", t: "Une nouvelle vision du SIH", b: "Un ERP médical capable d'interagir avec tous les systèmes de santé, conforme aux normes internationales.", ic: "TbBulb" },
      { y: "Structure", t: "LukeHealthTech", b: "Structure dédiée aux projets de santé et porteuse du projet ICARE.", ic: "TbBuildingCommunity" },
      { y: "2026", t: "La plateforme ICARE", b: "Le SIH web iCARE (version v1.13.9) au cœur d'une plateforme reliant patients, acteurs de santé et acteurs de soutien.", ic: "TbTopologyStar3", hl: true },
    ];
    const n = steps.length, x0 = MX, span = W - 2 * MX, cw = (span - (n - 1) * 0.25) / n, ly = 2.55;
    d.line(s, x0 + cw / 2, ly, x0 + span - cw / 2, ly, { color: C.ice, width: 3 });
    for (let i = 0; i < n; i++) {
      const st = steps[i], x = x0 + i * (cw + 0.25), cx = x + cw / 2;
      d.text(s, st.y, { x, y: 1.55, w: cw, h: 0.45, align: "center", fontFace: F.num, bold: true, fontSize: /\d/.test(st.y) ? 20 : 13, color: st.hl ? C.cyan : C.blue, valign: "bottom" });
      await d.round(s, st.ic, cx - 0.36, ly - 0.36, 0.72, { bg: st.hl ? C.cyan : C.white, fg: st.hl ? C.white : C.blue, line: st.hl ? C.cyan : C.ice, lineW: 2 });
      d.card(s, x, 3.35, cw, 3.2, { fill: st.hl ? C.navy : C.cloud, shadow: false });
      d.text(s, st.t, { x: x + 0.25, y: 3.6, w: cw - 0.5, h: 0.75, fontFace: F.sub, fontSize: 14, color: st.hl ? C.white : C.navy });
      d.text(s, st.b, { x: x + 0.25, y: 4.4, w: cw - 0.5, h: 2.0, fontSize: 11.5, color: st.hl ? C.onDark : C.text });
    }
  }

  // ---------- Partenaires ----------
  {
    const s = d.slide("tint", SEC, { title: "Un projet porté par LukeHealthTech et ses partenaires", kicker: K, notes: "LukeHealthTech porte le projet ICARE. Kyria Consultancy Services intervient comme partenaire pour le développement et RISKLOGICS comme partenaire data science. À droite, les partenaires stratégiques que le projet cherche à associer : des institutions et des organisations de l'interopérabilité. LukeHealthTech est membre de l'association Interop'Santé. Les autres partenaires sont ciblés : aucun partenariat n'est présenté comme conclu." });
    // Acteurs du projet
    const lx = MX, lw = 6.3;
    d.text(s, "LES ACTEURS DU PROJET", { x: lx, y: 1.55, w: lw, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.blue, charSpacing: 2 });
    d.card(s, lx, 2.0, lw, 1.55, { fill: C.white });
    d.logo(s, "luke", lx + 0.4, 2.5, 0.55);
    d.pill(s, "Porteur du projet ICARE", lx + lw - 2.75, 2.55, 2.4, 0.44, { fill: C.navy, color: C.white, size: 11 });
    const partners = [["kcs", "Partenaire pour le développement", 0.62], ["risklogics", "Partenaire data science", 0.46]];
    partners.forEach(([k, role, h], i) => {
      const x = lx + i * (lw / 2 + 0.1), w = lw / 2 - 0.1;
      d.card(s, x, 3.85, w, 2.7, { fill: C.white });
      d.logoW(s, k, x + 0.4, 4.25, Math.min(w - 0.8, h * d.L[k].ratio));
      d.line(s, x + 0.4, 5.45, x + w - 0.4, 5.45, { color: C.line });
      d.text(s, role, { x: x + 0.4, y: 5.6, w: w - 0.8, h: 0.6, fontFace: F.sub, fontSize: 13, color: C.navy, valign: "middle" });
    });
    // Partenaires ciblés
    const rx = lx + lw + 0.5, rw = W - MX - rx;
    d.text(s, "PARTENAIRES STRATÉGIQUES CIBLÉS", { x: rx, y: 1.55, w: rw, h: 0.3, fontFace: F.sub, fontSize: 10, color: C.blue, charSpacing: 2 });
    const groups = [
      ["Institutions et profession", [["TbBuildingBank", "État de Côte d'Ivoire"], ["TbCertificate", "Ordres des médecins et des pharmaciens"], ["TbStethoscope", "Syndicats des médecins privés"], ["TbBuildingHospital", "Association des cliniques privées"]]],
      ["Interopérabilité et normes", [["TbArrowsExchange", "Interop'Santé (LukeHealthTech est membre)"], ["TbShieldCheck", "ANS"], ["TbWorld", "IHE"]]],
    ];
    let y = 2.0;
    for (const [g, items] of groups) {
      const gh = 0.5 + items.length * 0.5;
      d.rect(s, rx, y, rw, gh, { fill: C.white, radius: 0.1, line: C.blue, dash: "dash" });
      d.text(s, g, { x: rx + 0.3, y: y + 0.12, w: rw - 0.6, h: 0.3, fontFace: F.sub, fontSize: 11.5, color: C.navy });
      for (let i = 0; i < items.length; i++) {
        const yy = y + 0.5 + i * 0.5;
        await d.tile(s, items[i][0], rx + 0.3, yy + 0.02, 0.36, { bg: C.mist, fg: C.blue });
        d.text(s, items[i][1], { x: rx + 0.82, y: yy, w: rw - 1.05, h: 0.4, fontSize: 11.5, color: C.text, valign: "middle" });
      }
      y += gh + 0.22;
    }
    d.legendStatus(s, ["project"], rx, y + 0.05, { labels: { project: "Pointillés : partenariats recherchés" } });
  }
};
