/**
 * 🎨 Bé Học Màu Sắc — dạng lượt chơi của data7.js. Mọi lượt nằm trong một khung cảnh (trời, đồi cỏ) cao bằng
 * phần còn trống của màn hình; hũ màu, thẻ hình, giỏ là các nút to xếp sẵn từ đầu lượt (không đổi bố cục).
 *   learn   — hũ màu mới bên cạnh các hình chưa tô: chạm từng hình để tô màu đó (nghe "Quả táo màu đỏ").
 *   find    — nghe tên màu, chạm hết các hình có màu đó.
 *   paint   — chọn hũ màu rồi chạm hình để tô (hoặc chạm hình rồi chọn hũ): tô đúng màu thật của từng hình.
 *   sort    — từng hình hiện ở giữa, chạm giỏ cùng màu để bỏ hình vào giỏ.
 *   mixShow — chạm hai hũ màu, màu đổ vào bát rồi khuấy thành màu mới.
 *   mix     — hai hũ màu đổ vào bát: bé chọn màu pha được trong ba hũ.
 *   rainbow — cầu vồng: show = chạm từng vạch nghe tên màu; còn lại = tô vạch từ ngoài vào trong.
 *   pattern — dãy hình tô màu theo quy luật, chọn màu cho các ô còn trống.
 * Hình vẽ: color/art.js (phần mang màu lấy biến CSS --c). Khung dọc tự xếp lại theo container query.
 */

import '../../styles/preschool-color.css';
import { FIELD_BACKDROP } from '../grade3Games/art/birds.js';
import { ITEMS } from './color/art.js';
import { COLORS, RAINBOW, mixOf } from './color/colors.js';
import { say, sfx, flyTo, whenQuiet } from './fx.js';

export const PLAYERS7 = { learn: playLearn, find: playFind, paint: playPaint, sort: playSort, mixShow: playMixShow, mix: playMix, rainbow: playRainbow, pattern: playPattern };

/** DEV: một lần chạm đúng (kịch bản chụp màn hình gọi window.__pk7auto). */
const devAuto = (fn) => { if (import.meta.env.DEV) window.__pk7auto = fn; };
const shuffle = (a) => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const cname = (c) => COLORS[c].name;
const hex = (c) => COLORS[c].hex;

/** 'tao' (màu thật của hình) hoặc 'bong:do' (hình tô màu nào cũng được). */
export const itemOf = (s) => {
  const [key, c] = s.split(':');
  const it = ITEMS[key];
  if (!it) throw new Error(`pre7: không có hình ${key}`);
  return { ...it, c: c || it.color };
};
const said = (it) => `${it.name} màu ${cname(it.c)}`;
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/** Lưới hình chia đều: ngang ≤4 hình một hàng, nhiều hơn hai hàng; dọc hai cột. */
const gridVars = (n) => {
  const lc = n <= 4 ? n : Math.ceil(n / 2);
  const pc = n <= 2 ? 1 : 2;
  return `--n:${n};--lc:${lc};--lr:${Math.ceil(n / lc)};--pc:${pc};--pr:${Math.ceil(n / pc)}`;
};
const pic = (it, blank = false) => `<span class="pk7-pic${blank ? ' is-blank' : ''}" style="--c:${blank ? '#fff' : hex(it.c)}">${it.svg}</span>`;
/** Vết màu (nút hũ màu, ô đích): vệt sơn tròn méo và tên màu. */
const blob = (c) => `<span class="pk7-blob${c === 'trang' ? ' is-white' : ''}" style="--c:${hex(c)}"></span>`;
const potBtn = (c, k, cls = '') => `<button type="button" class="pk7-pot ${cls}" data-c="${c}" data-k="${k}" style="--edge:${COLORS[c].edge}" aria-label="Màu ${cname(c)}">${blob(c)}<span class="pk7-cname">${cname(c)}</span></button>`;

function scene(cls, inner, n = 0) {
  return `
    <div class="pk7 ${cls}" style="--n:${n}">
      <div class="pk7-scene">
        ${FIELD_BACKDROP}
        <div class="pk7-ground"></div>
        <div class="pk7-play">${inner}</div>
      </div>
    </div>`;
}

