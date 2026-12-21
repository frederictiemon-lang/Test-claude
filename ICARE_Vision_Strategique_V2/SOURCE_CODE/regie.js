// Diapositive « Régie publicitaire intégrée à l'application mobile », générée avec le système de design du deck
// (gabarits, palette, composants de ICARE_Vision_Strategique_rv3/SOURCE_CODE), puis insérée dans le fichier
// PowerPoint de l'utilisateur par insert_slide.py.
// Usage : node regie.js <sortie.pptx>
const path = require("path");
const RV3 = path.join(__dirname, "..", "..", "ICARE_Vision_Strategique_rv3", "SOURCE_CODE");
const pptxgen = require(path.join(RV3, "node_modules", "pptxgenjs"));
const { prepareAssets } = require(path.join(RV3, "lib", "assets"));
const { C, F, W, MX, defineLayouts, Deck, THEME } = require(path.join(RV3, "lib", "ds"));

(async () => {
  const OUT = process.argv[2] || path.join(__dirname, "regie.pptx");
  const L = await prepareAssets();
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  defineLayouts(pres, L);
  const d = new Deck(pres, L);

  const s = d.slide("light", "IV. Plateforme et architecture", {
    title: "Régie publicitaire intégrée à l'application mobile",
    kicker: "Partie IV · La plateforme ICARE",
    notes: "Dispositif proposé pour le développement de la plateforme, à la suite de la marketplace Add-on : une régie publicitaire intégrée à l'application mobile ICARE. "
      + "Les annonceurs visés sont les cliniques et établissements de santé, les pharmacies, les laboratoires d'analyses médicales, les mutuelles et assurances santé, ainsi que les partenaires et prestataires de services de santé. "
      + "Les espaces de diffusion envisagés : bannières sur l'écran d'accueil, cartes et contenus sponsorisés, mise en avant d'établissements et de services partenaires, notifications promotionnelles sous réserve du consentement et des préférences de l'utilisateur. "
      + "Une campagne suit six étapes : inscription de l'annonceur, création et soumission de la campagne, contrôle et validation par ICARE, programmation, publication dans l'application, suivi des performances. "
      + "Trois modèles commerciaux sont proposés : forfait de campagne, coût par impression, coût par clic. Les indicateurs suivis sont les impressions, les clics, le taux de clic, les interactions générées et les revenus publicitaires. "
      + "Aucun tarif, volume ni revenu n'est avancé à ce stade. Les données médicales et les informations sensibles des patients ne sont jamais utilisées pour le ciblage publicitaire.",
  });
  // Symbole ICARE en haut à droite, à la même place que sur les autres diapositives du fichier
  s.addImage({ path: L.icareMark.path, x: 12.525, y: 0.163, w: 0.457, h: 0.457 });
  d.text(s, "Un canal de visibilité pour les acteurs de santé et une source de revenus complémentaires pour ICARE.", { x: MX, y: 1.02, w: W - 2 * MX, h: 0.34, fontSize: 16, color: C.ink });

  // En-tête de bloc : pastille numérotée et libellé
  const head = (n, t, x, y, w) => {
    d.circle(s, x, y, 0.3, { fill: n === 4 ? C.orange : C.cyan });
    d.text(s, `${n}`, { x, y, w: 0.3, h: 0.3, align: "center", valign: "middle", fontFace: F.head, fontSize: 11, bold: true, color: C.white });
    d.text(s, t.toUpperCase(), { x: x + 0.42, y, w: w - 0.42, h: 0.3, valign: "middle", fontFace: F.head, fontSize: 10.5, bold: true, color: C.navy, charSpacing: 1.5 });
  };
  const Y0 = 1.56, YC = 1.95;

  // ---------- Bloc 1 : les annonceurs ----------
  const c1x = MX, c1w = 2.95;
  head(1, "Les annonceurs", c1x, Y0, c1w);
  const adv = [
    ["TbBuildingHospital", "Cliniques et établissements de santé"],
    ["TbPill", "Pharmacies"],
    ["TbMicroscope", "Laboratoires d'analyses médicales"],
    ["TbShieldHeart", "Mutuelles et assurances santé"],
    ["TbHeartHandshake", "Partenaires et prestataires de services de santé"],
  ];
  for (let i = 0; i < adv.length; i++) {
    const y = YC + i * 0.585;
    d.rect(s, c1x, y, c1w, 0.5, { fill: C.cloud, radius: 0.1 });
    await d.tile(s, adv[i][0], c1x + 0.08, y + 0.06, 0.38, { bg: i % 2 ? C.blue : C.cyan });
    d.text(s, adv[i][1], { x: c1x + 0.58, y, w: c1w - 0.68, h: 0.5, valign: "middle", fontSize: 11.5, bold: true, color: C.navy });
  }
  // Flux des annonceurs vers l'application
  d.line(s, c1x + c1w + 0.06, 3.35, 3.93, 3.35, { color: C.cyan, width: 2.25, end: "triangle" });

  // ---------- Bloc 2 : les espaces de diffusion ----------
  const c2x = 4.0;
  head(2, "Les espaces de diffusion", c2x, Y0, 5.0);
  // Smartphone
  const fw = 1.62, fh = 2.98, fx = c2x, fy = YC - 0.02;
  d.rect(s, fx + fw - 0.02, fy + 0.7, 0.05, 0.4, { fill: "2B3A49", radius: 0.025 });
  d.rect(s, fx - 0.03, fy + 0.6, 0.05, 0.28, { fill: "2B3A49", radius: 0.025 });
  d.rect(s, fx, fy, fw, fh, { fill: "1B2733", radius: 0.24, shadow: { blur: 14, offset: 5, opacity: 0.22 } });
  const sx = fx + 0.075, sy = fy + 0.075, sw = fw - 0.15, sh = fh - 0.15;
  d.rect(s, sx, sy, sw, sh, { fill: "F4F8FB", radius: 0.17 });
  d.rect(s, fx + fw / 2 - 0.3, fy + 0.075, 0.6, 0.13, { fill: "1B2733", radius: 0.065 });
  d.text(s, "09:41", { x: sx + 0.13, y: sy + 0.03, w: 0.45, h: 0.15, fontSize: 6.5, bold: true, color: C.ink });
  await d.icon(s, "TbWifi", sx + sw - 0.42, sy + 0.04, 0.12, C.ink);
  await d.icon(s, "TbBattery3", sx + sw - 0.27, sy + 0.03, 0.15, C.ink);
  // En-tête de l'application
  s.addImage({ path: L.icareMark.path, x: sx + 0.1, y: sy + 0.6, w: 0.2, h: 0.2 });
  d.text(s, "Accueil", { x: sx + 0.36, y: sy + 0.6, w: 0.8, h: 0.2, valign: "middle", fontSize: 8, bold: true, color: C.navy });
  // Emplacement D : notification
  const tag = (L2, x, y) => {
    d.circle(s, x, y, 0.22, { fill: C.orange, line: C.white, lineW: 1.25 });
    d.text(s, L2, { x, y, w: 0.22, h: 0.22, align: "center", valign: "middle", fontFace: F.head, fontSize: 8.5, bold: true, color: C.white });
  };
  const slot = (x, y, w, h) => d.rect(s, x, y, w, h, { fill: C.orangeSoft, radius: 0.06, line: C.orange, lineW: 1, dash: "dash" });
  // A : bannière d'accueil
  const ay = sy + 0.88;
  slot(sx + 0.08, ay, sw - 0.16, 0.44);
  await d.icon(s, "TbSpeakerphone", sx + 0.17, ay + 0.1, 0.24, C.orange);
  d.text(s, "Bannière publicitaire", { x: sx + 0.46, y: ay + 0.02, w: sw - 0.6, h: 0.4, valign: "middle", fontSize: 7.5, bold: true, color: "B4561C" });
  // Services de l'application (contenu non publicitaire)
  const sv = [["TbCalendarEvent", "RDV"], ["TbFileText", "DMP"], ["TbMapPin", "Pharmacie"]];
  for (let i = 0; i < 3; i++) {
    const cx = sx + sw * (i + 0.5) / 3;
    d.circle(s, cx - 0.14, sy + 1.4, 0.28, { fill: C.mist });
    await d.icon(s, sv[i][0], cx - 0.08, sy + 1.46, 0.16, C.blue);
    d.text(s, sv[i][1], { x: cx - 0.3, y: sy + 1.69, w: 0.6, h: 0.14, align: "center", fontSize: 6, color: C.slate });
  }
  // B : carte sponsorisée
  const by = sy + 1.9;
  slot(sx + 0.08, by, sw - 0.16, 0.4);
  d.rect(s, sx + 0.16, by + 0.09, 0.24, 0.24, { fill: C.white, radius: 0.04 });
  await d.icon(s, "TbAd2", sx + 0.19, by + 0.12, 0.18, C.orange);
  d.text(s, "Sponsorisé", { x: sx + 0.47, y: by + 0.06, w: 0.8, h: 0.14, fontSize: 6.5, bold: true, color: "B4561C" });
  d.rect(s, sx + 0.47, by + 0.23, 0.72, 0.05, { fill: "F3C9AC", radius: 0.025 });
  d.rect(s, sx + 0.47, by + 0.31, 0.5, 0.05, { fill: "F3C9AC", radius: 0.025 });
  // C : établissement mis en avant
  const cy0 = sy + 2.37;
  slot(sx + 0.08, cy0, sw - 0.16, 0.36);
  await d.icon(s, "TbStarFilled", sx + 0.17, cy0 + 0.08, 0.2, C.orange);
  d.text(s, "Partenaire mis en avant", { x: sx + 0.42, y: cy0 + 0.05, w: sw - 0.55, h: 0.15, fontSize: 6.5, bold: true, color: "B4561C" });
  d.rect(s, sx + 0.42, cy0 + 0.24, 0.66, 0.05, { fill: "F3C9AC", radius: 0.025 });
  d.rect(s, sx + sw / 2 - 0.25, sy + sh - 0.07, 0.5, 0.03, { fill: "2B3A49", radius: 0.015 });
  // D : notification, posée en surimpression en haut de l'écran
  const ny = sy + 0.24;
  d.rect(s, sx + 0.06, ny, sw - 0.12, 0.3, { fill: C.white, radius: 0.07, line: C.orange, lineW: 1, shadow: { blur: 6, offset: 2, opacity: 0.18 } });
  await d.icon(s, "TbBell", sx + 0.13, ny + 0.06, 0.18, C.orange);
  d.text(s, "Notification", { x: sx + 0.36, y: ny, w: 0.9, h: 0.3, valign: "middle", fontSize: 7.5, bold: true, color: "B4561C" });
  tag("D", fx + fw - 0.12, ny + 0.04);
  tag("A", fx + fw - 0.12, ay + 0.14);
  tag("B", fx + fw - 0.12, by + 0.09);
  tag("C", fx + fw - 0.12, cy0 + 0.07);

  // Légende des formats
  const lx = 6.08, lw = 9.05 - lx;
  const fmts = [
    ["A", "Bannières publicitaires", "sur l'écran d'accueil"],
    ["B", "Cartes et contenus sponsorisés", null],
    ["C", "Mise en avant", "d'établissements et de services partenaires"],
    ["D", "Notifications promotionnelles", "selon le consentement et les préférences de l'utilisateur"],
  ];
  for (let i = 0; i < fmts.length; i++) {
    const y = YC + i * 0.6;
    tag(fmts[i][0], lx, y + 0.06);
    const runs = [{ text: fmts[i][1], options: { bold: true, color: C.navy, breakLine: !!fmts[i][2] } }];
    if (fmts[i][2]) runs.push({ text: fmts[i][2], options: { fontSize: 10, color: C.slate } });
    d.text(s, runs, { x: lx + 0.34, y, w: lw - 0.34, h: 0.52, fontSize: 11.5 });
  }
  // Garantie sur les données
  const gy = 4.42;
  d.rect(s, lx, gy, lw, 0.5, { fill: C.mist, radius: 0.1 });
  await d.icon(s, "TbShieldLock", lx + 0.12, gy + 0.11, 0.28, C.blue);
  d.text(s, "Aucune donnée médicale ni information sensible des patients utilisée pour le ciblage.", { x: lx + 0.5, y: gy, w: lw - 0.6, h: 0.5, valign: "middle", fontSize: 9.5, bold: true, color: C.navy });

  // ---------- Bloc 4 : modèles de monétisation ----------
  const c4x = 9.35, c4w = W - MX - c4x;
  head(4, "Modèles de monétisation", c4x, Y0, c4w);
  const mods = [
    ["TbCalendarDollar", "Forfait de campagne", "Paiement pour une période de diffusion déterminée."],
    ["TbEye", "Coût par impression", "Facturation selon le nombre d'affichages."],
    ["TbClick", "Coût par clic", "Facturation selon les interactions générées."],
  ];
  for (let i = 0; i < mods.length; i++) {
    const y = YC + i * 0.68;
    d.rect(s, c4x, y, c4w, 0.62, { fill: C.cloud, radius: 0.1 });
    await d.tile(s, mods[i][0], c4x + 0.1, y + 0.11, 0.4, { bg: i === 0 ? C.navy2 : i === 1 ? C.blue : C.cyan });
    d.text(s, [{ text: mods[i][1], options: { bold: true, color: C.navy, fontSize: 11.5, breakLine: true } }, { text: mods[i][2], options: { color: C.slate, fontSize: 10 } }],
      { x: c4x + 0.62, y: y + 0.02, w: c4w - 0.7, h: 0.58, valign: "middle" });
  }
  d.text(s, "Indicateurs de performance", { x: c4x, y: 4.0, w: c4w, h: 0.22, fontSize: 10, bold: true, color: C.cyanDeep });
  const kpi = [["Impressions", 1.1], ["Clics", 0.62], ["Taux de clic", 1.12], ["Interactions générées", 1.64], ["Revenus publicitaires", 1.64]];
  let kx = c4x, ky = 4.27;
  for (const [t, w] of kpi) {
    if (kx + w > c4x + c4w + 0.01) { kx = c4x; ky += 0.32; }
    d.pill(s, t, kx, ky, w, 0.26, { fill: C.white, line: C.blueLine, color: C.navy, size: 9, bold: true });
    kx += w + 0.08;
  }

  // ---------- Bloc 3 : gestion des campagnes ----------
  const py = 5.13, ph = 0.95;
  d.rect(s, MX, py, W - 2 * MX, ph, { fill: C.cloud, radius: 0.12 });
  d.circle(s, MX + 0.2, py + 0.16, 0.3, { fill: C.cyan });
  d.text(s, "3", { x: MX + 0.2, y: py + 0.16, w: 0.3, h: 0.3, align: "center", valign: "middle", fontFace: F.head, fontSize: 11, bold: true, color: C.white });
  d.text(s, "GESTION DES\nCAMPAGNES", { x: MX + 0.62, y: py + 0.12, w: 1.6, h: 0.5, fontFace: F.head, fontSize: 10.5, bold: true, color: C.navy, charSpacing: 1.5 });
  d.text(s, "Parcours en six étapes", { x: MX + 0.62, y: py + 0.6, w: 1.6, h: 0.22, fontSize: 9.5, color: C.slate });
  const steps = [
    ["TbUserPlus", "Inscription de l'annonceur"],
    ["TbFilePlus", "Création et soumission de la campagne"],
    ["TbShieldCheck", "Contrôle et validation par ICARE"],
    ["TbCalendarTime", "Programmation de la diffusion"],
    ["TbDeviceMobileMessage", "Publication dans l'application mobile"],
    ["TbChartBar", "Suivi des performances"],
  ];
  const sx0 = 2.55, pitch = (W - MX - 0.1 - sx0) / 6;
  for (let i = 0; i < 6; i++) {
    const cx = sx0 + pitch * (i + 0.5), last = i === 5;
    await d.round(s, steps[i][0], cx - 0.21, py + 0.08, 0.42, { bg: last ? C.orange : i % 2 ? C.blue : C.cyan, line: C.white, lineW: 2 });
    d.text(s, [{ text: `${i + 1}. `, options: { color: last ? C.orange : C.cyanDeep } }, { text: steps[i][1], options: { color: C.navy } }],
      { x: cx - pitch / 2 + 0.06, y: py + 0.53, w: pitch - 0.12, h: 0.38, align: "center", fontSize: 9.5, bold: true });
    if (i < 5) d.line(s, cx + 0.3, py + 0.29, cx + pitch - 0.3, py + 0.29, { color: C.cyan, width: 1.75, end: "triangle" });
  }

  // ---------- Message central ----------
  const my = 6.2;
  d.rect(s, MX, my, W - 2 * MX, 0.62, { fill: C.navy, radius: 0.12, shadow: { blur: 8, opacity: 0.15 } });
  s.addImage({ path: L.icareMark.path, x: MX + 0.2, y: my + 0.11, w: 0.4, h: 0.4 });
  d.text(s, "Valoriser l'audience de l'application mobile et développer une nouvelle source de revenus pour ICARE.", { x: MX + 0.8, y: my, w: W - 2 * MX - 1.0, h: 0.62, valign: "middle", fontFace: F.head, fontSize: 14.5, bold: true, color: C.white });

  await pres.writeFile({ fileName: OUT });
  console.log(`OK -> ${OUT}`);
})().catch((e) => { console.error(e); process.exit(1); });
