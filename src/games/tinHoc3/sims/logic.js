/**
 * Câu 24 (suy luận): ba bạn Cúc, Mai, Hồng đứng cạnh nhau, trên đầu mỗi bạn là ô hoa còn trống; khay dưới có ba bông
 * hoa giấy (cúc, mai, hồng). Từng bước:
 *  1. Ai làm hoa hồng? Chạm vào bạn ấy (không phải Cúc vì bạn ấy nói với Cúc, không phải Hồng vì không trùng tên) → Mai.
 *  2. Cúc làm hoa gì? Chạm bông hoa trên khay (không phải hoa cúc) → hoa mai.
 *  3. Bông còn lại (hoa cúc) tự bay sang Hồng.
 */

import { svg, backdrop, sfx, sleep, bad, kid, OUT } from './kit.js';

const GIRLS = [{ id: 'cuc', name: 'Cúc', shirt: '#FACC15' }, { id: 'mai', name: 'Mai', shirt: '#FB923C' }, { id: 'hong', name: 'Hồng', shirt: '#F472B6' }];
const GX = [200, 450, 700];
const TRAY = { cuc: 330, mai: 450, hong: 570 };

const flower = (kind) => {
  if (kind === 'hong') return `<g><circle r="24" fill="#E11D48"/><path d="M-14 -4 q14 -20 28 0 q-14 12 -28 0 M-8 6 q8 -12 16 0" stroke="#9F1239" stroke-width="3" fill="none"/><path d="M0 24 v26" stroke="#16A34A" stroke-width="5"/><ellipse cx="10" cy="38" rx="10" ry="5" fill="#22C55E"/></g>`;
  if (kind === 'mai') return `<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${Math.cos(a * Math.PI / 180) * 15}" cy="${Math.sin(a * Math.PI / 180) * 15 - 4}" r="12" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>`).join('')}<circle cy="-4" r="7" fill="#EA580C"/><path d="M0 14 v36" stroke="#78350F" stroke-width="5"/></g>`;
  return `<g>${Array.from({ length: 16 }, (_, k) => `<ellipse rx="4.5" ry="22" fill="#F59E0B" transform="rotate(${k * 22.5}) translate(0 -14)"/>`).join('')}<circle r="9" fill="#B45309"/><path d="M0 24 v26" stroke="#16A34A" stroke-width="5"/></g>`;
};
const NAME = { cuc: 'hoa cúc', mai: 'hoa mai', hong: 'hoa hồng' };

export function logic(host, cfg, ctx) {
  const inner = `${backdrop('#FEF9C3', '#FDE68A', 400, '#EAB308')}
    <g class="tsl-say" transform="translate(450 30)"><rect x="-300" y="-24" width="600" height="50" rx="25" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>
      <text y="9" font-size="21" text-anchor="middle" fill="#334155">“Tôi và Cúc không ai làm hoa trùng tên mình!”</text></g>
    ${GIRLS.map((g, i) => `<g class="tsl-girl" data-g="${g.id}">
      <rect class="tsl-hit" x="${GX[i] - 90}" y="70" width="180" height="340" rx="20"/>
      <g class="tsl-slot" transform="translate(${GX[i]} 120)"><rect x="-44" y="-44" width="88" height="96" rx="16"/><text class="tsl-q" y="16" font-size="44" text-anchor="middle">?</text></g>
      ${kid(GX[i], 380, { s: 0.95, shirt: g.shirt, hair: '#3F2A1D', girl: true })}
      <g transform="translate(${GX[i]} 432)"><rect x="-52" y="-20" width="104" height="40" rx="20" fill="#fff" stroke="#94A3B8" stroke-width="2"/><text y="8" font-size="24" text-anchor="middle" fill="#1E293B">${g.name}</text></g>
    </g>`).join('')}
    <g class="tsl-tray"><rect x="250" y="468" width="400" height="92" rx="18" fill="#fff" stroke="#E2E8F0" stroke-width="3"/>
      ${Object.entries(TRAY).map(([k, x]) => `<g class="tsl-fl" data-f="${k}" style="translate: ${x}px 504px">${flower(k)}<rect class="tsl-hit" x="-50" y="-40" width="100" height="94"/><text y="50" font-size="16" text-anchor="middle" fill="#475569">${NAME[k]}</text></g>`).join('')}</g>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '40 0 820 570', cls: 'tsl' })}</div>`;
  const root = host.querySelector('svg');
  const girl = (id) => root.querySelector(`[data-g="${id}"]`);
  const fl = (k) => root.querySelector(`[data-f="${k}"]`);
  let step = 1, busy = false, done;

  // hoa bay từ khay lên ô trên đầu bạn (translate là thuộc tính CSS riêng nên chuyển động mượt)
  async function give(k, gid) {
    const i = GIRLS.findIndex(g => g.id === gid);
    const f = fl(k);
    f.classList.add('is-given');
    f.style.translate = `${GX[i]}px 112px`;
    girl(gid).classList.add('is-on');
    girl(gid).querySelector('.tsl-q').style.visibility = 'hidden';
    sfx.pop(3);
    await sleep(800);
  }

  async function pickGirl(g) {
    const id = g.dataset.g;
    if (id === 'cuc') { bad(g); ctx.hint('Bạn làm hoa hồng đang nói với Cúc, nên bạn ấy không phải Cúc.'); return; }
    if (id === 'hong') { bad(g); ctx.hint('Không ai làm hoa trùng tên mình, nên Hồng không làm hoa hồng.'); return; }
    busy = true;
    sfx.ding();
    await give('hong', 'mai');
    ctx.say('Không phải Cúc, không phải Hồng, vậy Mai làm hoa hồng.', 'Không phải Cúc, không phải Hồng: <b>Mai làm hoa hồng</b>.');
    step = 2;
    ctx.task('Cúc làm hoa gì? Chạm vào bông hoa trên khay');
    busy = false;
  }
  async function pickFlower(f) {
    const k = f.dataset.f;
    if (k === 'cuc') { bad(f); ctx.hint('Cúc không làm hoa trùng tên mình, nên Cúc không làm hoa cúc.'); return; }
    busy = true;
    sfx.ding();
    await give('mai', 'cuc');
    ctx.say('Cúc làm hoa mai. Bông còn lại là hoa cúc, của Hồng.', 'Cúc làm <b>hoa mai</b>. Còn lại hoa cúc cho Hồng.');
    await sleep(900);
    await give('cuc', 'hong');
    root.classList.add('is-done');
    sfx.ding();
    ctx.say('Cúc làm hoa mai, Mai làm hoa hồng, Hồng làm hoa cúc.', 'Cúc: <b>mai</b>, Mai: <b>hồng</b>, Hồng: <b>cúc</b>.');
    await sleep(3000);
    done();
  }

  root.addEventListener('click', (e) => {
    if (busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    const g = e.target.closest('.tsl-girl'), f = e.target.closest('.tsl-fl:not(.is-given)');
    if (step === 1 && g) pickGirl(g);
    else if (step === 1 && f) ctx.hint('Em tìm bạn làm hoa hồng trước: chạm vào một bạn.', 'Em tìm <b>bạn làm hoa hồng</b> trước: chạm vào một bạn.');
    else if (step === 2 && f) pickFlower(f);
    else if (step === 2 && g) ctx.hint('Em chạm vào bông hoa trên khay để chọn hoa cho Cúc.', 'Em chạm vào <b>bông hoa trên khay</b>.');
  });
  return {
    start: () => new Promise((res) => { done = res; }),
    auto() {
      if (busy) return;
      const el = step === 1 ? girl('mai') : fl('mai');
      el.querySelector('.tsl-hit').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    },
  };
}

export const LOGIC_CSS = `
  .tsl-girl, .tsl-fl { cursor: pointer; }
  .tsl-hit { fill: transparent; }
  .tsl-slot rect { fill: #fff; stroke: #CBD5E1; stroke-width: 3; stroke-dasharray: 9 7; }
  .tsl-slot text { fill: #CBD5E1; }
  .tsl-girl.is-on .tsl-slot rect { stroke: #22C55E; stroke-dasharray: none; fill: #F0FDF4; }
  .tsl-fl { transition: translate .7s cubic-bezier(.3,.1,.3,1); }
  .tsl-fl.is-given text { opacity: 0; }
  .tsl-fl.is-given { cursor: default; }
`;
