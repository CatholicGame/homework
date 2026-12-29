/**
 * 🎨 Khối của em: bé chụp (camera.js) hoặc tô màu 6 mặt của khối thật, kiểm rồi trả trạng thái để app chỉ từng bước.
 * Tô thẳng trên khối 3D (tự xoay tới mặt đang tô, đúng cách cầm khối thật) hoặc trên bảng phẳng từng mặt.
 * Bảng phẳng: bốn dải màu quanh ô = tâm của mặt kề, cho biết phải cầm khối thế nào. Đang làm dở lưu trên máy này ('rubik-own', không đồng bộ);
 * khối đã lưu nằm trong 'rubik-v1' (store.js), đồng bộ theo tài khoản.
 */
import { FACES, COLORS, STICKERS, isSolved } from './cube.js';
import { VIEW, ORDER, CELLS as cells, CENTER, resolve } from './scan.js';
import { mountCamera, canUseCamera, LETTER } from './camera.js';
import { validate } from './validate.js';
import { createCubeView } from './view3d.js';
import { buddy, pickArt } from './art.js';
import { cubePic } from './pics.js';
import { ic } from './icons.js';
import { loadCubes, putCubes, dropCubes } from './store.js';
import { scopedKey } from '../../engine/auth.js';
import { pullIfStale } from '../../engine/cloudSync.js';
import { say, sfx } from '../preschool/fx.js';

const KEY = 'rubik-own';
/** { paint: 54 kí tự đang tô, cur: khối đang giải dở hoặc null, n: số bước đã xoay của khối đó, first: khối đó lúc bắt đầu giải, way: 'slow' từng chặng | 'fast' giải nhanh | 'live' giải nhanh có camera, fast: { from, moves, since } dãy giải nhanh đang theo, list: khối đã lưu [{ t: lúc lưu, s: 54 kí tự, c: màu [r, g, b] camera đọc ở từng ô }] mới nhất trước, id: t của khối đang mở } */
export function loadOwn() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(scopedKey(KEY))); } catch { /* hỏng thì làm lại */ }
  const good = (s, extra = '') => typeof s === 'string' && s.length === 54 && [...s].every((c) => `URFDLB${extra}`.includes(c));
  if (Array.isArray(d?.list)) { // bản cũ lưu khối ngay ở đây, chỉ trên máy: chuyển một lần sang phần đồng bộ
    putCubes(d.list.filter((x) => good(x?.s) && x.t));
    delete d.list;
    try { localStorage.setItem(scopedKey(KEY), JSON.stringify(d)); } catch { /* storage unavailable */ }
  }
  const list = loadCubes();
  return { paint: good(d?.paint, '.') ? d.paint : blank(), cur: good(d?.cur) ? d.cur : null, n: d?.n || 0, first: good(d?.first) ? d.first : null, way: d?.way || null, fast: good(d?.fast?.from) && Array.isArray(d.fast.moves) && Array.isArray(d.fast.since) ? d.fast : null, list, id: d?.id || null };
}
export function saveOwn(patch) { const { list, ...mine } = loadOwn(); try { localStorage.setItem(scopedKey(KEY), JSON.stringify({ ...mine, ...patch })); } catch { /* storage unavailable */ } }

const isCenter = new Set(Object.values(CENTER));
const blank = () => STICKERS.map((s, i) => (isCenter.has(i) ? s.f : '.')).join('');