/** Tô một hình: vệt màu bay từ hũ tới hình, hình chuyển dần sang màu đó. */
function paintIn(fromBlob, card, c, onLand) {
  const p = card.querySelector('.pk7-pic');
  flyTo(fromBlob, p, '', () => {
    p.classList.remove('is-blank');
    p.style.setProperty('--c', hex(c));
    card.classList.add('is-painted');
    sfx.pop(4);
    onLand?.();
  }, 520);
}

/** Ô đích của lượt (màu cần tìm / màu mới): vệt màu to, tên màu, chạm nghe lại. */
const targetBtn = (c, extra = '') => `
  <button type="button" class="pk7-target" style="--edge:${COLORS[c].edge}" aria-label="Nghe tên màu">
    ${blob(c)}<span class="pk7-tname">Màu ${cname(c)}</span>${extra}<span class="pk7-say">🔊</span>
  </button>`;

// ── Học màu mới: chạm hình để tô ───────────────────────────────────────
function playLearn({ round, stage, talk, right, solve, addCleanup }) {
  const c = round.color;
  const list = round.items.map(itemOf);
  stage.innerHTML = scene('pk7-learn', `
    ${targetBtn(c)}
    <div class="pk7-grid" style="${gridVars(list.length)}">
      ${list.map((it, k) => `<button type="button" class="pk7-card" data-k="${k}" aria-label="${it.name}">${pic(it, true)}<span class="pk7-iname">${cap(it.name)}</span><span class="pk7-tick" aria-hidden="true">✓</span><span class="pk7-tapme" aria-hidden="true">👆</span></button>`).join('')}
    </div>`);
  const target = stage.querySelector('.pk7-target');
  const from = target.querySelector('.pk7-blob');
  target.onclick = () => { sfx.tap(); say(`Màu ${cname(c)}`); };
  const cards = [...stage.querySelectorAll('.pk7-card')];
  let left = list.length;
  const hint = () => {
    const next = cards.find(b => !b.classList.contains('is-painted') && !b.classList.contains('is-busy'));
    cards.forEach(b => b.classList.toggle('is-hint', b === next));
  };
  cards.forEach(b => {
    b.onclick = () => {
      const it = list[Number(b.dataset.k)];
      if (b.classList.contains('is-painted') || b.classList.contains('is-busy')) { sfx.tap(); say(cap(said(it))); return; }
      b.classList.add('is-busy');
      hint();
      sfx.swish();
      paintIn(from, b, c, () => {
        right(b);
        say(cap(said(it)));
        if (--left === 0) addCleanup(whenQuiet(() => solve(`Giỏi quá! Bé đã tô màu ${cname(c)} cho tất cả các hình!`), { min: 900, gap: 300 }));
      });
    };
  });
  hint();
  devAuto(() => cards.find(b => !b.classList.contains('is-painted') && !b.classList.contains('is-busy'))?.click());
  talk(`Đây là màu ${cname(c)}. Bé chạm vào từng hình để tô màu ${cname(c)}!`);
}

// ── Tìm hết các hình có màu đã cho ─────────────────────────────────────
function playFind({ round, stage, talk, wrong, right, solve }) {
  const c = round.color;
  const list = shuffle(round.items.map(itemOf));
  const need = list.filter(it => it.c === c).length;
  stage.innerHTML = scene('pk7-find', `
    ${targetBtn(c, `<span class="pk7-dots">${'<i></i>'.repeat(need)}</span>`)}
    <div class="pk7-grid" style="${gridVars(list.length)}">
      ${list.map((it, k) => `<button type="button" class="pk7-card${it.c === 'trang' ? ' is-whiteitem' : ''}" data-k="${k}" aria-label="${it.name}">${pic(it)}<span class="pk7-tick" aria-hidden="true">✓</span></button>`).join('')}
    </div>`);
  const target = stage.querySelector('.pk7-target');
  const dots = [...stage.querySelectorAll('.pk7-dots i')];
  target.onclick = () => { sfx.tap(); say(`Màu ${cname(c)}`); };
  let found = 0;
  let done = false;
  stage.querySelectorAll('.pk7-card').forEach(b => {
    b.onclick = () => {
      const it = list[Number(b.dataset.k)];
      if (done || b.classList.contains('is-found')) { sfx.tap(); say(cap(said(it))); return; }
      if (it.c !== c) { wrong(b, `${cap(said(it))}. Bé tìm màu ${cname(c)}!`); return; }
      b.classList.add('is-found');
      const dot = dots[found++];
      flyTo(b.querySelector('.pk7-pic'), dot, '', () => dot.classList.add('is-on'), 480);
      right(b);
      say(cap(said(it)));
      if (found === need) { done = true; solve(`Đúng rồi! Bé đã tìm được ${need} hình màu ${cname(c)}!`); }
    };
  });
  devAuto(() => [...stage.querySelectorAll('.pk7-card')].find(b => list[Number(b.dataset.k)].c === c && !b.classList.contains('is-found'))?.click());
  talk(`Bé tìm và chạm vào tất cả các hình màu ${cname(c)}!`);
}

