// Système de design ICARE : palette, typographie, gabarits et composants réutilisables.
const { icon } = require("./assets");

// Couleurs extraites du logo ICARE (24AAE1, 0F75BB) et déclinaisons.
const C = {
  cyan: "24AAE1", blue: "0F75BB", navy: "0A2B47", navy2: "12406A", ink: "17293B",
  slate: "506274", mute: "8496A8", line: "D5E3EC", mist: "EAF6FC", cloud: "F3F7FA",
  white: "FFFFFF", orange: "EE7D37", orangeSoft: "FDEEE3", cyanSoft: "D2EEFA", blueSoft: "DCEAF6",
  cyanDeep: "1A8FC2",
  // Couleurs fonctionnelles (groupes de la diapositive application mobile, statuts)
  green: "3E9B4F", greenSoft: "E4F3E2", greenLine: "8CC97F", rose: "D9434F", roseSoft: "FDE9EA", roseLine: "F0A3A8", blueLine: "9DBBE0", blueBubble: "E5EEFA",
};

const THEME = {
  name: "ICARE",
  headFontFace: "Arial",
  bodyFontFace: "Calibri",
  colors: {
    dk1: C.ink, lt1: C.white, dk2: C.navy, lt2: C.mist,
    accent1: C.cyan, accent2: C.blue, accent3: C.orange, accent4: C.slate, accent5: "7FD0F0", accent6: C.navy2,
    hlink: C.blue, folHlink: C.navy2,
  },
};

const F = { head: "Arial", body: "Calibri" };
const W = 13.333, H = 7.5, MX = 0.6;

function defineLayouts(pres, L) {
  const footer = (dark) => [
    { image: { x: MX, y: 7.0, w: 0.24, h: 0.24, path: L.icareMark.path } },
    { text: { text: "PROJET ICARE  ·  VISION STRATÉGIQUE DE LA SANTÉ NUMÉRIQUE", options: {
      x: MX + 0.34, y: 6.98, w: 7, h: 0.28, margin: 0, fontFace: F.body, fontSize: 8, charSpacing: 1.5,
      color: dark ? "9FC3DD" : C.mute, valign: "middle" } } },
  ];
  const title = (dark) => ({ placeholder: { options: {
    name: "title", type: "title", x: MX, y: 0.55, w: W - 2 * MX, h: 0.72, margin: 0,
    fontFace: F.head, fontSize: 28, bold: true, color: dark ? C.white : C.navy, valign: "top", align: "left" }, text: "" } });
  const num = (dark) => ({ x: W - MX - 0.6, y: 6.98, w: 0.6, h: 0.28, fontFace: F.body, fontSize: 9, color: dark ? "9FC3DD" : C.mute, align: "right", valign: "middle", margin: 0 });
  pres.defineSlideMaster({ title: "ICARE Contenu clair", background: { color: C.white }, objects: [...footer(false), title(false)], slideNumber: num(false) });
  pres.defineSlideMaster({ title: "ICARE Contenu teinte", background: { color: C.cloud }, objects: [...footer(false), title(false)], slideNumber: num(false) });
  pres.defineSlideMaster({ title: "ICARE Contenu sombre", background: { color: C.navy }, objects: [...footer(true), title(true)], slideNumber: num(true) });
  pres.defineSlideMaster({ title: "ICARE Pleine page", background: { color: C.white }, objects: [] });
}

const shadow = (o = {}) => ({ type: "outer", blur: o.blur ?? 10, offset: o.offset ?? 2, angle: 90, color: C.navy, opacity: o.opacity ?? 0.12 });

// Estimation du nombre de lignes d'un texte en Calibri (largeur moyenne d'un caractère : 0,0068 pouce par point).
function wrapLines(t, size, w) {
  const cap = w / (size * 0.0068);
  let lines = 0;
  for (const para of String(t).split("\n")) {
    lines++;
    let cur = 0;
    for (const wd of para.replace(/-/g, "- ").split(/\s+/).filter(Boolean)) {
      const add = (cur ? 1 : 0) + wd.length;
      if (cur && cur + add > cap) { lines++; cur = wd.length; } else cur += add;
    }
  }
  return lines;
}

