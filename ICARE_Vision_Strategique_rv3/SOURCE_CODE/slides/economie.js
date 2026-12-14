// Document économique distinct : offres et prévisions financières (séparé du deck stratégique, arbitrage de la réunion du 14 décembre).
const { C, F, W, H, MX } = require("../lib/ds");
const { table } = require("./common");

module.exports = async (d) => {
  const SEC = "Modèle économique";
  const K = "Document économique · Prévisions";

  // ---------- 1. Couverture ----------
  {
    const s = d.slide("full", SEC, { notes: "Document économique distinct du deck stratégique, conformément à l'arbitrage de la réunion du 14 décembre. Il rassemble les offres, les options de revenus et les prévisions financières initiales. Les montants sont des prévisions, pas des résultats réalisés." });
    const px = 7.6;
    d.rect(s, px, 0, W - px, H, { fill: C.navy });
    d.circle(s, W - 2.2, -1.2, 3.8, { fill: C.navy2, transparency: 30 });
    d.logo(s, "icare", MX + 0.1, 0.7, 1.6);
    d.text(s, "PROJET ICARE", { x: MX + 0.1, y: 2.75, w: 6, h: 0.3, fontSize: 12, bold: true, color: C.cyan, charSpacing: 5 });
    d.text(s, "MODÈLE ÉCONOMIQUE ET PRÉVISIONS FINANCIÈRES", { x: MX + 0.1, y: 3.15, w: 6.6, h: 1.45, fontFace: F.head, fontSize: 30, bold: true, color: C.navy, valign: "top", lineSpacingMultiple: 0.95 });
    d.text(s, "Document distinct du deck de vision stratégique. Montants en F CFA, à titre prévisionnel.", { x: MX + 0.1, y: 4.75, w: 6.4, h: 0.75, fontSize: 16, color: C.slate });
    d.text(s, "UNE INITIATIVE PORTÉE PAR", { x: MX + 0.1, y: 6.12, w: 3, h: 0.22, fontSize: 9, bold: true, color: C.mute, charSpacing: 2.5 });
    d.logo(s, "luke", MX + 0.1, 6.48, 0.55);
    const items = [["TbReceipt", "Offres et options de revenus", "Location, acquisition, maintenance ; offre partenaires SIH"], ["TbChartLine", "Prévisions financières", "Compte d'exploitation prévisionnel 2023 à 2028 ; besoin de financement"]];
    for (let i = 0; i < 2; i++) {
      const y = 2.3 + i * 1.65, x = px + 0.6, w = W - px - 1.2;
      d.rect(s, x, y, w, 1.35, { fill: C.navy2, radius: 0.12 });
      await d.tile(s, items[i][0], x + 0.3, y + 0.35, 0.65, { bg: C.cyan });
      d.text(s, items[i][1], { x: x + 1.2, y: y + 0.22, w: w - 1.4, h: 0.4, fontFace: F.head, fontSize: 15, bold: true, color: C.white });
      d.text(s, items[i][2], { x: x + 1.2, y: y + 0.65, w: w - 1.4, h: 0.55, fontSize: 12, color: "C9DDEB" });
    }
    d.pill(s, "PRÉVISIONS INITIALES", px + 0.6, 5.9, 3.2, 0.36, { fill: C.orangeSoft, color: "B4561C", bold: true, size: 10.5 });
  }

  // ---------- 2. Offres ----------
  {
    const s = d.slide("tint", SEC, { title: "Offres et options de revenus", kicker: K, notes: "Options de revenus estimées pour 407 établissements privés (objectif de 20 % du marché privé), en F CFA, selon trois modes : location annuelle, acquisition et maintenance annuelle. À droite, les conditions commerciales proposées aux partenaires pour le SIH web multi tenant." });
    d.text(s, "Options de revenus pour 407 établissements privés (F CFA, prévisions)", { x: MX, y: 1.5, w: 8.2, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const rows = [
      ["Niveau 1", "377", "94 250 000", "942 500 000", "942 500 000", "94 250 000", "94 250 000"],
      ["Niveau 2", "27", "27 000 000", "202 500 000", "270 000 000", "20 250 000", "27 000 000"],
      ["Niveau 3", "3", "6 000 000", "36 000 000", "90 000 000", "3 600 000", "9 000 000"],
      ["Total", "407", "127 250 000", "1 181 000 000", "1 302 500 000", "118 100 000", "130 250 000"],
    ];
    const tw = 8.3, num = Array(7).fill("right"); num[0] = "left";
    table(d, s, ["Niveau", "Établ.", "Location annuelle", "Acquisition min.", "Acquisition max.", "Maintenance min.", "Maintenance max."], rows, { x: MX, y: 2.0, w: tw, colW: [1.0, 0.75, 1.3, 1.3, 1.3, 1.3, 1.35], rowH: [0.55, 0.45, 0.45, 0.45, 0.45], size: 11, hsize: 10.5, align: num, boldRows: [3], highlight: [3] });
    d.text(s, "Modes de facturation", { x: MX, y: 4.6, w: tw, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    ["1 licence gratuite pour les cabinets médicaux de trois médecins au plus", "Accès par abonnement ou par acquisition, selon le niveau et le nombre de lits", "Accès gratuit pour le SAMU et le GSPM", "Quote-part sur certaines transactions financières (paiement des actes)"].forEach((t, i) => {
      const y = 5.05 + i * 0.4;
      d.circle(s, MX + 0.05, y + 0.12, 0.12, { fill: C.cyan });
      d.text(s, t, { x: MX + 0.3, y, w: tw - 0.3, h: 0.36, fontSize: 12, color: C.ink, valign: "middle" });
    });
    // Offre partenaires SIH
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.navy });
    d.text(s, "OFFRE PARTENAIRES SIH", { x: x + 0.3, y: 1.75, w: w - 0.6, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    d.text(s, "Un SIH web multi tenant", { x: x + 0.3, y: 2.1, w: w - 0.6, h: 0.5, fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    ["1 licence gratuite pour 1 site, sans limitation du nombre d'utilisateurs", "25 % de remise sur les licences de sites supplémentaires", "Règlement de 20 % puis 36 mensualités pour chaque licence site", "Reporting consolidé non facturé pour les acquisitions groupe de plus de 5 sites"].forEach((t, i) => {
      const y = 2.8 + i * 0.95;
      d.line(s, x + 0.3, y - 0.08, x + w - 0.3, y - 0.08, { color: "2C5A82", width: 0.75 });
      d.text(s, t, { x: x + 0.3, y, w: w - 0.6, h: 0.8, fontSize: 12.5, color: "D6E6F2" });
    });
  }

  // ---------- 3. Prévisions ----------
  {
    const s = d.slide("light", SEC, { title: "Prévisions financières détaillées", kicker: K, notes: "Compte d'exploitation prévisionnel de 2023 à 2028, en F CFA. Il s'agit de prévisions initiales, pas de résultats réalisés. Le besoin de financement est une levée de fonds de 200 millions de F CFA, avec 10 millions de fonds propres et des investissements de 65 millions en 2023 et 35 millions en 2024." });
    const fmt = (v) => (v < 0 ? "-" : "") + Math.abs(v).toLocaleString("fr-FR").replace(/[  ]/g, " ");
    const yrs = ["2023", "2024", "2025", "2026", "2027", "2028"];
    const data = [
      ["Chiffre d'affaires", 20000000, 127000000, 146050000, 167957500, 193151125, 212466238],
      ["Autres achats", 5500000, 5775000, 8225000, 8636250, 9068063, 9521466],
      ["Services extérieurs", 75000000, 45200000, 10400000, 10608000, 10820160, 11036563],
      ["Impôts et taxes", 5000000, 5000000, 5000000, 5000000, 5000000, 5000000],
      ["Valeur ajoutée", -65500000, 71025000, 122425000, 143713250, 168262903, 186908209],
      ["Salaires", 13000000, 13000000, 13000000, 13000000, 13000000, 13000000],
      ["Excédent brut d'exploitation", -78500000, 58025000, 109425000, 130713250, 155262903, 173908209],
      ["Dotations aux amortissements", 5000000, 5000000, 5000000, 5000000, 5000000, 5000000],
      ["Résultat d'exploitation", -83500000, 53025000, 104425000, 125713250, 150262903, 168908209],
      ["Frais financiers", 2015129, 2418155, 2901786, 3482143, 4178571, 5014286],
      ["Résultat net", -85515129, 50606845, 101523214, 122231107, 146084331, 163893923],
      ["Capacité d'autofinancement", -80515129, 55606845, 106523214, 127231107, 151084331, 168893923],
    ].map((r) => [r[0], ...r.slice(1).map(fmt)]);
    const tw = 9.3, al = ["left", ...Array(6).fill("right")];
    table(d, s, ["F CFA", ...yrs], data, { x: MX, y: 1.5, w: tw, colW: [2.7, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1], rowH: 0.37, size: 10.5, hsize: 10.5, align: al, boldRows: [0, 6, 10], highlight: [0, 10] });
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.cloud, shadow: false });
    d.pill(s, "PRÉVISIONS", x + 0.3, 1.75, 1.55, 0.34, { fill: C.orangeSoft, color: C.orange, bold: true, size: 10.5 });
    const kp = [["200 M", "F CFA de levée de fonds"], ["10 M", "F CFA de fonds propres"], ["65 M + 35 M", "F CFA d'investissements en 2023 et 2024"], ["182 M", "F CFA de coût global estimé"]];
    kp.forEach(([v, l], i) => {
      const y = 2.3 + i * 1.08;
      d.text(s, v, { x: x + 0.3, y, w: w - 0.6, h: 0.5, fontFace: F.head, fontSize: 20, bold: true, color: C.blue });
      d.text(s, l, { x: x + 0.3, y: y + 0.5, w: w - 0.6, h: 0.45, fontSize: 11.5, color: C.slate });
    });
  }

};
