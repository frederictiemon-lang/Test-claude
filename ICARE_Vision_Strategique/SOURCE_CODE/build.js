// Génère ICARE_Vision_Strategique.pptx : node build.js
const path = require("path");
const pptxgen = require("pptxgenjs");
const { prepareAssets } = require("./lib/assets");
const { THEME, defineLayouts, Deck } = require("./lib/ds");

const OUT = path.join(__dirname, "..", "ICARE_Vision_Strategique.pptx");
const PARTS = ["part0", "part1", "part2", "part3", "part4", "part5", "part6", "annexes"];

(async () => {
  const L = await prepareAssets();
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Projet ICARE : Vision stratégique de la santé numérique";
  pres.subject = "Une plateforme e-santé au service de l'interopérabilité des acteurs de santé en Afrique";
  pres.author = "LukeHealthTech";
  pres.company = "LukeHealthTech";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  defineLayouts(pres, L);
  const d = new Deck(pres, L);
  const only = process.argv[2] ? process.argv[2].split(",") : PARTS;
  for (const p of PARTS) if (only.includes(p)) await require(`./slides/${p}`)(d);
  await pres.writeFile({ fileName: OUT });
  const { applyTheme } = require(process.env.APPLY_THEME || "./lib/apply_theme.js");
  await applyTheme(OUT, THEME);
  console.log(`OK ${d.n} diapositives -> ${OUT}`);
})().catch((e) => { console.error(e); process.exit(1); });
