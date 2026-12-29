/**
 * 🧊 Tập xoay Rubik 3×3: lộ trình 11 bài từ làm quen tới giải cả khối, học trên khối 3D (docs/rubik/thiet-ke.md).
 *   rubik/cube.js     mô hình khối, phép xoay      rubik/solver.js  bộ giải từng việc nhỏ (gợi ý 💡)
 *   rubik/view3d.js   khối 3D, kéo để xoay         rubik/lessons.js nội dung bài      rubik/store.js tiến độ
 *   rubik/own.js      🎨 Khối của em: tô màu khối thật, camera.js + scan.js chụp 6 mặt   rubik/validate.js kiểm khối tô có giải được không
 * Kiểm dữ liệu: node scripts/check-rubik.mjs. Trang thử: scripts/rubik-dev.html
 */
import '../styles/preschool.css'; // pháo giấy (fx.js rain)
import '../styles/rubik.css';
import { SOLVED, apply, scramble, invert, parse, quarters, center } from './rubik/cube.js';
import { STAGES, stageOf, daisyCount, nextStep, solve, stepsLeft } from './rubik/solver.js';
import { createCubeView } from './rubik/view3d.js';
import { LESSONS, PARTS, moveName } from './rubik/lessons.js';
import { WHY } from './rubik/why.js';
import { load, saveStep, markDone, addSolve, bestTime, mmss } from './rubik/store.js';
import { mountOwn, loadOwn, saveOwn, sure } from './rubik/own.js';
import { mountWatch } from './rubik/watch.js';
import { mountLive } from './rubik/live.js';
import { canUseCamera } from './rubik/camera.js';
import { pic } from './rubik/pics.js';
import { buddy, moveIcon } from './rubik/art.js';
import { ic } from './rubik/icons.js';
import { awardFixedStars } from '../engine/stars.js';
import { getProfileGrade } from '../engine/profile.js';
import { say, stopSpeaking, sfx, rain, isMuted, setMuted } from './preschool/fx.js';

const FULL = { id: 'full', title: 'Giải cả khối', stars: 5, steps: [{ say: 'Khối đã trộn. Giải lần lượt 8 chặng, vàng luôn ở trên. Bí thì bấm Gợi ý.', practice: 'full', rounds: 1 }] };
/** 🎨 Khối của em: khối trên màn hình đi song song khối thật, nên không bao giờ tự lùi hay nhảy trạng thái. */
const own = (start) => ({ id: 'own', title: 'Khối của em', stars: 5, start, steps: [{ say: '', practice: 'own', rounds: 1 }] });
const PAD = ['L', "L'", 'U', "U'", 'F', "F'", 'y', "R'", 'R', "D'", 'D', "B'", 'B', "y'"];
const KIND = { tam: 'tâm', canh: 'cạnh', goc: 'góc' };
const PAGE = 8;

/** Theo dõi bé có đi đúng dãy bước không. U2 nhận hai lần xoay cùng chiều, chiều nào cũng được. */
function tracker(tokens, pre = 0) {
  let i = 0, half = null;
  return {
    tokens, pre,
    get i() { return i; },
    get done() { return i >= tokens.length; },
    get next() { return half || (tokens[i]?.[1] === '2' ? tokens[i][0] : tokens[i]) || null; },
    get half() { return !!half; },
    feed(m) {
      const want = tokens[i];
      if (!want) return false;
      if (want[1] !== '2') { if (m !== want) return false; i++; return true; }
      if (m[0] !== want[0]) return false;
      if (!half) { half = m; return true; }
      if (half !== m) { half = null; return true; } // quay ngược lại: như chưa xoay
      half = null; i++; return true;
    },
  };
}

/** So các bước đã xoay với kế hoạch: đi đúng tới đâu, phần lệch `rest` cần xoay ngược lại. */
function locate(plan, since) {
  const t = tracker(plan.moves, plan.pre);
  let k = 0;
  while (k < since.length && !t.done && t.feed(since[k])) k++;
  return { t, keep: since.slice(0, k), rest: since.slice(k) };
}

/** ⚡ Dãy giải nhanh của một khối (fast.js), tính ở luồng riêng; nhớ khối vừa hỏi. */
let worker = null, asked = { state: '', job: null }, askId = 0;
function quick(state) {
  if (asked.state === state) return asked.job;
  const here = () => import('./rubik/fast.js').then((m) => m.solveFast(state)); // máy không có Worker
  const job = new Promise((done) => {
    try {
      worker ||= new Worker(new URL('./rubik/fastWorker.js', import.meta.url), { type: 'module' });
      const id = ++askId, w = worker;
      const got = (e) => { if (e.data.id !== id) return; off(); done(e.data.moves); };
      const bad = () => { off(); worker = null; done(here()); };
      const off = () => { w.removeEventListener('message', got); w.removeEventListener('error', bad); };
      w.addEventListener('message', got); w.addEventListener('error', bad);
      w.postMessage({ id, state });
    } catch { done(here()); }
  }).catch(() => null);
  asked = { state, job };
  return job;
}
/** Tên bước nhìn trong gương (camera trước): trái phải đổi chỗ. */
const mirrored = (t) => t.replace(/trái|phải/gi, (w) => ({ trái: 'phải', phải: 'trái', Trái: 'Phải', Phải: 'Trái' }[w]));

