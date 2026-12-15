/**
 * Tìm đường theo số nhà, số phòng:
 *  street   — Câu 45: phố nhìn từ trên xuống, dãy nhà số lẻ phía dưới (bên phải Nam), số chẵn phía trên. Nam đứng giữa
 *             nhà 51 (phía sau) và 49 (phía trước). Ba nút: Đi về phía sau / Băng qua đường / Đi về phía trước.
 *             Đi sai hướng: Nam đi thử, thấy số nhà, thầy giải thích rồi Nam quay lại. Đi đúng: phố trôi, số nhà giảm dần tới 25.
 *  corridor — Câu 46: hành lang khách sạn nhìn từ trên xuống. Hoa đứng ở cửa phòng 305 nhìn ra hành lang (tay trái đỏ, tay phải xanh).
 *             Bước 1 quay trái / quay phải, bước 2 nhìn bên tay trái / tay phải.
 */

import { svg, backdrop, sfx, sleep, bad, OUT, SKIN, kid } from './kit.js';

const HW = 140;          // mỗi nhà rộng 140
const NAM_X = 300;       // Nam luôn đứng ở x = 300 trên khung, phố trôi
const S_MIN = -3, S_MAX = 16;

const house = (s, top) => {
  const n = top ? 52 - 2 * s : 51 - 2 * s;
  const x = s * HW - HW / 2 + 70, roof = ['#EF4444', '#F59E0B', '#8B5CF6', '#0EA5E9', '#10B981'][((s % 5) + 5) % 5];
  const y = top ? 12 : 350;
  return `<g class="tsw-house" data-n="${n}">
    <rect x="${x - 58}" y="${y}" width="116" height="118" rx="6" fill="#FFF7ED" stroke="${OUT}" stroke-width="3"/>
    <rect x="${x - 58}" y="${top ? y : y + 98}" width="116" height="20" fill="${roof}"/>
    <rect x="${x - 40}" y="${y + (top ? 36 : 22)}" width="28" height="26" rx="3" fill="#BAE6FD" stroke="${OUT}" stroke-width="2"/>
    <rect x="${x + 12}" y="${y + (top ? 36 : 22)}" width="28" height="26" rx="3" fill="#BAE6FD" stroke="${OUT}" stroke-width="2"/>
    <rect x="${x - 15}" y="${top ? y + 70 : y + 52}" width="30" height="46" fill="#92400E"/>
    <g transform="translate(${x} ${top ? y + 98 : y + 8})"><rect class="tsw-plate" x="-30" y="-2" width="60" height="30" rx="6"/><text y="21" font-size="22" text-anchor="middle">${n}</text></g>
  </g>`;
};

