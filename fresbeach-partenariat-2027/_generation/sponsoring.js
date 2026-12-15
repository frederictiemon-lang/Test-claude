// Dossier de partenariat et de sponsoring Fres'Beach 4 · Édition 2027
const fs = require("fs");
const L = require("./lib");
const { D, C, F, CW, NOB, line, fr, runs, P, Pl, Lead, H2, H3, Kicker, Bullets, cell, table, spacer,
  Callout, KV, Grid, Caption, Img, Background, Tiles, header, footer, emptyHF, PAGE, PAGE_L, CWL } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType, BorderStyle, VerticalAlign, HeightRule } = D;

const IMG = process.argv[2];
const OUT = process.argv[3];
const PAGES = fs.existsSync(process.argv[4] || "") ? JSON.parse(fs.readFileSync(process.argv[4])) : {};
const HL = "Dossier de partenariat et de sponsoring  ·  Édition 2027";

const W = (t, o = {}) => new TextRun({ text: fr(t), font: o.font || F.body, size: o.size, bold: o.bold, italics: o.italics, color: o.color || C.white, characterSpacing: o.cs });
const empty = () => new Paragraph({ children: [], spacing: { before: 0, after: 0, line: 240 } });
const gapCell = (w) => cell(empty(), { w });

// Part opener: navy band with gold edge
function part(num, title, lead, o = {}) {
  const out = [];
  if (!o.first) out.push(new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 240 }, run: { size: 2 }, children: [] }));
  out.push(table([new TableRow({
    cantSplit: true,
    children: [cell([
      new Paragraph({ children: [W(num ? `PARTIE ${num}` : "PRÉAMBULE", { size: 17, bold: true, color: C.sun, cs: 60 })], spacing: { before: 0, after: 90 }, keepNext: true }),
      new Paragraph({ heading: D.HeadingLevel.HEADING_1, children: runs(title, { color: C.white, font: F.head, size: 44, bold: true }), spacing: { before: 0, after: 0, line: 252 } }),
    ], { w: CW, fill: C.ocean, borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 48, color: C.sun } }, margins: { top: 300, bottom: 300, left: 400, right: 400 } })],
  })], [CW]));
  out.push(spacer(200));
  if (lead) out.push(Lead(lead));
  return out;
}

// Generic grid of cards: mk(item, width) returns a TableCell
function CardGrid(items, cols, mk, o = {}) {
  const gap = o.gap ?? 180, TW = o.width || CW;
  const w = Math.floor((TW - gap * (cols - 1)) / cols);
  const widths = [];
  for (let i = 0; i < cols; i++) { widths.push(w); if (i < cols - 1) widths.push(gap); }
  widths[widths.length - 1] += TW - widths.reduce((a, b) => a + b, 0);
  const rows = [];
  for (let r = 0; r < items.length; r += cols) {
    if (r > 0) rows.push(new TableRow({ height: { value: o.vgap ?? 180, rule: HeightRule.EXACT }, children: widths.map((x) => gapCell(x)) }));
    const cells = [];
    for (let i = 0; i < cols; i++) {
      const it = items[r + i];
      cells.push(it ? mk(it, widths[i * 2], r + i) : gapCell(widths[i * 2]));
      if (i < cols - 1) cells.push(gapCell(gap));
    }
    rows.push(new TableRow({ cantSplit: true, children: cells }));
  }
  return [table(rows, widths), spacer(o.after ?? 240)];
}
const cardCell = (kids, w, col, o = {}) => cell(kids, {
  w, fill: o.fill || C.ivory, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: o.bar || 30, color: col } },
  margins: o.margins || { top: 180, bottom: 160, left: 200, right: 180 },
});
const Label = (s, color = C.coral, o = {}) => new Paragraph({
  children: [W(s.toUpperCase(), { size: o.size || 16, bold: true, color, cs: 30 })], spacing: { before: o.before ?? 0, after: o.after ?? 60 }, keepNext: true,
});

// ====================================================================== COVER
function coverFooter() {
  return new D.Footer({ children: [
    new Paragraph({ alignment: AlignmentType.RIGHT, children: [W("Fresco  ·  Région du Gboklè  ·  Côte d'Ivoire", { size: 20, bold: true, color: C.ocean, cs: 20 })], spacing: { before: 0, after: 40 } }),
    new Paragraph({ alignment: AlignmentType.RIGHT, children: [W("Version de travail soumise à validation  ·  Décembre 2026", { size: 16, color: C.ink })], spacing: { before: 0, after: 200 } }),
  ] });
}
function cover() {
  const bar = { left: { style: BorderStyle.SINGLE, size: 36, color: C.sun, space: 14 } };
  const dash = line("9FB7C6", 6, BorderStyle.DASHED);
  return [
    Background(`${IMG}/sp_cover.png`),
    new Paragraph({
      children: [W("Emplacement du logo officiel", { size: 15, cs: 10 })],
      alignment: AlignmentType.CENTER, spacing: { before: 200, after: 0 },
      border: { top: dash, bottom: dash, left: dash, right: dash }, indent: { left: 0, right: 9070 - 2600 },
    }),
    new Paragraph({ children: [W("DOSSIER DE PARTENARIAT", { size: 26, bold: true, color: C.sun, cs: 80 })], spacing: { before: 1500, after: 0 }, border: bar, indent: { left: 320 } }),
    new Paragraph({ children: [W("ET DE SPONSORING", { size: 26, bold: true, color: C.sun, cs: 80 })], spacing: { before: 0, after: 160 }, border: bar, indent: { left: 320 } }),
    new Paragraph({ children: [W("FRES'BEACH 4", { font: F.head, size: 120, bold: true })], spacing: { before: 0, after: 60, line: 240 }, border: bar, indent: { left: 320 } }),
    new Paragraph({ children: [W("ÉDITION 2027", { size: 30, bold: true, cs: 120 })], spacing: { before: 0, after: 0 }, border: bar, indent: { left: 320 } }),
    new Paragraph({ children: [W("« Devenez acteur d'une initiative qui célèbre la jeunesse et valorise les territoires. »", { font: F.head, size: 36, italics: true })], spacing: { before: 520, after: 0, line: 300 }, indent: { left: 334, right: 2200 } }),
  ];
}

