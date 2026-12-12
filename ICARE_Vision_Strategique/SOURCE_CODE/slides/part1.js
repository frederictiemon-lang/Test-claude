// Partie I : genèse, contexte et positionnement (diapositives 4 à 8).
const { C, F, W, MX } = require("../lib/ds");

module.exports = async (d) => {
  const SEC = "I. Genèse, contexte et positionnement";
  const K = "Partie I · Genèse et contexte";

  // ---------- 4. Contexte de naissance ----------
  {
    const s = d.slide("dark", SEC, { title: "Un contexte qui appelle la transformation numérique", kicker: K, notes: "Les crises post-électorales de 2010-2011 ont perturbé l'offre de soins de base. La faible démographie médicale de certaines régions fait du système d'information sanitaire une solution prometteuse. ICARE s'appuie sur l'expérience d'ATLANTIS HIS et sur la démarche d'interopérabilité portée par KCS." });
    d.text(s, "Joindre à distance un professionnel de santé permet de répondre plus vite aux besoins d'un patient atteint d'une maladie chronique ou d'une pathologie aiguë, et de réduire les inégalités territoriales de santé.", { x: MX, y: 1.45, w: 6.3, h: 0.9, fontSize: 14, color: "C9DDEB" });
    const stats = [
      ["2010-2011", "Crises post-électorales : systèmes logistiques et financiers déstabilisés, offre de soins de base gravement perturbée."],
      ["8,57", "professionnels de santé prestataires de soins pour 10 000 habitants en 2020, pour une norme OMS de 23."],
      ["29 %", "de la population ivoirienne vit à plus de 15 km d'une structure sanitaire."],
    ];
    stats.forEach(([v, l], i) => {
      const y = 2.6 + i * 1.38;
      d.line(s, MX, y, MX + 6.2, y, { color: "2C5A82", width: 1 });
      d.text(s, v, { x: MX, y: y + 0.15, w: 2.6, h: 0.85, fontFace: F.head, fontSize: i === 0 ? 30 : 38, bold: true, color: C.cyan, valign: "middle" });
      d.text(s, l, { x: MX + 2.75, y: y + 0.18, w: 3.45, h: 0.95, fontSize: 13, color: C.white, valign: "middle" });
    });
    // Cartes KCS et ATLANTIS HIS
    const x = 7.55, w = W - MX - x;
    d.card(s, x, 1.45, w, 2.45, { fill: C.navy2, shadow: false });
    d.rect(s, x + 0.3, 1.72, 1.95, 0.68, { fill: C.white, radius: 0.08 });
    d.logo(s, "kcs", x + 0.42, 1.8, 0.52);
    d.text(s, "La démarche initiale de KCS", { x: x + 2.5, y: 1.75, w: w - 2.7, h: 0.6, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    d.text(s, "Kyria Consultancy Services a pour ambition de promouvoir et de faire adopter en Côte d'Ivoire les normes internationales d'interopérabilité des systèmes d'information de santé. Elle est membre de l'association Interop'Santé.", { x: x + 0.3, y: 2.6, w: w - 0.6, h: 1.2, fontSize: 12.5, color: "D6E6F2" });
    d.card(s, x, 4.1, w, 2.6, { fill: C.navy2, shadow: false });
    await d.tile(s, "TbBuildingHospital", x + 0.3, 4.38, 0.62, { bg: C.cyan });
    d.text(s, "ATLANTIS HIS, l'ERP déjà en production", { x: x + 1.1, y: 4.38, w: w - 1.3, h: 0.62, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    d.text(s, "En production depuis 2014, il couvre l'ensemble des problématiques métiers des principaux acteurs de la santé :", { x: x + 0.3, y: 5.15, w: w - 0.6, h: 0.55, fontSize: 12.5, color: "D6E6F2" });
    d.text(s, "Hôpital · Hospitalisation · Prévention · Laboratoire · Radiologie · Dialyse · Pharmacie · Caisse · Trésorerie · Comptabilité · Gestion commerciale · Suivi budgétaire · Maintenance", { x: x + 0.3, y: 5.75, w: w - 0.6, h: 0.8, fontSize: 11.5, color: "7FD0F0" });
  }

  // ---------- 5. De l'ERP Atlantis HIS au projet ICARE ----------
  {
    const s = d.slide("light", SEC, { title: "De l'ERP ATLANTIS HIS au projet ICARE", kicker: K, notes: "Frise de filiation : ATLANTIS HIS (en production depuis 2014), le portefeuille applicatif Atlantis, la nouvelle vision du SIH formalisée en avril 2021, LukeHealthTech comme structure dédiée aux projets de santé, puis la plateforme ICARE dont la version web v1.13.9 est décrite fin 2026." });
    const steps = [
      { k: "2014", t: "ATLANTIS HIS en production", b: "ERP pour établissement de santé, déployé auprès des acteurs de santé et couvrant leurs problématiques métiers.", ic: "TbBuildingHospital" },
      { k: "PORTEFEUILLE", t: "La gamme Atlantis", b: "Atlantis HIS pour les centres hospitaliers, Atlantis SA pour la couverture santé, Atlantis FS pour les fonds de solidarité mutualistes.", logo: "kcs" },
      { k: "AVRIL 2021", t: "Nouvelle vision du SIH", b: "Un ERP médical capable d'interagir avec tous les systèmes de santé, conforme aux normes internationales.", ic: "TbBulb" },
      { k: "STRUCTURE DÉDIÉE", t: "LukeHealthTech", b: "Start-up affiliée à INEXA SARL, dédiée aux projets de santé et porteuse de la plateforme ICARE.", logo: "luke" },
      { k: "2026", t: "La plateforme ICARE", b: "SIH web iCARE (version v1.13.9) au cœur d'une plateforme reliant patients, acteurs de santé et acteurs de soutien.", mark: true },
    ];
    const n = steps.length, x0 = MX, x1 = W - MX, ly = 3.05;
    const step = (x1 - x0) / n;
    d.line(s, x0 + step / 2, ly, x1 - step / 2, ly, { color: C.cyan, width: 2.5 });
    for (let i = 0; i < n; i++) {
      const st = steps[i], cx = x0 + step * i + step / 2, cw = step - 0.22;
      // Bloc identité au-dessus de la ligne
      if (st.logo) {
        d.rect(s, cx - 0.95, 1.5, 1.9, 0.72, { fill: C.white, radius: 0.1, line: C.line });
        if (st.logo === "kcs") d.logoW(s, "kcs", cx - 0.75, 1.62, 1.5); else d.logoW(s, "luke", cx - 0.82, 1.71, 1.64);
      } else if (st.mark) {
        s.addImage({ path: d.L.icareMark.path, x: cx - 0.36, y: 1.5, w: 0.72, h: 0.72 });
      } else {
        await d.tile(s, st.ic, cx - 0.36, 1.5, 0.72, { bg: C.mist, fg: C.blue });
      }
      d.text(s, st.k, { x: cx - cw / 2, y: 2.36, w: cw, h: 0.35, align: "center", fontFace: F.head, fontSize: st.k.length > 6 ? 12 : 18, bold: true, color: C.blue, charSpacing: st.k.length > 6 ? 1.5 : 0, valign: "middle" });
      d.circle(s, cx - 0.14, ly - 0.14, 0.28, { fill: i === n - 1 ? C.orange : C.cyan, line: C.white, lineW: 3 });
      d.card(s, cx - cw / 2, 3.55, cw, 3.05, { fill: i === n - 1 ? C.navy : C.cloud, shadow: i === n - 1, line: undefined });
      d.text(s, st.t, { x: cx - cw / 2 + 0.22, y: 3.8, w: cw - 0.44, h: 0.7, fontFace: F.head, fontSize: 15, bold: true, color: i === n - 1 ? C.white : C.navy });
      d.text(s, st.b, { x: cx - cw / 2 + 0.22, y: 4.55, w: cw - 0.44, h: 1.9, fontSize: 12.5, color: i === n - 1 ? "D6E6F2" : C.slate });
    }
  }

  // ---------- 6. Organisation fondatrice et partenariat ----------
  {
    const s = d.slide("tint", SEC, { title: "Organisation fondatrice et partenariats", kicker: K, notes: "LukeHealthTech, start-up affiliée à INEXA SARL, porte le projet. KCS (Kyria Consultancy Services), INEXA SARL et RISKLOGICS sont les collaborateurs du projet. À droite, les partenaires stratégiques ciblés par la démarche." });
    const top = [
      { key: "kcs", t: "KCS", b: "Interopérabilité des systèmes d'information de santé, membre d'Interop'Santé" },
      { key: null, t: "INEXA SARL", b: "Systèmes d'information ; LukeHealthTech lui est affiliée" },
      { key: "risklogics", t: "RISKLOGICS", b: "Cabinet de conseil, collaborateur du projet" },
    ];
    const cw = 2.3, gap = 0.25, y = 1.6, ch = 1.85;
    top.forEach((o, i) => {
      const x = MX + i * (cw + gap);
      d.card(s, x, y, cw, ch, { fill: C.white });
      if (o.key === "kcs") d.logo(s, "kcs", x + (cw - 0.5 * d.L.kcs.ratio) / 2, y + 0.18, 0.5);
      else if (o.key === "risklogics") d.logoW(s, "risklogics", x + 0.25, y + 0.25, cw - 0.5);
      else d.text(s, [{ text: "inex", options: { color: C.slate } }, { text: "@", options: { color: "C0392B" } }], { x, y: y + 0.18, w: cw, h: 0.5, align: "center", valign: "middle", fontFace: F.head, fontSize: 24, bold: true });
      d.text(s, o.b, { x: x + 0.18, y: y + 0.85, w: cw - 0.36, h: 0.9, fontSize: 11.5, color: C.slate, align: "center" });
      d.line(s, x + cw / 2, y + ch, MX + 1.55 + 2.0, 4.05, { color: C.cyan, width: 1.5, end: "triangle" });
    });
    const lx = MX + 1.55, lw = 4.0;
    d.card(s, lx, 4.05, lw, 1.15, { fill: C.white, line: C.cyan, lineW: 1.5 });
    d.logoW(s, "luke", lx + 0.3, 4.28, 1.9);
    d.text(s, "Porteur du projet ICARE", { x: lx + 2.35, y: 4.2, w: lw - 2.5, h: 0.85, fontSize: 12.5, bold: true, color: C.navy, valign: "middle" });
    d.line(s, lx + lw / 2, 5.2, lx + lw / 2, 5.55, { color: C.cyan, width: 1.5, end: "triangle" });
    d.card(s, lx, 5.55, lw, 1.05, { fill: C.navy, shadow: true });
    s.addImage({ path: d.L.icareMark.path, x: lx + 0.3, y: 5.71, w: 0.72, h: 0.72 });
    d.text(s, "Plateforme e-santé ICARE", { x: lx + 1.2, y: 5.62, w: lw - 1.3, h: 0.9, fontFace: F.head, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    // Partenaires stratégiques ciblés
    const px = 8.45, pw = W - MX - px;
    d.card(s, px, 1.6, pw, 5.0, { fill: C.white });
    d.text(s, "Partenaires stratégiques ciblés", { x: px + 0.35, y: 1.85, w: pw - 0.7, h: 0.4, fontFace: F.head, fontSize: 16, bold: true, color: C.navy });
    const partners = [
      ["TbBuildingBank", "État de Côte d'Ivoire"], ["TbCertificate", "Ordres des médecins et des pharmaciens"],
      ["TbStethoscope", "Syndicats des médecins privés"], ["TbBuildingHospital", "Association des cliniques privées"],
      ["TbArrowsExchange", "Interop'Santé"], ["TbShieldCheck", "ANS"], ["TbWorld", "IHE"],
    ];
    for (let i = 0; i < partners.length; i++) {
      const yy = 2.45 + i * 0.57;
      await d.tile(s, partners[i][0], px + 0.35, yy, 0.42, { bg: i % 2 ? C.blue : C.cyan, pad: 0.2 });
      d.text(s, partners[i][1], { x: px + 0.95, y: yy, w: pw - 1.2, h: 0.42, fontSize: 13, color: C.ink, valign: "middle" });
    }
  }

  // ---------- 7. Caractéristiques fondatrices ----------
  {
    const s = d.slide("light", SEC, { title: "Les caractéristiques fondatrices d'ICARE", kicker: K, notes: "Trois axes structurent ICARE : la simplification des procédures grâce au dossier patient unique, un système hautement paramétrable, et le suivi complet du patient de l'accueil à la sortie." });
    const cols = [
      ["01", "TbRoute", "Simplification des procédures", "Un dossier patient unique et traçable, partagé entre tous les services, pour éviter la ressaisie d'informations et fiabiliser la facturation.", ["Dossier unique", "Zéro ressaisie", "Traçabilité"]],
      ["02", "TbAdjustments", "Système hautement paramétrable", "Référentiels, règles de gestion, circuits de validation et tarification des actes sont configurés selon l'organisation de chaque établissement.", ["Référentiels", "Workflows", "Tarification"]],
      ["03", "TbHeartbeat", "Suivi complet du patient", "De l'accueil, aux urgences ou en consultation, jusqu'à la sortie : prise en charge médicale, actes techniques, hospitalisation et facturation.", ["Accueil", "Soins", "Sortie"]],
    ];
    const cw = 3.85, gx = (W - 2 * MX - 3 * cw) / 2;
    for (let i = 0; i < 3; i++) {
      const x = MX + i * (cw + gx), y = 1.6, h = 5.0;
      d.card(s, x, y, cw, h, { fill: i === 1 ? C.navy : C.white, line: i === 1 ? undefined : C.line });
      const dk = i === 1;
      d.text(s, cols[i][0], { x: x + cw - 1.45, y: y + 0.25, w: 1.2, h: 0.8, align: "right", fontFace: F.head, fontSize: 40, bold: true, color: dk ? C.navy2 : C.mist });
      await d.tile(s, cols[i][1], x + 0.4, y + 0.4, 1.0, { bg: C.cyan, pad: 0.22 });
      d.text(s, cols[i][2], { x: x + 0.4, y: y + 1.7, w: cw - 0.8, h: 0.8, fontFace: F.head, fontSize: 19, bold: true, color: dk ? C.white : C.navy });
      d.text(s, cols[i][3], { x: x + 0.4, y: y + 2.6, w: cw - 0.8, h: 1.55, fontSize: 13.5, color: dk ? "D6E6F2" : C.slate });
      cols[i][4].forEach((c, j) => d.pill(s, c, x + 0.4 + j * 1.05, y + h - 0.75, 0.98, 0.36, { size: 10, bold: true, fill: dk ? C.navy2 : C.mist, color: dk ? "7FD0F0" : C.blue }));
    }
  }

  // ---------- 8. Définition et périmètre ----------
  {
    const s = d.slide("light", SEC, { title: "Une plateforme bâtie autour d'un SIH", kicker: K, notes: "ICARE est une plateforme numérique bâtie autour d'un système d'information hospitalier intégrant les patients, les acteurs de santé et les acteurs de soutien aux systèmes de santé." });
    const cx = 3.75, cy = 4.4, R = 2.05;
    d.circle(s, cx - R, cy - R, 2 * R, { line: C.cyanSoft, lineW: 2, dash: "dash" });
    const sat = [["TbUser", "Patients", -90], ["TbStethoscope", "Acteurs de santé", 30], ["TbHeartHandshake", "Acteurs de soutien", 150]];
    for (const [ic, lab, a] of sat) {
      const r = a * Math.PI / 180, x = cx + R * Math.cos(r), y = cy + R * Math.sin(r);
      d.line(s, cx, cy, x, y, { color: C.cyanSoft, width: 2 });
    }
    d.circle(s, cx - 1.05, cy - 1.05, 2.1, { fill: C.navy, shadow: true });
    s.addImage({ path: d.L.icareMark.path, x: cx - 0.34, y: cy - 0.75, w: 0.68, h: 0.68 });
    d.text(s, "SIH ICARE", { x: cx - 1, y: cy + 0.02, w: 2, h: 0.35, align: "center", fontFace: F.head, fontSize: 15, bold: true, color: C.white });
    d.text(s, "ERP de santé", { x: cx - 1, y: cy + 0.36, w: 2, h: 0.3, align: "center", fontSize: 11.5, color: "9FC3DD" });
    for (const [ic, lab, a] of sat) {
      const r = a * Math.PI / 180, x = cx + R * Math.cos(r), y = cy + R * Math.sin(r);
      await d.round(s, ic, x - 0.5, y - 0.5, 1.0, { bg: C.cyan, line: C.white, lineW: 4, shadow: true });
      const below = a !== -90;
      d.text(s, lab, { x: x - 1.1, y: below ? y + 0.55 : y - 0.5 - 0.36, w: 2.2, h: 0.32, align: "center", fontFace: F.head, fontSize: 13, bold: true, color: C.navy });
    }
    // Colonne explicative
    const x = 7.3, w = W - MX - x;
    d.text(s, "« Une plateforme numérique bâtie autour d'un SIH intégrant les patients, les acteurs de santé et les acteurs de soutien aux systèmes de santé. »", { x, y: 1.55, w, h: 1.0, fontSize: 15, italic: true, color: C.blue });
    const rows = [
      ["Patients", "Application mobile gratuite : accès au dossier médical, paiement en ligne des prestations, conseils santé, prévention, suivi des maladies chroniques et de la vaccination."],
      ["Acteurs de santé", "Cabinets, cliniques, polycliniques et hôpitaux, laboratoires, structures d'imagerie, pharmacies, SAMU, SMUR et GSPM."],
      ["Acteurs de soutien", "Grossistes répartiteurs, mutuelles d'assurance santé, transport médicalisé, et partenaires de la donnée : universités, organismes internationaux, banques."],
    ];
    rows.forEach(([t, b], i) => {
      const y = 2.75 + i * 1.3;
      d.rect(s, x, y, w, 1.15, { fill: C.cloud, radius: 0.1 });
      d.text(s, t, { x: x + 0.25, y: y + 0.12, w: w - 0.5, h: 0.3, fontFace: F.head, fontSize: 13.5, bold: true, color: C.navy });
      d.text(s, b, { x: x + 0.25, y: y + 0.44, w: w - 0.5, h: 0.68, fontSize: 12, color: C.slate });
    });
  }
};
