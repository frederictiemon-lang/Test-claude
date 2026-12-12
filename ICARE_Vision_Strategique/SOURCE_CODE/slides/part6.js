// Partie VI : perspectives (diapositive 35).
const { C, F, W, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "VI. Perspectives";
  const s = d.slide("dark", SEC, { title: "Perspectives : les prochaines étapes", kicker: "Partie VI · Perspectives", notes: "Point de départ : le SIH web iCARE en version v1.13.9 et une application mobile dont les premières fonctions sont disponibles. Les étapes suivantes reprennent la démarche prévue : consolider les moyens, déployer dans le secteur privé à partir d'un site pilote, étendre au marché public et aux services de données, puis rayonner en zone UEMOA et CEMAC avec la certification visée. Ces étapes ne sont pas datées et aucune n'est présentée comme réalisée." });
  const steps = [
    { k: "AUJOURD'HUI", t: "Une base opérationnelle", ic: "TbFlag", col: C.orange, items: ["SIH web iCARE v1.13.9", "Application mobile : rendez-vous, historique des consultations, disponibilité des médecins"] },
    { k: "ÉTAPE 1", t: "Consolider", ic: "TbStack2", col: C.cyan, items: ["Levée de fonds de 200 M F CFA", "Intrants matériels et humains, formation de l'équipe", "Équipe commerciale et stratégie marketing"] },
    { k: "ÉTAPE 2", t: "Déployer dans le privé", ic: "TbBuildingHospital", col: C.cyan, items: ["Site pilote pour des tests en situation réelle", "Déploiement progressif : objectif de 20 % du marché privé", "Reprise gratuite des données des clients existants"] },
    { k: "ÉTAPE 3", t: "Étendre", ic: "TbArrowsExchange", col: C.cyan, items: ["Marché public avec l'État de Côte d'Ivoire", "ICARE en open source pour les cliniques, bases synchronisées", "Données collectées à des fins statistiques"] },
    { k: "ÉTAPE 4", t: "Rayonner", ic: "TbWorld", col: C.cyan, items: ["Zones UEMOA et CEMAC", "Certification ANS et référentiel sous-régional", "Hébergeur de données de santé"] },
  ];
  const n = steps.length, step = (W - 2 * MX) / n, ly = 2.35;
  d.line(s, MX + step / 2, ly, W - MX - step / 2, ly, { color: "2C5A82", width: 2.5 });
  for (let i = 0; i < n; i++) {
    const st = steps[i], cx = MX + step * i + step / 2, cw = step - 0.2, x = cx - cw / 2;
    await d.round(s, st.ic, cx - 0.42, ly - 0.42, 0.84, { bg: st.col, line: C.navy, lineW: 4 });
    d.text(s, st.k, { x, y: 1.45, w: cw, h: 0.3, align: "center", fontSize: 10.5, bold: true, color: i === 0 ? C.orange : "7FD0F0", charSpacing: 2 });
    d.card(s, x, 3.05, cw, 3.65, { fill: i === 0 ? "1A5384" : C.navy2, shadow: false });
    d.text(s, st.t, { x: x + 0.2, y: 3.2, w: cw - 0.4, h: 0.65, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    st.items.forEach((t, j) => {
      const y = 3.95 + j * 0.88;
      d.line(s, x + 0.2, y - 0.06, x + cw - 0.2, y - 0.06, { color: "2C5A82", width: 0.75 });
      d.text(s, t, { x: x + 0.2, y, w: cw - 0.4, h: 0.8, fontSize: 11.5, color: "D6E6F2" });
    });
  }
};
