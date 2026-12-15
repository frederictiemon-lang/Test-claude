// Fiche récapitulative : chiffres clés et informations restant à confirmer
const fs = require("fs");
const L = require("./lib");
const { D, C, F, CW, NOB, line, fr, runs, P, Pl, H2, cell, table, spacer, Grid, Callout, Caption, Bullets, header, footer, styles, numbering, PAGE } = L;
const { Document, Packer, Paragraph, TextRun, TableRow, AlignmentType, VerticalAlign } = D;
const OUT = process.argv[3];

const band = table([new TableRow({
  cantSplit: true,
  children: [cell([
    Pl("DOCUMENT DE TRAVAIL INTERNE", { size: 17, bold: true, color: C.sun, after: 60 }),
    Pl("Fiche récapitulative", { font: F.head, size: 40, bold: true, color: C.white, after: 60, line: 240 }),
    Pl("Chiffres clés de Fres’Beach et informations restant à confirmer avant diffusion du dossier institutionnel", { font: F.head, size: 22, italics: true, color: "D8E3EA", after: 0 }),
  ], { w: CW, fill: C.ocean, margins: { top: 300, bottom: 280, left: 380, right: 380 } })],
})], [CW]);

// Status chip helper: text colored by status class
const ST = { ok: ["Communiqué", C.lagon], prev: ["Prévision", C.sunD], decl: ["Déclaratif", C.sunD], conf: ["À confirmer", C.coral], ext: ["Source externe", C.ocean], ind: ["Indicatif", C.sunD] };
function statusCell(k, w) {
  return cell(new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: "■  ", color: ST[k][1], size: 16 }), new TextRun({ text: ST[k][0], size: 17, bold: true, color: C.ink })] }),
    { w, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER });
}
function figTable(rows) {
  const w = [2500, 3300, 1600, 1898];
  const hdr = new TableRow({ tableHeader: true, cantSplit: true, children: ["Indicateur", "Valeur communiquée", "Statut", "Commentaire"].map((h, i) => cell(Pl(h, { size: 17, bold: true, color: C.white, after: 0 }), { w: w[i], fill: C.ocean })) });
  const body = rows.map(([a, b, k, d], i) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(a, { size: 17, bold: true, color: C.ocean, after: 0, line: 252 }), { w: w[0], fill: C.sandL, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
      cell(Pl(b, { size: 17, after: 0, line: 252 }), { w: w[1], fill: i % 2 ? C.ivory : undefined, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
      statusCell(k, w[2]),
      cell(Pl(d, { size: 16, color: C.grey, after: 0, line: 252 }), { w: w[3], fill: i % 2 ? C.ivory : undefined, borders: { ...NOB, bottom: line(C.grid, 4) }, vAlign: VerticalAlign.CENTER }),
    ],
  }));
  return [table([hdr, ...body], w), spacer(120)];
}

const figures = figTable([
  ["Éditions organisées", "3 (2024, 2025, 2026)", "ok", ""],
  ["Fres’Beach 1 : date", "2024, sans date précise", "conf", "Date exacte à fournir"],
  ["Fres’Beach 1 : lieu", "Plage d’Obougoudou", "ok", "Orthographe à vérifier"],
  ["Fres’Beach 1 : fréquentation", "500 à 700 participants", "prev", "Fréquentation attendue ; réel non communiqué"],
  ["Fres’Beach 2 : date et lieu", "20 avril 2025, plage d’Obougoudou", "ok", ""],
  ["Fres’Beach 2 : fréquentation", "1 000 à 1 500 participants", "conf", "Prévision ou estimation ?"],
  ["Fres’Beach 2 : budget", "2 500 000 FCFA", "prev", "Budget prévisionnel ; réalisé non communiqué"],
  ["Fres’Beach 3 : date", "5 avril 2026", "ok", "Lieu non communiqué"],
  ["Fres’Beach 3 : fréquentation", "5 000 participants", "decl", "Méthode de comptage à préciser"],
  ["Fres’Beach 3 : budget global", "« 4 0000 000 FCFA »", "conf", "4 000 000 ou 40 000 000 FCFA ?"],
  ["Fres’Beach 3 : résultat financier", "Équilibré", "decl", "Pièces justificatives non communiquées"],
  ["Fres’Beach 3 : audience numérique", "1 000 000 de vues avec MAA BIO", "decl", "Plateforme, période, méthode à préciser"],
  ["Partenaires institutionnels", "2 : mairie de Fresco, Conseil régional du Gboklè", "ok", "Présents aux trois éditions"],
  ["Fres’Beach 4 : format", "2 journées, 4 axes, 16 créneaux", "ind", "Programme indicatif"],
  ["Fres’Beach 4 : date et lieu", "Non fixés", "conf", "À arrêter"],
  ["Département de Fresco", "107 752 habitants (RGPH 2021) ; 3 sous-préfectures : Dahiri, Fresco, Gbagbam", "ext", "Voir sources en fin de fiche"],
]);

