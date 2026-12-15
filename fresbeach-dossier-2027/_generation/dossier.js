// Dossier institutionnel Fres'Beach 2027
const fs = require("fs");
const L = require("./lib");
const { D, C, F, CW, NOB, line, fr, runs, P, Pl, Lead, H2, H3, Kicker, Bullets, chapter, cell, table, spacer,
  Callout, KV, Grid, Caption, Photo, Img, Background, Tiles, header, footer, emptyHF, styles, numbering, PAGE } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType, BorderStyle, VerticalAlign } = D;

const IMG = process.argv[2];
const OUT = process.argv[3];
const PAGES = fs.existsSync(process.argv[4] || "") ? JSON.parse(fs.readFileSync(process.argv[4])) : {};

// ====================================================================== COVER
function coverFooter() {
  const W = (t, o) => new TextRun({ text: fr(t), font: F.body, size: o.size, bold: o.bold, color: o.color, characterSpacing: o.cs });
  return new D.Footer({ children: [
    new Paragraph({ children: [W("Fresco  ·  Région du Gboklè  ·  Côte d’Ivoire", { size: 20, bold: true, color: C.ocean, cs: 20 })], spacing: { before: 0, after: 40 }, indent: { left: 334 } }),
    new Paragraph({ children: [W("Version de travail soumise à validation  ·  Décembre 2026", { size: 16, color: C.grey })], spacing: { before: 0, after: 200 }, indent: { left: 334 } }),
  ] });
}

function cover() {
  const W = (t, o) => new TextRun({ text: fr(t), font: o.font || F.body, size: o.size, bold: o.bold, italics: o.italics, color: o.color || C.white, characterSpacing: o.cs });
  const leftBar = { left: { style: BorderStyle.SINGLE, size: 36, color: C.coral, space: 14 } };
  return [
    Background(`${IMG}/cover.png`),
    new Paragraph({
      children: [W("Emplacement du logo officiel", { size: 15, color: C.white, cs: 10 })],
      alignment: AlignmentType.CENTER, spacing: { before: 200, after: 0 },
      border: { top: line("9FB7C6", 6, BorderStyle.DASHED), bottom: line("9FB7C6", 6, BorderStyle.DASHED), left: line("9FB7C6", 6, BorderStyle.DASHED), right: line("9FB7C6", 6, BorderStyle.DASHED) },
      indent: { left: 0, right: 9070 - 2600 },
    }),
    new Paragraph({ children: [W("DOSSIER INSTITUTIONNEL", { size: 26, bold: true, color: C.sun, cs: 80 })], spacing: { before: 2300, after: 120 }, border: leftBar, indent: { left: 320 } }),
    new Paragraph({ children: [W("FRES’BEACH", { font: F.head, size: 124, bold: true })], spacing: { before: 0, after: 160, line: 240 }, border: leftBar, indent: { left: 320 } }),
    new Paragraph({ children: [W("De la valorisation du territoire à la célébration d’une jeunesse engagée", { font: F.head, size: 40, italics: true })], spacing: { before: 0, after: 0, line: 300 }, border: leftBar, indent: { left: 320, right: 2600 } }),
    new Paragraph({ children: [W("ÉDITION 2027", { size: 28, bold: true, cs: 100 })], spacing: { before: 520, after: 0 }, indent: { left: 334 } }),
  ];
}

