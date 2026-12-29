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
    for (const t of [[v[1], v[2], v[0]], [v[2], v[0], v[1]]]) { const r = validate(put(s, cells, t)); ok(r.kind === 'van' && r.why === 'goc' && validate(r.fix.state).ok, 'góc vặn: không thấy hoặc cách vặn lại sai'); }
    ok(validate(put(s, cells, [v[1], v[0], v[2]])).kind === 'mau', 'không thấy góc ngược chiều');
    const e = ed[i % 12], e2 = ed[(i + 5) % 12], ec = e.faces.map((f) => C.at(...e.p, f)), fc = e2.faces.map((f) => C.at(...e2.p, f)), ev = ec.map((c) => s[c]), fv = fc.map((c) => s[c]);
    ok(validate(put(s, ec, [ev[1], ev[0]])).kind === 'van', 'không thấy cạnh lật');
    ok(validate(put(s, [...ec, ...fc], [...fv, ...ev])).kind === 'van' && ['doi', 'khac'].includes(validate(put(s, [...ec, ...fc], [...fv, ...ev])).why), 'không thấy hai cạnh đổi chỗ');
    if (i < 10) for (let c = 0; c < 54; c++) if (!centers.has(c)) for (const f of C.FACES) if (f !== s[c]) { const r = validate(put(s, [c], [f])); ok(r.kind === 'mau' && r.cells.includes(c), 'tô nhầm một ô mà không chỉ ra ô đó'); }
  }
  { // Khối bị tháo lắp: theo lời chỉnh (nhiều nhất ba việc) thì luôn giải được, và việc nào cũng chỉ đổi chỗ các ô được nêu
    const uf = ['U', 'F'].map((f) => C.at(0, 1, 1, f)), ur = ['U', 'R'].map((f) => C.at(1, 1, 0, f)), co = ['U', 'R', 'F'].map((f) => C.at(1, 1, 1, f)), swap = (s, a, b) => put(s, [...a, ...b], [...b, ...a].map((c) => s[c]));
    for (let i = 0; i < 200; i++) for (let k = 1; k < 12; k++) {
      let s = C.apply(C.SOLVED, C.scramble(20)), n = 0;
      for (let t = k % 3; t; t--) s = put(s, co, [s[co[1]], s[co[2]], s[co[0]]]);
      if (Math.floor(k / 3) % 2) s = put(s, uf, [s[uf[1]], s[uf[0]]]);
      if (k >= 6) s = swap(s, uf, ur);
      s = C.apply(s, C.scramble(5));
      for (let r = validate(s); !r.ok && n < 4; r = validate(s), n++) { ok(r.fix && [...s].every((c, x) => c === r.fix.state[x] || r.fix.cells.includes(x)), 'việc chỉnh đổi ô ngoài chỗ nêu'); s = r.fix.state; }
      ok(n >= 1 && n <= 3 && validate(s).ok, 'chỉnh khối xong vẫn không giải được');
    }
  }
  { // 📖 Lời giải thích (explain.js): số nêu trong lời phải đúng, mỗi bước có đúng một lời
    const { captions, RULES } = await import('../src/games/rubik/explain.js'), { STAGES } = await import('../src/games/rubik/solver.js');
    ok(RULES.length === STAGES.length, 'thiếu quy luật');
    // 💡 Vì sao? trong bài học: đủ mọi bước và đúng các con số đã viết
    const { WHY } = await import('../src/games/rubik/why.js');
    for (const L of LESSONS) L.steps.forEach((x, i) => ok(WHY[L.id]?.length === L.steps.length && (x.ask ? true : !!WHY[L.id][i]), `${L.id} bước ${i}: thiếu Vì sao`));
    const moved = (alg) => C.PIECES.filter((p) => p.kind !== 'tam' && !C.pieceSolved(C.apply(C.SOLVED, alg), p)), at2 = (s, x, y, z) => C.pieceSolved(s, C.PIECES.find((p) => p.p.join() === [x, y, z].join()));
    for (const [n, f] of [[1, 'R'], [3, 'U'], [5, 'F']]) ok(C.apply(C.SOLVED, Array(n).fill(C.invert(ALG.corner).join(' ')).join(' '))[C.at(1, 1, 1, f)] === 'D', `góc trắng: ô trắng ở ${f} phải cần ${n} lần`);
    ok(moved(ALG.corner).length === 7, 'bốn bước thần kì phải động đúng 7 viên');
    ok(moved(ALG.place).length === 3 && moved(ALG.place).every((p) => p.kind === 'goc'), 'góc đúng chỗ: chỉ ba góc đổi chỗ');
    { const s = C.apply(C.SOLVED, `${ALG.edges} U`); ok(at2(s, 0, 1, -1) && at2(s, 1, 1, 0) && !at2(s, 0, 1, 1) && !at2(s, -1, 1, 0), 'cạnh tầng ba: sau và phải phải đứng yên'); }
    ok(moved(ALG.edges).concat(moved(ALG.cross), moved(ALG.right).filter((p) => p.p[1] < 0)).every((p) => p.p[1] === 1), 'công thức tầng ba làm hỏng tầng dưới');
    ok(ALG.right.split(' ').map((m) => m[0].replace('R', 'L') + (m[1] ? '' : "'")).join(' ') === ALG.left, 'sang trái không phải soi gương của sang phải');
    ok(C.apply(C.SOLVED, Array(6).fill(ALG.twist).join(' ')) === C.SOLVED, 'lật góc ×6');
    { const s = C.apply(C.SOLVED, `${ALG.twist} ${ALG.twist}`), q = C.colorsAt(s, C.PIECES.find((p) => p.p.join() === '1,1,1')); ok([...q].sort().join('') === 'FRU' && q.join('') !== 'URF' && !at2(s, 1, 1, 1), 'lật góc hai lần phải nghiêng tại chỗ'); }
    const top = C.PIECES.filter((p) => p.p[1] === 1), home = (s, p) => C.colorsAt(s, p).sort().join() === p.faces.map((f) => C.center(s, f)).sort().join();
    for (let i = 0; i < 300; i++) {
      let s = C.apply(C.SOLVED, C.scramble(25));
      for (const st of solve(s).steps) {
        const caps = captions(st), cnt = (re) => caps.filter((c) => re.test(c)).length / 4;
        ok(caps.length === st.moves.length && caps.every(Boolean), `chặng ${st.stage + 1}: lời không khớp số bước`);
        if (st.stage === 2 && cnt(/lần/)) ok([1, 3, 5].includes(cnt(/lần/)), 'góc trắng không phải 1, 3, 5 lần');
        if (st.stage === 4) ok([0, 2].includes(top.filter((p) => p.kind === 'canh' && s[C.at(...p.p, 'U')] === 'U').length), 'số cạnh vàng ngửa');
        if (st.stage === 6) ok([0, 1].includes(top.filter((p) => p.kind === 'goc' && home(s, p)).length), 'số góc đúng chỗ');
        if (st.stage === 7) ok(st.moves.join(' ').split(/U2?'?/).map((x) => x.split("R' D' R D").length - 1).every((n) => [0, 2, 4].includes(n)), 'góc vàng không phải 2, 4 lần');
        s = C.apply(s, st.moves);
      }
    }
  }
  { // ⚡ Giải nhanh (fast.js) và 🎥 đoán bước qua mặt trước (judge.js)
    const { solveFast } = await import('../src/games/rubik/fast.js'), { createJudge, front } = await import('../src/games/rubik/judge.js');
    const REAL = { U: [225, 200, 45], D: [225, 215, 190], F: [30, 145, 60], B: [25, 75, 150], R: [240, 115, 30], L: [185, 30, 30] }, g = () => Math.random() + Math.random() + Math.random() - 1.5;
    let most = 0, sum = 0, seen = 0, all = 0; // ms: 80 cho mau; app cho 700 ms nên còn ngắn hơn
    for (let i = 0; i < 60; i++) {
      let s = C.apply(C.SOLVED, C.scramble(25));
      if (i % 4 === 1) s = C.apply(s, 'y');
      if (i % 4 === 2) s = [...s].map((c) => ({ R: 'L', L: 'R' }[c] || c)).join('');
      const m = solveFast(s, { ms: 80 });
      ok(m && C.isSolved(C.apply(s, m)) && !m.some((x) => x[0] === 'B' || x[0] === 'y'), 'giải nhanh sai');
      if (!m) continue;
      most = Math.max(most, m.length); sum += m.length;
      const light = [[1, 1, 1], [1.05, 0.95, 0.8], [0.85, 0.95, 1.12], [0.55, 0.55, 0.55]][i % 4], plan = C.quarters(m), j = createJudge();
      const look = (x) => { const k = 1 + g() * 0.12; return j.look([...front(x)].map((c) => ({ mixed: false, rgb: REAL[c].map((v, q) => Math.max(0, Math.min(255, v * light[q] * k * (1 + g() * 0.06)))) }))); };
      j.expect(s, plan);
      for (let f = 0; f < 12; f++) look(s);
      plan.forEach((mv, k) => {
        j.expect(s, plan.slice(k));
        for (let f = 0; f < 12; f++) { const v = look(s); ok(!v || v.kind === 'now', 'camera báo đã xoay khi bé chưa xoay'); }
        const blind = j.blind, nx = C.apply(s, mv);
        if (!blind) { all++; let v = null; for (let f = 0; f < 15 && (!v || v.kind === 'now'); f++) v = look(nx); ok(!v || v.kind === 'now' || v.kind === 'next', 'camera nhận nhầm bước'); if (v?.kind === 'next') seen++; }
        s = nx;
      });
    }
    ok(most <= 30, `giải nhanh dài ${most} bước`); ok(seen / all > 0.95, `camera chỉ nhận ${seen}/${all} bước`);
    console.log(`⚡ giải nhanh trung bình ${(sum / 60).toFixed(1)} bước, nhiều nhất ${most}; 🎥 nhận đúng ${seen}/${all} bước`);
  }
  ok(validate(put(C.SOLVED, [0], ['.'])).kind === 'thieu', 'ô trống');
}
{ // 📷 Chụp khối (scan.js): ảnh giả có đèn vàng / lạnh, mỗi mặt sáng khác nhau, nhiễu, tâm trắng có chữ, mặt chụp nghiêng, sai thứ tự
  const { resolve, ORDER, CELLS, sameShot } = await import('../src/games/rubik/scan.js');
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const REAL = { U: [225, 205, 40], D: [225, 225, 222], F: [25, 150, 75], B: [20, 75, 175], R: [240, 115, 35], L: [185, 30, 40] };
  const LIGHT = [[1, 1, 1], [1.08, 0.95, 0.72], [0.88, 0.97, 1.1]];
  const shoot = (s, light, noise) => Object.fromEntries(ORDER.map((f) => { const k = 0.65 + rnd() * 0.4; return [f, CELLS[f].map((i) => REAL[s[i]].map((v, c) => Math.max(0, Math.min(255, v * light[c] * k * (0.94 + rnd() * 0.12) + (rnd() - 0.5) * noise))))]; }));
  const turn = (a) => a.map((_, i) => a[(2 - (i % 3)) * 3 + Math.floor(i / 3)]);
  const rate = {}, count = (name, good) => { const r = rate[name] ||= [0, 0]; r[0] += good; r[1]++; };
  let worst = 0;
  for (let i = 0; i < 150; i++) for (const [name, light] of [['đèn trắng', LIGHT[0]], ['đèn vàng', LIGHT[1]], ['ánh sáng lạnh', LIGHT[2]]]) {
    let s = C.apply(C.SOLVED, C.scramble(25)); if (i % 3 === 0) s = [...s].map((c) => ({ R: 'L', L: 'R' }[c] || c)).join('');
    const run = (label, shots) => { const t = performance.now(), r = resolve(shots); worst = Math.max(worst, performance.now() - t); count(label, r.state === s && r.ok); };
    const base = shoot(s, light, 16);
    run(name, base);
    run('một mặt nghiêng', { ...base, U: turn(base.U) });
    run('hai mặt nghiêng', { ...base, R: turn(turn(base.R)), D: turn(base.D) });
    run('chụp sai thứ tự', { ...base, F: base.B, B: base.F });
    run('tâm trắng có chữ', { ...base, D: base.D.map((v, k) => (k === 4 ? [90, 90, 120] : v)) });
  }
  { const s = C.apply(C.SOLVED, C.scramble(25)), a = shoot(s, LIGHT[0], 8); ok(ORDER.every((f, i) => ORDER.every((g, j) => (i === j) === sameShot(a[f], a[g]))), 'nhận nhầm hai lần chụp cùng mặt'); }
  for (const [name, [g, n]] of Object.entries(rate)) { console.log(`📷 ${name}: ${g}/${n}`); ok(g / n >= 0.97, `chụp, ${name}: chỉ đúng ${g}/${n}`); }
  console.log(`📷 lâu nhất ${worst.toFixed(0)} ms`);
}
ok(stageOf(C.SOLVED) === 8 && nextStep(C.SOLVED) === null, 'khối xong');
console.log(`${N} khối, trung bình ${(total / N).toFixed(0)} bước, nhiều nhất ${max}, một cánh hoa ≤ ${maxDaisy}; mỗi chặng ${per.map((x) => (x / N).toFixed(1)).join(' ')}`);
for (const [m, n] of Object.entries(seen)) console.log(`✗ ${m} (${n})`);
console.log(bad ? `✗ ${bad} lỗi` : '✓ Đạt'); process.exit(bad ? 1 : 0);
