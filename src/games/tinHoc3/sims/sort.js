/**
 * Ba màn "phân loại" của Tin học 3:
 *  sort   — xếp lần lượt từng món (sáng trên khay) vào đúng giỏ: chạm giỏ, món bay vào giỏ. cfg.find: sau khi xếp xong,
 *           các hộp đóng nắp, em tìm một món chỉ bằng một lần mở hộp.
 *  tapset — Câu 40: chạm các số thuộc từng nhóm (chia hết cho 5, cho 4, lớn hơn 20), số bay vào hàng của nhóm.
 *  find   — Câu 37, 44: lục hộp lộn xộn (lật từng món, đếm số lần), rồi 🧹 sắp xếp theo loại và tìm lại chỉ một lần.
 * Mọi chỗ (khay, giỏ, ô trong giỏ, nút) có sẵn từ đầu, món đã xếp để lại chỗ trống trên khay: không có gì xô lệch.
 */

import { sfx, sleep, bad, flyIcon, esc, mix } from './kit.js';

export function sort(host, cfg, ctx) {
  const { bins, items } = cfg;
  const cap = Math.max(...bins.map(b => items.filter(i => i.bin === b.id).length));
  host.innerHTML = `<div class="tss">
    <div class="tss-tray"><span class="tss-msg">✔ Đã cất gọn hết</span>${items.map((it, i) => `<div class="tss-item" data-i="${i}"><span class="tss-ic">${it.icon}</span><span class="tss-t">${esc(it.t)}</span></div>`).join('')}</div>
    <div class="tss-bins" style="--nb:${bins.length}">${bins.map(b => `
      <button type="button" class="tss-bin" data-b="${b.id}" style="--c:${b.color}">
        <span class="tss-bh"><span class="tss-bi">${b.icon}</span><span class="tss-bn">${esc(b.name)}</span></span>
        <span class="tss-slots" style="--n:${cap}">${Array.from({ length: cap }, () => '<span class="tss-slot"><span class="tss-ic"></span><span class="tss-t"></span></span>').join('')}</span>
        <span class="tss-lid">❔</span>
      </button>`).join('')}</div>
  </div>`;
  const wrap = host.firstElementChild;
  const trayItem = (i) => wrap.querySelector(`.tss-item[data-i="${i}"]`);
  const binEl = (id) => wrap.querySelector(`.tss-bin[data-b="${id}"]`);
  let cur = 0, busy = false, phase = 'sort', done;
  const setCur = () => wrap.querySelectorAll('.tss-item').forEach((el, i) => el.classList.toggle('is-cur', i === cur));
  const hintFor = (wrongBin, it) => {
    const h = cfg.hint;
    const base = typeof h === 'string' ? h : h?.[wrongBin] || 'Chưa đúng giỏ, em nghĩ lại.';
    return base;
  };

  async function put(b) {
    const it = items[cur];
    if (b.dataset.b !== it.bin) {
      bad(b);
      const name = bins.find(x => x.id === b.dataset.b).name;
      ctx.hint(hintFor(b.dataset.b, it), `<b>${esc(it.t)}</b> không thuộc <b>${esc(name)}</b>. ${hintFor(b.dataset.b, it)}`);
      return;
    }
    busy = true;
    const from = trayItem(cur);
    const slot = b.querySelector('.tss-slot:not(.is-full)');
    sfx.tap?.();
    await flyIcon(from.querySelector('.tss-ic'), slot.querySelector('.tss-ic'), it.icon);
    slot.classList.add('is-full');
    slot.querySelector('.tss-ic').textContent = it.icon;
    slot.querySelector('.tss-t').textContent = it.t;
    from.classList.add('is-gone');
    sfx.pop(cur % 5);
    cur++;
    setCur();
    busy = false;
    if (cur < items.length) return;
    wrap.classList.add('is-empty');
    if (!cfg.find) { ctx.say('Xếp xong rồi! Mỗi thứ nằm đúng chỗ của nó.', '<b>Xếp xong rồi!</b> Mỗi thứ nằm đúng chỗ của nó.'); await sleep(2200); done(); return; }
    await sleep(900);
    phase = 'find';
    wrap.classList.add('is-closed');
    ctx.task(cfg.find.ask);
    ctx.say(cfg.find.ask);
  }

  async function open(b) {
    if (b.dataset.b !== cfg.find.bin) {
      bad(b);
      ctx.hint(`Hộp này đựng ${bins.find(x => x.id === b.dataset.b).name.toLowerCase()}. Em đọc tên trên nắp hộp.`);
      return;
    }
    busy = true;
    b.classList.add('is-open');
    sfx.ding();
    ctx.say(cfg.find.ok, `<b>${cfg.find.ok}</b>`);
    await sleep(2600);
    done();
  }

  return {
    start: () => new Promise((res) => {
      done = res;
      setCur();
      wrap.addEventListener('click', (e) => {
        const b = e.target.closest('.tss-bin');
        if (b && !busy) (phase === 'sort' ? put(b) : open(b));
        else if (!b && e.target.closest('.tss-item') && phase === 'sort') ctx.hint('Em chạm vào giỏ để cất món đang sáng.', 'Em chạm vào <b>giỏ</b> để cất món đang sáng.');
      });
    }),
    auto() {
      if (busy) return;
      if (phase === 'sort') { if (cur < items.length) binEl(items[cur].bin)?.click(); } else binEl(cfg.find.bin)?.click();
    },
  };
}

