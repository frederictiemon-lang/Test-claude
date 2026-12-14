// Éléments partagés entre les parties : diapositive de transition, cartes, tableaux.
const { C, F, W, H, MX } = require("../lib/ds");

// Diapositive de transition entre deux grandes parties.
function divider(d, section, num, title, lead, topics, notes) {
  const s = d.slide("divider", section, { notes });
  d.network(s, 7.9, 0.9, 4.9, 5.6, { scale: 1.05 });
  d.text(s, num, { x: MX, y: 1.25, w: 3, h: 1.3, fontFace: F.num, bold: true, fontSize: 80, color: C.cyan, valign: "top" });
  d.text(s, `PARTIE ${["I", "II", "III", "IV", "V"][+num - 1] ?? ""}`, { x: MX, y: 2.75, w: 5, h: 0.3, fontFace: F.sub, fontSize: 11, color: C.sky, charSpacing: 4 });
  d.text(s, title, { x: MX, y: 3.1, w: 6.9, h: 1.3, fontFace: F.title, fontSize: 32, color: C.white, valign: "top" });
  d.text(s, lead, { x: MX, y: 4.45, w: 6.5, h: 0.75, fontSize: 14, color: C.onDark });
  topics.forEach((t, i) => {
    const y = 5.45 + Math.floor(i / 2) * 0.38, x = MX + (i % 2) * 3.4;
    d.rect(s, x, y + 0.1, 0.14, 0.14, { fill: C.cyan, radius: 0.03 });
    d.text(s, t, { x: x + 0.3, y, w: 3.05, h: 0.34, fontSize: 11.5, color: C.white, valign: "middle" });
  });
  return s;
}

// Tableau natif aux couleurs ICARE.
function table(d, s, head, rows, o) {
  const dark = s._dark;
  const hdr = head.map((t) => ({ text: t, options: { bold: true, fontFace: F.sub, color: C.white, fill: { color: o.headFill ?? C.navy }, fontSize: o.hsize ?? 11 } }));
  const body = rows.map((r, ri) => r.map((t, ci) => ({
    text: t,
    options: {
      fontSize: o.size ?? 10.5, fontFace: ci === 0 && o.firstBold !== false ? F.sub : F.body,
      color: ci === 0 && o.firstBold !== false ? C.navy : (o.colColor?.[ci] ?? C.text),
      fill: { color: ri % 2 ? C.white : (o.zebra ?? C.cloud) },
    },
  })));
  s.addTable([hdr, ...body], {
    x: o.x, y: o.y, w: o.w, colW: o.colW, rowH: o.rowH, margin: [0.06, 0.1, 0.06, 0.1],
    border: { type: "solid", pt: 0.75, color: dark ? C.navy3 : C.line }, valign: "middle", autoPage: false,
  });
}

// Dessine des pays (formes libres) avec un style par pays.
function drawCountries(d, s, countries, style) {
  for (const c of countries) {
    const st = style(c.name);
    s.addShape(d.pres.shapes.CUSTOM_GEOMETRY, {
      x: c.x, y: c.y, w: c.w, h: c.h, points: c.points,
      fill: { color: st.fill, transparency: st.transparency ?? 0 },
      line: { color: st.line, width: st.lineW ?? 0.5, dashType: st.dash },
      objectName: `Pays : ${c.name}`,
    });
  }
}

module.exports = { divider, table, drawCountries };