// ── Tô màu: chọn hũ, chạm hình ─────────────────────────────────────────
function playPaint({ round, stage, talk, wrong, right, solve, addCleanup }) {
  const list = round.items.map(itemOf);
  const pal = round.palette;
  stage.innerHTML = scene('pk7-paint', `
    <div class="pk7-pots" style="--n:${pal.length};--prow:${pal.length <= 4 ? pal.length : Math.ceil(pal.length / 2)};--prr:${pal.length <= 4 ? 1 : 2};--lpc:${pal.length > 4 ? 2 : 1};--lpr:${pal.length > 4 ? Math.ceil(pal.length / 2) : pal.length}">${pal.map((c, k) => potBtn(c, k)).join('')}</div>
    <div class="pk7-grid" style="${gridVars(list.length)}">
      ${list.map((it, k) => `<button type="button" class="pk7-card" data-k="${k}" aria-label="${it.name}">${pic(it, true)}<span class="pk7-iname">${cap(it.name)}</span><span class="pk7-tick" aria-hidden="true">✓</span></button>`).join('')}
    </div>`, pal.length);
  const pots = [...stage.querySelectorAll('.pk7-pot')];
  let pot = null; // hũ đang chọn
  let card = null; // hình chạm trước khi chọn hũ
  let left = list.length;
  const choose = (p) => { pot = p; pots.forEach(x => x.classList.toggle('is-sel', x === p)); };
  const pickCard = (b) => { card = b; stage.querySelectorAll('.pk7-card').forEach(x => x.classList.toggle('is-sel', x === b)); };
  const tryPaint = (b, p) => {
    const it = list[Number(b.dataset.k)];
    const pc = p.dataset.c;
    pickCard(null);
    if (pc !== it.c) { wrong(b, `${cap(it.name)} không có màu ${cname(pc)}. Bé chọn màu khác!`); return; }
    b.classList.add('is-busy');
    sfx.swish();
    paintIn(p.querySelector('.pk7-blob'), b, pc, () => {
      right(b);
      say(cap(said(it)));
      if (--left === 0) addCleanup(whenQuiet(() => solve('Bức tranh đẹp quá! Bé tô đúng màu hết rồi!'), { min: 900, gap: 300 }));
    });
  };
  pots.forEach(p => {
    p.onclick = () => {
      sfx.tap();
      choose(p);
      say(`Màu ${cname(p.dataset.c)}`);
      pots.forEach(x => x.classList.remove('is-hint'));
      if (card) tryPaint(card, p);
    };
  });
  stage.querySelectorAll('.pk7-card').forEach(b => {
    b.onclick = () => {
      const it = list[Number(b.dataset.k)];
      if (b.classList.contains('is-painted') || b.classList.contains('is-busy')) { sfx.tap(); say(cap(said(it))); return; }
      if (!pot) {
        sfx.tap();
        pickCard(b);
        pots.forEach(x => x.classList.add('is-hint'));
        say(`${cap(it.name)}. Bé chọn hũ màu cho ${it.name}!`);
        return;
      }
      tryPaint(b, pot);
    };
  });
  devAuto(() => {
    const b = [...stage.querySelectorAll('.pk7-card')].find(x => !x.classList.contains('is-painted') && !x.classList.contains('is-busy'));
    if (!b) return;
    pots.find(p => p.dataset.c === list[Number(b.dataset.k)].c).click();
    b.click();
  });
  talk('Bé chọn một hũ màu, rồi chạm vào hình để tô cho đúng màu!');
}

