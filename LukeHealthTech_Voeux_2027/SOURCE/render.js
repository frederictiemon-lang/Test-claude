// Exporte les affiches en PNG : node render.js <dossier de sortie> [carre|paysage|portrait ...]
const { chromium } = require("playwright");
const path = require("path");
const JOBS = {
  photo: ["poster_photo.html", "", 3840, 3840, "LukeHealthTech_Voeux_2027_4K_carre_photo.png"],
  da: ["poster_da.html", "", 3072, 3840, "LukeHealthTech_Voeux_2027_4K_chiffres_illustres.png"],
  carre: ["poster_carre.html", "", 3840, 3840, "LukeHealthTech_Voeux_2027_4K_carre.png"],
  paysage: ["poster.html", "?layout=landscape", 3840, 2160, "LukeHealthTech_Voeux_2027_4K_paysage.png"],
  portrait: ["poster.html", "?layout=portrait", 2160, 3840, "LukeHealthTech_Voeux_2027_4K_portrait.png"],
};
(async () => {
  const out = process.argv[2] || path.join(__dirname, "..");
  const which = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(JOBS);
  const browser = await chromium.launch();
  for (const k of which) {
    const [file, q, w, h, name] = JOBS[k];
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.goto("file://" + path.join(__dirname, file) + q);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => window.__done !== false, null, { timeout: 30000 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(out, name), clip: { x: 0, y: 0, width: w, height: h } });
    console.log("OK", name);
  }
  await browser.close();
})();
