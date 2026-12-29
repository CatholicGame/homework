/** Hình vẽ của 🧊 Tập xoay Rubik: bạn Khối Vuông, biểu tượng các phép xoay, hình hai cách nhập khối. */
import { SOLVED, COLORS, apply } from './cube.js';
import { CELLS } from './scan.js';
import { cubePic } from './pics.js';

const LINE = '#64748B';

/** Bạn Khối Vuông: khối lập phương nhỏ có mặt cười, cùng kiểu ô bo góc với khối trong bài. */
export const buddy = () => {
  // Mỗi mặt là hình vuông 3 × 3 vẽ phẳng rồi nghiêng bằng ma trận.
  const side = (m, c, shade) => `<g transform="matrix(${m})"><rect x="-.05" y="-.05" width="3.1" height="3.1" rx=".3" fill="#0B0F1A"/>${shade ? `<rect x=".1" y=".1" width="2.8" height="2.8" rx=".3" fill="${c}"/>` : [0, 1, 2].flatMap((v) => [0, 1, 2].map((u) => `<rect x="${u + 0.08}" y="${v + 0.08}" width=".84" height=".84" rx=".18" fill="${c}"/>`)).join('')}</g>`;
  const eye = (x) => `<ellipse cx="${x}" cy="1.2" rx=".27" ry=".36" fill="#fff"/><circle cx="${x + 0.05}" cy="1.24" r=".17" fill="#0B0F1A"/><circle cx="${x + 0.11}" cy="1.15" r=".06" fill="#fff"/>`;
  return `<svg viewBox="4 4 92 94" aria-hidden="true">${side('14 7 -14 7 50 7', COLORS.U.hex)}${side('14 -7 0 14.7 50 49', COLORS.R.hex)}
    ${side('14 7 0 14.7 8 28', COLORS.F.hex, true)}<g transform="matrix(14 7 0 14.7 8 28)">${eye(0.95)}${eye(2.05)}<path d="M.95 1.98 Q1.5 2.55 2.05 1.98" fill="none" stroke="#fff" stroke-width=".2" stroke-linecap="round"/></g></svg>`;
};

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

/** Hình hai cách nhập khối thật: màn camera đang ngắm một mặt, hoặc khối đang tô dở cạnh bảng màu. Vẽ trên nền sân khấu tối. */
const mixed = apply(SOLVED, "R U F' L D R' U B");
export function pickArt(kind) {
  const hex = (c) => COLORS[c].hex;
  const face = (f, x, y, s, on = true) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.07}" fill="${on ? '#0B0F1A' : '#A9B6C2'}"/>${CELLS[f].map((i, k) => `<rect x="${x + s * (0.045 + (k % 3) * 0.31)}" y="${y + s * (0.045 + Math.floor(k / 3) * 0.31)}" width="${s * 0.29}" height="${s * 0.29}" rx="${s * 0.05}" fill="${on ? hex(mixed[i]) : '#D3DBE3'}"/>`).join('')}`;
  if (kind === 'camera') {
    // Khung máy cầm ngang: khung ngắm bên trái, sáu mặt đã chụp và chưa chụp bên phải.
    return `<svg viewBox="0 0 320 200" aria-hidden="true"><rect x="18" y="14" width="284" height="172" rx="20" fill="#0B0F1A" stroke="#5B6B78" stroke-width="2"/><rect x="28" y="24" width="264" height="152" rx="11" fill="#E9EEF4"/>
      <path d="M39 24 H196 V176 H39 A11 11 0 0 1 28 165 V35 A11 11 0 0 1 39 24Z" fill="#B9C6D2"/>${face('F', 65, 53, 94)}
      <path d="M48 62 V44 A8 8 0 0 1 56 36 H74 M150 36 H168 A8 8 0 0 1 176 44 V62 M176 138 V156 A8 8 0 0 1 168 164 H150 M74 164 H56 A8 8 0 0 1 48 156 V138" fill="none" stroke="#FFD21F" stroke-width="6" stroke-linecap="round"/>
      ${['F', 'R', 'B', 'L', 'U', 'D'].map((f, k) => face(f, 211 + (k % 2) * 36, 37 + Math.floor(k / 2) * 34, 29, k < 3)).join('')}
      <circle cx="243.5" cy="156" r="12" fill="#FFD21F"/><circle cx="243.5" cy="156" r="16" fill="none" stroke="#FFD21F" stroke-width="2.5"/></svg>`;
  }
  const todo = [...mixed].map((c, i) => (CELLS.F.indexOf(i) > 4 || CELLS.R.includes(i) && i !== CELLS.R[4] ? '.' : c)).join('');
  return `<svg viewBox="0 0 320 200" aria-hidden="true"><svg x="34" y="6" width="176" height="188" viewBox="12 9 96 102">${cubePic(todo).replace(/<svg[^>]*>|<\/svg>/g, '')}</svg>
    <rect x="232" y="17" width="54" height="166" rx="13" fill="#0B0F1A" stroke="#5B6B78" stroke-width="2"/>${['U', 'R', 'F', 'D', 'L', 'B'].map((c, k) => `<rect x="248" y="${26.5 + k * 26}" width="22" height="17" rx="5" fill="${hex(c)}"/>`).join('')}
    <rect x="243.5" y="126" width="31" height="26" rx="8" fill="none" stroke="#FFD21F" stroke-width="3"/></svg>`;
}
