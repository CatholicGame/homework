/**
 * 🌍 Bé Học Tiếng Anh: dạng lượt chơi của data8.js. Bé chưa biết đọc: lời dặn bằng tiếng Việt, từ và câu hỏi bằng tiếng Anh
 * (engine/speakEn.js, giọng Azure Emma), trả lời bằng cách chạm hình. Khung cảnh, thẻ, giỏ dùng chung với play7.js.
 *   enLearn  chạm từng hình để nghe từ và một câu mẫu (hiện chữ dưới hình để bố mẹ đọc theo).
 *   enListen nghe câu hỏi, chạm đúng hình; các hình đứng yên suốt lượt (sets: mỗi màn một nhóm hình).
 *   enPairs  lật thẻ tìm hai hình giống nhau, lật thẻ nào nghe từ đó.
 *   enShadow nghe từ, nhìn hình ở trên, chạm đúng cái bóng.
 *   enGive   "Give me three apples!": chạm từng món trên khay, món bay vào giỏ, đếm bằng tiếng Anh.
 *   enPlace  "Put the cat under the box!": chạm chỗ đặt mèo (trên, trong, dưới).
 *   enSort   từng hình hiện ở giữa, chạm giỏ đúng nhóm.
 * Tắt tiếng thì chữ tiếng Anh hiện ở nút loa để vẫn chơi được.
 */
import '../../styles/preschool-color.css';
import '../../styles/preschool-english.css';
import { FIELD_BACKDROP } from '../grade3Games/art/birds.js';
import { injectArtCss, playArt } from './flash/art.js';
import { W, NUM } from './english/words.js';
import { cratePic, catPic, SPEAKER, SPOTS } from './english/art.js';
import { sfx, flyTo, whenQuiet, stopSpeaking, isMuted } from './fx.js';
import { sayEnSeq, prefetchEn, setEnVoice } from '../../engine/speakEn.js';

const player = (fn) => (ctx) => { injectArtCss(); fn(ctx, voiceOf(ctx)); };
export const PLAYERS8 = {
  enLearn: player(playLearn), enListen: player(playListen), enPairs: player(playPairs), enShadow: player(playShadow),
  enGive: player(playGive), enPlace: player(playPlace), enSort: player(playSort),
};

/** DEV: một lần chạm đúng (kịch bản thử gọi window.__pk8auto; __pk8wrong: một lần chạm sai). */
const devAuto = (fn, bad) => { if (import.meta.env.DEV) { window.__pk8auto = fn; window.__pk8wrong = bad; } };
const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const one = (a) => a[Math.floor(Math.random() * a.length)];
const PRAISE = ['Good job!', 'Well done!', 'Great!', 'Excellent!'];
const PRAISE_VI = ['Giỏi quá! Bé nghe đúng hết rồi!', 'Hoan hô! Bé nghe tiếng Anh giỏi lắm!', 'Tuyệt vời! Bé làm đúng hết rồi!'];
const WRONG_VI = 'Chưa đúng rồi, bé nghe lại!';
/** "It's a dog." không hợp khi đếm: "Give me one apple!" / "Give me three apples!" */
const giveLine = (w, n) => w.give || `Give me ${NUM[n]} ${n > 1 ? w.many : w.word}!`;

/**
 * Giọng của lượt chơi: lời dặn tiếng Việt (Thỏ) và câu tiếng Anh không bao giờ nói đè nhau.
 *   en(list, onEnd)      đọc các câu tiếng Anh, cắt ngang mọi lời đang đọc.
 *   intro(vi, lines)     Thỏ dặn xong thì đọc câu tiếng Anh; chạm Thỏ thì nghe lại cả hai.
 *   no(el, lines)        chạm sai: Thỏ nói tiếng Việt rồi đọc lại câu hỏi.
 *   win(vi)              khen tiếng Anh, rồi xong lượt.
 */
