/**
 * 🌍 Bé Học Tiếng Anh: hình vẽ riêng (khung 120×120, nét mực đậm). Hình có sẵn của Thẻ chữ cái (flash/art.js, có động tác)
 * và Bé Học Màu Sắc (color/art.js) dùng lại ở words.js. Bạn Thỏ làm động tác lấy từ bunny.js.
 */
import { bunnyBody, bunnyNote } from '../bunny.js';

const INK = '#3F3A40';
const S = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const s2 = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
const svg = (inner) => `<svg viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
const line = (d, c = INK, w = 3.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const blush = (y = 72, dx = 24) => `<ellipse cx="${60 - dx}" cy="${y}" rx="6" ry="4" fill="#FB7185" opacity=".5"/><ellipse cx="${60 + dx}" cy="${y}" rx="6" ry="4" fill="#FB7185" opacity=".5"/>`;

// ── Hình khối, số ────────────────────────────────────────────────────────
const SHAPE = {
  circle: `<circle cx="60" cy="60" r="44" fill="#F87171" ${S}/>`,
  square: `<rect x="18" y="18" width="84" height="84" rx="4" fill="#60A5FA" ${S}/>`,
  triangle: `<path d="M60 14 L108 102 H12 Z" fill="#4ADE80" ${S}/>`,
  star: `<path d="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 23 : 52; return `${i ? 'L' : 'M'}${(60 + r * Math.cos(a)).toFixed(1)} ${(64 + r * Math.sin(a)).toFixed(1)}`; }).join(' ')} Z" fill="#FACC15" ${S}/>`,
  heart: `<path d="M60 106 C6 70 8 18 38 18 C50 18 58 26 60 36 C62 26 70 18 82 18 C112 18 114 70 60 106 Z" fill="#F472B6" ${S}/>`,
};
const NUM_COL = ['#EF4444', '#F97316', '#D97706', '#16A34A', '#0891B2', '#2563EB', '#7C3AED', '#DB2777', '#B45309', '#0F766E'];
/** Chữ số và đúng bấy nhiêu chấm tròn (mỗi hàng 5 chấm). */
export const numberPic = (n) => {
  const c = NUM_COL[n - 1];
  const rows = n > 5 ? [5, n - 5] : [n];
  const dots = rows.map((k, r) => Array.from({ length: k }, (_, i) => `<circle cx="${60 + (i - (k - 1) / 2) * 21}" cy="${(rows.length > 1 ? 88 : 96) + r * 20}" r="8" fill="${c}" ${s2}/>`).join('')).join('');
  return svg(`<text x="60" y="${rows.length > 1 ? 70 : 74}" text-anchor="middle" font-size="84" font-weight="900" fill="${c}" style="font-family:var(--pk-font)">${n}</text>${dots}`);
};

// ── Người ────────────────────────────────────────────────────────────────
const SKIN = '#FFD9B3';
const EYES = eye(48, 60) + eye(72, 60);
const SMILE = `<path d="M48 73 Q60 86 72 73 Z" fill="#9F1239" ${s2}/>`;
const face = ({ hair = '#5B3A29', back = '', front = '', eyes = EYES, mouth = SMILE, skin = SKIN, shirt = '#38BDF8', more = '', cheeks = true }) => `
  ${back}
  <path d="M22 118 C22 98 42 94 60 94 C78 94 98 98 98 118 Z" fill="${shirt}" ${S}/>
  <circle cx="26" cy="62" r="7" fill="${skin}" ${S}/><circle cx="94" cy="62" r="7" fill="${skin}" ${S}/>
  <circle cx="60" cy="60" r="35" fill="${skin}" ${S}/>
  ${front || `<path d="M25 58 C22 26 46 18 62 20 C82 18 98 34 95 58 C88 50 84 44 80 38 C64 48 42 48 34 42 C32 48 28 52 25 58 Z" fill="${hair}" ${S}/>`}
  ${eyes}${cheeks ? blush(70) : ''}${mouth}${more}`;
const longHair = (c) => `<path d="M20 62 C16 20 44 12 60 12 C76 12 104 20 100 62 C100 82 104 92 98 100 H22 C16 92 20 82 20 62 Z" fill="${c}" ${S}/>`;
const fringe = (c) => `<path d="M25 58 C24 30 42 20 60 20 C78 20 96 30 95 58 C90 46 78 38 66 34 C58 44 40 50 25 58 Z" fill="${c}" ${S}/>`;

const PEOPLE = {
  happy: face({ shirt: '#FACC15', eyes: line('M40 61 Q47 52 54 61 M66 61 Q73 52 80 61'), mouth: `<path d="M42 70 Q60 96 78 70 Z" fill="#9F1239" ${s2}/><path d="M52 81 Q60 76 68 81 Q60 88 52 81 Z" fill="#FB7185"/>` }),
  sad: face({ shirt: '#60A5FA', mouth: line('M48 82 Q60 70 72 82'), eyes: EYES + line('M38 51 Q44 46 53 46 M82 51 Q76 46 67 46'), cheeks: false, more: '<path d="M43 68 C48 76 48 82 43 82 C38 82 38 76 43 68 Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/><path d="M77 68 C82 76 82 82 77 82 C72 82 72 76 77 68 Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>' }),
  angry: face({ shirt: '#EF4444', skin: '#FCA5A5', cheeks: false, eyes: EYES + line('M38 47 L54 54 M82 47 L66 54', INK, 5), mouth: `<path d="M46 82 Q60 70 74 82 Z" fill="#fff" ${s2}/>`, more: '<g fill="#fff" stroke="#94A3B8" stroke-width="2"><circle cx="12" cy="36" r="7"/><circle cx="8" cy="22" r="5"/><circle cx="108" cy="36" r="7"/><circle cx="112" cy="22" r="5"/></g>' }),
  sleepy: face({ shirt: '#A78BFA', eyes: line('M40 60 Q47 66 54 60 M66 60 Q73 66 80 60'), mouth: `<ellipse cx="60" cy="79" rx="8" ry="10" fill="#9F1239" ${s2}/>`, more: '<g fill="#6366F1" font-weight="900" style="font-family:var(--pk-font)"><text x="92" y="30" font-size="22">z</text><text x="104" y="16" font-size="16">z</text></g>' }),
  mom: face({ back: longHair('#7C2D12'), front: fringe('#7C2D12'), shirt: '#F472B6', more: '<circle cx="24" cy="75" r="4" fill="#FACC15" stroke="#A16207" stroke-width="1.5"/><circle cx="96" cy="75" r="4" fill="#FACC15" stroke="#A16207" stroke-width="1.5"/>' }),
  dad: face({ hair: '#27272A', shirt: '#2563EB', mouth: line('M50 82 Q60 89 70 82'), more: `<path d="M60 74 C54 68 44 72 42 77 C50 80 56 79 60 77 C64 79 70 80 78 77 C76 72 66 68 60 74 Z" fill="#27272A"/><path d="M60 98 L54 104 L60 118 L66 104 Z" fill="#EF4444" ${s2}/>` }),
  baby: face({ shirt: '#A7F3D0', front: line('M60 27 C52 18 62 10 68 16 C70 22 62 24 60 20', '#7C2D12', 4), mouth: `<ellipse cx="60" cy="78" rx="13" ry="9" fill="#38BDF8" ${s2}/><circle cx="60" cy="78" r="5" fill="#FDE047" ${s2}/>`, more: `<path d="M38 96 Q60 112 82 96 L78 118 H42 Z" fill="#fff" ${s2}/>` }),
  brother: face({ hair: '#5B3A29', shirt: '#22C55E', more: `<path d="M26 46 C28 20 48 14 60 14 C74 14 92 20 94 46 Z" fill="#EF4444" ${S}/><path d="M24 46 H100 C108 46 110 52 104 53 H24 Z" fill="#B91C1C" ${S}/>` }),
  sister: face({ shirt: '#FB923C', back: `<circle cx="14" cy="50" r="13" fill="#5B3A29" ${S}/><circle cx="106" cy="50" r="13" fill="#5B3A29" ${S}/>`, front: fringe('#5B3A29'), more: `<circle cx="25" cy="42" r="5" fill="#F472B6" ${s2}/><circle cx="95" cy="42" r="5" fill="#F472B6" ${s2}/>` }),
  grandma: face({ back: `<circle cx="60" cy="15" r="14" fill="#E5E7EB" ${S}/>`, front: fringe('#E5E7EB'), shirt: '#C084FC', more: `<g fill="#fff" fill-opacity=".35" ${s2}><circle cx="47" cy="60" r="11"/><circle cx="73" cy="60" r="11"/><path d="M58 60 H62"/></g>` }),
  grandpa: face({ shirt: '#A16207', front: `<path d="M25 60 C18 52 22 38 30 38 C32 46 30 54 25 60 Z M95 60 C102 52 98 38 90 38 C88 46 90 54 95 60 Z" fill="#E5E7EB" ${S}/>`, mouth: '', more: `<path d="M34 72 C36 104 84 104 86 72 C76 78 68 72 60 74 C52 72 44 78 34 72 Z" fill="#E5E7EB" ${S}/>${line('M52 82 Q60 88 68 82')}` }),
  hair: face({ back: longHair('#F59E0B'), front: fringe('#F59E0B'), shirt: '#E2E8F0', skin: '#FFF1E0', eyes: '', mouth: '', cheeks: false, more: line('M36 34 Q48 24 60 25 M24 84 Q22 70 26 60 M96 84 Q98 70 94 60', '#FDE68A', 4) }),
};

// ── Bộ phận cơ thể ───────────────────────────────────────────────────────
const bigEye = (x) => `<path d="M${x - 24} 64 Q${x} 34 ${x + 24} 64 Q${x} 88 ${x - 24} 64 Z" fill="#fff" ${S}/><circle cx="${x}" cy="62" r="12" fill="#92400E" ${s2}/><circle cx="${x}" cy="62" r="6" fill="${INK}"/><circle cx="${x + 4}" cy="57" r="3.5" fill="#fff"/>${line(`M${x - 20} 36 Q${x} 22 ${x + 20} 36`, '#5B3A29', 6)}`;
const ear = (x, k) => `<g transform="translate(${x} 60) scale(${k} 1)"><path d="M14 32 C4 44 -8 34 -6 22 C-18 14 -26 -10 -14 -26 C-4 -40 18 -34 18 -14 V22 C18 26 16 30 14 32 Z" fill="${SKIN}" ${S}/>${line('M8 -14 C-2 -24 -14 -10 -8 2 M4 -4 C-4 2 4 10 -2 16', '#C2703D', 3)}</g>`;
const BODY = {
  eyes: bigEye(31) + bigEye(89),
  ears: ear(32, 1) + ear(88, -1),
  nose: `<path d="M52 14 C50 42 44 58 32 74 C24 88 34 100 48 96 C54 104 66 104 72 96 C86 100 96 88 88 74 C76 58 70 42 68 14" fill="${SKIN}" ${S}/><ellipse cx="47" cy="87" rx="6" ry="4" fill="#9A3412"/><ellipse cx="73" cy="87" rx="6" ry="4" fill="#9A3412"/>`,
  mouth: `<path d="M8 50 C26 34 46 28 60 38 C74 28 94 34 112 50 C96 94 24 94 8 50 Z" fill="#F43F5E" ${S}/><path d="M22 52 Q60 46 98 52 C86 78 34 78 22 52 Z" fill="#881337" ${s2}/><path d="M28 52 Q60 47 92 52 L88 60 Q60 56 32 60 Z" fill="#fff"/><path d="M42 72 Q60 60 78 72 Q60 80 42 72 Z" fill="#FB7185"/>`,
  hand: `<path d="M36 70 V32 C36 22 48 22 48 32 V20 C48 10 61 10 61 20 V18 C61 8 74 8 74 20 V30 C74 20 86 20 86 32 V62 L94 54 C102 46 112 54 105 62 L86 92 C80 108 72 112 60 112 C42 112 36 98 36 84 Z" fill="${SKIN}" ${S}/>${line('M48 34 V58 M61 24 V56 M74 32 V58', '#C2703D', 3)}`,
  foot: `<path d="M40 8 V58 C38 76 20 82 14 94 C10 104 16 110 26 110 H92 C104 110 106 96 98 86 C88 74 84 62 84 46 V8 Z" fill="${SKIN}" ${S}/>${line('M24 92 V100 M34 92 V102 M44 94 V103', '#C2703D', 3)}<path d="M36 26 V6 H88 V26 Z" fill="#60A5FA" ${S}/>`,
};

// ── Con vật, đồ ăn, đồ vật ───────────────────────────────────────────────
const THINGS = {
  dog: `<path d="M34 108 C30 84 42 74 60 74 C78 74 90 84 86 108 Z" fill="#D9A066" ${S}/><path d="M84 98 C98 98 104 86 100 76" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M84 98 C98 98 104 86 100 76" fill="none" stroke="#D9A066" stroke-width="6" stroke-linecap="round"/>
    <path d="M28 44 C28 22 44 14 60 14 C76 14 92 22 92 44 C92 66 78 78 60 78 C42 78 28 66 28 44 Z" fill="#E8B77A" ${S}/>
    <path d="M32 24 C16 20 8 40 14 60 C18 70 30 66 32 54 Z M88 24 C104 20 112 40 106 60 C102 70 90 66 88 54 Z" fill="#8B5A2B" ${S}/>
    <ellipse cx="60" cy="60" rx="17" ry="14" fill="#fff" ${s2}/><ellipse cx="60" cy="52" rx="7" ry="5" fill="${INK}"/>${eye(46, 40, 4.5)}${eye(74, 40, 4.5)}<path d="M54 64 H66 V72 C66 80 54 80 54 72 Z" fill="#FB7185" ${s2}/>
    <path d="M42 80 Q60 90 78 80" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="90" r="5" fill="#FACC15" ${s2}/><ellipse cx="46" cy="108" rx="11" ry="6" fill="#fff" ${S}/><ellipse cx="74" cy="108" rx="11" ry="6" fill="#fff" ${S}/>`,
  fish: `<path d="M84 60 L112 34 C108 52 108 68 112 86 Z" fill="#FB923C" ${S}/><path d="M44 32 C54 14 72 18 78 36 Z M50 90 C56 104 70 102 72 88 Z" fill="#FB923C" ${S}/><path d="M8 60 C20 30 64 20 92 60 C64 100 20 90 8 60 Z" fill="#FDBA74" ${S}/><path d="M44 36 Q56 60 44 84 M62 38 Q74 60 62 82" fill="none" stroke="#fff" stroke-width="7"/><path d="M8 60 C20 30 64 20 92 60 C64 100 20 90 8 60 Z" fill="none" ${S}/>${eye(28, 52, 5.5)}${line('M14 68 Q22 74 30 68')}`,
  bird: `<path d="M84 72 L114 60 L108 78 L114 92 L82 86 Z" fill="#0284C7" ${S}/><path d="M22 54 C22 30 42 20 58 26 C72 32 72 46 82 58 C94 74 86 98 60 98 C34 98 22 78 22 54 Z" fill="#38BDF8" ${S}/><path d="M32 72 C36 92 58 96 68 88 C62 74 46 66 32 72 Z" fill="#FEF3C7"/><path d="M54 60 C66 52 84 60 86 74 C74 84 58 78 54 60 Z" fill="#0284C7" ${S}/><path d="M24 46 L6 52 L24 58 Z" fill="#F59E0B" ${S}/>${eye(40, 44, 5)}${line('M50 98 V110 M42 110 H56 M64 98 V110 M58 110 H72', '#F59E0B', 4)}`,
  duck: `<path d="M20 72 C38 82 50 70 58 62 C80 58 98 66 112 58 C112 88 92 104 64 104 C36 104 20 92 20 72 Z" fill="#FDE047" ${S}/><circle cx="42" cy="42" r="26" fill="#FDE047" ${S}/><path d="M24 44 C10 40 2 48 4 54 C14 60 24 58 30 52 Z" fill="#F97316" ${S}/>${eye(38, 36, 4.5)}<path d="M60 74 C74 66 90 72 92 80 C82 92 66 90 60 74 Z" fill="#FACC15" ${S}/><path d="M4 104 Q18 96 32 104 T60 104 T88 104 T116 104" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>`,
  milk: `<path d="M34 40 L46 18 H78 L88 40 V108 H34 Z" fill="#fff" ${S}/><path d="M34 40 H88 M46 18 V8 H78 V18" fill="#38BDF8" ${S}/><rect x="34" y="78" width="54" height="30" fill="#38BDF8" ${S}/><path d="M61 46 C52 58 50 62 50 66 C50 80 72 80 72 66 C72 62 70 58 61 46 Z" fill="#fff" ${s2}/><path d="M42 88 C50 82 54 94 62 90 C70 84 74 96 82 90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  bread: `<path d="M22 50 C6 44 10 18 34 18 H86 C110 18 114 44 98 50 V104 H22 Z" fill="#C97B3A" ${S}/><path d="M30 46 C18 40 22 27 36 27 H84 C98 27 102 40 90 46 V96 H30 Z" fill="#FDE7C0" ${s2}/><g fill="#E8C48A"><circle cx="46" cy="48" r="3"/><circle cx="70" cy="42" r="3"/><circle cx="60" cy="64" r="3"/><circle cx="78" cy="72" r="3"/><circle cx="44" cy="80" r="3"/></g>`,
  cake: `<ellipse cx="60" cy="104" rx="52" ry="8" fill="#E2E8F0" ${S}/><path d="M18 60 V98 C40 108 80 108 102 98 V60 Z" fill="#FBCFE8" ${S}/><path d="M18 60 C18 46 102 46 102 60 C102 76 94 76 90 66 C86 82 74 82 70 68 C66 86 52 86 48 68 C44 82 32 82 30 66 C26 76 18 76 18 60 Z" fill="#fff" ${S}/>${[[40, '#38BDF8'], [60, '#F472B6'], [80, '#4ADE80']].map(([x, c]) => `<rect x="${x - 3.5}" y="30" width="7" height="24" rx="2" fill="${c}" ${s2}/><path d="M${x} 12 C${x + 8} 22 ${x + 5} 28 ${x} 28 C${x - 5} 28 ${x - 8} 22 ${x} 12 Z" fill="#FBBF24" ${s2}/>`).join('')}`,
  ball: `<circle cx="60" cy="60" r="48" fill="#fff" ${S}/><path d="M60 12 C34 28 34 92 60 108 C22 108 12 82 12 60 C12 34 34 12 60 12 Z" fill="#EF4444" ${s2}/><path d="M60 12 C86 28 86 92 60 108 C98 108 108 82 108 60 C108 34 86 12 60 12 Z" fill="#3B82F6" ${s2}/><path d="M60 12 C46 28 46 92 60 108 C74 92 74 28 60 12 Z" fill="#FACC15" ${s2}/><circle cx="60" cy="60" r="48" fill="none" ${S}/>`,
  shoes: [[0, 0], [14, 44]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M10 14 H36 C42 28 58 34 78 36 C92 38 98 48 96 56 H10 Z" fill="#EF4444" ${S}/><path d="M8 54 H98 V62 H8 Z" fill="#fff" ${S}/>${line('M44 24 L38 34 M54 30 L48 40', '#fff', 4)}</g>`).join(''),
  socks: [[4, 6], [44, 14]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M22 6 H52 V58 C52 66 62 70 66 78 C70 92 58 98 48 94 L22 78 C16 74 22 60 22 52 Z" fill="#A78BFA" ${S}/><path d="M22 6 H52 V20 H22 Z" fill="#FDE047" ${S}/><path d="M23 34 H51 M23 48 H51" stroke="#fff" stroke-width="6"/><path d="M22 6 H52 V58 C52 66 62 70 66 78 C70 92 58 98 48 94 L22 78 C16 74 22 60 22 52 Z" fill="none" ${S}/></g>`).join(''),
  dress: `<path d="M44 10 L40 48 L10 106 C40 116 80 116 110 106 L80 48 L76 10 C70 26 50 26 44 10 Z" fill="#F472B6" ${S}/><path d="M39 46 Q60 54 81 46 L83 56 Q60 64 37 56 Z" fill="#FDE047" ${S}/><g fill="#fff"><circle cx="40" cy="84" r="5"/><circle cx="60" cy="76" r="5"/><circle cx="80" cy="84" r="5"/><circle cx="52" cy="98" r="5"/><circle cx="72" cy="98" r="5"/></g>`,
  bed: `<path d="M8 24 V106 M112 60 V106" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M8 24 V106 M112 60 V106" stroke="#B45309" stroke-width="4" stroke-linecap="round"/><rect x="8" y="76" width="104" height="18" fill="#D97706" ${S}/><path d="M12 76 V62 H108 V76 Z" fill="#fff" ${S}/><rect x="14" y="44" width="32" height="20" rx="9" fill="#FEF9C3" ${S}/><path d="M42 76 V56 C60 48 90 50 110 58 V84 H42 Z" fill="#60A5FA" ${S}/><path d="M42 62 C62 54 90 56 110 64" fill="none" stroke="#fff" stroke-width="5"/>`,
  chair: `<path d="M32 10 H88 V60 H32 Z" fill="#FDBA74" ${S}/><path d="M46 20 V52 M60 20 V52 M74 20 V52" stroke="#C2410C" stroke-width="5" stroke-linecap="round"/><path d="M34 70 V110 M86 70 V110" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M34 70 V110 M86 70 V110" stroke="#EA580C" stroke-width="5" stroke-linecap="round"/><rect x="24" y="58" width="72" height="16" rx="5" fill="#EA580C" ${S}/>`,
  table: `<path d="M22 54 V108 M98 54 V108" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M22 54 V108 M98 54 V108" stroke="#A16207" stroke-width="6" stroke-linecap="round"/><rect x="6" y="42" width="108" height="16" rx="5" fill="#D9A066" ${S}/><path d="M52 40 L48 22 H72 L68 40 Z" fill="#38BDF8" ${S}/><path d="M60 22 V10" stroke="#16A34A" stroke-width="4"/><circle cx="60" cy="10" r="7" fill="#F472B6" ${s2}/>`,
  door: `<rect x="24" y="6" width="72" height="106" rx="3" fill="#92400E" ${S}/><rect x="32" y="14" width="56" height="98" fill="#F59E0B" ${S}/><rect x="42" y="24" width="36" height="28" rx="2" fill="#FCD34D" ${s2}/><rect x="42" y="64" width="36" height="36" rx="2" fill="#FCD34D" ${s2}/><circle cx="80" cy="62" r="5" fill="#fff" ${s2}/><path d="M14 113 H106" ${S}/>`,
  pencilLong: `<g transform="rotate(-45 60 60)"><rect x="4" y="50" width="84" height="20" fill="#FACC15" ${S}/><path d="M88 50 L116 60 L88 70 Z" fill="#FDE7C0" ${S}/><path d="M107 56.800 L116 60 L107 63.200 Z" fill="${INK}"/><rect x="-8" y="50" width="13" height="20" rx="4" fill="#F472B6" ${S}/><path d="M5 60 H88" stroke="#CA8A04" stroke-width="2.5"/></g>`,
  pencilShort: `<g transform="rotate(-45 60 60)"><rect x="46" y="50" width="16" height="20" fill="#FACC15" ${S}/><path d="M62 50 L88 60 L62 70 Z" fill="#FDE7C0" ${S}/><path d="M80 57 L88 60 L80 63 Z" fill="${INK}"/><rect x="34" y="50" width="13" height="20" rx="4" fill="#F472B6" ${S}/></g>`,
  hot: `${line('M40 42 C32 32 48 26 40 12 M60 42 C52 32 68 26 60 12 M80 42 C72 32 88 26 80 12', '#F87171', 5)}<path d="M10 58 H110 C108 88 90 106 60 106 C30 106 12 88 10 58 Z" fill="#EF4444" ${S}/><ellipse cx="60" cy="58" rx="50" ry="10" fill="#FDBA74" ${S}/><path d="M36 58 a6 3 0 1 0 .1 0 M64 61 a6 3 0 1 0 .1 0 M84 57 a5 3 0 1 0 .1 0" fill="#4ADE80"/><path d="M38 106 H82 V112 H38 Z" fill="#B91C1C" ${s2}/>`,
  cold: `<path d="M20 42 L60 22 L100 42 V88 L60 110 L20 88 Z" fill="#BAE6FD" ${S}/><path d="M20 42 L60 62 L100 42 L60 22 Z" fill="#F0F9FF" ${S}/><path d="M60 62 V110" ${S}/><path d="M30 58 V74 M72 74 L88 66" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${line('M14 14 V30 M6 22 H22 M8 16 L20 28 M20 16 L8 28 M106 6 V22 M98 14 H114 M100 8 L112 20 M112 8 L100 20', '#0EA5E9', 3)}`,
  big: '',
  small: '',
};
THINGS.big = THINGS.ball;
THINGS.small = `<g transform="translate(44 76) scale(.27)">${THINGS.ball}</g>`;

// ── Thời tiết: khung cảnh nhỏ ────────────────────────────────────────────
const sky = (c, g, inner) => `<rect x="3" y="3" width="114" height="114" rx="16" fill="${c}"/><path d="M3 90 Q36 78 66 88 T117 86 V101 Q117 117 101 117 H19 Q3 117 3 101 Z" fill="${g}"/>${inner}<rect x="3" y="3" width="114" height="114" rx="16" fill="none" ${S}/>`;
const cloud = (x, y, k, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 14 C-46 14 -44 -8 -28 -6 C-26 -26 4 -28 8 -12 C24 -20 38 -4 30 6 C36 12 30 16 24 14 Z" fill="${c}" ${S}/></g>`;
const WEATHER = {
  sunny: sky('#7DD3FC', '#4ADE80', `${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M${60 + 31 * Math.cos(a)} ${48 + 31 * Math.sin(a)} L${60 + 41 * Math.cos(a)} ${48 + 41 * Math.sin(a)}" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>`; }).join('')}<circle cx="60" cy="48" r="25" fill="#FDE047" ${S}/>${eye(51, 45)}${eye(69, 45)}${line('M50 54 Q60 63 70 54')}`),
  rainy: sky('#94A3B8', '#65A30D', `${cloud(62, 34, 1.25, '#CBD5E1')}${line('M30 60 L25 74 M48 60 L43 74 M66 60 L61 74 M84 60 L79 74 M40 80 L35 94 M58 80 L53 94 M76 80 L71 94 M94 78 L89 92', '#1D4ED8', 5)}`),
  cloudy: sky('#CBD5E1', '#84CC16', `${cloud(42, 36, 0.95)}${cloud(80, 54, 1, '#E2E8F0')}${cloud(38, 74, 0.7)}`),
  windy: sky('#BAE6FD', '#4ADE80', `<path d="M84 104 C86 84 84 74 74 62" fill="none" stroke="#78350F" stroke-width="7" stroke-linecap="round"/><path d="M78 72 C54 78 26 66 22 48 C34 50 40 46 48 38 C62 34 86 44 78 72 Z" fill="#22C55E" ${S}/>${line('M112 28 H54 C42 28 42 12 54 14 M112 42 H88 M112 56 H96', '#fff', 5)}<ellipse cx="18" cy="72" rx="6" ry="3.500" fill="#22C55E" ${s2}/><ellipse cx="30" cy="86" rx="6" ry="3.500" fill="#22C55E" transform="rotate(25 30 86)" ${s2}/>`),
  snowy: sky('#93C5FD', '#fff', `<circle cx="60" cy="88" r="21" fill="#fff" ${S}/><circle cx="60" cy="56" r="16" fill="#fff" ${S}/>${eye(54, 53, 2.6)}${eye(66, 53, 2.6)}<path d="M60 57 L74 61 L60 62 Z" fill="#F97316" ${s2}/><rect x="48" y="24" width="24" height="17" fill="${INK}"/><path d="M42 42 H78" ${S}/><path d="M46 70 Q60 78 74 70" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/><g fill="#fff"><circle cx="20" cy="24" r="4.5"/><circle cx="34" cy="48" r="4"/><circle cx="16" cy="66" r="4.500"/><circle cx="98" cy="24" r="4.5"/><circle cx="88" cy="48" r="4"/><circle cx="104" cy="68" r="4.5"/></g>`),
};

// ── Trong, trên, dưới: thùng gỗ có chân, mèo ở một chỗ ───────────────────
export const catPic = (x = 60, y = 60, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 -8 L-20 -30 L-6 -20 H6 L20 -30 L22 -8 C26 14 12 22 0 22 C-12 22 -26 14 -22 -8 Z" fill="#FB923C" ${S}/>${eye(-9, -2, 4)}${eye(9, -2, 4)}<path d="M-3 6 H3 L0 9 Z" fill="#F43F5E" ${s2}/>${line('M-6 12 Q-3 15 0 11 Q3 15 6 12', INK, 2.5)}${line('M-28 4 H-17 M-28 11 L-17 9 M28 4 H17 M28 11 L17 9', INK, 2)}</g>`;
const CRATE = `<path d="M22 76 V114 M98 76 V114" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M22 76 V114 M98 76 V114" stroke="#A16207" stroke-width="4" stroke-linecap="round"/><rect x="12" y="36" width="96" height="44" rx="4" fill="#D9A066" ${S}/><rect x="22" y="44" width="76" height="30" rx="2" fill="#7C4A1E" ${s2}/>`;
/** Chỗ của mèo (toạ độ khung 120) ở ba vị trí. */
export const SPOTS = { on: [60, 20, 0.72], in: [60, 61, 0.62], under: [60, 100, 0.68] };
export const cratePic = (at) => svg(CRATE + (at ? catPic(...SPOTS[at]) : ''));

// ── Bạn Thỏ ──────────────────────────────────────────────────────────────
const bunny = (inner, view = '-16 -52 232 264') => `<svg class="bn" viewBox="${view}" aria-hidden="true">${inner}</svg>`;
const b4 = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const move = (cls, opts, more = '') => bunny(`<g class="${cls}">${bunnyBody(opts)}</g>${more}`);
const zzz = '<g fill="#6366F1" font-weight="900" style="font-family:var(--pk-font)"><text x="150" y="20" font-size="46">z</text><text x="180" y="-14" font-size="34">z</text></g>';
const blanket = `<path d="M10 204 V150 C40 128 160 128 190 150 V204 Z" fill="#818CF8" ${b4}/><path d="M10 160 C50 138 150 138 190 160" fill="none" stroke="#fff" stroke-width="9"/>`;
const BUNNY = {
  hello: move('bn-bob', { arms: 'pointUp', eyes: 'happy', mouth: 'open' }, `<path d="M174 58 q12 8 12 22 M184 44 q18 12 18 34" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>`),
  goodbye: bunny(`<rect x="-6" y="-6" width="212" height="180" rx="26" fill="#FACC15" ${b4}/><rect x="14" y="14" width="172" height="96" rx="12" fill="#BAE6FD" ${b4}/><clipPath id="en8-bus"><rect x="14" y="-60" width="172" height="169"/></clipPath><g clip-path="url(#en8-bus)"><g transform="translate(26 24) scale(.74)">${bunnyBody({ arms: 'pointUp', eyes: 'happy', mouth: 'smile' })}</g></g><path d="M-6 126 H206" stroke="#B45309" stroke-width="8"/><circle cx="46" cy="176" r="25" fill="${INK}"/><circle cx="46" cy="176" r="10" fill="#E5E7EB"/><circle cx="154" cy="176" r="25" fill="${INK}"/><circle cx="154" cy="176" r="10" fill="#E5E7EB"/><circle cx="194" cy="146" r="8" fill="#FEF3C7" ${b4}/>`),
  morning: bunny(`<rect x="-10" y="-46" width="220" height="250" rx="26" fill="#FEF3C7"/><g stroke="#F59E0B" stroke-width="9" stroke-linecap="round"><path d="M100 -40 V-26 M20 -14 L32 -4 M180 -14 L168 -4 M-2 50 H14 M202 50 H186"/></g><circle cx="100" cy="64" r="86" fill="#FDE047"/><g class="bn-bob">${bunnyBody({ arms: 'up', eyes: 'happy', mouth: 'open' })}</g>`),
  night: bunny(`<rect x="-10" y="-46" width="220" height="254" rx="26" fill="#312E81"/><path d="M26 -34 a30 30 0 1 0 26 44 a25 25 0 0 1 -26 -44 Z" fill="#FDE047"/><g fill="#FEF9C3"><circle cx="180" cy="-22" r="5"/><circle cx="192" cy="60" r="4"/><circle cx="6" cy="70" r="4"/><circle cx="100" cy="-38" r="4"/></g>${bunnyBody({ eyes: 'sleep', mouth: 'flat' })}${blanket}`),
  jump: bunny(`<ellipse cx="100" cy="206" rx="40" ry="6" fill="#00000030"/><g class="bn-jump"><g transform="translate(18 -24) scale(.82)">${bunnyBody({ arms: 'up', eyes: 'happy', mouth: 'open' })}</g></g><path d="M66 158 V190 M100 164 V196 M134 158 V190" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>`),
  clap: move('bn-bob', { arms: 'clap', eyes: 'happy', mouth: 'open' }, '<path d="M26 130 L6 120 M24 150 H2 M174 130 L194 120 M176 150 H198" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>'),
  dance: bunny(`<g class="bn-sway"><g transform="rotate(12 100 190)">${bunnyBody({ arms: 'raise', eyes: 'happy', mouth: 'smile' })}<path d="M64 144 L42 172 Q100 190 158 172 L136 144 Q100 158 64 144 Z" fill="#F472B6" ${b4}/></g></g>${bunnyNote(14, 40, '#B892FF')}${bunnyNote(6, 120, '#4CC9F0')}`),
  sing: move('bn-bob', { arms: 'down', eyes: 'happy', mouth: 'open', front: `<path d="M112 116 L136 158" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><circle cx="110" cy="114" r="13" fill="#94A3B8" ${b4}/><circle cx="136" cy="152" r="11" fill="#fff" ${b4}/>` }, bunnyNote(184, 20, '#F472B6') + bunnyNote(10, 30, '#4CC9F0') + bunnyNote(186, 100, '#7BD389')),
  eat: move('bn-bob', { arms: 'down', eyes: 'happy', mouth: 'open', front: `<g transform="translate(108 104) rotate(35)"><path d="M0 0 C20 -16 62 -12 66 4 C62 20 20 18 0 0 Z" fill="#FB923C" ${b4}/><path d="M64 4 L92 -10 M66 5 L96 6 M64 6 L88 20" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/></g><circle cx="136" cy="134" r="11" fill="#fff" ${b4}/>` }),
  drink: move('bn-bob', { arms: 'down', eyes: 'round', mouth: 'smile', front: `<path d="M106 102 L122 122 V140" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 126 H156 L148 190 H100 Z" fill="#FDBA74" ${b4}/><path d="M92 126 H156 L154 140 H94 Z" fill="#FFF7ED" ${b4}/><circle cx="94" cy="160" r="11" fill="#fff" ${b4}/><circle cx="154" cy="160" r="11" fill="#fff" ${b4}/>` }),
  sleep: bunny(`<rect x="-4" y="30" width="208" height="104" rx="34" fill="#FEF9C3" ${b4}/>${bunnyBody({ eyes: 'sleep', mouth: 'flat' })}${blanket}${zzz}`),
  read: move('', { arms: 'down', eyes: 'happy', mouth: 'smile', front: `<path d="M100 140 C76 124 46 124 26 134 V188 C46 178 76 178 100 194 C124 178 154 178 174 188 V134 C154 124 124 124 100 140 Z" fill="#38BDF8" ${b4}/><path d="M100 140 V194" stroke="${INK}" stroke-width="5"/><path d="M42 148 Q66 142 86 154 M42 164 Q66 158 86 170 M158 148 Q134 142 114 154 M158 164 Q134 158 114 170" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="166" r="11" fill="#fff" ${b4}/><circle cx="170" cy="166" r="11" fill="#fff" ${b4}/>` }),
};

export const SPEAKER = svg(`<path d="M12 44 H34 L62 20 V100 L34 76 H12 Z" fill="#FACC15" ${S}/>${line('M76 42 Q88 60 76 78 M90 30 Q110 60 90 90', '#0EA5E9', 8)}`);

const wrap = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, svg(v)]));
export const EN_ART = { ...wrap(SHAPE), ...wrap(PEOPLE), ...wrap(BODY), ...wrap(THINGS), ...wrap(WEATHER), ...BUNNY, in: cratePic('in'), on: cratePic('on'), under: cratePic('under') };
