/**
 * Kiểm khối bé nhập từ khối thật có giải được không (rubik/own.js). Trạng thái 54 kí tự như cube.js, '.' = ô chưa tô.
 * Chấp nhận khối có tâm đỏ và cam đổi bên. Trả về { ok } hoặc { ok: false, kind, msg, cells: các ô nghi sai }.
 *   kind: 'thieu' chưa tô hết, 'mau' có khối nhỏ không tồn tại hoặc trùng, 'van' màu hợp lệ nhưng khối không thể giải.
 */
import { FACES, NORMALS, COLORS, PIECES, at, center, colorsAt } from './cube.js';

const cellsOf = (pc) => pc.faces.map((f) => at(...pc.p, f));
const key = (a) => [...a].sort().join('');
/** Ba mặt của một góc theo chiều kim đồng hồ nhìn từ ngoài, bắt đầu từ mặt trên / dưới. */
const clockwise = (pc) => {
  const [a, b, c] = pc.faces[0] === 'U' || pc.faces[0] === 'D' ? pc.faces : [pc.faces.find((f) => f === 'U' || f === 'D'), ...pc.faces.filter((f) => f !== 'U' && f !== 'D')];
  const [x, y, z] = [a, b, c].map((f) => NORMALS[f]);
  const det = x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);
  return det < 0 ? [a, b, c] : [a, c, b];
};
const isUD = (f) => f === 'U' || f === 'D';
/** Mặt "chính" của một cạnh: trên / dưới, không có thì trước / sau. */
const main = (fs) => fs.find(isUD) || fs.find((f) => f === 'F' || f === 'B');
const oddPerm = (p) => { let odd = false; const seen = new Set(); p.forEach((_, i) => { let n = 0; for (let j = i; !seen.has(j); j = p[j]) { seen.add(j); n++; } if (n && n % 2 === 0) odd = !odd; }); return odd; };

/**
 * Một việc cần chỉnh trên khối thật khi màu đã đúng hết mà vẫn không giải được; chỉnh xong kiểm lại, có thể còn việc nữa (nhiều nhất ba).
 * { kind: 'lat' lật một cạnh | 'doi' đổi chỗ hai cạnh | 'goc' vặn một góc, p: vị trí các viên, cells: các ô, cw: vặn xuôi, state: khối sau khi chỉnh }
 */
function mend(s, { tw, flipped }) {
  const next = [...s], move = (from, to) => from.forEach((c, i) => { next[to[i]] = s[c]; });
  const uf = ['U', 'F'].map((f) => at(0, 1, 1, f)), ur = ['U', 'R'].map((f) => at(1, 1, 0, f));
  const done = (kind, p, cells, more) => ({ kind, p, cells, state: next.join(''), ...more });
  if (flipped) { move(uf, [uf[1], uf[0]]); return done('lat', [[0, 1, 1]], uf); }
  if (tw) {
    const cw = tw === 2; // tổng lệch 2: vặn thêm một nấc xuôi kim đồng hồ là về 0
    const pc = PIECES.find((p) => p.p.every((v) => v === 1)), at3 = clockwise(pc).map((f) => at(...pc.p, f));
    move(at3, at3.map((_, i) => at3[(i + (cw ? 1 : 2)) % 3]));
    return done('goc', [pc.p], at3, { cw });
  }
  move(uf, ur); move(ur, uf);
  return done('doi', [[0, 1, 1], [1, 1, 0]], [...uf, ...ur]);
}

export function validate(s) {
  const empty = [...s].flatMap((c, i) => (c === '.' ? [i] : []));
  if (empty.length) return { ok: false, kind: 'thieu', cells: empty, msg: `Còn ${empty.length} ô chưa tô.` };
  // Đổi màu → tên mặt theo tâm của chính khối này.
  const faceOf = Object.fromEntries(FACES.map((f) => [center(s, f), f]));
  const n = [...s].map((c) => faceOf[c]).join('');
  const bad = new Set(), where = {};
  const edges = PIECES.filter((p) => p.kind === 'canh'), corners = PIECES.filter((p) => p.kind === 'goc');
  const perm = {}, home = (list) => Object.fromEntries(list.map((p, i) => [key(p.faces), i]));
  let twist = 0, flip = 0;
  for (const list of [edges, corners]) {
    const homes = home(list);
    perm[list[0].kind] = list.map((pc) => {
      const cols = colorsAt(n, pc), k = key(cols), h = homes[k];
      let good = h !== undefined;
      if (good && pc.kind === 'goc') {
        const now = clockwise(pc).map((f) => n[at(...pc.p, f)]), want = clockwise(list[h]), t = now.findIndex(isUD);
        good = want.every((w, i) => now[(t + i) % 3] === w); // đúng ba màu nhưng ngược chiều: cũng không có thật
        twist += t;
      } else if (good && n[at(...pc.p, main(pc.faces))] !== main(cols)) flip++;
      if (!good) { cellsOf(pc).forEach((c) => bad.add(c)); return -1; }
      if (where[k]) { [...cellsOf(pc), ...cellsOf(where[k])].forEach((c) => bad.add(c)); }
      where[k] = pc;
      return h;
    });
  }
  if (bad.size) {
    const off = FACES.map((c) => [c, [...s].filter((x) => x === c).length]).filter(([, k]) => k !== 9);
    const count = off.length ? ` Mỗi màu phải có 9 ô, nhưng ${off.map(([c, k]) => `${COLORS[c].name} có ${k}`).join(', ')}.` : '';
    return { ok: false, kind: 'mau', cells: [...bad], msg: `Có chỗ tô chưa giống khối thật. Em xem lại các ô viền hồng.${count}` };
  }
  // Khối chỉ xoay rối thì ba số này luôn đúng, nên sai ở đâu cho biết nên nghi chỗ nào. Hay gặp nhất là đọc nhầm màu.
  const odd = oddPerm(perm.canh) !== oddPerm(perm.goc), flipped = flip % 2 === 1, tw = twist % 3;
  if (!tw && !flipped && !odd) return { ok: true };
  const fix = mend(s, { tw, flipped });
  if (tw && !flipped && !odd) return { ok: false, kind: 'van', why: 'goc', cells: fix.cells, fix, msg: `Em so lại 6 mặt. Giống hết thì một góc đã bị vặn lúc chơi. Em vặn riêng góc viền hồng ${fix.cw ? 'xuôi' : 'ngược'} chiều kim đồng hồ một nấc rồi bấm nút xanh để giải.` };
  if (odd && !flipped && !tw) {
    // Hai cạnh như bị đổi chỗ: thường là đỏ và cam đọc nhầm cho nhau.
    const cells = edges.flatMap(cellsOf).filter((c) => s[c] === 'R' || s[c] === 'L');
    return { ok: false, kind: 'van', why: 'doi', cells, fix, msg: 'Có hai ô nhầm màu cho nhau, thường là đỏ với cam. Em so các ô viền hồng, khác thì sửa. Giống cả thì bấm Giống hết rồi.' };
  }
  // Tới đây 20 viên đều có thật, không trùng: màu gần như chắc đúng, chụp lại cũng ra vậy. Nói thẳng số chỗ cần chỉnh.
  const todo = [tw, flipped, odd].filter(Boolean).length;
  return { ok: false, kind: 'van', why: 'khac', cells: [], fix, todo, msg: `App đọc đủ 20 viên, không cần chụp lại. Khối có ${todo} chỗ bị lệch nên xoay mãi không xong. Em so nhanh 6 mặt, giống thì bấm Chỉ chỗ lệch.` };
}
