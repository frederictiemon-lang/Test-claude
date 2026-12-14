// Partie V : perspectives et prochaines étapes.
const { C, F, W, H, MX } = require("../lib/ds");
const { africaFeatures, projectCountries, UEMOA, FR_NAMES } = require("../lib/map");
const { divider, drawCountries } = require("./common");

const PRIO = ["Burkina Faso", "Mali", "Niger", "Benin"];

module.exports = async (d) => {
  const SEC = "V. Perspectives";
  const K = "Partie V · Perspectives";
  const all = africaFeatures();

  divider(d, SEC, "05", "Perspectives et prochaines étapes",
    "Une progression par étapes : consolider, déployer dans le privé, s'étendre au public, puis rayonner dans la sous-région.",
    ["Les étapes du développement", "Pays prioritaires", "Partenariats locaux", "Conclusion"],
    "Cinquième partie : où va le projet. Aucune des étapes présentées ici n'est datée ni réalisée.");

  // ---------- Étapes ----------
  {
    const s = d.slide("light", SEC, { title: "Quatre étapes pour passer du produit à la référence régionale", kicker: K, notes: "Point de départ : le SIH web iCARE en version v1.13.9 et une application mobile dont les premières fonctions sont disponibles. Étape 1, consolider : levée de fonds, intrants matériels et humains, formation de l'équipe, équipe commerciale et stratégie marketing. Étape 2, déployer dans le secteur privé à partir d'un site pilote, avec un objectif de 20 % du marché privé et la reprise gratuite des données des clients existants. Étape 3, étendre au marché public avec l'État de Côte d'Ivoire, proposer ICARE en open source pour les cliniques avec des bases synchronisées et exploiter les données à des fins statistiques. Étape 4, rayonner en zone UEMOA et CEMAC avec la certification visée, le référentiel sous-régional et le rôle d'hébergeur de données de santé. Ces étapes ne sont pas datées ; les montants figurent dans le document économique distinct." });
    const steps = [
      { tag: "AUJOURD'HUI", ic: "TbFlag", t: "Une base opérationnelle", items: ["SIH web iCARE, version v1.13.9", "Application mobile : premières fonctions disponibles"], now: true },
      { tag: "ÉTAPE 1", ic: "TbStack2", t: "Consolider", items: ["Levée de fonds", "Intrants matériels et humains, formation de l'équipe", "Équipe commerciale et stratégie marketing"] },
      { tag: "ÉTAPE 2", ic: "TbBuildingHospital", t: "Déployer dans le privé", items: ["Site pilote pour des tests en situation réelle", "Objectif : 20 % du marché privé", "Reprise gratuite des données des clients existants"] },
      { tag: "ÉTAPE 3", ic: "TbBuildingCommunity", t: "S'étendre au public", items: ["Marché public avec l'État de Côte d'Ivoire", "ICARE en open source pour les cliniques, bases synchronisées", "Données collectées à des fins statistiques"] },
      { tag: "ÉTAPE 4", ic: "TbWorld", t: "Rayonner", items: ["Zones UEMOA et CEMAC", "Certification ANS visée et référentiel sous-régional", "Hébergeur de données de santé"] },
    ];
    const n = steps.length, gap = 0.22, cw = (W - 2 * MX - (n - 1) * gap) / n, y0 = 1.5;
    d.line(s, MX + cw / 2, y0 + 0.42, W - MX - cw / 2, y0 + 0.42, { color: C.ice, width: 3 });
    for (let i = 0; i < n; i++) {
      const st = steps[i], x = MX + i * (cw + gap);
      await d.round(s, st.ic, x + cw / 2 - 0.42, y0, 0.84, st.now ? { bg: C.navy } : { bg: C.white, fg: C.blue, line: C.blue, lineW: 1.5, dash: "dash" });
      const cy = y0 + 1.05;
      d.card(s, x, cy, cw, 3.85, st.now ? { fill: C.navy } : { fill: C.white, line: C.blue, lineW: 1, dash: "dash", shadow: false });
      d.text(s, st.tag, { x: x + 0.25, y: cy + 0.25, w: cw - 0.5, h: 0.26, fontFace: F.sub, fontSize: 9.5, charSpacing: 2, color: st.now ? C.sky : C.cyan });
      d.text(s, st.t, { x: x + 0.25, y: cy + 0.55, w: cw - 0.5, h: 0.7, fontFace: F.title, fontSize: 16, color: st.now ? C.white : C.navy, valign: "top" });
      d.bullets(s, st.items, x + 0.25, cy + 1.3, cw - 0.4, { size: 11.5, gap: 0.16, hollow: !st.now, color: st.now ? C.onDark : C.text });
    }
    d.rect(s, MX, 6.62, 0.34, 0.2, { fill: C.navy, radius: 0.1 });
    d.text(s, "Réalisé", { x: MX + 0.44, y: 6.58, w: 1.0, h: 0.28, fontSize: 9.5, valign: "middle" });
    d.rect(s, MX + 1.6, 6.62, 0.34, 0.2, { fill: C.white, line: C.blue, dash: "dash", radius: 0.1 });
    d.text(s, "Étape prévue, non datée", { x: MX + 2.04, y: 6.58, w: 2.5, h: 0.28, fontSize: 9.5, valign: "middle" });
  }

  // ---------- Pays prioritaires ----------
  {
    const s = d.slide("tint", SEC, { title: "Burkina Faso, Mali, Niger et Bénin : les pays prioritaires", kicker: K, notes: "L'expansion sous-régionale part de la Côte d'Ivoire, pays d'ancrage du projet. Quatre pays sont désignés comme prioritaires : le Burkina Faso, le Mali, le Niger et le Bénin. Il s'agit de pays cibles : ICARE n'y est pas implanté à ce jour. Les autres pays de l'UEMOA et de la CEMAC restent dans le périmètre de la vision." });
    const box = { x: MX, y: 1.5, w: 6.6, h: 5.15 };
    const target = all.filter((f) => ["Côte d'Ivoire", ...PRIO].includes(f.properties.name));
    const countries = projectCountries(all, box, { fitFeatures: target, tol: 0.006, clip: true });
    d.rect(s, box.x, box.y, box.w, box.h, { fill: C.ice, radius: 0.12 });
    drawCountries(d, s, countries, (n) => n === "Côte d'Ivoire" ? { fill: C.navy, line: C.white, lineW: 0.75 } :
      PRIO.includes(n) ? { fill: C.cyan, line: C.navy, lineW: 1, dash: "dash" } :
      UEMOA.includes(n) ? { fill: C.sky, line: C.white, lineW: 0.75 } : { fill: C.cloud, line: C.ice, lineW: 0.5 });
    const off = { "Benin": [0.05, 0.1] };
    for (const c of countries) {
      if (!["Côte d'Ivoire", ...PRIO].includes(c.name)) continue;
      const [ox, oy] = off[c.name] || [0, 0];
      const small = c.name === "Benin";
      d.text(s, FR_NAMES[c.name], { x: c.cx + ox - 0.8, y: c.cy + oy - 0.14, w: 1.6, h: 0.28, align: "center", valign: "middle", fontFace: F.sub, fontSize: small ? 8.5 : 10.5, color: small ? C.navy : C.white });
    }
    const x = 7.65, w = W - MX - x;
    d.card(s, x, 1.5, w, 1.45, { fill: C.navy });
    d.text(s, "PAYS D'ANCRAGE", { x: x + 0.3, y: 1.7, w: w - 0.6, h: 0.26, fontFace: F.sub, fontSize: 9.5, charSpacing: 2, color: C.sky });
    d.text(s, "Côte d'Ivoire", { x: x + 0.3, y: 2.0, w: w - 0.6, h: 0.45, fontFace: F.title, fontSize: 18, color: C.white });
    d.text(s, "Base du projet, marché privé puis public.", { x: x + 0.3, y: 2.45, w: w - 0.6, h: 0.35, fontSize: 11.5, color: C.onDark });
    d.card(s, x, 3.15, w, 2.5, { fill: C.white, line: C.blue, dash: "dash", lineW: 1, shadow: false });
    d.text(s, "PAYS PRIORITAIRES", { x: x + 0.3, y: 3.35, w: w - 0.6, h: 0.26, fontFace: F.sub, fontSize: 9.5, charSpacing: 2, color: C.cyan });
    ["Burkina Faso", "Mali", "Niger", "Bénin"].forEach((t, i) => {
      const px = x + 0.3 + (i % 2) * ((w - 0.75) / 2 + 0.15), py = 3.8 + Math.floor(i / 2) * 0.82;
      d.pill(s, t, px, py, (w - 0.75) / 2, 0.6, { fill: C.mist, color: C.navy, size: 13 });
    });
    d.rect(s, x, 5.85, w, 0.8, { fill: C.white, radius: 0.1 });
    await d.icon(s, "TbInfoCircle", x + 0.25, 6.07, 0.36, C.blue);
    d.text(s, "Des pays cibles : ICARE n'y est pas implanté à ce jour.", { x: x + 0.8, y: 5.85, w: w - 1.0, h: 0.8, fontSize: 12, color: C.navy, valign: "middle" });
  }

  // ---------- Partenariats locaux ----------
  {
    const s = d.slide("light", SEC, { title: "S'appuyer sur des partenaires locaux dans chaque pays", kicker: K, notes: "L'entrée dans chaque pays repose sur des partenariats locaux : identifier des partenaires crédibles, s'appuyer sur des relais commerciaux et institutionnels, adapter l'offre aux réalités de chaque marché national, et étudier l'interconnexion des plateformes entre pays. Aucun partenaire n'est désigné à ce stade." });
    // Réseau : Côte d'Ivoire au centre, quatre pays autour
    const cx = 3.6, cy = 4.1, r = 1.95;
    const pts = [["Burkina Faso", -90], ["Mali", 180], ["Niger", 0], ["Bénin", 90]];
    for (const [, a] of pts) {
      const rad = (a * Math.PI) / 180;
      d.line(s, cx, cy, cx + r * Math.cos(rad), cy + r * Math.sin(rad), { color: C.cyan, width: 1.5, dash: "dash" });
    }
    d.circle(s, cx - 0.95, cy - 0.95, 1.9, { fill: C.navy, shadow: true });
    d.text(s, "Côte\nd'Ivoire", { x: cx - 0.9, y: cy - 0.5, w: 1.8, h: 1.0, align: "center", valign: "middle", fontFace: F.title, fontSize: 15, color: C.white });
    for (const [t, a] of pts) {
      const rad = (a * Math.PI) / 180, px = cx + r * Math.cos(rad), py = cy + r * Math.sin(rad);
      d.circle(s, px - 0.62, py - 0.62, 1.24, { fill: C.white, line: C.blue, lineW: 1.25, dash: "dash" });
      d.text(s, t, { x: px - 0.6, y: py - 0.3, w: 1.2, h: 0.6, align: "center", valign: "middle", fontFace: F.sub, fontSize: 10.5, color: C.navy });
    }
    const x = 7.0, w = W - MX - x;
    const items = [
      ["TbUserCheck", "Identifier des partenaires crédibles", "Des acteurs reconnus dans chaque pays visé."],
      ["TbBuildingBank", "S'appuyer sur des relais", "Des relais commerciaux et institutionnels pour accéder au marché."],
      ["TbAdjustmentsHorizontal", "Adapter l'offre", "Tenir compte des réalités de chaque marché national."],
      ["TbArrowsExchange", "Étudier l'interconnexion", "Examiner comment relier les plateformes entre pays."],
    ];
    for (let i = 0; i < items.length; i++) {
      const y = 1.55 + i * 1.28;
      d.card(s, x, y, w, 1.1, { fill: C.cloud, shadow: false });
      await d.tile(s, items[i][0], x + 0.25, y + 0.23, 0.64);
      d.text(s, items[i][1], { x: x + 1.15, y: y + 0.17, w: w - 1.35, h: 0.38, fontFace: F.sub, fontSize: 14, color: C.navy });
      d.text(s, items[i][2], { x: x + 1.15, y: y + 0.56, w: w - 1.35, h: 0.42, fontSize: 11.5, color: C.text });
    }
  }

  // ---------- Clôture ----------
  {
    const s = d.slide("full", SEC, { notes: "Pour conclure : ICARE propose une plateforme qui relie les acteurs de santé autour du patient, avec une ambition sous-régionale. Le slogan du projet résume l'intention : prendre soin de nos populations." });
    d.rect(s, W / 2, 0, W / 2, H, { fill: C.navy });
    d.network(s, W / 2 + 0.6, 0.7, W / 2 - 1.2, H - 1.4, { scale: 1.1 });
    d.logoW(s, "icare", MX, 0.75, 1.9);
    d.text(s, "Taking care of our people", { x: MX, y: 2.75, w: 5.8, h: 0.8, fontFace: F.title, fontSize: 30, color: C.navy });
    d.text(s, "Our people health matters", { x: MX, y: 3.55, w: 5.8, h: 0.55, fontFace: F.sub, fontSize: 18, color: C.cyan });
    d.text(s, "Merci de votre attention.", { x: MX, y: 4.4, w: 5.8, h: 0.4, fontSize: 14, color: C.text });
    d.text(s, "UNE INITIATIVE PORTÉE PAR", { x: MX, y: 5.75, w: 4, h: 0.26, fontFace: F.sub, fontSize: 9, charSpacing: 2, color: C.mute });
    d.logo(s, "luke", MX, 6.1, 0.5);
  }
};