function voiceOf(ctx) {
  let stopSeq = null, wait = null, pending = null, timer = 0;
  setEnVoice();
  prefetchEn(PRAISE, { low: true });
  const stop = () => { stopSeq?.(); stopSeq = null; wait?.(); wait = null; clearTimeout(timer); pending = null; };
  const finish = () => { const f = pending; pending = null; stopSeq = null; f?.(); };
  const en = (lines, onEnd = null) => {
    stop();
    stopSpeaking();
    pending = onEnd;
    if (isMuted()) { timer = setTimeout(finish, 700); return; }
    stopSeq = sayEnSeq(lines, { onEnd: finish });
  };
  // Tắt tiếng giữa câu: dừng ngay nhưng lượt chơi vẫn đi tiếp.
  const onMute = () => { if (isMuted() && stopSeq) { const f = pending; stop(); f?.(); } };
  window.addEventListener('pk-mute', onMute);
  ctx.addCleanup(() => { stop(); window.removeEventListener('pk-mute', onMute); });
  const then = (fn, min = 300) => { wait = whenQuiet(() => { wait = null; fn(); }, { min, gap: 250 }); };
  let again = null;
  const intro = (vi, lines) => {
    again = () => { stop(); ctx.talk(vi); then(() => { const l = lines(); if (l) en(l); }); };
    again();
    const mascot = document.querySelector('#pk-mascot');
    if (mascot) mascot.onclick = () => { sfx.tap(); again(); };
  };
  return {
    en, stop, intro,
    no(el, lines) { stop(); ctx.wrong(el, WRONG_VI); then(() => en(lines)); },
    win(vi = one(PRAISE_VI)) { en([one(PRAISE)], () => ctx.solve(vi)); },
  };
}

// ── Khung cảnh, thẻ hình ─────────────────────────────────────────────────
const scene = (cls, inner) => `
  <div class="pk7 pk8 ${cls}">
    <div class="pk7-scene">${FIELD_BACKDROP}<div class="pk7-ground"></div><div class="pk7-play">${inner}</div></div>
  </div>`;
/** Lưới chia đều. side = có cột nút loa bên trái (ngang): từ 4 hình xếp hai hàng để hình to hơn. */
const gridVars = (n, side = false) => {
  const lc = n <= (side ? 3 : 5) ? n : Math.ceil(n / 2);
  const pc = n <= 3 ? 1 : side && n > 6 ? 3 : 2;
  return `--lc:${lc};--lr:${Math.ceil(n / lc)};--pc:${pc};--pr:${Math.ceil(n / pc)}`;
};
const picOf = (w, cls = '') => `<span class="pk7-pic ${cls}"${w.pic.c ? ` style="--c:${w.pic.c}"` : ''}>${w.pic.svg}</span>`;
const TICK = '<span class="pk7-tick" aria-hidden="true">✓</span>';
const TAPME = '<span class="pk7-tapme" aria-hidden="true">👆</span>';
/** Nút loa: nghe lại câu hỏi; chấm tròn = số câu của lượt. */
const askBtn = (dots) => `
  <button type="button" class="pk7-target pk8-ask" aria-label="Nghe lại câu hỏi">
    <span class="pk8-speaker">${SPEAKER}</span><span class="pk8-line"></span><span class="pk7-dots" style="--d:${dots}">${'<i></i>'.repeat(dots)}</span>
  </button>`;
/** Nút loa: hiện chữ khi tắt tiếng, chạm để nghe lại. */
function bindAsk(ctx, V, lines) {
  const btn = ctx.stage.querySelector('.pk8-ask');
  const text = btn.querySelector('.pk8-line');
  const draw = () => { text.textContent = isMuted() ? (lines() || []).at(-1) || '' : ''; btn.classList.toggle('is-text', isMuted()); };
  window.addEventListener('pk-mute', draw);
  ctx.addCleanup(() => window.removeEventListener('pk-mute', draw));
  btn.onclick = () => { const l = lines(); if (l) { sfx.tap(); V.en(l); } };
  const dots = [...btn.querySelectorAll('.pk7-dots i')];
  return { draw, dot: (i) => dots[i]?.classList.add('is-on'), el: btn };
}