// ====================================================================== SOMMAIRE
function sommaire() {
  const items = [
    ["", "Fres’Beach en bref", "L’essentiel en une page", "bref"],
    ["", "Mot du commissaire général", "Proposition de texte à valider", "mot"],
    ["01", "Présentation générale", "Identité, concept, public et dimensions du festival", "c01"],
    ["02", "Genèse et histoire", "Le constat, le collectif, les débuts", "c02"],
    ["03", "Les trois premières éditions", "2024, 2025, 2026 : trois étapes d’une construction", "c03"],
    ["04", "Bilan comparatif et évolution", "Frise, tableaux, fréquentations et enseignements", "c04"],
    ["05", "Impact et valeur territoriale", "Ce qui est communiqué, ce qui reste à mesurer", "c05"],
    ["06", "Fres’Beach 4 : l’édition 2027", "Thème, objectifs et quatre axes de programmation", "c06"],
    ["07", "Programmation prévisionnelle", "Deux journées, programme indicatif", "c07"],
    ["08", "Une opportunité pour les partenaires", "Domaines d’engagement et bénéfices", "c08"],
    ["09", "Perspectives et ambitions", "Les orientations envisagées", "c09"],
    ["10", "Conclusion et appel à l’engagement", "Ensemble, écrire la suite", "c10"],
  ];
  const w = [1000, 7298, 1000];
  const rows = items.map(([n, t, d, key]) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(n, { font: F.head, size: 30, bold: true, color: C.coral, after: 0, line: 240 }), { w: w[0], borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
      cell([Pl(t, { font: F.head, size: 25, bold: true, color: C.ocean, after: 20, line: 240 }), Pl(d, { size: 18, color: C.grey, after: 0, line: 240 })], { w: w[1], borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
      cell(Pl(String(PAGES[key] || ""), { size: 22, bold: true, color: C.ocean, after: 0, align: AlignmentType.RIGHT }), { w: w[2], borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
    ],
  }));
  return [
    new Paragraph({ children: [new TextRun({ text: "SOMMAIRE", font: F.body, size: 18, bold: true, color: C.coral, characterSpacing: 60 })], spacing: { after: 80 } }),
    new Paragraph({ heading: D.HeadingLevel.HEADING_1, children: runs("Au fil du dossier") }),
    spacer(160),
    table(rows, w),
    spacer(360),
    ...Callout("Note de lecture", [
      "Ce dossier a été rédigé à partir des informations communiquées par l’équipe d’organisation de Fres’Beach. Les chiffres de fréquentation, de budget et d’audience sont présentés tels qu’ils ont été communiqués : ils n’ont pas fait l’objet d’une vérification indépendante, et leur statut (prévision, annonce ou mesure) est précisé chaque fois qu’il est connu.",
      "Les mentions [[à confirmer]] signalent une information à vérifier ou à compléter. Elles doivent être levées avant toute diffusion externe. Les emplacements photographiques sont réservés à des images authentiques des éditions passées.",
    ], { accent: C.lagon, titleColor: C.lagon }),
  ];
}

// ====================================================================== EN BREF
function enBref() {
  return [
    ...chapter(null, "Fres’Beach en bref"),
    P("**Fres’Beach** est un festival de plage né à Fresco, dans la région du Gboklè, à l’initiative d’un collectif de jeunes leaders originaires de la localité, sous l’impulsion de son commissaire général, Sidibé Akim. Il réunit musique, sport, gastronomie et culture autour de la plage, avec une ambition simple et exigeante : faire de Fresco une destination à part entière, plutôt qu’un point de départ vers les loisirs des villes voisines."),
    P("Trois éditions ont été organisées depuis 2024. La première, sur la plage d’Obougoudou, a permis de valider le concept. La deuxième, le 20 avril 2025, a enrichi le programme et attiré des visiteurs venus d’au-delà de Fresco. La troisième, le 5 avril 2026, a marqué un changement d’échelle : l’organisation fait état de 5 000 participants et d’un public venu notamment d’Abidjan, de Sassandra, de Gagnoa et de la diaspora."),
    P("La quatrième édition, prévue en 2027, porte le thème proposé « Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! ». Elle associe la fête à la prévention, à la citoyenneté, à la promotion des talents et au développement du territoire, autour de quatre axes : jeunesse et prévention ; culture et divertissement ; sport, loisirs et citoyenneté ; tourisme et dynamisation économique."),
    P("Depuis ses débuts, Fres’Beach est accompagné par la mairie de Fresco et le Conseil régional du Gboklè. Il invite aujourd’hui les entreprises, les institutions, les associations et les acteurs culturels à rejoindre une initiative locale qui porte une ambition collective.", { after: 360 }),
    ...Tiles([
      { value: "3", label: "éditions organisées, en 2024, 2025 et 2026", color: C.ocean },
      { value: "5 000", label: "participants communiqués pour l’édition 2026 (*)", color: C.lagon },
      { value: "2", label: "partenaires institutionnels présents aux trois éditions", color: C.turq },
      { value: "4", label: "axes de programmation proposés pour 2027", color: C.coral },
    ], { after: 120 }),
    Caption("(*) Chiffre communiqué par l’organisation ; méthode de comptage à préciser. Partenaires institutionnels : mairie de Fresco et Conseil régional du Gboklè."),
  ];
}

// ====================================================================== MOT
function mot() {
  const L1 = (s, o = {}) => P(s, { font: F.head, size: 22, line: 276, after: 130, ...o });
  return [
    ...chapter(null, "Mot du commissaire général"),
    ...Callout("Proposition de texte à valider", [
      "Ce texte est une proposition rédigée pour M. Sidibé Akim, commissaire général de Fres’Beach. Il ne reprend aucune déclaration publique existante. Il doit être relu, ajusté et validé par l’intéressé avant toute publication.",
    ], { accent: C.coral, fill: C.coralL, after: 220 }),
    L1("Chers partenaires, chers amis de Fresco,", { italics: true }),
    L1("Fres’Beach est né d’une conviction partagée par un groupe de jeunes de Fresco : notre localité méritait mieux que d’être un lieu que l’on quitte pour aller se divertir ailleurs. À chaque période de vacances, nous voyions des jeunes de chez nous prendre la route de Sassandra ou de San Pedro, alors que nous avions, à portée de main, une plage, une culture et une énergie qui ne demandaient qu’à être mises en lumière."),
    L1("L’idée de Fres’Beach est partie de ce constat. Nous voulions un rendez-vous qui rassemble, qui fasse vivre notre plage, qui offre une scène à nos talents et un moment de fête à nos familles. Nous voulions surtout montrer que Fresco pouvait devenir une destination."),
    L1("Les débuts ont été modestes. La première édition, en 2024, s’est construite avec nos propres moyens, des contributions locales et des appuis en nature. Nous manquions d’expérience et de ressources, mais pas de volonté. L’accueil de la population nous a confortés dans l’idée que ce projet répondait à une attente réelle."),
    L1("Chaque édition nous a appris quelque chose. Nous avons appris à mieux nous organiser, à anticiper la logistique, la sonorisation et la sécurité. Nous avons compris que la confiance des partenaires se gagne dans la durée, par le respect des engagements pris et par la transparence sur ce qui a été accompli. Sur ce point, nous savons que des progrès restent à faire, notamment dans la restitution photographique et vidéo de nos actions, et nous nous y engageons."),
    L1("Je tiens à exprimer notre reconnaissance à la mairie de Fresco et au Conseil régional du Gboklè, qui nous accompagnent depuis le début, ainsi qu’aux autorités, aux artistes, aux bénévoles, aux commerçants et aux familles qui ont fait vivre chaque édition."),
    L1("Avec Fres’Beach 4, nous souhaitons franchir une nouvelle étape. Le thème que nous proposons pour 2027, « Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! », traduit une responsabilité que nous ressentons envers la jeunesse. Un festival tourné vers les jeunes ne peut pas être seulement un moment de divertissement. Il peut aussi être un espace de prévention, de dialogue et d’engagement."),
    L1("Notre ambition est de construire un événement durable, porté avec les populations, les institutions et les partenaires. Fres’Beach appartient à celles et ceux qui le font vivre. Nous vous invitons à écrire avec nous la suite de cette histoire.", { after: 360 }),
    Pl("Sidibé Akim", { font: F.head, size: 26, bold: true, color: C.ocean, align: AlignmentType.RIGHT, after: 20 }),
    Pl("Commissaire général de Fres’Beach", { size: 19, color: C.grey, align: AlignmentType.RIGHT, after: 0 }),
  ];
}

// ====================================================================== 01 PRESENTATION
function c01() {
  const dims = [
    ["Culturelle", "Musique, danses traditionnelles, concours de danse et de chant, artistes locaux et invités.", C.coral],
    ["Touristique", "Mise en valeur de la plage et des sites de Fresco, balade lagunaire, visiteurs venus d’autres villes.", C.lagon],
    ["Sportive", "Tournois de plage, beach soccer et beach-volley, jeux populaires, fitness.", C.turq],
    ["Gastronomique", "Restauration locale, spécialités culinaires, concours gastronomique prévu en 2027.", C.sun],
    ["Économique", "Expositions artisanales, stands commerciaux, espaces pour les entrepreneurs et les partenaires.", C.ocean],
  ];
  const gap = 120, w = Math.floor((CW - gap * 4) / 5);
  const widths = []; dims.forEach((_, i) => { widths.push(w); if (i < 4) widths.push(gap); });
  widths[widths.length - 1] += CW - widths.reduce((a, b) => a + b, 0);
  const cells = [];
  dims.forEach(([t, d, col], i) => {
    cells.push(cell([
      Pl(t, { font: F.head, size: 21, bold: true, color: C.ocean, after: 80, line: 240 }),
      Pl(d, { size: 17, after: 0, line: 252 }),
    ], { w: widths[i * 2], fill: C.ivory, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: 30, color: col } }, margins: { top: 160, bottom: 160, left: 140, right: 120 } }));
    if (i < 4) cells.push(cell(new Paragraph({ children: [] }), { w: gap }));
  });
  return [
    ...chapter("01", "Présentation générale", "Avant d’être un événement, Fres’Beach est une réponse : celle de jeunes de Fresco qui ont décidé de faire de leur plage un lieu de rassemblement, de fierté et d’opportunités."),
    H2("Une identité ancrée dans un territoire"),
    P("Fres’Beach est un festival de plage organisé à Fresco, dans la région du Gboklè, sur le littoral du sud-ouest ivoirien. Il a été créé par un collectif de jeunes leaders originaires de la localité, sous l’impulsion de son commissaire général, Sidibé Akim. Son nom, qui évoque à la fois la ville et la plage, résume son identité : un lieu, un décor, et l’envie de les faire connaître."),
    ...Callout("Repères sur Fresco", [
      "Fresco est le chef-lieu du département du même nom, rattaché à la région du Gboklè et au district du Bas-Sassandra. Le département compte trois sous-préfectures (Dahiri, Fresco et Gbagbam) et 107 752 habitants selon le recensement général de la population et de l’habitat de 2021.",
      Pl("Sources : Wikipédia, article « Fresco Department » ; CityPopulation.de, d’après l’Institut national de la statistique (RGPH 2021). Données de contexte à vérifier auprès de l’INS avant publication.", { size: 16, color: C.grey, italics: true, after: 0 }),
    ], { accent: C.lagon, titleColor: C.lagon }),
    H2("Un concept simple : la plage comme scène"),
    P("Le principe de Fres’Beach tient en une idée : réunir sur la plage ce qui fait la vie d’un territoire. La musique et la danse y côtoient le sport, la cuisine locale, l’artisanat et la découverte des sites de Fresco. Chaque édition propose ainsi un programme mêlant concerts, animations de plage, compétitions sportives, concours et espaces de restauration, dans un cadre ouvert et convivial."),
    P("Ce choix n’est pas seulement esthétique. En faisant de la plage le cœur de l’événement, les organisateurs mettent en avant l’atout le plus visible de Fresco, celui sur lequel la localité peut construire son attractivité."),
    H2("Positionnement et vocation"),
    P("Fres’Beach se situe à la rencontre de trois univers : le festival populaire, ouvert à tous ; l’événement de valorisation touristique ; l’initiative citoyenne portée par la jeunesse. Cette triple identité fait sa singularité, et son ancrage local en est le fil conducteur."),
    P("Sa vocation peut se résumer ainsi : valoriser Fresco, offrir à la jeunesse un espace d’expression et de rencontre, et faire vivre l’économie locale le temps de l’événement."),
    H2("Un public large, une jeunesse au premier plan"),
    P("Selon les informations communiquées pour l’édition 2026, le public de Fres’Beach est principalement composé de jeunes et d’adultes âgés de 18 à 50 ans, ainsi que de familles. Il ne se limite plus aux habitants de Fresco : l’organisation fait état de visiteurs venus d’Abidjan, de Sassandra et de Gagnoa, de membres de la diaspora et de touristes. La méthode utilisée pour établir cette description du public n’est pas précisée [[à confirmer]]."),
    H2("Cinq dimensions complémentaires"),
    P("Le festival s’organise autour de cinq dimensions qui se renforcent mutuellement. Elles reprennent les activités proposées lors des éditions passées et celles prévues pour 2027.", { after: 200 }),
    table([new TableRow({ cantSplit: true, children: cells })], widths),
    spacer(200),
    H2("Plus qu’une fête"),
    P("Au fil des éditions, Fres’Beach a progressivement élargi son propos. Les thèmes retenus en témoignent. La première édition invitait à découvrir les sites touristiques de Fresco. La troisième plaçait « la jeunesse au cœur de l’entrepreneuriat, de la culture et du tourisme vert » et intégrait une sensibilisation environnementale. La quatrième propose de mobiliser la jeunesse contre la drogue et les substances illicites."),
    P("Cette évolution traduit un glissement. D’un événement de divertissement, Fres’Beach devient peu à peu un rendez-vous de valorisation territoriale et de mobilisation de la jeunesse. La fête demeure le point d’entrée ; elle sert désormais aussi de support à des messages et à des actions qui dépassent le temps du festival."),
  ];
}

