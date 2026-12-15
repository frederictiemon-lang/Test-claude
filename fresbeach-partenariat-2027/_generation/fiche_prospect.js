// Fiche de présentation prospects Fres'Beach 4 (recto verso)
const fs = require("fs");
const L = require("./lib");
const { D, C, F, CW, NOB, line, fr, runs, P, Pl, Bullets, cell, table, spacer, Callout, KV, Grid, Caption, Tiles, PAGE } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType, BorderStyle, VerticalAlign, HeightRule } = D;
const { TIERS } = require("./sp_data");

const OUT = process.argv[3];
const W = (t, o = {}) => new TextRun({ text: fr(t), font: o.font || F.body, size: o.size, bold: o.bold, italics: o.italics, color: o.color || C.white, characterSpacing: o.cs });
const Label = (s, color = C.coral, o = {}) => new Paragraph({ children: [W(s.toUpperCase(), { size: 17, bold: true, color, cs: 30 })], spacing: { before: o.before ?? 0, after: o.after ?? 100 }, keepNext: true });
const empty = () => new Paragraph({ children: [], spacing: { before: 0, after: 0, line: 240 } });

function band() {
  return [table([new TableRow({ cantSplit: true, children: [cell([
    new Paragraph({ children: [W("FICHE DE PRÉSENTATION PARTENAIRES", { size: 17, bold: true, color: C.sun, cs: 60 })], spacing: { after: 80 } }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_1, children: runs("Fres'Beach 4  ·  Édition 2027", { color: C.white, font: F.head, size: 46, bold: true }), spacing: { before: 0, after: 80, line: 240 } }),
    new Paragraph({ children: [W("« Devenez acteur d'une initiative qui célèbre la jeunesse et valorise les territoires. »", { font: F.head, size: 22, italics: true, color: "DCE6EC" })], spacing: { after: 0 } }),
  ], { w: CW, fill: C.ocean, borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 48, color: C.sun } }, margins: { top: 240, bottom: 240, left: 380, right: 380 } })] })], [CW]), spacer(200)];
}

function grid2(items, mk, gap = 180, vgap = 140) {
  const w = Math.floor((CW - gap) / 2), widths = [w, gap, CW - w - gap];
  const rows = [];
  for (let r = 0; r < items.length; r += 2) {
    if (r > 0) rows.push(new TableRow({ height: { value: vgap, rule: HeightRule.EXACT }, children: widths.map((x) => cell(empty(), { w: x })) }));
    rows.push(new TableRow({ cantSplit: true, children: [mk(items[r], widths[0]), cell(empty(), { w: gap }), items[r + 1] ? mk(items[r + 1], widths[2]) : cell(empty(), { w: widths[2] })] }));
  }
  return [table(rows, widths), spacer(200)];
}

function recto() {
  const why = [
    ["Visibilité et notoriété", "Une marque associée à un événement qui mobilise la jeunesse et réunit des publics variés."],
    ["Proximité", "Stands, animations et démonstrations au contact direct des participants."],
    ["Responsabilité sociétale", "Un message de prévention contre la drogue, auprès d'un public directement concerné."],
    ["Valorisation territoriale", "La promotion de Fresco et du Gboklè, aux côtés des institutions locales."],
    ["Engagement communautaire", "Un soutien aux talents, artisans, restaurateurs et entrepreneurs locaux."],
    ["Relations publiques", "Des rencontres avec autorités, partenaires, artistes et acteurs économiques."],
  ];
  const vil = [
    ["Village Jeunesse et Prévention", "Conférences, ateliers, sensibilisation, supports éducatifs", C.coral],
    ["Village Culture et Divertissement", "Scène artistique, concours de danse et de chant, scène découverte", C.sun],
    ["Village Sport et Citoyenneté", "Tournois, dotations, fitness et zumba, action environnementale", C.turq],
    ["Village Gastronomique et Entrepreneurial", "Concours gastronomique, artisans, stands, dégustations autorisées", C.lagon],
  ];
  return [
    ...band(),
    P("**Fres'Beach** est un festival de plage créé à Fresco, dans la région du Gboklè, par un collectif de jeunes leaders originaires de la localité, sous l'impulsion de son commissaire général, Sidibé Akim. Musique, sport, gastronomie et culture s'y retrouvent autour d'une ambition : faire de Fresco une destination. Trois éditions ont eu lieu, en 2024, le 20 avril 2025 et le 5 avril 2026, avec l'appui constant de la mairie de Fresco et du Conseil régional du Gboklè.", { size: 20, after: 120 }),
    P("Pour 2027, le thème proposé, « Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! », associe la fête à la prévention et à la citoyenneté [[à confirmer]].", { size: 20, after: 200 }),
    ...Tiles([
      { value: "3", label: "éditions depuis 2024", color: C.ocean },
      { value: "5 000", label: "participants communiqués en 2026 (*)", color: C.lagon },
      { value: "4", label: "villages d'engagement", color: C.coral },
      { value: "6", label: "formules de partenariat", color: C.sun },
    ], { vsize: 32, after: 60 }),
    Caption("(*) Chiffre déclaré par l'organisation, méthode de comptage à préciser ; il ne constitue pas une garantie de fréquentation pour 2027.", { after: 220 }),
    Label("Pourquoi s'engager"),
    ...grid2(why, ([t, d], w) => cell([
      Pl(t, { font: F.head, size: 20, bold: true, color: C.ocean, after: 30, line: 240 }),
      Pl(d, { size: 17, after: 0, line: 252 }),
    ], { w, fill: C.ivory, borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 24, color: C.coral } }, margins: { top: 110, bottom: 110, left: 180, right: 140 } }), 180, 100),
    Label("Quatre villages où vous engager"),
    ...grid2(vil, ([t, d, col], w) => cell([
      Pl(t, { font: F.head, size: 20, bold: true, color: C.ocean, after: 30, line: 240 }),
      Pl(d, { size: 17, after: 0, line: 252 }),
    ], { w, fill: C.ivory, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: 30, color: col } }, margins: { top: 130, bottom: 120, left: 180, right: 140 } }), 180, 100),
  ];
}