class Deck {
  constructor(pres, L) { this.pres = pres; this.L = L; this.n = 0; }

  slide(layout, section, { title, kicker, notes } = {}) {
    const master = { light: "ICARE Contenu clair", tint: "ICARE Contenu teinte", dark: "ICARE Contenu sombre", full: "ICARE Pleine page" }[layout];
    this.sections = this.sections || new Set();
    if (!this.sections.has(section)) { this.pres.addSection({ title: section }); this.sections.add(section); }
    const s = this.pres.addSlide({ masterName: master, sectionTitle: section });
    s._dark = layout === "dark";
    if (title) s.addText(title, { placeholder: "title" });
    if (kicker) this.text(s, kicker.toUpperCase(), { x: MX, y: 0.26, w: 9, h: 0.26, fontSize: 10.5, bold: true, color: s._dark ? "7FD0F0" : C.cyan, charSpacing: 2.5 });
    if (notes) s.addNotes(notes);
    this.n++;
    return s;
  }

  text(s, t, o = {}) {
    s.addText(t, { isTextBox: true, margin: 0, fontFace: F.body, fontSize: 14, color: s._dark ? C.white : C.ink, valign: "top", ...o });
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
    this.rect(s, x, y, w, h, { fill: o.fill ?? C.white, line: o.line, radius: o.radius ?? 0.12, shadow: o.shadow ?? true, lineW: o.lineW });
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
    this.rect(s, x, y, size, size, { fill: bg, radius: size * 0.24, shadow: o.shadow, line: o.line });
    const p = size * (o.pad ?? 0.2);
    await this.icon(s, name, x + p, y + p, size - 2 * p, fg);
  }

  async round(s, name, x, y, d, o = {}) {
    this.circle(s, x, y, d, { fill: o.bg ?? C.cyan, line: o.line, lineW: o.lineW, shadow: o.shadow });
    const p = d * (o.pad ?? 0.24);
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
    this.rect(s, x, y, w, h, { fill: o.fill ?? C.mist, radius: h / 2, line: o.line });
    this.text(s, t, { x, y, w, h, align: "center", valign: "middle", fontSize: o.size ?? 11, bold: o.bold ?? false, color: o.color ?? C.navy, fontFace: o.font ?? F.body });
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

  // Liste à puces : la hauteur de chaque élément est estimée par simulation du retour à la ligne.
  bullets(s, items, x, y, w, o = {}) {
    const size = o.size ?? 12.5, dot = o.dot ?? C.cyan, lh = size * 1.22 / 72, gap = o.gap ?? 0.1;
    let yy = y;
    for (const t of items) {
      const h = wrapLines(t, size, w - 0.26) * lh + 0.04;
      this.circle(s, x, yy + lh / 2 - 0.055, 0.11, { fill: o.hollow ? undefined : dot, line: o.hollow ? dot : undefined, lineW: 1.25 });
      this.text(s, t, { x: x + 0.26, y: yy, w: w - 0.26, h, fontSize: size, color: o.color ?? (s._dark ? "D6E6F2" : C.slate), bold: o.bold });
      yy += h + gap;
    }
    return yy;
  }

  // Grand numéro / chiffre clé.
  stat(s, value, label, x, y, w, o = {}) {
    this.text(s, value, { x, y, w, h: o.vh ?? 0.75, fontFace: F.head, fontSize: o.size ?? 40, bold: true, color: o.color ?? C.cyan, valign: "bottom" });
    this.text(s, label, { x, y: y + (o.vh ?? 0.75) + 0.06, w, h: o.lh ?? 0.6, fontSize: o.lsize ?? 12, color: o.lcolor ?? (s._dark ? "C9DDEB" : C.slate) });
  }
}

module.exports = { C, THEME, F, W, H, MX, defineLayouts, Deck, shadow, wrapLines };