// ====================================================================== 02 GENESE
function c02() {
  const enjeux = [
    ["1", "La mobilité des jeunes vers Sassandra et San Pedro pour leurs loisirs."],
    ["2", "La faible visibilité touristique de Fresco."],
    ["3", "Le manque d’activités culturelles et économiques pendant les vacances."],
    ["4", "Le besoin d’un événement fédérateur pour la jeunesse et les populations locales."],
  ];
  const w = [4549, 200, 4549];
  const mk = ([n, t]) => cell([
    Pl(n, { font: F.head, size: 34, bold: true, color: C.coral, after: 20, line: 240 }),
    Pl(t, { size: 20, after: 0, line: 264 }),
  ], { w: 4549, fill: C.ivory, margins: { top: 160, bottom: 160, left: 220, right: 200 } });
  const gapCell = () => cell(new Paragraph({ children: [] }), { w: 200 });
  const gapRow = () => new TableRow({ height: { value: 200, rule: D.HeightRule.EXACT }, children: [cell(new Paragraph({ children: [] }), { w: 4549 }), gapCell(), cell(new Paragraph({ children: [] }), { w: 4549 })] });
  return [
    ...chapter("02", "Genèse et histoire", "Fres’Beach n’est pas né d’un plan marketing. Il est né d’un constat partagé par des jeunes attachés à leur ville, et de leur décision d’agir."),
    H2("Un constat de départ"),
    P("Fresco dispose d’une plage, d’une lagune, d’une culture vivante et d’une jeunesse pleine d’énergie. Pourtant, au moment où naît l’idée de Fres’Beach, la localité ne compte pas de grand événement capable de fédérer ses habitants et d’attirer des visiteurs."),
    P("Pendant les vacances, une partie des jeunes prend la direction de Sassandra ou de San Pedro pour se divertir. Les activités culturelles et économiques se font rares, et la localité reste peu visible sur la carte touristique du pays. Le potentiel est là, mais il ne trouve pas de rendez-vous pour s’exprimer.", { after: 220 }),
    new Paragraph({ children: [new TextRun({ text: "LES QUATRE ENJEUX À L’ORIGINE DU FESTIVAL", font: F.body, size: 17, bold: true, color: C.coral, characterSpacing: 30 })], spacing: { after: 120 }, keepNext: true }),
    table([
      new TableRow({ cantSplit: true, children: [mk(enjeux[0]), gapCell(), mk(enjeux[1])] }),
      gapRow(),
      new TableRow({ cantSplit: true, children: [mk(enjeux[2]), gapCell(), mk(enjeux[3])] }),
    ], w),
    spacer(120),
    H2("Un collectif de jeunes leaders"),
    P("C’est de ce constat que part un groupe de jeunes leaders originaires de Fresco. Leur point commun n’est pas l’expérience de l’événementiel, qu’ils acquerront en chemin, mais l’attachement à leur localité et la conviction qu’elle peut offrir à sa jeunesse ce que celle-ci allait chercher ailleurs."),
    P("Ils décident de créer ce qui manque : un festival de plage qui réunisse la musique, le sport, la gastronomie et la culture, et qui donne envie de venir à Fresco plutôt que d’en partir."),
    H2("L’impulsion d’un commissaire général"),
    P("Le projet prend forme sous l’impulsion de Sidibé Akim, qui en assure le commissariat général. Avec le collectif, il fait le pari de lancer une première édition sans attendre d’avoir réuni tous les moyens que l’on pourrait juger nécessaires. Ce choix de l’action, assumé dès le départ, marque durablement l’esprit du festival."),
    H2("Des débuts à la force de la volonté"),
    P("La première édition, en 2024, repose sur l’autofinancement des fondateurs, complété par des contributions locales et des appuis en nature. La communication s’appuie sur les moyens disponibles : le bouche-à-oreille, des affiches locales, WhatsApp et Facebook. Les moyens financiers sont limités, l’expérience logistique encore à construire."),
    P("Ces contraintes n’empêchent pas l’essentiel. Selon le bilan dressé par les organisateurs, la population répond présente, le concept trouve son public et l’initiative obtient le soutien de deux partenaires institutionnels, la mairie de Fresco et le Conseil régional du Gboklè, qui resteront aux côtés du festival lors des éditions suivantes."),
    H2("Une ambition : faire de Fresco une destination"),
    P("Dès l’origine, l’objectif dépasse l’organisation d’une fête. Les fondateurs veulent faire de Fresco une destination incontournable en Côte d’Ivoire, un lieu que l’on choisit pour sa plage, sa culture et son accueil. Cette ambition, qui se construit dans la durée, donne au projet sa direction. Elle explique pourquoi chaque édition a cherché à aller un peu plus loin que la précédente, dans son programme comme dans son public."),
  ];
}

