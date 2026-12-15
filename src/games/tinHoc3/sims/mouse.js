/**
 * Chuột máy tính (Câu 13, 14, 15, 16, 21, 25): màn hình ở trên, tấm lót chuột và con chuột to ở dưới.
 * Em thao tác thật trên con chuột vẽ:
 *  click — chạm một lần nút trái: biểu tượng dưới con trỏ được chọn.
 *  dbl   — chạm hai lần thật nhanh nút trái: thư mục / chương trình Vẽ mở ra. Một lần thôi thì chỉ được chọn, thầy nhắc.
 *  move  — kéo thân chuột trên tấm lót: con trỏ trên màn hình đi theo tới ngôi sao.
 *  drag  — nhấn giữ nút trái rồi kéo: quả bóng / biểu tượng đi theo con trỏ, thả tay đúng chỗ mới xong.
 */

import { svg, backdrop, sfx, sleep, bad, pt, OUT } from './kit.js';

const PX = [190, 710], PY = [50, 300];          // vùng con trỏ đi được trên màn hình
const MX = [330, 570], MY = [452, 505];         // vùng tâm con chuột đi được trên tấm lót
const toPtr = (mx, my) => [PX[0] + (mx - MX[0]) / (MX[1] - MX[0]) * (PX[1] - PX[0]), PY[0] + (my - MY[0]) / (MY[1] - MY[0]) * (PY[1] - PY[0])];
const toMouse = (px, py) => [MX[0] + (px - PX[0]) / (PX[1] - PX[0]) * (MX[1] - MX[0]), MY[0] + (py - PY[0]) / (PY[1] - PY[0]) * (MY[1] - MY[0])];
const clamp = (v, [a, b]) => Math.max(a, Math.min(b, v));
const DBL_MS = 650;

const icon = (x, y, em, name, attr = '') => `<g class="tsm-icon" ${attr} transform="translate(${x} ${y})">
  <rect class="tsm-sel" x="-48" y="-44" width="96" height="98" rx="10"/>
  <text y="6" font-size="52" text-anchor="middle">${em}</text><text y="40" font-size="19" text-anchor="middle" fill="#fff">${name}</text></g>`;

function screen(cfg) {
  const m = cfg.mode;
  if (m === 'click') return { start: [300, 120], html: icon(300, 120, '🎨', 'Vẽ', 'data-k="it"') + icon(300, 240, '📁', 'Ảnh') + icon(620, 240, '🗑️', 'Thùng rác') };
  if (m === 'dbl') {
    const paint = cfg.icon === 'paint';
    const win = paint
      ? `<rect x="250" y="80" width="400" height="200" fill="#fff"/><g transform="translate(260 90)"><rect width="34" height="34" fill="#EF4444"/><rect y="40" width="34" height="34" fill="#F59E0B"/><rect y="80" width="34" height="34" fill="#22C55E"/><rect y="120" width="34" height="34" fill="#3B82F6"/></g>
        <circle class="tsm-draw" cx="580" cy="130" r="30" fill="#FDE047" stroke="#F59E0B" stroke-width="4"/><path class="tsm-draw" d="M360 260 v-70 l60 -50 l60 50 v70 z" fill="#FCA5A5" stroke="${OUT}" stroke-width="4"/><rect class="tsm-draw" x="405" y="215" width="30" height="45" fill="#92400E"/>`
      : `<rect x="250" y="80" width="400" height="200" fill="#fff"/>${[['🏞️', 330], ['🐶', 450], ['🎂', 570]].map(([e, x]) => `<g transform="translate(${x} 175)"><rect x="-52" y="-58" width="104" height="96" rx="8" fill="#F1F5F9"/><text y="12" font-size="58" text-anchor="middle">${e}</text></g>`).join('')}
        <text x="450" y="268" font-size="20" text-anchor="middle" fill="#475569">Ảnh sinh nhật, ảnh cún, ảnh du lịch</text>`;
    return { start: [300, 140], html: icon(300, 140, paint ? '🎨' : '📁', paint ? 'Vẽ' : 'Ảnh của em', 'data-k="it"') + icon(300, 260, '🗑️', 'Thùng rác') + icon(620, 140, '🌐', 'Internet')
      + `<g class="tsm-win"><rect x="230" y="40" width="440" height="250" rx="8" fill="#fff" stroke="#94A3B8" stroke-width="3"/><rect x="230" y="40" width="440" height="40" rx="8" fill="#2563EB"/>
        <text x="250" y="68" font-size="22" fill="#fff">${paint ? '🎨 Vẽ' : '📁 Ảnh của em'}</text><text x="650" y="68" font-size="22" fill="#fff" text-anchor="end">✕</text>${win}</g>` };
  }
  if (m === 'move') return { start: [250, 260], target: [620, 110], html: `<g class="tsm-star" transform="translate(620 110)"><circle r="46" class="tsm-ring"/><text y="22" font-size="66" text-anchor="middle">⭐</text></g>` };
  // drag
  const ball = cfg.item === 'ball';
  return { start: ball ? [290, 200] : [290, 130], target: ball ? [610, 220] : [600, 240],
    html: ball
      ? `<g transform="translate(610 220)"><path class="tsm-drop" d="M-80 -30 h160 l-18 90 h-124 z" fill="#FDE68A" stroke="#B45309" stroke-width="5"/><path d="M-80 -30 h160" stroke="#92400E" stroke-width="10" stroke-linecap="round"/>
          <path d="M-60 0 h120 M-55 25 h110" stroke="#D97706" stroke-width="4"/><text y="-44" font-size="22" text-anchor="middle" fill="#fff">Giỏ</text></g>
         <g class="tsm-item" data-k="it" transform="translate(290 200)"><circle r="34" fill="#fff" stroke="${OUT}" stroke-width="4"/><text y="22" font-size="62" text-anchor="middle">⚽</text></g>`
      : `${icon(290, 250, '🗑️', 'Thùng rác')}<g transform="translate(600 240)"><rect class="tsm-drop" x="-50" y="-48" width="100" height="100" rx="10" fill="rgba(255,255,255,0.18)" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/><text y="74" font-size="18" text-anchor="middle" fill="#fff">ô trống</text></g>
         <g class="tsm-item" data-k="it" transform="translate(290 130)"><text y="6" font-size="52" text-anchor="middle">🎨</text><text y="40" font-size="19" text-anchor="middle" fill="#fff">Vẽ</text></g>` };
}