export function street(host, cfg, ctx) {
  const inner = `${backdrop('#86EFAC', '#86EFAC', 0)}
    <g class="tsw-world">
      <rect x="-1000" y="140" width="4000" height="48" fill="#E2E8F0"/><rect x="-1000" y="190" width="4000" height="104" fill="#64748B"/>
      <path d="M-1000 242 H3000" stroke="#F8FAFC" stroke-width="6" stroke-dasharray="40 30"/>
      <rect x="-1000" y="296" width="4000" height="52" fill="#E2E8F0"/>
      ${Array.from({ length: S_MAX - S_MIN + 1 }, (_, k) => house(S_MIN + k, true) + house(S_MIN + k, false)).join('')}
      <g class="tsw-minh" transform="translate(${13 * HW + 48} 342)">${kid(0, 0, { s: 0.3, shirt: '#F472B6', hair: '#1E293B' })}<text y="-66" font-size="26" text-anchor="middle">👋</text></g>
    </g>
    <g class="tsw-nam" transform="translate(${NAM_X} 342)">${kid(0, 0, { s: 0.32, shirt: '#38BDF8' })}
      <text y="-70" font-size="18" text-anchor="middle" fill="#1E293B" font-weight="800">Nam</text></g>
    <g class="tsw-dir" font-size="20" font-weight="800"><g transform="translate(${NAM_X + 70} 322)"><rect x="-4" y="-18" width="128" height="28" rx="14" fill="#fff" opacity="0.9"/><text x="60" y="3" text-anchor="middle" fill="#15803D">Phía trước ➜</text></g>
      <g transform="translate(${NAM_X - 70} 322)"><rect x="-124" y="-18" width="128" height="28" rx="14" fill="#fff" opacity="0.9"/><text x="-60" y="3" text-anchor="middle" fill="#64748B">⬅ Phía sau</text></g></g>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '0 0 900 480', cls: 'tsw' })}</div>
    <div class="ths-choose tsw-btns"><button type="button" class="ths-cbtn" data-go="back">⬅ Đi về phía sau</button><button type="button" class="ths-cbtn" data-go="cross">↕ Băng qua đường</button><button type="button" class="ths-cbtn" data-go="fwd">Đi về phía trước ➜</button></div>`;
  const root = host.querySelector('svg');
  const world = root.querySelector('.tsw-world');
  const nam = root.querySelector('.tsw-nam');
  let pos = 70, busy = false, done;      // vị trí của Nam trên phố (đơn vị vẽ)
  const move = (to, ms) => { world.style.transition = `transform ${ms}ms ease-in-out`; pos = to; world.style.transform = `translateX(${NAM_X - pos}px)`; return sleep(ms + 60); };
  world.style.transform = `translateX(${NAM_X - pos}px)`;
  const plate = (n, on) => root.querySelector(`.tsw-house[data-n="${n}"]`)?.classList.toggle('is-lit', on);

  async function go(b) {
    const k = b.dataset.go;
    busy = true;
    if (k === 'cross') {
      nam.style.transition = 'transform 900ms ease-in-out'; nam.style.transform = 'translateY(-160px)';
      await sleep(950);
      [52, 50].forEach(n => plate(n, true));
      bad(b); b.classList.add('is-bad');
      ctx.hint('Bên này là dãy số chẵn: 52, 50. Số 25 là số lẻ, ở cùng bên với 49 và 51.', 'Bên này là <b>số chẵn</b>. 25 là <b>số lẻ</b>, cùng bên với 49, 51.');
      await sleep(2200);
      [52, 50].forEach(n => plate(n, false));
      nam.style.transform = '';
      await sleep(950);
    } else if (k === 'back') {
      await move(-2 * HW + 70, 1400);
      [51, 53, 55].forEach(n => plate(n, true));
      bad(b); b.classList.add('is-bad');
      ctx.hint('Về phía sau số nhà lớn dần: 51, 53, 55. Càng đi càng xa số 25.', 'Phía sau số nhà <b>lớn dần</b>: 51, 53, 55. Càng đi càng xa 25.');
      await sleep(2200);
      [51, 53, 55].forEach(n => plate(n, false));
      await move(70, 1400);
    } else {
      b.classList.add('is-ok');
      host.querySelectorAll('.ths-cbtn').forEach(x => { x.disabled = true; });
      sfx.ding();
      ctx.say('Đi về phía trước, không băng qua đường: số nhà giảm dần 49, 47, 45… tới 25.', 'Phía trước số nhà <b>giảm dần</b>: 49, 47, 45… tới 25.');
      for (let s = 1; s <= 13; s++) plate(51 - 2 * s, false);
      const steps = 13;
      for (let s = 1; s <= steps; s++) {
        await move(s * HW, 330);
        plate(51 - 2 * s, true);
        sfx.pop(s % 5);
      }
      root.classList.add('is-done');
      sfx.ding();
      ctx.say('Tới nhà số 25 rồi! Minh đang vẫy tay chào.', 'Tới <b>nhà số 25</b> rồi! Minh đang vẫy tay chào.');
      await sleep(2600);
      done();
      return;
    }
    busy = false;
  }
  host.querySelector('.tsw-btns').addEventListener('click', (e) => {
    const b = e.target.closest('.ths-cbtn');
    if (b && !busy && !b.disabled && !host.closest('.ths')?.classList.contains('is-idle')) go(b);
  });
  return {
    start: () => new Promise((res) => { done = res; plate(49, true); plate(51, true); setTimeout(() => { plate(49, false); plate(51, false); }, 2500); }),
    auto() { if (!busy) host.querySelector('[data-go="fwd"]').click(); },
  };
}

