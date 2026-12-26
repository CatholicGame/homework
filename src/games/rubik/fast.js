/**
 * ⚡ Giải nhanh: tìm dãy ngắn (thường 20 đến 23 bước) bằng thuật toán hai pha của Kociemba, không xoay cả khối.
 *   Pha 1 đưa khối về nhóm chỉ cần U D R2 L2 F2 B2 (góc và cạnh đúng hướng, bốn cạnh tầng giữa nằm ở tầng giữa); pha 2 giải nốt.
 * Bảng tra dựng một lần từ chính phép xoay của cube.js, nên không thể lệch với khối trên màn hình. Chạy trong fastWorker.js cho khỏi đứng hình.
 */
import { SOLVED, FACES, PIECES, NORMALS, apply, at, center, isSolved } from './cube.js';

const isUD = (f) => f === 'U' || f === 'D';
/** Ba mặt của góc theo chiều kim đồng hồ, mặt trên / dưới đứng đầu. */
const clockwise = (pc) => {
  const a = pc.faces.find(isUD), [b, c] = pc.faces.filter((f) => f !== a), [x, y, z] = [a, b, c].map((f) => NORMALS[f]);
  const det = x[0] * (y[1] * z[2] - y[2] * z[1]) - x[1] * (y[0] * z[2] - y[2] * z[0]) + x[2] * (y[0] * z[1] - y[1] * z[0]);
  return det < 0 ? [a, b, c] : [a, c, b];
};
const slot = (pc, faces) => ({ faces, cells: faces.map((f) => at(...pc.p, f)) });
const CORNERS = PIECES.filter((p) => p.kind === 'goc').map((p) => slot(p, clockwise(p)));
/** 8 cạnh tầng trên, dưới đứng trước, 4 cạnh tầng giữa (8..11) đứng sau; mặt đầu là mặt trên / dưới hoặc trước / sau. */
const EDGES = PIECES.filter((p) => p.kind === 'canh').sort((a, b) => (a.p[1] === 0) - (b.p[1] === 0)).map((p) => {
  const m = p.faces.find(isUD) || p.faces.find((f) => f === 'F' || f === 'B');
  return slot(p, [m, p.faces.find((f) => f !== m)]);
});
const key = (a) => [...a].sort().join('');
const homeOf = (list) => Object.fromEntries(list.map((s, i) => [key(s.faces), i]));
const CH = homeOf(CORNERS), EH = homeOf(EDGES);

/** Trạng thái 54 ô → vị trí và hướng từng khối nhỏ, tính theo ô tâm của chính khối đó. */
function cubies(s) {
  const face = Object.fromEntries(FACES.map((f) => [center(s, f), f])), n = [...s].map((c) => face[c]);
  const read = (list, homes) => {
    const p = [], o = [];
    for (const { cells } of list) {
      const cols = cells.map((c) => n[c]), h = homes[key(cols)];
      p.push(h); o.push(cols.indexOf(list[h].faces[0]));
    }
    return [p, o];
  };
  const [cp, co] = read(CORNERS, CH), [ep, eo] = read(EDGES, EH);
  return { cp, co, ep, eo };
}
const mul = (a, m) => ({
  cp: m.cp.map((j) => a.cp[j]), co: m.cp.map((j, i) => (a.co[j] + m.co[i]) % 3),
  ep: m.ep.map((j) => a.ep[j]), eo: m.ep.map((j, i) => (a.eo[j] + m.eo[i]) % 2),
});

const MOVES = FACES.flatMap((f) => [f, `${f}2`, `${f}'`]); // số bước = mặt * 3 + (0 góc tư, 1 nửa vòng, 2 ngược)
const ALL = MOVES.map((_, i) => i).filter((i) => MOVES[i][0] !== 'B'); // không dùng mặt sau: bé khỏi với tay ra sau, camera nhìn mặt trước cũng thấy mọi bước
const G1 = ALL.filter((i) => isUD(MOVES[i][0]) || i % 3 === 1);
const rank = (p, n) => { let r = 0; for (let i = 0; i < n; i++) { let k = 0; for (let j = i + 1; j < n; j++) if (p[j] < p[i]) k++; r = r * (n - i) + k; } return r; };
const unrank = (r, n) => { const d = []; for (let i = 1; i <= n; i++) { d.unshift(r % i); r = Math.floor(r / i); } const left = Array.from({ length: n }, (_, i) => i); return d.map((k) => left.splice(k, 1)[0]); };