// ── Học từ mới ───────────────────────────────────────────────────────────
function playLearn(ctx, V) {
  const { round, stage, right } = ctx;
  const list = round.words.map(k => W[k]);
  list.forEach(w => prefetchEn([cap(w.word), w.say]));
  stage.innerHTML = scene('pk8-learn', `
    <div class="pk7-grid" style="${gridVars(list.length)}">
      ${list.map((w, k) => `<button type="button" class="pk7-card" data-k="${k}" aria-label="${w.word}: ${w.vi}">${picOf(w)}<span class="pk7-iname">${w.word}</span>${TICK}${TAPME}</button>`).join('')}
    </div>`);
  const cards = [...stage.querySelectorAll('.pk7-card')];
  const seen = new Set();
  let done = false;
  const hint = () => { const n = cards.find((_, k) => !seen.has(k)); cards.forEach(b => b.classList.toggle('is-hint', b === n)); };
  const tapCard = (b, k) => {
    const fresh = !seen.has(k);
    seen.add(k);
    b.classList.add('is-found');
    hint();
    playArt(b.querySelector('.pk7-pic'));
    if (fresh) right(b); else sfx.tap();
    V.en([cap(list[k].word), list[k].say], () => { if (!done && seen.size === list.length) { done = true; V.win('Giỏi quá! Bé đã nghe hết các từ mới!'); } });
  };
  cards.forEach((b, k) => { b.onclick = () => tapCard(b, k); });
  hint();
  devAuto(() => cards.find((_, k) => !seen.has(k))?.click());
  V.intro(round.tip || 'Bé chạm vào từng hình, nghe rồi nói theo!', () => null);
}

// ── Nghe rồi chạm hình ───────────────────────────────────────────────────
function playListen(ctx, V) {
  const { round, stage, right } = ctx;
  const sets = round.sets.map(s => shuffle(s.map(k => W[k])));
  const asks = sets.flatMap((s, i) => shuffle(s).slice(0, round.ask || s.length).map(w => ({ w, i })));
  prefetchEn(asks.map(a => a.w.ask));
  prefetchEn(sets.flat().map(w => w.say), { low: true });
  stage.innerHTML = scene('pk8-listen', `${askBtn(asks.length)}<div class="pk7-grid" style="${gridVars(sets[0].length, true)}"></div>`);
  const grid = stage.querySelector('.pk7-grid');
  let q = 0, shown = -1, busy = false;
  const now = () => asks[q];
  const ask = bindAsk(ctx, V, () => now() && [now().w.ask]);
  const show = () => {
    ask.draw();
    if (shown === now().i) return;
    shown = now().i;
    grid.innerHTML = sets[shown].map((w) => `<button type="button" class="pk7-card" data-w="${w.key}" aria-label="Hình ${w.vi}">${picOf(w)}${TICK}</button>`).join('');
    grid.querySelectorAll('.pk7-card').forEach(b => { b.onclick = () => tapCard(b); });
  };
  const tapCard = (b) => {
    const w = W[b.dataset.w];
    if (busy) return;
    if (w !== now().w) { V.no(b, [w.say, now().w.ask]); return; }
    busy = true;
    b.classList.add('is-found');
    playArt(b.querySelector('.pk7-pic'));
    ask.dot(q);
    right(b);
    V.en([w.say], () => {
      q++;
      if (q === asks.length) { V.win(); return; }
      b.classList.remove('is-found');
      busy = false;
      show();
      V.en([now().w.ask]);
    });
  };
  show();
  const pick = (ok) => [...grid.children].find(b => (W[b.dataset.w] === now()?.w) === ok)?.click();
  devAuto(() => pick(true), () => pick(false));
  V.intro('Bé nghe bạn nói tiếng Anh, rồi chạm vào đúng hình!', () => (busy ? null : [now().w.ask]));
}

// ── Lật thẻ tìm cặp ──────────────────────────────────────────────────────
function playPairs(ctx, V) {
  const { round, stage, right } = ctx;
  const deck = shuffle([...round.words, ...round.words]).map(k => W[k]);
  prefetchEn(round.words.map(k => cap(W[k].word)));
  stage.innerHTML = scene('pk8-pairs', `
    <div class="pk7-grid" style="${gridVars(deck.length)}">
      ${deck.map((w, k) => `<button type="button" class="pk7-card pk8-flip" data-k="${k}" aria-label="Thẻ ${k + 1}"><span class="pk8-back" aria-hidden="true">?</span>${picOf(w)}${TICK}</button>`).join('')}
    </div>`);
  const cards = [...stage.querySelectorAll('.pk7-card')];
  let first = null, busy = false, left = round.words.length;
  const word = (b) => deck[Number(b.dataset.k)];
  const tapCard = (b) => {
    if (busy || b === first) return;
    if (b.classList.contains('is-found')) { sfx.tap(); playArt(b.querySelector('.pk7-pic')); V.en([cap(word(b).word)]); return; }
    b.classList.add('is-open');
    const w = word(b);
    if (!first) { first = b; sfx.pop(2); V.en([cap(w.word)]); return; }
    const a = first;
    first = null;
    busy = true;
    if (word(a) === w) {
      [a, b].forEach(x => { x.classList.add('is-found'); playArt(x.querySelector('.pk7-pic')); });
      right(b);
      left--;
      V.en([cap(w.word)], () => { busy = false; if (!left) V.win('Giỏi quá! Bé đã tìm đủ các cặp!'); });
      return;
    }
    // Khác nhau không phải lỗi: đang nhớ chỗ, chỉ úp lại.
    sfx.pop(2);
    V.en([cap(w.word)], () => { const t = setTimeout(() => { [a, b].forEach(x => x.classList.remove('is-open')); sfx.swish(); busy = false; }, 500); ctx.addCleanup(() => clearTimeout(t)); });
  };
  cards.forEach(b => { b.onclick = () => tapCard(b); });
  devAuto(() => {
    if (busy) return;
    const a = cards.find(b => !b.classList.contains('is-found') && b !== first);
    if (first) cards.find(b => b !== first && word(b) === word(first)).click(); else a?.click();
  });
  V.intro('Bé lật hai thẻ để tìm hai hình giống nhau!', () => null);
}