// ====================================================================== SOMMAIRE
function sommaire() {
  const items = [
    ["", "Mot aux futurs partenaires", "mot"],
    ["01", "Qui sommes-nous ?", "p01"],
    ["02", "Trois éditions, une dynamique en construction", "p02"],
    ["03", "Pourquoi soutenir Fres'Beach 4 ?", "p03"],
    ["04", "Les opportunités de partenariat : quatre villages", "p04"],
    ["05", "Nos publics et nos opportunités de visibilité", "p05"],
    ["06", "Le dispositif de visibilité des partenaires", "p06"],
    ["07", "Nos formules de sponsoring", "p07"],
    ["08", "Partenariats personnalisés et sponsoring par activité", "p08"],
    ["09", "Les secteurs d'activité à cibler", "p09"],
    ["10", "Engagements et garanties de l'organisation", "p10"],
    ["11", "Modalités de collaboration", "p11"],
    ["12", "Devenir partenaire", "p12"],
  ];
  const w = [900, 7398, 1000];
  const b = { ...NOB, bottom: line(C.grid, 4) };
  const rows = items.map(([n, t, key]) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(n, { font: F.head, size: 26, bold: true, color: C.coral, after: 0, line: 240 }), { w: w[0], borders: b, vAlign: VerticalAlign.CENTER, margins: { top: 80, bottom: 80, left: 140, right: 100 } }),
      cell(Pl(t, { font: F.head, size: 23, bold: true, color: C.ocean, after: 0, line: 240 }), { w: w[1], borders: b, vAlign: VerticalAlign.CENTER, margins: { top: 80, bottom: 80, left: 140, right: 100 } }),
      cell(Pl(String(PAGES[key] || ""), { size: 21, bold: true, color: C.ocean, after: 0, align: AlignmentType.RIGHT }), { w: w[2], borders: b, vAlign: VerticalAlign.CENTER, margins: { top: 80, bottom: 80, left: 100, right: 140 } }),
    ],
  }));
  return [
    new Paragraph({ children: [W("SOMMAIRE", { size: 18, bold: true, color: C.coral, cs: 60 })], spacing: { after: 80 } }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_1, children: runs("Au sommaire") }),
    spacer(120),
    table(rows, w),
    spacer(300),
    Label("Fres'Beach 4 en un regard", C.lagon, { after: 120 }),
    ...Tiles([
      { value: "4", label: "villages d'engagement, un par axe du festival", color: C.coral },
      { value: "6", label: "formules de partenariat, en numéraire ou en nature", color: C.sun },
      { value: "3", label: "temps de visibilité : avant, pendant et après", color: C.turq },
      { value: "8", label: "étapes pour formaliser votre engagement", color: C.ocean },
    ], { vsize: 36, after: 240 }),
    ...Callout("Note de lecture", [
      "Ce dossier s'appuie sur le dossier institutionnel de Fres'Beach et sur les informations communiquées par l'organisation. Les chiffres de fréquentation et d'audience sont présentés avec leur statut (prévision, annonce ou déclaration) : ils n'ont pas fait l'objet d'une vérification indépendante.",
      "Aucun tarif, aucun partenaire confirmé et aucune capacité d'accueil ne sont indiqués tant qu'ils n'ont pas été arrêtés par le comité d'organisation. Les mentions [[à confirmer]] signalent un point à valider avant toute diffusion.",
    ], { accent: C.lagon, titleColor: C.lagon, after: 0 }),
  ];
}

// ====================================================================== MOT
function mot() {
  const L1 = (s, o = {}) => P(s, { font: F.head, size: 22, line: 280, after: 140, ...o });
  return [
    ...part(null, "Mot aux futurs partenaires"),
    Pl("[[Proposition de texte, à valider par le comité d'organisation avant diffusion]]", { size: 19, after: 240 }),
    L1("Madame, Monsieur,", { italics: true }),
    L1("Depuis 2024, Fres'Beach réunit sur la plage, à Fresco, des jeunes, des familles, des artistes, des commerçants et des visiteurs venus d'autres villes. Ce rendez-vous est né d'une initiative simple : un collectif de jeunes de la localité a voulu offrir à son territoire l'événement qui lui manquait, plutôt que de partir chercher ailleurs ses loisirs."),
    L1("Trois éditions plus tard, le festival a changé de dimension. Sa programmation s'est enrichie, son public s'est élargi au-delà de Fresco, et la mairie de Fresco comme le Conseil régional du Gboklè l'accompagnent depuis ses débuts. En 2026, des sponsors ont rejoint ces partenaires institutionnels."),
    L1("Pour sa quatrième édition, Fres'Beach se donne une responsabilité supplémentaire. Le thème proposé pour 2027, « Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! », fait du festival un espace de prévention autant qu'un moment de fête."),
    L1("Nous ne vous proposons pas de financer un événement. Nous vous proposons de prendre place dans une dynamique collective : être présents là où se retrouvent les jeunes et les familles de la région, soutenir une cause qui les concerne directement, et associer votre nom à un territoire qui se met en mouvement."),
    L1("Ce dossier présente ce que nous pouvons construire ensemble : les espaces où votre organisation peut s'engager, les contreparties que nous sommes prêts à formaliser et la manière dont nous vous rendrons compte de ce qui aura été réalisé. Nous savons que la confiance d'un partenaire se gagne par le respect de la parole donnée. C'est sur cette base que nous souhaitons travailler avec vous, pour cette édition comme pour les suivantes."),
    L1("Nous serions heureux de vous présenter le projet de vive voix et de définir avec vous la forme d'engagement qui répond le mieux à vos objectifs.", { after: 360 }),
    Pl("Le comité d'organisation de Fres'Beach 4", { font: F.head, size: 25, bold: true, color: C.ocean, align: AlignmentType.RIGHT, after: 0 }),
  ];
}

// ====================================================================== 01 QUI SOMMES-NOUS
function p01() {
  const cards = [
    ["Notre vision", "Faire de Fresco une destination à part entière, que l'on choisit pour sa plage, sa culture et son accueil, et offrir à sa jeunesse un espace d'expression et d'initiative.", C.coral],
    ["Notre positionnement", "À la croisée du festival populaire ouvert à tous, de l'événement de valorisation touristique et de l'initiative citoyenne portée par la jeunesse.", C.sun],
    ["Notre ambition pour 2027", "Conserver l'ADN festif, culturel, sportif et touristique du festival, et renforcer sa dimension citoyenne et sociale autour du thème de l'édition.", C.turq],
  ];
  return [
    ...part("01", "Qui sommes-nous ?", "Un festival de plage né de l'initiative de jeunes de Fresco, porté par son territoire, et qui grandit d'une édition à l'autre."),
    H2("Une histoire née d'un constat"),
    P("Fres'Beach est né à Fresco, dans la région du Gboklè, sur le littoral du sud-ouest ivoirien. Un collectif de jeunes leaders originaires de la localité, sous l'impulsion de son commissaire général, Sidibé Akim, part d'un constat : pendant les vacances, une partie de la jeunesse va se divertir à Sassandra ou à San Pedro, alors que Fresco dispose d'une plage, d'une lagune et d'une culture capables d'attirer à leur tour."),
    P("La première édition se tient en 2024 sur la plage d'Obougoudou, financée par ses fondateurs, des contributions locales et des appuis en nature. Deux éditions suivent, le 20 avril 2025 et le 5 avril 2026, chacune avec un programme plus riche et un public plus large. La mairie de Fresco et le Conseil régional du Gboklè accompagnent le festival depuis ses débuts.", { after: 240 }),
    ...CardGrid(cards, 3, ([t, d, col], w) => cardCell([
      Pl(t, { font: F.head, size: 23, bold: true, color: C.ocean, after: 80, line: 252 }),
      Pl(d, { size: 19, after: 0, line: 264 }),
    ], w, col), { after: 120 }),
    H2("Fres'Beach 4 en bref"),
    ...KV([
      ["Thème proposé", "« Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! » [[à confirmer]]"],
      ["Slogan", "« Célébrer la jeunesse, valoriser les talents et promouvoir une génération responsable. » [[à confirmer]]"],
      ["Quatre axes", "Jeunesse et prévention ; culture et divertissement ; sport, loisirs et citoyenneté ; tourisme et dynamisation économique"],
      ["Format", "Programme indicatif sur deux journées"],
      ["Date et lieu", "[[à confirmer]]"],
    ], { w1: 2100, after: 100 }),
    Caption("Le dossier institutionnel de Fres'Beach constitue le document de référence pour l'historique détaillé des éditions.", { after: 0 }),
  ];
}