// ====================================================================== 03 EDITIONS
function c03() {
  return [
    ...chapter("03", "Les trois premières éditions", "De 2024 à 2026, Fres’Beach a grandi édition après édition. Chacune a eu sa fonction : prouver que l’idée tenait, consolider ce qui fonctionnait, puis changer d’échelle."),

    // ---------------- FB1
    Kicker("Fres’Beach 1  ·  2024", C.coral, { before: 120 }),
    H2("La naissance d’une initiative"),
    P("La première édition se tient en 2024 sur la plage d’Obougoudou. Son thème annonce l’intention : édition inaugurale, elle invite à découvrir les sites touristiques de Fresco. Le programme mise sur la convivialité et les ressources locales, avec des animations de plage, des jeux, de la musique, des danses traditionnelles, de la restauration locale et une balade lagunaire. Les artistes à l’affiche sont des artistes locaux."),
    P("L’édition reçoit la présence de plusieurs autorités : le sous-préfet de Fresco, le premier adjoint au maire de Fresco et le directeur de cabinet du Conseil régional. Pour une initiative naissante, portée par des jeunes et financée par ses fondateurs et par des contributions locales, ce soutien institutionnel constitue un signal important."),
    P("Les organisateurs tablaient sur une fréquentation de 500 à 700 participants. Ce chiffre correspond à une prévision : la fréquentation effective n’a pas été communiquée [[à confirmer]]."),
    P("Pour les organisateurs, cette première édition a surtout apporté une preuve : l’idée répondait à une attente. Ils en retiennent une première mobilisation réussie, la validation du concept et l’engouement de la population. Deux limites ressortent aussi de l’expérience : des moyens financiers limités et un manque d’expérience logistique. C’est le courage d’un collectif qui a fait exister l’événement, bien plus que ses moyens."),
    H3("Fiche d’identité"),
    ...KV([
      ["Année", "2024 (date précise [[à confirmer]])"],
      ["Lieu", "Plage d’Obougoudou"],
      ["Thème", "Édition inaugurale, découverte des sites touristiques de Fresco"],
      ["Fréquentation", "500 à 700 participants attendus (prévision)"],
      ["Activités", "Animations de plage, jeux, musique, danses traditionnelles, restauration locale, balade lagunaire"],
      ["Artistes", "Artistes locaux"],
      ["Personnalités", "Sous-préfet de Fresco ; premier adjoint au maire de Fresco ; directeur de cabinet du Conseil régional"],
      ["Partenaires", "Mairie de Fresco ; Conseil régional du Gboklè"],
      ["Financement", "Autofinancement des fondateurs, contributions locales, appuis en nature"],
      ["Communication", "Bouche-à-oreille, affiches locales, WhatsApp, Facebook"],
    ]),
    ...Photo("Photographie authentique de Fres’Beach 1 (2024), plage d’Obougoudou"),

    // ---------------- FB2
    Kicker("Fres’Beach 2  ·  20 avril 2025", C.lagon, { before: 480 }),
    H2("La consolidation du concept"),
    P("L’année suivante, le 20 avril 2025, Fres’Beach revient sur la plage d’Obougoudou avec un programme enrichi. Aux animations de la première édition s’ajoutent des tournois sportifs de plage, des concours et des animations élargies. L’affiche gagne en attractivité avec la venue de l’artiste de zouglou Devency."),
    P("Cette édition marque une étape dans la structuration du projet. Elle s’appuie sur un budget prévisionnel de 2 500 000 FCFA ; le budget effectivement réalisé n’a pas été communiqué [[à confirmer]]. La communication s’élargit : aux affiches et aux réseaux sociaux s’ajoutent les radios locales et des influenceurs locaux."),
    P("Selon l’organisation, la fréquentation se situe entre 1 000 et 1 500 participants. Le statut de ce chiffre, prévision ou estimation établie après l’événement, reste à préciser [[à confirmer]]. L’édition aurait par ailleurs attiré des visiteurs extérieurs à Fresco et suscité les premiers articles et partages, signe d’une visibilité accrue."),
    P("Le principal acquis mis en avant par les organisateurs est la fidélisation du public. Les difficultés, elles, sont clairement identifiées : la logistique, la sonorisation et la sécurité. L’équipe en tire trois pistes d’amélioration : la création de commissions spécialisées, la structuration des partenariats et la formalisation du budget prévisionnel. Ces pistes témoignent d’une organisation qui apprend de son expérience et cherche à se doter de méthodes plus solides. Leur degré de mise en œuvre lors de l’édition 2026 reste à documenter [[à confirmer]]."),
    H3("Fiche d’identité"),
    ...KV([
      ["Date", "20 avril 2025"],
      ["Lieu", "Plage d’Obougoudou"],
      ["Thème", "Non communiqué [[à confirmer]]"],
      ["Fréquentation", "1 000 à 1 500 participants annoncés (statut à préciser)"],
      ["Programme", "Programme enrichi : tournois sportifs de plage, concours, animations élargies"],
      ["Artiste invité", "Devency"],
      ["Partenaires", "Mairie de Fresco ; Conseil régional du Gboklè"],
      ["Budget", "Budget prévisionnel de 2 500 000 FCFA"],
      ["Communication", "Affiches, réseaux sociaux, radios locales, influenceurs locaux"],
      ["Retombées communiquées", "Visibilité accrue, premiers articles et partages, affluence de visiteurs hors Fresco (références des articles à fournir)"],
    ]),
    ...Photo("Photographie authentique de Fres’Beach 2 (20 avril 2025), tournois ou concert"),

    // ---------------- FB3
    Kicker("Fres’Beach 3  ·  5 avril 2026", C.turq, { before: 480 }),
    H2("Un changement d’échelle"),
    P("Le 5 avril 2026, Fres’Beach franchit un cap. L’édition se place sous le thème « La jeunesse au cœur de l’entrepreneuriat, de la culture et du tourisme vert ». Ce thème relie la fête à des enjeux de développement : l’initiative économique des jeunes, la culture et un tourisme respectueux de l’environnement."),
    P("Le programme se diversifie nettement : concerts, DJ, sports de plage, concours de danse, gastronomie, expositions artisanales et sensibilisation environnementale. L’artiste Pikatchou le Moine est à l’affiche. Le lieu de cette édition n’a pas été précisé dans les informations transmises [[à confirmer]]."),
    P("Selon l’organisation, 5 000 personnes ont participé à l’événement. Le public, principalement âgé de 18 à 50 ans, réunit des familles, des visiteurs venus d’Abidjan, de Sassandra et de Gagnoa, des membres de la diaspora et des touristes. La méthode de comptage n’a pas été précisée [[à confirmer]]."),
    P("La présence institutionnelle s’élargit elle aussi au-delà de Fresco. L’organisation indique la présence du préfet du département de Fresco, du maire de la commune de Méagui, d’un représentant de la mairie de Sassandra, du chef de cabinet du ministre Légré [[intitulé exact à confirmer]] et du chef de cabinet du Conseil régional."),
    P("Les partenaires institutionnels, la mairie de Fresco et le Conseil régional du Gboklè, ainsi que des sponsors dont les noms n’ont pas été communiqués, apportent des contributions de nature financière, matérielle et médiatique [[répartition par partenaire à préciser]]. Le budget global de l’édition [[montant exact à confirmer]] couvre la scène, le son, la lumière, la sécurité, la communication, la logistique, l’accueil des artistes, la restauration et le transport. L’organisation indique un résultat financier équilibré."),
    P("La communication change aussi de dimension. Elle combine affiches, Facebook, TikTok, WhatsApp, radios, animateurs et street marketing. MAA BIO est associé au dispositif, et l’organisation fait état d’un million de vues obtenues avec MAA BIO [[source et méthode de calcul à préciser]]."),
    P("Les sponsors bénéficient de contreparties : logos sur les affiches, annonces au micro, stands et visibilité sur les réseaux sociaux. Selon l’organisation, les engagements pris envers eux ont été globalement respectés, avec une marge de progrès reconnue sur le reporting photographique et vidéo."),
    P("Forte affluence et notoriété grandissante sont les succès mis en avant. Le financement tardif et la pression logistique en sont les principales difficultés. Ces deux points, présents sous des formes différentes depuis les débuts, dessinent les priorités des prochaines éditions."),
    H3("Fiche d’identité"),
    ...KV([
      ["Date", "5 avril 2026"],
      ["Lieu", "Non précisé [[à confirmer]]"],
      ["Thème", "« La jeunesse au cœur de l’entrepreneuriat, de la culture et du tourisme vert »"],
      ["Fréquentation", "5 000 participants (chiffre communiqué par l’organisation, méthode à préciser)"],
      ["Public", "Principalement 18 à 50 ans ; familles ; visiteurs d’Abidjan, de Sassandra et de Gagnoa ; diaspora ; touristes"],
      ["Activités", "Concerts, DJ, sports de plage, concours de danse, gastronomie, expositions artisanales, sensibilisation environnementale"],
      ["Artiste", "Pikatchou le Moine"],
      ["Personnalités", "Préfet du département de Fresco ; maire de la commune de Méagui ; représentant de la mairie de Sassandra ; chef de cabinet du ministre Légré ; chef de cabinet du Conseil régional"],
      ["Partenaires", "Mairie de Fresco ; Conseil régional du Gboklè ; contributions financières, matérielles et médiatiques"],
      ["Budget global", "Communiqué sous la forme « 4 0000 000 FCFA » [[montant exact à confirmer]]"],
      ["Postes de dépenses", "Scène, son, lumière, sécurité, communication, logistique, accueil des artistes, restauration, transport"],
      ["Résultat financier", "Équilibré, selon l’organisation"],
      ["Communication", "Affiches, Facebook, TikTok, WhatsApp, radios, animateurs, street marketing ; MAA BIO"],
      ["Audience numérique", "1 000 000 de vues avec MAA BIO, selon l’organisation (source et méthode à préciser)"],
      ["Contreparties sponsors", "Logos sur affiches, annonces au micro, stands, visibilité sur les réseaux sociaux"],
    ], { w1: 2300 }),
    ...Photo("Photographie authentique de Fres’Beach 3 (5 avril 2026), vue du public ou de la scène"),
    ...Callout("En résumé", [
      "**2024 : prouver.** Une première édition autofinancée valide le concept et reçoit le soutien des institutions locales.",
      "**2025 : consolider.** Le programme s’enrichit, la communication s’élargit, le public se fidélise et l’équipe identifie ses axes de progrès.",
      "**2026 : changer d’échelle.** Le thème s’ouvre aux enjeux de développement, le public et la présence institutionnelle dépassent Fresco, les sponsors font leur apparition.",
      "Le chapitre suivant met ces trois éditions en regard, pour mesurer le chemin parcouru et ce qu’il reste à construire.",
    ], { accent: C.ocean, titleColor: C.ocean }),
  ];
}

