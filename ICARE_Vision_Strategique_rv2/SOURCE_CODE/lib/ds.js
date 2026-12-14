// Système de design ICARE (révision 2) : palette, typographie Manrope, gabarits et composants.
const { icon } = require("./assets");

// Palette demandée, avec quelques teintes dérivées des mêmes bleus.
const C = {
  cyan: "21A9D6",   // bleu principal : innovation, modernité
  blue: "086BAF",   // bleu profond : confiance
  navy: "102B46",   // bleu nuit : profondeur
  white: "FFFFFF",
  cloud: "F3F6F9",  // gris clair
  text: "465466",   // gris texte
  // Teintes dérivées
  navy2: "18395A", navy3: "234B70", sky: "8FD3EC", mist: "E5F4FA", ice: "D3ECF7",
  line: "D8E1E9", mute: "8593A3", onDark: "C5D6E4",
};

const THEME = {
  name: "ICARE",
  headFontFace: "Manrope ExtraBold",
  bodyFontFace: "Manrope",
  colors: {
    dk1: C.navy, lt1: C.white, dk2: C.navy, lt2: C.cloud,
    accent1: C.cyan, accent2: C.blue, accent3: C.navy3, accent4: C.text, accent5: C.sky, accent6: C.navy2,
    hlink: C.blue, folHlink: C.navy3,
  },
};

const F = { title: "Manrope ExtraBold", sub: "Manrope SemiBold", body: "Manrope", num: "Manrope" };
const W = 13.333, H = 7.5, MX = 0.65;
const FOOT = "PROJET ICARE  ·  VISION STRATÉGIQUE DE LA SANTÉ NUMÉRIQUE";

function defineLayouts(pres, L) {
  const footer = (dark) => [
    { image: { x: MX, y: 7.02, w: 0.22, h: 0.22, path: L.icareMark.path } },
    { text: { text: FOOT, options: {
      x: MX + 0.32, y: 7.0, w: 7, h: 0.26, margin: 0, fontFace: F.sub, fontSize: 7.5, charSpacing: 1.5,
      color: dark ? "7F9AB3" : C.mute, valign: "middle" } } },
  ];
  const title = (dark) => ({ placeholder: { options: {
    name: "title", type: "title", x: MX, y: 0.62, w: W - 2 * MX, h: 0.7, margin: 0,
    fontFace: F.title, fontSize: 26, color: dark ? C.white : C.navy, valign: "top", align: "left" }, text: "" } });
  const num = (dark) => ({ x: W - MX - 0.6, y: 7.0, w: 0.6, h: 0.26, fontFace: F.sub, fontSize: 8.5, color: dark ? "7F9AB3" : C.mute, align: "right", valign: "middle", margin: 0 });
  pres.defineSlideMaster({ title: "ICARE Contenu clair", background: { color: C.white }, objects: [...footer(false), title(false)], slideNumber: num(false) });
  pres.defineSlideMaster({ title: "ICARE Contenu teinte", background: { color: C.cloud }, objects: [...footer(false), title(false)], slideNumber: num(false) });
  pres.defineSlideMaster({ title: "ICARE Contenu sombre", background: { color: C.navy }, objects: [...footer(true), title(true)], slideNumber: num(true) });
  pres.defineSlideMaster({ title: "ICARE Transition", background: { color: C.navy }, objects: [], slideNumber: num(true) });
  pres.defineSlideMaster({ title: "ICARE Pleine page", background: { color: C.white }, objects: [] });
}

const shadow = (o = {}) => ({ type: "outer", blur: o.blur ?? 12, offset: o.offset ?? 2, angle: 90, color: C.navy, opacity: o.opacity ?? 0.08 });

// Statuts : le plein signale l'existant, le pointillé ce qui reste à réaliser.
const STATUS = {
  ok: { label: "Disponible", fill: C.cyan, color: C.white, line: C.cyan },
  wip: { label: "En cours", fill: C.blue, color: C.white, line: C.blue },
  todo: { label: "Non disponible", fill: C.white, color: C.text, line: C.mute, dash: "dash" },
  project: { label: "En projet", fill: C.white, color: C.blue, line: C.blue, dash: "dash" },
  na: { label: "Statut non renseigné", fill: C.cloud, color: C.text, line: C.line },
};

// Estimation du nombre de lignes d'un texte (largeur moyenne d'un caractère Manrope : 0,0073 pouce par point).
function wrapLines(t, size, w) {
  const cap = w / (size * 0.0073);
  const words = t.replace(/-/g, "- ").split(/\s+/).filter(Boolean);
  let lines = 1, cur = 0;
  for (const wd of words) {
    const add = (cur ? 1 : 0) + wd.length;
    if (cur && cur + add > cap) { lines++; cur = wd.length; } else cur += add;
  }
  return lines;
}