export function mouse(host, cfg, ctx) {
  const mode = cfg.mode;
  const scr = screen(cfg);
  let [px, py] = scr.start;
  let [mx, my] = toMouse(px, py);
  const labels = mode === 'click' || mode === 'dbl' || mode === 'drag';
  const inner = `${backdrop('#E0F2FE', '#D6B98C', 395, '#B08B5B')}
    <rect x="-3000" y="395" width="6900" height="3000" fill="#D6B98C"/>
    <defs><clipPath id="tsmClip"><rect x="170" y="30" width="560" height="290" rx="6"/></clipPath>
      <linearGradient id="tsmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient></defs>
    <rect x="420" y="340" width="60" height="40" fill="#64748B"/><rect x="360" y="374" width="180" height="16" rx="8" fill="#475569"/>
    <rect x="150" y="10" width="600" height="332" rx="18" fill="#1E293B"/>
    <g clip-path="url(#tsmClip)"><rect x="170" y="30" width="560" height="290" fill="url(#tsmSky)"/>
      <path d="M170 280 q140 -60 280 -10 t280 -20 v70 h-560 z" fill="#22C55E" opacity="0.55"/>
      <rect x="170" y="296" width="560" height="24" fill="rgba(15,23,42,0.55)"/><rect x="178" y="300" width="40" height="16" rx="4" fill="#38BDF8"/>
      <g class="tsm-scr">${scr.html}</g>
      <path class="tsm-ptr" d="M0 0 L0 36 L9 28 L16 43 L23 40 L16 25 L28 25 Z" fill="#fff" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
    </g>
    <rect x="250" y="368" width="400" height="228" rx="26" fill="#334155"/><rect x="262" y="380" width="376" height="204" rx="20" fill="#475569"/>
    <g class="tsm-mouse">
      <ellipse cx="4" cy="78" rx="58" ry="12" fill="rgba(0,0,0,0.25)"/>
      <path data-m="B" d="M-56 -10 v40 a56 56 0 0 0 112 0 v-40 z" fill="#F8FAFC" stroke="${OUT}" stroke-width="4"/>
      <path data-m="L" class="tsm-btn" d="M-56 -10 v-20 a56 50 0 0 1 53 -48 v68 z" stroke="${OUT}" stroke-width="4"/>
      <path data-m="R" class="tsm-btn" d="M56 -10 v-20 a56 50 0 0 0 -53 -48 v68 z" stroke="${OUT}" stroke-width="4"/>
      <rect x="-7" y="-60" width="14" height="30" rx="7" fill="#94A3B8" stroke="${OUT}" stroke-width="3" pointer-events="none"/>
      ${labels ? `<g pointer-events="none" font-size="20"><g transform="translate(-118 -66)"><rect x="-50" y="-17" width="100" height="32" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/><text y="6" text-anchor="middle" fill="#92400E">Nút trái</text></g>
        <path d="M-70 -62 L-40 -46" stroke="#F59E0B" stroke-width="3"/>
        <g transform="translate(118 -66)"><rect x="-50" y="-17" width="100" height="32" rx="16" fill="#fff" stroke="#CBD5E1" stroke-width="2"/><text y="6" text-anchor="middle" fill="#64748B">Nút phải</text></g></g>` : ''}
      <g class="tsm-hand" pointer-events="none"><circle cx="-30" cy="-46" r="11"/></g>
    </g>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '0 0 900 600', cls: `tsm tsm-${mode}` })}</div>`;
  const root = host.querySelector('svg');
  const ptr = root.querySelector('.tsm-ptr');
  const mouseG = root.querySelector('.tsm-mouse');
  const L = root.querySelector('[data-m="L"]');
  const item = root.querySelector('[data-k="it"]');
  let ix = scr.start[0], iy = scr.start[1];   // vị trí của đồ đang kéo
  let carry = false, busy = false, done, lastTap = 0, tapTimer = 0, hinted = 0;

  const draw = () => {
    ptr.setAttribute('transform', `translate(${px} ${py})`);
    mouseG.setAttribute('transform', `translate(${mx} ${my})`);
    if (item && mode === 'drag') item.setAttribute('transform', `translate(${ix} ${iy})`);
  };
  draw();
  const once = (text, shown) => { if (Date.now() - hinted > 2500) { hinted = Date.now(); ctx.hint(text, shown); } };
  const near = (a, b, r) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
  const finish = async (text, shown, ms = 2600) => { busy = true; root.classList.add('is-done'); sfx.ding(); ctx.say(text, shown); await sleep(ms); done(); };

  // nháy chuột (chạm nút trái rồi thả)
  function clickL() {
    if (mode === 'click') { item.classList.add('is-sel'); finish('Nháy chuột: nhấn nút trái một lần rồi thả. Biểu tượng Vẽ đã được chọn.', '<b>Nháy chuột</b>: biểu tượng Vẽ đã được chọn.'); return; }
    if (mode !== 'dbl') return;
    const now = Date.now();
    clearTimeout(tapTimer);
    if (now - lastTap < DBL_MS) {
      lastTap = 0;
      item.classList.add('is-sel');
      root.classList.add('is-open');
      finish(cfg.icon === 'paint' ? 'Nháy đúp chuột: chương trình Vẽ đã mở ra.' : 'Nháy đúp chuột: thư mục Ảnh của em đã mở ra.', `<b>Nháy đúp chuột</b>: ${cfg.icon === 'paint' ? 'chương trình Vẽ' : 'thư mục'} đã mở ra.`, 3000);
      return;
    }
    lastTap = now;
    item.classList.add('is-sel');
    tapTimer = setTimeout(() => { item.classList.remove('is-sel'); ctx.hint('Mới nháy một lần nên biểu tượng chỉ được chọn. Em nháy hai lần thật nhanh.', 'Mới nháy <b>một lần</b> nên chỉ được chọn. Em nháy <b>hai lần thật nhanh</b>.'); }, DBL_MS + 50);
  }

  function moveTo(nmx, nmy) {
    mx = clamp(nmx, MX); my = clamp(nmy, MY);
    [px, py] = toPtr(mx, my);
    if (carry) { ix = px; iy = py; }
    draw();
    if (mode === 'move' && near([px, py], scr.target, 40)) { root.classList.add('is-hit'); finish('Di chuyển chuột: em đẩy chuột, con trỏ đi theo tới ngôi sao.', '<b>Di chuyển chuột</b>: con trỏ đã tới ngôi sao.'); }
  }

  function release() {
    L.classList.remove('is-press');
    if (!carry) return;
    carry = false;
    if (near([ix, iy], scr.target, 55)) {
      ix = scr.target[0]; iy = scr.target[1]; draw();
      finish(cfg.item === 'ball' ? 'Kéo thả chuột: nhấn giữ, kéo tới giỏ rồi mới thả. Quả bóng đã vào giỏ.' : 'Kéo thả chuột: biểu tượng đã sang chỗ mới.', `<b>Kéo thả chuột</b>: ${cfg.item === 'ball' ? 'quả bóng đã vào giỏ' : 'biểu tượng đã sang chỗ mới'}.`);
      return;
    }
    sfx.boing();
    ctx.hint(`Em thả tay sớm quá nên ${cfg.item === 'ball' ? 'quả bóng' : 'biểu tượng'} nằm lại giữa đường. Nhấn giữ nút trái, kéo tới nơi rồi mới thả.`, 'Thả tay <b>sớm quá</b>. Nhấn giữ nút trái, kéo tới nơi rồi mới thả.');
  }

  let drag = null;
  root.addEventListener('pointerdown', (e) => {
    if (busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    const part = e.target.closest('[data-m]')?.dataset.m;
    if (!part) return;
    e.preventDefault();
    const p = pt(root, e);
    if (part === 'R') { bad(e.target); ctx.hint('Đó là nút phải. Nút trái nằm ở bên trái, phía trên của chuột.', 'Đó là <b>nút phải</b>. Em dùng <b>nút trái</b>.'); return; }
    if (mode === 'click' || mode === 'dbl') {
      if (part === 'B') { once('Em chạm vào nút trái của chuột, ở phía trên bên trái.', 'Em chạm vào <b>nút trái</b> của chuột.'); return; }
      L.classList.add('is-press');
      sfx.tap?.();
      setTimeout(() => L.classList.remove('is-press'), 140);
      clickL();
      return;
    }
    if (mode === 'move' && part === 'L') { once('Di chuyển chuột không cần nhấn nút. Em đặt tay lên thân chuột rồi kéo đi.', 'Không cần nhấn nút. Em kéo <b>thân chuột</b>.'); }
    if (mode === 'drag' && part === 'L') {
      L.classList.add('is-press');
      sfx.tap?.();
      if (near([px, py], [ix, iy], 50)) carry = true;
      else once('Con trỏ chưa nằm trên đồ cần kéo. Em đưa con trỏ tới đó trước.');
    }
    root.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: p.x, y: p.y, mx, my, part, moved: false };
  });
  root.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id || busy) return;
    const p = pt(root, e);
    const dx = p.x - drag.x, dy = p.y - drag.y;
    if (Math.hypot(dx, dy) > 6) drag.moved = true;
    if (mode === 'drag' && drag.part === 'B' && drag.moved && near([px, py], [ix, iy], 50)) once('Kéo thân chuột thì chỉ con trỏ đi. Phải nhấn giữ nút trái thì đồ mới đi theo.', 'Phải <b>nhấn giữ nút trái</b> thì đồ mới đi theo.');
    moveTo(drag.mx + dx, drag.my + dy);
  });
  const up = (e) => { if (!drag || e.pointerId !== drag.id) return; drag = null; if (!busy) release(); };
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);

  async function glide(tx, ty, steps = 14) {
    const [smx, smy] = [mx, my];
    const [emx, emy] = toMouse(tx, ty);
    for (let k = 1; k <= steps; k++) { moveTo(smx + (emx - smx) * k / steps, smy + (emy - smy) * k / steps); await sleep(40); }
  }

  return {
    start: () => new Promise((res) => { done = res; }),
    async auto() {
      if (busy) return;
      if (mode === 'click') { L.classList.add('is-press'); clickL(); return; }
      if (mode === 'dbl') { clickL(); await sleep(120); clickL(); return; }
      if (mode === 'move') { await glide(...scr.target); return; }
      L.classList.add('is-press');
      carry = true;
      await glide(...scr.target);
      release();
    },
  };
}

