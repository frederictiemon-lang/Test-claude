// Shared layout helpers for the Fres'Beach documents (docx-js 9)
const fs = require("fs");
const D = require("docx");
const {
  Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, HeadingLevel, Header, Footer, PageNumber, VerticalAlign, HeightRule, LevelFormat,
  TableLayoutType, PositionalTab, PositionalTabAlignment, PositionalTabRelativeTo, PositionalTabLeader,
  HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, TextWrappingType,
} = D;

const C = {
  ocean: "0B3C5D", oceanD: "072A42", lagon: "127C8A", turq: "2BB3A8", coral: "E8613A", sun: "F6A83B",
  sunD: "B8741A", sand: "F3E2C3", sandL: "FAF4E8", ivory: "FBF7EF", ink: "1F2B33", grey: "6B7780",
  grid: "E3DED4", coralL: "FCE6DD", white: "FFFFFF",
};
const F = { head: "Cambria", body: "Calibri" };
const CW = 9298; // content width in DXA (A4, 2.3 cm side margins)

const NONE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NOB = { top: NONE, bottom: NONE, left: NONE, right: NONE };
const TNOB = { ...NOB, insideHorizontal: NONE, insideVertical: NONE };
const line = (color = C.grid, size = 4, style = BorderStyle.SINGLE) => ({ style, size, color });

// French typography: non-breaking spaces before high punctuation, inside guillemets, in numbers
function fr(s) {
  return s
    .replace(/'/g, "’")
    .replace(/ ([:;!?»])/g, " $1")
    .replace(/« /g, "« ")
    .replace(/(?<=\d) (?=\d{3}\b)/g, " ");
}

// Inline markup: **bold**, *italic*, [[à confirmer]]
function runs(s, base = {}) {
  const out = [];
  const parts = fr(s).split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[\[[^\]]+\]\])/);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("**")) out.push(new TextRun({ ...base, text: part.slice(2, -2), bold: true }));
    else if (part.startsWith("[[")) {
      out.push(new TextRun({
        ...base, text: `[${part.slice(2, -2)}]`, bold: true, italics: false, color: C.coral,
        size: Math.max((base.size || 22) - 3, 15),
        shading: { type: ShadingType.CLEAR, color: "auto", fill: C.coralL },
      }));
    } else if (part.startsWith("*")) out.push(new TextRun({ ...base, text: part.slice(1, -1), italics: true }));
    else out.push(new TextRun({ ...base, text: part }));
  }
  return out;
}

function P(s, o = {}) {
  const base = { font: o.font || F.body, size: o.size || 22, color: o.color || C.ink, italics: o.italics, bold: o.bold };
  return new Paragraph({
    children: runs(s, base),
    alignment: o.align || AlignmentType.JUSTIFIED,
    spacing: { before: o.before ?? 0, after: o.after ?? 140, line: o.line || 276 },
    indent: o.indent, keepNext: o.keepNext, keepLines: o.keepLines, border: o.border,
    pageBreakBefore: o.pageBreakBefore, shading: o.shading,
  });
}
const Pl = (s, o = {}) => P(s, { align: AlignmentType.LEFT, ...o });

function Lead(s) {
  return P(s, { font: F.head, size: 27, color: C.ocean, italics: true, after: 300, line: 300, align: AlignmentType.LEFT });
}
function H2(s, o = {}) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(s), pageBreakBefore: o.pageBreakBefore });
}
function H3(s) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, children: runs(s) });
}
function Kicker(s, color = C.coral, o = {}) {
  return new Paragraph({
    children: [new TextRun({ text: fr(s).toUpperCase(), font: F.body, size: 17, bold: true, color, characterSpacing: 30 })],
    spacing: { before: o.before ?? 360, after: 40 }, keepNext: true, pageBreakBefore: o.pageBreakBefore,
  });
}

function Bullets(items, o = {}) {
  return items.map((it) => new Paragraph({
    children: runs(it, { font: F.body, size: o.size || 22, color: C.ink }),
    numbering: { reference: o.ref || "bul", level: 0 },
    spacing: { after: o.after ?? 70, line: o.line || 276 },
    keepLines: true,
  }));
}

function chapter(num, title, lead) {
  const out = [
    new Paragraph({
      children: [
        new TextRun({ text: num ? `CHAPITRE ${num}` : "PRÉAMBULE", font: F.body, size: 18, bold: true, color: C.coral, characterSpacing: 60 }),
      ],
      pageBreakBefore: true, spacing: { before: 0, after: 80 }, keepNext: true,
    }),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: runs(title) }),
    new Paragraph({
      children: [new TextRun({ text: "", size: 4 })],
      border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: C.sun, space: 1 } },
      indent: { right: CW - 1100 }, spacing: { after: 280 },
    }),
  ];
  if (lead) out.push(Lead(lead));
  return out;
}

