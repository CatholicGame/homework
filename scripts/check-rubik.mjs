// Kiểm mô hình khối, công thức và bộ giải của 🧊 Tập xoay Rubik: node scripts/check-rubik.mjs [số khối]
import * as C from '../src/games/rubik/cube.js';
import { solve, stageOf, nextStep, ALG } from '../src/games/rubik/solver.js';
let bad = 0; const seen = {};
const ok = (c, m) => { if (!c) { bad++; seen[m] = (seen[m] || 0) + 1; } };
const rep = (alg, n) => Array(n).fill(alg).join(' ');
for (const f of [...C.FACES, 'y']) { ok(C.apply(C.SOLVED, rep(f, 4)) === C.SOLVED, `${f}×4`); ok(C.apply(C.SOLVED, `${f} ${f}'`) === C.SOLVED, `${f} ${f}'`); }
ok(C.apply(C.SOLVED, rep(ALG.corner, 6)) === C.SOLVED, 'bốn bước ×6');
ok(C.apply(C.SOLVED, rep("R U", 105)) === C.SOLVED && C.apply(C.SOLVED, rep("R U", 35)) !== C.SOLVED, 'RU chu kì 105');
ok(C.apply(C.SOLVED, 'F')[C.at(1, 0, 0, 'R')] === 'R' && C.apply(C.SOLVED, 'F')[C.at(1, 0, 1, 'R')] === 'U', 'chiều F');
ok(C.apply(C.SOLVED, 'R')[C.at(1, 1, 0, 'U')] === 'F', 'chiều R'); ok(C.apply(C.SOLVED, 'U')[C.at(-1, 1, 0, 'L')] === 'F', 'chiều U');
const N = Number(process.argv[2]) || 1000;
let total = 0, max = 0, maxDaisy = 0; const per = Array(8).fill(0);
for (let i = 0; i < N; i++) {
  const s = C.apply(C.SOLVED, C.scramble(25));
  let r; try { r = solve(s); } catch (e) { ok(false, `lỗi ${e.message}`); continue; }
  ok(C.isSolved(r.state), 'không giải được');
  let prev = 0;
  for (const st of r.steps) { ok(st.stage >= prev, 'lùi chặng'); ok(st.moves.length > 0, `việc rỗng chặng ${st.stage}`); prev = st.stage; per[st.stage] += st.moves.length; if (!st.stage) maxDaisy = Math.max(maxDaisy, st.moves.length); }
  const n = r.steps.reduce((a, x) => a + x.moves.length, 0); total += n; max = Math.max(max, n);
}
// Bước có công thức trong bài: đi hết phải ra khối xong (trừ các bước chỉ cho xem một phần).
const { LESSONS, MOVES, moveName } = await import('../src/games/rubik/lessons.js');
const OPEN = new Set(['magic:3', 'daisy:1', 'daisy:2', 'twist:0']);
for (const L of LESSONS) L.steps.forEach((s, i) => {
  for (const m of C.parse(`${s.follow || ''} ${s.demo || ''} ${s.from || ''}`)) ok(/^[URFDLBy]['2]?$/.test(m) && moveName(m), `${L.id}:${i} kí hiệu ${m}`);
  if (/[—]|nhé/.test(s.say)) ok(false, `${L.id}:${i} lời văn`);
  if (s.follow && !OPEN.has(`${L.id}:${i}`) && !(L.id === 'turns') && !(L.id === 'magic' && !s.from)) {
    const e = C.apply(C.SOLVED, `${s.from || ''} ${Array(s.times || 1).fill(s.follow).join(' ')}`);
    ok(C.isSolved(e) || (L.id === 'cross' && stageOf(e) >= 1), `${L.id}:${i} không ra khối xong`);
  }
});
{ // hình minh hoạ đúng lời: vạch ngang, hai cạnh đúng ở sau và phải, góc đúng chỗ ở trước bên phải
  const st = (id) => C.apply(C.SOLVED, LESSONS.find((l) => l.id === id).steps[0].from), up = (s, x, z) => s[C.at(x, 1, z, 'U')] === 'U';
  let s = st('ycross'); ok(up(s, 1, 0) && up(s, -1, 0) && !up(s, 0, 1) && !up(s, 0, -1), 'ycross: vạch ngang');
  s = C.apply(C.SOLVED, LESSONS.find((l) => l.id === 'ycross').steps[2].from); ok(up(s, -1, 0) && up(s, 0, -1) && !up(s, 1, 0), 'ycross: chữ L sau trái');
  s = st('edges'); ok(s[C.at(1, 1, 0, 'R')] === 'R' && s[C.at(0, 1, -1, 'B')] === 'B' && s[C.at(0, 1, 1, 'F')] !== 'F', 'edges: sau và phải');
  s = st('place'); ok(nextStep(s).moves.length === 8 && stageOf(s) === 6, 'place: góc trước phải');
  for (const [id, k] of [['corners', 2], ['middle', 3], ['ycross', 4], ['edges', 5], ['place', 6], ['twist', 7]]) ok(stageOf(st(id)) === k, `${id}: đúng chặng`);
}
{ // Khối bé tự nhập (validate.js)
  const { validate } = await import('../src/games/rubik/validate.js');
  const swap = (s, m) => [...s].map((c) => m[c] || c).join(''), RL = { R: 'L', L: 'R' };
  const put = (s, cells, vals) => { const a = [...s]; cells.forEach((c, i) => { a[c] = vals[i]; }); return a.join(''); };
  const centers = new Set(C.FACES.map((f) => C.at(...C.NORMALS[f], f)));
  for (let i = 0; i < 200; i++) {
    let s = C.apply(C.SOLVED, C.scramble(25));
    if (i % 2) s = swap(s, RL);
    ok(validate(s).ok, 'khối thật bị báo sai');
    ok(C.isSolved(solve(s).state), 'khối đổi bên đỏ cam không giải được');
    const cn = C.PIECES.filter((p) => p.kind === 'goc'), ed = C.PIECES.filter((p) => p.kind === 'canh');
    const g = cn[i % 8], cells = g.faces.map((f) => C.at(...g.p, f)), v = cells.map((c) => s[c]);
    ok(validate(put(s, cells, [v[1], v[2], v[0]])).kind === 'van', 'không thấy góc vặn');
    ok(validate(put(s, cells, [v[1], v[0], v[2]])).kind === 'mau', 'không thấy góc ngược chiều');
    const e = ed[i % 12], e2 = ed[(i + 5) % 12], ec = e.faces.map((f) => C.at(...e.p, f)), fc = e2.faces.map((f) => C.at(...e2.p, f)), ev = ec.map((c) => s[c]), fv = fc.map((c) => s[c]);
    ok(validate(put(s, ec, [ev[1], ev[0]])).kind === 'van', 'không thấy cạnh lật');
    ok(validate(put(s, [...ec, ...fc], [...fv, ...ev])).kind === 'van', 'không thấy hai cạnh đổi chỗ');
    if (i < 10) for (let c = 0; c < 54; c++) if (!centers.has(c)) for (const f of C.FACES) if (f !== s[c]) { const r = validate(put(s, [c], [f])); ok(r.kind === 'mau' && r.cells.includes(c), 'tô nhầm một ô mà không chỉ ra ô đó'); }
  }
  ok(validate(put(C.SOLVED, [0], ['.'])).kind === 'thieu', 'ô trống');
}
ok(stageOf(C.SOLVED) === 8 && nextStep(C.SOLVED) === null, 'khối xong');
console.log(`${N} khối, trung bình ${(total / N).toFixed(0)} bước, nhiều nhất ${max}, một cánh hoa ≤ ${maxDaisy}; mỗi chặng ${per.map((x) => (x / N).toFixed(1)).join(' ')}`);
for (const [m, n] of Object.entries(seen)) console.log(`✗ ${m} (${n})`);
console.log(bad ? `✗ ${bad} lỗi` : '✓ Đạt'); process.exit(bad ? 1 : 0);
