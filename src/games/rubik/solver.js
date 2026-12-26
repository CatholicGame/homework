/**
 * Bộ giải "tầng này tới tầng kia" đúng theo cách dạy trong bài (lessons.js): từ bất kì trạng thái nào cho ra từng việc nhỏ
 * để gợi ý. Luôn cầm vàng ở trên, trắng ở dưới; muốn làm mặt khác thì xoay cả khối (y).
 * Mỗi việc: { stage, moves, pre: số bước chuẩn bị đứng trước công thức, text, focus: bộ màu của khối nhỏ đang xét (hoặc null) }.
 */
import { apply, at, center, colorsAt, findPiece, pieceSolved, PIECES, isSolved, COLORS, FACES } from './cube.js';

export const TRIGGER = "R U R' U'";
export const ALG = {
  corner: TRIGGER,
  right: "U R U' R' U' F' U F",
  left: "U' L' U L U F U' F'",
  cross: "F R U R' U' F'",
  edges: "R U R' U R U2 R'",
  place: "U R U' L' U R' U' L",
  twist: "R' D' R D",
};
const SIDES = ['F', 'R', 'B', 'L'];
const DIR = { F: [0, 1], R: [1, 0], B: [0, -1], L: [-1, 0] };
const edge = (f, y) => [DIR[f][0], y, DIR[f][1]];
const s1 = (s, f, y) => s[at(...edge(f, y), f)];          // màu mặt bên của khối cạnh tầng y
const up = (s, f) => s[at(...edge(f, 1), 'U')];           // màu mặt trên của khối cạnh tầng trên
const bottomEdge = (s, f) => s[at(...edge(f, -1), 'D')] === 'D' && s1(s, f, -1) === center(s, f);
const name = (c) => COLORS[c].name;
const Y = [[], ['y'], ["y'"], ['y2']];
const U = [[], ['U'], ["U'"], ['U2']];

const petals = (s) => SIDES.filter((f) => up(s, f) === 'D').length;
/** Cánh đang ở trên + cánh đã hạ xuống đúng chỗ dưới đáy. */
export const daisyCount = (s) => petals(s) + SIDES.filter((f) => bottomEdge(s, f)).length;
const crossDone = (s) => SIDES.every((f) => bottomEdge(s, f));
const corner = (x, y, z) => PIECES.find((p) => p.p[0] === x && p.p[1] === y && p.p[2] === z);
const DCORNERS = PIECES.filter((p) => p.kind === 'goc' && p.p[1] === -1);
const UCORNERS = PIECES.filter((p) => p.kind === 'goc' && p.p[1] === 1);
const MID = PIECES.filter((p) => p.kind === 'canh' && p.p[1] === 0);
const firstLayer = (s) => crossDone(s) && DCORNERS.every((p) => pieceSolved(s, p));
const twoLayers = (s) => firstLayer(s) && MID.every((p) => pieceSolved(s, p));
const yellowCross = (s) => twoLayers(s) && SIDES.every((f) => up(s, f) === 'U');
const topEdges = (s) => yellowCross(s) && SIDES.every((f) => s1(s, f, 1) === center(s, f));
const inPlace = (s, p) => colorsAt(s, p).sort().join() === p.faces.map((f) => center(s, f)).sort().join();
const placed = (s) => topEdges(s) && UCORNERS.every((p) => inPlace(s, p));

/** Các chặng theo thứ tự. done(s): chặng này (và mọi chặng trước) đã xong. */
export const STAGES = [
  { id: 'daisy', icon: '🌼', title: 'Bông cúc', done: (s) => daisyCount(s) === 4 },
  { id: 'cross', icon: '➕', title: 'Chữ thập trắng', done: crossDone },
  { id: 'corners', icon: '⬜', title: 'Tầng một', done: firstLayer },
  { id: 'middle', icon: '🥪', title: 'Tầng hai', done: twoLayers },
  { id: 'ycross', icon: '🌟', title: 'Chữ thập vàng', done: yellowCross },
  { id: 'edges', icon: '🔄', title: 'Cạnh tầng ba', done: topEdges },
  { id: 'place', icon: '📍', title: 'Góc đúng chỗ', done: placed },
  { id: 'twist', icon: '🏁', title: 'Lật góc vàng', done: isSolved },
];
/** Số chặng đã xong liên tiếp từ đầu (0..8). */
export function stageOf(s) {
  if (isSolved(s)) return 8;
  for (let i = 6; i >= 0; i--) if (STAGES[i].done(s)) return i + 1;
  return 0;
}