export function tapset(host, cfg, ctx) {
  const { nums, groups } = cfg;
  host.innerHTML = `<div class="tst">
    <div class="tst-groups">${groups.map((g, gi) => `
      <div class="tst-g" data-g="${gi}" style="--c:${g.color}"><span class="tst-gn">${esc(g.name)}</span>
        <span class="tst-gs">${nums.map(() => '<span class="tst-slot"></span>').join('')}</span></div>`).join('')}</div>
    <div class="tst-nums">${nums.map(n => `<button type="button" class="tst-num" data-n="${n}">${n}</button>`).join('')}</div>
  </div>`;
  const wrap = host.firstElementChild;
  let gi = 0, busy = false, done;
  const got = new Set();
  const setGroup = () => {
    wrap.querySelectorAll('.tst-g').forEach((el, i) => el.classList.toggle('is-cur', i === gi));
    wrap.querySelectorAll('.tst-num').forEach(b => b.classList.remove('is-in'));
    wrap.style.setProperty('--gc', groups[gi].color);
    ctx.task(`Chạm vào tất cả các số thuộc nhóm <b>${esc(groups[gi].name)}</b>`);
  };
  async function tap(b) {
    const n = +b.dataset.n, g = groups[gi];
    if (got.has(n)) return;
    if (!g.has.includes(n)) { bad(b); ctx.hint(g.why(n)); return; }
    busy = true;
    got.add(n);
    b.classList.add('is-in');
    const row = wrap.querySelector(`.tst-g[data-g="${gi}"]`);
    const slot = row.querySelectorAll('.tst-slot')[got.size - 1];
    await flyIcon(b, slot, String(n));
    slot.textContent = n;
    slot.classList.add('is-full');
    sfx.pop(got.size);
    busy = false;
    if (got.size < g.has.length) return;
    row.classList.add('is-done');
    ctx.say(`${g.name}: ${g.has.join(', ')}.`, `<b>${esc(g.name)}:</b> ${g.has.join(', ')}.`);
    await sleep(1500);
    if (++gi < groups.length) { got.clear(); setGroup(); return; }
    ctx.say('Xong! Số 25 và 30 nằm trong hai nhóm: một số có thể thuộc nhiều nhóm.', '<b>Xong!</b> 25 và 30 nằm trong hai nhóm: một số có thể thuộc nhiều nhóm.');
    await sleep(2600);
    done();
  }
  return {
    start: () => new Promise((res) => {
      done = res;
      setGroup();
      wrap.addEventListener('click', (e) => { const b = e.target.closest('.tst-num'); if (b && !busy && gi < groups.length) tap(b); });
    }),
    auto() {
      if (busy || gi >= groups.length) return;
      const n = groups[gi].has.find(x => !got.has(x));
      wrap.querySelector(`.tst-num[data-n="${n}"]`)?.click();
    },
  };
}

