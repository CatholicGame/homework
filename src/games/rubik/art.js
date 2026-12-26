/** Hình vẽ của 🧊 Tập xoay Rubik: phòng học (nền), bạn Khối Vuông, biểu tượng các phép xoay. */
const LINE = '#64748B';

export const roomBackdrop = () => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1600" height="900" fill="#DBEAFE"/>
  ${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 160}" width="80" height="700" fill="#E3EFFE"/>`).join('')}
  <g transform="translate(130 90)"><rect width="300" height="260" rx="14" fill="#fff" stroke="${LINE}" stroke-width="2"/><rect x="16" y="16" width="268" height="228" rx="8" fill="#BAE6FD"/>
    <circle cx="225" cy="70" r="30" fill="#FDE047"/><path d="M16 200 Q90 130 160 190 T284 180 V236 Q284 244 276 244 H24 Q16 244 16 236Z" fill="#86EFAC"/><path d="M60 90 q10-26 36-16 q14-22 38-4 q28-2 24 22 H58 Q46 100 60 90Z" fill="#fff"/>
    <path d="M150 16 V244 M16 130 H284" stroke="#fff" stroke-width="10"/></g>
  <g transform="translate(1130 150)"><rect y="150" width="350" height="16" rx="5" fill="#D6A56B" stroke="${LINE}" stroke-width="2"/>
    ${[['#F87171', 96], ['#60A5FA', 116], ['#34D399', 86], ['#FBBF24', 108], ['#A78BFA', 98]].map(([c, h], i) => `<rect x="${18 + i * 32}" y="${150 - h}" width="28" height="${h}" rx="4" fill="${c}" stroke="${LINE}" stroke-width="2"/>`).join('')}
    <g transform="translate(230 88)"><path d="M0 62 L8 20 H62 L70 62Z" fill="#FB923C" stroke="${LINE}" stroke-width="2"/><path d="M35 20 Q30 -30 2 -34 Q4 4 35 20 Q34 -44 62 -50 Q74 -6 35 20" fill="#4ADE80" stroke="${LINE}" stroke-width="2"/></g></g>
  <rect y="690" width="1600" height="210" fill="#EBC08F"/><rect y="690" width="1600" height="14" fill="#D6A56B"/>
  <path d="M0 760 H520 M700 790 H1600 M200 850 H1100" stroke="#DDAE79" stroke-width="4"/>
</svg>`;

/** Bạn Khối Vuông: khối lập phương nhỏ có mặt cười. */
export const buddy = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round">
  <path d="M14 34 L50 18 L86 34 L50 50Z" fill="#FACC15"/><path d="M14 34 L50 50 V92 L14 74Z" fill="#22A447"/><path d="M86 34 L50 50 V92 L86 74Z" fill="#F97316"/>
  <path d="M26 28.7 L62 44.7 M38 23.3 L74 39.3 M26 39.3 L62 23.3 M38 44.7 L74 28.7" stroke-width="1" fill="none"/></g>
  <circle cx="26" cy="56" r="5" fill="#fff"/><circle cx="40" cy="62" r="5" fill="#fff"/><circle cx="27" cy="57" r="2.6" fill="#1E293B"/><circle cx="41" cy="63" r="2.6" fill="#1E293B"/>
  <path d="M26 68 Q33 79 42 75" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

/** Biểu tượng phép xoay: mặt trước 3×3, hàng/cột xoay được tô và có mũi tên. */
export function moveIcon(m) {
  const b = m[0], rev = m[1] === "'";
  const inside = (c, r) => ({ R: c === 2, L: c === 0, U: r === 0, D: r === 2, F: true, B: false, y: true }[b]);
  const cells = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => `<rect x="${9 + c * 16}" y="${9 + r * 16}" width="14" height="14" rx="3" fill="${inside(c, r) ? '#93C5FD' : '#fff'}" stroke="#94A3B8" stroke-width="1"/>`)).join('');
  const arrow = (d, head) => `<g fill="none" stroke="#BE123C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/><path d="${head}"/></g>`;
  let a;
  if (b === 'R' || b === 'L') {
    const x = b === 'R' ? 48 : 16, upward = (b === 'R') !== rev;
    a = upward ? arrow(`M${x} 54 V11`, `M${x - 7} 18 L${x} 10 L${x + 7} 18`) : arrow(`M${x} 10 V53`, `M${x - 7} 46 L${x} 54 L${x + 7} 46`);
  } else if (b === 'F' || b === 'B') {
    const cw = (b === 'F') !== rev;
    const g = arrow('M18 42 A17 17 0 1 1 46 42', 'M47 32 L46 43 L36 40');
    a = cw ? g : `<g transform="translate(64 0) scale(-1 1)">${g}</g>`;
  } else {
    const y = b === 'U' ? 16 : b === 'D' ? 48 : 32, left = (b !== 'D') !== rev;
    a = left ? arrow(`M54 ${y} H11`, `M18 ${y - 7} L10 ${y} L18 ${y + 7}`) : arrow(`M10 ${y} H53`, `M46 ${y - 7} L54 ${y} L46 ${y + 7}`);
  }
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${b === 'B' ? '<rect x="3" y="3" width="58" height="58" rx="8" fill="#CBD5E1"/>' : ''}${cells}${a}</svg>`;
}

/** Hình hai cách nhập khối thật: điện thoại đang ngắm mặt khối, hoặc cọ đang tô mặt khối. */
export function pickArt(kind) {
  const C = ['#FACC15', '#22A447', '#DC2626', '#2563EB', '#22A447', '#F97316', '#FFFFFF', '#FACC15', '#2563EB'];
  const face = (x, y, s, n) => `<rect x="${x}" y="${y}" width="${s * 3 + 8}" height="${s * 3 + 8}" rx="${s * 0.22}" fill="#1F2937"/>${C.map((c, i) => `<rect x="${x + 6 + (i % 3) * s}" y="${y + 6 + Math.floor(i / 3) * s}" width="${s - 4}" height="${s - 4}" rx="${s * 0.16}" fill="${i < n ? c : '#CBD5E1'}"/>`).join('')}`;
  return kind === 'camera'
    ? `<svg viewBox="0 0 240 200" aria-hidden="true"><rect x="48" y="4" width="144" height="192" rx="18" fill="#334155"/><rect x="56" y="18" width="128" height="164" rx="8" fill="#BAE6FD"/><path d="M56 150 H184 V174 Q184 182 176 182 H64 Q56 182 56 174Z" fill="#EBC08F"/>${face(76, 48, 27, 9)}
        <path d="M66 58 V38 H86 M154 38 H174 V58 M174 126 V146 H154 M86 146 H66 V126" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="166" r="10" fill="#fff" stroke="${LINE}" stroke-width="2"/></svg>`
    : `<svg viewBox="0 0 240 200" aria-hidden="true">${face(34, 20, 51, 5)}
        <g transform="translate(150 118) rotate(38)"><rect x="-8" y="-104" width="16" height="74" rx="8" fill="#D6A56B" stroke="${LINE}" stroke-width="2"/><rect x="-11" y="-36" width="22" height="16" rx="3" fill="#CBD5E1" stroke="${LINE}" stroke-width="2"/><path d="M-11 -20 H11 Q14 -2 0 12 Q-14 -2 -11 -20Z" fill="#F97316" stroke="${LINE}" stroke-width="2"/></g></svg>`;
}
