/**
 * Đồ dùng chung của các màn mô phỏng Tin học 3 (phần ② Thực hành).
 * Mỗi màn: mount(host, cfg, ctx) → { start(): Promise (xong khi em làm xong việc), auto(): tự làm một bước (DEV chụp màn hình) }.
 * ctx: { say(text, shown?), hint(text, shown?), task(html) } do play.js đưa vào (thầy nói, thầy nhắc, đổi dòng việc cần làm).
 */

import { sfx } from '../../preschool/fx.js';
import { flyOne } from '../../grade3Games/fly.js';

export { sfx, flyOne };
export const sleep = (ms) => new Promise(r => setTimeout(r, ms));
export const OUT = '#334155';   // nét viền của hình vẽ
export const SKIN = '#FCD7B6';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Khung SVG của một cảnh: vẽ trong hộp vb, nền vẽ tràn ra ngoài hộp (overflow visible) nên khung nào cũng kín. */
export function svg(inner, { vb = '0 0 900 600', cls = '' } = {}) {
  return `<svg class="ths-svg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/** Nền tràn khung: mảng màu trên (tường / trời) tới y = split, mảng màu dưới (bàn / đất) từ đó xuống. */
export function backdrop(top, bottom, split, edge = '') {
  return `<rect x="-3000" y="-3000" width="6900" height="${3000 + split}" fill="${top}"/><rect x="-3000" y="${split}" width="6900" height="3000" fill="${bottom}"/>${
    edge ? `<rect x="-3000" y="${split}" width="6900" height="6" fill="${edge}"/>` : ''}`;
}

/** Nhãn tên (viên trắng) trong SVG, tâm tại (x, y). */
export function tag(x, y, text, { cls = '', fs = 26, attr = '' } = {}) {
  const w = text.length * fs * 0.55 + 30, h = fs + 18;
  return `<g class="ths-tag ${cls}" ${attr} transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}"/><text y="${fs * 0.34}" font-size="${fs}" text-anchor="middle">${text}</text></g>`;
}

/** Toạ độ của con trỏ trong hộp vẽ của svg. */
export function pt(svgEl, e) {
  const m = svgEl.getScreenCTM().inverse();
  return { x: m.a * e.clientX + m.c * e.clientY + m.e, y: m.b * e.clientX + m.d * e.clientY + m.f };
}

/** Chạm sai: rung một nhịp (dùng thuộc tính translate nên không đè transform của hình SVG). */
export function bad(el) {
  if (!el) return;
  el.classList.remove('ths-bad');
  void el.getBoundingClientRect();
  el.classList.add('ths-bad');
  sfx.boing();
  setTimeout(() => el.classList.remove('ths-bad'), 600);
}

/** Bay một bản sao của phần tử `from` tới chỗ phần tử `to` (thẻ, biểu tượng…). */
export function flyEl(from, to, html) {
  return new Promise((res) => {
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const k = Math.min(b.width / a.width, b.height / a.height, 1);
    const w = a.width * k, h = a.height * k;
    const dest = { left: b.left + (b.width - w) / 2, top: b.top + (b.height - h) / 2, width: w, height: h };
    const ms = flyOne(html ?? from.outerHTML, a, dest, { minMs: 380, maxMs: 700, onLand: res });
    if (!ms) res();
  });
}

/** Bay một biểu tượng (emoji / chữ) từ phần tử này sang phần tử kia, cỡ chữ theo khung xuất phát. */
export function flyIcon(from, to, icon) {
  const h = from.getBoundingClientRect().height;
  return flyEl(from, to, `<span style="display:grid;place-items:center;width:100%;height:100%;font-size:${Math.round(h * 0.78)}px;line-height:1;font-weight:800;font-family:'Baloo 2',sans-serif;color:#1E293B">${icon}</span>`);
}