function verso() {
  const rows = TIERS.map(([t, pos, , items]) => [t, pos, items.join(" ; "), t.includes("technique") ? "En nature, contreparties selon la valeur de l'apport" : "[[à définir]]"]);
  return [
    new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 240 }, run: { size: 2 }, children: [] }),
    Label("Nos formules de partenariat", C.coral, { after: 120 }),
    ...Grid(["Formule", "Positionnement", "Contreparties potentielles", "Contribution"], rows, [1900, 1750, 4348, 1300], { size: 17, after: 60 }),
    Caption("Montants fixés par le comité d'organisation selon le budget prévisionnel et la valeur des contreparties. Un sponsoring ciblé sur une activité (tournoi, scène découverte, concours gastronomique, action environnementale...) est aussi possible.", { after: 220 }),
    Label("Une visibilité en trois temps", C.coral, { after: 100 }),
    ...grid2([
      ["Avant", "Affiches officielles, réseaux sociaux, communications officielles, campagnes promotionnelles"],
      ["Pendant", "Logos sur site, stands selon disponibilité, animations, annonces au micro, invitations selon capacités"],
      ["Après", "Remerciements, album photo, vidéo récapitulative, rapport de visibilité, bilan des contreparties"],
      ["Nos engagements", "Contreparties écrites et respectées, chartes graphiques validées, bilan remis, interlocuteur dédié"],
    ], ([t, d], w) => cell([
      Pl(t, { font: F.head, size: 20, bold: true, color: C.white, after: 30, line: 240 }),
      Pl(d, { size: 17, color: C.white, after: 0, line: 252 }),
    ], { w, fill: t === "Nos engagements" ? C.lagon : C.ocean, margins: { top: 130, bottom: 130, left: 180, right: 150 } }), 180, 120),
    Label("Comment avancer ensemble", C.coral, { after: 100 }),
    ...Bullets([
      "**Un premier échange** pour présenter le projet et comprendre vos objectifs.",
      "**Une proposition adaptée** : formule, activité soutenue, contreparties et calendrier.",
      "**Une convention écrite**, puis un bilan des contreparties exécutées après le festival.",
    ], { size: 19 }),
    spacer(80),
    ...KV([
      ["Contact partenariats", "[[à compléter]]"],
      ["Téléphone et adresse électronique", "[[à compléter]]"],
      ["Documents disponibles", "Dossier de partenariat et de sponsoring ; grille commerciale ; dossier institutionnel"],
    ], { w1: 3000, after: 120 }),
    Pl("FRES'BEACH 4  ·  2027  ·  « Célébrer la jeunesse. Valoriser les talents. Préserver l'avenir. »", { size: 18, bold: true, color: C.ocean, align: AlignmentType.CENTER, after: 0 }),
  ];
}

const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach 4 · Fiche de présentation partenaires · Édition 2027",
  description: "Fiche synthétique destinée aux prospects, version de travail à valider",
  styles: L.styles, numbering: L.numbering,
  sections: [{
    properties: { page: { size: PAGE.size, margin: { top: 900, bottom: 800, left: 1304, right: 1304, header: 400, footer: 400 } } },
    headers: { default: new D.Header({ children: [new Paragraph({ children: [] })] }) },
    footers: { default: new D.Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [W("Fres’Beach 4 · Fiche de présentation · Version de travail à valider avant diffusion", { size: 15, color: C.grey })] })] }) },
    children: [...recto(), ...verso()],
  }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
