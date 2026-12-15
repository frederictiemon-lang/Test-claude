// Grille commerciale de sponsoring Fres'Beach 4 (Word paysage, modifiable)
const fs = require("fs");
const L = require("./lib");
const { D, C, F, NOB, line, fr, runs, P, Pl, Kicker, cell, table, spacer, Callout, Grid, Caption, header, footer, PAGE_L, CWL } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType, BorderStyle, VerticalAlign } = D;
const { TIERS, GRID_ROWS, GRID_HEAD, MATRIX, MATRIX_TIERS, ACTIVITIES, FULL, HALF, NO } = require("./sp_data");

const OUT = process.argv[3];
const W = (t, o = {}) => new TextRun({ text: fr(t), font: o.font || F.body, size: o.size, bold: o.bold, italics: o.italics, color: o.color || C.white, characterSpacing: o.cs });
const H = (s, o = {}) => new Paragraph({ heading: D.HeadingLevel.HEADING_2, children: runs(s), spacing: { before: o.before ?? 0, after: 100 }, pageBreakBefore: o.pageBreakBefore });

function band() {
  return [table([new TableRow({ cantSplit: true, children: [cell([
    new Paragraph({ children: [W("FRES'BEACH 4  ·  ÉDITION 2027", { size: 17, bold: true, color: C.sun, cs: 60 })], spacing: { after: 80 } }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_1, children: runs("Grille commerciale de sponsoring", { color: C.white, font: F.head, size: 36, bold: true }), spacing: { before: 0, after: 40, line: 240 } }),
    new Paragraph({ children: [W("Document de travail modifiable, base de négociation. Montants, quantités et dates à définir par le comité d'organisation.", { size: 19, italics: true, color: "DCE6EC" })], spacing: { after: 0 } }),
  ], { w: CWL, fill: C.ocean, borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 48, color: C.sun } }, margins: { top: 160, bottom: 160, left: 400, right: 400 } })] })], [CWL]), spacer(140)];
}

// 1. Formules
function formules() {
  const w = [2000, 2450, 2650, 2350, 2750, 2370];
  return [
    ...band(),
    H("1. Les formules de partenariat"),
    ...Grid(GRID_HEAD, GRID_ROWS, w, { size: 16, after: 0 }),
  ];
}

// 2. Paramètres à fixer
function parametres() {
  const head = ["Paramètre à fixer", ...TIERS.map((t) => t[0].replace("Partenaire ", "").replace("Sponsor ", "").replace("titre ou officiel", "Titre ou officiel").replace("technique et média", "Technique et média"))];
  const tbd = "[[à définir]]";
  const rows = [
    ["Montant indicatif (FCFA) ou valeur de l'apport", ...TIERS.map(() => tbd)],
    ["Nombre maximum de partenaires", "1", tbd, tbd, tbd, tbd, tbd],
    ["Exclusivité sectorielle", "Envisageable, à négocier", tbd, "Non prévue", "Non prévue", "Non prévue", "Non prévue"],
    ["Surface ou type d'espace", tbd, tbd, "Selon disponibilité", "Non prévu", "Non prévu", tbd],
    ["Nombre d'invitations", tbd, tbd, tbd, "Non prévu", "Non prévu", tbd],
    ["Nombre de publications dédiées", tbd, tbd, "Collectives", "Collectives", "Collectives", tbd],
    ["Date limite d'engagement", tbd, tbd, tbd, tbd, tbd, tbd],
    ["Échéancier de paiement ou de livraison", tbd, tbd, tbd, tbd, tbd, tbd],
  ];
  const w = [3170, 1900, 1900, 1900, 1900, 1900, 1900];
  return [
    H("2. Paramètres à fixer par le comité d'organisation", { pageBreakBefore: true }),
    P("Ce tableau rassemble les valeurs qui ne peuvent pas être fixées sans le budget prévisionnel, le plan d'implantation et le calendrier de l'édition. Les cases déjà renseignées reprennent les principes du dossier de partenariat ; elles restent modifiables.", { size: 19, after: 140 }),
    ...Grid(head, rows, w, { size: 17, centerCols: true, vCenter: true, after: 80 }),
    Caption("Aucune valeur chiffrée n'est proposée : les montants, quantités et dates relèvent de la décision du comité d'organisation.", { after: 240 }),
    ...Callout("Rappel des principes retenus dans le dossier", [
      "Le partenaire technique et média reçoit des contreparties déterminées d'après la valeur de son apport, convenue et justifiée entre les parties.",
      "Le sponsoring par activité (tableau 4) peut être souscrit seul ou en complément d'une formule.",
      "Une charte d'éligibilité des partenaires est recommandée avant le début de la prospection, notamment pour le tabac et les boissons alcoolisées.",
    ], { accent: C.lagon, titleColor: C.lagon, width: CWL, after: 0 }),
  ];
}

