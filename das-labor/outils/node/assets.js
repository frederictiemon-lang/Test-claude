const fs = require('fs'), path = require('path'), sharp = require('sharp');
const React = require('react'), RDS = require('react-dom/server');
const fa = require('react-icons/fa'), fa6 = require('react-icons/fa6'), md = require('react-icons/md');
const S = process.argv[2], OUT = `${S}/build/img`;
const B = '#465F95', LB = '#9EC9E3', G = '#F2F5F8', DK = '#2E3F66', TX = '#2B3445';
const b64 = f => fs.readFileSync(f).toString('base64');
const LOGO = `${S}/web/assets/logozip/Das Labor DE.png`; // official colour logo, 1896x367
const LOGO_R = 1896 / 367;
const logo = (x, y, w) => `<image x="${x}" y="${y}" width="${w}" height="${(w / LOGO_R).toFixed(1)}" href="data:image/png;base64,${b64(LOGO)}" preserveAspectRatio="xMidYMid meet"/>`;
const QR = `data:image/png;base64,${b64(`${OUT}/qr_contact_blue.png`)}`;
const FACADE = `data:image/jpeg;base64,${b64(`${S}/web/assets/Lab-Abidjan2.jpg`)}`;
const iconSvg = (Icon, color, size) => RDS.renderToStaticMarkup(React.createElement(Icon, { color, size })).replace(/ (width|height)="[^"]*"/g, '').replace(/ style="[^"]*"/g, '');
const inner = (Icon, x, y, s, color) => iconSvg(Icon, color, s).replace('<svg', `<svg x="${x}" y="${y}" width="${s}" height="${s}"`);
const shadow = `<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="6"/><feOffset dx="0" dy="5" result="o"/><feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const T = (x, y, s, txt, o = {}) => `<text x="${x}" y="${y}" font-family="Cabin" font-size="${s}" font-weight="${o.w || 400}" fill="${o.c || TX}" text-anchor="${o.a || 'start'}" ${o.i ? 'font-style="italic"' : ''}>${txt}</text>`;
async function render(name, w, h, body, scale = 2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${shadow}${body}</svg>`;
  await sharp(Buffer.from(svg), { density: 72 * scale }).png().toFile(`${OUT}/${name}.png`);
}
(async () => {
  // ---------- T-shirts ----------
  const shirt = `<g filter="url(#sh)"><path d="M150,40 L200,25 C215,58 285,58 300,25 L350,40 L470,112 L426,202 L376,178 L376,492 L124,492 L124,178 L74,202 L30,112 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/></g>
    <path d="M200,25 C215,66 285,66 300,25" fill="none" stroke="#CBD5E1" stroke-width="7"/>
    <path d="M124,178 L140,120 M376,178 L360,120" stroke="#E3E9F1" stroke-width="2" fill="none"/>`;
  await render('mock_tshirt_front', 500, 520, shirt + logo(160, 150, 180) + T(250, 240, 13, 'AGENT DE PROXIMITÉ', { a: 'middle', c: B, w: 700 }));
  await render('mock_tshirt_back', 500, 520, shirt + T(250, 170, 31, 'Votre laboratoire,', { a: 'middle', c: B, w: 700 }) + T(250, 210, 31, "c'est aussi", { a: 'middle', c: B, w: 700 }) + T(250, 250, 31, 'votre voisin !', { a: 'middle', c: B, w: 700 }) +
    T(250, 300, 14, 'LBIA · Rue J107 · II Plateaux Vallon', { a: 'middle', c: TX }) + T(250, 322, 14, '+225 07 58 82 70 67', { a: 'middle', c: TX }) + logo(185, 360, 130));
  // ---------- Badge ----------
  await render('mock_badge', 360, 560, `<rect x="160" y="0" width="40" height="70" fill="${B}"/>
    <g filter="url(#sh)"><rect x="20" y="40" width="320" height="500" rx="18" fill="#fff" stroke="#D5DEEA" stroke-width="2"/></g>
    <rect x="150" y="56" width="60" height="10" rx="5" fill="#D5DEEA"/>` + logo(45, 85, 270) +
    `<circle cx="180" cy="230" r="58" fill="${LB}"/>` + inner(fa.FaUser, 145, 192, 70, '#FFFFFF') +
    T(180, 330, 26, 'Prénom NOM', { a: 'middle', w: 700 }) + T(180, 358, 18, 'Agent de proximité', { a: 'middle', c: B, w: 700 }) + T(180, 382, 14, 'Campagne Cocody Vallon', { a: 'middle', c: '#5B6474' }) +
    `<image x="40" y="402" width="78" height="78" href="${QR}"/>` + T(128, 430, 12, 'Vérifier mon identité', { c: '#5B6474' }) + T(128, 448, 12, 'et contacter le laboratoire :', { c: '#5B6474' }) + T(128, 466, 12, '+225 07 58 82 70 67', { c: TX, w: 700 }) +
    `<path d="M20,492 L340,492 L340,522 Q340,540 322,540 L38,540 Q20,540 20,522 Z" fill="${B}"/>` + T(180, 521, 13, "Votre laboratoire, c'est aussi votre voisin !", { a: 'middle', c: '#fff', w: 700 }));
  // ---------- Flyer A5 ----------
  const bullets = [[fa.FaFlask, 'Analyses biologiques : hématologie,', 'biochimie, immunologie, PCR'], [fa.FaHome, 'Service mobile, à domicile', 'ou en entreprise'], [fa.FaLock, 'Résultats sécurisés', 'accessibles par internet']];
  let bl = '';
  bullets.forEach(([I, a, b], k) => { const y = 352 + k * 50; bl += `<circle cx="44" cy="${y + 6}" r="17" fill="${LB}"/>` + inner(I, 34, y - 4, 20, B) + T(72, y + 2, 14.5, a, { w: 700 }) + T(72, y + 20, 13.5, b, { c: '#5B6474' }); });
  await render('mock_flyer', 420, 600, `<g filter="url(#sh)"><rect x="8" y="6" width="404" height="584" rx="6" fill="#fff"/></g>` + logo(26, 26, 210) +
    T(26, 118, 27, 'Votre laboratoire,', { c: B, w: 700 }) + T(26, 150, 27, "c'est aussi votre voisin !", { c: B, w: 700 }) +
    `<clipPath id="cf"><rect x="26" y="168" width="368" height="160" rx="8"/></clipPath><image x="26" y="140" width="368" height="244" href="${FACADE}" clip-path="url(#cf)" preserveAspectRatio="xMidYMid slice"/>` + bl +
    `<rect x="8" y="508" width="404" height="82" fill="${G}"/>` + T(26, 532, 13, 'Rue J107, près OIM Canada · II Plateaux Vallon', { w: 700 }) + T(26, 552, 12.5, 'Lun-ven 7h30 à 17h30 · Sam 7h30 à 12h00') + T(26, 572, 12.5, '+225 07 58 82 70 67 · abidjan@daslabor.com') +
    `<image x="334" y="514" width="70" height="70" href="${QR}"/>`);
  // ---------- Carte de proximité ----------
  await render('mock_card', 540, 320, `<g filter="url(#sh)"><rect x="10" y="10" width="520" height="290" rx="14" fill="#fff" stroke="#D5DEEA"/></g>` + logo(34, 36, 230) +
    T(34, 140, 22, 'Votre voisin de la Rue J107', { c: B, w: 700 }) + T(34, 168, 15, 'II Plateaux Vallon, Cocody · Abidjan') + T(34, 200, 14, 'Lun-ven 7h30 à 17h30', { c: '#5B6474' }) + T(34, 220, 14, 'Samedi 7h30 à 12h00', { c: '#5B6474' }) +
    T(34, 262, 17, '+225 07 58 82 70 67', { w: 700 }) + `<rect x="362" y="70" width="146" height="190" rx="10" fill="${G}"/><image x="372" y="80" width="126" height="126" href="${QR}"/>` + T(435, 230, 12, 'Itinéraire, horaires', { a: 'middle', c: '#5B6474' }) + T(435, 247, 12, 'et contact', { a: 'middle', c: '#5B6474' }));
  // ---------- Chevalet QR ----------
  await render('mock_qrstand', 420, 520, `<ellipse cx="210" cy="488" rx="150" ry="16" fill="#000" opacity="0.12"/><path d="M90,470 L330,470 L318,488 L102,488 Z" fill="${DK}"/>
    <g filter="url(#sh)"><rect x="70" y="30" width="280" height="442" rx="16" fill="#fff" stroke="#D5DEEA" stroke-width="2"/></g>` + logo(95, 55, 230) +
    T(210, 145, 20, 'Votre laboratoire', { a: 'middle', c: B, w: 700 }) + T(210, 170, 20, 'est votre voisin', { a: 'middle', c: B, w: 700 }) +
    `<image x="120" y="188" width="180" height="180" href="${QR}"/>` + T(210, 395, 14, 'Scannez : adresse, horaires,', { a: 'middle', c: '#5B6474' }) + T(210, 414, 14, 'contact du laboratoire', { a: 'middle', c: '#5B6474' }) + T(210, 448, 13, 'Rue J107 · II Plateaux Vallon', { a: 'middle', w: 700 }));
  // ---------- Affiche A3 ----------
  await render('mock_poster', 420, 600, `<g filter="url(#sh)"><rect x="8" y="6" width="404" height="584" fill="#fff"/></g>` + logo(26, 26, 200) +
    T(26, 120, 38, 'Votre laboratoire,', { c: B, w: 700 }) + T(26, 162, 38, "c'est aussi", { c: B, w: 700 }) + T(26, 204, 38, 'votre voisin !', { c: B, w: 700 }) +
    `<clipPath id="cp"><rect x="8" y="226" width="404" height="230"/></clipPath><image x="8" y="210" width="404" height="268" href="${FACADE}" clip-path="url(#cp)" preserveAspectRatio="xMidYMid slice"/>` +
    T(26, 490, 15, 'Laboratoire Biodiagnostic Ivoiro-Allemand', { w: 700 }) + T(26, 512, 13.5, 'Rue J107, près OIM Canada · II Plateaux Vallon') + T(26, 534, 13.5, 'Lun-ven 7h30 à 17h30 · Sam 7h30 à 12h00') + T(26, 560, 15, '+225 07 58 82 70 67', { w: 700, c: B }) +
    `<image x="322" y="478" width="82" height="82" href="${QR}"/>`);
  // ---------- Post digital (smartphone) ----------
  await render('mock_social', 340, 660, `<g filter="url(#sh)"><rect x="20" y="10" width="300" height="630" rx="38" fill="#1F2937"/></g><rect x="32" y="22" width="276" height="606" rx="28" fill="#fff"/><rect x="135" y="30" width="70" height="12" rx="6" fill="#1F2937"/>
    <circle cx="62" cy="78" r="16" fill="${G}" stroke="#D5DEEA"/>` + inner(fa.FaFlask, 52, 68, 20, B) + T(86, 76, 13, 'Das Labor. Abidjan', { w: 700 }) + T(86, 93, 11, 'Publication · exemple', { c: '#5B6474' }) +
    `<rect x="32" y="110" width="276" height="276" fill="${G}"/>` + logo(62, 132, 216) + T(170, 232, 24, 'Votre laboratoire,', { a: 'middle', c: B, w: 700 }) + T(170, 262, 24, "c'est aussi", { a: 'middle', c: B, w: 700 }) + T(170, 292, 24, 'votre voisin !', { a: 'middle', c: B, w: 700 }) +
    `<rect x="82" y="318" width="176" height="40" rx="20" fill="${B}"/>` + T(170, 344, 14, 'Portes ouvertes', { a: 'middle', c: '#fff', w: 700 }) +
    inner(fa.FaRegHeart, 46, 400, 22, TX) + inner(fa.FaRegComment, 80, 400, 22, TX) + inner(fa.FaShare, 114, 400, 22, TX) +
    T(46, 452, 13, 'Prévention : nos dépliants sur le diabète,', {}) + T(46, 471, 13, "l'hépatite et la grossesse sont", {}) + T(46, 490, 13, 'disponibles au laboratoire.', {}) + T(46, 520, 12, 'Rue J107 · II Plateaux Vallon', { c: B, w: 700 }));
  // ---------- Icons ----------
  const ICONS = { flask: fa.FaFlask, micro: fa.FaMicroscope, users: fa.FaUsers, building: fa.FaBuilding, handshake: fa.FaHandshake, whatsapp: fa.FaWhatsapp, qr: fa.FaQrcode,
    map: fa.FaMapMarkedAlt, pin: fa.FaMapMarkerAlt, chart: fa.FaChartLine, shield: fa.FaShieldAlt, tie: fa.FaUserTie, calendar: fa.FaCalendarAlt, bullhorn: fa.FaBullhorn, school: fa.FaSchool,
    dumbbell: fa.FaDumbbell, store: fa.FaStore, home: fa.FaHome, briefcase: fa.FaBriefcase, heart: fa.FaHeartbeat, idcard: fa.FaIdBadge, shirt: fa.FaTshirt, file: fa.FaFileAlt, database: fa.FaDatabase,
    coins: fa.FaCoins, swim: fa.FaSwimmer, child: fa.FaChild, coffee: fa.FaCoffee, teach: fa.FaChalkboardTeacher, globe: fa.FaGlobeAfrica, lock: fa.FaLock, usercheck: fa.FaUserCheck, phone: fa.FaPhoneAlt,
    mail: fa.FaEnvelope, clock: fa.FaClock, search: fa.FaSearch, eye: fa.FaEye, bullseye: fa.FaBullseye, sync: fa.FaSyncAlt, gavel: fa.FaBalanceScale, list: fa.FaClipboardList, comments: fa.FaComments,
    route: fa.FaRoute, flag: fa.FaFlagCheckered, cogs: fa.FaCogs, layers: fa.FaLayerGroup, print: fa.FaPrint, star: fa.FaStar, mobile: fa.FaMobileAlt, google: fa.FaGoogle, filter: fa.FaFilter,
    seedling: fa.FaSeedling, door: fa.FaDoorOpen, smile: fa.FaSmile, ban: fa.FaBan, check: fa.FaCheck, warn: fa.FaExclamationTriangle, sitemap: fa.FaSitemap, copy: fa.FaClone, rocket: fa.FaRocket,
    tint: fa.FaTint, userplus: fa.FaUserPlus, hands: fa.FaHandsHelping, cart: fa.FaShoppingBasket, bank: fa.FaUniversity, compass: fa.FaCompass };
  fs.mkdirSync(`${OUT}/icons`, { recursive: true });
  for (const [k, I] of Object.entries(ICONS)) for (const [suf, col] of [['b', B], ['w', '#FFFFFF'], ['d', DK]]) {
    await sharp(Buffer.from(iconSvg(I, col, 256).replace('<svg', '<svg width="256" height="256"'))).png().toFile(`${OUT}/icons/${k}_${suf}.png`);
  }
  console.log('assets ok');
})();
