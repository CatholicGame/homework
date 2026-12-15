/**
 * Cảnh có các "điểm chạm": em chạm vào đúng thứ được hỏi ngay trên hình (bộ phận máy tính, đèn tín hiệu, biển báo…).
 * Chạm sai: hiện tên của thứ vừa chạm + thầy nói nó dùng để làm gì (sai cũng học được tên). Chạm đúng: thứ đó sáng lên,
 * hiện nhãn tên và "hoạt động" (lớp is-live-<id>, is-found, is-done trên svg, hình tự diễn bằng CSS).
 * cfg: { art, opts, want: [id cần chạm], given: [id đã sáng sẵn], good: { id: lời khi đúng }, live: false (không diễn riêng một bộ phận),
 *   flow: { info, decide, act } — dải ba ô Thông tin → Quyết định → Hành động, điền dần;
 *   choose: [{ t, ok, why }] — sau khi có thông tin, em chọn quyết định bằng nút to dưới hình }.
 */

import { svg, tag, bad, sfx, sleep, esc } from './kit.js';
import { desk } from './artDesk.js';
import { STORY } from './artStory.js';

const ART = { desk, ...STORY };
const FLOW = [['info', '👀', 'Thông tin'], ['decide', '🧠', 'Quyết định'], ['act', '🏃', 'Hành động']];

