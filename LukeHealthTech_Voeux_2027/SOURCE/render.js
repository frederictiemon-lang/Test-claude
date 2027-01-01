// Exporte l'affiche en PNG : node render.js <dossier de sortie>
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const out = process.argv[2] || path.join(__dirname, "..");
  const browser = await chromium.launch();
  for (const [layout, w, h, name] of [["landscape", 3840, 2160, "LukeHealthTech_Voeux_2027_4K_paysage.png"], ["portrait", 2160, 3840, "LukeHealthTech_Voeux_2027_4K_portrait.png"]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.goto("file://" + path.join(__dirname, "poster.html") + "?layout=" + layout);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(out, name), clip: { x: 0, y: 0, width: w, height: h } });
    console.log("OK", name);
  }
  await browser.close();
})();
