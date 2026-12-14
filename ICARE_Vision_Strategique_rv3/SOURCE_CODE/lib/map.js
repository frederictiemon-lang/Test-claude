// Cartes vectorielles de l'Afrique construites à partir des frontières Natural Earth (paquet world-atlas).
const topo = require("topojson-client");
const d3 = require("d3-geo");
const world = require("world-atlas/countries-50m.json");

const NON_AFRICA = new Set([
  "Saudi Arabia", "Yemen", "Oman", "United Arab Emirates", "Israel", "Jordan", "Iraq", "Syria",
  "Lebanon", "Palestine", "Kuwait", "Qatar", "Bahrain", "Spain", "Portugal", "Italy", "Greece",
  "Turkey", "Cyprus", "N. Cyprus", "Iran", "Malta", "Gibraltar", "France", "Seychelles",
  "Br. Indian Ocean Ter.", "Fr. S. Antarctic Lands", "Heard I. and McDonald Is.", "Indian Ocean Ter.",
]);

const UEMOA = ["Benin", "Burkina Faso", "Côte d'Ivoire", "Guinea-Bissau", "Mali", "Niger", "Senegal", "Togo"];
const CEMAC = ["Cameroon", "Central African Rep.", "Congo", "Gabon", "Eq. Guinea", "Chad"];

const FR_NAMES = {
  "Benin": "Bénin", "Burkina Faso": "Burkina Faso", "Côte d'Ivoire": "Côte d'Ivoire", "Guinea-Bissau": "Guinée-Bissau",
  "Mali": "Mali", "Niger": "Niger", "Senegal": "Sénégal", "Togo": "Togo", "Cameroon": "Cameroun",
  "Central African Rep.": "Centrafrique", "Congo": "Congo", "Gabon": "Gabon", "Eq. Guinea": "Guinée équat.", "Chad": "Tchad",
};

function africaFeatures() {
  const all = topo.feature(world, world.objects.countries).features;
  return all.filter((f) => {
    const name = f.properties.name;
    if (!name || NON_AFRICA.has(name)) return false;
    const [lon, lat] = d3.geoCentroid(f);
    return lon > -26 && lon < 58 && lat > -37 && lat < 38;
  });
}

// Projette les pays dans une boîte (pouces) et renvoie, par pays, une forme libre prête pour pptxgenjs.
function simplify(ring, tol) {
  const out = [ring[0]];
  for (let i = 1; i < ring.length; i++) {
    const [x, y] = ring[i], [px, py] = out[out.length - 1];
    if (Math.hypot(x - px, y - py) >= tol || i === ring.length - 1) out.push(ring[i]);
  }
  return out;
}

// Découpe un contour par le rectangle [0,w]x[0,h] (algorithme de Sutherland-Hodgman).
function clipRing(ring, w, h) {
  const edges = [
    (p) => p[0] >= 0, (p) => p[0] <= w, (p) => p[1] >= 0, (p) => p[1] <= h,
  ];
  const inter = [
    (a, b) => { const t = (0 - a[0]) / (b[0] - a[0]); return [0, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (w - a[0]) / (b[0] - a[0]); return [w, a[1] + t * (b[1] - a[1])]; },
    (a, b) => { const t = (0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), 0]; },
    (a, b) => { const t = (h - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), h]; },
  ];
  let out = ring;
  for (let e = 0; e < 4 && out.length; e++) {
    const inp = out; out = [];
    for (let i = 0; i < inp.length; i++) {
      const cur = inp[i], prev = inp[(i + inp.length - 1) % inp.length];
      const ci = edges[e](cur), pi = edges[e](prev);
      if (ci) { if (!pi) out.push(inter[e](prev, cur)); out.push(cur); }
      else if (pi) out.push(inter[e](prev, cur));
    }
  }
  return out;
}

function projectCountries(features, box, { fitFeatures, minArea = 0.0004, tol = 0.012, clip = false } = {}) {
  const fit = { type: "FeatureCollection", features: fitFeatures || features };
  const S = 1000;
  const proj = d3.geoMercator().fitExtent([[0, 0], [box.w * S, box.h * S]], fit);
  const out = [];
  for (const f of features) {
    const g = f.geometry;
    const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
    const rings = [];
    for (const poly of polys) {
      let ring = simplify(poly[0].map((c) => proj(c)).filter(Boolean).map(([x, y]) => [x / S, y / S]), tol);
      if (clip) ring = clipRing(ring, box.w, box.h);
      if (ring.length < 4) continue;
      let a = 0;
      for (let i = 0; i < ring.length; i++) {
        const [x1, y1] = ring[i], [x2, y2] = ring[(i + 1) % ring.length];
        a += x1 * y2 - x2 * y1;
      }
      if (Math.abs(a / 2) >= minArea) rings.push(ring);
    }
    if (!rings.length) continue;
    const xs = rings.flat().map((p) => p[0]), ys = rings.flat().map((p) => p[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys), maxX = Math.max(...xs), maxY = Math.max(...ys);
    if (maxX < 0 || maxY < 0 || minX > box.w || minY > box.h) continue;
    const points = [];
    for (const ring of rings) {
      ring.forEach(([x, y], i) => points.push({ x: +(x - minX).toFixed(4), y: +(y - minY).toFixed(4), ...(i === 0 ? { moveTo: true } : {}) }));
      points.push({ close: true });
    }
    const centroid = proj(d3.geoCentroid(f));
    out.push({
      name: f.properties.name,
      x: box.x + minX, y: box.y + minY, w: Math.max(maxX - minX, 0.01), h: Math.max(maxY - minY, 0.01),
      points,
      cx: box.x + centroid[0] / S, cy: box.y + centroid[1] / S,
    });
  }
  return out;
}

module.exports = { africaFeatures, projectCountries, UEMOA, CEMAC, FR_NAMES };