// 3. Matrice
function matrice() {
  const mw = [4070, 1750, 1750, 1750, 1750, 1750, 1750];
  const symColor = { [FULL]: C.ocean, [HALF]: C.lagon, [NO]: "A9B2B8" };
  const sym = (s, w) => cell(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: 240 }, children: [new TextRun({ text: s, font: "Segoe UI Symbol", size: 20, color: symColor[s] })] }),
    { w, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 20, bottom: 20, left: 40, right: 40 } });
  const rows = [new TableRow({ tableHeader: true, cantSplit: true, children: [
    cell(Pl("Contrepartie", { size: 17, bold: true, color: C.white, after: 0 }), { w: mw[0], fill: C.ocean, vAlign: VerticalAlign.CENTER }),
    ...MATRIX_TIERS.map((t, i) => cell(Pl(t, { size: 17, bold: true, color: C.white, after: 0, align: AlignmentType.CENTER }), { w: mw[i + 1], fill: C.ocean, vAlign: VerticalAlign.CENTER })),
  ] })];
  for (const r of MATRIX) {
    if (r.length === 1) rows.push(new TableRow({ cantSplit: true, children: [cell(Pl(r[0], { size: 15, bold: true, color: C.sunD, after: 0 }), { w: CWL, span: 7, fill: C.sandL, margins: { top: 30, bottom: 20, left: 140, right: 140 } })] }));
    else rows.push(new TableRow({ cantSplit: true, children: [
      cell(Pl(r[0], { size: 17, after: 0, line: 240 }), { w: mw[0], borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 20, bottom: 20, left: 140, right: 80 } }),
      ...r.slice(1).map((s, i) => sym(s, mw[i + 1])),
    ] }));
  }
  const legend = new Paragraph({ spacing: { before: 80, after: 40 }, children: [
    new TextRun({ text: FULL, font: "Segoe UI Symbol", size: 18, color: C.ocean }), W("  prévu dans la formule      ", { size: 16, color: C.ink }),
    new TextRun({ text: HALF, font: "Segoe UI Symbol", size: 18, color: C.lagon }), W("  selon disponibilité, capacités ou sous forme collective      ", { size: 16, color: C.ink }),
    new TextRun({ text: NO, font: "Segoe UI Symbol", size: 18, color: "A9B2B8" }), W("  non prévu par défaut, possible sur négociation", { size: 16, color: C.ink }),
  ] });
  return [
    H("3. Répartition indicative des contreparties", { pageBreakBefore: true }),
    table(rows, mw),
    legend,
    Caption("[[Proposition de répartition à valider par le comité d'organisation]], à ajuster au budget prévisionnel et aux capacités réelles du site. Pour modifier un niveau, remplacer le symbole dans la case concernée.", { after: 0 }),
  ];
}

// 4. Activités
function activites() {
  const w = [2300, 3200, 3300, 2870, 2900];
  return [
    H("4. Sponsoring par activité", { pageBreakBefore: true }),
    P("Chaque activité peut faire l'objet d'un partenariat propre, seul ou en complément d'une formule. Les activités sont issues du programme indicatif de Fres'Beach 4, susceptible d'évoluer.", { size: 19, after: 140 }),
    ...Grid(["Activité", "Ce que le partenaire soutient", "Visibilité envisageable", "Profils cohérents (pistes)", "Contribution et contreparties"],
      ACTIVITIES.map((r) => [...r.slice(0, 4), "Montant ou apport : [[à définir]]"]), w, { size: 17, after: 80 }),
    Caption("Les profils cités sont des pistes de prospection et non des partenaires acquis. Sur le Village Jeunesse et Prévention et les activités pour enfants, il est proposé que la présence des marques reste discrète et que les contenus de sensibilisation restent indépendants de tout message commercial.", { after: 0 }),
  ];
}

const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach 4 · Grille commerciale de sponsoring · Édition 2027",
  description: "Grille commerciale de sponsoring modifiable, version de travail à valider",
  styles: L.styles, numbering: L.numbering,
  sections: [{
    properties: { page: { ...PAGE_L, margin: { ...PAGE_L.margin, top: 820, bottom: 760, header: 400, footer: 380 } } },
    headers: { default: header("Grille commerciale de sponsoring  ·  Édition 2027") },
    footers: { default: footer("Fres’Beach 4 · Document de travail à valider") },
    children: [...formules(), ...parametres(), ...matrice(), ...activites()],
  }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