const isFull = (s) => !s.includes('.');
/** Lưu khối đã đủ màu (chỉ trạng thái, không có ảnh). Đang mở một khối đã lưu thì sửa vào khối đó. */
function keep(s, c) {
  const { list, id } = loadOwn(), old = list.find((x) => x.t === id);
  if (old) { putCubes([{ ...old, s, ...(c && { c }) }]); return; }
  const same = list.find((x) => x.s === s), t = same?.t || Date.now();
  if (!same || c) putCubes([{ t, s, c }]); // chụp lại ra đúng khối cũ: vẫn giữ màu camera vừa đọc
  saveOwn({ id: t });
}
/** Khối đang mở thành JSON để gửi người khác xem: chữ cái màu từng mặt (từng hàng từ trên xuống), kết quả kiểm, màu camera đọc được. */
export function cubeJson(s) {
  const { list, id } = loadOwn(), x = list.find((y) => y.t === id), r = validate(s);
  const faces = Object.fromEntries(ORDER.map((f) => [LETTER[s[CENTER[f]]], [0, 3, 6].map((k) => cells[f].slice(k, k + 3).map((i) => LETTER[s[i]] || '.').join('')).join(' ')]));
  return JSON.stringify({ app: 'rubik', v: 1, time: new Date(x?.t || Date.now()).toISOString(), faces, state: s, check: r.ok ? 'ok' : [r.kind, r.why].filter(Boolean).join(':'), ...(x?.c && { rgb: x.c }) });
}
/** Xóa khối đã lưu; khối đó đang mở ở màn tô thì bỏ luôn, kẻo lần sau tự lưu lại. */
function drop(times) {
  const { list, paint, id } = loadOwn(), gone = list.filter((x) => times.includes(x.t));
  const open = gone.some((x) => x.t === id || x.s === paint);
  dropCubes(times);
  if (open) saveOwn({ paint: blank(), id: null });
}
/** Nút xóa, bỏ cuộc: bấm lần hai trong 3 giây mới làm. */
export function sure(b, done, ask = 'Xóa?') {
  b.onclick = () => {
    if (b.classList.contains('is-sure')) { sfx.swish(); done(); return; }
    const label = b.innerHTML;
    sfx.tap(); b.classList.add('is-sure'); b.textContent = ask;
    setTimeout(() => { b.classList.remove('is-sure'); b.innerHTML = label; }, 3000);
  };
}
const when = (t) => { const d = new Date(t), p = (n) => String(n).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())}, ${d.getDate()}/${d.getMonth() + 1}`; };
const nameOf = (c) => COLORS[c].name;
const HOLD = {
  F: () => 'Cầm khối thật: tâm vàng ở trên, tâm xanh lá trước mặt. Chọn màu rồi chạm ô để tô cho giống.',
  R: (c) => `Xoay cả khối sang trái, vàng vẫn ở trên. Đây là mặt tâm ${c}. Tâm khối em khác màu thì chạm ô giữa để đổi.`,
  B: () => 'Xoay cả khối sang trái lần nữa. Đây là mặt tâm xanh dương.',
  L: (c) => `Xoay cả khối sang trái lần nữa. Đây là mặt tâm ${c}.`,
  U: () => 'Quay lại mặt xanh lá, rồi nghiêng cho mặt vàng nhìn về phía em. Xanh lá nằm ở cạnh dưới.',
  D: () => 'Lật cho mặt trắng nhìn về phía em. Xanh lá nằm ở cạnh trên.',
};

/** Lời chỉ cách chỉnh khối thật (validate.js fix). */
const HOW = {
  goc: ({ cw }) => `Trên khối thật, vặn riêng góc viền hồng ${cw ? 'xuôi' : 'ngược'} chiều kim đồng hồ một nấc. Vặn xong bấm nút xanh.`,
  lat: () => 'Có một viên cạnh bị lật. Em nhờ người lớn nhấc viên viền hồng ra, lật lại rồi lắp vào. Xong bấm nút xanh.',
  doi: () => 'Hai viên cạnh nằm nhầm chỗ. Em nhờ người lớn nhấc hai viên viền hồng ra, đổi chỗ rồi lắp vào. Xong bấm nút xanh.',
};

const FLAT_KEY = 'rubik-own-flat';

let shots = {}; // màu đã chụp, giữ tới khi bắt đầu giải để chụp lại được một mặt

/** Chọn cách nhập → chụp hoặc tô → onSolve(trạng thái) khi khối hợp lệ. wire: gắn nút tiếng sau mỗi lần dựng màn. Trả về hàm dọn. */
export function mountOwn(app, { sound, wire, edit, onBack, onSolve, onResume }) {
  let stop = null;
  const show = (mount) => { stop?.(); stop = null; stop = mount(); wire(); };
  const solveIt = (s) => { shots = {}; onSolve(s); };
  const paintIt = (scan) => show(() => mountPaint(app, { sound, onBack: () => pick(), onSolve: solveIt, onCamera: canUseCamera() ? shoot : null, scan }));
  const shoot = (face) => show(() => mountCamera(app, {
    sound, shots, onBack: () => pick(), onPaint: () => paintIt(), start: Object.keys(shots).length === 6 ? face : null,
    onDone() { const r = resolve(shots); const c = Object.fromEntries(ORDER.map((f) => [f, shots[f].map((v) => v.map(Math.round))])); saveOwn({ paint: r.state }); keep(r.state, c); paintIt(r); },
  }));
  function pick(quiet = false) {
    const { paint, id, list } = loadOwn();
    if (isFull(paint)) {
      if (id && !list.some((x) => x.t === id)) saveOwn({ paint: blank(), id: null }); // khối này vừa bị xóa ở máy khác
      else keep(paint); // khối chụp / tô xong mà chưa vào danh sách lưu
    }
    const seen = JSON.stringify(loadCubes());
    show(() => mountPick(app, {
      sound, onBack, onResume, again: () => pick(true), quiet, onPulled() { if (JSON.stringify(loadCubes()) !== seen) pick(true); },
      onCamera() { shots = {}; saveOwn({ id: null }); shoot(); },
      onPaint() { if (isFull(loadOwn().paint)) saveOwn({ paint: blank(), id: null }); paintIt(); }, // khối đủ màu đã nằm trong danh sách lưu
      onOpen(x) { shots = {}; saveOwn({ paint: x.s, id: x.t }); paintIt(); },
    }));
  }
  if (edit) paintIt(); else pick();
  return () => stop?.();
}

function mountPick(app, { sound, quiet, onPulled, again, onResume, onBack, onCamera, onPaint, onOpen }) {
  const cam = canUseCamera(), { paint, list, cur, n } = loadOwn(), half = paint !== blank() && !isFull(paint);
  app.innerHTML = `<div class="rb rb-play rb-own">
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Về lộ trình">${ic('back', 'only')}</button><h1>${ic('cube')}Khối của em</h1>${sound}</header>
    <div class="rb-pick"><button type="button" data-pick="camera"${cam ? '' : ' disabled'}><span class="rb-shot">${pickArt('camera')}</span><span class="rb-lt"><em>${cam ? 'Khuyên dùng' : 'Chưa dùng được'}</em><b>Chụp 6 mặt</b><small>${cam ? 'App tự đọc màu. Ảnh chỉ nằm trên máy này, không gửi đi.' : 'Trình duyệt này chưa cho dùng camera.'}</small></span>${ic('next', 'only')}</button>
      <button type="button" data-pick="paint"><span class="rb-shot">${pickArt('paint')}</span><span class="rb-lt"><em>${half ? 'Đang tô dở' : 'Không cần camera'}</em><b>Tô từng ô</b><small>${half ? 'Các ô đã tô vẫn còn, em vào tô tiếp.' : 'Em nhìn khối thật rồi chọn màu cho từng ô.'}</small></span>${ic('next', 'only')}</button></div>
    ${list.length || cur ? `<section class="rb-saved"><header><h2>Khối đã lưu</h2>${list.length ? `<button type="button" class="rb-del-all">${ic('trash')}Xóa hết</button>` : ''}</header><div>${cur ? `<span class="rb-going"><button type="button" class="rb-open">${cubePic(cur)}<span><b>Giải tiếp</b><small>Đang ở bước ${n + 1}</small></span></button><button type="button" class="rb-del" aria-label="Bỏ cuộc khối đang giải">${ic('close', 'only')}</button></span>` : ''}${list.map((x) => `<span data-t="${x.t}"><button type="button" class="rb-open" aria-label="Mở khối lưu lúc ${when(x.t)}">${cubePic(x.s)}<span><b>Mở khối</b><small>${when(x.t)}</small></span></button><button type="button" class="rb-del" aria-label="Xóa khối này">${ic('close', 'only')}</button></span>`).join('')}</div></section>` : ''}</div>`;
  const on = (q, fn) => { app.querySelector(q).onclick = fn; };
  on('[data-act="back"]', onBack);
  on('[data-pick="camera"]', () => { sfx.tap(); onCamera(); });
  on('[data-pick="paint"]', () => { sfx.tap(); onPaint(); });
  if (cur) {
    on('.rb-going .rb-open', () => { sfx.tap(); onResume(cur); });
    sure(app.querySelector('.rb-going .rb-del'), () => { saveOwn({ cur: null, n: 0 }); again(); }, 'Bỏ?');
  }
  app.querySelectorAll('.rb-saved [data-t]').forEach((e) => {
    const x = list.find((y) => String(y.t) === e.dataset.t), del = e.querySelector('.rb-del');
    e.querySelector('.rb-open').onclick = () => { sfx.tap(); onOpen(x); };
    sure(del, () => { drop([x.t]); again(); });
  });
  const all = app.querySelector('.rb-del-all');
  if (all) sure(all, () => { drop(list.map((x) => x.t)); again(); });
  if (!quiet) say('Em muốn chụp hay tô khối của em?');
  window.addEventListener('tth:cloud-pulled', onPulled); // có khối lưu ở máy khác vừa tải về
  pullIfStale();
  return () => window.removeEventListener('tth:cloud-pulled', onPulled);
}

/** scan: kết quả ghép từ ảnh chụp (scan.js resolve), để bé so lại với khối thật. */
function mountPaint(app, { sound, onBack, onSolve, onCamera, scan }) {
  let paint = [...loadOwn().paint], face = ORDER.find((f) => cells[f].some((i) => paint[i] === '.')) || 'F', color = 'U', bad = new Set();
  let fixed = null, stuck = null, was = null, busy = false; // fixed: việc bé cần chỉnh trên khối thật; stuck: kết quả kiểm chưa rõ sai ở đâu; was: khối trước khi chỉnh, đang chờ bé so lại; busy: hình đang làm mẫu
  const same = () => (stuck.why === 'khac' ? 'Chỉ chỗ lệch' : 'Giống hết rồi');
  const more = () => !validate(paint.join('')).ok;
  app.innerHTML = `<div class="rb rb-play rb-own">
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Quay lại">${ic('back', 'only')}</button><h1>${ic('cube')}Khối của em</h1><button type="button" class="rb-swap" data-act="flat"></button>${sound}</header>
    <div class="rb-main"><section class="rb-stage"><div class="rb-cube"></div><div class="rb-face"></div>
        <button type="button" class="rb-peek rb-json" data-act="json">${ic('send')}Gửi khối</button>
        <div class="rb-result rb-send" hidden><h2>Gửi khối này</h2><p>Chỉ có màu các ô, không có ảnh.</p><div><button type="button" data-send="file">${ic('save')}Tải tệp</button><button type="button" data-send="copy">${ic('copy')}Chép</button>${navigator.share ? `<button type="button" data-send="share">${ic('send')}Gửi</button>` : ''}</div><button type="button" class="rb-shut" data-send="shut" aria-label="Đóng">${ic('close', 'only')}</button></div></section>
      <section class="rb-side"><div class="rb-say">${buddy()}<p></p></div>
        <div class="rb-colors">${FACES.map((c) => `<button type="button" data-c="${c}" aria-label="Màu ${nameOf(c)}" style="--c:${COLORS[c].hex}"><i></i><b></b></button>`).join('')}</div>
        <div class="rb-tabs">${ORDER.map((f) => `<button type="button" data-f="${f}"><span class="rb-mini">${cells[f].map((i) => `<i data-i="${i}"></i>`).join('')}</span><b></b></button>`).join('')}</div>
        <div class="rb-acts"><button type="button" data-act="prev">${ic('back')}Trước</button>${onCamera ? `<button type="button" data-act="camera">${ic('camera')}Chụp</button>` : ''}<button type="button" data-act="wipe">${ic('eraser')}Xóa mặt</button><button type="button" data-act="next"></button></div>
      </section></div></div>`;
  const $ = (q) => app.querySelector(q), A = (k) => $(`[data-act="${k}"]`);
  const tell = (t) => { $('.rb-say p').textContent = t; say(t); };
  const view = createCubeView($('.rb-cube'), { state: paint.join(''), paint: true, onTap: (pc, i) => tap(i), onFace: turnTo });
  let flat = false;
  try { flat = localStorage.getItem(FLAT_KEY) === '1'; } catch { /* storage unavailable */ }
  const showMode = () => { $('.rb-cube').style.visibility = flat ? 'hidden' : 'visible'; $('.rb-face').style.visibility = flat ? 'visible' : 'hidden'; A('flat').innerHTML = flat ? `${ic('cube')}Khối 3D` : `${ic('grid')}Từng mặt`; if (flat) $('.rb-send').hidden = true; A('json').style.visibility = !flat && !was && ORDER.every(full) ? 'visible' : 'hidden'; };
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
    view.setBad(was ? new Set(was.fix.cells) : bad); view.setState(paint.join(''));
    app.querySelectorAll('.rb-grid button, .rb-mini i').forEach((b) => {
      const i = Number(b.dataset.i), c = paint[i], grid = b.tagName === 'BUTTON';
      b.style.background = hex(c);
      b.classList.toggle('is-empty', c === '.');
      b.classList.toggle('is-bad', bad.has(i));
      if (grid) b.innerHTML = bad.has(i) ? '?' : isCenter.has(i) ? (face === 'R' || face === 'L' ? ic('flip', 'only') : '•') : '';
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
      b.querySelector('b').innerHTML = wrong ? '?' : full(f) ? ic('check', 'only') : '';
      b.classList.toggle('is-bad', wrong);
    });
    const all = ORDER.every(full);
    A('json').style.visibility = all && !flat && !was ? 'visible' : 'hidden';
    if (!all) $('.rb-send').hidden = true;
    const wide = !!(fixed || stuck); // nút xanh ghi dài: bớt nút phụ cho đủ chỗ
    A('prev').hidden = wide;
    A('prev').style.visibility = !was && face === ORDER[0] ? 'hidden' : 'visible';
    A('prev').innerHTML = was ? `${ic('undo')}Chưa giống` : `${ic('back')}Trước`;
    A('wipe').hidden = !!was || wide; // bước so lại chỉ còn hai nút lớn
    A('next').classList.toggle('is-wide', wide);
    if (onCamera) A('camera').hidden = !!was;
    const go1 = was ? (!busy && more() ? 'Tiếp' : 'Bắt đầu giải') : fixed ? (fixed.kind === 'goc' ? 'Đã vặn góc, tiếp' : 'Đã lắp lại, tiếp') : stuck ? same() : all ? 'Kiểm tra' : 'Mặt tiếp';
    A('next').innerHTML = `${go1}${ic(go1 === 'Kiểm tra' ? 'check' : 'next', 'end')}`;
    A('next').disabled = busy || (!all && !full(face));
    A('prev').disabled = busy;
    A('next').classList.toggle('is-hot', !A('next').disabled);
  }
  function tap(i) {
    if (was) { if (!busy) tell('Khối thật khác hình thì em bấm Chưa giống.'); return; }
    const side = STICKERS[i].f; // chạm ô của mặt kề trên khối 3D cũng tô được, khối không xoay đi
    fixed = null; stuck = null;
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
  const compare = (f) => `Mặt tâm ${nameOf(mid(f))}, ${nameOf(mid(TOP[f] || 'U'))} ở trên. ${stuck ? 'Ô nào khác thì sửa. Giống cả 6 mặt thì bấm ' + same() + '.' : `Em so với khối thật, ô nào khác thì ${was ? 'bấm Chưa giống' : 'chọn màu rồi chạm ô đó'}.`}`;
  function go(f) { face = f; view.setFace(f); drawFace(); tell(ORDER.every(full) ? compare(f) : HOLD[f](nameOf(mid(f)))); }
  /** Bé kéo khối 3D sang mặt khác: ô mặt bên dưới đổi theo ngay, thả tay mới đọc lời dặn. */
  function turnTo(f, dropped) { if (f !== face) { face = f; drawFace(); } if (dropped) tell(compare(f)); }
  function mark(list) { // viền hồng các ô nghi sai, quay tới mặt có ô đó
    bad = new Set((list || []).filter((i) => !isCenter.has(i)));
    if (bad.size && !cells[face].some((i) => bad.has(i))) face = ORDER.find((f) => cells[f].some((i) => bad.has(i)));
    view.setFace(face); drawFace();
  }
  /** Nhận kết quả kiểm chưa giải được: góc vặn thì chỉ ngay; loại khác nghi nhầm màu trước, bé bấm Giống hết rồi mới chỉ viên cần chỉnh. */
  function hold(r) { fixed = r.why === 'goc' ? r.fix : null; stuck = r.why && r.why !== 'goc' ? r : null; mark(r.cells); }
  function ask(fix, lead = '') { fixed = fix; stuck = null; face = 'F'; mark(fix.cells); tell(lead + HOW[fix.kind](fix)); }
  /** Bé đã chỉnh khối thật: hình làm theo rồi chờ bé so lại; chưa lưu gì cho tới khi bấm Bắt đầu giải. */
  async function mended() {
    was = { paint, fix: fixed }; fixed = null; busy = true; bad = new Set();
    if (flat) { flat = false; showMode(); }
    face = 'F'; drawFace();
    tell('Em nhìn chỗ viền hồng trên hình.');
    await view.setFace('F');
    await view.mend(was.fix);
    busy = false; paint = [...was.fix.state]; refresh();
    tell(`Khối thật bây giờ phải giống hình này. Em so các ô viền hồng. Giống rồi thì bấm ${more() ? 'Tiếp' : 'Bắt đầu giải'}.`);
  }
  function undoMend() { const { fix } = was; paint = was.paint; was = null; ask(fix, 'Hình trở lại như trước. '); }
  function check() {
    if (fixed) { mended(); return; }
    if (stuck) { ask(stuck.fix, stuck.todo > 1 ? `Chỗ 1 trên ${stuck.todo}. ` : ''); return; }
    if (was) {
      const { fix } = validate(paint.join(''));
      was = null;
      if (fix) { ask(fix, 'Chỗ tiếp theo. '); return; }
      saveOwn({ paint: paint.join('') });
    }
    const s = paint.join(''), r = validate(s);
    keep(s);
    if (r.ok) {
      bad = new Set();
      if (isSolved(s)) { sfx.ding(); refresh(); tell('Khối này đã đủ màu rồi! Em xoay cho rối, tô lại rồi mình cùng giải.'); return; }
      sfx.ding(); saveOwn({ cur: s, first: s, n: 0, way: null, fast: null }); onSolve(s);
      return;
    }
    sfx.boing(); hold(r); tell(r.msg);
  }
  app.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { color = b.dataset.c; sfx.tap(); refresh(); }; });
  app.querySelectorAll('[data-f]').forEach((b) => { b.onclick = () => { if (busy) return; sfx.tap(); go(b.dataset.f); }; });
  A('back').onclick = onBack;
  if (onCamera) A('camera').onclick = () => { sfx.tap(); onCamera(face); };
  A('flat').onclick = () => { if (busy) return; sfx.tap(); flat = !flat; try { localStorage.setItem(FLAT_KEY, flat ? '1' : '0'); } catch { /* storage unavailable */ } showMode(); };
  A('json').onclick = () => { sfx.tap(); $('.rb-send').hidden = false; };
  app.querySelectorAll('[data-send]').forEach((b) => {
    b.onclick = async () => {
      sfx.tap();
      const how = b.dataset.send, json = cubeJson(paint.join(''));
      try {
        if (how === 'file') {
          const a = document.createElement('a'), url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
          a.href = url; a.download = `rubik-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`;
          document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
          tell('Đã tải tệp JSON của khối.');
        } else if (how === 'copy') { await navigator.clipboard.writeText(json); tell('Đã chép JSON. Dán vào tin nhắn là gửi được.'); }
        else if (how === 'share') await navigator.share({ title: 'Khối Rubik', text: json });
      } catch (e) { if (e?.name === 'AbortError') return; tell('Máy này chưa làm được cách đó. Em thử nút bên cạnh.'); return; }
      $('.rb-send').hidden = true;
    };
  });
  A('prev').onclick = () => { sfx.tap(); if (was) { undoMend(); return; } go(ORDER[ORDER.indexOf(face) - 1]); };
  A('wipe').onclick = () => { sfx.swish(); cells[face].forEach((i) => { if (!isCenter.has(i)) paint[i] = '.'; bad.delete(i); }); saveOwn({ paint: paint.join('') }); refresh(); };
  A('next').onclick = () => { sfx.tap(); if (ORDER.every(full)) check(); else go(ORDER.find((f, k) => k > ORDER.indexOf(face) && !full(f)) || ORDER.find((f) => !full(f))); };
  if (import.meta.env.DEV) window.__rubikOwn = { view, cells, order: ORDER, paint: () => paint.join('') };
  showMode();
  if (!scan) go(face);
  else if (scan.ok) {
    mark(scan.doubt);
    tell(bad.size ? `App nhận đủ 6 mặt, còn ${bad.size} ô viền hồng nhìn chưa rõ. Em so với khối thật rồi bấm Kiểm tra.` : 'App nhận đủ 6 mặt và đã lưu khối. Em so với khối thật, giống thì bấm Kiểm tra.');
  } else {
    const r = validate(scan.state);
    hold(r);
    tell(r.why ? r.msg : bad.size ? 'Có ô app nhìn chưa đúng. Em tô lại các ô viền hồng, hoặc chọn mặt đó rồi bấm Chụp.' : 'App chưa ghép được khối. Em so từng mặt với khối thật, mặt nào khác thì bấm Chụp để chụp lại.');
  }
  return () => view.dispose();
}