let T = null;
function tables() {
  if (T) return T;
  const M = MOVES.map((m) => cubies(apply(SOLVED, m)));
  const table = (size, moves, from, to) => {
    const t = new Uint16Array(size * 18);
    for (let c = 0; c < size; c++) { const x = from(c); for (const m of moves) t[c * 18 + m] = to(x, M[m]); }
    return t;
  };
  const all = ALL;
  const digits = (c, base, n) => { const o = Array(n).fill(0); let sum = 0; for (let i = n - 2; i >= 0; i--) { o[i] = c % base; sum += o[i]; c = Math.floor(c / base); } o[n - 1] = (base - (sum % base)) % base; return o; };
  const num = (get, base, n) => { let r = 0; for (let i = 0; i < n - 1; i++) r = r * base + get(i); return r; };
  // Vị trí bốn cạnh tầng giữa: mặt nạ 12 bit → số 0..494
  const masks = []; const maskAt = new Int16Array(4096).fill(-1);
  for (let k = 0; k < 4096; k++) { let b = 0; for (let x = k; x; x &= x - 1) b++; if (b === 4) { maskAt[k] = masks.length; masks.push(k); } }
  const twist = table(2187, all, (c) => digits(c, 3, 8), (o, m) => num((i) => (o[m.cp[i]] + m.co[i]) % 3, 3, 8));
  const flip = table(2048, all, (c) => digits(c, 2, 12), (o, m) => num((i) => (o[m.ep[i]] + m.eo[i]) % 2, 2, 12));
  const slice = table(495, all, (c) => masks[c], (k, m) => { let r = 0; for (let i = 0; i < 12; i++) if ((k >> m.ep[i]) & 1) r |= 1 << i; return maskAt[r]; });
  const corn = table(40320, G1, (c) => unrank(c, 8), (p, m) => rank(m.cp.map((j) => p[j]), 8));
  const edge = table(40320, G1, (c) => unrank(c, 8), (p, m) => { const q = Array(8); for (let i = 0; i < 8; i++) q[i] = p[m.ep[i]]; return rank(q, 8); });
  const mid = table(24, G1, (c) => unrank(c, 4), (p, m) => rank([8, 9, 10, 11].map((i) => p[m.ep[i] - 8]), 4));
  /** Số bước ít nhất để đưa cặp (a, b) về đích: cận dưới để cắt nhánh. */
  const prune = (ta, na, tb, nb, a0, b0, moves) => {
    const d = new Int8Array(na * nb).fill(-1), queue = new Int32Array(na * nb);
    let head = 0, tail = 1;
    queue[0] = a0 * nb + b0; d[queue[0]] = 0;
    while (head < tail) {
      const x = queue[head++], b = x % nb, a = (x - b) / nb;
      for (const m of moves) { const y = ta[a * 18 + m] * nb + tb[b * 18 + m]; if (d[y] < 0) { d[y] = d[x] + 1; queue[tail++] = y; } }
    }
    return d;
  };
  const s0 = maskAt[0xF00];
  T = {
    M, num, maskAt, s0, twist, flip, slice, corn, edge, mid,
    pt: prune(twist, 2187, slice, 495, 0, s0, all), pf: prune(flip, 2048, slice, 495, 0, s0, all),
    pc: prune(corn, 40320, mid, 24, 0, 0, G1), pe: prune(edge, 40320, mid, 24, 0, 0, G1),
  };
  return T;
}

/** Dãy bước giải khối, vd. ['F', "R'", 'U2']; [] nếu đã xong, null nếu khối không giải được. Tìm tiếp dãy ngắn hơn trong `ms`, đủ ngắn (`enough`) thì dừng sớm. */
export function solveFast(state, { ms = 700, enough = 20 } = {}) {
  if (isSolved(state)) return [];
  const t = tables(), start = cubies(state), t0 = Date.now(), path = [];
  let best = null, nodes = 0, stop = false;
  /** Không xoay cùng một mặt hai lần liền; hai mặt đối nhau chỉ theo một thứ tự (U rồi D). */
  const skip = (m, last) => { const f = (m / 3) | 0; return last >= 0 && (f === last || f === last - 3); };

  function two(c, e, s, left, last) {
    if (!left) return c === 0 && e === 0 && s === 0;
    for (const m of G1) {
      if (skip(m, last)) continue;
      const c2 = t.corn[c * 18 + m], e2 = t.edge[e * 18 + m], s2 = t.mid[s * 18 + m];
      if (t.pc[c2 * 24 + s2] >= left || t.pe[e2 * 24 + s2] >= left) continue;
      path.push(m);
      if (two(c2, e2, s2, left - 1, (m / 3) | 0)) return true;
      path.pop();
    }
    return false;
  }
  function one(w, f, s, left, last) {
    if (stop) return;
    if ((++nodes & 1023) === 0 && best && Date.now() - t0 > ms) { stop = true; return; }
    if (!left) {
      const x = path.reduce((a, m) => mul(a, t.M[m]), start), n = path.length;
      const c = rank(x.cp, 8), e = rank(x.ep.slice(0, 8), 8), k = rank(x.ep.slice(8), 4);
      const low = Math.max(t.pc[c * 24 + k], t.pe[e * 24 + k]), high = best ? Math.min(11, best.length - n - 1) : 18;
      for (let d = low; d <= high; d++) if (two(c, e, k, d, last)) { best = path.map((m) => MOVES[m]); path.length = n; if (best.length <= enough && Date.now() - t0 > 120) stop = true; return; }
      return;
    }
    for (const m of ALL) {
      if (skip(m, last)) continue;
      const w2 = t.twist[w * 18 + m], f2 = t.flip[f * 18 + m], s2 = t.slice[s * 18 + m];
      if (t.pt[w2 * 495 + s2] >= left || t.pf[f2 * 495 + s2] >= left) continue;
      path.push(m);
      one(w2, f2, s2, left - 1, (m / 3) | 0);
      path.pop();
      if (stop) return;
    }
  }
  const w = t.num((i) => start.co[i], 3, 8), f = t.num((i) => start.eo[i], 2, 12);
  const s = t.maskAt[start.ep.reduce((r, p, i) => (p >= 8 ? r | (1 << i) : r), 0)];
  for (let d = Math.max(t.pt[w * 495 + s], t.pf[f * 495 + s]); d <= 20 && !stop && (!best || d < best.length); d++) one(w, f, s, d, -1);
  return best && isSolved(apply(state, best)) ? best : null;
}
