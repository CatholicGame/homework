/**
 * 🎨 Khối của em: bé chụp (camera.js) hoặc tô màu 6 mặt của khối thật, kiểm rồi trả trạng thái để app chỉ từng bước.
 * Tô thẳng trên khối 3D (tự xoay tới mặt đang tô, đúng cách cầm khối thật) hoặc trên bảng phẳng từng mặt.
 * Bảng phẳng: bốn dải màu quanh ô = tâm của mặt kề, cho biết phải cầm khối thế nào. Đang làm dở lưu trên máy này ('rubik-own', không đồng bộ).
 */
import { FACES, COLORS, STICKERS, isSolved } from './cube.js';
import { VIEW, ORDER, CELLS as cells, CENTER, resolve } from './scan.js';
import { mountCamera, canUseCamera } from './camera.js';
import { validate } from './validate.js';
import { createCubeView } from './view3d.js';
import { buddy, pickArt } from './art.js';
import { scopedKey } from '../../engine/auth.js';
import { say, sfx } from '../preschool/fx.js';

const KEY = 'rubik-own';
/** { paint: 54 kí tự đang tô, cur: khối đang giải dở hoặc null } */
export function loadOwn() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(scopedKey(KEY))); } catch { /* hỏng thì làm lại */ }
  const good = (s, extra = '') => typeof s === 'string' && s.length === 54 && [...s].every((c) => `URFDLB${extra}`.includes(c));
  return { paint: good(d?.paint, '.') ? d.paint : blank(), cur: good(d?.cur) ? d.cur : null };
}
export function saveOwn(patch) { try { localStorage.setItem(scopedKey(KEY), JSON.stringify({ ...loadOwn(), ...patch })); } catch { /* storage unavailable */ } }

const isCenter = new Set(Object.values(CENTER));
const blank = () => STICKERS.map((s, i) => (isCenter.has(i) ? s.f : '.')).join('');

const nameOf = (c) => COLORS[c].name;
const HOLD = {
  F: () => 'Cầm khối thật: tâm vàng ở trên, tâm xanh lá trước mặt. Chọn màu rồi chạm ô để tô cho giống.',
  R: (c) => `Xoay cả khối sang trái, vàng vẫn ở trên. Đây là mặt tâm ${c}. Tâm khối em khác màu thì chạm ô giữa để đổi.`,
  B: () => 'Xoay cả khối sang trái lần nữa. Đây là mặt tâm xanh dương.',
  L: (c) => `Xoay cả khối sang trái lần nữa. Đây là mặt tâm ${c}.`,
  U: () => 'Quay lại mặt xanh lá, rồi nghiêng cho mặt vàng nhìn về phía em. Xanh lá nằm ở cạnh dưới.',
  D: () => 'Lật cho mặt trắng nhìn về phía em. Xanh lá nằm ở cạnh trên.',
};

const FLAT_KEY = 'rubik-own-flat';

let shots = {}; // màu đã chụp, giữ tới khi bắt đầu giải để chụp lại được một mặt

/** Chọn cách nhập → chụp hoặc tô → onSolve(trạng thái) khi khối hợp lệ. wire: gắn nút tiếng sau mỗi lần dựng màn. Trả về hàm dọn. */
export function mountOwn(app, { bg, sound, wire, onBack, onSolve }) {
  let stop = null;
  const show = (mount) => { stop?.(); stop = null; stop = mount(); wire(); };
  const solveIt = (s) => { shots = {}; onSolve(s); };
  const paintIt = (scan) => show(() => mountPaint(app, { bg, sound, onBack, onSolve: solveIt, onCamera: canUseCamera() ? shoot : null, scan }));
  const shoot = (face) => show(() => mountCamera(app, {
    bg, sound, shots, onBack, onPaint: () => paintIt(), start: Object.keys(shots).length === 6 ? face : null,
    onDone() { const r = resolve(shots); saveOwn({ paint: r.state }); paintIt(r); },
  }));
  if (loadOwn().paint !== blank()) paintIt();
  else show(() => mountPick(app, { bg, sound, onBack, onCamera: () => shoot(), onPaint: () => paintIt() }));
  return () => stop?.();
}

function mountPick(app, { bg, sound, onBack, onCamera, onPaint }) {
  const cam = canUseCamera();
  app.innerHTML = `<div class="rb rb-play rb-own"><div class="rb-bg">${bg}</div>
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Về lộ trình">‹</button><h1>🎨 Khối của em</h1>${sound}</header>
    <div class="rb-pick"><button type="button" data-pick="camera"${cam ? '' : ' disabled'}>${pickArt('camera')}<b>📷 Chụp 6 mặt</b><small>${cam ? 'App nhìn màu giúp em. Ảnh chỉ đọc trên máy này, không gửi đi đâu.' : 'Trình duyệt này chưa cho dùng camera.'}</small></button>
      <button type="button" data-pick="paint">${pickArt('paint')}<b>🎨 Tô từng ô</b><small>Em nhìn khối thật rồi tô cho giống.</small></button></div></div>`;
  const on = (q, fn) => { app.querySelector(q).onclick = fn; };
  on('[data-act="back"]', onBack);
  on('[data-pick="camera"]', () => { sfx.tap(); onCamera(); });
  on('[data-pick="paint"]', () => { sfx.tap(); onPaint(); });
  say('Em muốn chụp hay tô khối của em?');
  return () => {};
}

