// Partie V : perspectives et prochaines étapes (diapositives 26 et 27).
const { C, F, W, MX } = require("../lib/ds");
const { africaFeatures, projectCountries, FR_NAMES } = require("../lib/map");
const { drawCountries } = require("./common");

module.exports = async (d) => {
  const SEC = "V. Perspectives";
  const K = "Partie V · Perspectives";

  // ---------- 26. Prochaines étapes ----------
  {
    const s = d.slide("dark", SEC, { title: "Perspectives : les prochaines étapes", kicker: K, notes: "Point de départ : le SIH web ICARE en version v1.13.9 et une application mobile dont les premières fonctions sont disponibles. Les étapes suivantes reprennent la démarche prévue : consolider les moyens, déployer dans le secteur privé à partir d'un site pilote, étendre au marché public et aux services de données, puis rayonner en zone UEMOA et CEMAC. Ces étapes ne sont pas datées et aucune n'est présentée comme réalisée. Le montant de la levée de fonds figure dans le document économique distinct." });
    const steps = [
      { k: "AUJOURD'HUI", t: "Une base opérationnelle", ic: "TbFlag", col: C.orange, items: ["SIH web ICARE v1.13.9", "Application mobile : rendez-vous, historique des consultations, disponibilité des médecins"] },
      { k: "ÉTAPE 1", t: "Consolider", ic: "TbStack2", col: C.cyan, items: ["Levée de fonds (détail dans le document économique)", "Intrants matériels et humains, formation de l'équipe", "Équipe commerciale et stratégie marketing"] },
      { k: "ÉTAPE 2", t: "Déployer dans le privé", ic: "TbBuildingHospital", col: C.cyan, items: ["Site pilote pour des tests en situation réelle", "Déploiement progressif : objectif de 20 % du marché privé", "Reprise gratuite des données des clients existants"] },
      { k: "ÉTAPE 3", t: "Étendre", ic: "TbArrowsExchange", col: C.cyan, items: ["Marché public avec l'État de Côte d'Ivoire", "ICARE en open source pour les cliniques, bases synchronisées", "Données collectées à des fins statistiques"] },
      { k: "ÉTAPE 4", t: "Rayonner", ic: "TbWorld", col: C.cyan, items: ["Zones UEMOA et CEMAC", "Référentiel de certification sous-régional", "Hébergeur de données de santé"] },
    ];
    const n = steps.length, step = (W - 2 * MX) / n, ly = 2.35;
    d.line(s, MX + step / 2, ly, W - MX - step / 2, ly, { color: "2C5A82", width: 2.5 });
    d.line(s, MX + step / 2, ly, MX + step * 1.5, ly, { color: C.orange, width: 2.5, dash: "dash" });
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
  }

  // ---------- 27. Expansion sous-régionale ----------
  {
    const s = d.slide("light", SEC, { title: "Perspectives d'expansion sous-régionale", kicker: K, notes: "Au-delà de la Côte d'Ivoire, quatre pays sont visés : le Burkina Faso, le Mali, le Niger et le Bénin. Quatre leviers sont envisagés : s'appuyer sur des partenaires locaux, mobiliser des relais institutionnels, adapter l'offre à chaque marché et interconnecter les plateformes. Il s'agit de perspectives : aucune implantation n'est présentée comme réalisée." });
    const all = africaFeatures();
    const targets = ["Burkina Faso", "Mali", "Niger", "Benin"];
    const fit = all.filter((f) => [...targets, "Côte d'Ivoire"].includes(f.properties.name));
    const box = { x: MX, y: 1.45, w: 6.5, h: 4.8 };
    d.rect(s, box.x, box.y, box.w, box.h, { fill: "DCEEF8", radius: 0.12 });
    const countries = projectCountries(all, box, { fitFeatures: fit, tol: 0.006, clip: true });
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.orange, line: C.white, lineW: 1 } :
      targets.includes(n) ? { fill: C.cyan, line: C.white, lineW: 1 } : { fill: "F3F7FA", line: "BFD3E1", lineW: 0.5 });
    const ci = countries.find((c) => c.name === "Côte d'Ivoire");
    for (const t of targets) {
      const c = countries.find((k) => k.name === t);
      if (!c) continue;
      d.line(s, ci.cx, ci.cy, c.cx, c.cy, { color: C.orange, width: 2, dash: "dash", end: "triangle" });
    }
    for (const c of countries) {
      if (c.name !== "Côte d'Ivoire" && !targets.includes(c.name)) continue;
      const nm = FR_NAMES[c.name], big = c.name !== "Benin";
      d.rect(s, c.cx - 0.62, c.cy + 0.12, 1.24, 0.28, { fill: C.white, radius: 0.14, transparency: 10 });
      d.text(s, nm, { x: c.cx - 0.62, y: c.cy + 0.12, w: 1.24, h: 0.28, align: "center", valign: "middle", fontSize: big ? 10 : 9, bold: true, color: c.name === "Côte d'Ivoire" ? "B4561C" : C.navy });
    }
    [[C.orange, "Côte d'Ivoire : point de départ"], [C.cyan, "Pays visés (perspective)"]].forEach(([col, lab], i) => {
      d.rect(s, box.x + i * 3.2, 6.49, 0.2, 0.2, { fill: col, radius: 0.04 });
      d.text(s, lab, { x: box.x + 0.3 + i * 3.2, y: 6.45, w: 2.8, h: 0.28, fontSize: 11, color: C.ink, valign: "middle" });
    });
    // Leviers
    const x = 7.45, w = W - MX - x;
    d.text(s, "Quatre leviers d'expansion", { x, y: 1.45, w, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const lev = [
      ["TbUsersGroup", "Partenaires locaux", "Un appui sur des partenaires dans chaque pays."],
      ["TbBuildingBank", "Relais institutionnels", "Des relais auprès des institutions de chaque pays."],
      ["TbAdjustments", "Adaptation aux marchés", "Une offre adaptée à chaque marché."],
      ["TbArrowsExchange", "Interconnexion des plateformes", "Des plateformes interconnectées d'un pays à l'autre."],
    ];
    for (let i = 0; i < 4; i++) {
      const y = 2.0 + i * 1.12;
      d.card(s, x, y, w, 0.98, { fill: C.cloud, shadow: false });
      await d.tile(s, lev[i][0], x + 0.22, y + 0.2, 0.58, { bg: i % 2 ? C.blue : C.cyan });
      d.text(s, lev[i][1], { x: x + 1.0, y: y + 0.12, w: w - 1.15, h: 0.36, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
      d.text(s, lev[i][2], { x: x + 1.0, y: y + 0.48, w: w - 1.15, h: 0.42, fontSize: 11.5, color: C.slate });
    }
    d.pill(s, "Perspectives : aucune implantation n'est présentée comme réalisée", x, 6.42, w, 0.34, { fill: C.orangeSoft, color: "B4561C", size: 10.5, bold: true });
  }
};