// ====================================================================== 02 TROIS ÉDITIONS
function p02() {
  const w = [1900, 2466, 2466, 2466];
  return [
    ...part("02", "Trois éditions, une dynamique en construction", "En trois éditions, Fres'Beach est passé d'une initiative locale à un rendez-vous qui attire au-delà de Fresco. Les chiffres disponibles vont dans ce sens ; ils doivent être lus avec la prudence qu'impose leur statut."),
    ...Tiles([
      { value: "500 à 700", label: "participants attendus en 2024 (prévision)", color: C.coral },
      { value: "1 000 à 1 500", label: "participants annoncés en 2025 (statut à préciser)", color: C.sun },
      { value: "5 000", label: "participants communiqués en 2026 (méthode à préciser)", color: C.lagon },
      { value: "1 million", label: "de vues associé à MAA BIO en 2026 (source à préciser)", color: C.turq },
    ], { vsize: 30, after: 120 }),
    Caption("Chiffres communiqués par l'organisation de Fres'Beach. Ils ne sont pas certifiés et ne constituent pas une garantie de fréquentation pour 2027.", { after: 200 }),
    ...Callout("Comment lire ces chiffres", [
      "Ces quatre chiffres n'ont pas la même nature. Le premier est une prévision : la fréquentation effective de 2024 n'a pas été communiquée. Le deuxième est une fourchette annoncée, sans précision sur son mode d'établissement. Le troisième est le nombre de participants déclaré par l'organisation, sans méthode de comptage connue. Le dernier, le million de vues associé à MAA BIO, attend la précision de sa source et de son mode de calcul.",
      "Ils dessinent une tendance, pas une mesure. C'est pourquoi Fres'Beach propose, pour 2027, des indicateurs vérifiables dans le bilan remis aux partenaires (voir partie 05).",
    ], { accent: C.ocean, titleColor: C.ocean, after: 120 }),
    H2("Ce qui a changé d'une édition à l'autre"),
    ...Grid(["", "2024 · Fres'Beach 1", "2025 · Fres'Beach 2", "2026 · Fres'Beach 3"], [
      ["Programmation", "Animations de plage, jeux, musique, danses traditionnelles, restauration locale, balade lagunaire ; artistes locaux", "Programme enrichi : tournois sportifs de plage, concours, animations élargies ; artiste invité Devency", "Concerts, DJ, sports de plage, concours de danse, gastronomie, expositions artisanales, sensibilisation environnementale ; artiste Pikatchou le Moine"],
      ["Communication", "Bouche-à-oreille, affiches locales, WhatsApp, Facebook", "Affiches, réseaux sociaux, radios locales, influenceurs locaux", "Affiches, Facebook, TikTok, WhatsApp, radios, animateurs, street marketing ; association avec MAA BIO"],
      ["Partenariats et financement", "Mairie de Fresco et Conseil régional du Gboklè ; autofinancement des fondateurs, contributions locales, appuis en nature", "Mairie de Fresco et Conseil régional du Gboklè ; budget prévisionnel de 2 500 000 FCFA", "Mairie de Fresco, Conseil régional du Gboklè et sponsors ; contributions financières, matérielles et médiatiques ; budget global de 4 000 000 FCFA"],
      ["Contreparties aux sponsors", "Non communiquées", "Non communiquées", "Logos sur les affiches, annonces au micro, stands, visibilité sur les réseaux sociaux"],
    ], w, { size: 17 }),
    Caption("Source : informations communiquées par l'organisation de Fres'Beach. Les noms des sponsors de 2026 n'ont pas été communiqués."),
    H2("Ce que cela signifie pour un partenaire"),
    P("La progression est visible dans les trois dimensions qui intéressent un partenaire : une programmation plus riche, donc plus d'occasions d'activation ; une communication plus large, désormais présente sur plusieurs réseaux sociaux et à la radio ; un modèle de partenariat qui associe, depuis 2026, des sponsors à qui des contreparties de visibilité sont accordées."),
    P("Selon l'organisation, les engagements pris envers les sponsors en 2026 ont été globalement respectés. Elle reconnaît aussi une marge de progrès sur le reporting photographique et vidéo. Fres'Beach 4 en tient compte : la documentation des contreparties fait partie des engagements proposés en partie 10."),
    H2("Quatre étapes, de 2024 à 2027"),
    Img(`${IMG}/frise.png`, 620, 262, { before: 40, after: 40, keepNext: true }),
    Caption("Fréquentations telles que communiquées par l'organisation : prévision en 2024, annonce en 2025, déclaration en 2026.", { after: 0 }),
  ];
}

// ====================================================================== DIVIDERS
function divider(img, kicker, title, sub) {
  const bar = { left: { style: BorderStyle.SINGLE, size: 36, color: C.sun, space: 14 } };
  return [
    Background(`${IMG}/${img}`),
    new Paragraph({ children: [W(kicker, { size: 22, bold: true, color: C.sun, cs: 80 })], spacing: { before: 2200, after: 160 }, border: bar, indent: { left: 320 } }),
    new Paragraph({ children: [W(title, { font: F.head, size: 72, bold: true })], spacing: { before: 0, after: 200, line: 252 }, border: bar, indent: { left: 320, right: 1200 } }),
    new Paragraph({ children: [W(sub, { font: F.head, size: 32, italics: true })], spacing: { before: 0, after: 0, line: 300 }, border: bar, indent: { left: 320, right: 2000 } }),
  ];
}

