// Annexes A1 à A6.
const { C, F, W, H, MX } = require("../lib/ds");
const { table } = require("./common");

const SEC = "Annexes";

module.exports = async (d) => {
  // ---------- Séparateur ----------
  {
    const s = d.slide("dark", SEC, { notes: "Annexes : informations de référence pour approfondir la présentation." });
    s.addImage({ path: d.L.icareMark.path, x: MX, y: 1.4, w: 0.9, h: 0.9 });
    d.text(s, "Annexes", { x: MX, y: 2.55, w: 6, h: 1.0, fontFace: F.head, fontSize: 44, bold: true, color: C.white });
    d.text(s, "Informations de référence pour approfondir la présentation.", { x: MX, y: 3.55, w: 5.5, h: 0.8, fontSize: 15, color: "C9DDEB" });
    d.text(s, "Les offres et les prévisions financières figurent dans le document économique distinct.", { x: MX, y: 4.5, w: 5.5, h: 0.7, fontSize: 12.5, italic: true, color: "9FC3DD" });
    const list = ["Glossaire", "Acteurs de l'écosystème", "Modules du SIH ICARE", "Parcours utilisateurs", "Gouvernance du projet", "Risques et leviers"];
    list.forEach((t, i) => {
      const y = 1.75 + i * 0.72, x = 7.2;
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
      ["Normalisation", "Interop'Santé, ANS, IHE", "Interopérabilité ; LukeHealthTech membre d'Interop'Santé ; ANS et IHE ciblés"],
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
    const s = d.slide("tint", SEC, { title: "A3. Modules du SIH ICARE", kicker: "Annexes", notes: "Catalogue des modules du SIH web ICARE, version v1.13.9." });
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

  // ---------- A7 Gouvernance ----------
  {
    const s = d.slide("light", SEC, { title: "A5. Gouvernance et organisation du projet", kicker: "Annexes", notes: "Organigramme du projet ICARE : un gérant associé, une fonction d'audit et de contrôle de gestion dont le titulaire n'est pas indiqué, une assistante d'exploitation, puis cinq pôles : testing et intégration, développement Java, développement front et mobile, gestion de projet, et le RSD." });
    const box = (x, y, w, role, names, kind) => {
      const fill = { i: C.navy, c: C.blue, k: C.orange }[kind];
      const h = 0.36 + 0.27 * Math.max(names.length, 1);
      d.rect(s, x, y, w, h, { fill, radius: 0.06 });
      d.text(s, role, { x: x + 0.08, y: y + 0.04, w: w - 0.16, h: 0.3, align: "center", fontSize: 10.5, bold: true, color: "D6E6F2", valign: "middle" });
      if (!names.length) { d.text(s, "Titulaire non indiqué", { x: x + 0.08, y: y + 0.32, w: w - 0.16, h: 0.27, align: "center", fontSize: 10.5, italic: true, color: "9FC3DD", valign: "middle" }); return h; }
      d.text(s, names.join("\n"), { x: x + 0.08, y: y + 0.32, w: w - 0.16, h: 0.27 * names.length, align: "center", fontSize: 11, bold: true, color: C.white, valign: "middle" });
      return h;
    };
    const cx = W / 2;
    box(cx - 1.4, 1.45, 2.8, "Gérant associé", ["M. Rodrigue NIAVA"], "i");
    box(cx - 4.9, 2.35, 2.8, "Assistante exploitation", ["Mme OFFEY DIE"], "c");
    box(cx + 2.1, 2.35, 2.8, "Audit, contrôle de gestion", [], "i");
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
    const s = d.slide("tint", SEC, { title: "A6. Risques identifiés et leviers prévus", kicker: "Annexes", notes: "Les risques reprennent les faiblesses et menaces identifiées pour le projet. Les leviers listés sont des actions déjà prévues dans la démarche commerciale, marketing et institutionnelle." });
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