// ====================================================================== 04 BILAN
function c04() {
  const wcmp = [1900, 2466, 2466, 2466];
  const lessons = [
    ["Le concept répond à une attente.", "D’une édition à l’autre, les organisateurs constatent l’engouement de la population et la fidélité du public. L’idée de départ, offrir à Fresco un grand rendez-vous de plage, a trouvé son public."],
    ["La logistique est le défi permanent.", "Manque d’expérience en 2024 ; logistique, sonorisation et sécurité en 2025 ; pression logistique en 2026 : la question revient à chaque édition. Elle appelle une organisation par commissions et une préparation plus anticipée."],
    ["Le financement doit être sécurisé plus tôt.", "Les moyens limités des débuts et le financement tardif de 2026 montrent l’intérêt d’un calendrier de mobilisation des partenaires engagé plusieurs mois avant l’événement."],
    ["La mesure des résultats reste à construire.", "Fréquentation, audience numérique, retombées économiques : les chiffres disponibles sont des prévisions ou des déclarations. Des indicateurs vérifiables renforceront la crédibilité du festival auprès de ses partenaires."],
    ["L’ancrage institutionnel est solide.", "Le soutien constant de la mairie de Fresco et du Conseil régional du Gboklè, ainsi que la présence d’autorités de plus en plus diverses, constituent une base sur laquelle bâtir des partenariats plus larges."],
    ["Le festival se charge de sens.", "En passant de la découverte touristique au tourisme vert, puis à la prévention, Fres’Beach affirme une dimension citoyenne qui le distingue d’un simple événement festif."],
  ];
  const lw = [900, CW - 900];
  const lessonRows = lessons.map(([t, d], i) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(String(i + 1).padStart(2, "0"), { font: F.head, size: 34, bold: true, color: C.coral, after: 0, line: 240 }), { w: lw[0], borders: { ...NOB, bottom: line(C.grid, 4) }, margins: { top: 140, bottom: 140, left: 60, right: 100 } }),
      cell([Pl(t, { font: F.head, size: 23, bold: true, color: C.ocean, after: 50, line: 252 }), Pl(d, { size: 20, after: 0, line: 268 })], { w: lw[1], borders: { ...NOB, bottom: line(C.grid, 4) }, margins: { top: 140, bottom: 140, left: 100, right: 100 } }),
    ],
  }));
  return [
    ...chapter("04", "Bilan comparatif et évolution", "Mises côte à côte, les trois premières éditions racontent une progression. Elles révèlent aussi les points sur lesquels Fres’Beach doit encore se renforcer, à commencer par la mesure de ses propres résultats."),
    H2("Quatre étapes, de 2024 à 2027"),
    Img(`${IMG}/frise.png`, 620, 262, { before: 60, after: 40, keepNext: true }),
    Caption("Frise chronologique des éditions de Fres’Beach. Les fréquentations sont celles communiquées par l’organisation ; leur statut est détaillé plus loin."),
    H2("Tableau comparatif des trois éditions"),
    ...Grid(["Rubrique", "Fres’Beach 1 · 2024", "Fres’Beach 2 · 2025", "Fres’Beach 3 · 2026"], [
      ["Date", "2024 (date précise à confirmer)", "20 avril 2025", "5 avril 2026"],
      ["Lieu", "Plage d’Obougoudou", "Plage d’Obougoudou", "Non précisé"],
      ["Thème", "Édition inaugurale, découverte des sites touristiques de Fresco", "Non communiqué", "« La jeunesse au cœur de l’entrepreneuriat, de la culture et du tourisme vert »"],
      ["Fréquentation", "500 à 700 (attendue)", "1 000 à 1 500 (annoncée)", "5 000 (communiquée)"],
      ["Artiste(s)", "Artistes locaux", "Devency", "Pikatchou le Moine"],
      ["Personnalités", "Sous-préfet de Fresco ; premier adjoint au maire de Fresco ; directeur de cabinet du Conseil régional", "Non communiquées", "Préfet du département de Fresco ; maire de Méagui ; représentant de la mairie de Sassandra ; chef de cabinet du ministre Légré ; chef de cabinet du Conseil régional"],
      ["Partenaires institutionnels", "Mairie de Fresco ; Conseil régional du Gboklè", "Mairie de Fresco ; Conseil régional du Gboklè", "Mairie de Fresco ; Conseil régional du Gboklè"],
      ["Financement et budget", "Autofinancement, contributions locales, appuis en nature", "Budget prévisionnel de 2 500 000 FCFA", "Contributions financières, matérielles et médiatiques ; budget à confirmer ; résultat équilibré selon l’organisation"],
      ["Réussites mises en avant", "Première mobilisation réussie, validation du concept, engouement de la population", "Fidélisation du public, visibilité accrue", "Forte affluence, notoriété grandissante"],
      ["Difficultés", "Moyens financiers limités, manque d’expérience logistique", "Logistique, sonorisation, sécurité", "Financement tardif, pression logistique"],
    ], wcmp, { size: 17 }),
    Caption("Source : informations communiquées par l’organisation de Fres’Beach. Les réussites et difficultés reflètent l’appréciation des organisateurs."),
    H2("Des partenariats stables, des soutiens qui se diversifient"),
    P("La mairie de Fresco et le Conseil régional du Gboklè sont aux côtés du festival depuis la première édition. Cette constance est un atout : elle témoigne d’un ancrage institutionnel durable et d’une confiance renouvelée d’année en année."),
    P("Le financement, lui, a changé de nature. En 2024, l’événement repose sur l’autofinancement des fondateurs, des contributions locales et des appuis en nature. En 2025, il s’appuie sur un budget prévisionnel de 2 500 000 FCFA. En 2026, les contributions sont à la fois financières, matérielles et médiatiques, et des sponsors bénéficient de contreparties de visibilité. La présence institutionnelle s’élargit également, avec des autorités venues de Méagui et de Sassandra et un représentant ministériel."),
    P("Il reste à documenter la contribution exacte de chaque partenaire et à formaliser les relations avec les sponsors, dont les noms n’ont pas été communiqués pour ce dossier."),


    H2("Fréquentation : ce que disent les chiffres, et ce qu’ils ne disent pas"),
    P("Les trois chiffres de fréquentation disponibles n’ont pas la même nature. Le premier est une prévision, le deuxième une annonce dont le statut reste à préciser, le troisième une donnée communiquée par l’organisation après l’événement. Aucun ne résulte d’un comptage documenté. Le graphique les présente côte à côte, en conservant ces distinctions."),
    Img(`${IMG}/frequentation.png`, 620, 344, { before: 80, after: 40, keepNext: true }),
    Caption("Fréquentation par édition selon les informations communiquées. Pour 2024 et 2025, la partie hachurée représente l’écart entre la valeur basse et la valeur haute de la fourchette.", { after: 200 }),
    ...Grid(["Édition", "Valeur", "Nature du chiffre", "Fréquentation mesurée"], [
      ["Fres’Beach 1 · 2024", "500 à 700", "Fréquentation attendue (prévision)", "Non disponible"],
      ["Fres’Beach 2 · 2025", "1 000 à 1 500", "Fréquentation annoncée (prévision ou estimation, à préciser)", "Non disponible"],
      ["Fres’Beach 3 · 2026", "5 000", "Fréquentation communiquée par l’organisation", "Méthode de comptage à préciser"],
    ], [2100, 1500, 3398, 2300], { size: 18, after: 200 }),
    P("Ces chiffres suggèrent une audience en croissance. Leur nature différente interdit toutefois d’en tirer un taux de progression : comparer une prévision à une estimation établie après l’événement reviendrait à mesurer deux choses distinctes. Pour les éditions à venir, un dispositif de comptage simple (billetterie, bracelets, comptage aux accès ou estimation par zones) fournirait un indicateur fiable, précieux pour les partenaires comme pour les autorités."),

    H2("Une programmation qui s’élargit"),
    ...Grid(["Activité", "2024", "2025", "2026", "2027 (prévu)"], [
      ["Musique et scène", "Artistes locaux, musique", "Artiste invité (Devency)", "Concerts, DJ, Pikatchou le Moine", "Artistes invités, soirées musicales et DJ, scène découverte"],
      ["Danse et concours", "Danses traditionnelles", "Concours", "Concours de danse", "Danses traditionnelles, concours de danse et de chant, défilé de créations locales"],
      ["Sport et jeux", "Jeux, animations de plage", "Tournois sportifs de plage", "Sports de plage", "Beach soccer, beach-volley, jeux populaires, fitness et zumba"],
      ["Gastronomie", "Restauration locale", "", "Gastronomie", "Village gastronomique, concours gastronomique"],
      ["Artisanat et entrepreneuriat", "", "", "Expositions artisanales", "Exposition-vente, promotion des artisans et entrepreneurs"],
      ["Découverte du territoire", "Sites touristiques, balade lagunaire", "", "Thème du tourisme vert", "Promotion touristique de Fresco"],
      ["Sensibilisation et citoyenneté", "", "", "Sensibilisation environnementale", "Village Jeunesse et Prévention, nettoyage de la plage"],
      ["Enfants", "", "", "", "Activités et village des enfants"],
    ], [1900, 1700, 1700, 1800, 2198], { size: 17, after: 60 }),
    Caption("Une case vide signifie que l’activité n’apparaît pas dans les informations communiquées pour l’édition concernée, et non qu’elle était absente."),
    P("D’après les informations disponibles, trois mouvements se dégagent. Le sport apparaît en 2025 avec les tournois de plage, puis s’affirme. Les dimensions économiques, avec l’artisanat et la gastronomie, prennent de l’importance en 2026. Enfin, une dimension citoyenne émerge avec la sensibilisation environnementale de 2026, avant de devenir centrale dans le projet 2027."),

    H2("Une communication qui se diversifie"),
    Caption("● : canal mentionné dans les informations communiquées. Une case vide ne signifie pas que le canal n’a pas été utilisé.", { after: 100 }),
    ...Grid(["Canal", "2024", "2025", "2026"], [
      ["Bouche-à-oreille", "●", "", ""],
      ["Affiches", "● (locales)", "●", "●"],
      ["WhatsApp", "●", "", "●"],
      ["Facebook", "●", "", "●"],
      ["Réseaux sociaux (sans précision)", "", "●", ""],
      ["TikTok", "", "", "●"],
      ["Radios", "", "● (locales)", "●"],
      ["Influenceurs locaux", "", "●", ""],
      ["Animateurs, street marketing", "", "", "●"],
      ["MAA BIO", "", "", "●"],
    ], [3398, 1966, 1967, 1967], { size: 17, centerCols: true, after: 60, vCenter: true }),
    P("En trois ans, Fres’Beach est passé d’une communication de proximité, fondée sur le bouche-à-oreille et les réseaux personnels, à un dispositif combinant affichage, radios, réseaux sociaux, animation de terrain et relais numériques. L’arrivée de TikTok et la présence de MAA BIO dans le dispositif semblent traduire une attention croissante portée aux publics jeunes et aux contenus vidéo. Le million de vues annoncé avec MAA BIO devra cependant être documenté (plateforme, période, nature des vues) pour pouvoir être valorisé auprès des partenaires."),

    H2("Les enseignements de trois éditions"),
    P("Au terme de ces trois éditions, six enseignements se dégagent. Ils constituent la base sur laquelle se construit Fres’Beach 4.", { after: 160 }),
    table(lessonRows, lw),
    spacer(120),
  ];
}