// ====================================================================== 03 POURQUOI
function p03() {
  const args = [
    ["Visibilité et notoriété", "Associez votre marque à un événement qui mobilise la jeunesse et réunit des publics variés : habitants de Fresco, familles, visiteurs d'autres villes, membres de la diaspora. Votre présence s'inscrit avant, pendant et après le festival.", C.coral],
    ["Proximité avec vos publics", "Sur une plage, le contact est direct. Stands, animations, démonstrations et jeux permettent d'échanger avec les participants, de faire essayer, d'expliquer et d'écouter : une relation que la publicité seule crée difficilement.", C.sun],
    ["Responsabilité sociétale", "En 2027, Fres'Beach porte un message de prévention contre la drogue et les substances illicites. Le soutenir, c'est donner une traduction concrète à votre politique RSE, auprès d'un public directement concerné.", C.turq],
    ["Valorisation territoriale", "Accompagner Fres'Beach, c'est contribuer à la promotion de Fresco et de la région du Gboklè, aux côtés de la mairie de Fresco et du Conseil régional, partenaires du festival depuis 2024.", C.lagon],
    ["Engagement communautaire", "Le festival met en lumière des talents, des artisans, des restaurateurs et des entrepreneurs locaux. Votre soutien profite à cette économie de proximité et inscrit votre organisation dans la vie du territoire.", C.ocean],
    ["Communication et relations publiques", "Autorités, partenaires, artistes et acteurs économiques se retrouvent sur le festival. Autant d'occasions de rencontres, de prises de parole validées par l'organisation et de contenus qui valorisent votre engagement.", C.coral],
  ];
  return [
    ...part("03", "Pourquoi soutenir Fres'Beach 4 ?", "Une entreprise ne s'engage pas sur un événement par principe. Elle le fait parce qu'il l'aide à atteindre ses publics, à porter ses valeurs ou à renforcer son ancrage. Voici ce que Fres'Beach 4 peut vous apporter."),
    ...CardGrid(args, 2, ([t, d, col], w, i) => cardCell([
      Pl(String(i + 1).padStart(2, "0"), { font: F.head, size: 30, bold: true, color: col === C.sun ? C.sunD : col, after: 30, line: 240 }),
      Pl(t, { font: F.head, size: 24, bold: true, color: C.ocean, after: 80, line: 252 }),
      Pl(d, { size: 19, after: 0, line: 268 }),
    ], w, col, { margins: { top: 200, bottom: 200, left: 240, right: 220 } }), { gap: 200, vgap: 200, after: 260 }),
    ...Callout("Ce que nous ne promettons pas", [
      "Fres'Beach ne garantit ni un niveau de fréquentation, ni des retombées commerciales. Ce que nous nous engageons à délivrer, ce sont des contreparties définies par écrit, exécutées comme convenu et documentées dans un bilan. C'est sur ce terrain que nous souhaitons être jugés.",
    ], { accent: C.coral, fill: C.coralL, after: 0 }),
  ];
}

// ====================================================================== 04 VILLAGES
function p04() {
  const vil = [
    ["A", "Village Jeunesse et Prévention", "Axe 1 · Jeunesse et prévention", C.coral,
      "Conférences, causeries, témoignages et campagne de sensibilisation : l'espace où le thème de l'édition prend corps.",
      ["Parrainage des conférences et ateliers", "Soutien aux campagnes de sensibilisation", "Mise à disposition de supports éducatifs", "Financement d'activités de prévention", "Présence de marque sur les espaces concernés"],
      "Santé et bien-être, assurances, banques, fondations d'entreprise"],
    ["B", "Village Culture et Divertissement", "Axe 2 · Culture et divertissement", C.sun,
      "Scène artistique, concours de danse et de chant, scène découverte : le cœur festif de l'événement.",
      ["Sponsoring de la scène artistique", "Soutien aux concours de danse et de chant", "Parrainage de la scène découverte", "Animations et activations de marque", "Présence sur les supports artistiques"],
      "Télécommunications, boissons, médias, marques grand public"],
    ["C", "Village Sport et Citoyenneté", "Axe 3 · Sport, loisirs et citoyenneté", C.turq,
      "Beach soccer, beach-volley, fitness, zumba et nettoyage de la plage : le sport comme vecteur d'engagement.",
      ["Sponsoring des tournois", "Dotations et récompenses", "Équipements sportifs", "Parrainage des séances de fitness et de zumba", "Accompagnement des actions citoyennes et environnementales"],
      "Équipements sportifs, assurances, boissons non alcoolisées, entreprises engagées pour l'environnement"],
    ["D", "Village Gastronomique et Entrepreneurial", "Axe 4 · Tourisme et dynamisation économique", C.lagon,
      "Restauration, produits locaux, artisans et concours gastronomique : la vitrine économique du festival.",
      ["Sponsoring du concours gastronomique", "Soutien aux artisans et entrepreneurs", "Installation de stands commerciaux", "Démonstrations et dégustations autorisées", "Mise en avant des produits et services"],
      "Agroalimentaire, distribution, banques et microfinance, hôtellerie"],
  ];
  return [
    ...part("04", "Les opportunités de partenariat : quatre villages", "Quatre villages structurent Fres'Beach 4. Chacun correspond à un axe du festival et ouvre des possibilités d'engagement distinctes, à choisir selon vos objectifs."),
    ...CardGrid(vil, 2, ([k, t, ax, col, esprit, opps, fit], w) => cardCell([
      Pl(`VILLAGE ${k}`, { size: 16, bold: true, color: col === C.sun ? C.sunD : col, after: 30 }),
      Pl(t, { font: F.head, size: 23, bold: true, color: C.ocean, after: 30, line: 244 }),
      Pl(ax, { size: 17, italics: true, color: C.grey, after: 100, line: 240 }),
      Pl(esprit, { size: 18, after: 100, line: 260 }),
      Pl("POSSIBILITÉS", { size: 15, bold: true, color: C.ocean, after: 40 }),
      ...Bullets(opps, { ref: "bulS", size: 18, after: 30, line: 252 }),
      Pl(`**Cohérent pour :** ${fit}`, { size: 17, color: C.ink, before: 90, after: 0, line: 252 }),
    ], w, col, { margins: { top: 200, bottom: 180, left: 220, right: 200 } }), { gap: 200, vgap: 200, after: 100 }),
    Caption("Intitulés des villages à harmoniser avec ceux du programme définitif [[à confirmer]]."),
    H2("Activer votre présence sur le site"),
    P("Au-delà du logo, un partenariat prend tout son sens lorsqu'il crée une expérience. Chaque village peut accueillir des activations conçues avec vous, dans le respect du programme et des règles du site."),
    Img(`${IMG}/stand.png`, 560, 319, { before: 80, after: 40, keepNext: true }),
    Caption("Illustration de principe. Elle montre un aménagement possible et ne représente ni un espace existant, ni un emplacement réservé. Surfaces, emplacements et conditions d'installation seront précisés dans le plan d'implantation [[à établir]].", { after: 160 }),
    Label("Exemples d'activations envisageables", C.coral, { after: 80 }),
    ...Bullets([
      "Démonstrations de produits ou de services, jeux-concours et animations interactives",
      "Dégustations et distributions d'échantillons, lorsqu'elles sont autorisées",
      "Remise des prix lors des concours et des tournois",
      "Collecte de contacts, avec le consentement des participants et dans le respect de la réglementation sur les données personnelles",
    ], { size: 20 }),
  ];
}

