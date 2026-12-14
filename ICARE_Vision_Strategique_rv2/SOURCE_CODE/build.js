// Génère les deux présentations : node build.js [principale|economie] [parties]
//   ICARE_Vision_Strategique.pptx          présentation principale et annexes
//   ICARE_Annexes_Economiques.pptx         annexes économiques, diffusion restreinte
const path = require("path");
const pptxgen = require("pptxgenjs");
const { prepareAssets } = require("./lib/assets");
const { THEME, defineLayouts, Deck } = require("./lib/ds");
const { applyTheme } = require("./lib/apply_theme.js");

const DECKS = {
  principale: {
    file: "ICARE_Vision_Strategique.pptx",
    title: "Projet ICARE : vision stratégique de la santé numérique",
    parts: ["p0_ouverture", "p1_genese", "p2_vision", "p3_ecosysteme", "p4_plateforme", "p5_perspectives", "annexes"],
  },
  economie: {
    file: "ICARE_Annexes_Economiques.pptx",
    title: "Projet ICARE : annexes économiques",
    parts: ["economie"],
  },
};

async function build(key, L, only) {
  const cfg = DECKS[key];
  const out = path.join(__dirname, "..", cfg.file);
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = cfg.title;
  pres.subject = "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique";
  pres.author = "LukeHealthTech";
  pres.company = "LukeHealthTech";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  defineLayouts(pres, L);
  const d = new Deck(pres, L);
  for (const p of cfg.parts) if (!only || only.includes(p)) await require(`./slides/${p}`)(d);
  await pres.writeFile({ fileName: out });
  await applyTheme(out, THEME);
  console.log(`OK ${d.n} diapositives -> ${out}`);
}

(async () => {
  const L = await prepareAssets();
  const which = process.argv[2] ? [process.argv[2]] : Object.keys(DECKS);
  const only = process.argv[3] ? process.argv[3].split(",") : null;
  for (const k of which) await build(k, L, only);
})().catch((e) => { console.error(e); process.exit(1); });