// ── Bỏ vào giỏ cùng màu ────────────────────────────────────────────────
function playSort({ round, stage, talk, wrong, right, solve }) {
  const cols = round.colors;
  const list = shuffle(round.items.map(itemOf));
  const cap0 = Math.max(...cols.map(c => list.filter(it => it.c === c).length));
  stage.innerHTML = scene('pk7-sort', `
    <div class="pk7-queue">
      <div class="pk7-now"><div class="pk7-now-card"></div></div>
      <div class="pk7-left"><b>${list.length}</b></div>
    </div>
    <div class="pk7-baskets" style="--n:${cols.length}">
      ${cols.map(c => `
        <button type="button" class="pk7-basket" data-c="${c}" style="--bc:${hex(c)};--edge:${COLORS[c].edge}" aria-label="Giỏ màu ${cname(c)}">
          <span class="pk7-bhead">${blob(c)}<span class="pk7-cname">${cname(c)}</span></span>
          <span class="pk7-bslots" style="--cap:${cap0}">${'<span class="pk7-bslot"></span>'.repeat(cap0)}</span>
        </button>`).join('')}
    </div>`);
  const now = stage.querySelector('.pk7-now-card');
  const leftEl = stage.querySelector('.pk7-left b');
  let i = 0;
  let busy = false;
  const show = () => {
    leftEl.textContent = list.length - i;
    if (i >= list.length) { now.innerHTML = ''; now.classList.add('is-empty'); return; }
    now.innerHTML = pic(list[i]);
    now.classList.remove('is-in');
    void now.offsetWidth;
    now.classList.add('is-in');
  };
  show();
  now.onclick = () => { if (i < list.length) { sfx.tap(); say(cap(said(list[i]))); } };
  stage.querySelectorAll('.pk7-basket').forEach(b => {
    b.onclick = () => {
      if (busy || i >= list.length) { sfx.tap(); say(`Giỏ màu ${cname(b.dataset.c)}`); return; }
      const it = list[i];
      if (b.dataset.c !== it.c) { wrong(b, `${cap(said(it))}. Bé bỏ vào giỏ màu ${cname(it.c)}!`); return; }
      busy = true;
      const slot = b.querySelector('.pk7-bslot:not(.is-full)');
      const src = now.querySelector('.pk7-pic');
      flyTo(src, slot, '', () => {
        slot.innerHTML = pic(it);
        slot.classList.add('is-full');
        right(b);
        i++;
        busy = false;
        show();
        if (i === list.length) solve('Giỏi quá! Bé đã xếp hình vào đúng giỏ màu!');
      }, 560);
      // Hình đang bay: ô giữa trống ngay (vẫn giữ chỗ).
      src.style.visibility = 'hidden';
      say(cap(said(it)));
    };
  });
  devAuto(() => { if (i < list.length) stage.querySelector(`.pk7-basket[data-c="${list[i].c}"]`).click(); });
  talk('Bé xem hình có màu gì, rồi chạm vào giỏ cùng màu!');
}

// ── Pha màu ────────────────────────────────────────────────────────────
const BOWL = `
  <svg class="pk7-bowl-svg" viewBox="0 0 200 130" aria-hidden="true">
    <ellipse cx="100" cy="36" rx="92" ry="24" fill="#E2E8F0" stroke="#3F3A40" stroke-width="4"/>
    <g class="pk7-bpaint">
      <path class="pk7-pa" d="M18 38 C30 50 70 58 100 58 V28 C70 26 34 28 18 38 Z"/>
      <path class="pk7-pb" d="M100 58 C130 58 170 50 182 38 C166 28 130 26 100 28 Z"/>
      <ellipse class="pk7-pm" cx="100" cy="40" rx="83" ry="17"/>
      <path class="pk7-swirl" d="M60 40 C70 30 110 28 130 38 C140 44 120 50 100 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="M8 36 C8 92 50 124 100 124 C150 124 192 92 192 36 C192 50 150 62 100 62 C50 62 8 50 8 36 Z" fill="#fff" stroke="#3F3A40" stroke-width="4"/>
    <path d="M40 86 C56 100 80 106 100 106" fill="none" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>
  </svg>`;

function mixScene(cls, a, b, out, extra = '') {
  return scene(cls, `
    <div class="pk7-mixrow">
      ${potBtn(a, 0, 'pk7-src')}
      <span class="pk7-op">+</span>
      ${potBtn(b, 1, 'pk7-src')}
      <span class="pk7-op">=</span>
      <div class="pk7-bowl" style="--a:${hex(a)};--b:${hex(b)};--m:${hex(out)}">
        ${BOWL}
        <span class="pk7-q">?</span>
        <span class="pk7-cname pk7-out">${cname(out)}</span>
      </div>
    </div>
    ${extra}`);
}