// ====================================================================== 05 IMPACT
function c05() {
  const w = [1750, 2600, 2474, 2474];
  return [
    ...chapter("05", "Impact et valeur territoriale", "Un festival ne se mesure pas seulement au nombre de ses participants. Sa valeur tient aussi à ce qu’il change, ou peut changer, pour un territoire et ses habitants."),
    H2("Une lecture prudente de l’impact"),
    P("Les retombées présentées ici distinguent trois niveaux. Le premier rassemble les éléments communiqués par l’organisation à l’issue des éditions passées. Le deuxième décrit les retombées potentielles, c’est-à-dire ce qu’un événement de ce type peut produire, sans que cela ait été mesuré pour Fres’Beach. Le troisième propose des indicateurs qui permettraient, dès 2027, de documenter ces retombées. Aucune étude d’impact indépendante n’a été communiquée à ce jour.", { after: 200 }),
    ...Grid(["Dimension", "Éléments communiqués", "Retombées potentielles", "Indicateurs proposés"], [
      ["Valorisation touristique de Fresco", "Visiteurs venus d’Abidjan, de Sassandra, de Gagnoa, diaspora et touristes (2026) ; découverte des sites et balade lagunaire (2024)", "Meilleure notoriété de Fresco comme destination ; visites en dehors du festival", "Origine géographique des visiteurs ; nuitées dans les hébergements locaux ; retombées médiatiques"],
      ["Mobilisation de la jeunesse", "Festival créé et porté par un collectif de jeunes ; public principalement âgé de 18 à 50 ans (2026)", "Engagement bénévole ; alternative locale aux départs vers Sassandra et San Pedro", "Nombre de bénévoles ; participants aux concours et tournois"],
      ["Promotion de la culture locale", "Danses traditionnelles (2024) ; artistes locaux ; concours de danse (2026)", "Scène d’expression pour les talents émergents ; transmission des traditions", "Nombre d’artistes et de groupes locaux programmés"],
      ["Activités économiques", "Restauration, expositions artisanales et stands (2026) ; aucune donnée chiffrée de retombées", "Revenus pour les commerçants, restaurateurs, hébergeurs et transporteurs", "Nombre d’exposants ; enquête auprès des commerçants"],
      ["Artisans et gastronomie", "Restauration locale (2024) ; gastronomie et expositions artisanales (2026)", "Valorisation des savoir-faire et des spécialités culinaires", "Nombre d’artisans et de restaurateurs présents ; ventes déclarées"],
      ["Cohésion sociale", "Public familial ; présence d’autorités de plusieurs localités (2026)", "Rendez-vous entre générations ; dialogue entre jeunes, population et institutions", "Enquête de satisfaction ; diversité des publics"],
      ["Sensibilisation environnementale", "Sensibilisation environnementale (2026)", "Plage plus propre ; évolution des comportements", "Volume de déchets collectés ; participants à l’action de nettoyage"],
    ], w, { size: 17, after: 60 }),
    Caption("Source des éléments communiqués : organisation de Fres’Beach. Les retombées potentielles et les indicateurs sont des propositions d’analyse, non des résultats."),

    H2("Comment un festival renforce l’attractivité d’un territoire"),
    P("*Analyse.* Un événement récurrent peut contribuer à l’attractivité d’un territoire par plusieurs mécanismes, qui se renforcent les uns les autres."),
    H3("La visibilité"),
    P("Chaque édition donne une raison de parler de Fresco, dans les médias, sur les réseaux sociaux et dans les conversations. Le festival associe le nom de la localité à une image positive : la plage, la fête, la jeunesse."),
    H3("La première visite"),
    P("Pour une partie des visiteurs, le festival est l’occasion d’une première venue à Fresco. Une expérience réussie peut donner envie de revenir, en dehors de l’événement, et d’en parler autour de soi."),
    H3("L’économie de proximité"),
    P("Le temps de l’événement, restaurateurs, artisans, commerçants, transporteurs et hébergeurs voient leur activité sollicitée. Répétée chaque année, cette activité peut encourager l’initiative et l’investissement locaux."),
    H3("La fierté et la mobilisation"),
    P("Un rendez-vous qui réussit renforce le sentiment d’appartenance et donne aux jeunes l’envie de s’impliquer dans la vie de leur localité."),
    P("Ces effets ne sont pas automatiques. Ils dépendent de la régularité de l’événement, de la qualité de l’accueil, de la coordination avec les acteurs locaux et de la capacité à prolonger l’expérience au-delà des jours de festival. C’est précisément l’enjeu des prochaines éditions de Fres’Beach.", { after: 240 }),
    ...Photo("Photographie authentique : artisans, restauratrices ou public lors d’une édition précédente"),
  ];
}

// ====================================================================== 06 FB4
function c06() {
  const theme = table([new TableRow({
    cantSplit: true,
    children: [cell([
      Pl("THÈME PROPOSÉ POUR 2027", { size: 17, bold: true, color: C.sun, after: 120 }),
      Pl("« Jeunesse consciente, avenir prometteur : ensemble contre la drogue et les substances illicites ! »", { font: F.head, size: 34, bold: true, color: C.white, after: 220, line: 300 }),
      Pl("SLOGAN", { size: 15, bold: true, color: C.sun, after: 60 }),
      Pl("« Célébrer la jeunesse, valoriser les talents et promouvoir une génération responsable. »", { font: F.head, size: 23, italics: true, color: C.white, after: 160, line: 288 }),
      Pl("Statut définitif du thème et du slogan [[à confirmer]]", { size: 16, color: "C9D6DE", after: 0 }),
    ], { w: CW, fill: C.ocean, margins: { top: 360, bottom: 320, left: 420, right: 420 } })],
  })], [CW]);

  const axes = [
    ["AXE 1", "Jeunesse et prévention", "Village Jeunesse et Prévention", C.coral, ["Conférences-débats", "Causeries éducatives", "Témoignages", "Théâtre de sensibilisation", "Campagne « Je choisis la vie, je dis NON à la drogue »", "Quiz éducatifs", "Information et orientation"]],
    ["AXE 2", "Culture et divertissement", "Festival des cultures et des talents", C.sun, ["Danses traditionnelles", "Défilé de tenues et créations locales", "Concours de danse et de chant", "Scène découverte", "Artistes invités", "Soirées musicales et DJ"]],
    ["AXE 3", "Sport, loisirs et citoyenneté", "Village sportif et récréatif", C.turq, ["Beach soccer", "Beach-volley", "Jeux populaires", "Fitness et zumba", "Activités pour enfants", "Nettoyage de la plage", "Protection de l’environnement"]],
    ["AXE 4", "Tourisme et dynamisation économique", "Village gastronomique et entrepreneurial", C.lagon, ["Exposition-vente de produits locaux", "Promotion des artisans et entrepreneurs", "Restauration et spécialités culinaires", "Concours gastronomique", "Promotion touristique de Fresco", "Espaces de visibilité pour les entreprises partenaires"]],
  ];
  const card = ([k, t, v, col, acts]) => cell([
    Pl(k, { size: 17, bold: true, color: col === C.sun ? C.sunD : col, after: 40 }),
    Pl(t, { font: F.head, size: 25, bold: true, color: C.ocean, after: 40, line: 252 }),
    Pl(v, { size: 19, italics: true, color: C.grey, after: 120 }),
    ...Bullets(acts, { ref: "bulS", size: 19, after: 40, line: 252 }),
  ], { w: 4549, fill: C.ivory, borders: { ...NOB, top: { style: BorderStyle.SINGLE, size: 36, color: col } }, margins: { top: 200, bottom: 200, left: 240, right: 200 } });
  const g = () => cell(new Paragraph({ children: [] }), { w: 200 });
  const gr = () => new TableRow({ height: { value: 220, rule: D.HeightRule.EXACT }, children: [cell(new Paragraph({ children: [] }), { w: 4549 }), g(), cell(new Paragraph({ children: [] }), { w: 4549 })] });

  const objectifs = [
    "**Sensibiliser** aux conséquences de la consommation de drogues et de substances illicites.",
    "**Promouvoir** les comportements responsables et un mode de vie sain.",
    "**Encourager** le développement des talents.",
    "**Valoriser** la culture, le sport, l’entrepreneuriat et le tourisme de Fresco.",
    "**Renforcer** la cohésion sociale.",
    "**Créer des collaborations** entre autorités, entreprises, associations et organisations de jeunesse.",
  ];
  return [
    ...chapter("06", "Fres’Beach 4 : l’édition 2027", "Pour sa quatrième édition, Fres’Beach propose de faire de la fête un moment de prise de conscience. Le festival reste une célébration de la jeunesse ; il devient aussi une tribune pour sa protection."),
    theme,
    spacer(260),
    ...Tiles([
      { value: "Date", label: "à confirmer", color: C.coral },
      { value: "Lieu", label: "à confirmer", color: C.coral },
      { value: "2 jours", label: "programme indicatif", color: C.lagon },
      { value: "4 axes", label: "de programmation", color: C.turq },
    ], { vsize: 30 }),
    H2("Pourquoi ce thème"),
    P("Depuis sa création, Fres’Beach s’adresse d’abord à la jeunesse. C’est elle qui l’a imaginé et, selon l’organisation, elle compose l’essentiel de son public. Cette proximité crée une responsabilité. Un événement qui rassemble un large public jeune dispose d’un accès privilégié à celles et ceux que les actions de prévention cherchent à atteindre, dans un cadre où ils sont disponibles, détendus et ouverts à l’échange."),
    P("Le choix de la lutte contre la drogue et les substances illicites s’inscrit dans cette logique. Il ne s’agit pas de moraliser la fête, mais d’en faire un espace d’information, de dialogue et d’orientation. Le message retenu est positif : choisir la vie, préserver sa santé, croire en son avenir et en ses talents."),
    P("Ce thème prolonge aussi la trajectoire du festival. Après la découverte du territoire, puis l’entrepreneuriat, la culture et le tourisme vert, Fres’Beach 4 franchit une nouvelle étape en assumant pleinement une dimension de prévention et de citoyenneté.", { after: 200 }),
    H2("Six objectifs"),
    ...Bullets(objectifs),
    spacer(120),
    ...Callout("Recommandation", [
      "La crédibilité des messages de prévention dépendra de la qualité des intervenants. Il est recommandé d’associer à la conception du Village Jeunesse et Prévention des professionnels de santé, des structures publiques compétentes et des associations spécialisées, et de faire valider les contenus diffusés.",
    ], { accent: C.lagon, titleColor: C.lagon }),
    H2("Quatre axes de programmation"),
    P("La programmation 2027 s’organise autour de quatre axes, chacun incarné par un espace dédié du festival.", { after: 200 }),
    table([
      new TableRow({ cantSplit: true, children: [card(axes[0]), g(), card(axes[1])] }),
      gr(),
      new TableRow({ cantSplit: true, children: [card(axes[2]), g(), card(axes[3])] }),
    ], [4549, 200, 4549]),
    spacer(120),
  ];
}