// ---------- tables ----------
function cell(children, o = {}) {
  return new TableCell({
    children: Array.isArray(children) ? children : [children],
    width: { size: o.w, type: WidthType.DXA },
    shading: o.fill ? { type: ShadingType.CLEAR, color: "auto", fill: o.fill } : undefined,
    borders: o.borders || NOB,
    margins: o.margins || { top: 100, bottom: 100, left: 140, right: 140 },
    verticalAlign: o.vAlign || VerticalAlign.TOP,
    columnSpan: o.span,
  });
}
function table(rows, widths, o = {}) {
  return new Table({
    rows, columnWidths: widths, width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    borders: o.borders || TNOB, layout: TableLayoutType.FIXED,
  });
}
const spacer = (after = 200) => new Paragraph({ children: [], spacing: { before: 0, after, line: 240 } });

function Callout(title, paras, o = {}) {
  const accent = o.accent || C.coral;
  const kids = [];
  if (title) kids.push(new Paragraph({
    children: [new TextRun({ text: fr(title).toUpperCase(), font: F.body, size: 17, bold: true, color: o.titleColor || accent, characterSpacing: 30 })],
    spacing: { after: 100 }, keepNext: true,
  }));
  for (const p of paras) {
    if (p instanceof Paragraph || p instanceof Table) kids.push(p);
    else kids.push(Pl(p, { size: o.size || 20, color: o.color || C.ink, after: 90, line: 276 }));
  }
  const W = o.width || CW;
  return [table([new TableRow({
    cantSplit: o.cantSplit !== false,
    children: [cell(kids, {
      w: W, fill: o.fill || C.sandL,
      borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 36, color: accent } },
      margins: { top: 200, bottom: 160, left: 300, right: 300 },
    })],
  })], [W]), spacer(o.after ?? 240)];
}

function KV(rows, o = {}) {
  const w1 = o.w1 || 2500, w2 = CW - w1;
  return [table(rows.map(([k, v]) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(k, { size: 19, bold: true, color: C.ocean, after: 0, line: 264 }), { w: w1, fill: C.sandL, borders: { ...NOB, bottom: line(C.white, 12) } }),
      cell(Pl(v, { size: 19, after: 0, line: 264 }), { w: w2, borders: { ...NOB, bottom: line(C.grid, 4) } }),
    ],
  })), [w1, w2]), spacer(o.after ?? 240)];
}

function Grid(header, body, widths, o = {}) {
  const sz = o.size || 18;
  const hdr = new TableRow({
    tableHeader: true, cantSplit: true,
    children: header.map((h, i) => cell(Pl(h, { size: sz, bold: true, color: C.white, after: 0, line: 252, align: i > 0 && o.centerCols ? AlignmentType.CENTER : AlignmentType.LEFT }),
      { w: widths[i], fill: C.ocean, vAlign: VerticalAlign.CENTER, borders: { ...NOB, right: line(C.white, 8) } })),
  });
  const rows = body.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((v, i) => cell(
      (Array.isArray(v) ? v : [v]).map((t) => Pl(t, {
        size: sz, after: 30, line: 252, bold: i === 0, color: i === 0 ? C.ocean : C.ink,
        align: i > 0 && o.centerCols ? AlignmentType.CENTER : AlignmentType.LEFT,
      })),
      { w: widths[i], fill: i === 0 ? C.sandL : (ri % 2 ? C.ivory : undefined), borders: { ...NOB, bottom: line(C.grid, 4), right: line(C.white, 8) }, vAlign: o.vCenter ? VerticalAlign.CENTER : VerticalAlign.TOP },
    )),
  }));
  return [table([hdr, ...rows], widths), spacer(o.after ?? 100)];
}

function Caption(s, o = {}) {
  return P(s, { size: 17, color: C.grey, italics: true, align: AlignmentType.LEFT, after: o.after ?? 260, line: 252 });
}

function Photo(desc, o = {}) {
  const kids = [
    Pl("EMPLACEMENT PHOTO", { size: 16, bold: true, color: C.coral, after: 60, align: AlignmentType.CENTER }),
    Pl(desc, { size: 20, italics: true, color: C.ocean, after: 60, align: AlignmentType.CENTER }),
    Pl("Image authentique de Fres’Beach uniquement. Une illustration ne doit pas être présentée comme une photographie du festival.", { size: 15, color: C.grey, after: 0, align: AlignmentType.CENTER }),
  ];
  const dash = { style: BorderStyle.DASHED, size: 8, color: "B9B2A6" };
  return [table([new TableRow({
    height: { value: o.h || 2900, rule: HeightRule.EXACT }, cantSplit: true,
    children: [cell(kids, { w: CW, fill: C.sandL, borders: { top: dash, bottom: dash, left: dash, right: dash }, vAlign: VerticalAlign.CENTER, margins: { top: 100, bottom: 100, left: 600, right: 600 } })],
  })], [CW]), spacer(o.after ?? 260)];
}