function todo(rows) {
  const w = [500, 3600, 1900, 2298, 1000];
  const hdr = new TableRow({ tableHeader: true, cantSplit: true, children: ["N°", "Information à confirmer", "Où dans le dossier", "Question à trancher", "Priorité"].map((h, i) => cell(Pl(h, { size: 17, bold: true, color: C.white, after: 0 }), { w: w[i], fill: C.coral })) });
  const body = rows.map(([a, b, c, d], i) => new TableRow({
    cantSplit: true,
    children: [
      cell(Pl(String(i + 1), { size: 17, bold: true, color: C.coral, after: 0 }), { w: w[0], borders: { ...NOB, bottom: line(C.grid, 4) } }),
      cell(Pl(a, { size: 17, bold: true, color: C.ocean, after: 0, line: 252 }), { w: w[1], borders: { ...NOB, bottom: line(C.grid, 4) } }),
      cell(Pl(b, { size: 16, color: C.grey, after: 0, line: 252 }), { w: w[2], borders: { ...NOB, bottom: line(C.grid, 4) } }),
      cell(Pl(c, { size: 16, after: 0, line: 252 }), { w: w[3], borders: { ...NOB, bottom: line(C.grid, 4) } }),
      cell(Pl(d, { size: 16, bold: true, color: d === "Haute" ? C.coral : C.grey, after: 0 }), { w: w[4], borders: { ...NOB, bottom: line(C.grid, 4) } }),
    ],
  }));
  return [table([hdr, ...body], w), spacer(160)];
}