// ── Tìm bóng ─────────────────────────────────────────────────────────────
function playShadow(ctx, V) {
  const { round, stage, right } = ctx;
  const list = shuffle(round.words.map(k => W[k]));
  const spots = shuffle(list);
  prefetchEn(list.map(w => w.say));
  stage.innerHTML = scene('pk8-shadow pk7-sort', `
    <div class="pk7-queue"><div class="pk7-now"><button type="button" class="pk7-now-card" aria-label="Nghe lại"></button></div></div>
    <div class="pk7-grid" style="${gridVars(list.length)}">
      ${spots.map(w => `<button type="button" class="pk7-card" data-w="${w.key}" aria-label="Bóng của hình">${picOf(w, 'is-shadow')}${TICK}</button>`).join('')}
    </div>`);
  const now = stage.querySelector('.pk7-now-card');
  const cards = [...stage.querySelectorAll('.pk7-card')];
  let i = 0, busy = false;
  const line = () => list[i] && [list[i].say];
  const show = () => {
    if (!list[i]) { now.innerHTML = ''; now.classList.add('is-empty'); return; }
    now.innerHTML = picOf(list[i]);
    now.classList.remove('is-in'); void now.offsetWidth; now.classList.add('is-in');
  };
  now.onclick = () => { if (!busy && line()) { sfx.tap(); playArt(now.querySelector('.pk7-pic')); V.en(line()); } };
  cards.forEach(b => {
    b.onclick = () => {
      if (busy || !list[i]) return;
      const w = W[b.dataset.w];
      if (b.classList.contains('is-found')) { sfx.tap(); V.en([w.say]); return; }
      if (w !== list[i]) { V.no(b, line()); return; }
      busy = true;
      const src = now.querySelector('.pk7-pic');
      flyPic(src, b.querySelector('.pk7-pic'), () => {
        const p = b.querySelector('.pk7-pic');
        p.classList.remove('is-shadow');
        b.classList.add('is-found');
        playArt(p);
        right(b);
        i++;
        show();
        if (i === list.length) V.en([cap(w.word)], () => V.win('Giỏi quá! Bé đã tìm đúng hết các bóng!'));
        else V.en([cap(w.word), line()[0]]);
        busy = false;
      });
    };
  });
  show();
  const pick = (ok) => { if (!busy) cards.find(b => !b.classList.contains('is-found') && (W[b.dataset.w] === list[i]) === ok)?.click(); };
  devAuto(() => pick(true), () => pick(false));
  V.intro('Bé nhìn hình ở trên, rồi chạm vào đúng cái bóng của hình!', line);
}

/** Hình bay: bản sao của hình (kèm màu) bay từ chỗ cũ tới chỗ mới. */
function flyPic(from, to, onLand, ms = 560) {
  flyTo(from, to, '', onLand, ms);
  const chip = [...document.querySelectorAll('.pk-fly')].at(-1);
  if (chip) { const c = from.cloneNode(true); c.style.cssText += ';width:100%;height:100%;visibility:visible'; chip.classList.add('pk8-chip'); chip.append(c); }
  from.style.visibility = 'hidden';
}