export function spot(host, cfg, ctx) {
  const art = ART[cfg.art](cfg.opts || {});
  const want = cfg.want || [];
  const flow = cfg.flow;
  const cls = [`tha-${cfg.art}`, ...Object.keys(cfg.opts || {}).map(k => `tha-${k}`)].join(' ');
  const tags = `<g class="ths-tags">${Object.entries(art.spots).map(([id, s]) => tag(s.tag[0], s.tag[1], s.name, { attr: `data-tag="${id}"` })).join('')}</g>`;
  host.innerHTML = `
    ${flow ? `<div class="ths-flow">${FLOW.map(([k, ic, name], i) => `${i ? '<span class="ths-farrow">➜</span>' : ''}
      <div class="ths-fbox" data-k="${k}"><b>${ic} ${name}</b><span class="ths-fval"><i>${esc(flow[k])}</i></span></div>`).join('')}</div>` : ''}
    <div class="ths-pic">${svg(art.inner + tags, { vb: art.vb, cls })}</div>
    ${cfg.choose ? `<div class="ths-choose is-wait">${cfg.choose.map((o, i) => `<button type="button" class="ths-cbtn" data-i="${i}">${o.t}</button>`).join('')}</div>` : ''}`;
  const root = host.querySelector('.ths-svg');
  const found = new Set();
  const groups = (id) => [...root.querySelectorAll(`[data-spot="${id}"]`)];
  const tagEl = (id) => root.querySelector(`[data-tag="${id}"]`);
  const fill = (k) => { host.querySelector(`.ths-fbox[data-k="${k}"]`)?.classList.add('is-on'); sfx.pop(FLOW.findIndex(f => f[0] === k)); };
  const mark = (id) => { found.add(id); groups(id).forEach(el => el.classList.add('is-on')); tagEl(id)?.classList.add('is-on'); };
  (cfg.given || []).forEach(mark);
  if (cfg.given?.length && flow) host.querySelector('.ths-fbox[data-k="info"]').classList.add('is-on');

  const choose = () => new Promise((res) => {
    const bar = host.querySelector('.ths-choose');
    bar.classList.remove('is-wait');
    bar.addEventListener('click', (e) => {
      const b = e.target.closest('.ths-cbtn');
      if (!b || b.disabled) return;
      const o = cfg.choose[+b.dataset.i];
      if (!o.ok) { b.disabled = true; b.classList.add('is-bad'); bad(b); ctx.hint(o.why); return; }
      sfx.ding();
      b.classList.add('is-ok');
      bar.querySelectorAll('.ths-cbtn').forEach(x => { x.disabled = true; });
      res();
    });
  });

  function start() {
    return new Promise((resolve) => {
      let busy = false;
      const finish = async () => {
        busy = true;
        root.classList.add('is-found');
        if (cfg.live !== false && cfg.art === 'desk' && want.length === 1) root.classList.add('is-focus', `is-live-${want[0]}`);
        if (flow && !cfg.given?.length) { await sleep(600); fill('info'); await sleep(1000); }
        if (cfg.choose) await choose();
        if (flow) { fill('decide'); await sleep(1000); }
        root.classList.add('is-done');
        if (flow) fill('act');
        await sleep(cfg.endMs ?? (flow ? 2500 : 2800));
        resolve();
      };
      root.addEventListener('click', (e) => {
        const el = e.target.closest('[data-spot]');
        if (busy || !el) return;
        const id = el.dataset.spot;
        if (found.has(id)) return;
        const s = art.spots[id] || {};
        if (want.includes(id)) {
          mark(id);
          sfx.pop(found.size);
          const good = cfg.good?.[id] || s.good;
          if (good) ctx.say(good);
          if (want.every(w => found.has(w))) finish();
          return;
        }
        const t = tagEl(id);
        if (t) { t.classList.add('is-peek'); clearTimeout(t._off); t._off = setTimeout(() => t.classList.remove('is-peek'), 2800); }
        bad(el);
        ctx.hint(cfg.hints?.[id] || s.hint || 'Chưa đúng, em thử chạm chỗ khác.');
      });
      if (want.every(w => found.has(w))) finish();
    });
  }

  return {
    start,
    auto() {
      const next = want.find(id => !found.has(id));
      if (next) { groups(next)[0].dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
      host.querySelector(`.ths-choose:not(.is-wait) .ths-cbtn[data-i="${cfg.choose?.findIndex(o => o.ok)}"]`)?.click();
    },
  };
}

export const SPOT_CSS = `
  .ths-flow { flex: none; display: flex; align-items: stretch; gap: 0.4em; padding: 0.4em 0.6em; background: #F8FAFC; border-bottom: 2px solid #E2E8F0; font-size: clamp(0.78rem, 1.1vh + 0.48rem, 1.2rem); }
  .ths-fbox { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 0.1em; background: #fff; border: 2px dashed #CBD5E1; border-radius: 0.8em; padding: 0.2em 0.5em 0.3em; text-align: center; line-height: 1.2; }
  .ths-fbox b { color: #94A3B8; font-size: 0.85em; white-space: nowrap; }
  .ths-fval { flex: 1; display: grid; place-items: center; font-weight: 700; color: #1E293B; min-height: 2.4em; }
  .ths-fval i { font-style: normal; visibility: hidden; }
  .ths-fbox.is-on { border-style: solid; border-color: #F59E0B; background: #FFFBEB; animation: thsFbox .45s cubic-bezier(.2,1.4,.4,1); }
  .ths-fbox.is-on b { color: #B45309; }
  .ths-fbox.is-on i { visibility: visible; }
  @keyframes thsFbox { from { scale: 0.92; } }
  .ths-farrow { align-self: center; color: #94A3B8; font-size: 1.1em; }
  .ths-choose { flex: none; display: flex; gap: 0.6em; padding: 0.5em 0.6em; background: #F8FAFC; border-top: 2px solid #E2E8F0; font-size: clamp(0.9rem, 1.2vh + 0.6rem, 1.4rem); }
  .ths-choose.is-wait { visibility: hidden; }
  .ths-cbtn { flex: 1 1 0; min-width: 0; border: 2px solid #D6E2F0; border-radius: 0.9em; background: #fff; box-shadow: 0 4px 0 #D6E2F0; font: inherit; font-weight: 700; color: #1E293B; padding: 0.45em 0.6em; cursor: pointer; touch-action: manipulation; }
  .ths-cbtn:active { translate: 0 3px; box-shadow: 0 1px 0 #D6E2F0; }
  .ths-cbtn.is-ok { background: #F0FDF4; border-color: #4ADE80; box-shadow: 0 4px 0 #86EFAC; color: #15803D; }
  .ths-cbtn.is-bad { background: #FEF2F2; border-color: #FCA5A5; box-shadow: 0 4px 0 #FECACA; color: #B91C1C; }
`;
