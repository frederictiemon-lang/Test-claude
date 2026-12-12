// Annexes A1 à A8.
const { C, F, W, H, MX } = require("../lib/ds");

const SEC = "Annexes";

// Tableau natif au style du document.
function table(d, s, head, rows, o) {
  const hdr = head.map((t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.navy }, fontFace: F.head, fontSize: o.hsize ?? 11.5 } }));
  const body = rows.map((r, i) => r.map((t, j) => ({ text: t, options: {
    color: j === 0 ? C.navy : (o.colColor?.[j] ?? C.ink), bold: j === 0 || (o.boldRows?.includes(i) ?? false),
    fill: { color: o.highlight?.includes(i) ? C.mist : i % 2 ? C.white : C.cloud }, fontSize: o.size ?? 11,
    align: o.align?.[j] ?? "left" } })));
  s.addTable([hdr, ...body], {
    x: o.x, y: o.y, w: o.w, colW: o.colW, rowH: o.rowH, fontFace: F.body, valign: "middle",
    margin: [0.04, 0.1, 0.04, 0.1], border: { type: "solid", pt: 0.75, color: C.line },
  });
}

module.exports = async (d) => {
  // ---------- Séparateur ----------
  {
    const s = d.slide("dark", SEC, { notes: "Annexes : informations de référence pour approfondir la présentation." });
    s.addImage({ path: d.L.icareMark.path, x: MX, y: 1.4, w: 0.9, h: 0.9 });
    d.text(s, "Annexes", { x: MX, y: 2.55, w: 6, h: 1.0, fontFace: F.head, fontSize: 44, bold: true, color: C.white });
    d.text(s, "Informations de référence pour approfondir la présentation.", { x: MX, y: 3.55, w: 5.5, h: 0.8, fontSize: 15, color: "C9DDEB" });
    const list = ["Glossaire", "Acteurs de l'écosystème", "Modules du SIH iCARE", "Parcours utilisateurs", "Offres et options de revenus", "Prévisions financières", "Gouvernance du projet", "Risques et leviers"];
    list.forEach((t, i) => {
      const y = 1.45 + i * 0.62, x = 7.2;
      d.rect(s, x, y, W - MX - x, 0.5, { fill: C.navy2, radius: 0.08 });
      d.text(s, `A${i + 1}`, { x: x + 0.2, y, w: 0.6, h: 0.5, fontFace: F.head, fontSize: 14, bold: true, color: C.cyan, valign: "middle" });
      d.text(s, t, { x: x + 0.85, y, w: 4.5, h: 0.5, fontSize: 14, color: C.white, valign: "middle" });
    });
  }

  // ---------- A1 Glossaire ----------
  {
    const s = d.slide("light", SEC, { title: "A1. Glossaire", kicker: "Annexes", notes: "Principaux sigles et termes utilisés dans la présentation." });
    const g = [
      ["API", "Interface de programmation permettant à deux systèmes d'échanger des données"],
      ["CEMAC", "Communauté économique et monétaire de l'Afrique centrale"],
      ["CIM-10", "Classification internationale des maladies, 10e révision"],
      ["CIMU", "Classement infirmier des malades aux urgences, triage en 5 niveaux de gravité"],
      ["DICOM", "Format standard des images médicales numérisées"],
      ["DMP", "Dossier médical patient, au centre de l'architecture ICARE"],
      ["EMR", "Electronic medical record, dossier médical électronique"],
      ["ERP", "Progiciel de gestion intégré"],
      ["HL7", "Health Level 7, protocole international de transmission des données médicales"],
      ["IPP", "Identifiant patient permanent, unique pour chaque patient"],
      ["LATA", "Limitation et arrêt des thérapeutiques actives"],
      ["PN13", "Standard d'échange de données relatif au circuit du médicament"],
      ["SAMU / SMUR", "Service d'aide médicale urgente / Service mobile d'urgence et de réanimation"],
      ["SIH", "Système d'information hospitalier"],
      ["SOFA", "Score d'évaluation de la défaillance des organes en réanimation"],
      ["UEMOA", "Union économique et monétaire ouest-africaine"],
    ];
    const half = Math.ceil(g.length / 2), tw = (W - 2 * MX - 0.3) / 2;
    [g.slice(0, half), g.slice(half)].forEach((part, k) => {
      table(d, s, ["Sigle", "Signification"], part, { x: MX + k * (tw + 0.3), y: 1.5, w: tw, colW: [1.45, tw - 1.45], rowH: 0.56, size: 11.5 });
    });
  }

  // ---------- A2 Acteurs ----------
  {
    const s = d.slide("light", SEC, { title: "A2. Acteurs de l'écosystème", kicker: "Annexes", notes: "Cartographie détaillée des acteurs que la plateforme relie, de leur famille et de leur place dans la plateforme." });
    const rows = [
      ["Institutions", "État de Côte d'Ivoire, ordres des médecins et des pharmaciens, syndicats des médecins privés, association des cliniques privées", "Partenaires stratégiques ciblés ; marché public dans un second temps"],
      ["Normalisation", "Interop'Santé, ANS, IHE", "Interopérabilité, certification visée"],
      ["Structures de soins", "Cabinets, cliniques, polycliniques, hôpitaux, centres de santé des trois niveaux, dispensaires et infirmeries d'entreprise", "Utilisateurs du SIH, bases synchronisées"],
      ["Plateau technique", "Laboratoires d'analyse, structures d'imagerie", "Tiers santé reliés par API, téléexpertise"],
      ["Médicament", "Pharmacies, grossistes répartiteurs, industries pharmaceutiques", "Commande et livraison par API, gestion des stocks"],
      ["Urgences et transport", "SAMU, SMUR, GSPM, sociétés de transport médicalisé", "Évacuation sanitaire, accès gratuit pour le SAMU et le GSPM"],
      ["Financement de la santé", "Mutuelles d'assurance santé, banques", "Prise en charge des patients, service data"],
      ["Données et recherche", "Universités, organismes internationaux", "Demande et offre de service data"],
      ["Patients", "Population", "Application mobile gratuite"],
      ["Partenariats à tisser", "Opérateurs mobiles : Orange CI, Moov CI, MTN CI", "Diffusion et paiement mobile"],
    ];
    table(d, s, ["Famille", "Acteurs", "Place dans la plateforme"], rows, { x: MX, y: 1.5, w: W - 2 * MX, colW: [2.4, 5.6, W - 2 * MX - 8.0], rowH: 0.47, size: 11, colColor: { 2: C.blue } });
  }

  // ---------- A3 Modules ----------
  {
    const s = d.slide("tint", SEC, { title: "A3. Modules du SIH iCARE", kicker: "Annexes", notes: "Catalogue des modules du SIH web iCARE, version v1.13.9." });
    const mods = [
      ["Hôpital", "Dossier patient, accueil, prise de constante, consultation, planification"],
      ["Urgences", "Triage CIMU, box et lits, pré-hospitalier, ambulances et SMUR"],
      ["Chirurgie", "Programmation, salles et vacations, qualité et vigilances"],
      ["Réanimation", "Régulation et admissions, lits et séjours, SOFA, NEMS, LATA"],
      ["Radiologie", "Worklist, saisie d'examen, fichiers DICOM"],
      ["Hospitalisation", "Chambres, soins infirmiers, affectation infirmière, suivi VVC"],
      ["Gestion commerciale", "Facturation, recouvrement, prise en charge, transactions de paiement mobile"],
      ["Pharmacie", "Vente et gestion des médicaments"],
      ["Trésoreries", "Caisses, factures, encaissements et paiements"],
      ["Paramétrages", "Référentiels et règles de gestion"],
      ["Laboratoire", "Examens de biologie"],
      ["Kinésithérapie", "Diagnostic fonctionnel selon la classification CIF"],
      ["Comptabilité", "Écritures et échanges avec l'outil comptable"],
      ["KPI", "Indicateurs de pilotage"],
      ["Importation", "Fichiers d'importation de données"],
      ["Sondage", "Sondage de satisfaction"],
    ];
    const half = 8, tw = (W - 2 * MX - 0.3) / 2;
    [mods.slice(0, half), mods.slice(half)].forEach((part, k) => {
      table(d, s, ["Module", "Principales fonctions"], part, { x: MX + k * (tw + 0.3), y: 1.5, w: tw, colW: [1.9, tw - 1.9], rowH: 0.56, size: 11.5 });
    });
    d.text(s, "Espaces de travail : Médecine Générale, Médecine du Travail, Administration (comptes utilisateurs, profils et rôles).", { x: MX, y: 6.6, w: W - 2 * MX, h: 0.3, fontSize: 11.5, italic: true, color: C.slate });
  }

  // ---------- A4 Parcours utilisateurs ----------
  {
    const s = d.slide("light", SEC, { title: "A4. Parcours utilisateurs dans le SIH", kicker: "Annexes", notes: "Six parcours de bout en bout, avec leur acteur principal et leurs étapes." });
    const pc = [
      ["Urgences", "IAO, médecin urgentiste", ["Dossier urgence", "Triage CIMU", "Orientation box", "Prise en charge", "Décision de sortie"]],
      ["Chirurgie", "Chirurgien, secrétariat", ["Programmation", "Intervention", "Disponibilité salle", "Validation", "Suivi qualité"]],
      ["Réanimation", "Réanimateur, régulateur", ["Demande", "Régulation", "Installation", "Surveillance SOFA", "Traçabilité LATA"]],
      ["Imagerie", "Manipulateur, secrétariat", ["Formulaire", "Informations", "Fichier DICOM", "Enregistrement"]],
      ["Hospitalisation", "Cadre infirmier", ["Espace responsable", "Non affectés", "Affectation", "Vérification", "Tournée du jour"]],
      ["Suivi financier", "Responsable facturation", ["Tableau de bord", "Factures échues", "Rapports", "Paiements"]],
    ];
    const rh = 0.8, gy = 0.1, lx = MX, lw = 2.7;
    for (let i = 0; i < pc.length; i++) {
      const y = 1.5 + i * (rh + gy);
      d.rect(s, lx, y, lw, rh, { fill: C.navy, radius: 0.08 });
      d.text(s, pc[i][0], { x: lx + 0.2, y: y + 0.08, w: lw - 0.3, h: 0.36, fontFace: F.head, fontSize: 13, bold: true, color: C.white, valign: "middle" });
      d.text(s, pc[i][1], { x: lx + 0.2, y: y + 0.42, w: lw - 0.3, h: 0.3, fontSize: 10.5, color: "9FC3DD", valign: "middle" });
      const steps = pc[i][2], sx0 = lx + lw + 0.25, avail = W - MX - sx0, sw = (avail - (steps.length - 1) * 0.22) / steps.length;
      steps.forEach((t, j) => {
        const x = sx0 + j * (sw + 0.22);
        d.rect(s, x, y + 0.1, sw, rh - 0.2, { fill: j === steps.length - 1 ? C.mist : C.cloud, radius: 0.08 });
        d.text(s, `${j + 1}. ${t}`, { x: x + 0.1, y: y + 0.1, w: sw - 0.2, h: rh - 0.2, fontSize: 11.5, color: C.ink, valign: "middle", align: "center" });
        if (j < steps.length - 1) d.line(s, x + sw + 0.02, y + rh / 2, x + sw + 0.2, y + rh / 2, { color: C.cyan, width: 1.5, end: "triangle" });
      });
    }
  }

  // ---------- A5 Offres ----------
  {
    const s = d.slide("tint", SEC, { title: "A5. Offres et options de revenus", kicker: "Annexes", notes: "Options de revenus estimées pour 407 établissements privés (objectif de 20 % du marché privé), en F CFA, selon trois modes : location annuelle, acquisition et maintenance annuelle. À droite, les conditions commerciales proposées aux partenaires pour le SIH web multi tenant." });
    d.text(s, "Options de revenus pour 407 établissements privés (F CFA, prévisions)", { x: MX, y: 1.5, w: 8.2, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    const rows = [
      ["Niveau 1", "377", "94 250 000", "942 500 000", "942 500 000", "94 250 000", "94 250 000"],
      ["Niveau 2", "27", "27 000 000", "202 500 000", "270 000 000", "20 250 000", "27 000 000"],
      ["Niveau 3", "3", "6 000 000", "36 000 000", "90 000 000", "3 600 000", "9 000 000"],
      ["Total", "407", "127 250 000", "1 181 000 000", "1 302 500 000", "118 100 000", "130 250 000"],
    ];
    const tw = 8.3, num = Array(7).fill("right"); num[0] = "left";
    table(d, s, ["Niveau", "Établ.", "Location annuelle", "Acquisition min.", "Acquisition max.", "Maintenance min.", "Maintenance max."], rows, { x: MX, y: 2.0, w: tw, colW: [1.0, 0.75, 1.3, 1.3, 1.3, 1.3, 1.35], rowH: [0.55, 0.45, 0.45, 0.45, 0.45], size: 11, hsize: 10.5, align: num, boldRows: [3], highlight: [3] });
    d.text(s, "Modes de facturation", { x: MX, y: 4.6, w: tw, h: 0.4, fontFace: F.head, fontSize: 14, bold: true, color: C.navy });
    ["1 licence gratuite pour les cabinets médicaux de trois médecins au plus", "Accès par abonnement ou par acquisition, selon le niveau et le nombre de lits", "Accès gratuit pour le SAMU et le GSPM", "Quote-part sur certaines transactions financières (paiement des actes)"].forEach((t, i) => {
      const y = 5.05 + i * 0.4;
      d.circle(s, MX + 0.05, y + 0.12, 0.12, { fill: C.cyan });
      d.text(s, t, { x: MX + 0.3, y, w: tw - 0.3, h: 0.36, fontSize: 12, color: C.ink, valign: "middle" });
    });
    // Offre partenaires SIH
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.navy });
    d.text(s, "OFFRE PARTENAIRES SIH", { x: x + 0.3, y: 1.75, w: w - 0.6, h: 0.3, fontSize: 10.5, bold: true, color: "7FD0F0", charSpacing: 2 });
    d.text(s, "Un SIH web multi tenant", { x: x + 0.3, y: 2.1, w: w - 0.6, h: 0.5, fontFace: F.head, fontSize: 16, bold: true, color: C.white });
    ["1 licence gratuite pour 1 site, sans limitation du nombre d'utilisateurs", "25 % de remise sur les licences de sites supplémentaires", "Règlement de 20 % puis 36 mensualités pour chaque licence site", "Reporting consolidé non facturé pour les acquisitions groupe de plus de 5 sites"].forEach((t, i) => {
      const y = 2.8 + i * 0.95;
      d.line(s, x + 0.3, y - 0.08, x + w - 0.3, y - 0.08, { color: "2C5A82", width: 0.75 });
      d.text(s, t, { x: x + 0.3, y, w: w - 0.6, h: 0.8, fontSize: 12.5, color: "D6E6F2" });
    });
  }

  // ---------- A6 Prévisions financières ----------
  {
    const s = d.slide("light", SEC, { title: "A6. Prévisions financières détaillées", kicker: "Annexes", notes: "Compte d'exploitation prévisionnel de 2023 à 2028, en F CFA. Il s'agit de prévisions initiales, pas de résultats réalisés. Le besoin de financement est une levée de fonds de 200 millions de F CFA, avec 10 millions de fonds propres et des investissements de 65 millions en 2023 et 35 millions en 2024." });
    const fmt = (v) => (v < 0 ? "-" : "") + Math.abs(v).toLocaleString("fr-FR").replace(/[  ]/g, " ");
    const yrs = ["2023", "2024", "2025", "2026", "2027", "2028"];
    const data = [
      ["Chiffre d'affaires", 20000000, 127000000, 146050000, 167957500, 193151125, 212466238],
      ["Autres achats", 5500000, 5775000, 8225000, 8636250, 9068063, 9521466],
      ["Services extérieurs", 75000000, 45200000, 10400000, 10608000, 10820160, 11036563],
      ["Impôts et taxes", 5000000, 5000000, 5000000, 5000000, 5000000, 5000000],
      ["Valeur ajoutée", -65500000, 71025000, 122425000, 143713250, 168262903, 186908209],
      ["Salaires", 13000000, 13000000, 13000000, 13000000, 13000000, 13000000],
      ["Excédent brut d'exploitation", -78500000, 58025000, 109425000, 130713250, 155262903, 173908209],
      ["Dotations aux amortissements", 5000000, 5000000, 5000000, 5000000, 5000000, 5000000],
      ["Résultat d'exploitation", -83500000, 53025000, 104425000, 125713250, 150262903, 168908209],
      ["Frais financiers", 2015129, 2418155, 2901786, 3482143, 4178571, 5014286],
      ["Résultat net", -85515129, 50606845, 101523214, 122231107, 146084331, 163893923],
      ["Capacité d'autofinancement", -80515129, 55606845, 106523214, 127231107, 151084331, 168893923],
    ].map((r) => [r[0], ...r.slice(1).map(fmt)]);
    const tw = 9.3, al = ["left", ...Array(6).fill("right")];
    table(d, s, ["F CFA", ...yrs], data, { x: MX, y: 1.5, w: tw, colW: [2.7, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1], rowH: 0.37, size: 10.5, hsize: 10.5, align: al, boldRows: [0, 6, 10], highlight: [0, 10] });
    const x = MX + tw + 0.35, w = W - MX - x;
    d.card(s, x, 1.5, w, 5.2, { fill: C.cloud, shadow: false });
    d.pill(s, "PRÉVISIONS", x + 0.3, 1.75, 1.55, 0.34, { fill: C.orangeSoft, color: C.orange, bold: true, size: 10.5 });
    const kp = [["200 M", "F CFA de levée de fonds"], ["10 M", "F CFA de fonds propres"], ["65 M + 35 M", "F CFA d'investissements en 2023 et 2024"], ["182 M", "F CFA de coût global estimé"]];
    kp.forEach(([v, l], i) => {
      const y = 2.3 + i * 1.08;
      d.text(s, v, { x: x + 0.3, y, w: w - 0.6, h: 0.5, fontFace: F.head, fontSize: 20, bold: true, color: C.blue });
      d.text(s, l, { x: x + 0.3, y: y + 0.5, w: w - 0.6, h: 0.45, fontSize: 11.5, color: C.slate });
    });
  }

  // ---------- A7 Gouvernance ----------
  {
    const s = d.slide("light", SEC, { title: "A7. Gouvernance et organisation du projet", kicker: "Annexes", notes: "Organigramme du projet ICARE : un gérant associé, une fonction d'audit et de contrôle de gestion, une assistante d'exploitation, puis cinq pôles : testing et intégration, développement Java, développement front et mobile, gestion de projet, et le RSD." });
    const box = (x, y, w, role, names, kind) => {
      const fill = { i: C.navy, c: C.blue, k: C.orange }[kind];
      const h = 0.36 + 0.27 * names.length;
      d.rect(s, x, y, w, h, { fill, radius: 0.06 });
      d.text(s, role, { x: x + 0.08, y: y + 0.04, w: w - 0.16, h: 0.3, align: "center", fontSize: 10.5, bold: true, color: "D6E6F2", valign: "middle" });
      d.text(s, names.join("\n"), { x: x + 0.08, y: y + 0.32, w: w - 0.16, h: 0.27 * names.length, align: "center", fontSize: 11, bold: true, color: C.white, valign: "middle" });
      return h;
    };
    const cx = W / 2;
    box(cx - 1.4, 1.45, 2.8, "Gérant associé", ["M. Rodrigue NIAVA"], "i");
    box(cx - 4.9, 2.35, 2.8, "Assistante exploitation", ["Mme OFFEY DIE"], "c");
    box(cx + 2.1, 2.35, 2.8, "Audit, contrôle de gestion", ["M. Ivan Kevin KPAIBE"], "i");
    d.line(s, cx, 2.08, cx, 3.25, { color: C.mute, width: 1 });
    d.line(s, cx - 2.1, 2.66, cx + 2.1, 2.66, { color: C.mute, width: 1 });
    const cols = [
      [["Lead testing et intégration", ["M. Boris AGUI"], "c"], ["QA", ["M. Fabrice KOUADIO-BLE"], "c"]],
      [["Lead Dev Java", ["M. Mamadou DIARRA"], "c"], ["Développeurs", ["M. N'LAGNI ANGELO", "M. KOUAME DANIEL", "M. SIAKA Gérard"], "c"]],
      [["Lead Tech Front", ["M. Néhémie KONAN"], "c"], ["Développeurs Front", ["M. KPEGBO Roger", "M. KOUAME DANIEL"], "c"], ["Lead Mobile", ["M. AYENON MARC"], "c"]],
      [["Lead PMO", ["M. GRAH Jered"], "c"], ["PMO", ["Mlle Rosemonde DANHO"], "c"], ["Business Analyst", ["M. BLEGNOUA DAVID"], "c"]],
      [["RSD", ["Dr TOURE Marie-victoire"], "c"], ["Architecte logiciel", ["M. AMANI Christian"], "k"]],
    ];
    const n = cols.length, cw = (W - 2 * MX - (n - 1) * 0.2) / n;
    d.line(s, MX + cw / 2, 3.25, W - MX - cw / 2, 3.25, { color: C.mute, width: 1 });
    cols.forEach((col, i) => {
      const x = MX + i * (cw + 0.2);
      d.line(s, x + cw / 2, 3.25, x + cw / 2, 3.45, { color: C.mute, width: 1 });
      let y = 3.45;
      col.forEach(([r, nm, k], j) => { const h = box(x, y, cw, r, nm, k); y += h + 0.12; });
    });
    [[C.navy, "Intervenant"], [C.blue, "En contrat"], [C.orange, "Consultant"]].forEach(([c, t], i) => {
      d.rect(s, MX + i * 1.7, 6.45, 0.22, 0.22, { fill: c, radius: 0.04 });
      d.text(s, t, { x: MX + i * 1.7 + 0.32, y: 6.41, w: 1.3, h: 0.3, fontSize: 11, color: C.slate, valign: "middle" });
    });
    d.text(s, "Gouvernance élargie envisagée : intégration des principales faîtières de la santé dans un conseil de surveillance.", { x: 5.8, y: 6.38, w: W - MX - 5.8, h: 0.4, fontSize: 11, italic: true, color: C.slate, align: "right", valign: "middle" });
  }

  // ---------- A8 Risques ----------
  {
    const s = d.slide("tint", SEC, { title: "A8. Risques identifiés et leviers prévus", kicker: "Annexes", notes: "Les risques reprennent les faiblesses et menaces identifiées pour le projet. Les leviers listés sont des actions déjà prévues dans la démarche commerciale, marketing et institutionnelle." });
    const rows = [
      ["Produit nouveau sur le marché", "Faiblesse", "Formations et conseils gratuits ; installation et reprise de données gratuites pour les clients existants ; site pilote"],
      ["Conduite du changement des acteurs", "Faiblesse", "Formations gratuites ; ateliers et conférences sur les normes d'interopérabilité"],
      ["Adoption par les pouvoirs publics", "Menace", "Partenariats ciblés avec l'État et les ordres ; certification ANS visée"],
      ["Intégration des faîtières", "Menace", "Faîtières intégrées dans un conseil de surveillance ; association proposée aux ordres"],
      ["Secteur fermé par certains responsables sanitaires", "Menace", "Accès gratuits pour certains acteurs ; campagnes de sensibilisation"],
      ["Nouvelle concurrence pour les structures existantes", "Menace", "Prix adapté à chaque structure ; technologie compatible avec les normes internationales ; expertise locale"],
    ];
    table(d, s, ["Risque", "Nature", "Leviers prévus"], rows, { x: MX, y: 1.5, w: W - 2 * MX, colW: [3.6, 1.3, W - 2 * MX - 4.9], rowH: [0.45, ...Array(6).fill(0.7)], size: 12, hsize: 12, colColor: { 1: C.orange, 2: C.ink } });
  }
};