function pourFrom(pot, bowl, cls, onLand) {
  pot.classList.add('is-pour');
  flyTo(pot.querySelector('.pk7-blob'), bowl.querySelector('.pk7-bpaint'), '', () => {
    bowl.classList.add(cls);
    sfx.pop(2);
    onLand?.();
  }, 620);
}

function playMixShow({ round, stage, talk, right, solve, addCleanup }) {
  const [a, b] = round.colors;
  const out = mixOf(a, b);
  stage.innerHTML = mixScene('pk7-mixshow', a, b, out);
  const bowl = stage.querySelector('.pk7-bowl');
  let poured = 0;
  stage.querySelectorAll('.pk7-src').forEach((p, k) => {
    p.classList.add('is-hint');
    p.onclick = () => {
      sfx.tap();
      if (p.classList.contains('is-pour')) { say(`Màu ${cname(p.dataset.c)}`); return; }
      p.classList.remove('is-hint');
      say(`Màu ${cname(p.dataset.c)}`);
      pourFrom(p, bowl, k ? 'has-b' : 'has-a', () => {
        if (++poured < 2) return;
        bowl.classList.add('is-stir');
        const t = setTimeout(() => {
          bowl.classList.add('is-mixed');
          right(bowl);
          solve(`Màu ${cname(a)} pha với màu ${cname(b)} thành màu ${cname(out)}!`);
        }, 1300);
        addCleanup(() => clearTimeout(t));
      });
    };
  });
  devAuto(() => stage.querySelector('.pk7-src:not(.is-pour)')?.click());
  talk(`Bé chạm vào hai hũ màu để đổ vào bát, xem pha ra màu gì!`);
}

function playMix({ round, stage, talk, wrong, right, solve, addCleanup }) {
  const [a, b] = round.colors;
  const out = mixOf(a, b);
  const opts = shuffle([out, ...round.others]);
  stage.innerHTML = mixScene('pk7-mixq', a, b, out, `
    <div class="pk7-pots pk7-opts" style="--n:${opts.length}">${opts.map((c, k) => potBtn(c, k)).join('')}</div>`);
  const bowl = stage.querySelector('.pk7-bowl');
  bowl.classList.add('has-a', 'has-b');
  stage.querySelectorAll('.pk7-src').forEach(p => { p.onclick = () => { sfx.tap(); say(`Màu ${cname(p.dataset.c)}`); }; });
  let done = false;
  stage.querySelectorAll('.pk7-opts .pk7-pot').forEach(p => {
    p.onclick = () => {
      if (done) { sfx.tap(); say(`Màu ${cname(p.dataset.c)}`); return; }
      const c = p.dataset.c;
      if (c !== out) { wrong(p, `Màu ${cname(c)} chưa đúng. Bé thử hũ khác!`); return; }
      done = true;
      sfx.tap();
      p.classList.add('is-sel');
      bowl.classList.add('is-stir');
      const t = setTimeout(() => {
        bowl.classList.add('is-mixed');
        right(bowl);
        solve(`Đúng rồi! Màu ${cname(a)} pha với màu ${cname(b)} thành màu ${cname(out)}!`);
      }, 1100);
      addCleanup(() => clearTimeout(t));
    };
  });
  devAuto(() => stage.querySelector(`.pk7-opts .pk7-pot[data-c="${out}"]`).click());
  talk(`Màu ${cname(a)} pha với màu ${cname(b)} thành màu gì? Bé chọn hũ màu đó!`);
}