export function find(host, cfg, ctx) {
  const { groups, target } = cfg;
  const [icon, name] = target;
  const tg = groups.findIndex(g => g.items.includes(icon));
  const others = mix(groups.flatMap(g => g.items).filter(x => x !== icon), 11);
  const TILES = others.length + 1;
  const AT = 6; // lần lục thứ 6 mới thấy: hộp lộn xộn thì phải lục mãi
  host.innerHTML = `<div class="tsf">
    <div class="tsf-box"><div class="tsf-bh"><span>📦 Hộp lộn xộn</span><span class="tsf-count">Số lần lục: <b>0</b></span></div>
      <span class="tsf-msg">🧹 Hộp đã dọn gọn</span><div class="tsf-grid">${Array.from({ length: TILES }, (_, i) => `<button type="button" class="tsf-tile" data-i="${i}"><span class="tsf-ic"></span></button>`).join('')}</div></div>
    <div class="tsf-side">
      <button type="button" class="tsf-tidy is-wait">🧹 Sắp xếp theo loại</button>
      <div class="tsf-groups">${groups.map((g, i) => `
        <button type="button" class="tsf-g" data-g="${i}"><span class="tsf-gh">${g.icon} ${esc(g.name)}</span>
          <span class="tsf-gs">${g.items.map(() => '<span class="tsf-slot"></span>').join('')}</span></button>`).join('')}</div>
    </div>
  </div>`;
  const wrap = host.firstElementChild;
  const countEl = wrap.querySelector('.tsf-count b');
  const tidyBtn = wrap.querySelector('.tsf-tidy');
  let count = 0, phase = 'dig', busy = false, done;
  const pool = [...others];
  const content = new Map(); // ô → đồ vật đã lật

  function flip(t) {
    if (content.has(t)) return;
    count++;
    countEl.textContent = count;
    const it = count >= AT ? icon : pool.shift();
    content.set(t, it);
    t.querySelector('.tsf-ic').textContent = it;
    t.classList.add('is-open');
    sfx.tap?.();
    if (it !== icon) { if (count === 2) ctx.hint(`Chưa thấy ${name}. Em lục tiếp.`); return; }
    t.classList.add('is-target');
    sfx.ding();
    phase = 'tidy';
    tidyBtn.classList.remove('is-wait');
    ctx.task('Bấm <b>🧹 Sắp xếp theo loại</b> để cất mỗi món vào đúng hộp');
    ctx.say(`Thấy rồi! Mất ${count} lần lục mới thấy ${name}. Giờ em sắp xếp lại cho gọn.`, `Thấy rồi! Mất <b>${count} lần lục</b> mới thấy ${name}. Giờ em <b>sắp xếp</b> lại.`);
  }

  async function tidy() {
    busy = true;
    tidyBtn.disabled = true;
    // lật nốt những món chưa lật, rồi từng món bay vào hộp đúng loại
    wrap.querySelectorAll('.tsf-tile').forEach((t) => { if (!content.has(t)) { const it = pool.shift(); content.set(t, it); t.querySelector('.tsf-ic').textContent = it; t.classList.add('is-open'); } });
    await sleep(400);
    const fill = groups.map(() => 0);
    const flights = [...content].map(([t, it], k) => {
      const gi = groups.findIndex(g => g.items.includes(it));
      const slot = wrap.querySelectorAll(`.tsf-g[data-g="${gi}"] .tsf-slot`)[fill[gi]++];
      return sleep(k * 110).then(() => flyIcon(t.querySelector('.tsf-ic'), slot, it)).then(() => {
        t.classList.add('is-gone');
        slot.textContent = it;
        slot.classList.add('is-full');
        if (it === icon) slot.classList.add('is-target');
        sfx.pop(k % 5);
      });
    });
    await Promise.all(flights);
    wrap.classList.add('is-tidy');
    phase = 'pick';
    busy = false;
    ctx.task(`Giờ tìm lại ${name}: chạm vào hộp có ${name}`);
    ctx.say(`Gọn rồi! Giờ tìm lại ${name}: chạm vào hộp có ${name}.`);
  }

  async function pick(b) {
    const gi = +b.dataset.g;
    if (gi !== tg) { bad(b); ctx.hint(`Hộp ${groups[gi].name.toLowerCase()} không có ${name}. ${name[0].toUpperCase() + name.slice(1)} thuộc loại nào?`); return; }
    busy = true;
    b.classList.add('is-open');
    sfx.ding();
    ctx.say(`Chỉ một lần là thấy ngay! Lúc lộn xộn em mất ${count} lần lục.`, `<b>Chỉ 1 lần</b> là thấy ngay! Lúc lộn xộn em mất <b>${count} lần</b>.`);
    await sleep(2800);
    done();
  }

  return {
    start: () => new Promise((res) => {
      done = res;
      wrap.addEventListener('click', (e) => {
        if (busy) return;
        const t = e.target.closest('.tsf-tile'), g = e.target.closest('.tsf-g');
        if (t && phase === 'dig') flip(t);
        else if (e.target.closest('.tsf-tidy') && phase === 'tidy') tidy();
        else if (g && phase === 'pick') pick(g);
        else if (g && phase === 'dig') ctx.hint(`Hộp còn lộn xộn. Em lục trong hộp lộn xộn để tìm ${name} trước.`);
        else if (t && phase === 'tidy') ctx.hint('Thấy rồi. Em bấm nút Sắp xếp theo loại.', 'Thấy rồi. Em bấm <b>🧹 Sắp xếp theo loại</b>.');
      });
    }),
    auto() {
      if (busy) return;
      if (phase === 'dig') { const t = [...wrap.querySelectorAll('.tsf-tile')].find(x => !content.has(x)); t?.click(); }
      else if (phase === 'tidy') tidyBtn.click();
      else wrap.querySelector(`.tsf-g[data-g="${tg}"]`)?.click();
    },
  };
}