// ====================================================================== 05 PUBLICS
function p05() {
  const pubs = [
    ["Jeunes", "Cœur de cible du festival et du thème 2027.", C.coral],
    ["Familles", "Un public intergénérationnel, concerné par la prévention et les activités pour enfants.", C.sun],
    ["Populations locales", "L'ancrage du festival dans la vie de Fresco.", C.turq],
    ["Visiteurs d'autres localités", "Abidjan, Sassandra et Gagnoa cités par l'organisation pour 2026.", C.lagon],
    ["Diaspora", "Présente en 2026 selon l'organisation ; un relais vers d'autres territoires.", C.ocean],
    ["Touristes", "La cible de la valorisation touristique de Fresco.", C.coral],
    ["Acteurs économiques", "Artisans, commerçants, restaurateurs et entrepreneurs locaux.", C.sun],
    ["Associations et institutions", "Autorités locales et régionales, structures de jeunesse et de prévention.", C.turq],
  ];
  return [
    ...part("05", "Nos publics et nos opportunités de visibilité", "Fres'Beach s'adresse à un public large, avec la jeunesse au premier plan. Cette diversité en fait un lieu de rencontre pertinent pour des organisations aux objectifs différents."),
    Label("Les publics auxquels le festival s'adresse", C.coral, { after: 120 }),
    ...CardGrid(pubs, 4, ([t, d, col], w) => cardCell([
      Pl(t, { font: F.head, size: 20, bold: true, color: C.ocean, after: 60, line: 240 }),
      Pl(d, { size: 17, after: 0, line: 252 }),
    ], w, col, { bar: 24, margins: { top: 150, bottom: 150, left: 150, right: 130 } }), { gap: 140, vgap: 140, after: 220 }),
    ...Callout("Ce que nous savons de notre public", [
      "Pour l'édition 2026, l'organisation décrit un public principalement âgé de 18 à 50 ans, avec des familles, des visiteurs venus d'Abidjan, de Sassandra et de Gagnoa, des membres de la diaspora et des touristes. Cette description ne repose pas sur une enquête dont la méthode a été communiquée. Ce dossier n'avance donc aucune statistique démographique ni aucune donnée de portée numérique.",
    ], { accent: C.ocean, titleColor: C.ocean, after: 120 }),
    H2("Une visibilité en trois temps"),
    P("La présence d'un partenaire ne se limite pas au jour du festival. Elle commence avec la campagne d'annonce et se prolonge avec les contenus publiés après l'événement. La partie suivante détaille ce dispositif, sa répartition selon les formules et la manière dont nous vous en rendrons compte."),
  ];
}

// ====================================================================== 06 DISPOSITIF
function p06() {
  const cols = [
    ["Avant l'événement", "AVANT", C.lagon, ["Présence sur les affiches officielles", "Publications sur les réseaux sociaux", "Mentions dans les communications officielles", "Visibilité sur les supports numériques", "Présentation des partenaires dans les campagnes promotionnelles"]],
    ["Pendant l'événement", "PENDANT", C.coral, ["Logos sur les espaces et supports concernés", "Stands et espaces d'exposition", "Animations commerciales", "Annonces au micro", "Présence sur les dispositifs de communication", "Invitations et espaces d'accueil, selon les capacités disponibles", "Interventions institutionnelles validées par l'organisation"]],
    ["Après l'événement", "APRÈS", C.turq, ["Publications de remerciement", "Album photographique", "Vidéo récapitulative", "Rapport de visibilité", "Bilan des contreparties exécutées"]],
  ];
  // Matrix
  const tiers = MATRIX_TIERS;
  const FULL = "●", HALF = "◐", NO = "○";
  const mat = MATRIX;
  const mw = [2878, 1070, 1070, 1070, 1070, 1070, 1070];
  const symColor = { [FULL]: C.ocean, [HALF]: C.lagon, [NO]: "A9B2B8" };
  const sym = (s, w) => cell(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: 240 }, children: [new TextRun({ text: s, font: "Segoe UI Symbol", size: 22, color: symColor[s] })] }),
    { w, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 40, bottom: 40, left: 40, right: 40 } });
  const mrows = [new TableRow({
    tableHeader: true, cantSplit: true,
    children: [cell(Pl("Contrepartie", { size: 17, bold: true, color: C.white, after: 0 }), { w: mw[0], fill: C.ocean, vAlign: VerticalAlign.CENTER }),
      ...tiers.map((t, i) => cell(Pl(t, { size: 16, bold: true, color: C.white, after: 0, align: AlignmentType.CENTER, line: 240 }), { w: mw[i + 1], fill: C.ocean, vAlign: VerticalAlign.CENTER, margins: { top: 80, bottom: 80, left: 40, right: 40 } }))],
  })];
  for (const r of mat) {
    if (r.length === 1) {
      mrows.push(new TableRow({ cantSplit: true, children: [cell(Pl(r[0], { size: 15, bold: true, color: C.sunD, after: 0 }), { w: CW, span: 7, fill: C.sandL, margins: { top: 60, bottom: 40, left: 140, right: 140 } })] }));
    } else {
      mrows.push(new TableRow({ cantSplit: true, children: [
        cell(Pl(r[0], { size: 17, after: 0, line: 240 }), { w: mw[0], borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 50, bottom: 50, left: 140, right: 80 } }),
        ...r.slice(1).map((s, i) => sym(s, mw[i + 1])),
      ] }));
    }
  }
  const legend = new Paragraph({
    spacing: { before: 100, after: 60 },
    children: [
      new TextRun({ text: FULL, font: "Segoe UI Symbol", size: 20, color: C.ocean }), W("  prévu dans la formule      ", { size: 17, color: C.ink }),
      new TextRun({ text: HALF, font: "Segoe UI Symbol", size: 20, color: C.lagon }), W("  selon disponibilité, capacités ou sous forme collective      ", { size: 17, color: C.ink }),
      new TextRun({ text: NO, font: "Segoe UI Symbol", size: 20, color: "A9B2B8" }), W("  non prévu par défaut, possible sur négociation", { size: 17, color: C.ink }),
    ],
  });
  return [
    ...part("06", "Le dispositif de visibilité des partenaires", "Avant, pendant, après : un dispositif en trois temps, dont chaque élément est une prestation à préciser dans la convention de partenariat."),
    ...CardGrid(cols, 3, ([t, k, col, items], w) => cell([
      Pl(k, { font: F.head, size: 30, bold: true, color: C.white, after: 20, line: 240 }),
      Pl(t, { size: 17, color: "DCE6EC", after: 160, line: 240 }),
      ...items.map((s) => Pl(s, { size: 18, color: C.white, after: 90, line: 252, border: { top: { style: BorderStyle.SINGLE, size: 4, color: "5D7F95", space: 4 } } })),
    ], { w, fill: C.ocean, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: 48, color: col } }, margins: { top: 220, bottom: 200, left: 200, right: 180 } }), { gap: 160, after: 240 }),
    ...Callout("Des contreparties formalisées", [
      "Chaque contrepartie sera décrite dans la convention : nature, nombre, format, emplacement, calendrier et conditions d'exécution. Les éléments soumis aux capacités du site, comme les stands, les invitations ou les espaces d'accueil, seront confirmés au vu du plan d'implantation.",
    ], { accent: C.coral, after: 0 }),
    H2("Mesurer pour mieux rendre compte"),
    P("Pour 2027, nous proposons de doter le festival d'indicateurs vérifiables. Ils serviront de base au bilan remis à chaque partenaire :"),
    ...Bullets([
      "une estimation de la fréquentation selon une méthode définie à l'avance et décrite dans le bilan ;",
      "les statistiques des publications officielles, extraites des outils des plateformes (portée, vues, interactions) ;",
      "le relevé des supports produits et des mentions effectuées ;",
      "une revue des retombées presse et radio, avec leurs références ;",
      "le reportage photographique et vidéo des activations.",
    ], { size: 20 }),
    Pl("[[Proposition à valider selon les moyens disponibles]]", { size: 18, before: 80, after: 0 }),

    new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 240 }, run: { size: 2 }, children: [] }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_2, children: runs("Répartition indicative par formule"), spacing: { before: 0 } }),
    P("Le tableau ci-dessous indique, pour chaque formule, les contreparties envisagées. Il sert de base de discussion : le détail exact de chaque partenariat sera arrêté dans sa convention.", { after: 160 }),
    table(mrows, mw),
    legend,
    Caption("[[Proposition de répartition à valider par le comité d'organisation]], à ajuster au budget prévisionnel et aux capacités réelles du site.", { after: 240 }),
    ...Callout("Exemple de lecture", [
      "Un sponsor Gold verrait son logo sur les affiches officielles, sur les supports numériques et sur les espaces du site. Il bénéficierait d'annonces au micro et pourrait disposer d'un stand si le plan d'implantation le permet. Après le festival, il recevrait les publications de remerciement, l'album photographique, le rapport de visibilité et le bilan de ses contreparties.",
    ], { accent: C.lagon, titleColor: C.lagon, after: 0 }),
  ];
}