/** Thứ tự xáo cố định (cùng một câu thì cùng một cách xếp, dễ so ảnh chụp). */
export function mix(arr, seed = 7) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Nhân vật đứng (nhìn từ trước), gốc toạ độ ở giữa hai bàn chân; cao chừng 195 đơn vị khi s = 1. */
export function kid(x, y, { s = 1, shirt = '#38BDF8', hair = '#4B3621', pants = '#1E3A8A', girl = false, cls = '', attr = '' } = {}) {
  return `<g class="tha-kid ${cls}" ${attr} transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="3" rx="36" ry="7" fill="rgba(15,23,42,0.13)"/>
    <rect x="-18" y="-64" width="15" height="62" rx="6" fill="${pants}"/><rect x="3" y="-64" width="15" height="62" rx="6" fill="${pants}"/>
    <rect x="-23" y="-10" width="21" height="12" rx="6" fill="#475569"/><rect x="2" y="-10" width="21" height="12" rx="6" fill="#475569"/>
    ${girl ? `<path d="M-30 -62 L30 -62 L24 -112 L-24 -112 Z" fill="${shirt}"/>` : ''}
    <rect x="-27" y="-130" width="54" height="74" rx="16" fill="${shirt}"/>
    <rect x="-41" y="-124" width="15" height="54" rx="7.5" fill="${shirt}"/><rect x="26" y="-124" width="15" height="54" rx="7.5" fill="${shirt}"/>
    <circle cx="-33.5" cy="-66" r="8" fill="${SKIN}"/><circle cx="33.5" cy="-66" r="8" fill="${SKIN}"/>
    ${girl ? `<circle cx="-36" cy="-150" r="13" fill="${hair}"/><circle cx="36" cy="-150" r="13" fill="${hair}"/>` : ''}
    <circle cx="0" cy="-162" r="34" fill="${SKIN}"/>
    <path d="M-34 -164 a34 34 0 0 1 68 0 q-12 -16 -34 -13 q-22 -3 -34 13 z" fill="${hair}"/>
    <circle cx="-12" cy="-158" r="3.6" fill="#1E293B"/><circle cx="12" cy="-158" r="3.6" fill="#1E293B"/>
    <circle cx="-20" cy="-148" r="5" fill="#FDA4AF" opacity="0.7"/><circle cx="20" cy="-148" r="5" fill="#FDA4AF" opacity="0.7"/>
    <path d="M-9 -146 q9 8 18 0" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

export const KIT_CSS = `
  .ths { position: absolute; inset: 0; container-type: size; display: flex; flex-direction: column; font-family: 'Baloo 2', 'Quicksand', sans-serif; color: #1E293B; user-select: none; -webkit-user-select: none; }
  .ths-pic { flex: 1 1 0; min-height: 0; position: relative; overflow: hidden; }
  .ths-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; touch-action: manipulation; }
  .ths-svg text { font-family: 'Baloo 2', 'Quicksand', sans-serif; font-weight: 700; }
  .ths-tag { opacity: 0; transition: opacity .25s; pointer-events: none; }
  .ths-tag rect { fill: #fff; stroke: #94A3B8; stroke-width: 2; }
  .ths-tag text { fill: #1E293B; }
  .ths-tag.is-on, .ths-tag.is-peek { opacity: 1; }
  .ths-tag.is-on rect { fill: #DCFCE7; stroke: #22C55E; stroke-width: 3; }
  .ths-tag.is-on text { fill: #166534; }
  .ths-tag.is-peek rect { fill: #FFFBEB; stroke: #F59E0B; }
  .ths-bad { animation: thsBad .45s ease; }
  @keyframes thsBad { 20%, 60% { translate: -7px 0; } 40%, 80% { translate: 7px 0; } }
  [data-spot] { cursor: pointer; }
  .ths-hit { fill: transparent; stroke: none; }
  /* chưa tới phần thực hành: hình chỉ để quan sát */
  .ths.is-idle [data-spot], .ths.is-idle button { cursor: default; }
`;