// ── Cầu vồng ───────────────────────────────────────────────────────────
const ORD = ['thứ nhất', 'thứ hai', 'thứ ba', 'thứ tư', 'thứ năm', 'thứ sáu', 'thứ bảy'];
function rainbowSvg(blank) {
  const W = 26; // bề dày mỗi vạch
  const R0 = 190;
  return `<svg class="pk7-rainbow-svg" viewBox="0 0 420 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    ${RAINBOW.map((c, k) => {
      const r = R0 - k * W - W / 2;
      return `<path class="pk7-band${blank ? ' is-blank' : ''}" data-k="${k}" d="M${210 - r} 210 A${r} ${r} 0 0 1 ${210 + r} 210" fill="none" stroke-width="${W}" style="--c:${hex(c)}"/>`;
    }).join('')}
    ${RAINBOW.slice(1).map((_, k) => { const r = R0 - (k + 1) * W; return `<path d="M${210 - r} 210 A${r} ${r} 0 0 1 ${210 + r} 210" fill="none" stroke="#3F3A40" stroke-width="1.2" opacity=".35"/>`; }).join('')}
    <path d="M${210 - R0} 210 A${R0} ${R0} 0 0 1 ${210 + R0} 210 M${210 - R0 + 7 * W} 210 A${R0 - 7 * W} ${R0 - 7 * W} 0 0 1 ${210 + R0 - 7 * W} 210" fill="none" stroke="#3F3A40" stroke-width="3"/>
    <path d="M6 212 C0 190 30 180 40 192 C46 176 76 178 78 196 C92 194 98 212 86 214 Z M334 214 C322 212 328 194 342 196 C344 178 374 176 380 192 C390 180 420 190 414 212 Z" fill="#fff" stroke="#3F3A40" stroke-width="3"/>
  </svg>`;
}

function playRainbow({ round, stage, talk, wrong, right, solve, addCleanup }) {
  if (round.show) return rainbowShow({ stage, talk, right, solve, addCleanup });
  const pal = shuffle([...RAINBOW]);
  stage.innerHTML = scene('pk7-rainbow', `
    <div class="pk7-arc">${rainbowSvg(true)}</div>
    <div class="pk7-pots" style="--n:${pal.length}">${pal.map((c, k) => potBtn(c, k)).join('')}</div>`, pal.length);
  const bands = [...stage.querySelectorAll('.pk7-band')];
  let next = 0;
  let busy = false;
  const ask = () => {
    bands.forEach((b, k) => b.classList.toggle('is-next', k === next));
    if (next >= RAINBOW.length) return;
    talk(round.named
      ? `Vạch ${ORD[next]} của cầu vồng màu ${cname(RAINBOW[next])}. Bé chọn màu ${cname(RAINBOW[next])}!`
      : `Vạch ${ORD[next]} của cầu vồng màu gì? Bé chọn hũ màu đó!`);
  };
  stage.querySelectorAll('.pk7-pot').forEach(p => {
    p.onclick = () => {
      if (busy) return;
      const c = p.dataset.c;
      if (next >= RAINBOW.length || p.classList.contains('is-used')) { sfx.tap(); say(`Màu ${cname(c)}`); return; }
      if (c !== RAINBOW[next]) { wrong(p, `Màu ${cname(c)} chưa đúng. Vạch ${ORD[next]} có màu khác!`); return; }
      busy = true;
      const band = bands[next];
      const r = band.getBoundingClientRect();
      // Điểm đích: đỉnh vạch (giữa cung).
      const dot = document.createElement('span');
      dot.className = 'pk7-landing';
      stage.appendChild(dot);
      const S = stage.getBoundingClientRect();
      Object.assign(dot.style, { left: `${r.left + r.width / 2 - S.left - 10}px`, top: `${r.top - S.top - 2}px` });
      p.classList.add('is-used');
      flyTo(p.querySelector('.pk7-blob'), dot, '', () => {
        dot.remove();
        band.classList.remove('is-blank');
        right(null);
        say(`Màu ${cname(c)}`);
        next++;
        busy = false;
        if (next === RAINBOW.length) {
          bands.forEach(b => b.classList.remove('is-next'));
          solve('Cầu vồng đẹp quá! Đỏ, cam, vàng, xanh lá, xanh dương, chàm, tím!');
        } else addCleanup(whenQuiet(ask, { min: 600, gap: 250 }));
      }, 560);
    };
  });
  devAuto(() => stage.querySelector(`.pk7-pot[data-c="${RAINBOW[next]}"]`)?.click());
  ask();
}