/** scan: kết quả ghép từ ảnh chụp (scan.js resolve), để bé so lại với khối thật. */
function mountPaint(app, { bg, sound, onBack, onSolve, onCamera, scan }) {
  let paint = [...loadOwn().paint], face = ORDER.find((f) => cells[f].some((i) => paint[i] === '.')) || 'F', color = 'U', bad = new Set();
  app.innerHTML = `<div class="rb rb-play rb-own"><div class="rb-bg">${bg}</div>
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Về lộ trình">‹</button><h1>🎨 Khối của em</h1><button type="button" class="rb-swap" data-act="flat"></button>${sound}</header>
    <div class="rb-main"><section class="rb-stage"><div class="rb-cube"></div><div class="rb-face"></div></section>
      <section class="rb-side"><div class="rb-say">${buddy()}<p></p></div>
        <div class="rb-colors">${FACES.map((c) => `<button type="button" data-c="${c}" aria-label="Màu ${nameOf(c)}" style="--c:${COLORS[c].hex}"><i></i><b></b></button>`).join('')}</div>
        <div class="rb-tabs">${ORDER.map((f) => `<button type="button" data-f="${f}"><span class="rb-mini">${cells[f].map((i) => `<i data-i="${i}"></i>`).join('')}</span><b></b></button>`).join('')}</div>
        <div class="rb-acts"><button type="button" data-act="prev">‹ Trước</button>${onCamera ? '<button type="button" data-act="camera">📷 Chụp</button>' : ''}<button type="button" data-act="wipe">🧹 Xóa mặt</button><button type="button" data-act="next"></button></div>
      </section></div></div>`;
  const $ = (q) => app.querySelector(q), A = (k) => $(`[data-act="${k}"]`);
  const tell = (t) => { $('.rb-say p').textContent = t; say(t); };
  const view = createCubeView($('.rb-cube'), { state: paint.join(''), paint: true, onTap: (pc, i) => tap(i), onFace: turnTo });
  let flat = false;
  try { flat = localStorage.getItem(FLAT_KEY) === '1'; } catch { /* storage unavailable */ }
  const showMode = () => { $('.rb-cube').style.visibility = flat ? 'hidden' : 'visible'; $('.rb-face').style.visibility = flat ? 'visible' : 'hidden'; A('flat').textContent = flat ? '🧊 Khối 3D' : '▦ Từng mặt'; };
  const hex = (c) => (c === '.' ? '' : COLORS[c].hex);
  const mid = (f) => paint[CENTER[f]];
  const full = (f) => cells[f].every((i) => paint[i] !== '.');

  // Dựng một lần cho mỗi mặt; tô ô chỉ đổi màu, không dựng lại.
  function drawFace() {
    const near = [...VIEW[face][1]];
    $('.rb-face').innerHTML = `${near.map((f, k) => `<span class="rb-near rb-near-${k}" style="--c:${hex(mid(f))}"><em>${nameOf(mid(f))}</em></span>`).join('')}
      <div class="rb-grid">${cells[face].map((i, k) => `<button type="button" data-i="${i}" aria-label="Hàng ${Math.floor(k / 3) + 1}, cột ${(k % 3) + 1}"></button>`).join('')}</div>`;
    app.querySelectorAll('.rb-grid button').forEach((b) => { b.onclick = () => tap(Number(b.dataset.i)); });
    refresh();
  }
  function refresh() {
    view.setBad(bad); view.setState(paint.join(''));
    app.querySelectorAll('.rb-grid button, .rb-mini i').forEach((b) => {
      const i = Number(b.dataset.i), c = paint[i], grid = b.tagName === 'BUTTON';
      b.style.background = hex(c);
      b.classList.toggle('is-empty', c === '.');
      b.classList.toggle('is-bad', bad.has(i));
      if (grid) b.textContent = bad.has(i) ? '?' : isCenter.has(i) ? (face === 'R' || face === 'L' ? '⇄' : '•') : '';
    });
    app.querySelectorAll('[data-c]').forEach((b) => {
      const left = 9 - paint.filter((x) => x === b.dataset.c).length;
      b.setAttribute('aria-pressed', String(b.dataset.c === color));
      b.querySelector('b').textContent = left < 0 ? `thừa ${-left}` : left ? `còn ${left}` : 'đủ';
      b.classList.toggle('is-over', left < 0);
    });
    app.querySelectorAll('[data-f]').forEach((b) => {
      const f = b.dataset.f, wrong = cells[f].some((i) => bad.has(i));
      b.setAttribute('aria-pressed', String(f === face));
      b.querySelector('b').textContent = wrong ? '?' : full(f) ? '✓' : '';
      b.classList.toggle('is-bad', wrong);
    });
    const all = ORDER.every(full);
    A('prev').style.visibility = face === ORDER[0] ? 'hidden' : 'visible';
    A('next').textContent = all ? 'Kiểm tra ✓' : 'Mặt tiếp ›';
    A('next').disabled = !all && !full(face);
    A('next').classList.toggle('is-hot', !A('next').disabled);
  }
  function tap(i) {
    const side = STICKERS[i].f; // chạm ô của mặt kề trên khối 3D cũng tô được, khối không xoay đi
    if (isCenter.has(i)) {
      if (side !== 'R' && side !== 'L') { sfx.tap(); tell('Ô giữa là tâm, đã có sẵn màu.'); return; }
      [paint[CENTER.R], paint[CENTER.L]] = [paint[CENTER.L], paint[CENTER.R]];
      sfx.swish(); bad.clear(); saveOwn({ paint: paint.join('') }); drawFace(); tell(`Mặt này giờ có tâm ${nameOf(mid(side))}.`);
      return;
    }
    paint[i] = paint[i] === color ? '.' : color; // chạm lại cùng màu: xóa ô
    sfx.pop(0);
    bad.delete(i);
    saveOwn({ paint: paint.join('') });
    refresh();
  }
  const TOP = { U: 'B', D: 'F' }; // các mặt hông: vàng ở trên
  const compare = (f) => `Mặt tâm ${nameOf(mid(f))}, ${nameOf(mid(TOP[f] || 'U'))} ở trên. Em so với khối thật, ô nào khác thì chọn màu rồi chạm ô đó.`;
  function go(f) { face = f; view.setFace(f); drawFace(); tell(ORDER.every(full) ? compare(f) : HOLD[f](nameOf(mid(f)))); }
  /** Bé kéo khối 3D sang mặt khác: ô mặt bên dưới đổi theo ngay, thả tay mới đọc lời dặn. */
  function turnTo(f, dropped) { if (f !== face) { face = f; drawFace(); } if (dropped) tell(compare(f)); }
  function mark(list) { // viền hồng các ô nghi sai, quay tới mặt có ô đó
    bad = new Set((list || []).filter((i) => !isCenter.has(i)));
    if (bad.size && !cells[face].some((i) => bad.has(i))) face = ORDER.find((f) => cells[f].some((i) => bad.has(i)));
    view.setFace(face); drawFace();
  }
  function check() {
    const s = paint.join(''), r = validate(s);
    if (r.ok) {
      bad = new Set();
      if (isSolved(s)) { sfx.ding(); refresh(); tell('Khối này đã đủ màu rồi! Em xoay cho rối, tô lại rồi mình cùng giải.'); return; }
      sfx.ding(); saveOwn({ cur: s }); onSolve(s);
      return;
    }
    sfx.boing(); mark(r.cells); tell(r.msg);
  }
  app.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { color = b.dataset.c; sfx.tap(); refresh(); }; });
  app.querySelectorAll('[data-f]').forEach((b) => { b.onclick = () => { sfx.tap(); go(b.dataset.f); }; });
  A('back').onclick = onBack;
  if (onCamera) A('camera').onclick = () => { sfx.tap(); onCamera(face); };
  A('flat').onclick = () => { sfx.tap(); flat = !flat; try { localStorage.setItem(FLAT_KEY, flat ? '1' : '0'); } catch { /* storage unavailable */ } showMode(); };
  A('prev').onclick = () => { sfx.tap(); go(ORDER[ORDER.indexOf(face) - 1]); };
  A('wipe').onclick = () => { sfx.swish(); cells[face].forEach((i) => { if (!isCenter.has(i)) paint[i] = '.'; bad.delete(i); }); saveOwn({ paint: paint.join('') }); refresh(); };
  A('next').onclick = () => { sfx.tap(); if (ORDER.every(full)) check(); else go(ORDER.find((f, k) => k > ORDER.indexOf(face) && !full(f)) || ORDER.find((f) => !full(f))); };
  if (import.meta.env.DEV) window.__rubikOwn = { view, cells, order: ORDER, paint: () => paint.join('') };
  showMode();
  if (!scan) go(face);
  else if (scan.ok) {
    mark(scan.doubt);
    tell(bad.size ? `App nhận đủ 6 mặt, còn ${bad.size} ô viền hồng nhìn chưa rõ. Em so với khối thật rồi bấm Kiểm tra.` : 'App nhận đủ 6 mặt rồi. Em so với khối thật, giống thì bấm Kiểm tra.');
  } else {
    const r = validate(scan.state);
    mark(r.cells);
    tell(bad.size ? 'Có ô app nhìn chưa đúng. Em tô lại các ô viền hồng, hoặc chọn mặt đó rồi bấm Chụp.' : 'App chưa ghép được khối. Em so từng mặt với khối thật, mặt nào khác thì bấm Chụp để chụp lại.');
  }
  return () => view.dispose();
}