// ── Hành lang khách sạn ─────────────────────────────────────────────────────────────────────────────
const ODD = [311, 309, 307, 305, 303, 301];     // dãy dưới, trái → phải
const EVEN = [312, 310, 308, 306, 304, 302];    // dãy trên, trái → phải
const RX = (i) => 105 + i * 138;
const HOA = { x: RX(3), y: 300 };

function room(n, i, top) {
  const x = RX(i), y = top ? 20 : 340;
  return `<g class="tsw-room" data-n="${n}"><rect x="${x - 64}" y="${y}" width="128" height="120" fill="#FEF3C7" stroke="#D6B98C" stroke-width="3"/>
    <rect class="tsw-door" x="${x - 32}" y="${top ? y + 108 : y}" width="64" height="12" rx="3"/>
    <g transform="translate(${x} ${y + 62})"><rect class="tsw-plate" x="-40" y="-22" width="80" height="40" rx="8"/><text y="9" font-size="26" text-anchor="middle">${n}</text></g></g>`;
}

function hoaTop() {
  // Hoa nhìn từ trên xuống, mặt hướng lên (y âm); tay trái (đỏ) bên trái, tay phải (xanh) bên phải
  return `<g class="tsw-hoa-body">
    <path d="M0 -62 l14 22 h-28 z" fill="#F59E0B"/>
    <ellipse cx="0" cy="0" rx="40" ry="24" fill="#F472B6" stroke="${OUT}" stroke-width="3"/>
    <circle cx="-44" cy="-4" r="11" fill="${SKIN}" stroke="#EF4444" stroke-width="5"/><circle cx="44" cy="-4" r="11" fill="${SKIN}" stroke="#2563EB" stroke-width="5"/>
    <circle cx="0" cy="0" r="20" fill="#4B3621"/><circle cx="0" cy="-16" r="6" fill="${SKIN}"/>
    <g font-size="17" font-weight="800" text-anchor="middle"><text x="-44" y="30" fill="#DC2626">Trái</text><text x="44" y="30" fill="#2563EB">Phải</text></g>
  </g>`;
}