class Deck {
  constructor(pres, L) { this.pres = pres; this.L = L; this.n = 0; this.sections = new Set(); }

  slide(layout, section, { title, kicker, notes } = {}) {
    const master = { light: "ICARE Contenu clair", tint: "ICARE Contenu teinte", dark: "ICARE Contenu sombre", divider: "ICARE Transition", full: "ICARE Pleine page" }[layout];
    if (!this.sections.has(section)) { this.pres.addSection({ title: section }); this.sections.add(section); }
    const s = this.pres.addSlide({ masterName: master, sectionTitle: section });
    s._dark = layout === "dark" || layout === "divider";
    if (title) s.addText(title, { placeholder: "title" });
    if (kicker) this.text(s, kicker.toUpperCase(), { x: MX, y: 0.3, w: 9, h: 0.24, fontFace: F.sub, fontSize: 9.5, color: s._dark ? C.sky : C.cyan, charSpacing: 2.5 });
    if (notes) s.addNotes(notes);
    this.n++;
    return s;
  }

  text(s, t, o = {}) {
    s.addText(t, { isTextBox: true, margin: 0, fontFace: F.body, fontSize: 13, color: s._dark ? C.white : C.text, valign: "top", lineSpacingMultiple: 1.05, ...o });
  }

  // Titre de bloc (Manrope SemiBold / ExtraBold)
  h(s, t, o = {}) {
    this.text(s, t, { fontFace: o.strong ? F.title : F.sub, fontSize: 15, color: s._dark ? C.white : C.navy, ...o });
  }

  rect(s, x, y, w, h, o = {}) {
    const rounded = o.radius !== undefined && o.radius > 0;
    s.addShape(rounded ? this.pres.shapes.ROUNDED_RECTANGLE : this.pres.shapes.RECTANGLE, {
      x, y, w, h, ...(rounded ? { rectRadius: o.radius } : {}),
      fill: o.fill ? { color: o.fill, transparency: o.transparency ?? 0 } : { type: "none" },
      line: o.line ? { color: o.line, width: o.lineW ?? 1, dashType: o.dash } : { type: "none" },
      ...(o.shadow ? { shadow: shadow(o.shadow === true ? {} : o.shadow) } : {}),
      ...(o.name ? { objectName: o.name } : {}),
    });
  }

  card(s, x, y, w, h, o = {}) {
    this.rect(s, x, y, w, h, { fill: o.fill ?? C.white, line: o.line, radius: o.radius ?? 0.1, shadow: o.shadow ?? true, lineW: o.lineW, dash: o.dash });
  }

  circle(s, x, y, d, o = {}) {
    s.addShape(this.pres.shapes.OVAL, {
      x, y, w: d, h: d,
      fill: o.fill ? { color: o.fill, transparency: o.transparency ?? 0 } : { type: "none" },
      line: o.line ? { color: o.line, width: o.lineW ?? 1, dashType: o.dash } : { type: "none" },
      ...(o.shadow ? { shadow: shadow(o.shadow === true ? {} : o.shadow) } : {}),
    });
  }

  async icon(s, name, x, y, size, color) {
    s.addImage({ path: await icon(name, color), x, y, w: size, h: size });
  }

  // Motif ICARE : icône dans un carré arrondi, écho du symbole du logo.
  async tile(s, name, x, y, size, o = {}) {
    const bg = o.bg ?? C.cyan, fg = o.fg ?? C.white;
    this.rect(s, x, y, size, size, { fill: bg, radius: size * 0.26, shadow: o.shadow, line: o.line, lineW: o.lineW, dash: o.dash });
    const p = size * (o.pad ?? 0.22);
    await this.icon(s, name, x + p, y + p, size - 2 * p, fg);
  }

  async round(s, name, x, y, d, o = {}) {
    this.circle(s, x, y, d, { fill: o.bg ?? C.cyan, line: o.line, lineW: o.lineW, shadow: o.shadow, dash: o.dash });
    const p = d * (o.pad ?? 0.25);
    await this.icon(s, name, x + p, y + p, d - 2 * p, o.fg ?? C.white);
  }

  line(s, x1, y1, x2, y2, o = {}) {
    s.addShape(this.pres.shapes.LINE, {
      x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(Math.abs(x2 - x1), 0.001), h: Math.max(Math.abs(y2 - y1), 0.001),
      flipH: x2 < x1, flipV: y2 < y1,
      line: { color: o.color ?? C.line, width: o.width ?? 1.25, dashType: o.dash, beginArrowType: o.begin, endArrowType: o.end, transparency: o.transparency },
    });
  }

