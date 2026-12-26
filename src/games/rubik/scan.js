/**
 * 📷 Từ màu chụp được của 6 mặt ra khối 54 ô (không phụ thuộc giao diện, kiểm trong scripts/check-rubik.mjs).
 * Không so với bảng màu cố định: màu trong ảnh đổi theo đèn và camera. Sáu ô tâm của chính khối đó làm mốc,
 * 48 ô còn lại chia đều mỗi màu 8 ô sao cho tổng độ lệch nhỏ nhất, rồi lấy mốc lại từ cả nhóm và chia tiếp.
 * Khối ra không hợp lệ thì thử: đổi chỗ hai ô khó phân biệt (đỏ và cam), hoặc xoay mặt bị chụp nghiêng.
 */
import { FACES, NORMALS, at } from './cube.js';
import { validate } from './validate.js';

/** Mặt nhìn thẳng: ô (hàng r, cột c) nằm ở đâu, và bốn mặt kề [trên, phải, dưới, trái]. */
export const VIEW = {
  F: [(r, c) => [c - 1, 1 - r, 1], 'URDL'], R: [(r, c) => [1, 1 - r, 1 - c], 'UBDF'], B: [(r, c) => [1 - c, 1 - r, -1], 'ULDR'],
  L: [(r, c) => [-1, 1 - r, c - 1], 'UFDB'], U: [(r, c) => [c - 1, 1, r - 1], 'BRFL'], D: [(r, c) => [c - 1, -1, 1 - r], 'FRBL'],
};
export const ORDER = ['F', 'R', 'B', 'L', 'U', 'D'];
/** 9 số ô của mỗi mặt, từng hàng từ trên xuống. */
export const CELLS = Object.fromEntries(ORDER.map((f) => [f, [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => at(...VIEW[f][0](r, c), f)))]));
export const CENTER = Object.fromEntries(FACES.map((f) => [f, at(...NORMALS[f], f)]));

