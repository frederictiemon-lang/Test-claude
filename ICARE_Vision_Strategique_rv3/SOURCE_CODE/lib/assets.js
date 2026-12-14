// Préparation des ressources graphiques : logos détourés, symbole ICARE, capture produit et icônes.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const tb = require("react-icons/tb");

const ROOT = path.join(__dirname, "..", "assets");
const SRC = path.join(ROOT, "sources");
const OUT = path.join(ROOT, "generated");
fs.mkdirSync(OUT, { recursive: true });

async function trim(src, dst, opts = {}) {
  await sharp(src).trim({ threshold: opts.threshold ?? 12 }).png().toFile(dst);
  return sharp(dst).metadata();
}

// Isole le symbole carré du logo ICARE (partie supérieure droite du fichier fourni), sans le modifier.
async function extractMark(src, dst) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
  for (let y = 0; y < info.height * 0.495; y++) {
    for (let x = Math.floor(info.width * 0.36); x < info.width; x++) {
      const a = data[(y * info.width + x) * 4 + 3];
      if (a > 40) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    }
  }
  await sharp(src).extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 }).png().toFile(dst);
  return sharp(dst).metadata();
}

async function prepareAssets() {
  const L = {};
  const meta = async (key, file, m) => { L[key] = { path: file, ratio: m.width / m.height, w: m.width, h: m.height }; };
  await meta("icare", path.join(OUT, "icare_logo.png"), await trim(path.join(SRC, "logo_icare_hd.png"), path.join(OUT, "icare_logo.png")));
  await meta("icareMark", path.join(OUT, "icare_mark.png"), await extractMark(path.join(SRC, "logo_icare_hd.png"), path.join(OUT, "icare_mark.png")));
  await meta("luke", path.join(OUT, "luke_logo.png"), await trim(path.join(SRC, "logo_lukehealthtech_hd.png"), path.join(OUT, "luke_logo.png")));
  await meta("kcs", path.join(OUT, "kcs_logo.png"), await trim(path.join(SRC, "logo_kcs.png"), path.join(OUT, "kcs_logo.png")));
  await meta("risklogics", path.join(OUT, "risklogics_logo.png"), await trim(path.join(SRC, "logo_risklogics.jpg"), path.join(OUT, "risklogics_logo.png"), { threshold: 30 }));
  const shot = path.join(OUT, "icare_dashboard.png");
  await sharp(path.join(SRC, "capture_tableau_de_bord.png")).extract({ left: 0, top: 0, width: 1916, height: 900 }).png().toFile(shot);
  L.dashboard = { path: shot, ratio: 1916 / 900 };
  return L;
}

const iconCache = new Map();
// Rend une icône Tabler en PNG (512 px) dans la couleur demandée, avec cache disque.
async function icon(name, color = "FFFFFF") {
  const key = `${name}_${color}`;
  if (iconCache.has(key)) return iconCache.get(key);
  const Comp = tb[name];
  if (!Comp) throw new Error(`Icône inconnue : ${name}`);
  const svg = renderToStaticMarkup(React.createElement(Comp, { size: 512, color: `#${color}`, strokeWidth: 1.7 }));
  const file = path.join(OUT, "icons", `${key}.png`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file)) await sharp(Buffer.from(svg)).resize(384, 384).png().toFile(file);
  iconCache.set(key, file);
  return file;
}

module.exports = { prepareAssets, icon };
