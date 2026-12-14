// Génère le deck principal et le deck économique : node build.js [parties séparées par des virgules]
const path = require("path");
const pptxgen = require("pptxgenjs");
const { prepareAssets } = require("./lib/assets");
const { THEME, defineLayouts, Deck } = require("./lib/ds");

const DECKS = [
  { out: "VISION_STRATEGIQUE_ICARE_rv_3.pptx", title: "Projet ICARE : Vision stratégique de la santé numérique",
    parts: ["s0_intro", "s1_genese", "s2_vision", "s3_ecosysteme", "s4_plateforme", "s5_perspectives", "annexes"] },
  { out: "ICARE_Modele_Economique_rv_3.pptx", title: "Projet ICARE : Modèle économique (document distinct)", parts: ["economie"] },
];

(async () => {
  const L = await prepareAssets();
  const only = process.argv[2] ? process.argv[2].split(",") : null;
  for (const D of DECKS) {
    if (only && !D.parts.some((p) => only.includes(p))) continue;
    const pres = new pptxgen();
    pres.layout = "LAYOUT_WIDE";
    pres.title = D.title;
    pres.subject = "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique";
    pres.author = "LukeHealthTech";
    pres.company = "LukeHealthTech";
    pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
    defineLayouts(pres, L);
    const d = new Deck(pres, L);
    for (const p of D.parts) if (!only || only.includes(p)) await require(`./slides/${p}`)(d);
    const OUT = path.join(__dirname, "..", D.out);
    await pres.writeFile({ fileName: OUT });
    const { applyTheme } = require(process.env.APPLY_THEME || "./lib/apply_theme.js");
    await applyTheme(OUT, THEME);
    console.log(`OK ${d.n} diapositives -> ${OUT}`);
  }
})().catch((e) => { console.error(e); process.exit(1); });
