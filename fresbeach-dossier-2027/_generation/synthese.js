// Page de synthèse institutionnelle Fres'Beach (1 page)
const fs = require("fs");
const L = require("./lib");
const { D, C, F, CW, NOB, fr, P, Pl, cell, table, spacer, Tiles, Caption, header, footer, styles, numbering, PAGE } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType } = D;
const OUT = process.argv[3];

const band = table([new TableRow({
  cantSplit: true,
  children: [cell([
    Pl("SYNTHÈSE INSTITUTIONNELLE", { size: 17, bold: true, color: C.sun, after: 60 }),
    Pl("Fres’Beach en quelques mots", { font: F.head, size: 40, bold: true, color: C.white, after: 60, line: 240 }),
    Pl("De la valorisation du territoire à la célébration d’une jeunesse engagée", { font: F.head, size: 22, italics: true, color: "D8E3EA", after: 0 }),
  ], { w: CW, fill: C.ocean, margins: { top: 300, bottom: 280, left: 380, right: 380 } })],
})], [CW]);

const children = [
  band, spacer(280),
  P("**Fres’Beach** est un festival de plage né à Fresco, dans la région du Gboklè, à l’initiative d’un collectif de jeunes leaders originaires de la localité, sous l’impulsion de son commissaire général, Sidibé Akim. Il réunit musique, sport, gastronomie et culture autour de la plage, avec une ambition simple et exigeante : faire de Fresco une destination à part entière, plutôt qu’un point de départ vers les loisirs des villes voisines."),
  P("Trois éditions ont été organisées depuis 2024. La première, sur la plage d’Obougoudou, a permis de valider le concept. La deuxième, le 20 avril 2025, a enrichi le programme et attiré des visiteurs venus d’au-delà de Fresco. La troisième, le 5 avril 2026, a marqué un changement d’échelle : l’organisation fait état de 5 000 participants et d’un public venu notamment d’Abidjan, de Sassandra, de Gagnoa et de la diaspora."),
  P("La quatrième édition, prévue en 2027, porte le thème proposé « Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! ». Elle associe la fête à la prévention, à la citoyenneté, à la promotion des talents et au développement du territoire, autour de quatre axes : jeunesse et prévention ; culture et divertissement ; sport, loisirs et citoyenneté ; tourisme et dynamisation économique."),
  P("Depuis ses débuts, Fres’Beach est accompagné par la mairie de Fresco et le Conseil régional du Gboklè. Il invite aujourd’hui les entreprises, les institutions, les associations et les acteurs culturels à rejoindre une initiative locale qui porte une ambition collective.", { after: 300 }),
  ...Tiles([
    { value: "3", label: "éditions organisées, en 2024, 2025 et 2026", color: C.ocean },
    { value: "5 000", label: "participants communiqués pour l’édition 2026 (*)", color: C.lagon },
    { value: "2", label: "partenaires institutionnels présents aux trois éditions", color: C.turq },
    { value: "4", label: "axes de programmation proposés pour 2027", color: C.coral },
  ], { after: 120 }),
  Caption("(*) Chiffre communiqué par l’organisation ; méthode de comptage à préciser. Date, lieu et thème définitifs de l’édition 2027 à confirmer.", { after: 240 }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120, after: 600 }, children: [new TextRun({ text: fr("« Célébrer la jeunesse. Valoriser les talents. Préserver l’avenir. »"), font: F.head, size: 24, italics: true, color: C.lagon })] }),
  ...L.Callout("Contact", [
    "Commissariat général de Fres’Beach  ·  Fresco, région du Gboklè, Côte d’Ivoire",
    "Téléphone, e-mail et réseaux sociaux officiels [[à compléter]]",
  ], { accent: C.ocean, titleColor: C.ocean }),
];

const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach · Synthèse institutionnelle", styles, numbering,
  sections: [{ properties: { page: PAGE }, headers: { default: header("Synthèse institutionnelle  ·  Édition 2027") }, footers: { default: footer("Version de travail soumise à validation · Décembre 2026") }, children }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
