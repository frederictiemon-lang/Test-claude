const fs = require('fs'), sharp = require('sharp');
const S = process.argv[2], OUT = `${S}/build/img`;
const B = '#465F95', LB = '#9EC9E3', G = '#F2F5F8', DK = '#2E3F66';
const LOGO = fs.readFileSync(`${S}/web/assets/logozip/Das Labor DE.png`).toString('base64');
const QR = fs.readFileSync(`${OUT}/qr_contact_blue.png`).toString('base64');
function person({ x, y, skin, shirt, pants, hair, armL = 'down', armR = 'down', wrap = null, dress = null, badge = false }) {
  let s = '';
  // legs
  if (!dress) {
    s += `<rect x="${x - 26}" y="${y + 150}" width="22" height="110" rx="10" fill="${pants}"/><rect x="${x + 4}" y="${y + 150}" width="22" height="110" rx="10" fill="${pants}"/>`;
    s += `<ellipse cx="${x - 16}" cy="${y + 262}" rx="17" ry="7" fill="#1F2937"/><ellipse cx="${x + 16}" cy="${y + 262}" rx="17" ry="7" fill="#1F2937"/>`;
  } else {
    s += `<path d="M${x - 40},${y + 70} L${x + 40},${y + 70} L${x + 58},${y + 250} L${x - 58},${y + 250} Z" fill="${dress}"/>`;
    for (let i = 0; i < 14; i++) s += `<circle cx="${x - 40 + (i % 5) * 20 + ((i / 5 | 0) % 2) * 10}" cy="${y + 110 + (i / 5 | 0) * 45}" r="4" fill="${LB}"/>`;
    s += `<ellipse cx="${x - 18}" cy="${y + 258}" rx="16" ry="7" fill="#1F2937"/><ellipse cx="${x + 18}" cy="${y + 258}" rx="16" ry="7" fill="#1F2937"/>`;
  }
  // arms
  const arm = (side, mode) => {
    const sx = x + side * 36;
    if (mode === 'down') return `<rect x="${sx - 10}" y="${y + 66}" width="20" height="92" rx="10" fill="${skin}"/>`;
    if (mode === 'fwd') return `<path d="M${sx},${y + 72} L${sx + side * 6},${y + 120} L${sx + side * 52},${y + 112}" stroke="${skin}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    if (mode === 'hold') return `<path d="M${sx},${y + 72} L${sx + side * 2},${y + 122} L${sx - side * 34},${y + 112}" stroke="${skin}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  };
  s += arm(-1, armL) + arm(1, armR);
  // torso
  if (!dress) s += `<path d="M${x - 40},${y + 62} Q${x},${y + 52} ${x + 40},${y + 62} L${x + 54},${y + 96} L${x + 38},${y + 102} L${x + 36},${y + 158} L${x - 36},${y + 158} L${x - 38},${y + 102} L${x - 54},${y + 96} Z" fill="${shirt}" stroke="#CBD5E1" stroke-width="1.5"/>`;
  else s += `<path d="M${x - 40},${y + 62} Q${x},${y + 52} ${x + 40},${y + 62} L${x + 50},${y + 96} L${x + 36},${y + 100} L${x + 38},${y + 120} L${x - 38},${y + 120} L${x - 36},${y + 100} L${x - 50},${y + 96} Z" fill="${dress}"/>`;
  if (badge) s += `<line x1="${x - 14}" y1="${y + 60}" x2="${x}" y2="${y + 104}" stroke="${B}" stroke-width="3"/><line x1="${x + 14}" y1="${y + 60}" x2="${x}" y2="${y + 104}" stroke="${B}" stroke-width="3"/><rect x="${x - 11}" y="${y + 104}" width="22" height="30" rx="3" fill="#fff" stroke="${B}" stroke-width="2"/><rect x="${x - 7}" y="${y + 108}" width="14" height="5" fill="${B}"/>`;
  // head
  s += `<rect x="${x - 8}" y="${y + 40}" width="16" height="20" fill="${skin}"/><circle cx="${x}" cy="${y + 26}" r="25" fill="${skin}"/>`;
  if (hair) s += `<path d="M${x - 25},${y + 22} A25,25 0 0 1 ${x + 25},${y + 22} Q${x},${y + 6} ${x - 25},${y + 22} Z" fill="${hair}"/>`;
  if (wrap) s += `<path d="M${x - 28},${y + 20} Q${x - 30},${y - 14} ${x},${y - 12} Q${x + 34},${y - 14} ${x + 28},${y + 18} Q${x},${y + 4} ${x - 28},${y + 20} Z" fill="${wrap}"/><circle cx="${x + 22}" cy="${y - 6}" r="9" fill="${wrap}"/>`;
  return s;
}
let body = `<rect width="960" height="560" rx="24" fill="${G}"/>`;
// shopfront
body += `<rect x="560" y="120" width="360" height="320" fill="#fff" stroke="#D5DEEA" stroke-width="2"/>`;
for (let i = 0; i < 9; i++) body += `<rect x="${552 + i * 42}" y="100" width="42" height="44" fill="${i % 2 ? '#fff' : LB}"/>`;
body += `<path d="M552,144 ${Array.from({ length: 9 }, (_, i) => `Q${573 + i * 42},162 ${594 + i * 42},144`).join(' ')}" fill="${LB}"/>`;
body += `<rect x="600" y="210" width="130" height="230" fill="${DK}" opacity="0.85"/><rect x="760" y="210" width="120" height="110" fill="#DCEBF4" stroke="#C8D7E6"/><circle cx="715" cy="330" r="5" fill="#fff"/>`;
body += `<text x="740" y="192" font-family="Cabin" font-size="22" font-weight="700" fill="${B}" text-anchor="middle">Commerce partenaire</text>`;
// QR stand on window
body += `<rect x="790" y="232" width="62" height="78" rx="6" fill="#fff" stroke="${B}"/><image x="798" y="240" width="46" height="46" href="data:image/png;base64,${QR}"/>`;
// ground
body += `<rect x="0" y="440" width="960" height="120" rx="0" fill="#E4EDF5"/><rect x="0" y="536" width="960" height="24" rx="12" fill="#E4EDF5"/>`;
// people
body += person({ x: 150, y: 190, skin: '#8D5A3B', shirt: '#FFFFFF', pants: DK, hair: '#1F2937', armR: 'hold', badge: true });
body += `<rect x="112" y="282" width="46" height="34" rx="4" fill="#1F2937" transform="rotate(-12 135 299)"/><rect x="116" y="286" width="38" height="26" rx="2" fill="${LB}" transform="rotate(-12 135 299)"/>`;
body += person({ x: 300, y: 186, skin: '#5C3A21', shirt: '#FFFFFF', pants: DK, hair: '#111827', armR: 'fwd', badge: true });
body += `<rect x="352" y="282" width="36" height="48" rx="3" fill="#fff" stroke="${B}" stroke-width="2" transform="rotate(8 370 306)"/><rect x="356" y="286" width="28" height="9" fill="${B}" transform="rotate(8 370 306)"/>`;
body += person({ x: 452, y: 196, skin: '#7A4B2C', shirt: '#fff', pants: '#000', hair: null, wrap: LB, dress: B, armL: 'fwd' });
// logo patch on shirts (official logo, unaltered, small)
for (const px of [150, 300]) body += `<rect x="${px - 30}" y="${(px === 150 ? 190 : 186) + 70}" width="60" height="14" rx="2" fill="#fff"/><image x="${px - 28}" y="${(px === 150 ? 190 : 186) + 71}" width="56" height="${(56 / 5.166).toFixed(1)}" href="data:image/png;base64,${LOGO}"/>`;
// speech bubbles
body += `<g><rect x="250" y="48" width="290" height="92" rx="20" fill="#fff" stroke="${B}" stroke-width="2"/><path d="M300,138 L292,166 L326,138 Z" fill="#fff" stroke="${B}" stroke-width="2"/><rect x="296" y="136" width="32" height="5" fill="#fff"/>
<text x="270" y="84" font-family="Cabin" font-size="19" font-weight="700" fill="${B}">Bonjour, nous sommes</text><text x="270" y="112" font-family="Cabin" font-size="19" font-weight="700" fill="${B}">vos voisins de la Rue J107</text></g>`;
body += `<g><rect x="30" y="60" width="160" height="60" rx="16" fill="${B}"/><text x="110" y="97" font-family="Cabin" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">Consentement ✓</text></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="560" viewBox="0 0 960 560">${body}</svg>`;
sharp(Buffer.from(svg), { density: 144 }).png().toFile(`${OUT}/illus_agents.png`).then(() => console.log('ok'));
