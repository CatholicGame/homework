/**
 * Hình minh họa 11 bài và 8 chặng: khối Rubik vẽ từ trạng thái thật, ô nào bài đó dạy thì sáng màu, còn lại xám.
 * Luôn nhìn từ trên xuống, vàng ở trên. Bài làm ở đáy (chữ thập trắng, góc trắng) có thêm mặt đáy tách ra phía dưới.
 */
import { SOLVED, STICKERS, COLORS, NORMALS, apply } from './cube.js';

const DIM = '#667482', BLANK = '#CBD5E1', EDGE = '#0B0F1A';
const edge = (p) => p.filter(Boolean).length === 2, core = (p) => p.filter(Boolean).length === 1;
const low = ({ p }) => p[1] < 1 || core(p);
const T = "R' D' R D", twisted = apply(SOLVED, `${T} ${T} U ${T} ${T} ${T} ${T} U'`); // hai góc trên đúng chỗ, chưa đúng chiều

/** state, lit: ô sáng, below: vẽ thêm mặt đáy tách xuống dưới, turn: [mặt, độ] lớp đang xoay dở, arrows: [các điểm 3D] */
const SPEC = {
  parts: { lit: ({ p }) => core(p) || p.join() === '0,1,1' || p.join() === '1,-1,1' },
  turns: { turn: ['R', 28], arrows: [[[1, -1.2, 1.6], [1, 0, 1.6], [1, 1.1, 1.6]]] },
  magic: { state: apply(SOLVED, "R U R'"), turn: ['U', 28], arrows: [[[1.1, 1.6, 1.0], [0, 1.6, 1.25], [-1.1, 1.6, 1.0]]] },
  daisy: { state: apply(SOLVED, 'F2 R2 B2 L2'), lit: ({ p, f }) => core(p) || (f === 'U' && edge(p)) },
  cross: { below: true, lit: ({ p }) => core(p) || (p[1] === -1 && edge(p)) },
  corners: { below: true, lit: ({ p }) => core(p) || p[1] === -1 },
  middle: { lit: low, arrows: [[[0, 1, 1.6], [0.15, 0.15, 1.6], [0.95, 0, 1.6]]] },
  ycross: { lit: ({ p, f }) => low({ p }) || (f === 'U' && edge(p)) },
  edges: { lit: ({ p }) => low({ p }) || edge(p), arrows: [[[0.3, 1.6, 1.15], [0.95, 1.6, 0.95], [1.15, 1.6, 0.3]], [[0.75, 1.6, -0.2], [0.1, 1.6, 0.1], [-0.2, 1.6, 0.75]]] },
  place: { state: twisted, arrows: [[[1, 1.6, 0.75], [1.05, 1.6, 0], [1, 1.6, -0.75]], [[0.75, 1.6, -1], [0, 1.6, -1.05], [-0.75, 1.6, -1]], [[-0.8, 1.6, -0.6], [0, 1.6, 0], [0.7, 1.6, 0.8]]] },
  twist: { state: twisted, lit: ({ p }) => p.join() === '1,1,1' || p[1] < 1 || !p[0] || !p[2], arrows: [[[0.35, 1.6, 0.9], [0.9, 1.6, 0.35], [1.6, 1.35, 0.3], [1.6, 0.4, 0.75]]] },
  full: {},
  own: { state: apply(SOLVED, "R U F' L D R' U B"), frame: true },
};

