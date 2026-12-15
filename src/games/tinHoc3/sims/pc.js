/**
 * Hai màn quanh chiếc máy tính:
 *  shutdown — Câu 23: tắt máy đúng cách: nháy Start → Power → Shut down, đợi máy tắt rồi nháy nút nguồn màn hình.
 *             Dải 4 bước ở trên sáng dần. Bấm nút nguồn thân máy / màn hình khi chưa tắt máy: thầy nhắc.
 *  distance — Câu 7: nhìn ngang, em kéo ghế của bạn ra xa / lại gần; thước đo từ mắt tới màn hình đổi theo,
 *             thả tay trong khoảng 50 cm đến 80 cm (vạch xanh) là xong.
 */

import { svg, backdrop, sfx, sleep, bad, pt, OUT, SKIN } from './kit.js';

const STEPS = ['Start', 'Power', 'Shut down', 'Nút nguồn màn hình'];

export function shutdown(host, cfg, ctx) {
  const inner = `${backdrop('#E0F2FE', '#D6B98C', 470, '#B08B5B')}
    <defs><linearGradient id="tspSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient></defs>
    <g class="tsp-tower"><rect x="760" y="170" width="120" height="300" rx="12" fill="#475569" stroke="${OUT}" stroke-width="4"/><rect x="780" y="200" width="80" height="10" rx="5" fill="#334155"/><rect x="780" y="222" width="80" height="10" rx="5" fill="#334155"/>
      <g data-act="tower"><circle cx="820" cy="300" r="22" fill="#334155" stroke="#94A3B8" stroke-width="4"/><path d="M820 288 v12 M810 294 a14 14 0 1 0 20 0" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round" class="tsp-led2"/></g></g>
    <rect x="390" y="400" width="80" height="55" fill="#64748B"/><rect x="320" y="448" width="220" height="20" rx="10" fill="#475569"/>
    <rect x="80" y="16" width="700" height="400" rx="20" fill="#1E293B"/>
    <circle data-act="mon" class="tsp-mbtn" cx="720" cy="394" r="13"/><circle class="tsp-led" cx="690" cy="394" r="5"/>
    <g class="tsp-screen">
      <rect x="100" y="36" width="660" height="340" fill="url(#tspSky)"/>
      <path d="M100 320 q160 -70 330 -10 t330 -20 v86 h-660 z" fill="#22C55E" opacity="0.55"/>
      <g font-size="44" text-anchor="middle"><text x="160" y="100">📁</text><text x="160" y="190">🎨</text><text x="160" y="280">🌐</text></g>
      <rect x="100" y="344" width="660" height="32" fill="rgba(15,23,42,0.7)"/>
      <g data-act="start" class="tsp-start"><rect x="104" y="346" width="110" height="28" rx="6"/><text x="159" y="367" font-size="20" text-anchor="middle" fill="#fff">⊞ Start</text></g>
      <text x="740" y="367" font-size="18" text-anchor="end" fill="#E2E8F0">10:30</text>
      <g class="tsp-menu"><rect x="104" y="136" width="250" height="206" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
        <g font-size="22" fill="#334155"><text x="126" y="176">📄 Tài liệu</text><text x="126" y="214">🖼️ Ảnh</text><text x="126" y="252">⚙️ Cài đặt</text></g>
        <g data-act="power" class="tsp-item"><rect x="114" y="280" width="140" height="48" rx="8"/><text x="128" y="312" font-size="22" fill="#1E293B">⏻ Power</text></g></g>
      <g class="tsp-pmenu"><rect x="262" y="176" width="210" height="160" rx="10" fill="#fff" stroke="#94A3B8" stroke-width="2"/>
        <g data-act="sleep" class="tsp-item"><rect x="270" y="184" width="194" height="44" rx="8"/><text x="284" y="214" font-size="21" fill="#1E293B">🌙 Sleep</text></g>
        <g data-act="off" class="tsp-item"><rect x="270" y="234" width="194" height="44" rx="8"/><text x="284" y="264" font-size="21" fill="#1E293B">⏻ Shut down</text></g>
        <g data-act="restart" class="tsp-item"><rect x="270" y="284" width="194" height="44" rx="8"/><text x="284" y="314" font-size="21" fill="#1E293B">🔄 Restart</text></g></g>
    </g>
    <g class="tsp-dark"><rect x="100" y="36" width="660" height="340" fill="#0F172A"/><text class="tsp-bye" x="430" y="215" font-size="30" text-anchor="middle" fill="#E2E8F0">Đang tắt máy…</text></g>
    <g class="ths-tag tsp-tag" transform="translate(720 440)"><rect x="-110" y="-20" width="220" height="40" rx="20"/><text y="8" font-size="20" text-anchor="middle">Nút nguồn màn hình</text></g>`;
  host.innerHTML = `<div class="tsp-steps">${STEPS.map((s, i) => `<span class="tsp-step" data-i="${i}"><b>${i + 1}</b>${s}</span>`).join('<i>➜</i>')}</div>
    <div class="ths-pic">${svg(inner, { vb: '0 0 900 490', cls: 'tsp' })}</div>`;
  const root = host.querySelector('svg');
  const ORDER = ['start', 'power', 'off', 'mon'];
  let step = 0, busy = false, done;
  const HINTS = {
    tower: 'Không tắt máy bằng nút nguồn ở thân máy, máy dễ hỏng. Em nháy nút Start trước.',
    mon: 'Máy tính chưa tắt. Em tắt máy tính trước, nút nguồn màn hình để sau cùng.',
    sleep: 'Sleep là cho máy ngủ, máy chưa tắt. Em chọn Shut down.',
    restart: 'Restart là khởi động lại, máy sẽ bật lên lại. Em chọn Shut down.',
    start: 'Menu Start đang mở rồi.', power: 'Em chọn tiếp trong menu đang mở.',
  };
  const NEXT = ['Em nháy nút <b>Start</b> ở góc dưới bên trái màn hình', 'Em nháy nút <b>Power</b>', 'Em nháy <b>Shut down</b>', 'Máy đã tắt. Em nháy <b>nút nguồn màn hình</b>'];
  const lit = () => host.querySelectorAll('.tsp-step').forEach((s, i) => { s.classList.toggle('is-on', i < step); s.classList.toggle('is-cur', i === step); });

  async function act(g) {
    const a = g.dataset.act;
    if (a !== ORDER[step]) { bad(g); sfx.boing?.(); ctx.hint((a === 'power' || a === 'start') && step > 0 ? HINTS[a] : HINTS[a] || `Chưa đúng thứ tự. ${NEXT[step].replace(/<[^>]*>/g, '')}.`); return; }
    sfx.pop(step + 1);
    step++;
    lit();
    root.classList.add(`is-s${step}`);
    if (step === 3) {
      busy = true;
      ctx.say('Máy tính đang tắt. Đợi màn hình tối hẳn.');
      await sleep(1800);
      root.classList.add('is-off');
      busy = false;
      ctx.task(NEXT[3]);
      ctx.say('Máy tính đã tắt. Giờ em nháy nút nguồn màn hình.', 'Máy tính đã tắt. Giờ em nháy <b>nút nguồn màn hình</b>.');
      return;
    }
    if (step === 4) {
      busy = true;
      sfx.ding();
      ctx.say('Tắt máy đúng cách: Start, Power, Shut down, rồi tắt nút nguồn màn hình.', 'Đúng cách: <b>Start → Power → Shut down</b> → nút nguồn màn hình.');
      await sleep(3000);
      done();
      return;
    }
    ctx.task(NEXT[step]);
  }

  root.addEventListener('click', (e) => {
    const g = e.target.closest('[data-act]');
    if (!g || busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    act(g);
  });
  return {
    start: () => new Promise((res) => { done = res; lit(); }),
    auto() { if (!busy) root.querySelector(`[data-act="${ORDER[step]}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })); },
  };
}

// ── Khoảng cách từ mắt tới màn hình ─────────────────────────────────────────────────────────────────
const CM = 5.2;            // 1 cm = 5.2 đơn vị vẽ
const SCREEN_X = 760;      // mặt màn hình (nhìn ngang)
const EYE_Y = 196;

function sideKid(eyeX) {
  // bạn nhỏ ngồi ghế nhìn ngang sang phải, mắt ở (eyeX, EYE_Y)
  const x = eyeX - 18;
  return `<g class="tsp-kid" transform="translate(${x} 0)">
    <rect x="-70" y="330" width="96" height="16" rx="6" fill="#B45309"/><rect x="-66" y="346" width="10" height="104" fill="#92400E"/><rect x="12" y="346" width="10" height="104" fill="#92400E"/>
    <rect x="-80" y="210" width="16" height="130" rx="6" fill="#B45309"/>
    <path d="M-40 330 h70 v100 h-16 v-84 h-54 z" fill="#1E3A8A"/>
    <rect x="-52" y="232" width="58" height="104" rx="22" fill="#38BDF8"/>
    <path d="M-6 250 q46 20 70 50" stroke="#38BDF8" stroke-width="20" fill="none" stroke-linecap="round"/><circle cx="66" cy="302" r="10" fill="${SKIN}"/>
    <circle cx="0" cy="200" r="40" fill="${SKIN}"/>
    <path d="M-40 196 a40 40 0 0 1 76 -14 q-28 -6 -40 8 q-14 -6 -36 6 z" fill="#4B3621"/>
    <circle cx="18" cy="${EYE_Y - 4}" r="5" fill="#1E293B"/><path d="M38 214 q-6 6 -14 4" stroke="#B45309" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function distance(host, cfg, ctx) {
  let cm = 30;
  const tick = (c) => `<g transform="translate(${SCREEN_X - c * CM} 0)"><path d="M0 ${EYE_Y + 6} v${c % 10 ? 8 : 16}" stroke="#334155" stroke-width="2"/>${c % 10 ? '' : `<text y="${EYE_Y + 40}" font-size="18" text-anchor="middle" fill="#334155">${c}</text>`}</g>`;
  const ticks = []; for (let c = 0; c <= 110; c += 5) ticks.push(tick(c));
  const inner = `${backdrop('#E0F2FE', '#E7D3B0', 450, '#C4A574')}
    <rect x="${SCREEN_X - 80 * CM}" y="-3000" width="${30 * CM}" height="3450" fill="#22C55E" opacity="0.08"/>
    <rect x="600" y="300" width="300" height="20" fill="#B45309"/><rect x="860" y="320" width="16" height="130" fill="#92400E"/><rect x="610" y="320" width="16" height="130" fill="#92400E"/>
    <rect x="640" y="288" width="90" height="12" rx="4" fill="#475569"/>
    <rect x="800" y="250" width="30" height="50" fill="#64748B"/><rect x="770" y="292" width="90" height="10" rx="5" fill="#475569"/>
    <rect x="${SCREEN_X}" y="110" width="26" height="150" rx="8" fill="#1E293B"/><rect x="${SCREEN_X - 4}" y="118" width="6" height="134" fill="#38BDF8"/>
    <g class="tsp-ruler">
      <rect x="${SCREEN_X - 80 * CM}" y="${EYE_Y + 2}" width="${30 * CM}" height="30" fill="#BBF7D0"/>
      <text x="${SCREEN_X - 65 * CM}" y="${EYE_Y - 96}" font-size="19" text-anchor="middle" fill="#15803D">50 cm đến 80 cm</text>
      ${ticks.join('')}
    </g>
    <g class="tsp-sit">${sideKid(SCREEN_X - cm * CM)}</g>
    <path class="tsp-line" stroke-width="4" stroke-dasharray="10 7" fill="none"/>
    <g class="tsp-read"><rect x="-70" y="-30" width="140" height="48" rx="24"/><text y="5" font-size="28" text-anchor="middle"></text></g>
    <g class="tsp-handle"><circle r="30" class="tsp-grab"/><text y="10" font-size="30" text-anchor="middle">↔</text></g>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '160 40 740 440', cls: 'tsp-dist' })}</div>`;
  const root = host.querySelector('svg');
  const sit = root.querySelector('.tsp-sit');
  const line = root.querySelector('.tsp-line');
  const read = root.querySelector('.tsp-read');
  const handle = root.querySelector('.tsp-handle');
  let busy = false, done, drag = null;
  const zone = () => (cm < 50 ? 'near' : cm > 80 ? 'far' : 'ok');
  const draw = () => {
    const ex = SCREEN_X - cm * CM;
    sit.innerHTML = sideKid(ex);
    line.setAttribute('d', `M${ex} ${EYE_Y - 4} H${SCREEN_X - 4}`);
    read.setAttribute('transform', `translate(${(ex + SCREEN_X) / 2} ${EYE_Y - 50})`);
    read.querySelector('text').textContent = `${Math.round(cm)} cm`;
    handle.setAttribute('transform', `translate(${ex - 30} 400)`);
    root.dataset.zone = zone();
  };
  draw();
  root.addEventListener('pointerdown', (e) => {
    if (busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    if (!e.target.closest('.tsp-kid, .tsp-handle')) { ctx.hint('Em kéo ghế của bạn sang trái hoặc sang phải.', 'Em <b>kéo ghế</b> của bạn sang trái hoặc sang phải.'); return; }
    e.preventDefault();
    root.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: pt(root, e).x, cm };
  });
  root.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    cm = Math.max(20, Math.min(105, drag.cm - (pt(root, e).x - drag.x) / CM));
    draw();
  });
  const up = (e) => { if (!drag || e.pointerId !== drag.id) return; drag = null; check(); };
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);

  async function check() {
    const z = zone();
    if (z === 'near') { bad(sit); ctx.hint(`${Math.round(cm)} cm: gần quá, mắt mau mỏi. Em kéo ghế ra xa thêm.`, `<b>${Math.round(cm)} cm</b>: gần quá, mắt mau mỏi.`); return; }
    if (z === 'far') { bad(sit); ctx.hint(`${Math.round(cm)} cm: xa quá, khó nhìn rõ chữ. Em kéo ghế lại gần hơn.`, `<b>${Math.round(cm)} cm</b>: xa quá, khó nhìn rõ chữ.`); return; }
    busy = true;
    sfx.ding();
    ctx.say(`${Math.round(cm)} xăng-ti-mét: vừa đẹp! Mắt cách màn hình từ 50 đến 80 xăng-ti-mét.`, `<b>${Math.round(cm)} cm</b>: vừa đẹp! Mắt cách màn hình <b>50 cm đến 80 cm</b>.`);
    await sleep(2800);
    done();
  }
  return {
    start: () => new Promise((res) => { done = res; }),
    async auto() {
      if (busy) return;
      while (cm < 65) { cm = Math.min(65, cm + 5); draw(); await sleep(50); }
      check();
    },
  };
}

export const PC_CSS = `
  .tsp-steps { flex: none; display: flex; align-items: center; justify-content: center; gap: 0.35em; padding: 0.4em 0.5em; background: #F8FAFC; border-bottom: 2px solid #E2E8F0; font-size: clamp(0.75rem, 1vh + 0.45rem, 1.15rem); font-weight: 700; color: #94A3B8; flex-wrap: nowrap; white-space: nowrap; }
  .tsp-steps i { font-style: normal; }
  .tsp-step { display: flex; align-items: center; gap: 0.3em; padding: 0.15em 0.6em 0.15em 0.2em; border: 2px solid #E2E8F0; border-radius: 999px; background: #fff; }
  .tsp-step b { display: grid; place-items: center; width: 1.5em; height: 1.5em; border-radius: 50%; background: #E2E8F0; color: #64748B; }
  .tsp-step.is-cur { border-color: #F59E0B; color: #92400E; }
  .tsp-step.is-cur b { background: #F59E0B; color: #fff; }
  .tsp-step.is-on { border-color: #4ADE80; color: #166534; background: #F0FDF4; }
  .tsp-step.is-on b { background: #22C55E; color: #fff; }
  .tsp [data-act] { cursor: pointer; }
  .tsp-start rect { fill: #2563EB; }
  .tsp-item rect { fill: transparent; }
  .tsp-item:hover rect { fill: #E0F2FE; }
  .tsp-menu, .tsp-pmenu { visibility: hidden; }
  .tsp.is-s1 .tsp-menu, .tsp.is-s2 .tsp-pmenu { visibility: visible; }
  .tsp.is-s1 .tsp-start rect { fill: #1D4ED8; }
  .tsp.is-s2 [data-act="power"] rect { fill: #DBEAFE; }
  .tsp.is-s3 .tsp-menu, .tsp.is-s3 .tsp-pmenu { visibility: hidden; }
  .tsp-dark { opacity: 0; pointer-events: none; transition: opacity 1.2s; }
  .tsp.is-s3 .tsp-dark { opacity: 1; }
  .tsp.is-off .tsp-bye { opacity: 0; transition: opacity .4s; }
  .tsp-mbtn { fill: #334155; stroke: #94A3B8; stroke-width: 3; }
  .tsp-led { fill: #22C55E; }
  .tsp.is-off .tsp-mbtn { fill: #F59E0B; animation: tspBlink 1s ease-in-out infinite; }
  .tsp.is-off .tsp-tag { opacity: 1; }
  .tsp.is-s4 .tsp-led { fill: #475569; }
  .tsp.is-s4 .tsp-mbtn { fill: #334155; animation: none; }
  .tsp.is-s3 .tsp-led2 { stroke: #475569; }
  @keyframes tspBlink { 50% { fill: #FDE68A; } }
  .tsp-dist .tsp-kid, .tsp-dist .tsp-handle { cursor: grab; }
  .tsp-grab { fill: #FEF3C7; stroke: #F59E0B; stroke-width: 4; }
  .tsp-read rect { fill: #fff; stroke-width: 3; }
  .tsp-dist[data-zone="ok"] .tsp-read rect { stroke: #22C55E; } .tsp-dist[data-zone="ok"] .tsp-read text { fill: #15803D; } .tsp-dist[data-zone="ok"] .tsp-line { stroke: #22C55E; }
  .tsp-dist[data-zone="near"] .tsp-read rect, .tsp-dist[data-zone="far"] .tsp-read rect { stroke: #EF4444; }
  .tsp-dist[data-zone="near"] .tsp-read text, .tsp-dist[data-zone="far"] .tsp-read text { fill: #B91C1C; }
  .tsp-dist[data-zone="near"] .tsp-line, .tsp-dist[data-zone="far"] .tsp-line { stroke: #EF4444; }
`;