export function corridor(host, cfg, ctx) {
  const inner = `${backdrop('#E7E5E4', '#E7E5E4', 0)}
    <rect x="30" y="140" width="840" height="200" fill="#FDE68A" opacity="0.45"/>
    <path d="M30 240 H870" stroke="#D6B98C" stroke-width="3" stroke-dasharray="18 14"/>
    ${EVEN.map((n, i) => room(n, i, true)).join('')}${ODD.map((n, i) => room(n, i, false)).join('')}
    <g class="tsw-aunt" transform="translate(${RX(1) - 44} 52)"><text y="14" font-size="34" text-anchor="middle">👵</text></g>
    <g class="tsw-hoa" style="translate: ${HOA.x}px ${HOA.y}px">${hoaTop()}</g>
    <text x="${HOA.x}" y="474" font-size="20" font-weight="800" text-anchor="middle" fill="#9D174D">Hoa</text>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '20 10 860 470', cls: 'tsw-cor' })}</div>
    <div class="ths-choose tsw-btns" data-step="1">
      <button type="button" class="ths-cbtn" data-go="L">↶ Quay sang trái</button><button type="button" class="ths-cbtn" data-go="R">Quay sang phải ↷</button>
      <button type="button" class="ths-cbtn" data-go="HL">👈 Nhìn bên tay trái</button><button type="button" class="ths-cbtn" data-go="HR">Nhìn bên tay phải 👉</button></div>`;
  const root = host.querySelector('svg');
  const hoa = root.querySelector('.tsw-hoa');
  const bar = host.querySelector('.tsw-btns');
  let step = 1, busy = false, done;
  const place = (x, y, deg, ms) => { hoa.style.transition = `translate ${ms}ms ease-in-out, rotate 500ms ease-in-out`; hoa.style.translate = `${x}px ${y}px`; hoa.style.rotate = `${deg}deg`; return sleep(Math.max(ms, 500) + 60); };
  const lit = (ns, on) => ns.forEach(n => root.querySelector(`.tsw-room[data-n="${n}"]`)?.classList.toggle(on === 'bad' ? 'is-bad' : 'is-lit', !!on));

  async function go(b) {
    const k = b.dataset.go;
    busy = true;
    if (step === 1 && k === 'R') {
      await place(HOA.x, 240, 0, 500);
      await place(HOA.x, 240, 90, 500);
      await place(RX(5), 240, 90, 1200);
      lit([303, 301], true);
      bad(b); b.classList.add('is-bad');
      ctx.hint('Bên phải số phòng nhỏ dần: 303, 301. Không tới được phòng 310.', 'Bên phải số phòng <b>nhỏ dần</b>: 303, 301. Không tới được 310.');
      await sleep(2200);
      lit([303, 301], false);
      await place(HOA.x, 240, 90, 1200);
      await place(HOA.x, HOA.y, 0, 600);
    } else if (step === 1 && k === 'L') {
      b.classList.add('is-ok');
      sfx.ding();
      await place(HOA.x, 240, 0, 500);
      await place(HOA.x, 240, -90, 500);
      lit([307, 309], true);
      await place(RX(1), 240, -90, 1700);
      ctx.say('Quay sang trái, đi dọc hành lang: số phòng lớn dần 307, 309. Giờ phòng 310 ở bên tay nào?', 'Quay trái: số phòng <b>lớn dần</b> 307, 309. Phòng 310 ở bên tay nào?');
      step = 2;
      bar.dataset.step = '2';
      ctx.task('Phòng 310 ở bên tay nào của Hoa? Chạm nút');
    } else if (step === 2 && k === 'HL') {
      lit([309], 'bad');
      bad(b); b.classList.add('is-bad');
      ctx.hint('Bên tay trái là dãy số lẻ: 309, 311. 310 là số chẵn, ở dãy bên kia.', 'Tay trái là dãy <b>số lẻ</b>. 310 là <b>số chẵn</b>, ở dãy bên kia.');
      await sleep(1800);
      lit([309], false);
    } else if (step === 2 && k === 'HR') {
      b.classList.add('is-ok');
      bar.querySelectorAll('.ths-cbtn').forEach(x => { x.disabled = true; });
      lit([307, 309], false);
      lit([310], true);
      root.classList.add('is-done');
      sfx.ding();
      ctx.say('Phòng 310 ở bên tay phải! Bác Hương đang chờ.', 'Phòng <b>310</b> ở <b>bên tay phải</b>! Bác Hương đang chờ.');
      await sleep(2800);
      done();
      return;
    }
    busy = false;
  }
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('.ths-cbtn');
    if (b && !busy && !b.disabled && !host.closest('.ths')?.classList.contains('is-idle')) go(b);
  });
  return {
    start: () => new Promise((res) => { done = res; lit([303, 307], true); setTimeout(() => step === 1 && lit([303, 307], false), 2600); }),
    auto() { if (!busy) bar.querySelector(`[data-go="${step === 1 ? 'L' : 'HR'}"]`).click(); },
  };
}

export const WALK_CSS = `
  .tsw-plate { fill: #fff; stroke: #94A3B8; stroke-width: 2; }
  .tsw-house.is-lit .tsw-plate, .tsw-room.is-lit .tsw-plate { fill: #FEF3C7; stroke: #F59E0B; stroke-width: 4; }
  .tsw-room.is-bad .tsw-plate { fill: #FEE2E2; stroke: #EF4444; stroke-width: 4; }
  .tsw.is-done .tsw-house[data-n="25"] .tsw-plate, .tsw-cor.is-done .tsw-room[data-n="310"] .tsw-plate { fill: #DCFCE7; stroke: #22C55E; stroke-width: 5; }
  .tsw-minh text { opacity: 0; } .tsw.is-done .tsw-minh text { opacity: 1; }
  .tsw-nam, .tsw-hoa { will-change: transform; }
  .tsw-door { fill: #B45309; }
  .tsw-cor.is-done .tsw-room[data-n="310"] .tsw-door { fill: #22C55E; }
  .tsw-aunt { opacity: 0; transition: opacity .5s; } .tsw-cor.is-done .tsw-aunt { opacity: 1; }
  .tsw-btns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tsw-cor + .tsw-btns, .tsw-btns[data-step] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tsw-btns[data-step="1"] [data-go^="H"], .tsw-btns[data-step="2"] [data-go="L"], .tsw-btns[data-step="2"] [data-go="R"] { display: none; }
`;