const n1 = (v) => Math.round(v * 10) / 10;
const cache = {};
/** SVG của một bài hoặc chặng; '' nếu không có hình. */
export const pic = (id) => (SPEC[id] ? (cache[id] ||= draw(SPEC[id])) : '');
/** SVG của một khối bất kì; ô chưa tô ('.') màu xám nhạt. */
export const cubePic = (state) => draw({ state });
function draw(o) {
  const s = o.state || SOLVED;
  const view = ([x, y, z]) => [60 + (x - z) * 14.6, 60 + (x + z) * 7.6 - y * 16.4];
  const axis = o.turn && NORMALS[o.turn[0]].findIndex(Boolean), a = o.turn ? (-o.turn[1] * Math.PI) / 180 : 0;
  const moving = (p) => o.turn && p[axis] === 1;
  const spin = (v) => { const w = [...v], i = (axis + 1) % 3, j = (axis + 2) % 3; w[i] = v[i] * Math.cos(a) - v[j] * Math.sin(a); w[j] = v[i] * Math.sin(a) + v[j] * Math.cos(a); return w; };
  const seen = ([x, y, z]) => x + y + z > 0.02;
  /** Tứ giác bo góc r (0..0.5) từ bốn đỉnh 3D. */
  const quad = (pts, r) => { const q = pts.map(view), mix = (u, v, t) => `${n1(u[0] + (v[0] - u[0]) * t)} ${n1(u[1] + (v[1] - u[1]) * t)}`; return `${q.map((c, i) => `${i ? 'L' : 'M'}${mix(c, q[(i + 3) % 4], r)} Q${n1(c[0])} ${n1(c[1])} ${mix(c, q[(i + 1) % 4], r)}`).join('')}Z`; };
  const block = (on, from, to) => { // một khối hộp: thân đen rồi tới các ô màu
    const put = on ? spin : (v) => v;
    let g = '';
    for (const [f, n] of Object.entries(NORMALS)) {
      if (!seen(put(n))) continue;
      const k = n.findIndex(Boolean), i = (k + 1) % 3, j = (k + 2) % 3, c = n[k] > 0 ? to[k] : from[k];
      const at = (u, v, w = c) => { const e = [0, 0, 0]; e[k] = w; e[i] = u; e[j] = v; return put(e); };
      g += `<path d="${quad([at(from[i], from[j]), at(to[i], from[j]), at(to[i], to[j]), at(from[i], to[j])], 0.03)}" fill="${EDGE}" stroke="${EDGE}" stroke-width="2.4" stroke-linejoin="round"/>`;
      if (Math.abs(c) < 1.5) continue; // mặt cắt giữa hai lớp
      STICKERS.forEach((t, x) => {
        if (t.f !== f || !!moving(t.p) !== on) return;
        const u = t.p[i], v = t.p[j], h = 0.43;
        const d = quad([at(u - h, v - h), at(u + h, v - h), at(u + h, v + h), at(u - h, v + h)], 0.18), lit = !o.lit || o.lit(t);
        g += `<path d="${d}" fill="${lit ? COLORS[s[x]]?.hex || BLANK : DIM}"/>${f === 'R' ? `<path d="${d}" fill="#000" opacity=".14"/>` : ''}`;
      });
    }
    return g;
  };
  const cut = [1.5, 1.5, 1.5], start = [-1.5, -1.5, -1.5];
  if (o.turn) { cut[axis] = 0.5; start[axis] = 0.5; }
  const body = block(false, [-1.5, -1.5, -1.5], cut) + (o.turn ? block(true, start, [1.5, 1.5, 1.5]) : '');
  let floor = ''; // mặt đáy tách ra, hai đường gióng từ khối xuống
  if (o.below) {
    const y = -4.3, flat = (x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
    floor = [[-1.5, 1.5], [1.5, -1.5]].map(([x, z]) => { const [u, v] = view([x, -1.5, z]), w = view([x, y, z])[1]; return `<path d="M${n1(u)} ${n1(v + 3)} V${n1(w - 3)}" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3" opacity=".6"/>`; }).join('')
      + `<path d="${quad(flat(-1.5, 1.5, -1.5, 1.5), 0.03)}" fill="${EDGE}" stroke="${EDGE}" stroke-width="2.4"/>`
      + STICKERS.map((t, x) => (t.f === 'D' ? `<path d="${quad(flat(t.p[0] - 0.43, t.p[0] + 0.43, t.p[2] - 0.43, t.p[2] + 0.43), 0.18)}" fill="${o.lit(t) ? COLORS[s[x]].hex : DIM}"/>` : '')).join('');
  }
  const box = o.frame ? '0 0 120 120' : o.below ? '12 10 96 148' : o.turn ? '10 4 106 108' : '12 9 96 102';
  const arrows = (o.arrows || []).map((pts) => {
    const q = pts.map(view), e = q.at(-1), b = q.at(-2), l = Math.hypot(e[0] - b[0], e[1] - b[1]), x = (e[0] - b[0]) / l, y = (e[1] - b[1]) / l;
    const line = q.length === 3 ? `M${q[0].map(n1).join(' ')} Q${[0, 1].map((k) => n1(2 * q[1][k] - (q[0][k] + e[k]) / 2)).join(' ')} ${e.map(n1).join(' ')}` : `M${q[0].map(n1).join(' ')} C${q[1].map(n1).join(' ')} ${q[2].map(n1).join(' ')} ${e.map(n1).join(' ')}`;
    const head = `M${n1(e[0] + x * 6)} ${n1(e[1] + y * 6)} L${n1(e[0] - y * 5.4 - x * 2)} ${n1(e[1] + x * 5.4 - y * 2)} L${n1(e[0] + y * 5.4 - x * 2)} ${n1(e[1] - x * 5.4 - y * 2)}Z`;
    return ['#fff', '#BE123C'].map((c, k) => `<path d="${line}" fill="none" stroke="${c}" stroke-width="${k ? 3.4 : 7}" stroke-linecap="round"/><path d="${head}" fill="${c}" stroke="${c}" stroke-width="${k ? 0.6 : 4.2}" stroke-linejoin="round"/>`);
  });
  const frame = o.frame ? '<path d="M6 24 V6 H24 M96 6 H114 V24 M114 96 V114 H96 M24 114 H6 V96" fill="none" stroke="#FFD21F" stroke-width="4"/>' : '';
  return `<svg class="rb-pic" viewBox="${box}" aria-hidden="true">${floor}${body}${arrows.map((x) => x[0]).join('')}${arrows.map((x) => x[1]).join('')}${frame}</svg>`;
}
