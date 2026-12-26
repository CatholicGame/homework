/**
 * Mô hình khối Rubik 3×3 (không phụ thuộc giao diện, chạy được trong Node: scripts/check-rubik.mjs).
 *
 * Trạng thái = chuỗi 54 kí tự, mỗi kí tự là màu của một ô. Ô được đánh số theo hình học: vị trí khối nhỏ (x phải, y lên,
 * z về phía người chơi, mỗi trục -1..1) và mặt (U R F D L B). Kí tự màu cũng dùng U R F D L B = màu của mặt đó
 * khi khối đã giải và cầm kiểu bài học: vàng ở trên, trắng ở dưới, xanh lá trước mặt.
 * Phép xoay = bảng hoán vị dựng từ hình học. 'y' xoay cả khối (tâm cũng đi theo), nên mọi phép so luôn so với ô tâm.
 */

export const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
export const COLORS = {
  U: { hex: '#FACC15', name: 'vàng' }, D: { hex: '#FFFFFF', name: 'trắng' }, F: { hex: '#22A447', name: 'xanh lá' },
  B: { hex: '#2563EB', name: 'xanh dương' }, R: { hex: '#F97316', name: 'cam' }, L: { hex: '#DC2626', name: 'đỏ' },
};
export const NORMALS = { U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] };
const AXIS = { U: 1, D: 1, y: 1, R: 0, L: 0, F: 2, B: 2 };

/** [{ p: [x,y,z], f: 'U' }] theo số ô. */
export const STICKERS = [];
const INDEX = {};
for (const f of FACES) {
  const a = AXIS[f], s = NORMALS[f][a];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const p = [0, 0, 0];
    p[a] = s; p[(a + 1) % 3] = i; p[(a + 2) % 3] = j;
    INDEX[`${p}${f}`] = STICKERS.length;
    STICKERS.push({ p, f });
  }
}
/** Số ô của mặt `f` tại khối nhỏ (x, y, z). */
export const at = (x, y, z, f) => INDEX[`${[x, y, z]}${f}`];
const faceOf = (n) => FACES.find((f) => NORMALS[f].every((v, i) => v === n[i]));

/** Trục, lớp và chiều (+1 = ngược kim đồng hồ nhìn từ phía dương của trục) của một phép xoay góc tư. */
export function moveInfo(m) {
  const b = m[0], axis = AXIS[b], prime = m[1] === "'";
  const pos = b === 'y' ? 1 : NORMALS[b][axis];
  return { axis, layer: b === 'y' ? null : pos, dir: -pos * (prime ? -1 : 1), turns: m[1] === '2' ? 2 : 1 };
}
const rot = (v, axis, dir) => {
  const a = (axis + 1) % 3, b = (axis + 2) % 3, o = [...v];
  o[a] = -dir * v[b] + 0; o[b] = dir * v[a] + 0;
  return o;
};
const PERM = {}; // PERM[m][ô mới] = ô cũ
for (const b of ['U', 'R', 'F', 'D', 'L', 'B', 'y']) for (const suf of ['', "'"]) {
  const { axis, layer, dir } = moveInfo(b + suf);
  const perm = STICKERS.map((_, i) => i);
  STICKERS.forEach(({ p, f }, i) => {
    if (layer !== null && p[axis] !== layer) return;
    perm[INDEX[`${rot(p, axis, dir)}${faceOf(rot(NORMALS[f], axis, dir))}`]] = i;
  });
  PERM[b + suf] = perm;
}
for (const b of ['U', 'R', 'F', 'D', 'L', 'B', 'y']) PERM[`${b}2`] = PERM[b].map((i) => PERM[b][i]);

export const SOLVED = STICKERS.map((s) => s.f).join('');
export const parse = (alg) => (Array.isArray(alg) ? alg : alg.trim().split(/\s+/).filter(Boolean));
export function apply(state, alg) {
  let s = state;
  for (const m of parse(alg)) { const p = PERM[m]; let o = ''; for (let i = 0; i < 54; i++) o += s[p[i]]; s = o; }
  return s;
}
export const invert = (alg) => parse(alg).reverse().map((m) => (m[1] === '2' ? m : m[1] === "'" ? m[0] : `${m}'`));
/** Tách thành các góc tư: U2 → U U. */
export const quarters = (alg) => parse(alg).flatMap((m) => (m[1] === '2' ? [m[0], m[0]] : [m]));

export function scramble(n = 20, rnd = Math.random) {
  const out = [];
  while (out.length < n) {
    const f = FACES[Math.floor(rnd() * 6)];
    if (out.length && out[out.length - 1][0] === f) continue;
    if (out.length > 1 && out[out.length - 2][0] === f && AXIS[out[out.length - 1][0]] === AXIS[f]) continue;
    out.push(f + ['', "'", '2'][Math.floor(rnd() * 3)]);
  }
  return out;
}

export const center = (s, f) => s[at(...NORMALS[f], f)];
export const isSolved = (s) => STICKERS.every(({ f }, i) => s[i] === center(s, f));

/** Danh sách khối nhỏ: { p, faces: ['U','F'], kind: 'tam' | 'canh' | 'goc' }. */
export const PIECES = [];
for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
  const faces = FACES.filter((f) => NORMALS[f].some((v, i) => v && v === [x, y, z][i]));
  if (faces.length) PIECES.push({ p: [x, y, z], faces, kind: ['', 'tam', 'canh', 'goc'][faces.length] });
}
export const colorsAt = (s, piece) => piece.faces.map((f) => s[at(...piece.p, f)]);
const sorted = (a) => [...a].sort().join('');
/** Tìm khối nhỏ mang đúng bộ màu, vd. findPiece(s, 'DFR'). */
export const findPiece = (s, colors) => PIECES.find((pc) => pc.faces.length === colors.length && sorted(colorsAt(s, pc)) === sorted(colors));
export const pieceSolved = (s, pc) => pc.faces.every((f) => s[at(...pc.p, f)] === center(s, f));