function Img(path, w, h, o = {}) {
  return new Paragraph({
    children: [new ImageRun({ type: "png", data: fs.readFileSync(path), transformation: { width: w, height: h } })],
    alignment: o.align || AlignmentType.CENTER, spacing: { before: o.before ?? 120, after: o.after ?? 80 }, keepNext: o.keepNext,
  });
}

function Background(path) {
  return new Paragraph({
    spacing: { before: 0, after: 0, line: 240 },
    children: [new ImageRun({
      type: "png", data: fs.readFileSync(path), transformation: { width: 794, height: 1123 },
      floating: {
        horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 },
        verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 },
        behindDocument: true, allowOverlap: true, lockAnchor: true, wrap: { type: TextWrappingType.NONE },
      },
    })],
  });
}

// Stat tiles in a row, with spacer columns
function Tiles(items, o = {}) {
  const n = items.length, gap = 180, TW = o.width || CW;
  const w = Math.floor((TW - gap * (n - 1)) / n);
  const widths = [];
  items.forEach((_, i) => { widths.push(w); if (i < n - 1) widths.push(gap); });
  widths[widths.length - 1] += TW - widths.reduce((a, b) => a + b, 0);
  const cells = [];
  items.forEach((it, i) => {
    cells.push(cell([
      Pl(it.value, { font: F.head, size: o.vsize || 40, bold: true, color: it.color || C.ocean, after: 40, line: 240 }),
      Pl(it.label, { size: 17, color: C.ink, after: 0, line: 252 }),
    ], { w: widths[i * 2], fill: o.fill || C.ivory, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: 24, color: it.color || C.sun } }, margins: { top: 160, bottom: 160, left: 180, right: 160 } }));
    if (i < n - 1) cells.push(cell(new Paragraph({ children: [] }), { w: gap }));
  });
  return [table([new TableRow({ cantSplit: true, children: cells })], widths), spacer(o.after ?? 260)];
}

function header(label = "Dossier institutionnel  ·  Édition 2027") {
  return new Header({
    children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.grid, space: 4 } },
      children: [
        new TextRun({ text: "FRES’BEACH", font: F.body, size: 15, bold: true, color: C.ocean, characterSpacing: 20 }),
        new TextRun({ text: "  ·  " + label, font: F.body, size: 15, color: C.grey }),
      ],
    })],
  });
}
function footer(label = "Fres’Beach 4 · 2027") {
  return new Footer({
    children: [new Paragraph({
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.grid, space: 4 } },
      children: [
        new TextRun({ text: label, font: F.body, size: 15, color: C.grey }),
        new TextRun({ children: [new PositionalTab({ alignment: PositionalTabAlignment.RIGHT, relativeTo: PositionalTabRelativeTo.MARGIN, leader: PositionalTabLeader.NONE }), PageNumber.CURRENT], font: F.body, size: 17, bold: true, color: C.ocean }),
      ],
    })],
  });
}
const emptyHF = () => ({ headers: { default: new Header({ children: [new Paragraph({ children: [] })] }) }, footers: { default: new Footer({ children: [new Paragraph({ children: [] })] }) } });

const styles = {
  default: {
    document: { run: { font: F.body, size: 22, color: C.ink, language: { value: "fr-FR" } }, paragraph: { spacing: { after: 140, line: 276 } } },
    title: { run: { font: F.head, size: 56, bold: true, color: C.ocean } },
    heading1: { run: { font: F.head, size: 50, bold: true, color: C.ocean }, paragraph: { spacing: { before: 0, after: 160, line: 260 }, keepNext: true } },
    heading2: { run: { font: F.head, size: 31, bold: true, color: C.ocean }, paragraph: { spacing: { before: 380, after: 140, line: 276 }, keepNext: true } },
    heading3: { run: { font: F.body, size: 22, bold: true, color: C.lagon }, paragraph: { spacing: { before: 240, after: 80 }, keepNext: true } },
  },
};
const numbering = {
  config: [
    { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } }, run: { color: C.coral, bold: true } } }] },
    { reference: "bulS", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 260, hanging: 200 } }, run: { color: C.coral, bold: true } } }] },
  ],
};
const PAGE = { size: { width: 11906, height: 16838 }, margin: { top: 1250, bottom: 1150, left: 1304, right: 1304, header: 600, footer: 560 } };
const PAGE_L = { size: { width: 11906, height: 16838, orientation: D.PageOrientation.LANDSCAPE }, margin: { top: 1000, bottom: 900, left: 1134, right: 1134, header: 500, footer: 460 } };
const CWL = 16838 - 2 * 1134; // landscape content width

module.exports = {
  D, C, F, CW, NONE, NOB, TNOB, line, fr, runs, P, Pl, Lead, H2, H3, Kicker, Bullets, chapter, cell, table, spacer,
  Callout, KV, Grid, Caption, Photo, Img, Background, Tiles, header, footer, emptyHF, styles, numbering, PAGE, PAGE_L, CWL,
};
