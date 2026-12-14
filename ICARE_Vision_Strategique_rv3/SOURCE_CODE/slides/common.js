// Éléments partagés : schéma de l'écosystème centré sur le patient, cartes, tableaux.
const { C, F, W, MX } = require("../lib/ds");

// Acteurs du schéma (repris de la couverture et de la diapositive écosystème de la révision 1).
const INNER = [
  ["TbStethoscope", "Cabinets et\ncliniques"], ["TbBuildingHospital", "Polycliniques\net hôpitaux"], ["TbMicroscope", "Laboratoires"],
  ["TbScan", "Imagerie"], ["TbPill", "Pharmacies"], ["TbAmbulance", "SAMU, SMUR,\nGSPM"],
];
const OUTER = [
  ["TbBuildingBank", "État de Côte d'Ivoire", "inst"], ["TbTruckDelivery", "Grossistes répartiteurs", "sout"],
  ["TbUmbrella", "Mutuelles d'assurance santé", "sout"], ["TbTruck", "Sociétés de transport médicalisé", "sout"],
  ["TbBriefcase", "Entreprises", "inst"], ["TbSchool", "Universités, organismes internationaux, banques", "sout"],
  ["TbBuildingFactory2", "Industries pharmaceutiques", "sout"],
];

// Schéma de l'écosystème : patient au centre, acteurs de santé sur l'anneau intérieur, acteurs de soutien et institutions sur l'anneau extérieur.
async function ecosystem(d, s, cx, cy, o = {}) {
  const dark = !!o.dark, RO = o.RO ?? 2.45, RI = o.RI ?? 1.5, disk = o.disk ?? 1.92;
  const instCol = dark ? "5FA8E0" : C.navy;
  d.circle(s, cx - RO, cy - RO, 2 * RO, { line: dark ? "3E78A6" : "AFC6D8", lineW: 1, dash: "dash" });
  // Rayons discrets vers les acteurs extérieurs
  const outerPos = OUTER.map((_, i) => { const a = (-90 + i * 360 / OUTER.length) * Math.PI / 180; return [cx + RO * Math.cos(a), cy + RO * Math.sin(a), a]; });
  for (const [x, y] of outerPos) d.line(s, cx, cy, x, y, { color: dark ? "24527D" : "D3E3EE", width: 0.75 });
  d.circle(s, cx - disk, cy - disk, 2 * disk, { fill: C.white, line: dark ? "2C6390" : C.cyanSoft, lineW: 1.5, shadow: dark ? undefined : { blur: 14, opacity: 0.1 } });
  d.circle(s, cx - disk + 0.12, cy - disk + 0.12, 2 * disk - 0.24, { line: "E3EEF5", lineW: 0.75, dash: "sysDot" });
  // Patient
  d.circle(s, cx - 0.62, cy - 0.62, 1.24, { fill: C.orange, line: "FBD9C3", lineW: 4, shadow: { blur: 12, opacity: 0.25 } });
  await d.icon(s, "TbUser", cx - 0.22, cy - 0.46, 0.44, C.white);
  d.text(s, "Patient", { x: cx - 0.6, y: cy + 0.02, w: 1.2, h: 0.3, align: "center", fontFace: F.head, fontSize: 12.5, bold: true, color: C.white });
  // Acteurs de santé : étiquette placée du côté de l'axe horizontal, entre l'icône et le patient.
  for (let i = 0; i < INNER.length; i++) {
    const a = (-90 + i * 60) * Math.PI / 180, x = cx + RI * Math.cos(a), y = cy + RI * Math.sin(a);
    await d.round(s, INNER[i][0], x - 0.27, y - 0.27, 0.54, { bg: C.cyan, line: C.white, lineW: 2.5, shadow: { blur: 6, opacity: 0.18 } });
    const up = Math.sin(a) > 0;
    d.text(s, INNER[i][1], { x: x - 0.62, y: up ? y - 0.66 : y + 0.3, w: 1.24, h: 0.36, align: "center", valign: up ? "bottom" : "top",
      fontSize: 8.5, bold: true, color: C.navy, lineSpacingMultiple: 0.9 });
  }
  // Acteurs de soutien et institutions
  for (let i = 0; i < OUTER.length; i++) {
    const [x, y, a] = outerPos[i];
    const col = OUTER[i][2] === "inst" ? instCol : C.blue;
    await d.round(s, OUTER[i][0], x - 0.27, y - 0.27, 0.54, { bg: col, line: dark ? C.navy : C.cloud, lineW: 2.5 });
    const lw = o.labelW ?? 1.55, above = Math.sin(a) < -0.3, side = Math.abs(Math.sin(a)) < 0.3 ? Math.sign(Math.cos(a)) * 0.12 : 0;
    d.text(s, OUTER[i][1], { x: x - lw / 2 + side, y: above ? y - 0.3 - 0.42 : y + 0.3, w: lw, h: 0.42, align: "center", valign: above ? "bottom" : "top",
      fontSize: 8.5, bold: true, color: dark ? "BFD8EA" : C.blue });
  }
}

// Tableau natif au style du document.
function table(d, s, head, rows, o) {
  const hdr = head.map((t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: F.head, fontSize: o.hsize ?? 11.5 } }));
  const body = rows.map((r, i) => r.map((t, j) => ({ text: t, options: {
    color: j === 0 ? C.navy : (o.colColor?.[j] ?? C.ink), bold: j === 0 || (o.boldRows?.includes(i) ?? false),
    fill: { color: o.highlight?.includes(i) ? C.mist : i % 2 ? C.white : C.cloud }, fontSize: o.size ?? 11,
    align: o.align?.[j] ?? "left" } })));
  s.addTable([hdr, ...body], {
    x: o.x, y: o.y, w: o.w, colW: o.colW, rowH: o.rowH, fontFace: F.body, valign: "middle",
    margin: [0.04, 0.1, 0.04, 0.1], border: { type: "solid", pt: 0.75, color: C.line }, autoPage: false,
  });
}

// Pays en formes libres.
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

// Pastille « En projet » (contour pointillé) ou « Disponible ».
function badge(d, s, kind, x, y, o = {}) {
  const k = {
    project: { t: "EN PROJET", fill: C.orangeSoft, color: "B4561C", line: C.orange, dash: "dash" },
    ok: { t: "DISPONIBLE", fill: C.greenSoft, color: "2D7A3C", line: C.green },
  }[kind];
  const w = o.w ?? 1.25, h = o.h ?? 0.3;
  d.rect(s, x, y, w, h, { fill: k.fill, radius: h / 2, line: k.line, dash: k.dash, lineW: 1 });
  d.text(s, k.t, { x, y, w, h, align: "center", valign: "middle", fontSize: o.size ?? 9, bold: true, color: k.color, charSpacing: 1 });
}

module.exports = { ecosystem, table, drawCountries, badge, INNER, OUTER };