function rainbowShow({ stage, talk, right, solve, addCleanup }) {
  stage.innerHTML = scene('pk7-rainbow pk7-rshow', `
    <div class="pk7-arc">${rainbowSvg(false)}</div>
    <div class="pk7-names" style="--n:7">
      ${RAINBOW.map((c, k) => `<button type="button" class="pk7-rname" data-k="${k}" style="--c:${hex(c)};--edge:${COLORS[c].edge}">${blob(c)}<span class="pk7-cname">${cname(c)}</span><span class="pk7-tick" aria-hidden="true">✓</span></button>`).join('')}
    </div>`);
  const bands = [...stage.querySelectorAll('.pk7-band')];
  const btns = [...stage.querySelectorAll('.pk7-rname')];
  const seen = new Set();
  let done = false;
  const hint = () => btns.forEach((b, k) => b.classList.toggle('is-hint', k === RAINBOW.findIndex((_, j) => !seen.has(j))));
  const tap = (k) => {
    sfx.pop(k);
    say(`Màu ${cname(RAINBOW[k])}`);
    bands.forEach((b, j) => b.classList.toggle('is-lit', j === k));
    btns[k].classList.add('is-seen');
    seen.add(k);
    hint();
    if (!done && seen.size === RAINBOW.length) {
      done = true;
      bands.forEach(b => b.classList.remove('is-lit'));
      right(null);
      addCleanup(whenQuiet(() => solve('Cầu vồng có bảy màu: đỏ, cam, vàng, xanh lá, xanh dương, chàm, tím!'), { min: 900, gap: 300 }));
    }
  };
  btns.forEach((b, k) => { b.onclick = () => tap(k); });
  bands.forEach((b, k) => b.addEventListener('click', () => tap(k)));
  hint();
  devAuto(() => btns.find((_, k) => !seen.has(k))?.click());
  talk('Cầu vồng có bảy màu. Bé chạm vào từng màu, từ ngoài vào trong!');
}

// ── Quy luật màu ───────────────────────────────────────────────────────
function playPattern({ round, stage, talk, wrong, right, solve }) {
  const seq = round.seq;
  const blanks = round.blanks || 1;
  const first = seq.length - blanks;
  const it = itemOf(round.item || 'bong');
  const opts = shuffle([...new Set([...seq.slice(first), ...round.others])]);
  stage.innerHTML = scene('pk7-pattern', `
    <div class="pk7-row" style="--n:${seq.length};--prc:${Math.ceil(seq.length / 2)}">
      ${seq.map((c, k) => `<div class="pk7-cell${k >= first ? ' is-empty' : ''}" data-k="${k}">${pic({ ...it, c }, k >= first)}${k >= first ? '<span class="pk7-qm">?</span>' : ''}</div>`).join('')}
    </div>
    <div class="pk7-pots pk7-opts" style="--n:${opts.length}">${opts.map((c, k) => potBtn(c, k)).join('')}</div>`);
  const cells = [...stage.querySelectorAll('.pk7-cell')];
  let at = first;
  let busy = false;
  const mark = () => cells.forEach((c, k) => c.classList.toggle('is-next', k === at));
  mark();
  stage.querySelectorAll('.pk7-cell').forEach((cell, k) => {
    cell.onclick = () => { if (k < at) { sfx.tap(); say(`Màu ${cname(seq[k])}`); } };
  });
  stage.querySelectorAll('.pk7-opts .pk7-pot').forEach(p => {
    p.onclick = () => {
      const c = p.dataset.c;
      if (busy || at >= seq.length) { sfx.tap(); say(`Màu ${cname(c)}`); return; }
      if (c !== seq[at]) { wrong(p, `Màu ${cname(c)} chưa đúng. Bé nhìn lại các màu đã có!`); return; }
      busy = true;
      const cell = cells[at];
      sfx.swish();
      flyTo(p.querySelector('.pk7-blob'), cell.querySelector('.pk7-pic'), '', () => {
        cell.querySelector('.pk7-qm')?.remove();
        cell.classList.remove('is-empty');
        const pp = cell.querySelector('.pk7-pic');
        pp.classList.remove('is-blank');
        pp.style.setProperty('--c', hex(c));
        right(cell);
        say(`Màu ${cname(c)}`);
        at++;
        busy = false;
        mark();
        if (at === seq.length) solve('Đúng rồi! Bé tìm ra quy luật màu rồi!');
      }, 520);
    };
  });
  devAuto(() => { if (at < seq.length) stage.querySelector(`.pk7-opts .pk7-pot[data-c="${seq[at]}"]`).click(); });
  talk(blanks > 1 ? `Các ${it.name.split(' ').slice(-2).join(' ')} được tô màu theo quy luật. Bé chọn màu cho các ô còn trống!` : `Các ${it.name.split(' ').slice(-2).join(' ')} được tô màu theo quy luật. Ô cuối cùng màu gì?`);
}