// ── Chặng 1: đưa thêm một cánh trắng lên quanh tâm vàng, dãy ngắn nhất ──
const TURNS = FACES.flatMap((f) => [f, `${f}'`, `${f}2`]);
const whiteKey = (s) => PIECES.filter((p) => p.kind === 'canh').map((p) => {
  const c = colorsAt(s, p); return c.includes('D') ? c.join('') : '-';
}).join('');
function daisyStep(s) {
  const want = daisyCount(s) + 1;
  let layer = [[s, []]];
  const seen = new Set([whiteKey(s)]);
  for (let d = 0; d < 6; d++) {
    const next = [];
    for (const [st, path] of layer) for (const m of TURNS) {
      if (path.length && path[path.length - 1][0] === m[0]) continue;
      const n = apply(st, m), k = whiteKey(n);
      if (seen.has(k)) continue;
      seen.add(k);
      if (daisyCount(n) >= want && petals(n) > petals(s)) return { moves: [...path, m], text: 'Đưa thêm một cạnh trắng lên quanh tâm vàng.', focus: null };
      next.push([n, [...path, m]]);
    }
    layer = next;
  }
  throw new Error('daisy');
}
/** Thử lần lượt xoay cả khối / xoay tầng trên, lấy cách ít bước nhất thoả `ok`. */
function setup(s, ok, { y = true, u = true } = {}) {
  let best = null;
  for (const a of y ? Y : [[]]) for (const b of u ? U : [[]]) {
    const n = apply(s, [...a, ...b]);
    if (ok(n) && (!best || a.length + b.length < best.length)) best = [...a, ...b];
  }
  return best;
}
const crossStep = (s) => {
  const pre = setup(s, (n) => up(n, 'F') === 'D' && s1(n, 'F', 1) === center(n, 'F'));
  const c = s1(apply(s, pre), 'F', 1);
  return { pre: pre.length, moves: [...pre, 'F2'], text: `Cánh trắng ${name(c)}: đưa màu ${name(c)} về trùng tâm ${name(c)}, rồi xoay mặt trước hai lần.`, focus: `D${c}` };
};
const UFR = corner(1, 1, 1), DFR = corner(1, -1, 1);
function cornerStep(s) {
  const want = (n) => ['D', center(n, 'F'), center(n, 'R')].sort().join();
  const pre = setup(s, (n) => colorsAt(n, UFR).sort().join() === want(n));
  if (pre) {
    const moves = [...pre];
    let n = apply(s, pre);
    const focus = colorsAt(n, UFR).join('');
    for (let i = 0; i < 6 && !pieceSolved(n, DFR); i++) { n = apply(n, TRIGGER); moves.push(...TRIGGER.split(' ')); }
    return { pre: pre.length, moves, text: 'Đưa góc trắng lên ngay trên nhà của nó, rồi lặp 4 bước thần kì tới khi góc vào đúng.', focus };
  }
  const out = setup(s, (n) => colorsAt(n, DFR).includes('D') && !pieceSolved(n, DFR), { u: false });
  return { pre: out.length, moves: [...out, ...TRIGGER.split(' ')], text: 'Góc trắng nằm sai ở tầng dưới: làm 4 bước thần kì một lần để lấy nó lên.', focus: colorsAt(apply(s, out), DFR).join('') };
}
const FR = MID.find((p) => p.p[0] === 1 && p.p[2] === 1);
function middleStep(s) {
  const pre = setup(s, (n) => up(n, 'F') !== 'U' && s1(n, 'F', 1) !== 'U' && s1(n, 'F', 1) === center(n, 'F'));
  if (pre) {
    const n = apply(s, pre), right = up(n, 'F') === center(n, 'R');
    return {
      pre: pre.length, moves: [...pre, ...ALG[right ? 'right' : 'left'].split(' ')], focus: up(n, 'F') + s1(n, 'F', 1),
      text: `Màu mặt trước đã trùng tâm. Cạnh này cần sang ${right ? 'phải' : 'trái'}: làm công thức sang ${right ? 'phải' : 'trái'}.`,
    };
  }
  const out = setup(s, (n) => !pieceSolved(n, FR), { u: false });
  return { pre: out.length, moves: [...out, ...ALG.right.split(' ')], text: 'Tầng trên hết cạnh không có vàng: làm công thức sang phải để lấy cạnh sai ra.', focus: colorsAt(apply(s, out), FR).join('') };
}
function yellowCrossStep(s) {
  const on = (n) => SIDES.filter((f) => up(n, f) === 'U').join('');
  const cnt = on(s).length;
  const pre = cnt === 0 ? [] : setup(s, (n) => ['BL', 'RL'].includes(on(n)), { y: false });
  const text = cnt === 0 ? 'Mới có một chấm vàng: làm công thức một lần.'
    : on(apply(s, pre)) === 'RL' ? 'Có vạch vàng: để vạch nằm ngang rồi làm công thức.' : 'Có chữ L vàng: để chữ L ở góc sau bên trái rồi làm công thức.';
  return { pre: pre.length, moves: [...pre, ...ALG.cross.split(' ')], text, focus: null };
}
function edgesStep(s) {
  const good = (n) => SIDES.filter((f) => s1(n, f, 1) === center(n, f)).join('');
  const all = setup(s, (n) => good(n).length === 4, { y: false });
  if (all) return { moves: all, text: 'Xoay tầng trên cho cả bốn cạnh trùng màu tâm.', focus: null };
  const adj = setup(s, (n) => good(n) === 'RB');
  if (adj) return { pre: adj.length, moves: [...adj, ...ALG.edges.split(' ')], text: 'Hai cạnh kề nhau đã đúng: để chúng ở phía sau và bên phải, rồi làm công thức.', focus: null };
  return { moves: [...setup(s, (n) => good(n).length === 2), ...ALG.edges.split(' ')], text: 'Hai cạnh đúng nằm đối diện nhau: làm công thức một lần để chúng về kề nhau.', focus: null };
}
function placeStep(s) {
  const pre = setup(s, (n) => inPlace(n, UFR), { u: false });
  const A = ALG.place.split(' ');
  return pre ? { pre: pre.length, moves: [...pre, ...A], text: 'Góc này đã đúng chỗ (đủ ba màu): để nó ở trước bên phải, rồi làm công thức.', focus: colorsAt(apply(s, pre), UFR).join('') }
    : { moves: A, text: 'Chưa có góc nào đúng chỗ: làm công thức một lần.', focus: null };
}
/** Chặng cuối làm liền một mạch: giữa chừng hai tầng dưới trông rối, xoay xong góc cuối thì tự về. */
function twistStep(s) {
  const moves = [], T = ALG.twist.split(' ');
  let n = s;
  const go = (ms) => { for (const m of ms) { n = apply(n, m); moves.push(m); } };
  for (let i = 0; i < 4 && UCORNERS.some((p) => n[at(...p.p, 'U')] !== 'U'); i++) {
    go(setup(n, (k) => k[at(1, 1, 1, 'U')] !== 'U', { y: false }));
    while (n[at(1, 1, 1, 'U')] !== 'U') go(T);
  }
  go(setup(n, isSolved, { y: false }));
  return { moves, text: 'Để góc chưa vàng ở trước bên phải, lặp công thức tới khi mặt vàng ngửa lên. Chỉ xoay tầng trên để đổi góc.', focus: null };
}
const STEP = [daisyStep, crossStep, cornerStep, middleStep, yellowCrossStep, edgesStep, placeStep, twistStep];

/** Đưa khối về cầm vàng trên (bài học không bao giờ lật khối nên luôn đúng sẵn). Việc nhỏ tiếp theo, null khi đã xong. */
export function nextStep(s) {
  const stage = stageOf(s);
  return stage === 8 ? null : { stage, ...STEP[stage](s) };
}
/** Số bước còn lại tới khi giải xong (U2 tính một bước). */
export const stepsLeft = (s) => solve(s).steps.reduce((n, st) => n + st.moves.length, 0);
export function solve(s, until = 8) {
  const steps = [];
  for (let i = 0; i < 60 && stageOf(s) < until; i++) { const st = nextStep(s); s = apply(s, st.moves); steps.push(st); }
  return { steps, state: s };
}