export const MOUSE_CSS = `
  .tsm .tsm-btn { fill: #E2E8F0; cursor: pointer; transition: fill .1s; }
  .tsm [data-m="B"] { cursor: grab; }
  .tsm-click [data-m="B"], .tsm-dbl [data-m="B"] { cursor: default; }
  .tsm [data-m="L"] { fill: #FEF3C7; }
  .tsm .tsm-btn.is-press { fill: #F59E0B; }
  .tsm-hand { fill: rgba(245,158,11,0.0); }
  .tsm-icon text, .tsm-item text { pointer-events: none; }
  .tsm-sel { fill: transparent; }
  .tsm-icon.is-sel .tsm-sel { fill: rgba(255,255,255,0.3); stroke: #fff; stroke-width: 2; }
  .tsm-win { visibility: hidden; opacity: 0; transform-origin: 300px 140px; scale: 0.2; transition: opacity .3s, scale .35s cubic-bezier(.2,1.2,.4,1); }
  .tsm.is-open .tsm-win { visibility: visible; opacity: 1; scale: 1; }
  .tsm-ring { fill: rgba(253,224,71,0.25); stroke: #FDE047; stroke-width: 4; stroke-dasharray: 10 8; }
  .tsm.is-hit .tsm-ring { fill: rgba(34,197,94,0.35); stroke: #22C55E; stroke-dasharray: none; }
  .tsm.is-done .tsm-drop { stroke: #22C55E; }
  .ths.is-idle .tsm [data-m] { cursor: default; }
`;
