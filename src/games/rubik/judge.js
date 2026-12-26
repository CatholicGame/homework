/**
 * 🎥 Camera nhìn mặt trước và đoán bé vừa xoay bước nào (không phụ thuộc giao diện, kiểm trong scripts/check-rubik.mjs).
 * Không nhận màu tự do: chỉ hỏi "9 ô này giống mặt trước của trường hợp nào nhất" trong vài trường hợp có thể xảy ra
 * (chưa xoay, đúng bước tiếp, làm liền hai ba bước, xoay nhầm một góc tư), nên chịu được đèn vàng và đỏ gần cam.
 */
import { apply } from './cube.js';
import { CELLS, USUAL, lab, dist, median } from './scan.js';

export const front = (s) => CELLS.F.map((i) => s[i]).join('');
const TURNS = ['U', 'D', 'L', 'R', 'F'].flatMap((m) => [m, `${m}'`]);
/** Số lần nhìn liền nhau phải ra cùng kết quả (mỗi lần 0,1 giây). Xoay nhầm phải chắc hơn hẳn. */
const NEED = { now: 2, next: 3, skip: 4, wrong: 9 };

export function createJudge() {
  let ref = { ...USUAL }, locked = false, cases = [], blind = false, last = '', run = 0;
  /** Màu dưới đèn này: màu nào đang thấy thì lấy theo khối thật, màu chưa thấy thì lệch theo mức chung. */
  function learn(labs, pattern) {
    const seen = {};
    [...pattern].forEach((c, i) => { (seen[c] ||= []).push(labs[i]); });
    const mid = Object.fromEntries(Object.entries(seen).map(([c, l]) => [c, [0, 1, 2].map((k) => median(l.map((v) => v[k])))]));
    const step = locked ? 0.3 : 1, off = [0, 1, 2].map((k) => { const d = Object.entries(mid).map(([c, v]) => v[k] - USUAL[c][k]); return d.reduce((a, b) => a + b, 0) / d.length; });
    const next = {};
    for (const c of Object.keys(ref)) next[c] = mid[c] ? ref[c].map((v, k) => v + (mid[c][k] - v) * step) : locked ? ref[c] : USUAL[c].map((v, k) => v + off[k] * 0.6);
    ref = next; locked = true;
  }
  return {
    /** cur: khối lúc này; todo: các góc tư sắp xoay. */
    expect(cur, todo) {
      const map = new Map(), add = (kind, moves) => { const p = front(apply(cur, moves)); if (!map.has(p)) map.set(p, { p, kind, moves }); };
      add('now', []);
      for (let k = 1; k <= Math.min(3, todo.length); k++) add(k === 1 ? 'next' : 'skip', todo.slice(0, k));
      const twin = new Set();
      for (const m of TURNS) if (m !== todo[0]) { const p = front(apply(cur, m)); if (map.get(p)?.kind === 'wrong') twin.add(p); add('wrong', [m]); }
      twin.forEach((p) => { map.get(p).moves = null; }); // hai cách nhầm trông như nhau: không đoán
      cases = [...map.values()]; last = ''; run = 0;
      blind = !!todo.length && front(apply(cur, todo[0])) === cases[0].p;
    },
    /** Bước tiếp không làm mặt trước đổi màu: camera không thể thấy. */
    get blind() { return blind; },
    get locked() { return locked; },
    /** cells: [{ rgb, mixed }] của 9 ô. Trả về { kind, moves } khi đã chắc, null khi chưa rõ (tay che, đang xoay, lệch khung). */
    look(cells) {
      const miss = () => { last = ''; run = 0; return null; };
      if (!cases.length || cells.filter((c) => c.mixed).length > 1) return miss();
      const labs = cells.map((c) => lab(c.rgb)), far = locked ? 36 : 48;
      const rank = cases.map((c) => { const d = [...c.p].map((x, i) => dist(labs[i], ref[x])); return { c, sum: d.reduce((a, b) => a + b, 0), top: Math.max(...d) }; }).sort((a, b) => a.sum - b.sum);
      const [a, b] = rank;
      if (a.top > far || (b && b.sum - a.sum < 14)) return miss();
      run = a.c.p === last ? run + 1 : 1; last = a.c.p;
      if (run < NEED[a.c.kind] + (locked ? 0 : 3)) return null;
      if (a.c.kind !== 'wrong') learn(labs, a.c.p);
      return a.c.moves ? a.c : null;
    },
  };
}
