// Document distinct : annexes économiques (diffusion restreinte).
const { C, F, W, H, MX } = require("../lib/ds");
const { table } = require("./common");

module.exports = async (d) => {
  const SEC = "Annexes économiques";
  const K = "Annexes économiques · Diffusion restreinte";

  // ---------- Couverture ----------
  {
    const s = d.slide("full", SEC, { notes: "Ce document rassemble les éléments économiques du projet ICARE, sortis du corps de la présentation principale : offres et options de revenus, prévisions financières et besoin de financement. Tous les chiffres sont des prévisions issues du business plan, pas des résultats réalisés." });
    d.rect(s, W / 2, 0, W / 2, H, { fill: C.navy });
    d.network(s, W / 2 + 0.6, 0.7, W / 2 - 1.2, H - 1.4, { scale: 1.1 });
    d.logoW(s, "icare", MX, 0.75, 1.6);
    d.text(s, "PROJET ICARE", { x: MX, y: 2.55, w: 5.8, h: 0.3, fontFace: F.sub, fontSize: 11, charSpacing: 3, color: C.cyan });
    d.text(s, "Annexes économiques", { x: MX, y: 2.9, w: 5.8, h: 0.9, fontFace: F.title, fontSize: 34, color: C.navy });
    d.text(s, "Offres, options de revenus et prévisions financières", { x: MX, y: 3.85, w: 5.8, h: 0.5, fontFace: F.sub, fontSize: 15, color: C.text });
    d.pill(s, "DIFFUSION RESTREINTE", MX, 4.65, 2.6, 0.38, { fill: C.white, line: C.blue, color: C.blue, size: 10.5 });
    d.text(s, "Document complémentaire à « Vision stratégique de la santé numérique ». Révision 2 · Décembre 2026", { x: MX, y: 5.3, w: 5.8, h: 0.55, fontSize: 11, color: C.mute });
    d.logo(s, "luke", MX, 6.3, 0.45);
  }

  // ---------- Offres et options de revenus ----------
  {
    const s = d.slide("tint", SEC, { title: "Offres et options de revenus", kicker: K, notes: "Options de revenus estimées pour 407 établissements privés (objectif de 20 % du marché privé), en F CFA, selon trois modes : location annuelle, acquisition et maintenance annuelle. À droite, les conditions commerciales proposées aux partenaires pour le SIH web multi tenant. Ce sont des estimations du business plan." });
    d.h(s, "Options de revenus pour 407 établissements privés (F CFA, prévisions)", { x: MX, y: 1.5, w: 8.3, h: 0.4, fontSize: 14 });
    const rows = [
      ["Niveau 1", "377", "94 250 000", "942 500 000", "942 500 000", "94 250 000", "94 250 000"],
      ["Niveau 2", "27", "27 000 000", "202 500 000", "270 000 000", "20 250 000", "27 000 000"],
      ["Niveau 3", "3", "6 000 000", "36 000 000", "90 000 000", "3 600 000", "9 000 000"],
      ["Total", "407", "127 250 000", "1 181 000 000", "1 302 500 000", "118 100 000", "130 250 000"],
    ];
    const tw = 8.3;
    table(d, s, ["Niveau", "Établ.", "Location annuelle", "Acquisition min.", "Acquisition max.", "Maintenance min.", "Maintenance max."], rows,
      { x: MX, y: 2.0, w: tw, colW: [1.0, 0.75, 1.3, 1.3, 1.3, 1.3, 1.35], rowH: [0.55, 0.45, 0.45, 0.45, 0.45], size: 10.5, hsize: 10, zebra: C.white });
    d.h(s, "Modes de facturation", { x: MX, y: 4.6, w: tw, h: 0.4, fontSize: 14 });
    d.bullets(s, [
      "1 licence gratuite pour les cabinets médicaux de trois médecins au plus",
      "Accès par abonnement ou par acquisition, selon le niveau et le nombre de lits",
      "Accès gratuit pour le SAMU et le GSPM",
      "Quote-part sur certaines transactions financières (paiement des actes)",
    ], MX, 5.08, tw, { size: 12, gap: 0.08 });
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.navy });
    d.text(s, "OFFRE PARTENAIRES SIH", { x: x + 0.3, y: 1.75, w: w - 0.6, h: 0.3, fontFace: F.sub, fontSize: 9.5, color: C.sky, charSpacing: 2 });
    d.text(s, "Un SIH web multi tenant", { x: x + 0.3, y: 2.1, w: w - 0.6, h: 0.5, fontFace: F.title, fontSize: 16, color: C.white });
    ["1 licence gratuite pour 1 site, sans limitation du nombre d'utilisateurs", "25 % de remise sur les licences de sites supplémentaires", "Règlement de 20 % puis 36 mensualités pour chaque licence site", "Reporting consolidé non facturé pour les acquisitions groupe de plus de 5 sites"].forEach((t, i) => {
      const y = 2.8 + i * 0.95;
      d.line(s, x + 0.3, y - 0.08, x + w - 0.3, y - 0.08, { color: C.navy3, width: 0.75 });
      d.text(s, t, { x: x + 0.3, y, w: w - 0.6, h: 0.8, fontSize: 12, color: C.onDark });
    });
  }

  // ---------- Prévisions financières ----------
  {
    const s = d.slide("light", SEC, { title: "Prévisions financières 2023-2028", kicker: K, notes: "Compte d'exploitation prévisionnel de 2023 à 2028, en F CFA, issu du business plan. Il s'agit de prévisions initiales, pas de résultats réalisés. Le besoin de financement est une levée de fonds de 200 millions de F CFA, avec 10 millions de fonds propres et des investissements de 65 millions en 2023 et 35 millions en 2024. Les premières années de ces prévisions sont passées : elles devront être actualisées." });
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
    const tw = 9.3;
    table(d, s, ["F CFA", ...yrs], data, { x: MX, y: 1.5, w: tw, colW: [2.7, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1], rowH: 0.37, size: 10, hsize: 10.5 });
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.cloud, shadow: false });
    d.pill(s, "PRÉVISIONS", x + 0.3, 1.75, 1.55, 0.34, { fill: C.white, line: C.blue, dash: "dash", color: C.blue, size: 10 });
    const kp = [["200 M", "F CFA de levée de fonds"], ["10 M", "F CFA de fonds propres"], ["65 M + 35 M", "F CFA d'investissements en 2023 et 2024"], ["182 M", "F CFA de coût global estimé"]];
    kp.forEach(([v, l], i) => {
      const y = 2.3 + i * 1.08;
      d.text(s, v, { x: x + 0.3, y, w: w - 0.6, h: 0.5, fontFace: F.num, bold: true, fontSize: 20, color: C.blue });
      d.text(s, l, { x: x + 0.3, y: y + 0.5, w: w - 0.6, h: 0.45, fontSize: 11, color: C.text });
    });
  }
};
