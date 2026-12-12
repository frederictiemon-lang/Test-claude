// Partie V : clients, offres, modèle économique, marché et finances (diapositives 31 à 34).
const { C, F, W, MX, THEME } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "V. Modèle économique";
  const K = "Partie V · Clients et modèle économique";

  // ---------- 31. Clients ----------
  {
    const s = d.slide("light", SEC, { title: "Des clients et bénéficiaires bien identifiés", kicker: K, notes: "La plateforme s'adresse d'abord au secteur privé de la santé, puis au marché public avec l'État de Côte d'Ivoire. Chaque segment dispose d'une relation adaptée : accès payant, licence gratuite pour les petits cabinets, accès gratuit pour le SAMU et le GSPM, application mobile gratuite pour les patients." });
    const seg = [
      ["TbStethoscope", "Pharmacies et médecins", "Accès payant à la plateforme"],
      ["TbBuildingHospital", "Cliniques privées", "Accès payant à la plateforme"],
      ["TbBuildingCommunity", "Centres de santé de 1er niveau", "Licence gratuite si trois médecins au plus"],
      ["TbBuildingCommunity", "Centres de santé de 2e et 3e niveau", "Accès payant à la plateforme"],
      ["TbTruckDelivery", "Grossistes répartiteurs", "Logiciel de gestion de leur stock"],
      ["TbAmbulance", "SAMU et GSPM", "Accès gratuit à la plateforme"],
      ["TbTruck", "Transport médicalisé", "Connexion avec les patients et les structures de santé"],
      ["TbMicroscope", "Laboratoires et imagerie", "Faciliter la téléexpertise"],
    ];
    const cols = 4, gx = 0.22, gy = 0.22, cw = (W - 2 * MX - (cols - 1) * gx) / cols, ch = 1.6;
    for (let i = 0; i < seg.length; i++) {
      const x = MX + (i % cols) * (cw + gx), y = 1.5 + Math.floor(i / cols) * (ch + gy);
      d.card(s, x, y, cw, ch, { fill: C.cloud, shadow: false });
      await d.tile(s, seg[i][0], x + 0.22, y + 0.22, 0.5, { bg: C.white, fg: C.blue, line: C.line });
      d.text(s, seg[i][1], { x: x + 0.88, y: y + 0.17, w: cw - 1.0, h: 0.62, fontFace: F.head, fontSize: 13, bold: true, color: C.navy, valign: "middle" });
      d.text(s, seg[i][2], { x: x + 0.22, y: y + 0.92, w: cw - 0.44, h: 0.6, fontSize: 12, color: C.slate });
    }
    // Bandeau patients et priorités
    const y = 5.2;
    d.card(s, MX, y, 6.0, 1.5, { fill: C.navy });
    await d.round(s, "TbUsers", MX + 0.3, y + 0.35, 0.8, { bg: C.orange });
    d.text(s, "Patients", { x: MX + 1.35, y: y + 0.2, w: 4.4, h: 0.45, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    d.text(s, "Application mobile gratuite et accès à des campagnes de prévention.", { x: MX + 1.35, y: y + 0.68, w: 4.4, h: 0.65, fontSize: 12.5, color: "D6E6F2" });
    const x2 = MX + 6.3, w2 = W - MX - x2;
    d.card(s, x2, y, w2, 1.5, { fill: C.mist, shadow: false });
    d.text(s, "PRIORITÉS DE CONQUÊTE", { x: x2 + 0.3, y: y + 0.2, w: w2 - 0.6, h: 0.3, fontSize: 10.5, bold: true, color: C.blue, charSpacing: 2 });
    [["1", "Le secteur privé de la santé"], ["2", "Le marché public, avec l'État de Côte d'Ivoire"]].forEach(([n, t], i) => {
      d.circle(s, x2 + 0.3, y + 0.6 + i * 0.42, 0.32, { fill: C.blue });
      d.text(s, n, { x: x2 + 0.3, y: y + 0.6 + i * 0.42, w: 0.32, h: 0.32, align: "center", valign: "middle", fontSize: 11, bold: true, color: C.white });
      d.text(s, t, { x: x2 + 0.8, y: y + 0.57 + i * 0.42, w: w2 - 1.1, h: 0.38, fontSize: 13, color: C.ink, valign: "middle" });
    });
  }

  // ---------- 32. Offres ----------
  {
    const s = d.slide("tint", SEC, { title: "Une offre modulée selon le profil des structures", kicker: K, notes: "Trois niveaux : des accès gratuits pour les petits cabinets, le SAMU, le GSPM et les patients ; un accès payant par abonnement ou par acquisition, facturé selon le niveau de l'établissement et son nombre de lits ; des services associés, dont le service data et une quote-part sur certaines transactions financières." });
    const offers = [
      { t: "Accès gratuits", ic: "TbGift", col: C.cyan, dark: false, items: ["1 licence gratuite pour les cabinets médicaux de trois médecins au plus", "Accès gratuit pour le SAMU et le GSPM", "Application mobile gratuite pour les patients"] },
      { t: "Accès payant", ic: "TbKey", col: C.orange, dark: true, items: ["Accès par abonnement (location annuelle)", "Ou accès par acquisition, avec maintenance annuelle", "Facturation selon le niveau de l'établissement et le nombre de lits"] },
      { t: "Services associés", ic: "TbDatabase", col: C.blue, dark: false, items: ["Service data pour les études en économie de la santé", "Quote-part sur certaines transactions financières (paiement des actes par les patients)", "Installation et reprise de données gratuites pour les clients des logiciels existants"] },
    ];
    const gx = 0.35, cw = (W - 2 * MX - 2 * gx) / 3;
    for (let i = 0; i < 3; i++) {
      const o = offers[i], x = MX + i * (cw + gx), y = o.dark ? 1.45 : 1.65, h = o.dark ? 5.25 : 4.85;
      d.card(s, x, y, cw, h, { fill: o.dark ? C.navy : C.white, shadow: o.dark ? true : { blur: 6, opacity: 0.08 } });
      await d.round(s, o.ic, x + 0.35, y + 0.35, 0.8, { bg: o.col });
      d.text(s, o.t, { x: x + 0.35, y: y + 1.3, w: cw - 0.7, h: 0.5, fontFace: F.head, fontSize: 19, bold: true, color: o.dark ? C.white : C.navy });
      o.items.forEach((t, j) => {
        const yy = y + 2.0 + j * 0.95;
        d.line(s, x + 0.35, yy - 0.08, x + cw - 0.35, yy - 0.08, { color: o.dark ? "2C5A82" : C.line, width: 0.75 });
        offerRow(d, s, x, yy, cw, t, o);
      });
    }
  }

  // ---------- 33. Modèle économique ----------
  {
    const s = d.slide("light", SEC, { title: "Le modèle économique", kicker: K, notes: "Lecture du modèle économique : des partenaires institutionnels et professionnels, une proposition de valeur centrée sur le rapprochement entre praticiens et populations et sur l'interopérabilité, quatre sources de revenus (abonnement, licence, vente de données, quote-part sur certaines transactions) et une structure de coûts dominée par les salaires, le développement de la plateforme et les charges de fonctionnement." });
    const top = 1.5, hTop = 3.35, gx = 0.15;
    const cw = (W - 2 * MX - 4 * gx) / 5;
    const blocks = [
      ["Partenaires clés", "TbUsersGroup", "État, ordres des médecins et des pharmaciens, syndicats et associations du privé, Interop'Santé, ANS, IHE, grossistes, SAMU et GSPM, laboratoires, imagerie, mutuelles"],
      ["Activités et ressources", "TbSettings", "Gestion de la plateforme, traitement des données ; équipe de développement, gestion de projets, agents commerciaux, infographes, livreurs de médicaments"],
      ["Proposition de valeur", "TbHeartHandshake", "Rapprocher les praticiens des populations, réduire la mobilité du patient et l'asymétrie d'information, promouvoir l'interopérabilité, améliorer la qualité des soins"],
      ["Relation et canaux", "TbSpeakerphone", "Sites internet, réseaux sociaux, brochures, médias, influenceurs, partenariats avec les opérateurs de téléphonie"],
      ["Segments", "TbTarget", "Pharmacies et médecins, cliniques privées, centres de santé des trois niveaux, grossistes, SAMU et GSPM, transport médicalisé, laboratoires, imagerie"],
    ];
    for (let i = 0; i < 5; i++) {
      const x = MX + i * (cw + gx), hi = i === 2;
      d.rect(s, x, top, cw, hTop, { fill: hi ? C.navy : C.cloud, radius: 0.1 });
      await d.tile(s, blocks[i][1], x + 0.18, top + 0.18, 0.44, { bg: hi ? C.cyan : C.white, fg: hi ? C.white : C.blue, line: hi ? undefined : C.line });
      d.text(s, blocks[i][0], { x: x + 0.18, y: top + 0.72, w: cw - 0.36, h: 0.55, fontFace: F.head, fontSize: 13, bold: true, color: hi ? C.white : C.navy });
      d.text(s, blocks[i][2], { x: x + 0.18, y: top + 1.3, w: cw - 0.36, h: hTop - 1.4, fontSize: 11.5, color: hi ? "D6E6F2" : C.slate });
    }
    const yb = top + hTop + 0.2, hb = 6.72 - yb, bw = (W - 2 * MX - gx) / 2;
    // Coûts
    d.rect(s, MX, yb, bw, hb, { fill: C.orangeSoft, radius: 0.1 });
    d.text(s, "Structure de coûts", { x: MX + 0.25, y: yb + 0.15, w: bw - 0.5, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    d.text(s, "Salaires, développement de la plateforme, externalisation des travaux, communication et publicité, loyer, matériels, charges administratives, conseils et assistance, assurances, impôts et taxes.", { x: MX + 0.25, y: yb + 0.6, w: bw - 0.5, h: hb - 0.7, fontSize: 12, color: C.ink });
    // Revenus
    const rx = MX + bw + gx;
    d.rect(s, rx, yb, bw, hb, { fill: C.mist, radius: 0.1 });
    d.text(s, "Sources de revenus", { x: rx + 0.25, y: yb + 0.15, w: bw - 0.5, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    ["Abonnement à la plateforme", "Paiement de la licence", "Vente de données", "Quote-part sur certaines transactions"].forEach((t, i) => {
      const px = rx + 0.25 + (i % 2) * ((bw - 0.6) / 2 + 0.1), py = yb + 0.65 + Math.floor(i / 2) * 0.5;
      d.pill(s, t, px, py, (bw - 0.6) / 2, 0.4, { fill: C.white, color: C.blue, bold: true, size: 11.5 });
    });
  }

  // ---------- 34. Marché et perspectives financières ----------
  {
    const s = d.slide("light", SEC, { title: "Marché visé et perspectives financières", kicker: K, notes: "Le secteur privé compte 2 036 établissements de santé. L'objectif est d'en équiper 20 %, soit 407 établissements. Les montants du graphique sont des prévisions initiales du compte d'exploitation, en millions de F CFA, et non des résultats réalisés. Le besoin de financement est une levée de fonds de 200 millions de F CFA." });
    // Entonnoir de marché
    const lx = MX, lw = 4.3;
    d.text(s, "MARCHÉ PRIVÉ VISÉ", { x: lx, y: 1.5, w: lw, h: 0.3, fontSize: 10.5, bold: true, color: C.cyan, charSpacing: 2 });
    const funnel = [["2 036", "établissements de santé privés recensés", C.navy, lw], ["20 %", "part de marché visée", C.blue, lw - 0.5], ["407", "établissements visés : 377 de niveau 1, 27 de niveau 2, 3 de niveau 3", C.cyan, lw - 1.0]];
    funnel.forEach(([v, l, col, w], i) => {
      const y = 1.95 + i * 1.1, x = lx + (lw - w) / 2;
      d.rect(s, x, y, w, 0.95, { fill: col, radius: 0.1 });
      d.text(s, v, { x: x + 0.2, y, w: 1.3, h: 0.95, fontFace: F.head, fontSize: 24, bold: true, color: C.white, valign: "middle" });
      d.text(s, l, { x: x + 1.45, y, w: w - 1.6, h: 0.95, fontSize: 11.5, color: C.white, valign: "middle" });
    });
    // Chiffres clés de financement
    const kp = [["200 M", "F CFA de levée de fonds recherchée"], ["182 M", "F CFA de coût global estimé du projet"]];
    kp.forEach(([v, l], i) => {
      const x = lx + i * (lw / 2 + 0.05), y = 5.35;
      d.rect(s, x, y, lw / 2 - 0.05, 1.35, { fill: C.cloud, radius: 0.1 });
      d.text(s, v, { x: x + 0.2, y: y + 0.12, w: lw / 2 - 0.4, h: 0.55, fontFace: F.head, fontSize: 22, bold: true, color: C.blue });
      d.text(s, l, { x: x + 0.2, y: y + 0.68, w: lw / 2 - 0.4, h: 0.6, fontSize: 11.5, color: C.slate });
    });
    // Graphique natif
    const gx0 = lx + lw + 0.45, gw = W - MX - gx0;
    d.rect(s, gx0, 1.5, gw, 5.2, { fill: C.white, radius: 0.1, line: C.line });
    d.text(s, "Compte d'exploitation prévisionnel", { x: gx0 + 0.3, y: 1.65, w: gw - 2.6, h: 0.4, fontFace: F.head, fontSize: 15, bold: true, color: C.navy });
    d.pill(s, "PRÉVISIONS", gx0 + gw - 1.85, 1.68, 1.55, 0.34, { fill: C.orangeSoft, color: C.orange, bold: true, size: 10.5 });
    d.text(s, "En millions de F CFA", { x: gx0 + 0.3, y: 2.05, w: 4, h: 0.3, fontSize: 11.5, color: C.slate });
    const yrs = ["2023", "2024", "2025", "2026", "2027", "2028"];
    const ca = [20000000, 127000000, 146050000, 167957500, 193151125, 212466238].map((v) => Math.round(v / 1e5) / 10);
    const rn = [-85515129, 50606845, 101523214, 122231107, 146084331, 163893923].map((v) => Math.round(v / 1e5) / 10);
    s.addChart(d.pres.charts.BAR, [
      { name: "Chiffre d'affaires", labels: yrs, values: ca },
      { name: "Résultat net", labels: yrs, values: rn },
    ], {
      x: gx0 + 0.15, y: 2.4, w: gw - 0.3, h: 4.2, barDir: "col", barGrouping: "clustered", barGapWidthPct: 60,
      chartColors: [THEME.colors.accent1, THEME.colors.dk2],
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0", dataLabelFontSize: 10, dataLabelColor: C.ink, dataLabelFontFace: "+mn-lt",
      catAxisLabelColor: C.slate, catAxisLabelFontSize: 11, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
      valAxisHidden: true, valGridLine: { color: "E6EEF4", size: 0.5 }, catGridLine: { style: "none" },
      showLegend: true, legendPos: "t", legendFontSize: 11, legendColor: C.slate, legendFontFace: "+mn-lt",
    });
  }
};

// Ligne d'offre avec coche (diapositive 32).
function offerRow(d, s, x, y, cw, t, o) {
  d.circle(s, x + 0.35, y + 0.08, 0.22, { fill: o.col });
  d.text(s, t, { x: x + 0.75, y, w: cw - 1.1, h: 0.8, fontSize: 12.5, color: o.dark ? C.white : C.ink });
}