// ====================================================================== 07 PROGRAMME
function c07() {
  const AX = { 1: ["Axe 1", C.coral], 2: ["Axe 2", C.sun], 3: ["Axe 3", C.turq], 4: ["Axe 4", C.lagon], 0: ["Transversal", C.grey] };
  const w = [2000, 5398, 1900];
  const prog = (title, color, rows) => {
    const hdr = new TableRow({
      tableHeader: true, cantSplit: true,
      children: [
        cell(Pl("Horaire", { size: 18, bold: true, color: C.white, after: 0 }), { w: w[0], fill: color }),
        cell(Pl("Activité", { size: 18, bold: true, color: C.white, after: 0 }), { w: w[1], fill: color }),
        cell(Pl("Axe", { size: 18, bold: true, color: C.white, after: 0 }), { w: w[2], fill: color }),
      ],
    });
    const body = rows.map(([h, a, ax], i) => new TableRow({
      cantSplit: true,
      children: [
        cell(Pl(h, { size: 19, bold: true, color: C.ocean, after: 0 }), { w: w[0], fill: i % 2 ? C.ivory : undefined, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 70, bottom: 70, left: 140, right: 140 } }),
        cell(Pl(a, { size: 19, after: 0 }), { w: w[1], fill: i % 2 ? C.ivory : undefined, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 70, bottom: 70, left: 140, right: 140 } }),
        cell(new Paragraph({ children: [new TextRun({ text: "■  ", color: AX[ax][1], size: 18 }), new TextRun({ text: AX[ax][0], size: 18, color: C.ink })], spacing: { after: 0 } }), { w: w[2], fill: i % 2 ? C.ivory : undefined, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER, margins: { top: 70, bottom: 70, left: 140, right: 140 } }),
      ],
    }));
    return [
      new Paragraph({ children: [new TextRun({ text: title.toUpperCase(), font: F.body, size: 19, bold: true, color, characterSpacing: 30 })], spacing: { before: 240, after: 120 }, keepNext: true }),
      table([hdr, ...body], w), spacer(160),
    ];
  };
  return [
    ...chapter("07", "Programmation prévisionnelle", "Deux journées, deux tonalités : la première consacrée à la jeunesse, à la culture et à la sensibilisation, la seconde au sport, aux talents et à l’engagement citoyen."),
    ...Callout("Programme indicatif", [
      "Les horaires et le contenu des activités restent indicatifs. Ils dépendent des contraintes logistiques, des ressources mobilisées et des autorisations nécessaires. Certaines activités se déroulent en parallèle. Le rattachement de chaque activité à un axe est proposé à titre de lecture. La date et le lieu de l’édition sont [[à confirmer]].",
    ], { accent: C.sun, titleColor: C.sunD }),
    ...prog("Jour 1 · Jeunesse, culture et sensibilisation", C.ocean, [
      ["08h00 à 09h00", "Accueil et installation des participants", 0],
      ["09h00 à 10h00", "Cérémonie officielle d’ouverture", 0],
      ["10h00 à 12h00", "Conférence-débat sur la jeunesse et la prévention des drogues", 1],
      ["10h00 à 17h00", "Ouverture des villages gastronomique et entrepreneurial", 4],
      ["14h00 à 15h30", "Théâtre et animations de sensibilisation", 1],
      ["15h30 à 17h00", "Concours de danse et scène découverte", 2],
      ["17h00 à 18h30", "Jeux populaires et animations", 3],
      ["20h00 à 00h00", "Grande soirée artistique", 2],
    ]),
    ...prog("Jour 2 · Sport, talents et engagement citoyen", C.lagon, [
      ["07h00 à 08h30", "Fitness et zumba", 3],
      ["08h30 à 09h30", "Action citoyenne de nettoyage", 3],
      ["09h00 à 12h00", "Tournois de beach soccer et beach-volley", 3],
      ["10h00 à 17h00", "Village des enfants et stands commerciaux", 3],
      ["14h00 à 15h30", "Concours gastronomique", 4],
      ["15h30 à 17h00", "Remise des récompenses et distinctions", 0],
      ["17h00 à 18h30", "Animations populaires et jeux", 3],
      ["20h00 à 00h00", "Grande soirée de clôture", 2],
    ]),
  ];
}

// ====================================================================== 08 OPPORTUNITE
function c08() {
  const benef = [
    ["Une initiative de responsabilité sociétale", "Associer son nom à la prévention, à la jeunesse et à la protection de l’environnement, dans un cadre concret et local."],
    ["Une visibilité auprès du public", "Être vu par les participants du festival, habitants de Fresco et visiteurs venus d’autres localités."],
    ["L’activation de marque", "Faire vivre sa marque à travers des animations, des jeux ou des concours, en accord avec l’organisation."],
    ["Une présence physique", "Disposer d’un espace pendant l’événement pour rencontrer le public et présenter ses produits ou ses services."],
    ["La communication digitale", "Bénéficier des relais du festival sur les réseaux sociaux, avant, pendant et après l’événement."],
    ["La valorisation territoriale", "Contribuer au développement de Fresco et de la région du Gboklè, aux côtés des institutions locales."],
  ];
  const bw = [4549, 200, 4549];
  const bcell = ([t, d]) => cell([
    Pl(t, { font: F.head, size: 22, bold: true, color: C.ocean, after: 60, line: 252 }),
    Pl(d, { size: 19, after: 0, line: 264 }),
  ], { w: 4549, fill: C.ivory, borders: { ...NOB, left: { style: BorderStyle.SINGLE, size: 24, color: C.turq } }, margins: { top: 160, bottom: 160, left: 240, right: 200 } });
  const g = () => cell(new Paragraph({ children: [] }), { w: 200 });
  const gr = () => new TableRow({ height: { value: 160, rule: D.HeightRule.EXACT }, children: [cell(new Paragraph({ children: [] }), { w: 4549 }), g(), cell(new Paragraph({ children: [] }), { w: 4549 })] });
  const brows = [];
  for (let i = 0; i < benef.length; i += 2) {
    if (i) brows.push(gr());
    brows.push(new TableRow({ cantSplit: true, children: [bcell(benef[i]), g(), bcell(benef[i + 1])] }));
  }
  return [
    ...chapter("08", "Une opportunité pour les entreprises et les institutions", "Fres’Beach 4 offre aux entreprises et aux institutions l’occasion de s’associer à une initiative utile, visible et ancrée dans un territoire."),
    P("Soutenir Fres’Beach, c’est accompagner un projet né de la jeunesse de Fresco et qui, en 2027, met cette jeunesse au centre de son action. L’engagement peut porter sur l’ensemble du festival ou sur l’un de ses espaces, selon les priorités de chaque partenaire.", { after: 200 }),
    H2("Six domaines d’engagement"),
    ...Grid(["Domaine", "Ce que le soutien rend possible"], [
      ["Prévention de la jeunesse", "Le Village Jeunesse et Prévention : conférences-débats, causeries éducatives, témoignages, théâtre de sensibilisation, campagne « Je choisis la vie, je dis NON à la drogue »."],
      ["Activités sportives et éducatives", "Les tournois de beach soccer et de beach-volley, les séances de fitness et de zumba, les jeux populaires, les activités pour enfants, les quiz éducatifs."],
      ["Promotion des talents locaux", "La scène découverte, les concours de danse et de chant, le défilé de tenues et de créations locales, la remise des récompenses et distinctions."],
      ["Village gastronomique et entrepreneurial", "L’exposition-vente de produits locaux, la promotion des artisans et des entrepreneurs, le concours gastronomique."],
      ["Initiatives citoyennes et environnementales", "L’action citoyenne de nettoyage de la plage et les actions de protection de l’environnement."],
      ["Activités artistiques et culturelles", "Les danses traditionnelles, les artistes invités, les soirées musicales, la grande soirée artistique et la soirée de clôture."],
    ], [2900, 6398], { size: 19 }),
    spacer(120),
    H2("Ce que le partenariat peut apporter", { pageBreakBefore: true }),
    table(brows, bw),
    spacer(200),
    H2("Une relation partenaire à consolider"),
    P("En 2026, les sponsors de Fres’Beach ont bénéficié de logos sur les affiches, d’annonces au micro, de stands et d’une visibilité sur les réseaux sociaux. Selon l’organisation, ces engagements ont été globalement respectés, avec une marge de progrès reconnue sur le reporting photographique et vidéo."),
    P("Pour 2027, la remise à chaque partenaire d’un bilan photographique et vidéo après l’événement constituerait une réponse directe à cette marge de progrès. C’est une piste recommandée, qui reste à valider par l’organisation.", { after: 220 }),
    ...Callout("Modalités de partenariat", [
      "Les formules de partenariat, les contreparties détaillées et les conditions financières feront l’objet d’un dossier commercial distinct. Aucun tarif ni niveau de visibilité garanti n’est présenté dans ce document.",
    ], { accent: C.ocean, titleColor: C.ocean }),
  ];
}