// ====================================================================== 07 FORMULES
const { TIERS, GRID_ROWS, GRID_HEAD, MATRIX, MATRIX_TIERS, ACTIVITIES } = require("./sp_data");
function p07() {
  return [
    ...part("07", "Nos formules de sponsoring", "Six formules permettent à chaque organisation de s'engager à la mesure de ses objectifs et de ses moyens, en numéraire, en nature ou en combinant les deux."),
    Img(`${IMG}/tiers.png`, 600, 332, { before: 40, after: 40 }),
    Caption("Schéma de principe : plus l'engagement est élevé, plus la visibilité et les possibilités d'activation sont étendues. Le partenaire technique et média contribue en nature ou en visibilité.", { after: 200 }),
    H2("Quelle formule pour quel objectif ?"),
    ...Grid(["Votre objectif", "La formule la plus adaptée"], [
      ["Associer durablement votre nom à l'identité du festival", "Partenaire titre ou officiel"],
      ["Disposer d'une présence commerciale forte et d'un emplacement privilégié", "Sponsor Platinum"],
      ["Être visible et rencontrer le public sur un stand", "Sponsor Gold"],
      ["Soutenir l'initiative avec une visibilité ciblée", "Sponsor Silver"],
      ["Contribuer à la mesure de vos moyens, notamment pour une entreprise locale", "Partenaire Bronze"],
      ["Apporter du matériel, un service ou une couverture médiatique", "Partenaire technique et média"],
      ["Soutenir une activité précise en lien avec votre métier ou votre politique RSE", "Sponsoring par activité (partie 08), seul ou en complément"],
    ], [5600, 3698], { size: 18, after: 0 }),
    new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0, line: 240 }, run: { size: 2 }, children: [] }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_2, children: runs("Le contenu de chaque formule"), spacing: { before: 0 } }),
    P("Les contreparties listées ci-dessous sont des contreparties potentielles. Leur contenu précis, leur nombre et leur calendrier seront arrêtés dans la convention signée avec chaque partenaire.", { after: 200 }),
    ...CardGrid(TIERS, 2, ([t, pos, col, items], w) => cardCell([
      Pl(t, { font: F.head, size: 24, bold: true, color: C.ocean, after: 40, line: 244 }),
      Pl(pos, { size: 18, italics: true, color: C.grey, after: 100, line: 252 }),
      Pl(t.includes("technique") ? "CONTRIBUTIONS POSSIBLES" : "CONTREPARTIES POTENTIELLES", { size: 15, bold: true, color: C.ocean, after: 40 }),
      ...Bullets(items, { ref: "bulS", size: 18, after: 30, line: 252 }),
      Pl(t.includes("technique") ? "**Contreparties :** selon la valeur de l'apport, [[à convenir]]" : "**Contribution :** [[à définir par le comité d'organisation]]", { size: 17, before: 100, after: 0, line: 252 }),
    ], w, col, { bar: 40, margins: { top: 200, bottom: 180, left: 220, right: 200 } }), { gap: 200, vgap: 200, after: 200 }),
    ...Callout("Une question de tarifs", [
      "Les montants des formules ne figurent pas dans ce dossier. Ils seront fixés par le comité d'organisation en fonction du budget prévisionnel de l'édition, du coût de production des contreparties et de leur valeur réelle, puis communiqués dans une proposition adaptée à chaque partenaire. La grille de la page suivante détaille chaque formule.",
    ], { accent: C.sun, titleColor: C.sunD, after: 0 }),
  ];
}

// Landscape grid

function p07grid() {
  const w = [2000, 2450, 2650, 2350, 2750, 2370];
  return [
    Kicker("Partie 07  ·  Nos formules de sponsoring", C.coral, { before: 0 }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_2, children: runs("Grille des formules de partenariat"), spacing: { before: 0, after: 120 } }),
    ...Grid(GRID_HEAD, GRID_ROWS, w, { size: 17, after: 80 }),
    Caption("Grille indicative, établie comme base de négociation. Les montants sont à définir par le comité d'organisation en fonction du budget prévisionnel, des coûts et de la valeur réelle des contreparties. Les éléments liés aux capacités du site (stands, invitations, emplacements) dépendent du plan d'implantation. Une version modifiable de cette grille est fournie séparément.", { after: 0 }),
  ];
}

// ====================================================================== 08 PAR ACTIVITÉ
function p08() {
  const w = [1950, 2650, 2550, 2148];
  return [
    ...part("08", "Partenariats personnalisés et sponsoring par activité", "Certaines organisations préfèrent associer leur nom à une activité précise plutôt qu'à l'ensemble du festival. Le sponsoring par activité leur permet de choisir un domaine cohérent avec leur stratégie de marque ou leur politique de responsabilité sociétale.", { first: true }),
    P("Il peut être souscrit seul ou en complément d'une formule. Son contenu et son montant sont définis au cas par cas avec le comité d'organisation [[montants à définir]].", { after: 200 }),
    ...Grid(["Activité", "Ce que vous soutenez", "Visibilité envisageable", "Cohérent pour"], ACTIVITIES.map((r) => r.slice(0, 4)), w, { size: 17, after: 80 }),
    Caption("Activités issues du programme indicatif de Fres'Beach 4, susceptible d'évoluer. Les profils cités sont des pistes et non des partenaires acquis.", { after: 220 }),
    ...Callout("Une règle pour les activités sensibles", [
      "Nous proposons que, sur le Village Jeunesse et Prévention et les activités destinées aux enfants, la présence des marques reste discrète et que les contenus de sensibilisation restent indépendants de tout message commercial. Ces contenus seraient validés avec des professionnels de la prévention.",
    ], { accent: C.lagon, titleColor: C.lagon, after: 0 }),
  ];
}