const BTN = (c = '#D6E2F0') => `border: 2px solid ${c}; border-radius: 1rem; background: #fff; box-shadow: 0 5px 0 ${c}; font: inherit; color: #1E293B; cursor: pointer; touch-action: manipulation;`;

export const SORT_CSS = `
  /* xếp vào giỏ */
  .tss { position: absolute; inset: 0; display: grid; grid-template-rows: minmax(0, 0.8fr) minmax(0, 1.5fr); gap: 2.5cqh; padding: 2.5cqh 2cqi; box-sizing: border-box; }
  .tss-tray { position: relative; display: flex; gap: 1.4cqi; padding: 1.6cqh 1.4cqi; background: #fff; border: 2px solid #D6E2F0; border-radius: 1rem; }
  .tss-item { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.2em; border-radius: 0.9rem; border: 2px dashed #E2E8F0;
    font-size: min(3.6cqh, 2.2cqi); font-weight: 700; text-align: center; line-height: 1.15; color: #64748B; transition: border-color .2s, background .2s, scale .2s; }
  .tss-item .tss-ic { font-size: min(10cqh, 6cqi); line-height: 1; }
  .tss-item.is-cur { border: 3px solid #F59E0B; background: #FFFBEB; color: #78350F; scale: 1.06; animation: tssCur 1.4s ease-in-out infinite; }
  @keyframes tssCur { 50% { box-shadow: 0 0 0 6px rgba(245,158,11,0.25); } }
  .tss-item.is-gone { visibility: hidden; }
  .tss-msg { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; font-size: min(6cqh, 3.4cqi); color: #16A34A; visibility: hidden; }
  .tss.is-empty .tss-msg { visibility: visible; animation: tscIn .4s ease; }
  .tss-bins { display: grid; grid-template-columns: repeat(var(--nb), minmax(0, 1fr)); gap: 1.6cqi; }
  .tss-bin { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 0; overflow: hidden; ${BTN()} border-color: color-mix(in srgb, var(--c) 45%, #fff); box-shadow: 0 6px 0 color-mix(in srgb, var(--c) 45%, #fff); }
  .tss-bin:active { translate: 0 3px; box-shadow: 0 2px 0 color-mix(in srgb, var(--c) 45%, #fff); }
  .tss-bh { display: flex; align-items: center; justify-content: center; gap: 0.35em; padding: 0.3em 0.4em; background: var(--c); color: #fff; font-weight: 800; font-size: min(4.2cqh, 2.3cqi); line-height: 1.15; text-align: center; }
  .tss-bi { font-size: 1.3em; }
  .tss-slots { flex: 1; min-height: 0; display: grid; grid-template-rows: repeat(var(--n), minmax(0, 1fr)); gap: 0.6cqh; padding: 1cqh 1cqi; background: color-mix(in srgb, var(--c) 7%, #fff); }
  .tss-slot { display: flex; align-items: center; gap: 0.4em; min-height: 0; padding: 0 0.5em; border-radius: 0.6rem; font-size: min(3.4cqh, 1.9cqi); font-weight: 700; color: #334155; overflow: hidden; white-space: nowrap; }
  .tss-slot .tss-ic { font-size: 1.5em; line-height: 1; min-width: 1em; }
  .tss-slot.is-full { background: #fff; box-shadow: 0 1px 3px rgba(15,23,42,0.12); }
  .tss-lid { position: absolute; inset: auto 0 0; top: calc(min(4.2cqh, 2.3cqi) * 1.15 + 0.6em + 4px); display: grid; place-items: center; font-size: min(12cqh, 7cqi);
    background: repeating-linear-gradient(135deg, color-mix(in srgb, var(--c) 30%, #fff) 0 14px, color-mix(in srgb, var(--c) 22%, #fff) 14px 28px); visibility: hidden; opacity: 0; transition: opacity .35s; }
  .tss.is-closed .tss-lid { visibility: visible; opacity: 1; }
  .tss.is-closed .tss-bin.is-open .tss-lid { opacity: 0; }
  .tss.is-closed .tss-bin.is-open { border-color: #22C55E; box-shadow: 0 6px 0 #86EFAC; }

  /* chạm các số theo nhóm */
  .tst { position: absolute; inset: 0; display: grid; grid-template-rows: minmax(0, 1.7fr) minmax(0, 1fr); gap: 3cqh; padding: 2.5cqh 2cqi; box-sizing: border-box; }
  .tst-groups { display: grid; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 1.6cqh; }
  .tst-g { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr); align-items: center; gap: 1cqi; padding: 0 1.4cqi; background: #fff; border: 2px solid #E2E8F0; border-radius: 1rem; opacity: 0.6; transition: opacity .3s, border-color .3s; }
  .tst-g.is-cur, .tst-g.is-done { opacity: 1; border-color: var(--c); }
  .tst-g.is-cur { box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 22%, transparent); }
  .tst-gn { font-weight: 800; color: var(--c); font-size: min(6cqh, 3.2cqi); line-height: 1.15; }
  .tst-gs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.8cqi; height: 72%; }
  .tst-slot { display: grid; place-items: center; border-radius: 0.7rem; border: 2px dashed #E2E8F0; font-weight: 800; font-size: min(7cqh, 3.6cqi); color: #fff; }
  .tst-slot.is-full { background: var(--c); border: none; }
  .tst-nums { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 1.6cqi; padding-bottom: 6px; }
  .tst-num { ${BTN()} font-weight: 800; font-size: min(14cqh, 7cqi); }
  .tst-num:active { translate: 0 3px; box-shadow: 0 2px 0 #D6E2F0; }
  .tst-num.is-in { background: color-mix(in srgb, var(--gc) 12%, #fff); border-color: var(--gc); color: var(--gc); box-shadow: 0 5px 0 color-mix(in srgb, var(--gc) 45%, #fff); }

  /* lục hộp lộn xộn rồi sắp xếp */
  .tsf { position: absolute; inset: 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2cqi; padding: 2.5cqh 2cqi; box-sizing: border-box; }
  @container (aspect-ratio < 1.25) { .tsf { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) minmax(0, 1.05fr); gap: 2cqh; } }
  .tsf-box { position: relative; display: flex; flex-direction: column; min-height: 0; background: #FEF3C7; border: 3px solid #D97706; border-radius: 1rem; overflow: hidden; }
  .tsf-bh { display: flex; justify-content: space-between; align-items: center; gap: 0.5em; padding: 0.3em 0.7em; background: #D97706; color: #fff; font-weight: 800; font-size: min(4.4cqh, 2.6cqi); white-space: nowrap; }
  .tsf-count b { display: inline-block; min-width: 1.4em; text-align: center; background: #fff; color: #B45309; border-radius: 999px; }
  .tsf-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 1.2cqh; padding: 1.6cqh; }
  .tsf-tile { display: grid; place-items: center; min-width: 0; min-height: 0; padding: 0; border: 2px solid #FCD34D; border-radius: 0.8rem; background: repeating-linear-gradient(45deg, #FDE68A 0 10px, #FCD34D 10px 20px); box-shadow: 0 4px 0 #F59E0B; cursor: pointer; }
  .tsf-tile:nth-child(3n+1) { rotate: -4deg; } .tsf-tile:nth-child(4n+2) { rotate: 5deg; } .tsf-tile:nth-child(5n) { rotate: -2deg; }
  .tsf-ic { font-size: min(9cqh, 5cqi); line-height: 1; }
  .tsf-tile.is-open { background: #fff; border-color: #FDE68A; box-shadow: 0 2px 0 #FDE68A; }
  .tsf-tile.is-target { border: 3px solid #22C55E; box-shadow: 0 0 0 4px rgba(34,197,94,0.3); }
  .tsf-tile.is-gone { visibility: hidden; }
  .tsf-msg { position: absolute; inset: 20% 0 0; display: grid; place-items: center; font-weight: 800; font-size: min(5.5cqh, 3cqi); color: #92400E; visibility: hidden; }
  .tsf.is-tidy .tsf-msg { visibility: visible; }
  .tsf-side { display: flex; flex-direction: column; gap: 1.6cqh; min-height: 0; }
  .tsf-tidy { flex: none; height: 15%; min-height: 2.4em; ${BTN('#15803D')} background: #22C55E; border-color: #fff; color: #fff; font-weight: 800; font-size: min(4.6cqh, 2.8cqi); }
  .tsf-tidy:active { translate: 0 3px; box-shadow: 0 2px 0 #15803D; }
  .tsf-tidy.is-wait { visibility: hidden; }
  .tsf-tidy:disabled { opacity: 0.5; }
  .tsf-groups { flex: 1; min-height: 0; display: grid; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 1.4cqh; }
  .tsf-g { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.5fr); align-items: center; gap: 0.6em; min-height: 0; padding: 0 0.7em; ${BTN()} }
  .tsf-g:active { translate: 0 3px; box-shadow: 0 2px 0 #D6E2F0; }
  .tsf-gh { font-weight: 800; font-size: min(3.8cqh, 2.2cqi); line-height: 1.15; text-align: left; color: #334155; }
  .tsf-gs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.4em; height: 74%; }
  .tsf-slot { display: grid; place-items: center; border-radius: 0.6rem; border: 2px dashed #E2E8F0; font-size: min(6.4cqh, 3.4cqi); line-height: 1; }
  .tsf-slot.is-full { border: 2px solid #E2E8F0; background: #F8FAFC; }
  .tsf.is-tidy .tsf-g.is-open { border-color: #22C55E; box-shadow: 0 5px 0 #86EFAC; }
  .tsf-slot.is-target { border-color: #22C55E; background: #DCFCE7; }
`;
