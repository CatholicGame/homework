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
  if (twist % 3 || flip % 2 || oddPerm(perm.canh) !== oddPerm(perm.goc)) {
    return { ok: false, kind: 'van', cells: [], msg: 'Khối này không thể giải được. Em so lại từng mặt với khối thật. Nếu giống hết thì khối đã bị vặn góc hoặc lắp sai, nhờ người lớn tháo ra lắp lại.' };
  }
  return { ok: true };
}