// ====================================================================== 09 SECTEURS
function p09() {
  const sec = [
    ["Banques et établissements financiers", "Rencontrer une clientèle jeune et des entrepreneurs locaux ; illustrer un engagement pour l'initiative économique et l'inclusion financière."],
    ["Télécommunications", "Un public jeune et connecté, des activations simples sur site et une présence naturelle dans les contenus partagés en ligne."],
    ["Assurances", "Un thème de prévention qui rejoint le cœur du métier : protection, responsabilité, anticipation des risques."],
    ["Agroalimentaire", "Dégustations autorisées, concours gastronomique, produits locaux : un terrain de démonstration au contact du public."],
    ["Boissons et produits de grande consommation", "Un événement de plage, festif et familial, propice à l'échantillonnage et aux animations. Voir la charte ci-dessous."],
    ["Distribution et commerce", "Une proximité avec les consommateurs de la région pour promouvoir enseignes, points de vente et offres locales."],
    ["Transport et mobilité", "Des visiteurs venus d'autres localités selon l'organisation : déplacements, navettes, visibilité sur les trajets."],
    ["Hôtellerie et tourisme", "Un festival conçu pour faire de Fresco une destination : une vitrine pour l'hébergement et l'offre touristique."],
    ["Médias et communication", "Des contenus à forte dimension humaine et culturelle ; un partenariat média en échange de couverture."],
    ["Santé et bien-être", "Un relais direct pour les messages de prévention : information et conseil, encadrés par des professionnels."],
    ["Équipements sportifs", "Beach soccer, beach-volley, fitness et zumba : des dotations visibles, utiles et utilisées sur place."],
    ["Entreprises locales et régionales", "Une vitrine sur leur propre territoire, avec des formules modulables en numéraire ou en nature."],
  ];
  const colsC = [C.coral, C.sun, C.turq, C.lagon];
  return [
    ...part("09", "Les secteurs d'activité à cibler", "Certains secteurs trouvent dans Fres'Beach une cohérence naturelle avec leurs objectifs. Les justifications ci-dessous sont des pistes de prospection : elles ne signifient pas qu'une entreprise de ces secteurs a été approchée ou a accepté de participer."),
    ...CardGrid(sec, 3, ([t, d], w, i) => cardCell([
      Pl(t, { font: F.head, size: 20, bold: true, color: C.ocean, after: 60, line: 240 }),
      Pl(d, { size: 17, after: 0, line: 252 }),
    ], w, colsC[i % 4], { bar: 24, margins: { top: 150, bottom: 150, left: 170, right: 150 } }), { gap: 150, vgap: 150, after: 240 }),
    ...Callout("Charte d'éligibilité des partenaires : recommandation", [
      "Le thème de 2027 et la présence d'un public jeune appellent une vigilance particulière. Nous recommandons au comité d'organisation d'adopter, avant le début de la prospection, une charte qui précise les secteurs exclus, en particulier le tabac, et les conditions applicables aux marques de boissons alcoolisées : exclusion, ou à défaut aucune présence sur les espaces de prévention et les activités pour enfants.",
      "Cette charte devra être vérifiée au regard de la réglementation ivoirienne applicable à la publicité et au parrainage [[à vérifier]].",
    ], { accent: C.coral, fill: C.coralL, after: 0 }),
  ];
}

// ====================================================================== 10 ENGAGEMENTS
function p10() {
  const w = [2500, 4398, 2400];
  const now = "Dès maintenant";
  return [
    ...part("10", "Engagements et garanties de l'organisation", "La confiance d'un partenaire se construit sur des engagements tenus. Voici ceux que Fres'Beach propose de prendre, en distinguant ce qui peut être garanti dès aujourd'hui de ce qui dépend encore de validations opérationnelles ou budgétaires."),
    ...Grid(["Engagement", "Ce que cela recouvre", "Statut proposé"], [
      ["Respect des contreparties contractualisées", "Exécution de chaque contrepartie inscrite dans la convention, dans les formats et délais convenus", now],
      ["Coordination des interventions des sponsors", "Planification des activations et des prises de parole des partenaires pour éviter chevauchements et conflits", "Dès maintenant pour le principe ; modalités pratiques sous réserve du plan d'organisation"],
      ["Respect des identités visuelles", "Utilisation des logos et chartes fournis ; validation des épreuves par le partenaire avant impression ou publication", now],
      ["Suivi des activations", "Accompagnement sur le site, points de contrôle avant et pendant l'événement", "Sous réserve de validation opérationnelle (équipe dédiée)"],
      ["Documentation photographique et audiovisuelle", "Reportage photo et vidéo couvrant les activations et la visibilité des partenaires", "Sous réserve de validation budgétaire (prestataire à prévoir)"],
      ["Transmission d'un bilan de visibilité", "Bilan des contreparties exécutées, avec justificatifs, complété des indicateurs disponibles", "Bilan des contreparties : dès maintenant. Indicateurs : selon les outils retenus"],
      ["Communication transparente", "Information du partenaire sur l'avancement, les changements de programme et les éventuelles difficultés", now],
      ["Interlocuteur dédié", "Une personne référente pour chaque partenaire, de la négociation au bilan", "Dès maintenant ; nom à désigner [[à compléter]]"],
    ], w, { size: 18, after: 80 }),
    Caption("[[Statuts proposés à valider par le comité d'organisation avant diffusion.]]", { after: 220 }),
    ...Callout("Ce que nous avons appris", [
      "En 2026, l'organisation indique avoir globalement respecté ses engagements envers les sponsors, tout en reconnaissant une marge de progrès sur le reporting photographique et vidéo. Les engagements sur la documentation et sur le bilan de visibilité répondent directement à ce constat.",
    ], { accent: C.ocean, titleColor: C.ocean, after: 0 }),
  ];
}