// ── màu ──
const lin = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
const cube = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
export function lab([r, g, b]) {
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const x = cube((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.9505), y = cube(0.2126 * R + 0.7152 * G + 0.0722 * B), z = cube((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
/** Độ sáng chỉ tính một phần: cùng một màu nhưng mặt này chụp tối hơn mặt kia. */
export const dist = (p, q) => Math.hypot((p[0] - q[0]) * 0.4, p[1] - q[1], p[2] - q[2]);
export const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const middle = (list) => [0, 1, 2].map((k) => median(list.map((v) => v[k])));
/** Màu thường gặp trên khối thật khi chụp trong nhà. */
export const USUAL = Object.fromEntries(Object.entries({ U: [215, 200, 50], D: [205, 205, 205], F: [30, 150, 70], B: [30, 75, 170], R: [235, 110, 40], L: [180, 35, 40] }).map(([c, v]) => [c, lab(v)]));

/** Đoán nhanh màu một ô để hiện chấm trên camera. */
export const guess = (rgb) => { const p = lab(rgb); return FACES.reduce((a, c) => (dist(p, USUAL[c]) < dist(p, USUAL[a]) ? c : a), 'U'); };
/** Hai lần chụp là cùng một mặt? */
export const sameShot = (a, b) => a.every((v, i) => dist(lab(v), lab(b[i])) < 9);

/** Cả 9 ô cùng một màu: thường là khung đang nhìn bức tường hay mặt bàn. */
export const plain = (shot) => shot.every((v) => dist(lab(v), lab(shot[4])) < 6);

/** Ghép cặp tổng chi phí nhỏ nhất (Hungary). cost[i][j], vuông; trả về cột của từng hàng. */
function assign(cost) {
  const n = cost.length, u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), p = Array(n + 1).fill(0), way = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    p[0] = i;
    let j0 = 0;
    const min = Array(n + 1).fill(Infinity), used = Array(n + 1).fill(false);
    do {
      used[j0] = true;
      const i0 = p[j0];
      let delta = Infinity, j1 = 0;
      for (let j = 1; j <= n; j++) if (!used[j]) {
        const c = cost[i0 - 1][j - 1] - u[i0] - v[j];
        if (c < min[j]) { min[j] = c; way[j] = j0; }
        if (min[j] < delta) { delta = min[j]; j1 = j; }
      }
      for (let j = 0; j <= n; j++) if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else min[j] -= delta;
      j0 = j1;
    } while (p[j0]);
    do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
  }
  const out = [];
  for (let j = 1; j <= n; j++) out[p[j] - 1] = j - 1;
  return out;
}

const turned = (list, k) => { let a = list; for (let n = 0; n < k; n++) a = a.map((_, i) => a[(2 - (i % 3)) * 3 + Math.floor(i / 3)]); return a; };
const RL = { R: 'L', L: 'R' };

/**
 * shots: { F: 9 màu [r, g, b], … } đủ 6 mặt, từng hàng từ trên xuống.
 * Trả về { state, ok, doubt }: doubt = các ô app phải đoán lại, cho bé so kĩ.
 */
export function resolve(shots) {
  // Tâm nào màu gì: chụp sai thứ tự vẫn nhận ra, nhưng nghiêng về thứ tự đã dặn (tâm hay có in chữ).
  const labs = ORDER.map((f) => shots[f].map(lab));
  const colorOf = assign(labs.map((face, i) => ORDER.map((c) => dist(face[4], USUAL[c]) + (c === ORDER[i] ? 0 : 12)))).map((j) => ORDER[j]);
  const items = labs.flatMap((face, s) => face.flatMap((p, i) => (i === 4 ? [] : [{ s, i, p }])));
  let ref = ORDER.map((c) => labs[colorOf.indexOf(c)][4]), cost, label;
  for (let n = 0; n < 6; n++) {
    cost = items.map(({ p }) => ref.map((q) => dist(p, q)));
    const next = assign(cost.map((row) => Array.from({ length: 48 }, (_, j) => row[j >> 3] ** 2))).map((j) => j >> 3);
    const same = label && next.every((x, k) => x === label[k]);
    label = next;
    if (same) break;
    ref = ORDER.map((c, j) => middle([labs[colorOf.indexOf(c)][4], ...items.filter((_, k) => label[k] === j).map((x) => x.p)]));
  }
  const grid = (lb) => { const g = colorOf.map((c) => Array(9).fill(c)); items.forEach(({ s, i }, k) => { g[s][i] = ORDER[lb[k]]; }); return g; };
  // Mặt mang tâm màu c nằm ở mặt c; swap: khối có tâm đỏ và cam đổi bên.
  const home = (s, swap) => (swap && RL[colorOf[s]]) || colorOf[s];
  const build = (g, swap, turns) => { const out = Array(54); g.forEach((face, s) => turned(face, turns?.[s] || 0).forEach((c, i) => { out[CELLS[home(s, swap)][i]] = c; })); return out.join(''); };
  const fits = (g, turns) => [false, true].map((swap) => ({ swap, state: build(g, swap, turns) })).find((x) => validate(x.state).ok);

  const g0 = grid(label);
  let hit = fits(g0);
  if (hit) return { state: hit.state, ok: true, doubt: [] };

  const swaps = [];
  for (let a = 0; a < 48; a++) for (let b = a + 1; b < 48; b++) if (label[a] !== label[b]) {
    const d = cost[a][label[b]] + cost[b][label[a]] - cost[a][label[a]] - cost[b][label[b]];
    if (d < 30) swaps.push({ a, b, d });
  }
  swaps.sort((x, y) => x.d - y.d);
  const trySwaps = (list) => {
    const lb = [...label];
    for (const { a, b } of list) [lb[a], lb[b]] = [lb[b], lb[a]];
    const r = fits(grid(lb));
    return r && { state: r.state, ok: true, doubt: [...new Set(list.flatMap(({ a, b }) => [a, b]))].map((k) => CELLS[home(items[k].s, r.swap)][items[k].i]) };
  };
  for (const x of swaps.slice(0, 80)) { hit = trySwaps([x]); if (hit) return hit; }

  // Mặt chụp nghiêng: thử ít mặt xoay nhất trước; nhiều đáp án khác nhau thì không đoán.
  const all = Array.from({ length: 4096 }, (_, n) => ORDER.map((_, s) => (n >> (2 * s)) & 3)).map((t) => ({ t, k: t.filter(Boolean).length })).sort((x, y) => x.k - y.k);
  const found = new Set();
  let level = 0;
  for (const { t, k } of all) {
    if (found.size && k > level) break;
    level = k;
    const r = fits(g0, t);
    if (r) found.add(r.state);
  }
  if (found.size === 1) return { state: [...found][0], ok: true, doubt: [] };

  const few = swaps.slice(0, 16);
  for (let i = 0; i < few.length; i++) for (let j = i + 1; j < few.length; j++) { hit = trySwaps([few[i], few[j]]); if (hit) return hit; }
  return { state: build(g0, false), ok: false, doubt: [] };
}