/** Khối trộn đã làm xong đúng `k` chặng, tâm xanh lá trước mặt. */
function practiceState(k) {
  for (;;) {
    let s = apply(SOLVED, scramble(20));
    if (k) s = solve(s, k).state;
    while (center(s, 'F') !== 'F') s = apply(s, 'y');
    if (stageOf(s) === k && (k || daisyCount(s) <= 1)) return s;
  }
}

export function render(app, onBack) {
  const grade = Math.max(1, getProfileGrade() || 3);
  let cleanup = null;
  const clear = () => { cleanup?.(); cleanup = null; stopSpeaking(); };
  const soundIcon = () => ic(isMuted() ? 'mute' : 'sound', 'only');
  const sound = () => `<button type="button" class="rb-round" data-act="sound" aria-label="Bật tắt tiếng">${soundIcon()}</button>`;
  const wireSound = () => { const b = app.querySelector('[data-act="sound"]'); b.onclick = () => { setMuted(!isMuted()); b.innerHTML = soundIcon(); }; };

  // ── Lộ trình ──
  function showMap() {
    clear();
    const d = load(), next = LESSONS.find((l) => !d.done[l.id]), best = bestTime(d), n = Object.keys(d.solves).length;
    app.innerHTML = `<div class="rb rb-map">
      <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Quay lại">${ic('back', 'only')}</button><h1>${pic('full')}Tập xoay Rubik</h1><span class="rb-count">${LESSONS.filter((l) => d.done[l.id]).length}/${LESSONS.length} bài</span>${sound()}</header>
      <div class="rb-cards">${[...LESSONS, FULL].map((l, i) => { const ok = d.done[l.id]; return `
        <button type="button" class="rb-lesson${ok ? ' is-done' : ''}${l === next ? ' is-next' : ''}" data-id="${l.id}"><span class="rb-shot">${pic(l.id)}${ok ? `<i>${ic('check', 'only')}</i>` : ''}</span><span class="rb-lt"><em>${l === next ? `${ic('play')}Học tiếp` : l === FULL ? 'Thử thách' : `${i + 1}. ${PARTS[l.part]}`}</em><b>${l.title}</b><small>${l === FULL ? (n ? `Đã giải ${n} lần${best != null ? `, nhanh nhất ${mmss(best)}` : ''}. Thử phá kỉ lục.` : 'Ghép 8 chặng đã học để giải một khối trộn bất kì, có bấm giờ.') : l.sub}</small></span></button>`; }).join('')}</div>
      <div class="rb-bottom"><button type="button" class="rb-full rb-mine" data-own>${pic('own')}<span class="rb-lt"><b>Giải khối của em</b><small>Đưa khối thật trước camera, app chỉ em xoay từng bước</small></span><span class="rb-mark">${ic('next', 'only')}</span></button></div></div>`;
    app.querySelector('.is-next')?.scrollIntoView({ block: 'center' }); // điện thoại: danh sách cuộn được
    app.querySelector('[data-own]').onclick = () => { sfx.tap(); showPaint(); };
    app.querySelector('[data-act="back"]').onclick = () => { clear(); onBack(); };
    app.querySelectorAll('[data-id]').forEach((b) => { b.onclick = () => { sfx.tap(); openLesson(b.dataset.id === 'full' ? FULL : LESSONS.find((l) => l.id === b.dataset.id)); }; });
    wireSound();
    app.scrollTop = 0;
  }

  // ── 🎨 Khối của em ──
  function showPaint(edit = false) {
    clear();
    cleanup = mountOwn(app, { sound: sound(), wire: wireSound, edit, onBack: showMap, onSolve: (s) => openLesson(own(s)), onResume: (s) => openLesson(own(s)) });
  }

  /** 📖 Xem và hiểu: chạy lời giải từng chặng của khối `state` kèm giải thích. */
  function showWatch(state, onBack) {
    clear();
    cleanup = mountWatch(app, {
      sound: sound(), state, onBack,
      onPractice(k) { const L = LESSONS.find((l) => l.steps.some((x) => x.practice === k)); openLesson(L, L.steps.findIndex((x) => x.practice === k)); },
      onTry: () => openLesson(FULL),
    });
    wireSound();
  }

  // ── Một bài ──
  function openLesson(L, startAt = null) {
    clear();
    const saved = load();
    let idx = startAt ?? (saved.done[L.id] ? 0 : Math.min(saved.step[L.id] || 0, L.steps.length - 1));
    app.innerHTML = `<div class="rb rb-play">
      <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Về lộ trình">${ic('back', 'only')}</button><h1>${pic(L.id)}${L.title}</h1>${L.id === 'own' ? '<button type="button" class="rb-count rb-total" aria-label="Đổi cách giải"></button>' : ''}
        <span class="rb-dots">${L.steps.length > 1 ? L.steps.map((_, i) => `<i data-dot="${i}"></i>`).join('') : ''}</span>${sound()}</header>
      <div class="rb-main"><section class="rb-stage"><div class="rb-flag"></div><div class="rb-cube"></div>${L.id === 'own' ? '<div class="rb-face rb-live"></div>' : ''}
          <button type="button" class="rb-peek" data-act="peek" aria-pressed="false">${ic('eye')}Mặt sau</button>${WHY[L.id] ? '<button type="button" class="rb-peek rb-because" data-act="why" hidden></button>' : ''}<div class="rb-result" hidden></div></section>
        <section class="rb-side"><div class="rb-say">${buddy()}<p></p></div><div class="rb-strip"></div>
          <div class="rb-pad">${PAD.map((m) => `<button type="button" data-m="${m}" aria-label="${moveName(m)}">${moveIcon(m)}<b>${m === 'y' || m === "y'" ? 'Cả khối' : m.replace("'", '’')}</b></button>`).join('')}<div class="rb-why" hidden><header><b></b></header><p></p></div></div>
          <div class="rb-acts"><button type="button" data-act="prev">${ic('back')}Trước</button><button type="button" data-act="undo">${ic('undo')}Lùi</button><button type="button" data-act="redo"></button><button type="button" data-act="hint">${ic('bulb')}Gợi ý</button><button type="button" data-act="next">Tiếp${ic('next', 'end')}</button></div>
        </section></div></div>`;
    const $ = (q) => app.querySelector(q);
    const A = (k) => $(`[data-act="${k}"]`);
    const sayEl = $('.rb-say p'), strip = $('.rb-strip'), flag = $('.rb-flag'), result = $('.rb-result');

    const mine = L.id === 'own';
    let made = 0, later = 0;                          // khối của em: số bước đã xoay, số bước sau dãy đang chỉ
    const left = () => (track ? track.tokens.length - track.i : 0) + later;
    const drawTotal = () => { const all = made + left(); $('.rb-total').textContent = `Bước ${Math.min(made + 1, all)}/${all}`; };
    let way = null, fast = null, choosing = false, live = null, mirror = false; // khối của em: cách giải, dãy giải nhanh tính từ cp, đang chọn cách, camera
    const persist = () => saveOwn({ cur, n: made, way, fast: fast && { from: cp.state, moves: fast, since } });
    const planNow = () => (fast ? { moves: fast, pre: 0, focus: null, text: '' } : nextStep(cp.state));
    let step = null, cur = SOLVED, run = 0, dead = false, finished = false;
    let track = null, follow = false;                // dãy bước đang theo (bài mẫu hoặc gợi ý)
    let cp = null, since = [], past = [];             // mốc an toàn gần nhất, các bước từ mốc, mọi bước (để lùi)
    let round = 0, hinted = false, t0 = 0, clock = 0, tapped = null;
    const view = createCubeView($('.rb-cube'), { state: cur, onMove: (m) => (m ? push(m) : tell('Hàng giữa đứng yên. Em kéo hàng hoặc cột ở ngoài cùng.')), onTap });
    const show = (on, ...keys) => keys.forEach((k) => { A(k).hidden = !on; A(k).style.visibility = 'visible'; }); // nút bước này không dùng thì bỏ khỏi hàng
    const fade = (...keys) => keys.forEach((k) => { A(k).style.visibility = 'hidden'; }); // hết lượt: ẩn mà giữ chỗ, hàng nút không nhảy
    const tell = (text, voice = text) => { sayEl.textContent = text; say(voice); };
    const setCube = (s) => { cur = s; view.setState(s); };

    // Hàng đợi bước xoay: bé bấm nhanh vẫn chạy đủ, từng bước một.
    let queue = [], pumping = false;
    function push(m) { if (!finished && !choosing && queue.length < 12) { queue.push(m); pump(); } }
    async function pump() {
      if (pumping) return;
      pumping = true;
      while (queue.length && !dead) {
        const m = queue.shift(), r = run;
        sfx.swish();
        const nx = apply(cur, m);
        await view.turn(m, nx, queue.length ? 170 : 300);
        if (dead) return;
        if (r !== run) { view.setState(cur); continue; }
        cur = nx;
        await after(m, r);
      }
      pumping = false;
    }
    /** Máy tự xoay một dãy (xem mẫu, lùi lại). */
    async function play(moves, ms, onEach) {
      const r = run;
      pumping = true; queue = [];
      for (let i = 0; i < moves.length; i++) {
        onEach?.(i);
        const nx = apply(cur, moves[i]);
        await view.turn(moves[i], nx, ms);
        if (dead) return false;
        if (r !== run) { pumping = false; view.setState(cur); return false; }
        cur = nx;
      }
      pumping = false;
      return true;
    }

    // ── 💡 Vì sao? ── nằm đúng chỗ bảng nút xoay: hiện sẵn ở bước chỉ xem, tự mở khi xoay xong công thức, còn lại bé bấm nút để mở.
    const entry = () => [WHY[L.id]?.[idx] || ''].flat(), because = () => entry().at(-1), spoken = (t) => t.replace(/([RLUDFB])’/g, '$1 phẩy');
    function showWhy(on) {
      const text = because(), pad = on && !!text;
      $('.rb-pad').classList.toggle('is-why', pad);
      $('.rb-why').hidden = !pad;
      if (pad) { $('.rb-why b').innerHTML = `${ic('bulb')}${entry().length > 1 ? entry()[0] : idx ? 'Vì sao?' : 'Vì sao học bài này?'}`; $('.rb-why p').textContent = text; }
      const b = A('why');
      if (!b) return;
      b.hidden = !text || !(step.follow || step.practice != null); // bước chỉ xem thì ô Vì sao luôn hiện sẵn
      b.innerHTML = pad ? `${ic('pad')}Nút xoay` : `${ic('bulb')}Vì sao?`;
      b.setAttribute('aria-pressed', String(pad));
    }

    // ── dải công thức ──
    function drawStrip() {
      if (!track) { strip.innerHTML = ''; return; }
      const blind = follow && step.blind, n = track.tokens.length, now = Math.min(track.i, n - 1);
      const page = Math.floor(now / PAGE), pages = Math.ceil(n / PAGE);
      strip.innerHTML = `<div class="rb-chips">${track.tokens.slice(page * PAGE, (page + 1) * PAGE).map((m, k) => {
        const i = page * PAGE + k, c = i < track.i ? 'is-past' : i === track.i ? 'is-now' : '';
        return `<span class="rb-chip ${c}${track.pre && i === track.pre ? ' is-start' : ''}">${m[0] === 'y' ? ic('redo', 'only') : m[0]}${m[1] ? `<sup>${m[1] === '2' ? '2' : '’'}</sup>` : ''}</span>`;
      }).join('')}</div><div class="rb-now">${track.done ? 'Xong!' : blind ? 'Đọc kí hiệu rồi xoay' : `<b>${moveName(track.next)}</b>${track.tokens[track.i][1] === '2' ? ` (${track.half ? 2 : 1}/2)` : ''}`}${pages > 1 ? `<small>${track.i}/${n} bước</small>` : ''}</div>`;
      const target = blind ? null : track.next;
      if (live) { // camera: chữ to, không kí hiệu; nhìn trong gương thì trái phải đổi chỗ
        const todo = track.tokens.slice(track.i).flatMap((m, k) => (m[1] !== '2' ? [m] : k === 0 && track.half ? [track.next] : [m[0], m[0]]));
        const text = target ? (mirror ? mirrored(moveName(target)) : moveName(target)) : 'Xong!', two = track.tokens[track.i]?.[1] === '2';
        strip.innerHTML = `<div class="rb-big"><b>${text}</b>${two ? `<small>${track.half ? 2 : 1}/2</small>` : ''}</div>`;
        if (target && live.ready) say(two && track.half ? 'Thêm một lần nữa' : two ? `${text}, hai lần` : text);
        live.expect(cur, todo);
      }
      app.querySelectorAll('.rb-pad button').forEach((b) => b.classList.toggle('is-hot', !!target && b.dataset.m === target));
      view.setArrow(target);
      if (mine) { A('next').disabled = track.done; }
    }
    function dropTrack() {
      track = null;
      view.setArrow(null); view.setGlow(step?.glow || null);
      app.querySelectorAll('.rb-pad .is-hot').forEach((b) => b.classList.remove('is-hot'));
      drawStrip();
      if (mine) A('next').disabled = true;
      if (step?.practice != null) idleStrip();
    }
    function idleStrip() {
      const st = STAGES[Math.min(cp.stage, 7)];
      strip.innerHTML = `<div class="rb-goal"><span>${pic(st.id)}</span><b>${st.title}</b></div>`;
    }
    function drawFlag() {
      if (fast) flag.innerHTML = ''; else if (step.practice === 'full' || mine) flag.innerHTML = STAGES.map((s, i) => `<i class="${i < cp.stage ? 'is-done' : i === cp.stage ? 'is-now' : ''}" title="${s.title}">${i + 1}</i>`).join('') + (mine ? '' : '<b class="rb-clock">0:00</b>');
      else flag.innerHTML = step.rounds ? `<b>Khối ${Math.min(round + 1, step.rounds)}/${step.rounds}</b>` : '';
    }

    // ── sau mỗi bước của bé ──
    async function after(m, r) {
      if (follow && track) {
        const h = track.half;
        if (!track.feed(m)) {
          queue = [];
          sfx.boing();
          tell(step.blind ? 'Chưa đúng kí hiệu này. Em nhìn lại chữ đang sáng.' : `Chưa đúng. Bước này là: ${moveName(track.next)}.`);
          await play(invert(m), 260);
          return;
        }
        if (!h || track.i) drawStrip();
        if (track.done) { sfx.ding(); follow = false; view.setArrow(null); showWhy(true); canNext('Đúng rồi!', spoken(because())); }
        return;
      }
      if (step.practice == null) return;
      past.push({ m, cp, since: [...since], made, fast });
      const st = stageOf(cur), goal = step.practice === 'full' || mine ? 8 : step.practice + 1;
      const up = !fast && st > cp.stage;
      if (!fast && st >= cp.stage) { cp = { state: cur, stage: st }; since = []; } else if (since.length && since[since.length - 1] === invert(m)[0]) since.pop(); else since.push(m);
      if (mine) { afterOwn(m, st, up); return; }
      if (track) {
        if (!track.feed(m)) { dropTrack(); tell('Bước này khác gợi ý. Em cứ làm tiếp, hoặc bấm Gợi ý để chỉ lại.'); }
        else if (track.done) { sfx.ding(); dropTrack(); if (st < goal) tell('Xong một việc. Em tìm việc tiếp theo.'); }
        else drawStrip();
      }
      if (st >= goal) { roundDone(); return; }
      if (up) {
        if (track) dropTrack();
        sfx.ding(); drawFlag(); idleStrip();
        tell(`Xong ${STAGES[st - 1].title}! Tiếp theo: ${STAGES[st].title}.`);
      }
    }

    // Khối của em: lúc nào cũng có sẵn bước tiếp theo trên màn hình.
    function afterOwn(m, st, up) {
      const i0 = track?.i, ok = !!track?.feed(m);
      if (!ok || track.i > i0) made++; // U2 xoay nửa chừng chưa tính
      persist();
      if (st >= 8) { later = 0; roundDone(); return; }
      if (up) { sfx.ding(); drawFlag(); }
      if (ok && !track.done) { drawStrip(); drawTotal(); return; }
      planOwn(up ? (n) => `Xong ${STAGES[st - 1].title}! Còn ${n} bước. ` : '');
    }
    /** Chỉ việc tiếp theo từ đúng trạng thái khối thật đang có. */
    function planOwn(lead = '') {
      let plan = planNow(), { t, rest } = locate(plan, since);
      if (fast && rest.length > 8) { goFast(way); return; }
      later = (fast ? fast.length : stepsLeft(cp.state)) - (rest.length ? t.i : plan.moves.length);
      if (rest.length > 8) { // lệch quá xa: tính lại từ chính khối đang có
        cp = { state: cur, stage: stageOf(cur) }; since = [];
        plan = nextStep(cur); t = tracker(plan.moves, plan.pre);
        later = stepsLeft(cur) - plan.moves.length;
        drawFlag();
      } else if (rest.length) {
        plan = { focus: plan.focus, text: rest.length > 1 ? 'Các bước vừa rồi khác lời chỉ. Em xoay ngược lại theo mũi tên.' : 'Bước vừa rồi khác lời chỉ. Em xoay ngược lại theo mũi tên.' };
        t = tracker(invert(rest));
      }
      track = t;
      view.setGlow(plan.focus);
      drawStrip(); drawTotal();
      const text = (typeof lead === 'function' ? lead(left()) : lead) + plan.text;
      if (text) tell(text); else if (!live || live.ready) sayEl.textContent = live ? 'Em xoay tiếp theo mũi tên, giữ mặt trước nhìn vào camera.' : 'Em xoay tiếp theo mũi tên rồi bấm Đã xoay.';
    }
    /** Chọn cách giải: mở ở khối mới, hoặc khi chạm vào số bước. */
    function choose() {
      if (finished || pumping) return;
      choosing = true;
      const cam = canUseCamera(), slow = made + stepsLeft(cur), mark = (w) => (way === w ? ' is-on' : '');
      result.innerHTML = `<h2>Em muốn giải cách nào?</h2><div>
        <button type="button" data-w="live" class="${mark('live')}"${cam ? '' : ' disabled'}><b>${ic('video')}Camera nhìn em xoay</b><small data-n>${cam ? '… bước' : 'chưa có camera'}</small></button>
        <button type="button" data-w="fast" class="${mark('fast')}"><b>${ic('bolt')}Giải nhanh</b><small data-n>… bước</small></button>
        <button type="button" data-w="slow" class="${mark('slow')}"><b>${ic('steps')}Học từng chặng</b><small>${slow - made} bước</small></button>
        <button type="button" data-w="watch"><b>${ic('book')}Xem và hiểu vì sao</b><small>app chạy mẫu</small></button></div>`;
      result.classList.add('rb-ways'); result.hidden = false;
      result.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => { sfx.tap(); if (b.dataset.w === 'watch') showWatch(cur, () => openLesson(own(cur))); else if (b.dataset.w === 'slow') goSlow(); else goFast(b.dataset.w); }; });
      quick(cur).then((ms) => { if (!dead && choosing) result.querySelectorAll(':is([data-w=live], [data-w=fast]):not(:disabled) [data-n]').forEach((e) => { e.textContent = ms ? `${ms.length} bước` : 'chưa tìm được'; if (!ms) e.parentElement.disabled = true; }); });
      if (!track) strip.innerHTML = '<div class="rb-goal"><b>Chọn cách giải</b></div>';
      tell('Khối này giải được rồi! Em chọn cách giải.');
    }
    async function goFast(w, note) {
      const s = cur;
      choosing = true; // khoá nút xoay trong lúc tính
      result.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      sayEl.textContent = 'App đang tìm đường ngắn nhất…';
      const ms = await quick(s);
      if (dead || s !== cur) return;
      if (!ms) { goSlow(); return; }
      way = w; fast = ms; cp = { state: cur, stage: stageOf(cur) }; since = []; past = [];
      begin();
      if (note) tell(note);
    }
    function goSlow() { way = 'slow'; fast = null; cp = { state: cur, stage: stageOf(cur) }; since = []; past = []; begin(); }
    function begin() {
      choosing = false; result.hidden = true;
      persist(); drawFlag();
      setLive(way === 'live');
      if (live) { planOwn(); tell('Đặt máy đứng yên. Đưa mặt trước của khối vào khung cho giống hình, vàng ở trên.'); return; }
      planOwn(fast ? () => `Xoay theo mũi tên rồi bấm Đã xoay, luôn cầm tâm vàng ở trên. Khối còn rối tới mấy bước cuối.` : (n) => `Còn ${n} bước là xong. Xoay khối thật theo hình rồi bấm Đã xoay. `);
    }
    /** Camera nằm ở chỗ khối 3D, khối 3D xuống chỗ bảng nút xoay. */
    function setLive(on) {
      if (on === !!live) return;
      live?.dispose(); live = null; mirror = false;
      const box = $('.rb-cube'), pad = $('.rb-pad');
      app.querySelector('.rb-play').classList.toggle('is-live', on);
      if (on) pad.after(box); else $('.rb-stage').insertBefore(box, $('.rb-live'));
      box.classList.toggle('is-mirror', false);
      if (!on) return;
      live = mountLive($('.rb-live'), {
        onTurn: (ms) => { if (!pumping && !queue.length) ms.forEach(push); },
        onMirror: (m) => { mirror = m; box.classList.toggle('is-mirror', m); if (track) drawStrip(); },
        onNote(kind) {
          if (kind === 'ready') { sfx.ding(); sayEl.textContent = 'App thấy khối rồi! Em xoay theo mũi tên, giữ mặt trước nhìn vào camera.'; if (track) drawStrip(); }
          else if (kind === 'blind') { sayEl.textContent = 'Bước này mặt trước không đổi màu. Xoay xong em bấm Đã xoay.'; if (live?.ready) say('Bước này xoay xong em bấm Đã xoay', { queue: true }); }
          else tell('App chưa nhận ra khối. Em đưa mặt trước vào khít 9 ô, giữ yên, so với hình 3D. Xoay xong cũng có thể bấm Đã xoay.');
        },
        onFail(denied) { goFast('fast', `${denied ? 'Camera đang bị chặn.' : 'Máy không mở được camera.'} Em xoay theo hình rồi bấm Đã xoay.`); },
      });
    }

    async function hint() {
      if (finished || pumping || !cp) return;
      hinted = true;
      if (track) { say(moveName(track.next)); return; }
      const plan = nextStep(cp.state);
      let { t, keep, rest } = locate(plan, since), lead = '';
      if (rest.length) {
        // Có bước lệch khỏi công thức: khối tự xoay ngược phần lệch rồi chỉ tiếp.
        lead = 'Có bước chưa đúng công thức, mình xoay ngược lại. ';
        if (rest.length <= 16) { if (!(await play(invert(rest), 150))) return; since = keep; } else { setCube(cp.state); since = []; t = tracker(plan.moves, plan.pre); }
        past = [];
      }
      track = t;
      view.setGlow(plan.focus);
      drawStrip();
      tell(lead + plan.text);
    }

    function onTap(pc) {
      if (!step?.tap || finished) return;
      if (pc.kind !== step.tap.kind) { sfx.boing(); tell(`Đây là ${KIND[pc.kind]}, có ${pc.faces.length} màu. Em tìm ${KIND[step.tap.kind]}.`); return; }
      if (tapped.has(pc)) return;
      tapped.add(pc);
      sfx.pop(tapped.size);
      view.setDim((p) => tapped.has(p));
      drawTap();
      if (tapped.size >= step.tap.n) canNext('Đúng rồi!');
    }
    const drawTap = () => { strip.innerHTML = `<div class="rb-goal"><span class="rb-taps">${Array.from({ length: step.tap.n }, (_, i) => `<i${i < tapped.size ? ' class="is-on"' : ''}></i>`).join('')}</span></div>`; };

    function canNext(praise, more = '') {
      A('next').disabled = false;
      A('next').classList.add('is-hot');
      if (praise) tell(praise, more ? `${praise} ${more}` : praise);
    }
    async function demo() {
      const r = run, ms = 560;
      setCube(apply(SOLVED, step.from || ''));
      const tk = parse(step.demo);
      if (step.demoText) { track = tracker(tk); }
      const ok = await play(tk, ms, (i) => { if (track) { drawStrip(); track.feed(tk[i][1] === '2' ? tk[i][0] : tk[i]); if (tk[i][1] === '2') track.feed(tk[i][0]); } });
      if (ok && r === run) { if (track) drawStrip(); app.querySelectorAll('.rb-pad .is-hot').forEach((b) => b.classList.remove('is-hot')); view.setArrow(null); }
    }

    // ── mở một bước ──
    function openStep(i) {
      idx = i; run++; queue = []; step = L.steps[i];
      follow = false; track = null; finished = false; round = 0; cp = null; tapped = new Set();
      clearInterval(clock);
      result.hidden = true;
      saveStep(L.id, i);
      const reach = load().done[L.id] ? L.steps.length : load().step[L.id] || 0;
      app.querySelectorAll('[data-dot]').forEach((d, k) => { d.className = k === i ? 'is-now' : k < i ? 'is-past' : k <= reach ? 'is-open' : ''; d.onclick = () => { if (k <= reach) openStep(k); }; });
      view.setArrow(null); view.setDim(step.dim || null); view.setGlow(step.glow || null);
      show(i > 0, 'prev'); show(false, 'undo', 'redo', 'hint'); show(true, 'next');
      A('next').disabled = false; A('next').classList.remove('is-hot');
      A('next').innerHTML = `${i === L.steps.length - 1 ? 'Xong' : 'Tiếp'}${ic('next', 'end')}`;
      strip.innerHTML = ''; drawFlag0();
      app.querySelectorAll('.rb-pad .is-hot').forEach((b) => b.classList.remove('is-hot'));
      const look = !step.follow && step.practice == null;
      showWhy(look);
      tell(step.say, [step.voice || step.say, look && spoken(because())].filter(Boolean).join(' '));
      if (mine) { startOwn(); return; }
      if (step.practice != null) { newRound(); return; }
      setCube(apply(SOLVED, step.from || ''));
      if (step.demo) {
        show(true, 'redo'); A('redo').innerHTML = `${ic('play')}Xem lại`;
        const r = run; setTimeout(() => { if (r === run && !dead) demo(); }, 900);
      } else if (step.follow) {
        follow = true;
        track = tracker(Array(step.times || 1).fill(parse(step.follow)).flat());
        drawStrip();
        show(true, 'redo'); A('redo').innerHTML = `${ic('redo')}Làm lại`;
        A('next').disabled = true;
      } else if (step.tap) { drawTap(); A('next').disabled = true; }
      else if (step.ask) {
        A('next').disabled = true;
        strip.innerHTML = `<div class="rb-opts">${step.ask.opts.map((o, k) => `<button type="button" data-k="${k}">${o}</button>`).join('')}</div>`;
        strip.querySelectorAll('button').forEach((b) => {
          b.onclick = () => {
            const right = Number(b.dataset.k) === step.ask.a;
            strip.querySelectorAll('button').forEach((x) => { x.disabled = true; x.classList.toggle('is-right', Number(x.dataset.k) === step.ask.a); });
            if (right) sfx.ding(); else { b.classList.add('is-wrong'); sfx.boing(); }
            canNext(); tell(`${right ? 'Đúng rồi!' : 'Chưa đúng.'} ${step.ask.why}`);
          };
        });
      }
    }
    const drawFlag0 = () => { flag.innerHTML = ''; };

    function startOwn() {
      setCube(L.start); since = []; past = []; hinted = true;
      cp = { state: cur, stage: stageOf(cur) }; 
      { const o = loadOwn(), f = o.fast; made = o.n; way = o.way; if (way && way !== 'slow') { if (f && apply(f.from, f.since) === cur) { cp = { state: f.from, stage: 0 }; since = [...f.since]; fast = f.moves; } else way = null; } }
      $('.rb-total').onclick = () => { if (choosing) { if (way) { choosing = false; result.hidden = true; } } else { sfx.tap(); choose(); } };
      drawFlag();
      show(true, 'undo', 'redo', 'hint'); A('prev').hidden = true; A('hint').className = 'rb-quit'; A('hint').textContent = 'Bỏ cuộc'; A('redo').innerHTML = `${ic('brush')}Tô lại`; A('next').innerHTML = `Đã xoay${ic('check', 'end')}`;
      if (way) begin(); else { $('.rb-total').textContent = 'Cách giải'; A('next').disabled = true; choose(); }
    }
    function newRound() {
      run++; queue = []; finished = false; hinted = false; result.hidden = true; past = []; since = [];
      const full = step.practice === 'full';
      setCube(practiceState(full ? 0 : step.practice));
      cp = { state: cur, stage: full ? 0 : step.practice };
      dropTrack(); drawFlag();
      show(false, 'next'); show(true, 'undo', 'redo', 'hint'); A('redo').innerHTML = `${ic('shuffle')}Khối khác`;
      clearInterval(clock);
      if (full) {
        t0 = Date.now();
        clock = setInterval(() => { const c = flag.querySelector('.rb-clock'); if (c && !finished) c.textContent = mmss(Math.floor((Date.now() - t0) / 1000)); }, 500);
      }
    }
    function card(title, sub, buttons) {
      result.innerHTML = `<h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}<div>${buttons.map((b, i) => `<button type="button" data-b="${i}">${b[0]}</button>`).join('')}</div>`;
      result.classList.remove('rb-ways');
      result.querySelectorAll('button').forEach((b) => { b.onclick = () => { sfx.tap(); buttons[Number(b.dataset.b)][1](); }; });
      result.hidden = false;
    }
    function roundDone() {
      finished = true; queue = []; round++;
      if (track) dropTrack();
      drawFlag();
      fade('undo', 'redo', 'hint');
      if (mine) {
        const first = loadOwn().first;
        fade('next'); $('.rb-total').textContent = `Xong ${made} bước`; setLive(false); saveOwn({ cur: null, n: 0, way: null, fast: null, paint: '', id: null }); // khối tô sau là khối mới, không ghi đè khối vừa giải
        rain(); sfx.fanfare(); award();
        tell('Khối thật của em đã đủ màu! Giỏi quá!');
        card('Khối của em xong rồi!', '', [['Lộ trình', showMap], [`${ic('cube')}Khối mới`, () => showPaint()], ...(first ? [[`${ic('book')}Học tự giải`, () => showWatch(first, () => showPaint())]] : [])]);
        return;
      }
      if (step.practice === 'full') {
        clearInterval(clock);
        const s = Math.max(1, Math.round((Date.now() - t0) / 1000)), { best, isBest } = addSolve(s, hinted);
        flag.querySelector('.rb-clock').textContent = mmss(s);
        rain(); sfx.fanfare(); award();
        tell('Em đã giải cả khối Rubik!');
        card(`${ic('trophy')}Giải xong cả khối!`, `Thời gian ${mmss(s)}${hinted ? ', có dùng gợi ý' : isBest ? ', kỉ lục mới!' : ''}${best != null && !isBest ? `. Nhanh nhất ${mmss(best)}` : ''}`, [['Lộ trình', showMap], [`${ic('shuffle')}Khối mới`, () => { round = 0; newRound(); }]]);
        return;
      }
      if (round < step.rounds) {
        sfx.ding(); tell('Giỏi lắm! Thử thêm một khối nữa.');
        card(`${ic('check')}Xong khối ${round}/${step.rounds}`, hinted ? 'Khối sau em thử ít bấm gợi ý hơn.' : 'Em tự làm không cần gợi ý!', [[`Khối tiếp${ic('next', 'end')}`, newRound]]);
      } else lessonDone();
    }
    const award = () => { if (markDone(L.id)) awardFixedStars(`rubik${grade}:${L.id}`, L.stars); };
    function lessonDone() {
      finished = true;
      rain(); sfx.fanfare(); award();
      const nx = LESSONS[LESSONS.indexOf(L) + 1];
      tell(nx ? `Xong bài ${L.title}! Bài tiếp theo: ${nx.title}.` : 'Em học xong hết các bài rồi! Giờ thử giải cả khối.');
      card(`${ic('check')}Xong bài ${L.title}`, nx ? `Tiếp theo: ${nx.title}` : 'Tiếp theo: Giải cả khối', [['Lộ trình', showMap], [`Học tiếp${ic('next', 'end')}`, () => openLesson(nx || FULL)]]);
    }

    app.querySelectorAll('.rb-pad button').forEach((b) => { b.onclick = () => push(b.dataset.m); });
    A('back').onclick = mine ? () => showPaint() : showMap; // khối của em: về danh sách khối, khối đang giải nằm ở đó để vào tiếp
    A('prev').onclick = () => { sfx.tap(); openStep(idx - 1); };
    if (A('why')) A('why').onclick = () => { sfx.tap(); const on = $('.rb-why').hidden; showWhy(on); if (on) say(spoken(because())); else stopSpeaking(); };
    A('next').onclick = () => {
      sfx.tap();
      if (finished) return;
      if (mine) { // một lần bấm = một ô trên dải (U2 xoay luôn hai lần)
        if (pumping || choosing || !track?.next) return;
        const m = track.next, twice = track.tokens[track.i][1] === '2' && !track.half;
        push(m); if (twice) push(m);
        return;
      }
 if (idx < L.steps.length - 1) openStep(idx + 1); else lessonDone();
    };
    if (mine) sure(A('hint'), () => { saveOwn({ cur: null, n: 0 }); showPaint(); }, 'Bỏ thật?');
    else A('hint').onclick = hint;
    A('redo').onclick = () => { sfx.tap(); if (mine) { let s = cur; while (center(s, 'F') !== 'F') s = apply(s, 'y'); saveOwn({ paint: s, id: null }); showPaint(true); return; } if (step.practice != null) newRound(); else if (step.demo) { if (!pumping) demo(); } else openStep(idx); };
    A('undo').onclick = async () => {
      if (finished || pumping || choosing || !past.length) return;
      const p = past.pop();
      if (track) dropTrack();
      if (!(await play(invert(p.m), 200))) return;
      ({ cp, since, made } = p); if (mine) fast = p.fast; // về đúng mốc của lúc trước khi xoay
      if (mine) { persist(); drawFlag(); planOwn('Hình lùi một bước. Xoay khối thật về giống hình. '); return; }
      drawFlag(); idleStrip();
    };
    A('peek').onclick = () => { const on = A('peek').getAttribute('aria-pressed') !== 'true'; A('peek').setAttribute('aria-pressed', String(on)); A('peek').innerHTML = `${ic('eye')}${on ? 'Mặt trước' : 'Mặt sau'}`; view.setPeek(on).then(() => { if (track && !dead) drawStrip(); }); };
    const onKey = (e) => { const k = e.key.toUpperCase(); if (e.ctrlKey || e.altKey || e.metaKey || !'RLUDFBY'.includes(k) || k.length !== 1) return; push((k === 'Y' ? 'y' : k) + (e.shiftKey ? "'" : '')); };
    window.addEventListener('keydown', onKey);
    wireSound();
    cleanup = () => { dead = true; run++; live?.dispose(); clearInterval(clock); window.removeEventListener('keydown', onKey); view.dispose(); };
    if (import.meta.env.DEV) window.__rubik = { push, hint, openStep, state: () => cur, plan: () => nextStep(cp.state), cp: () => cp, since: () => since, track: () => track, busy: () => pumping, finished: () => finished, setCube: (s) => { setCube(s); cp = { state: s, stage: stageOf(s) }; since = []; past = []; } };
    openStep(idx);
  }

  if (import.meta.env.DEV) window.__rubikOpen = (id, step) => openLesson(id === 'full' ? FULL : LESSONS.find((l) => l.id === id), step);
  loadOwn(); // khối lưu từ bản cũ được chuyển sang phần đồng bộ ngay
  showMap();
  return clear;
}
