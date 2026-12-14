// Annexes A1 à A6 de la présentation principale (les annexes économiques sont dans un document distinct).
const { C, F, W, MX } = require("../lib/ds");
const { table } = require("./common");

const SEC = "Annexes";
const K = "Annexes";

module.exports = async (d) => {
  // ---------- Transition ----------
  {
    const s = d.slide("divider", SEC, { notes: "Annexes : informations de référence pour approfondir la présentation. Les éléments économiques (offres, prévisions financières) sont présentés dans un document distinct." });
    d.network(s, 7.9, 0.9, 4.9, 5.6, { scale: 1.05 });
    s.addImage({ path: d.L.icareMark.path, x: MX, y: 1.35, w: 0.9, h: 0.9 });
    d.text(s, "Annexes", { x: MX, y: 2.55, w: 6, h: 1.0, fontFace: F.title, fontSize: 40, color: C.white });
    d.text(s, "Informations de référence pour approfondir la présentation.", { x: MX, y: 3.5, w: 6.2, h: 0.5, fontSize: 14, color: C.onDark });
    const list = ["Glossaire", "Acteurs de l'écosystème", "Modules du SIH iCARE", "Parcours utilisateurs", "Gouvernance du projet", "Risques et leviers"];
    list.forEach((t, i) => {
      const y = 4.3 + Math.floor(i / 2) * 0.62, x = MX + (i % 2) * 3.45;
      d.rect(s, x, y, 3.25, 0.5, { fill: C.navy2, radius: 0.08 });
      d.text(s, `A${i + 1}`, { x: x + 0.18, y, w: 0.5, h: 0.5, fontFace: F.num, bold: true, fontSize: 13, color: C.cyan, valign: "middle" });
      d.text(s, t, { x: x + 0.7, y, w: 2.5, h: 0.5, fontSize: 12, color: C.white, valign: "middle" });
    });
  }

  // ---------- A1 Glossaire ----------
  {
    const s = d.slide("light", SEC, { title: "A1. Glossaire", kicker: K, notes: "Principaux sigles et termes utilisés dans la présentation." });
    const g = [
      ["ANS", "Agence du numérique en santé (France)"],
      ["API", "Interface de programmation permettant à deux systèmes d'échanger des données"],
      ["CEMAC", "Communauté économique et monétaire de l'Afrique centrale"],
      ["CIM-10", "Classification internationale des maladies, 10e révision"],
      ["CIMU", "Classement infirmier des malades aux urgences, triage en 5 niveaux de gravité"],
      ["DICOM", "Format standard des images médicales numérisées"],
      ["DMP", "Dossier médical patient, au centre de l'architecture ICARE"],
      ["EMR", "Electronic medical record, dossier médical électronique"],
      ["ERP", "Progiciel de gestion intégré"],
      ["HL7", "Health Level 7, protocole international de transmission des données médicales"],
      ["IHE", "Integrating the Healthcare Enterprise, initiative internationale pour l'interopérabilité"],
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
      table(d, s, ["Sigle", "Signification"], part, { x: MX + k * (tw + 0.3), y: 1.55, w: tw, colW: [1.45, tw - 1.45], rowH: 0.52, size: 11 });
    });
  }

  // ---------- A2 Acteurs ----------
  {
    const s = d.slide("light", SEC, { title: "A2. Acteurs de l'écosystème", kicker: K, notes: "Cartographie détaillée des acteurs que la plateforme relie, de leur famille et de leur place dans la plateforme. Les institutions, les organismes de normalisation et les opérateurs mobiles sont des partenaires ciblés, pas des partenaires acquis." });
    const rows = [
      ["Institutions", "État de Côte d'Ivoire, ordres des médecins et des pharmaciens, syndicats des médecins privés, association des cliniques privées", "Partenaires stratégiques ciblés ; marché public dans un second temps"],
      ["Interopérabilité", "Interop'Santé, ANS, IHE", "Membre d'Interop'Santé ; référentiels et certification visés"],
      ["Structures de soins", "Cabinets, cliniques, polycliniques, hôpitaux, centres de santé des trois niveaux, dispensaires et infirmeries d'entreprise", "Utilisateurs du SIH, bases synchronisées"],
      ["Plateau technique", "Laboratoires d'analyse, structures d'imagerie", "Tiers santé reliés par API, téléexpertise"],
      ["Médicament", "Pharmacies, grossistes répartiteurs, industries pharmaceutiques", "Commande et livraison par API, gestion des stocks"],
      ["Urgences et transport", "SAMU, SMUR, GSPM, sociétés de transport médicalisé", "Évacuation sanitaire, accès gratuit pour le SAMU et le GSPM"],
      ["Financement de la santé", "Mutuelles d'assurance santé, banques", "Prise en charge des patients, service data"],
      ["Données et recherche", "Universités, organismes internationaux", "Demande et offre de service data"],
      ["Patients", "Population", "Application mobile gratuite"],
      ["Partenariats à tisser", "Opérateurs mobiles : Orange CI, Moov CI, MTN CI", "Diffusion et paiement mobile"],
    ];
    table(d, s, ["Famille", "Acteurs", "Place dans la plateforme"], rows, { x: MX, y: 1.55, w: W - 2 * MX, colW: [2.4, 5.6, W - 2 * MX - 8.0], rowH: 0.47, size: 10.5, colColor: { 2: C.blue } });
  }

  // ---------- A3 Modules ----------
  {
    const s = d.slide("tint", SEC, { title: "A3. Modules du SIH iCARE", kicker: K, notes: "Catalogue des modules du SIH web iCARE, version v1.13.9. Les modules complémentaires (Réanimation, Buanderie, Dialyse, Télésurveillance) sont présentés dans la partie IV." });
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
      table(d, s, ["Module", "Principales fonctions"], part, { x: MX + k * (tw + 0.3), y: 1.55, w: tw, colW: [1.9, tw - 1.9], rowH: 0.55, size: 11, zebra: C.white });
    });
    d.text(s, "Espaces de travail : Médecine Générale, Médecine du Travail, Administration (comptes utilisateurs, profils et rôles).", { x: MX, y: 6.55, w: W - 2 * MX, h: 0.3, fontSize: 11, italic: true, color: C.text });
  }

  // ---------- A4 Parcours utilisateurs ----------
  {
    const s = d.slide("light", SEC, { title: "A4. Parcours utilisateurs dans le SIH", kicker: K, notes: "Six parcours de bout en bout, avec leur acteur principal et leurs étapes, tels que décrits dans le manuel utilisateur." });
    const pc = [
      ["Urgences", "IAO, médecin urgentiste", ["Dossier urgence", "Triage CIMU", "Orientation box", "Prise en charge", "Décision de sortie"]],
      ["Chirurgie", "Chirurgien, secrétariat", ["Programmation", "Intervention", "Disponibilité salle", "Validation", "Suivi qualité"]],
      ["Réanimation", "Réanimateur, régulateur", ["Demande", "Régulation", "Installation", "Surveillance SOFA", "Traçabilité LATA"]],
      ["Imagerie", "Manipulateur, secrétariat", ["Formulaire", "Informations", "Fichier DICOM", "Enregistrement"]],
      ["Hospitalisation", "Cadre infirmier", ["Espace responsable", "Non affectés", "Affectation", "Vérification", "Tournée du jour"]],
      ["Suivi financier", "Responsable facturation", ["Tableau de bord", "Factures échues", "Rapports", "Paiements"]],
    ];
    const rh = 0.76, gy = 0.11, lx = MX, lw = 2.7;
    for (let i = 0; i < pc.length; i++) {
      const y = 1.55 + i * (rh + gy);
      d.rect(s, lx, y, lw, rh, { fill: C.navy, radius: 0.08 });
      d.text(s, pc[i][0], { x: lx + 0.2, y: y + 0.07, w: lw - 0.3, h: 0.36, fontFace: F.sub, fontSize: 13, color: C.white, valign: "middle" });
      d.text(s, pc[i][1], { x: lx + 0.2, y: y + 0.41, w: lw - 0.3, h: 0.28, fontSize: 10, color: C.sky, valign: "middle" });
      const steps = pc[i][2], sx0 = lx + lw + 0.25, avail = W - MX - sx0, sw = (avail - (steps.length - 1) * 0.22) / steps.length;
      steps.forEach((t, j) => {
        const x = sx0 + j * (sw + 0.22);
        d.rect(s, x, y + 0.08, sw, rh - 0.16, { fill: j === steps.length - 1 ? C.mist : C.cloud, radius: 0.08 });
        d.text(s, `${j + 1}. ${t}`, { x: x + 0.1, y: y + 0.08, w: sw - 0.2, h: rh - 0.16, fontSize: 11, color: C.navy, valign: "middle", align: "center" });
        if (j < steps.length - 1) d.line(s, x + sw + 0.02, y + rh / 2, x + sw + 0.2, y + rh / 2, { color: C.cyan, width: 1.5, end: "triangle" });
      });
    }
  }

  // ---------- A5 Gouvernance ----------
  {
    const s = d.slide("light", SEC, { title: "A5. Gouvernance et organisation du projet", kicker: K, notes: "Organigramme du projet ICARE : un gérant associé, une fonction d'audit et de contrôle de gestion, une assistante d'exploitation, puis cinq pôles : testing et intégration, développement Java, développement front et mobile, gestion de projet, et le RSD. L'architecte logiciel intervient comme consultant." });
    const box = (x, y, w, role, names, kind) => {
      const fill = { i: C.navy, c: C.blue, k: C.cyan }[kind];
      const h = 0.36 + 0.27 * names.length;
      d.rect(s, x, y, w, h, { fill, radius: 0.06 });
      d.text(s, role, { x: x + 0.08, y: y + 0.04, w: w - 0.16, h: 0.3, align: "center", fontSize: 9.5, color: kind === "k" ? C.navy : C.onDark, valign: "middle" });
      d.text(s, names.join("\n"), { x: x + 0.08, y: y + 0.32, w: w - 0.16, h: 0.27 * names.length, align: "center", fontFace: F.sub, fontSize: 10.5, color: C.white, valign: "middle" });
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
      col.forEach(([r, nm, k]) => { const h = box(x, y, cw, r, nm, k); y += h + 0.12; });
    });
    [[C.navy, "Intervenant"], [C.blue, "En contrat"], [C.cyan, "Consultant"]].forEach(([c, t], i) => {
      d.rect(s, MX + i * 1.7, 6.47, 0.22, 0.22, { fill: c, radius: 0.04 });
      d.text(s, t, { x: MX + i * 1.7 + 0.32, y: 6.43, w: 1.3, h: 0.3, fontSize: 10.5, color: C.text, valign: "middle" });
    });
    d.text(s, "Gouvernance élargie envisagée : faîtières de la santé dans un conseil de surveillance.", { x: 5.8, y: 6.4, w: W - MX - 5.8, h: 0.36, fontSize: 10.5, italic: true, color: C.text, align: "right", valign: "middle" });
  }

  // ---------- A6 Risques ----------
  {
    const s = d.slide("tint", SEC, { title: "A6. Risques identifiés et leviers prévus", kicker: K, notes: "Les risques reprennent les faiblesses et menaces identifiées pour le projet. Les leviers listés sont des actions déjà prévues dans la démarche commerciale, marketing et institutionnelle ; ils ne sont pas encore mis en œuvre." });
    const rows = [
      ["Produit nouveau sur le marché", "Faiblesse", "Formations et conseils gratuits ; installation et reprise de données gratuites pour les clients existants ; site pilote"],
      ["Conduite du changement des acteurs", "Faiblesse", "Formations gratuites ; ateliers et conférences sur les normes d'interopérabilité"],
      ["Adoption par les pouvoirs publics", "Menace", "Partenariats ciblés avec l'État et les ordres ; certification ANS visée"],
      ["Intégration des faîtières", "Menace", "Faîtières intégrées dans un conseil de surveillance ; association proposée aux ordres"],
      ["Secteur fermé par certains responsables sanitaires", "Menace", "Accès gratuits pour certains acteurs ; campagnes de sensibilisation"],
      ["Nouvelle concurrence pour les structures existantes", "Menace", "Prix adapté à chaque structure ; technologie compatible avec les normes internationales ; expertise locale"],
    ];
    table(d, s, ["Risque", "Nature", "Leviers prévus"], rows, { x: MX, y: 1.55, w: W - 2 * MX, colW: [3.6, 1.3, W - 2 * MX - 4.9], rowH: [0.45, ...Array(6).fill(0.72)], size: 11.5, hsize: 11.5, zebra: C.white, colColor: { 1: C.blue } });
  }
};