// ====================================================================== 11 MODALITÉS
function p11() {
  const steps = [
    ["Prise de contact", "Un premier échange pour présenter Fres'Beach 4 et comprendre vos attentes."],
    ["Présentation de l'offre", "Remise du dossier, de la grille des formules et des informations utiles."],
    ["Identification de vos besoins", "Publics visés, objectifs de visibilité, village ou activité qui vous intéresse."],
    ["Négociation des modalités", "Choix de la formule, nature de la contribution, contreparties et calendrier."],
    ["Validation de la contribution", "Accord sur le montant ou la valeur de l'apport en nature, et sur les échéances."],
    ["Signature de la convention", "Un document écrit qui fixe les engagements de chaque partie."],
    ["Mise en œuvre des contreparties", "Exécution avant, pendant et après le festival, avec votre interlocuteur dédié."],
    ["Bilan et suivi", "Remise du bilan des contreparties exécutées et échange sur la suite du partenariat."],
  ];
  const sw = [700, 3849, 200, 700, 3849];
  const b = { ...NOB, bottom: line(C.grid, 4) };
  const mk = (i) => [
    cell(Pl(String(i + 1), { font: F.head, size: 30, bold: true, color: C.coral, after: 0, line: 240 }), { w: 700, borders: b, margins: { top: 100, bottom: 100, left: 80, right: 60 } }),
    cell([Pl(steps[i][0], { font: F.head, size: 21, bold: true, color: C.ocean, after: 30, line: 240 }), Pl(steps[i][1], { size: 18, after: 0, line: 252 })], { w: 3849, borders: b, margins: { top: 100, bottom: 100, left: 60, right: 100 } }),
  ];
  const rows = [0, 1, 2, 3].map((r) => new TableRow({ cantSplit: true, children: [...mk(r), gapCell(200), ...mk(r + 4)] }));
  return [
    ...part("11", "Modalités de collaboration", "Du premier échange au bilan, un parcours en huit étapes, pour que chaque partenaire sache à tout moment où il en est et ce qui a été convenu."),
    Img(`${IMG}/process.png`, 620, 277, { before: 40, after: 160 }),
    table(rows, sw),
    spacer(280),
    ...Callout("Le calendrier compte", [
      "En 2026, le financement tardif a figuré parmi les principales difficultés de l'édition. Pour 2027, nous proposons de fixer une date limite d'engagement des partenaires [[date à définir]], afin que les logos figurent sur les premiers supports et que les activations soient préparées dans de bonnes conditions.",
    ], { accent: C.sun, titleColor: C.sunD, after: 0 }),
  ];
}

// ====================================================================== 12 APPEL
function p12() {
  const kv = [
    ["Interlocuteur partenariats", "[[à compléter]]"],
    ["Téléphone", "[[à compléter]]"],
    ["Adresse électronique", "[[à compléter]]"],
    ["Réseaux sociaux officiels", "[[à compléter]]"],
  ];
  return [
    ...part("12", "Devenir partenaire", null),
    spacer(200),
    P("« En devenant partenaire de Fres'Beach 4, vous ne soutenez pas uniquement un événement. Vous contribuez à une initiative qui rassemble, valorise les talents, encourage les comportements responsables et participe au rayonnement de Fresco.", { font: F.head, size: 30, italics: true, color: C.ocean, line: 320, after: 200, align: AlignmentType.LEFT }),
    P("Ensemble, donnons à cette quatrième édition les moyens de porter plus loin son ambition. »", { font: F.head, size: 30, italics: true, color: C.ocean, line: 320, after: 360, align: AlignmentType.LEFT }),
    P("Fres'Beach souhaite construire des relations durables avec les organisations qui croient au potentiel de la jeunesse, à la valorisation des territoires et à la force des initiatives collectives. Si cette ambition vous parle, parlons-en.", { after: 420 }),
    table([new TableRow({ cantSplit: true, children: [cell([
      Pl("FRES'BEACH 4  ·  2027", { size: 22, bold: true, color: C.sun, after: 140, align: AlignmentType.CENTER }),
      Pl("« Célébrer la jeunesse. Valoriser les talents. Préserver l'avenir. »", { font: F.head, size: 32, bold: true, color: C.white, after: 0, line: 300, align: AlignmentType.CENTER }),
    ], { w: CW, fill: C.ocean, margins: { top: 420, bottom: 420, left: 500, right: 500 } })] })], [CW]),
    spacer(420),
    Label("Nous contacter", C.coral, { after: 120 }),
    ...KV(kv, { w1: 3000, after: 120 }),
    Caption("Coordonnées officielles à compléter par l'organisation avant diffusion. Documents disponibles sur demande : dossier institutionnel de Fres'Beach, grille des formules de partenariat, fiche de présentation.", { after: 0 }),
  ];
}

// ====================================================================== BACK
function back() {
  const dash = line("9FB7C6", 6, BorderStyle.DASHED);
  return [
    Background(`${IMG}/sp_back.png`),
    new Paragraph({ children: [W("FRES'BEACH 4", { font: F.head, size: 90, bold: true })], alignment: AlignmentType.CENTER, spacing: { before: 2600, after: 80, line: 240 } }),
    new Paragraph({ children: [W("ÉDITION 2027", { size: 26, bold: true, color: C.sun, cs: 120 })], alignment: AlignmentType.CENTER, spacing: { before: 0, after: 400 } }),
    new Paragraph({ children: [W("Une jeunesse à accompagner, un territoire à valoriser, un avenir à construire.", { font: F.head, size: 32, italics: true })], alignment: AlignmentType.CENTER, spacing: { before: 0, after: 600, line: 300 }, indent: { left: 900, right: 900 } }),
    new Paragraph({
      children: [W("Emplacement du logo officiel", { size: 15, cs: 10 })],
      alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 },
      border: { top: dash, bottom: dash, left: dash, right: dash }, indent: { left: 3200, right: 3200 },
    }),
  ];
}

// ====================================================================== DOCUMENT
const HF = () => ({ headers: { default: header(HL) }, footers: { default: footer("Fres’Beach 4 · Dossier de partenariat 2027") } });
const fullBleed = { page: { size: PAGE.size, margin: { top: 1000, bottom: 600, left: 1418, right: 1418, header: 500, footer: 500 } } };
const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach 4 · Dossier de partenariat et de sponsoring · Édition 2027",
  description: "Dossier de partenariat et de sponsoring de Fres’Beach 4, version de travail à valider",
  styles: L.styles, numbering: L.numbering,
  sections: [
    { properties: fullBleed, headers: emptyHF().headers, footers: { default: coverFooter() }, children: cover() },
    { properties: { page: PAGE }, ...HF(), children: [...sommaire(), ...mot(), ...p01(), ...p02()] },
    { properties: fullBleed, ...emptyHF(), children: divider("sp_div1.png", "PARTIES 03 À 06", "Une proposition de valeur pour votre organisation", "Pourquoi s'engager, où s'engager, et auprès de quels publics.") },
    { properties: { page: PAGE }, ...HF(), children: [...p03().slice(1), ...p04(), ...p05(), ...p06()] },
    { properties: fullBleed, ...emptyHF(), children: divider("sp_div2.png", "PARTIES 07 À 12", "Construire ensemble votre partenariat", "Formules, activations, engagements et modalités.") },
    { properties: { page: PAGE }, ...HF(), children: p07().slice(1) },
    { properties: { page: PAGE_L }, ...HF(), children: p07grid() },
    { properties: { page: PAGE }, ...HF(), children: [...p08(), ...p09(), ...p10(), ...p11(), ...p12()] },
    { properties: fullBleed, ...emptyHF(), children: back() },
  ],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