// ====================================================================== 09 PERSPECTIVES
function c09() {
  return [
    ...chapter("09", "Perspectives et ambitions", "Au-delà de 2027, Fres’Beach entend s’inscrire dans la durée. Les orientations présentées ici traduisent les ambitions du projet ; elles restent à valider par l’équipe dirigeante du festival."),
    ...Callout("Statut de ces orientations", [
      "Il s’agit d’orientations envisagées. À la date de rédaction de ce dossier, aucune d’entre elles n’a fait l’objet d’une adoption formelle communiquée. Les seuls éléments déjà identifiés par l’organisation sont les pistes d’amélioration tirées de l’édition 2025 : commissions spécialisées, partenariats structurés et formalisation du budget prévisionnel.",
    ], { accent: C.sun, titleColor: C.sunD }),
    ...Grid(["Orientation", "Ce qu’elle recouvre", "Statut"], [
      ["Structurer l’organisation", "Poursuivre la mise en place de commissions spécialisées (par exemple logistique, sécurité, communication, partenariats, programmation), clarifier les rôles et se doter d’outils de pilotage.", "Piste identifiée en 2025"],
      ["Pérenniser le festival", "Installer Fres’Beach comme un rendez-vous régulier, avec un calendrier stable et annoncé tôt, qui permette au public comme aux partenaires de s’organiser.", "Envisagée, à valider"],
      ["Renforcer les partenariats", "Formaliser les relations par des conventions, élargir le cercle des soutiens et engager la mobilisation des financements plus tôt dans l’année.", "Piste identifiée en 2025"],
      ["Professionnaliser la communication", "Produire des contenus photographiques et vidéo de qualité, documenter l’audience numérique et remettre à chaque partenaire un bilan de visibilité.", "Envisagée, à valider"],
      ["Valoriser durablement Fresco", "Prolonger l’effet du festival au-delà de ses jours de fête, en lien avec les acteurs du tourisme, de l’hébergement et de la culture.", "Envisagée, à valider"],
      ["Développer la participation des jeunes", "Ouvrir davantage l’organisation aux jeunes bénévoles, aux talents et aux porteurs de projets de la localité.", "Envisagée, à valider"],
      ["Créer un rendez-vous reconnu", "Faire de Fres’Beach un événement identifié à l’échelle régionale, puis nationale, associé durablement au nom de Fresco.", "Ambition fondatrice"],
    ], [2500, 4998, 1800], { size: 18 }),
    Caption("« Ambition fondatrice » renvoie à la vision initiale de faire de Fresco une destination incontournable en Côte d’Ivoire."),
    P("Ces orientations ont un point commun : elles visent à faire passer Fres’Beach d’un événement porté par l’énergie d’un collectif à une organisation capable de durer, de rendre compte de ses résultats et de construire des relations de confiance sur plusieurs années. C’est la condition pour que l’ambition fondatrice, faire de Fresco une destination, devienne une réalité mesurable."),
  ];
}

// ====================================================================== 10 CONCLUSION
function c10() {
  const L1 = (s, o = {}) => P(s, { font: F.head, size: 24, line: 312, after: 200, ...o });
  return [
    ...chapter("10", "Conclusion et appel à l’engagement"),
    L1("Fres’Beach est né d’une volonté collective : celle de jeunes de Fresco convaincus que leur localité méritait d’être mieux connue, et décidés à la mettre en lumière à partir de ce qu’elle a de plus précieux, sa plage, sa culture et son énergie."),
    L1("En trois éditions, cette initiative a parcouru un chemin réel. Partie de moyens modestes, elle a élargi son programme, diversifié son public, conservé la confiance de ses partenaires institutionnels et attiré l’attention au-delà de Fresco. Elle a aussi appris de ses difficultés, et sait aujourd’hui ce qu’il lui reste à construire."),
    L1("La quatrième édition entend franchir une nouvelle étape. En associant le divertissement à la responsabilité citoyenne, à la promotion des talents et au développement du territoire, Fres’Beach 4 veut montrer qu’un festival peut à la fois rassembler, célébrer et protéger."),
    L1("Cette ambition ne peut se réaliser seule. Elle appelle l’engagement des institutions, qui accompagnent le festival depuis ses débuts ; des entreprises, qui peuvent y trouver un espace d’utilité et de visibilité ; des associations et des acteurs culturels, qui en enrichissent le contenu ; et des citoyens, qui en sont la raison d’être."),
    L1("À chacune et à chacun, Fres’Beach adresse la même invitation : prendre part à cette dynamique, et contribuer à faire de Fresco une destination dont on parle, et dont on est fier.", { after: 500 }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: "FRES’BEACH 4", font: F.head, size: 48, bold: true, color: C.ocean, characterSpacing: 40 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "2027", font: F.body, size: 30, bold: true, color: C.coral, characterSpacing: 200 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: fr("« Célébrer la jeunesse. Valoriser les talents. Préserver l’avenir. »"), font: F.head, size: 28, italics: true, color: C.lagon })] }),
  ];
}

// ====================================================================== BACK COVER
function back() {
  const W = (t, o) => new TextRun({ text: fr(t), font: o.font || F.body, size: o.size, bold: o.bold, italics: o.italics, color: o.color || C.white, characterSpacing: o.cs });
  return [
    Background(`${IMG}/backcover.png`),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2600, after: 120 }, children: [W("FRES’BEACH", { font: F.head, size: 84, bold: true })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 600, line: 300 }, indent: { left: 900, right: 900 }, children: [W("Une initiative locale, une ambition collective, un avenir à construire.", { font: F.head, size: 30, italics: true, color: "F8E6C8" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [W("Commissariat général de Fres’Beach", { size: 20, bold: true, color: C.sun, cs: 20 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [W("Fresco  ·  Région du Gboklè  ·  Côte d’Ivoire", { size: 19 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [W("Contacts : téléphone, e-mail et réseaux sociaux officiels [à compléter]", { size: 18, color: "C9D6DE" })] }),
  ];
}

// ====================================================================== ASSEMBLY
const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach · Dossier institutionnel · Édition 2027",
  description: "Dossier institutionnel de Fres’Beach, version de travail à valider",
  styles: L.styles, numbering: L.numbering,
  sections: [
    { properties: { page: { size: PAGE.size, margin: { top: 1000, bottom: 600, left: 1418, right: 1418, footer: 500 } } }, headers: emptyHF().headers, footers: { default: coverFooter() }, children: cover() },
    {
      properties: { page: PAGE }, headers: { default: header() }, footers: { default: footer() },
      children: [...sommaire(), ...enBref(), ...mot(), ...c01(), ...c02(), ...c03(), ...c04(), ...c05(), ...c06(), ...c07(), ...c08(), ...c09(), ...c10()],
    },
    { properties: { page: { size: PAGE.size, margin: { top: 1000, bottom: 600, left: 1418, right: 1418 } } }, ...emptyHF(), children: back() },
  ],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