// ── Đưa đồ cho Thỏ ───────────────────────────────────────────────────────
function playGive(ctx, V) {
  const { round, stage, right } = ctx;
  const tray = shuffle(round.tray.flatMap(([k, n]) => Array(n).fill(k))).map(k => W[k]);
  const asks = round.asks.map(([k, n]) => ({ w: W[k], n }));
  const most = Math.max(...asks.map(a => a.n));
  const counted = most > 1;
  const lineOf = (a) => [giveLine(a.w, a.n)];
  prefetchEn(asks.flatMap(lineOf));
  if (counted) prefetchEn(NUM.slice(1, most + 1).map(cap), { low: true });
  stage.innerHTML = scene('pk8-give', `
    <div class="pk8-side">${askBtn(asks.length)}
      <div class="pk8-basket" style="--n:${most > 5 ? 5 : most}">${'<span class="pk8-bslot"></span>'.repeat(most)}</div>
    </div>
    <div class="pk7-grid" style="${gridVars(tray.length, true)}">
      ${tray.map((w, k) => `<button type="button" class="pk7-card" data-k="${k}" aria-label="Hình ${w.vi}">${picOf(w)}</button>`).join('')}
    </div>`);
  const cards = [...stage.querySelectorAll('.pk7-card')];
  const slots = [...stage.querySelectorAll('.pk8-bslot')];
  let q = 0, n = 0, busy = false;
  const now = () => asks[q];
  const ask = bindAsk(ctx, V, () => now() && lineOf(now()));
  /** Giỏ trống, đồ về khay; chỗ cần dùng của câu này viền đậm hơn. */
  const reset = () => {
    n = 0;
    slots.forEach(s => { s.innerHTML = ''; });
    cards.forEach(b => { b.classList.remove('is-gone'); b.querySelector('.pk7-pic').style.visibility = ''; });
    ask.draw();
  };
  cards.forEach((b, k) => {
    b.onclick = () => {
      if (busy || b.classList.contains('is-gone')) return;
      const w = tray[k];
      if (w !== now().w) { V.no(b, [w.say, ...lineOf(now())]); return; }
      busy = true;
      b.classList.add('is-gone');
      const slot = slots[n];
      sfx.swish();
      flyPic(b.querySelector('.pk7-pic'), slot, () => {
        slot.innerHTML = picOf(w);
        n++;
        sfx.pop(n);
        const full = n === now().n;
        // Đếm từng món, chưa đủ thì bé chạm tiếp được ngay.
        if (!full) { busy = false; V.en([cap(NUM[n])]); return; }
        ask.dot(q);
        right(slot);
        V.en(counted ? [cap(NUM[n]), 'Thank you!'] : [w.say, 'Thank you!'], () => {
          q++;
          if (q === asks.length) { V.win('Giỏi quá! Bé đưa đúng hết rồi!'); return; }
          reset();
          busy = false;
          V.en(lineOf(now()));
        });
      }, 420);
    };
  });
  prefetchEn('Thank you!');
  reset();
  const pick = (ok) => { if (!busy && now()) cards.find((b, k) => !b.classList.contains('is-gone') && (tray[k] === now().w) === ok)?.click(); };
  devAuto(() => pick(true), () => pick(false));
  V.intro(counted ? 'Bé nghe số, rồi chạm để đưa đủ món cho Thỏ!' : 'Bé nghe màu, rồi chạm đúng quả bóng để đưa cho Thỏ!', () => (busy ? null : lineOf(now())));
}