const toConfirm = todo([
  ["Budget global de Fres’Beach 3", "Ch. 03, fiche FB3 ; ch. 04", "Communiqué « 4 0000 000 FCFA » : 4 000 000 ou 40 000 000 FCFA ?", "Haute"],
  ["Fréquentation réelle des éditions 1 et 2", "Ch. 03 ; ch. 04 (graphique)", "Existe-t-il un comptage ? Sinon, conserver la mention de prévision.", "Haute"],
  ["Méthode de comptage des 5 000 participants (2026)", "En bref ; ch. 03 ; ch. 04", "Billetterie, comptage aux accès, estimation visuelle ?", "Haute"],
  ["Million de vues associé à MAA BIO", "Ch. 03 ; ch. 04", "Plateforme, période, nature des vues, captures ; rôle exact de MAA BIO (média, partenaire, prestataire) ?", "Haute"],
  ["Date et lieu de Fres’Beach 4", "Ch. 06 ; ch. 07", "Voir l’observation sur le calendrier pascal ci-dessous.", "Haute"],
  ["Statut définitif du thème 2027", "Ch. 06", "Thème adopté ou encore proposé ?", "Haute"],
  ["Slogan officiel 2027", "Ch. 06 ; ch. 10", "Deux formulations coexistent (voir observations).", "Haute"],
  ["Mot du commissaire général", "Préambule", "Relecture et validation par M. Sidibé Akim.", "Haute"],
  ["Nature des contributions de chaque partenaire", "Ch. 03 ; ch. 04", "Qui a apporté quoi (financier, matériel, médiatique) en 2024, 2025 et 2026 ?", "Moyenne"],
  ["Noms des sponsors 2026", "Ch. 03 ; ch. 04", "Liste et accord des sponsors pour être cités.", "Moyenne"],
  ["Date précise de Fres’Beach 1", "Ch. 03 ; ch. 04", "Jour et mois de l’édition 2024.", "Moyenne"],
  ["Lieu de Fres’Beach 3", "Ch. 03 ; ch. 04", "Plage d’Obougoudou ou autre site ?", "Moyenne"],
  ["Thème de Fres’Beach 2", "Ch. 03 ; ch. 04", "Un thème a-t-il été retenu en 2025 ?", "Moyenne"],
  ["Personnalités présentes en 2025", "Ch. 03 ; ch. 04", "Liste à fournir, si elle existe.", "Moyenne"],
  ["Budget réalisé de Fres’Beach 2", "Ch. 03", "Seul le budget prévisionnel est connu.", "Moyenne"],
  ["Mise en œuvre en 2026 des pistes de 2025", "Ch. 03 ; ch. 09", "Commissions spécialisées, partenariats structurés, budget formalisé : réalisés ?", "Moyenne"],
  ["Références des articles de presse (2025)", "Ch. 03", "Titres, médias, dates, liens.", "Moyenne"],
  ["Intitulé exact « chef de cabinet du ministre Légré »", "Ch. 03 ; ch. 04", "Nom complet et ministère concerné.", "Moyenne"],
  ["Titres des autorités", "Ch. 03 ; ch. 04", "Sous-préfet de Fresco (2024) et préfet du département de Fresco (2026) : intitulés exacts.", "Moyenne"],
  ["Orthographe des noms propres", "Ensemble du dossier", "Obougoudou, Devency, Pikatchou le Moine, MAA BIO, Méagui, Gboklè.", "Moyenne"],
  ["Durée des éditions précédentes", "Ch. 01 ; ch. 06", "Une seule date communiquée par édition : événements d’une journée ?", "Basse"],
  ["Identité de l’entité organisatrice", "Ch. 02 ; 4e de couverture", "Forme juridique, composition du collectif fondateur, contacts officiels.", "Moyenne"],
  ["Logo officiel et charte graphique", "Couverture ; ensemble", "Fichiers à fournir ; la direction artistique actuelle est une proposition.", "Haute"],
  ["Photographies authentiques", "5 emplacements", "Photos des éditions passées et droits d’utilisation (y compris droit à l’image du public).", "Haute"],
  ["Données de contexte sur Fresco", "Ch. 01, encadré « Repères »", "Vérifier population et découpage auprès de l’INS.", "Basse"],
]);