  pill(s, t, x, y, w, h, o = {}) {
    this.rect(s, x, y, w, h, { fill: o.fill ?? C.mist, radius: h / 2, line: o.line, dash: o.dash, lineW: o.lineW });
    this.text(s, t, { x, y, w, h, align: "center", valign: "middle", fontSize: o.size ?? 10.5, fontFace: o.font ?? F.sub, color: o.color ?? C.navy });
  }

  status(s, key, x, y, w = 1.6, h = 0.3, size = 9.5) {
    const st = STATUS[key];
    this.pill(s, st.label, x, y, w, h, { fill: st.fill, color: st.color, line: st.line, dash: st.dash, size });
  }

  // Petite légende du code visuel plein / pointillé.
  legendStatus(s, keys, x, y, o = {}) {
    let px = x;
    for (const k of keys) {
      const st = STATUS[k];
      this.rect(s, px, y + 0.04, 0.34, 0.2, { fill: st.fill, line: st.line, dash: st.dash, radius: 0.1 });
      const label = o.labels?.[k] ?? st.label;
      const w = 0.25 + label.length * 0.075;
      this.text(s, label, { x: px + 0.44, y, w, h: 0.28, fontSize: 9.5, valign: "middle", color: s._dark ? C.onDark : C.text });
      px += 0.44 + w + 0.3;
    }
  }

  logo(s, key, x, y, h) {
    const l = this.L[key];
    s.addImage({ path: l.path, x, y, h, w: h * l.ratio });
    return h * l.ratio;
  }

  logoW(s, key, x, y, w) {
    const l = this.L[key];
    s.addImage({ path: l.path, x, y, w, h: w / l.ratio });
    return w / l.ratio;
  }

  // Grand chiffre clé (Manrope Bold) et sa légende.
  stat(s, value, label, x, y, w, o = {}) {
    this.text(s, value, { x, y, w, h: o.vh ?? 0.8, fontFace: F.num, bold: true, fontSize: o.size ?? 40, color: o.color ?? C.cyan, valign: "bottom" });
    this.text(s, label, { x, y: y + (o.vh ?? 0.8) + 0.08, w, h: o.lh ?? 0.65, fontSize: o.lsize ?? 12, color: o.lcolor ?? (s._dark ? C.onDark : C.text) });
  }

  // Liste à puces sobres (pastille bleue). Hauteur de chaque élément estimée selon la longueur du texte.
  bullets(s, items, x, y, w, o = {}) {
    const size = o.size ?? 12.5, dot = o.dot ?? C.cyan, lh = size * 1.28 / 72, gap = o.gap ?? 0.12;
    let yy = y;
    items.forEach((t) => {
      const lines = o.rh ? 1 : wrapLines(t, size, w - 0.24);
      const h = o.rh ?? lines * lh + 0.04;
      this.circle(s, x, yy + lh / 2 - 0.05, 0.1, { fill: o.hollow ? undefined : dot, line: o.hollow ? dot : undefined, lineW: 1.2 });
      this.text(s, t, { x: x + 0.24, y: yy, w: w - 0.24, h, fontSize: size, color: o.color ?? (s._dark ? C.onDark : C.text) });
      yy += h + gap;
    });
    return yy;
  }

  // Constellation de nœuds reliés : motif de l'interopérabilité (décor des couvertures et transitions).
  network(s, x, y, w, h, o = {}) {
    const pts = [
      [0.08, 0.22], [0.3, 0.08], [0.55, 0.2], [0.82, 0.1], [0.95, 0.38], [0.7, 0.45], [0.42, 0.5],
      [0.18, 0.6], [0.05, 0.88], [0.35, 0.82], [0.62, 0.75], [0.88, 0.7], [0.78, 0.95], [0.5, 0.97],
    ].map(([a, b]) => [x + a * w, y + b * h]);
    const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [5, 6], [6, 1], [6, 7], [7, 0], [7, 8], [8, 9], [9, 6], [9, 10], [10, 5], [10, 11], [11, 4], [11, 12], [12, 13], [13, 9], [13, 10]];
    for (const [a, b] of links) this.line(s, pts[a][0], pts[a][1], pts[b][0], pts[b][1], { color: o.lineColor ?? C.navy3, width: 1 });
    pts.forEach(([px, py], i) => {
      const r = (i % 4 === 0 ? 0.16 : i % 3 === 0 ? 0.11 : 0.07) * (o.scale ?? 1);
      this.circle(s, px - r, py - r, 2 * r, { fill: i % 5 === 0 ? (o.hot ?? C.cyan) : (o.dot ?? C.navy3) });
    });
  }
}

module.exports = { C, THEME, F, W, H, MX, defineLayouts, Deck, shadow, STATUS };