// ── Đặt mèo vào chỗ ──────────────────────────────────────────────────────
function playPlace(ctx, V) {
  const { round, stage, right } = ctx;
  const asks = round.asks.map(k => W[k]);
  prefetchEn(asks.flatMap(w => [w.put, w.say]));
  const CAT = `<svg viewBox="28 26 64 60" aria-hidden="true">${catPic(60, 60, 1)}</svg>`;
  stage.innerHTML = scene('pk8-place', `
    <div class="pk8-side">${askBtn(asks.length)}<div class="pk8-cat"><span class="pk7-pic">${CAT}</span></div></div>
    <div class="pk8-boxwrap"><div class="pk8-box">
      <span class="pk7-pic">${cratePic(null)}</span>
      ${Object.keys(SPOTS).map(k => `<button type="button" class="pk8-spot is-${k}" data-w="${k}" aria-label="${W[k].vi} cái thùng"><span class="pk7-pic"></span></button>`).join('')}
    </div></div>`);
  const cat = stage.querySelector('.pk8-cat .pk7-pic');
  const spots = [...stage.querySelectorAll('.pk8-spot')];
  let q = 0, busy = false;
  const now = () => asks[q];
  const ask = bindAsk(ctx, V, () => now() && [now().put]);
  ask.draw();
  spots.forEach(b => {
    b.onclick = () => {
      if (busy || !now()) return;
      if (W[b.dataset.w] !== now()) { V.no(b, [now().put]); return; }
      busy = true;
      sfx.swish();
      const p = b.querySelector('.pk7-pic');
      flyPic(cat, p, () => {
        p.innerHTML = CAT;
        ask.dot(q);
        right(b);
        V.en([now().say], () => {
          q++;
          if (q === asks.length) { V.win('Giỏi quá! Bé đặt mèo đúng chỗ rồi!'); return; }
          p.innerHTML = '';
          cat.style.visibility = '';
          busy = false;
          ask.draw();
          V.en([now().put]);
        });
      });
    };
  });
  const pick = (ok) => { if (!busy && now()) spots.find(b => (W[b.dataset.w] === now()) === ok).click(); };
  devAuto(() => pick(true), () => pick(false));
  V.intro('Bé nghe rồi chạm vào chỗ để đặt mèo: ở trên, ở trong hay ở dưới thùng!', () => (busy ? null : [now().put]));
}

// ── Xếp vào giỏ theo nhóm ────────────────────────────────────────────────
function playSort(ctx, V) {
  const { round, stage, right } = ctx;
  const groups = round.groups;
  const list = shuffle(groups.flatMap((g, i) => g.words.map(k => ({ w: W[k], i }))));
  const size = Math.max(...groups.map(g => g.words.length));
  prefetchEn([...list.map(x => x.w.say), ...groups.map(g => g.label)]);
  const TONE = [['#F97316', '#C2410C'], ['#3B82F6', '#1D4ED8']];
  stage.innerHTML = scene('pk8-sort pk7-sort', `
    <div class="pk7-queue"><div class="pk7-now"><button type="button" class="pk7-now-card" aria-label="Nghe lại"></button></div><div class="pk7-left"><b>${list.length}</b></div></div>
    <div class="pk7-baskets" style="--n:${groups.length}">
      ${groups.map((g, i) => `
        <button type="button" class="pk7-basket" data-i="${i}" style="--bc:${TONE[i][0]};--edge:${TONE[i][1]}" aria-label="Giỏ ${g.vi}">
          <span class="pk7-bhead"><span class="pk7-cname">${g.label}</span><small>${g.vi}</small></span>
          <span class="pk7-bslots" style="--cap:${size}">${'<span class="pk7-bslot"></span>'.repeat(size)}</span>
        </button>`).join('')}
    </div>`);
  const now = stage.querySelector('.pk7-now-card');
  const leftEl = stage.querySelector('.pk7-left b');
  const baskets = [...stage.querySelectorAll('.pk7-basket')];
  let k = 0, busy = false;
  const line = () => list[k] && [list[k].w.say];
  const show = () => {
    leftEl.textContent = list.length - k;
    if (!list[k]) { now.innerHTML = ''; now.classList.add('is-empty'); return; }
    now.innerHTML = picOf(list[k].w);
    now.classList.remove('is-in'); void now.offsetWidth; now.classList.add('is-in');
  };
  now.onclick = () => { if (!busy && line()) { sfx.tap(); playArt(now.querySelector('.pk7-pic')); V.en(line()); } };
  baskets.forEach((b, i) => {
    b.onclick = () => {
      if (busy || !list[k]) return;
      const it = list[k];
      if (it.i !== i) { V.no(b, [it.w.say]); return; }
      busy = true;
      const slot = b.querySelector('.pk7-bslot:not(.is-full)');
      flyPic(now.querySelector('.pk7-pic'), slot, () => {
        slot.innerHTML = picOf(it.w);
        slot.classList.add('is-full');
        right(b);
        k++;
        show();
        busy = false;
        if (k === list.length) V.en([groups[i].label], () => V.win('Giỏi quá! Bé đã xếp đúng hết rồi!'));
        else V.en(line());
      });
    };
  });
  show();
  const pick = (ok) => { if (!busy && list[k]) baskets.find((_, i) => (list[k].i === i) === ok).click(); };
  devAuto(() => pick(true), () => pick(false));
  V.intro(`Bé nghe rồi bỏ hình vào đúng giỏ: giỏ ${groups[0].vi} hay giỏ ${groups[1].vi}!`, line);
}