const children = [
  band, spacer(240),
  P("Cette fiche accompagne le dossier institutionnel de Fres’Beach. Elle rassemble les chiffres clés tels qu’ils ont été communiqués, en précisant leur statut, puis la liste des informations à confirmer avant toute diffusion externe. Elle est destinée à l’équipe d’organisation et n’a pas vocation à être transmise aux partenaires."),
  H2("1. Chiffres clés et statut des données"),
  Caption("Communiqué : information transmise par l’organisation, sans ambiguïté apparente. Prévision : chiffre établi avant l’événement. Déclaratif : chiffre ou appréciation de l’organisation, sans justificatif transmis. Source externe : donnée issue d’une source publique citée.", { after: 140 }),
  ...figures,
  H2("2. Informations à confirmer avant diffusion"),
  P("Chaque point correspond à une mention [[à confirmer]] du dossier ou à une information absente. Les points de priorité haute concernent des éléments visibles par les partenaires.", { after: 160 }),
  ...toConfirm,
  H2("3. Observations utiles"),
  ...Bullets([
    "**Calendrier.** Les deux dates communiquées, 20 avril 2025 et 5 avril 2026, tombent chacune un dimanche de Pâques. Si ce calage est un choix délibéré, le dimanche de Pâques 2027 tombe le 28 mars 2027. Cette observation se vérifie sur tout calendrier ; elle ne préjuge pas de la date qui sera retenue.",
    "**Slogan.** Le cahier des charges propose « Célébrer la jeunesse, valoriser les talents et promouvoir une génération responsable. » (présentation du thème) et « Célébrer la jeunesse. Valoriser les talents. Préserver l’avenir. » (conclusion). Le dossier reprend les deux à leur place respective ; une formulation unique est recommandée.",
    "**Nom de la région.** Le dossier conserve la graphie communiquée, « Gboklè ». Les sources publiques consultées écrivent « Gbôklé » (Wikipédia) ou « Gbôklê » (portail economie-ivoirienne.ci). La graphie officielle est à vérifier auprès du Conseil régional.",
    "**Statistiques sur les drogues.** Aucune donnée chiffrée sur la consommation de drogues n’a été communiquée ; le dossier n’en contient donc aucune. Si l’organisation souhaite en ajouter pour appuyer le thème 2027, elles devront provenir de sources officielles citées.",
  ]),
  H2("4. Choix éditoriaux à connaître"),
  ...Bullets([
    "**Structure.** Les douze parties du cahier des charges sont toutes présentes. Pour le lecteur, la couverture n’est pas numérotée, le mot du commissaire général et la page « Fres’Beach en bref » forment un préambule, et les parties 3 à 12 deviennent les chapitres 01 à 10.",
    "**Direction artistique.** Faute de charte fournie, une palette « océan, lagon, corail, sable » et les polices Cambria et Calibri (installées avec Microsoft Office) ont été retenues. Elles sont à remplacer par la charte officielle si elle existe.",
    "**Visuels.** La couverture et la quatrième de couverture sont des illustrations graphiques (coucher de soleil stylisé), et non des photographies de Fres’Beach. Les cinq emplacements photo du dossier sont réservés à des images authentiques.",
    "**Partenariat.** Aucun tarif, niveau de sponsoring ni garantie de visibilité n’est mentionné ; ces éléments relèvent du futur dossier commercial.",
    "**Avant diffusion.** Supprimer toutes les mentions [à confirmer] une fois les points levés, insérer le logo, les photos et les contacts, retirer la mention « Version de travail » de la couverture, puis mettre à jour les numéros de page du sommaire si la pagination change.",
  ]),
  H2("5. Sources externes citées"),
  ...Bullets([
    "Wikipédia (anglais), article « Fresco Department » : https://en.wikipedia.org/wiki/Fresco_Department",
    "Wikipédia (anglais), article « Gbôklé » : https://en.wikipedia.org/wiki/Gb%C3%B4kl%C3%A9",
    "CityPopulation.de, département de Fresco, d’après l’Institut national de la statistique (RGPH 2014 et 2021) : https://citypopulation.de/en/ivorycoast/admin/gbôklé/0331__fresco/",
    "Portail economie-ivoirienne.ci, page « Région du Gbôklê » : https://economie-ivoirienne.ci/pole-competitif/region-du-gbokle.html",
  ], { size: 18 }),
  Caption("Ces pages ont été repérées par moteur de recherche ; leur consultation directe n’a pas été possible depuis l’environnement de rédaction. Une vérification sur les sources officielles (INS) est recommandée avant publication."),
];

const doc = new Document({
  creator: "Fres’Beach", title: "Fres’Beach · Fiche récapitulative", styles, numbering,
  sections: [{ properties: { page: PAGE }, headers: { default: header("Fiche récapitulative  ·  Document interne") }, footers: { default: footer("Fres’Beach · Préparation du dossier institutionnel 2027") }, children }],
});
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
