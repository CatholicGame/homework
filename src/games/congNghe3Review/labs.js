/**
 * 🔬 Phòng thực hành của ⚙️ Ôn tập Công nghệ 3: mỗi bài một cảnh tự vẽ, bé làm đúng các bước của bài.
 *   sort   Bài 1: xếp đồ vật vào giỏ Tự nhiên / Sản phẩm công nghệ
 *   lamp   Bài 2: phòng tối, đặt đèn chắc chắn, cắm điện, bật công tắc, chỉnh độ sáng, hướng chiếu, tắt
 *   fan    Bài 3: dời quạt xa rèm, cắm điện, chọn số, tuốc năng, tắt
 *   radio  Bài 4: đài phát sóng → ăng ten, dò đài (rè / VOV1 / VOV2 / VOV3), âm lượng
 *   tv     Bài 5: đài truyền hình → ăng ten mái nhà → ti vi, chọn kênh, âm lượng, khoảng cách ngồi
 *   hazard Bài 6: tìm chỗ nguy hiểm trong nhà
 * mountLab(host, kind, { parts }) → dispose(). Khung: sân khấu (SVG) | cột phải (lời nhắn · nút điều khiển · các bước · bộ phận).
 * Lời nhắn có chiều cao cố định, nút điều khiển giữ chỗ từ đầu nên không có gì xô lệch khi bé thao tác.
 */

import { sfx, say, stopSpeaking, isMuted } from '../preschool/fx.js';
import { audioCtx } from '../../engine/sfx.js';

const INK = '#3F3A40';
const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Chuyển dần o[k] tới v (đi chậm hơn khi người dùng tắt hiệu ứng), gọi fn mỗi khung hình. */
function tween(o, k, v, fn, ms = 600) {
  const from = o[k], t0 = performance.now(), dur = reduced() ? ms * 1.6 : ms;
  cancelAnimationFrame(o[`_${k}`]);
  const step = (now) => {
    const u = Math.min(1, (now - t0) / dur), e = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
    o[k] = from + (v - from) * e;
    fn();
    if (u < 1) o[`_${k}`] = requestAnimationFrame(step);
  };
  o[`_${k}`] = requestAnimationFrame(step);
}

// ── Âm thanh tổng hợp: tiếng rè / tiếng quạt (nhiễu lọc) và giai điệu ngắn ──────────────
function noise({ type = 'bandpass', freq = 1200, q = 0.7 } = {}) {
  const c = audioCtx();
  if (!c) return { set() {}, stop() {} };
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain();
  g.gain.value = 0;
  src.connect(f).connect(g).connect(c.destination);
  src.start();
  return {
    set(v, fq) { if (fq) f.frequency.setTargetAtTime(fq, c.currentTime, 0.2); g.gain.setTargetAtTime(isMuted() ? 0 : v, c.currentTime, 0.15); },
    stop() { try { g.gain.setTargetAtTime(0, c.currentTime, 0.05); setTimeout(() => src.stop(), 300); } catch { /* đã dừng */ } },
  };
}
function melody(getVol) {
  const c = audioCtx();
  const notes = [523, 587, 659, 523, 659, 784, 784, 659, 587, 523, 587, 659, 587, 523];
  let i = 0, timer = 0, stopped = false;
  const play = () => {
    if (stopped) return;
    const v = getVol();
    if (c && v > 0 && !isMuted()) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle'; o.frequency.value = notes[i % notes.length];
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.05 * v, c.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.32);
      o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.35);
    }
    i++;
    timer = setTimeout(play, i % 7 === 0 ? 520 : 300);
  };
  play();
  return { stop() { stopped = true; clearTimeout(timer); } };
}

// ── Khung chung ────────────────────────────────────────────────────────────
function frame(host, { kind, svg, ctrl = '', steps = [], parts = null, hello }) {
  host.innerHTML = `<div class="cn3-lab cn3-lab-${kind}">
    <div class="cn3-lab-main"><div class="cn3-lab-stage">${svg}</div>
      ${parts ? `<div class="cn3-lab-parts"><small>Bộ phận (chạm để xem):</small>${parts.map((p, k) => `<button type="button" class="cn3-tap-name" data-part="${k}">${esc(p.name)}</button>`).join('')}</div>` : ''}</div>
    <div class="cn3-lab-side">
      <div class="cn3-lab-info"><b>${esc(hello[0])}</b><span>${hello[1]}</span></div>
      ${ctrl ? `<div class="cn3-lab-ctrl">${ctrl}</div>` : ''}
      ${steps.length ? `<ol class="cn3-steps">${steps.map((t, k) => `<li data-k="${k}"><i>${k + 1}</i><span>${t}</span></li>`).join('')}</ol>` : ''}
    </div></div>`;
  const root = host.firstElementChild;
  const info = root.querySelector('.cn3-lab-info');
  let next = 0;
  const api = {
    root,
    $: (s) => root.querySelector(s),
    $$: (s) => [...root.querySelectorAll(s)],
    msg(title, text, tone = '') {
      info.className = `cn3-lab-info ${tone}`;
      info.innerHTML = `<b>${esc(title)}</b><span>${text}</span>`;
      info.classList.remove('is-pop'); void info.offsetWidth; info.classList.add('is-pop');
    },
    /** Bước k xong (chỉ tính khi đúng thứ tự). Trả về true nếu vừa xong. */
    step(k) {
      if (k !== next) return false;
      root.querySelector(`.cn3-steps li[data-k="${k}"]`)?.classList.add('is-done');
      next++;
      sfx.ding();
      api.guide();
      if (next === steps.length) setTimeout(() => api.onAll?.(), 500);
      return true;
    },
    get next() { return next; },
    /** Chấm nhấp nháy ở chỗ cần chạm cho bước tiếp theo (phần tử có data-go="k"). */
    guide() {
      root.querySelectorAll('.cn3-steps li').forEach(li => li.classList.toggle('is-now', +li.dataset.k === next));
      root.querySelectorAll('[data-go]').forEach(el => el.classList.toggle('is-next', el.dataset.go.split(' ').includes(String(next))));
    },
    flash(el) { if (!el) return; el.classList.remove('is-flash'); void el.getBoundingClientRect(); el.classList.add('is-flash'); },
  };
  if (parts) {
    root.querySelectorAll('[data-part]').forEach(b => {
      b.onclick = () => {
        const p = parts[+b.dataset.part];
        root.querySelectorAll('.cn3-tap-name').forEach(x => x.classList.toggle('is-on', x === b));
        api.msg(p.name, esc(p.fn));
        api.flash(root.querySelector(`[data-pt="${b.dataset.part}"]`));
        sfx.tap();
      };
    });
  }
  return api;
}
/** Chạm vào bộ phận trên hình: hiện tên + chức năng (trừ khi bộ phận đó có việc riêng). */
function partInfo(api, parts, k) {
  const p = parts[k];
  api.msg(p.name, esc(p.fn));
  api.$$('.cn3-tap-name').forEach(x => x.classList.toggle('is-on', +x.dataset.part === k));
}
function done(api, title, text) {
  api.msg(title, text, 'is-win');
  sfx.ding();
  api.root.classList.add('is-win');
}

// ── Bài 1: xếp vào giỏ ──────────────────────────────────────────────────────
const SORT_ITEMS = [
  ['🌳', 'Cây xanh', 0], ['💡', 'Đèn học', 1, 'học tập'], ['☀️', 'Mặt trời', 0], ['📺', 'Ti vi', 1, 'giải trí'], ['🐔', 'Con gà', 0],
  ['🍚', 'Nồi cơm điện', 1, 'ăn uống'], ['🌊', 'Biển', 0], ['🧺', 'Máy giặt', 1, 'mặc'], ['⛰️', 'Núi đá', 0], ['🛏️', 'Giường ngủ', 1, 'nghỉ ngơi'],
  ['🌸', 'Bông hoa', 0], ['📻', 'Ra-đi-ô', 1, 'giải trí'], ['🚲', 'Xe đạp', 1, 'đi lại'], ['🐟', 'Con cá', 0],
];
function labSort(host) {
  const api = frame(host, {
    kind: 'sort', ctrl: `<div class="cn3-found">Đã xếp <b>0/${SORT_ITEMS.length}</b></div>`, hello: ['👆 Chạm một thẻ', 'rồi chạm vào giỏ đúng: <b>Tự nhiên</b> (có sẵn) hay <b>Sản phẩm công nghệ</b> (con người làm ra).'],
    svg: `<div class="cn3-sort">
      <div class="cn3-sort-tray">${SORT_ITEMS.map(([e, n], i) => `<button type="button" class="cn3-card" data-i="${i}"><span>${e}</span><b>${n}</b></button>`).join('')}</div>
      <div class="cn3-baskets">
        <button type="button" class="cn3-basket is-nat" data-b="0"><span class="cn3-basket-h">🌳 Tự nhiên</span><span class="cn3-basket-in"></span></button>
        <button type="button" class="cn3-basket is-tech" data-b="1"><span class="cn3-basket-h">⚙️ Sản phẩm công nghệ</span><span class="cn3-basket-in"></span></button>
      </div></div>`,
  });
  let sel = null, left = SORT_ITEMS.length;
  api.$$('.cn3-card').forEach(c => {
    c.onclick = () => {
      if (c.classList.contains('is-in')) return;
      sel = sel === c ? null : c;
      api.$$('.cn3-card').forEach(x => x.classList.toggle('is-sel', x === sel));
      api.$('.cn3-baskets').classList.toggle('is-picking', !!sel);
      sfx.tap();
    };
  });
  api.$$('.cn3-basket').forEach(b => {
    b.onclick = () => {
      if (!sel) { api.msg('Chọn thẻ trước', 'Em chạm vào một thẻ ở trên, rồi mới chạm vào giỏ.', 'is-warn'); api.flash(api.$('.cn3-sort-tray')); return; }
      const [e, n, kind, need] = SORT_ITEMS[+sel.dataset.i];
      if (kind !== +b.dataset.b) {
        sfx.boing();
        sel.animate([{ translate: '-6px 0' }, { translate: '6px 0' }, { translate: '0 0' }], { duration: 300 });
        api.msg('Chưa đúng', kind ? `${esc(n)} do <b>con người làm ra</b>, nên là sản phẩm công nghệ.` : `${esc(n)} <b>có sẵn trong tự nhiên</b>, không do con người làm ra.`, 'is-warn');
        return;
      }
      const card = sel, inBox = b.querySelector('.cn3-basket-in');
      sel = null;
      api.$('.cn3-baskets').classList.remove('is-picking');
      const a = card.getBoundingClientRect(), t = inBox.getBoundingClientRect();
      card.classList.add('is-in');
      card.classList.remove('is-sel');
      const chip = document.createElement('span');
      chip.className = 'cn3-in-chip';
      chip.innerHTML = `${e}<small>${esc(n)}${need ? ` · ${need}` : ''}</small>`;
      const ghost = card.cloneNode(true);
      ghost.className = 'cn3-card cn3-ghost';
      Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
      document.body.appendChild(ghost);
      ghost.animate([{ transform: 'none' }, { transform: `translate(${t.left + t.width / 2 - a.left - a.width / 2}px, ${t.top + 20 - a.top - a.height / 2}px) scale(.5)`, opacity: 0.4 }],
        { duration: reduced() ? 900 : 520, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = () => { ghost.remove(); inBox.appendChild(chip); };
      sfx.pop(SORT_ITEMS.length - left);
      api.msg(`${e} ${n}`, kind ? `Sản phẩm công nghệ, phục vụ nhu cầu <b>${need}</b>.` : 'Có sẵn trong tự nhiên.', 'is-ok');
      api.$('.cn3-found').innerHTML = `Đã xếp <b>${SORT_ITEMS.length - left + 1}/${SORT_ITEMS.length}</b>`;
      if (--left === 0) setTimeout(() => done(api, '🎉 Giỏi lắm!', 'Tự nhiên là những thứ có sẵn. Sản phẩm công nghệ do con người làm ra, phục vụ <b>ăn, mặc, nghỉ ngơi, học tập, giải trí</b>.'), 700);
    };
  });
  return () => {};
}

// ── Bài 2: đèn học ──────────────────────────────────────────────────────────
const LAMP_ANGLES = [88, 54, 19]; // chiếu xuống chân đèn · vào trang sách (đúng) · vào mắt bạn nhỏ
function labLamp(host, { parts }) {
  const hand = `<g class="cn3-kid">
      <rect x="396" y="236" width="56" height="10" fill="#B45309" ${S}/><line x1="404" y1="246" x2="404" y2="320" ${S}/><line x1="446" y1="246" x2="446" y2="320" ${S}/>
      <rect x="404" y="176" width="38" height="62" rx="14" fill="#38BDF8" ${S}/>
      <path d="M412 192 Q 380 206 356 226" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M412 192 Q 380 206 356 226" fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="353" cy="227" r="6" fill="#FCD9B6" ${S}/><line x1="348" y1="232" x2="340" y2="222" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="420" cy="152" r="24" fill="#FCD9B6" ${S}/><path d="M397 150 Q 400 122 432 128 Q 446 134 444 156 Q 432 140 412 142 Z" fill="#3B2A28" ${S}/>
      <g class="cn3-eye-open"><circle cx="404" cy="152" r="3" fill="${INK}"/></g><g class="cn3-eye-shut"><path d="M399 150 L 409 154 M399 156 L 409 152" ${S}/></g>
      <path class="cn3-mouth" d="M400 166 Q 406 170 412 166" fill="none" ${S}/>
    </g>`;
  const svg = `<svg viewBox="0 0 480 320" class="cn3-scene">
    <defs><linearGradient id="cnBeam" x1="0" x2="1"><stop offset="0" stop-color="#FEF9C3" stop-opacity=".95"/><stop offset="1" stop-color="#FEF9C3" stop-opacity="0"/></linearGradient></defs>
    <rect class="cn3-room" width="480" height="320"/>
    <g><rect x="320" y="26" width="128" height="92" rx="4" fill="#0F172A" ${S}/><circle cx="420" cy="54" r="14" fill="#FEF3C7"/><circle cx="414" cy="50" r="12" fill="#0F172A"/>
      <circle cx="346" cy="48" r="2" fill="#fff"/><circle cx="372" cy="80" r="1.6" fill="#fff"/><circle cx="398" cy="96" r="2" fill="#fff"/><line x1="384" y1="26" x2="384" y2="118" ${S}/></g>
    <g data-go="1"><rect x="24" y="180" width="30" height="42" rx="6" fill="#F8FAFC" ${S}/><rect x="33" y="192" width="4" height="9" fill="${INK}"/><rect x="42" y="192" width="4" height="9" fill="${INK}"/></g>
    <rect class="cn3-desk" x="60" y="232" width="420" height="14" ${S}/><rect class="cn3-desk2" x="66" y="246" width="408" height="74"/>
    <path d="M292 232 L 296 222 Q 318 214 342 222 Q 366 214 388 222 L 392 232 Z" fill="#fff" ${S}/><line x1="342" y1="222" x2="342" y2="232" ${S}/>
    <path d="M304 222 Q 320 218 334 222 M350 222 Q 364 218 380 222" fill="none" stroke="#94A3B8" stroke-width="2"/>
    <polygon class="cn3-glow" points="290,232 400,232 390,226 300,226" fill="#FEF08A"/>
    ${hand}
    <path class="cn3-cord" fill="none" stroke="${INK}" stroke-width="3"/>
    <g class="cn3-plug" data-go="1"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#1E293B" ${S}/></g>
    <g class="cn3-lamp">
      <g class="cn3-beam-g"><polygon class="cn3-beam" points="40,-24 270,-120 270,120 40,24" fill="url(#cnBeam)"/></g>
      <g data-pt="4" class="cn3-hit" data-act="base" data-go="0"><ellipse cx="0" cy="226" rx="48" ry="9" fill="#F97316" ${S}/></g>
      <g data-pt="1" class="cn3-hit" data-act="switch" data-go="1 4"><rect x="20" y="212" width="26" height="14" rx="5" fill="#fff" ${S}/><circle class="cn3-led" cx="33" cy="219" r="4"/></g>
      <g data-pt="0" class="cn3-hit" data-act="body"><path d="M-14 224 L -14 140 L 60 90" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-14 224 L -14 140 L 60 90" fill="none" stroke="#FB923C" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-14" cy="140" r="8" fill="#FED7AA" ${S}/></g>
      <g class="cn3-head">
        <g data-pt="3" class="cn3-hit" data-act="shade" data-go="3"><path d="M-8 -12 L 0 -14 L 42 -32 L 42 32 L 0 14 L -8 12 Z" fill="#F97316" ${S}/></g>
        <g data-pt="2" class="cn3-hit" data-act="bulb"><circle class="cn3-bulb" cx="30" cy="0" r="11" ${S}/></g>
        <circle cx="0" cy="0" r="7" fill="#FED7AA" ${S}/>
      </g>
    </g>
    <g class="cn3-bubble"><rect rx="12" height="34" fill="#fff" ${S}/><text y="22" font-size="15" font-weight="800" fill="${INK}"></text></g>
  </svg>`;
  const api = frame(host, {
    kind: 'lamp', parts, svg, hello: ['🌙 Trời tối rồi', 'Bạn nhỏ cần đèn để học. Em làm theo các bước bên dưới, chạm vào đèn trên hình.'],
    ctrl: `<div class="cn3-ctrl-row"><span>Độ sáng</span>${[1, 2, 3].map(l => `<button type="button" class="cn3-cbtn" data-lv="${l}" data-go="2">${'🔆'.repeat(l)}</button>`).join('')}</div>
      <div class="cn3-ctrl-row"><span>Hướng chiếu</span><button type="button" class="cn3-cbtn" data-tilt="1" data-go="3">↶ Lên</button><button type="button" class="cn3-cbtn" data-tilt="-1" data-go="3">Xuống ↷</button></div>`,
    steps: ['Đặt đèn ở chỗ chắc chắn', 'Cắm điện rồi bật công tắc', 'Chỉnh độ sáng', 'Chỉnh hướng chiếu vào trang sách', 'Học xong thì tắt đèn'],
  });
  const st = { x: 70, tilt: -10, placed: false, plugged: false, on: false, lv: 2, ang: 0, av: LAMP_ANGLES[0], offAt: -1e9 };
  const lamp = api.$('.cn3-lamp'), head = api.$('.cn3-head'), beamG = api.$('.cn3-beam-g');
  const plug = api.$('.cn3-plug'), cord = api.$('.cn3-cord');
  const bubble = api.$('.cn3-bubble');
  const sayKid = (t) => {
    const txt = bubble.querySelector('text');
    if (!t) { bubble.style.opacity = 0; return; }
    txt.textContent = t;
    const w = Math.min(300, txt.getComputedTextLength() + 24);
    bubble.querySelector('rect').setAttribute('width', w);
    bubble.setAttribute('transform', `translate(${Math.max(4, 446 - w)} 84)`);
    txt.setAttribute('x', 12);
    bubble.style.opacity = 1;
  };
  function paint() {
    lamp.setAttribute('transform', `translate(${st.x} 0) rotate(${st.tilt} 0 232)`);
    const a = st.av;
    head.setAttribute('transform', `translate(60 90) rotate(${a})`);
    beamG.setAttribute('transform', `translate(60 90) rotate(${a})`);
    const lit = st.on && st.plugged;
    api.root.style.setProperty('--lv', lit ? st.lv : 0);
    api.root.classList.toggle('is-lit', lit);
    api.root.classList.toggle('is-hot', lit || performance.now() - st.offAt < 6000);
    // dây điện: từ đế đèn tới phích
    const bx = st.x - 40, by = 228;
    const [px, py] = st.plugged ? [39, 214] : [30, 300];
    plug.setAttribute('transform', `translate(${px} ${py}) rotate(${st.plugged ? 90 : 0})`);
    cord.setAttribute('d', `M${bx} ${by} C ${bx - 30} ${by + 40}, ${px + 20} ${py + 40}, ${px} ${py + (st.plugged ? 8 : 0)}`);
    const glare = lit && st.ang === 2, onBook = lit && st.ang === 1;
    api.root.classList.toggle('is-glare', glare);
    api.root.classList.toggle('is-book', onBook);
    sayKid(!lit ? (st.placed ? 'Tối quá, mình không đọc được!' : '') : glare ? 'Ối, chói mắt quá!' : onBook ? (st.lv === 1 ? 'Hơi tối một chút.' : 'Sáng rõ, dễ đọc quá!') : 'Đèn chưa chiếu vào sách.');
  }
  api.root.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-act], .cn3-plug, [data-lv], [data-tilt]');
    if (!hit) return;
    if (hit.classList.contains('cn3-plug')) {
      if (!st.placed) { api.msg('Đặt đèn trước', 'Đèn đang ở mép bàn, dễ rơi. Em chạm vào <b>đế đèn</b> để đặt đèn vào chỗ chắc chắn.', 'is-warn'); sfx.boing(); return; }
      st.plugged = !st.plugged;
      if (!st.plugged) { if (st.on) st.offAt = performance.now(); st.on = false; }
      sfx.tap();
      api.msg('Phích cắm', st.plugged ? 'Đã cắm vào ổ điện. Giờ em bật <b>công tắc</b> trên đế đèn.' : 'Đã rút phích điện ra.');
    } else if (hit.dataset.act === 'base') {
      if (!st.placed) {
        st.placed = true;
        tween(st, 'x', 180, paint, 900); tween(st, 'tilt', 0, paint, 900);
        sfx.swish();
        api.msg('Đặt đèn chắc chắn', 'Đèn đứng vững giữa bàn, ở <b>phía bên trái</b> bạn nhỏ, không sợ rơi.', 'is-ok');
        api.step(0);
      } else partInfo(api, parts, 4);
    } else if (hit.dataset.act === 'switch') {
      partInfo(api, parts, 1);
      if (!st.placed) { api.msg('Đặt đèn trước', 'Đèn đang ở mép bàn, dễ rơi. Em chạm vào <b>đế đèn</b> để đặt đèn vào chỗ chắc chắn.', 'is-warn'); sfx.boing(); return; }
      sfx.tick();
      if (!st.plugged) { api.msg('Đèn không sáng', 'Đèn chưa có điện. Em cắm <b>phích điện</b> vào ổ trên tường trước.', 'is-warn'); api.flash(plug); paint(); return; }
      st.on = !st.on;
      if (!st.on) st.offAt = performance.now();
      if (st.on) api.step(1);
      else if (api.next === 4) { api.step(4); }
    } else if (hit.dataset.act === 'shade' || hit.dataset.tilt) {
      if (hit.dataset.act === 'shade') partInfo(api, parts, 3);
      const d = hit.dataset.tilt ? +hit.dataset.tilt : (st.ang + 1) % 3 - st.ang;
      st.ang = Math.max(0, Math.min(2, st.ang + d));
      tween(st, 'av', LAMP_ANGLES[st.ang], paint, 450);
      sfx.tick();
      if (st.on && st.plugged && st.ang === 1) { api.msg('Chiếu vào trang sách', 'Ánh sáng rơi đúng chỗ đọc, không chói mắt.', 'is-ok'); if (api.next === 3) api.step(3); }
      if (st.on && st.ang === 2) api.msg('Chói mắt!', 'Ánh sáng đang <b>chiếu thẳng vào mắt</b> bạn nhỏ. Em chỉnh hướng chiếu xuống trang sách.', 'is-warn');
    } else if (hit.dataset.lv) {
      if (!(st.on && st.plugged)) { api.msg('Đèn đang tắt', 'Em bật đèn trước rồi mới chỉnh độ sáng.', 'is-warn'); sfx.boing(); return; }
      st.lv = +hit.dataset.lv;
      sfx.tick();
      api.msg('Độ sáng', st.lv === 1 ? 'Sáng ít. Đọc lâu dễ mỏi mắt.' : st.lv === 2 ? 'Sáng vừa, dễ chịu.' : 'Sáng nhiều, rõ chữ.');
      if (api.next === 2) api.step(2);
    } else if (hit.dataset.act === 'bulb') {
      if (api.root.classList.contains('is-hot')) {
        sfx.boing();
        api.msg('🔥 Nóng! Không sờ vào', 'Bóng đèn <b>đang sáng hoặc vừa tắt</b> rất nóng, sờ vào sẽ bị bỏng.', 'is-warn');
        api.flash(hit);
      } else partInfo(api, parts, 2);
    } else if (hit.dataset.act === 'body') partInfo(api, parts, 0);
    paint();
  });
  api.onAll = () => done(api, '🎉 Em dùng đèn học đúng cách!', 'Đặt đèn chắc chắn → bật đèn → chỉnh độ sáng, hướng chiếu → tắt đèn khi không dùng.');
  api.guide();
  paint();
  const t = setInterval(() => { if (!st.on) paint(); }, 1500); // bóng nguội dần sau khi tắt
  return () => clearInterval(t);
}

// ── Bài 3: quạt điện ────────────────────────────────────────────────────────
function labFan(host, { parts }) {
  const cx = 140, cy = 120, r = 95;
  const spokes = Array.from({ length: 16 }, (_, k) => { const t = (k * Math.PI) / 8; return `<line x1="${cx + 20 * Math.cos(t)}" y1="${cy + 20 * Math.sin(t)}" x2="${cx + r * Math.cos(t)}" y2="${cy + r * Math.sin(t)}" stroke="#64748B" stroke-width="1.6"/>`; }).join('');
  const blades = [0, 120, 240].map(d => `<ellipse cx="${cx}" cy="${cy - 46}" rx="22" ry="40" transform="rotate(${d} ${cx} ${cy})" fill="#7DD3FC" ${S}/>`).join('');
  const svg = `<svg viewBox="0 0 480 340" class="cn3-scene">
    <rect width="480" height="340" fill="#E0F2FE"/><rect y="292" width="480" height="48" fill="#FDE68A"/><line x1="0" y1="292" x2="480" y2="292" ${S}/>
    <rect x="384" y="30" width="84" height="76" rx="4" fill="#BAE6FD" ${S}/><line x1="426" y1="30" x2="426" y2="106" ${S}/><circle cx="404" cy="52" r="9" fill="#FDE047"/>
    <line x1="4" y1="20" x2="110" y2="20" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path class="cn3-curtain" fill="#F472B6" ${S}/>
    <g data-go="1"><rect x="444" y="224" width="28" height="40" rx="6" fill="#F8FAFC" ${S}/><rect x="452" y="235" width="4" height="9" fill="${INK}"/><rect x="461" y="235" width="4" height="9" fill="${INK}"/></g>
    <g class="cn3-wind" fill="none" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round">${[0, 1, 2, 3].map(k => `<path d="M0 ${-30 + k * 22} q -20 -8 -40 0 t -40 0 t -40 0"/>`).join('')}</g>
    <path class="cn3-cord" fill="none" stroke="${INK}" stroke-width="3"/>
    <g class="cn3-plug" data-go="1"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#1E293B" ${S}/></g>
    <g class="cn3-fan">
      <g data-pt="5" class="cn3-hit" data-act="base" data-go="0"><ellipse cx="220" cy="336" rx="118" ry="30" fill="#60A5FA" ${S}/><ellipse cx="220" cy="326" rx="108" ry="22" fill="#BFDBFE"/></g>
      <g data-pt="6" class="cn3-btns">${[0, 1, 2, 3].map(i => `<g class="cn3-hit cn3-fbtn" data-speed="${i}" data-go="${i ? '1 2' : '4'}"><rect x="${146 + i * 30}" y="312" width="26" height="22" rx="6" fill="${i ? '#334155' : '#DC2626'}" ${S}/>
        <text x="${159 + i * 30}" y="328" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${i}</text></g>`).join('')}</g>
      <g data-pt="4" class="cn3-hit" data-act="body"><rect x="239" y="140" width="24" height="186" rx="8" fill="#FDE68A" ${S}/><rect x="232" y="196" width="38" height="12" rx="4" fill="#64748B" ${S}/></g>
      <g class="cn3-head">
        <g data-pt="2" class="cn3-hit" data-act="motor"><rect x="214" y="86" width="74" height="66" rx="28" fill="#60A5FA" ${S}/></g>
        <g data-pt="3" class="cn3-hit" data-act="knob" data-go="3"><rect class="cn3-knob" x="264" y="56" width="12" height="34" rx="4" fill="#E2E8F0" ${S}/></g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="#F0F9FF"/>
        <g class="cn3-blades" data-pt="0">${blades}<circle cx="${cx}" cy="${cy}" r="18" fill="#3B82F6" ${S}/></g>
        <g data-pt="1" class="cn3-hit" data-act="cage">${spokes}<circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="#64748B" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,255,255,0.01)" stroke="${INK}" stroke-width="4"/></g>
      </g>
    </g>
  </svg>`;
  const api = frame(host, {
    kind: 'fan', parts, svg, hello: ['☀️ Trời nóng quá', 'Em làm theo các bước để bật quạt cho mát. Chạm vào quạt trên hình.'],
    ctrl: `<div class="cn3-ctrl-row"><span>Tốc độ</span>${[0, 1, 2, 3].map(i => `<button type="button" class="cn3-cbtn${i ? '' : ' is-off'}" data-speed="${i}" data-go="${i ? '1 2' : '4'}">${i ? i : '⏻ Tắt'}</button>`).join('')}</div>
      <div class="cn3-ctrl-row"><span>Hướng gió</span><button type="button" class="cn3-cbtn" data-act="knob" data-go="3">↔ Tuốc năng</button></div>`,
    steps: ['Đặt quạt xa rèm, chỗ chắc chắn', 'Cắm điện, bật quạt', 'Chỉnh tốc độ quạt', 'Bật tuốc năng cho gió đổi hướng', 'Dùng xong thì tắt quạt'],
  });
  const st = { placed: false, plugged: false, speed: 0, osc: false, spin: 0, a: 0, ph: 0, wind: 0, firstSpeed: 0, fx: 8 };
  const fan = api.$('.cn3-fan'), headEl = api.$('.cn3-head'), bladesEl = api.$('.cn3-blades');
  const plug = api.$('.cn3-plug'), cord = api.$('.cn3-cord'), curtain = api.$('.cn3-curtain'), wind = api.$('.cn3-wind');
  const hum = noise({ type: 'lowpass', freq: 300, q: 0.5 });
  const SC = 0.78;
  const fx = () => st.fx;
  function layout() {
    fan.setAttribute('transform', `translate(${fx()} 36) scale(${SC})`);
    const bx = fx() + 330 * SC, by = 36 + 334 * SC;
    const [px, py] = st.plugged ? [458, 244] : [bx + 30, 316];
    plug.setAttribute('transform', `translate(${px} ${py}) rotate(${st.plugged ? 90 : 0})`);
    cord.setAttribute('d', `M${bx} ${by} C ${bx + 30} ${by + 20}, ${px - 30} ${py + 30}, ${px} ${py + (st.plugged ? 8 : 0)}`);
    api.$$('.cn3-fbtn, .cn3-cbtn[data-speed]').forEach(b => b.classList.toggle('is-sel', +b.dataset.speed === st.speed && (st.speed > 0 || st.plugged)));
    api.$('.cn3-cbtn[data-act="knob"]').classList.toggle('is-sel', st.osc);
  }
  let raf = 0, last = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const target = st.plugged ? st.speed : 0;
    st.spin += (target * 540 - st.spin) * Math.min(1, dt * (target > st.spin / 540 ? 1.6 : 1.5));
    st.a = (st.a + st.spin * dt * (reduced() ? 0.5 : 1)) % 360;
    bladesEl.setAttribute('transform', `rotate(${st.a} 140 120)`);
    if (st.osc && st.spin > 5) st.ph += dt * 0.9;
    const s = 0.62 + 0.38 * Math.cos(st.ph);
    headEl.setAttribute('transform', `translate(251 0) scale(${s} 1) translate(-251 0)`);
    const power = st.spin / 540 / 3; // 0..1
    const facing = 0.4 + 0.6 * s;
    st.wind = (st.wind + dt * (60 + power * 220)) % 80;
    const fanLeft = fx() + 45 * SC;
    wind.setAttribute('transform', `translate(${fanLeft} ${36 + 120 * SC})`);
    wind.style.opacity = Math.min(1, power * 1.6 * facing);
    wind.style.strokeDashoffset = st.wind;
    // rèm bay theo gió; quạt đặt sát rèm thì rèm cuốn vào lồng quạt
    const near = !st.placed;
    const amp = power * facing * (near ? 70 : 44);
    const t = now / 1000;
    const sway = (y) => amp * (y / 270) * (0.75 + 0.25 * Math.sin(t * (4 + power * 6) + y / 40));
    const pts = [20, 80, 140, 200, 270].map(y => [16 + sway(y) * 0.6, y]);
    const pts2 = [270, 200, 140, 80, 20].map(y => [76 + sway(y), y]);
    curtain.setAttribute('d', `M${pts.map(p => p.join(' ')).join(' L ')} L ${pts2.map(p => p.join(' ')).join(' L ')} Z`);
    if (near && power > 0.15 && !st.warned) {
      st.warned = true;
      sfx.boing();
      api.msg('⚠️ Nguy hiểm!', 'Quạt để <b>sát rèm</b>, rèm có thể bị cuốn vào cánh quạt. Em tắt quạt rồi chạm vào <b>đế quạt</b> để đặt quạt ra xa.', 'is-warn');
    }
    hum.set(0.05 * power, 200 + power * 500);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  api.root.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-act], .cn3-plug, [data-speed]');
    if (!hit) return;
    if (hit.classList.contains('cn3-plug')) {
      st.plugged = !st.plugged;
      sfx.tap();
      api.msg('Phích cắm', st.plugged ? 'Đã cắm điện. Em bấm nút <b>số 1</b> trên đế quạt để bật quạt.' : 'Đã rút phích điện.');
    } else if (hit.dataset.speed != null) {
      partInfo(api, parts, 6);
      const sp = +hit.dataset.speed;
      sfx.tick();
      if (!st.plugged && sp > 0) { api.msg('Quạt không quay', 'Quạt chưa có điện. Em cắm <b>phích điện</b> vào ổ trên tường trước.', 'is-warn'); api.flash(plug); layout(); return; }
      st.speed = sp;
      if (sp === 0) { st.osc = false; if (api.next === 4) api.step(4); else api.msg('Tắt quạt', 'Cánh quạt quay chậm dần rồi dừng.'); }
      else if (api.next === 1) { st.firstSpeed = sp; api.step(1); api.msg(`Số ${sp}`, 'Quạt đã quay. Em thử bấm số khác để <b>chỉnh tốc độ</b>: số càng lớn gió càng mạnh.', 'is-ok'); }
      else if (api.next === 2 && sp !== st.firstSpeed) { api.step(2); api.msg(`Số ${sp}`, sp === 3 ? 'Gió mạnh nhất.' : sp === 1 ? 'Gió nhẹ.' : 'Gió vừa.', 'is-ok'); }
      else api.msg(`Số ${sp}`, sp === 3 ? 'Gió mạnh nhất. Không ngồi sát quạt thổi thẳng vào người lâu.' : sp === 1 ? 'Gió nhẹ.' : 'Gió vừa.');
    } else if (hit.dataset.act === 'base') {
      if (!st.placed) {
        if (st.plugged && st.speed > 0) { api.msg('Đang quay!', '<b>Không di chuyển quạt khi quạt đang quay.</b> Em tắt quạt (nút 0) trước.', 'is-warn'); sfx.boing(); return; }
        st.placed = true; st.warned = false;
        tween(st, 'fx', 150, layout, 1000);
        sfx.swish();
        api.msg('Đặt quạt', 'Quạt đứng vững trên sàn, <b>xa rèm</b> và đồ vật dễ cuốn vào cánh quạt.', 'is-ok');
        api.step(0);
      } else partInfo(api, parts, 5);
    } else if (hit.dataset.act === 'knob') {
      partInfo(api, parts, 3);
      st.osc = !st.osc;
      sfx.tick();
      if (st.osc && st.spin > 30 && api.next === 3) { api.step(3); api.msg('Tuốc năng', 'Đầu quạt quay qua lại, gió thổi đi nhiều hướng.', 'is-ok'); }
      else if (st.osc && !(st.plugged && st.speed)) api.msg('Tuốc năng', 'Đã bật tuốc năng. Khi quạt quay, đầu quạt sẽ quay qua lại.');
    } else if (hit.dataset.act === 'cage') {
      if (st.spin > 30) { sfx.boing(); api.flash(hit); api.msg('✋ Không cho tay vào lồng quạt!', 'Cánh quạt đang quay rất nhanh, có thể làm đau tay.', 'is-warn'); }
      else partInfo(api, parts, 1);
    } else if (hit.dataset.act === 'motor') partInfo(api, parts, 2);
    else if (hit.dataset.act === 'body') partInfo(api, parts, 4);
    layout();
  });
  api.$('.cn3-blades').addEventListener('click', () => { if (st.spin <= 30) partInfo(api, parts, 0); });
  api.onAll = () => done(api, '🎉 Em dùng quạt điện đúng cách!', 'Đặt quạt → bật quạt → chỉnh tốc độ và hướng gió → tắt quạt.');
  api.guide();
  layout();
  return () => { cancelAnimationFrame(raf); hum.stop(); };
}

// ── Sóng truyền: các vòng cung bay từ tháp tới ăng ten ─────────────────────────
function waveLayer(svgEl, from, to, color) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  svgEl.appendChild(g);
  const N = 5;
  const arcs = Array.from({ length: N }, () => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M0 -14 q 10 14 0 28');
    p.setAttribute('fill', 'none'); p.setAttribute('stroke', color); p.setAttribute('stroke-width', '4'); p.setAttribute('stroke-linecap', 'round');
    g.appendChild(p);
    return p;
  });
  const ang = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (t) => arcs.forEach((p, k) => {
    const u = ((t * 0.32 + k / N) % 1);
    const x = from[0] + (to[0] - from[0]) * u, y = from[1] + (to[1] - from[1]) * u;
    p.setAttribute('transform', `translate(${x} ${y}) rotate(${ang}) scale(${0.7 + u * 0.6})`);
    p.setAttribute('opacity', u < 0.1 ? u * 10 : u > 0.9 ? (1 - u) * 10 : 1);
  });
}
const towerSvg = (x, top, bottom, label) => `<g><path d="M${x - 24} ${bottom} L ${x} ${top} L ${x + 24} ${bottom} M${x - 16} ${bottom - 40} L ${x + 16} ${bottom - 40} M${x - 10} ${top + 40} L ${x + 10} ${top + 40} M${x - 18} ${bottom - 40} L ${x + 10} ${top + 40} M${x + 18} ${bottom - 40} L ${x - 10} ${top + 40}" fill="none" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/>
  <circle class="cn3-blink" cx="${x}" cy="${top - 4}" r="6" fill="#F87171" ${S}/><text x="${x}" y="${top - 16}" text-anchor="middle" font-size="13" font-weight="900" fill="#B91C1C">${label}</text></g>`;
const kid = (cls = '') => `<g class="cn3-kid2 ${cls}"><rect x="-18" y="22" width="36" height="40" rx="12" fill="#F472B6" ${S}/><circle cx="0" cy="0" r="20" fill="#FCD9B6" ${S}/>
  <path d="M-20 -2 Q -18 -26 6 -22 Q 22 -18 20 0 Q 8 -12 -10 -10 Z" fill="#3B2A28" ${S}/><g class="cn3-face-ok"><circle cx="8" cy="0" r="2.6" fill="${INK}"/><path d="M4 9 Q 9 13 14 9" fill="none" ${S}/></g>
  <g class="cn3-face-bad"><path d="M4 -2 L 12 2 M4 3 L 12 -1" ${S}/><path d="M4 12 Q 9 8 14 12" fill="none" ${S}/></g>
  <g class="cn3-hands-ears"><circle cx="-20" cy="2" r="7" fill="#FCD9B6" ${S}/><circle cx="20" cy="2" r="7" fill="#FCD9B6" ${S}/></g></g>`;

// ── Bài 4: máy thu thanh ───────────────────────────────────────────────────
const RADIO_CH = [
  { f: '87,5' }, { f: '100,0', n: 'VOV1', t: 'Đây là Đài Tiếng nói Việt Nam, kênh VOV1. Mời các bạn nghe bản tin thời sự buổi sáng.' },
  { f: '93,0' }, { f: '96,5', n: 'VOV2', t: 'Đây là kênh VOV2. Chương trình văn hoá, giáo dục: hôm nay chúng ta tìm hiểu về các loài chim.' },
  { f: '99,0' }, { f: '102,7', n: 'VOV3', music: true },
];
function labRadio(host) {
  const svg = `<svg viewBox="0 0 480 280" class="cn3-scene">
    <defs><linearGradient id="cnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DD3FC"/><stop offset="1" stop-color="#E0F2FE"/></linearGradient></defs>
    <rect width="480" height="280" fill="url(#cnSky)"/><rect y="246" width="480" height="34" fill="#86EFAC"/>
    <g><rect x="14" y="170" width="96" height="78" rx="4" fill="#FDE68A" ${S}/><rect x="26" y="186" width="20" height="18" fill="#BAE6FD" ${S}/><rect x="78" y="186" width="20" height="18" fill="#BAE6FD" ${S}/>
      <rect x="50" y="214" width="20" height="34" fill="#B45309" ${S}/><rect x="10" y="150" width="104" height="22" rx="4" fill="#fff" ${S}/>
      <text x="62" y="166" text-anchor="middle" font-size="12.5" font-weight="900" fill="${INK}">Đài phát thanh</text>
      <circle cx="98" cy="226" r="9" fill="#475569" ${S}/><line x1="98" y1="235" x2="98" y2="246" ${S}/></g>
    ${towerSvg(150, 54, 248, 'PHÁT')}
    <g><rect x="250" y="120" width="226" height="128" fill="#FFF7ED" ${S}/><path d="M240 122 L 363 62 L 486 122 Z" fill="#F87171" ${S}/>
      <rect x="290" y="222" width="180" height="10" fill="#B45309" ${S}/><line x1="300" y1="232" x2="300" y2="248" ${S}/><line x1="460" y1="232" x2="460" y2="248" ${S}/></g>
    <g transform="translate(272 190)">${kid('cn3-rkid')}</g>
    <g class="cn3-radio">
      <line class="cn3-ant" x1="440" y1="152" x2="462" y2="92" ${S}/><circle class="cn3-ant-tip" cx="462" cy="92" r="6" fill="${INK}"/>
      <text class="cn3-thu" x="462" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#7C3AED">THU</text>
      <rect x="318" y="150" width="148" height="74" rx="14" fill="#A78BFA" ${S}/>
      <g class="cn3-spk"><circle cx="350" cy="190" r="22" fill="#EDE9FE" ${S}/><circle cx="350" cy="190" r="10" fill="#C4B5FD" ${S}/></g>
      <rect x="372" y="158" width="88" height="24" rx="4" fill="#1E293B" ${S}/><text class="cn3-disp" x="416" y="175" text-anchor="middle" font-size="11" font-weight="800" fill="#4ADE80"></text>
      <g class="cn3-hit" data-act="power" data-go="0 3"><circle cx="392" cy="204" r="10" fill="#F8FAFC" ${S}/><circle class="cn3-led" cx="392" cy="204" r="4"/></g>
      <g class="cn3-hit" data-act="tune" data-go="1"><circle cx="440" cy="204" r="13" fill="#F8FAFC" ${S}/><line class="cn3-tune-mark" x1="440" y1="204" x2="440" y2="193" ${S}/></g>
    </g>
    <g class="cn3-notes" font-size="18" font-weight="900" fill="#7C3AED"><text x="300" y="150">♪</text><text x="330" y="136">♫</text><text x="290" y="128">♪</text></g>
  </svg>`;
  const api = frame(host, {
    kind: 'radio', svg, hello: ['📻 Đài đang phát sóng', 'Đài phát thanh phát sóng qua ăng ten. Em bật máy thu thanh và dò đài để nghe.'],
    ctrl: `<div class="cn3-ctrl-row"><button type="button" class="cn3-cbtn" data-act="power" data-go="0 3">⏻ Bật / Tắt</button><button type="button" class="cn3-cbtn" data-act="tune" data-go="1">🎛️ Dò đài</button></div>
      <div class="cn3-ctrl-row"><span>Âm lượng</span><button type="button" class="cn3-cbtn" data-vol="-1" data-go="2">🔉 Nhỏ</button><span class="cn3-vol"></span><button type="button" class="cn3-cbtn" data-vol="1">🔊 To</button></div>`,
    steps: ['Bật máy thu thanh', 'Dò đài, chọn một kênh', 'Chỉnh âm lượng vừa đủ nghe', 'Nghe xong thì tắt máy'],
  });
  const st = { on: false, ch: 0, vol: 5 };
  const svgEl = api.$('svg');
  const waves = waveLayer(svgEl, [168, 70], [452, 92], '#8B5CF6');
  const hiss = noise({ type: 'bandpass', freq: 2500, q: 0.4 });
  let music = null, raf = 0;
  const cur = () => RADIO_CH[st.ch];
  function sound() {
    music?.stop(); music = null;
    stopSpeaking();
    if (!st.on) { hiss.set(0); return; }
    const c = cur();
    hiss.set(c.n ? 0 : 0.03 * st.vol);
    if (c.music) music = melody(() => (st.on ? st.vol / 3 : 0));
    else if (c.t) say(c.t);
  }
  function paint() {
    const c = cur();
    api.root.classList.toggle('is-on', st.on);
    api.root.classList.toggle('is-tuned', st.on && !!c.n);
    api.root.classList.toggle('is-loud', st.on && st.vol >= 5);
    api.$('.cn3-disp').textContent = st.on ? `FM ${c.f}${c.n ? ` ${c.n}` : ''}` : '';
    api.$('.cn3-tune-mark').setAttribute('transform', `rotate(${st.ch * 55 - 140} 440 204)`);
    api.$('.cn3-vol').innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= st.vol ? 'is-on' : ''}${i >= 5 ? ' is-red' : ''}"></i>`).join('');
  }
  function loop(now) {
    waves(now / 1000);
    const play = st.on && cur().n;
    api.$('.cn3-spk').setAttribute('transform', play ? `translate(350 190) scale(${1 + 0.04 * st.vol * Math.abs(Math.sin(now / 90))}) translate(-350 -190)` : '');
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  api.root.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-act], [data-vol]');
    if (!hit) return;
    sfx.tick();
    if (hit.dataset.act === 'power') {
      st.on = !st.on;
      if (st.on) { api.step(0); api.msg('Đã bật máy', 'Chưa bắt được đài nên chỉ nghe tiếng <b>rè rè</b>. Em bấm <b>Dò đài</b> để tìm kênh.'); }
      else if (api.next === 3) api.step(3);
      else api.msg('Đã tắt máy', 'Máy thu thanh im lặng.');
    } else if (hit.dataset.act === 'tune') {
      if (!st.on) { api.msg('Máy đang tắt', 'Em bật máy thu thanh trước.', 'is-warn'); sfx.boing(); return; }
      st.ch = (st.ch + 1) % RADIO_CH.length;
      const c = cur();
      if (c.n) { api.msg(`📡 Bắt được ${c.n}`, `Ăng ten <b>thu</b> sóng của đài, loa phát ra ${c.music ? 'tiếng nhạc' : 'tiếng nói'}.`, 'is-ok'); api.step(1); }
      else api.msg(`FM ${c.f}`, 'Chỗ này không có đài nào, chỉ có tiếng rè. Em dò tiếp.');
    } else if (hit.dataset.vol) {
      if (!st.on) { api.msg('Máy đang tắt', 'Em bật máy rồi mới chỉnh âm lượng.', 'is-warn'); sfx.boing(); return; }
      st.vol = Math.max(1, Math.min(5, st.vol + +hit.dataset.vol));
      if (st.vol >= 5) api.msg('To quá!', 'Âm thanh to quá làm <b>đau tai</b> và phiền mọi người. Em chỉnh nhỏ lại.', 'is-warn');
      else if (st.vol === 1) api.msg('Nhỏ quá', 'Nhỏ quá, khó nghe rõ.');
      else { api.msg('Vừa đủ nghe', 'Âm lượng vừa phải, nghe rõ mà không ồn.', 'is-ok'); if (api.next === 2) api.step(2); }
    }
    paint();
    if (!hit.dataset.vol) sound(); else { hiss.set(st.on && !cur().n ? 0.03 * st.vol : 0); }
  });
  api.onAll = () => done(api, '🎉 Em dùng máy thu thanh đúng cách!', 'Đài phát thanh <b>phát</b> sóng, máy thu thanh (ra-đi-ô) <b>thu</b> sóng qua ăng ten và phát ra loa.');
  api.guide();
  paint();
  return () => { cancelAnimationFrame(raf); hiss.stop(); music?.stop(); stopSpeaking(); };
}

// ── Bài 5: máy thu hình ────────────────────────────────────────────────────
const TV_CH = [
  { n: 'Hoạt hình', ok: true, t: 'Chào các bạn nhỏ! Phim hoạt hình bắt đầu rồi!' },
  { n: 'Khám phá', ok: true, t: 'Khám phá thế giới: hôm nay chúng ta cùng bay vòng quanh Trái Đất.' },
  { n: 'Thời sự', ok: false, t: 'Bản tin thời sự tối nay.' },
  { n: 'Phim hành động', ok: false, t: '' },
];
const SEATS = [345, 262, 178];
function labTv(host) {
  const svg = `<svg viewBox="0 0 480 300" class="cn3-scene">
    <rect width="480" height="300" fill="#BAE6FD"/><rect y="270" width="150" height="30" fill="#86EFAC"/>
    <g transform="translate(-8 0)"><rect x="18" y="218" width="66" height="52" rx="3" fill="#FDE68A" ${S}/><rect x="10" y="198" width="88" height="22" rx="4" fill="#fff" ${S}/>
      <text x="54" y="213" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}">Đài truyền hình</text></g>
    ${towerSvg(108, 70, 270, 'PHÁT')}
    <path d="M150 100 L 315 28 L 480 100 Z" fill="#F87171" ${S}/>
    <rect x="152" y="100" width="328" height="200" fill="#FEF3C7" ${S}/><rect x="152" y="262" width="328" height="38" fill="#D6B88A"/>
    <g class="cn3-roof-ant"><line x1="420" y1="70" x2="420" y2="30" ${S}/><line x1="404" y1="38" x2="436" y2="38" ${S}/><line x1="408" y1="46" x2="432" y2="46" ${S}/>
      <text class="cn3-thu" x="420" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#DC2626">THU</text></g>
    <path class="cn3-cable" d="M420 70 L 420 110 L 470 110 L 470 186" fill="none" stroke="#64748B" stroke-width="3" stroke-dasharray="6 5"/>
    <rect x="384" y="214" width="88" height="48" fill="#B45309" ${S}/>
    <g class="cn3-tv cn3-hit" data-act="power" data-go="0 4">
      <rect x="380" y="146" width="96" height="66" rx="6" fill="#1E293B" ${S}/>
      <svg x="386" y="152" width="84" height="54" viewBox="0 0 84 54" class="cn3-screen">
        <rect width="84" height="54" fill="#0F172A"/>
        <g class="cn3-show" data-ch="0"><rect width="84" height="54" fill="#BAE6FD"/><rect y="38" width="84" height="16" fill="#4ADE80"/><circle class="cn3-sun" cx="68" cy="12" r="7" fill="#FDE047"/>
          <g class="cn3-bunny"><ellipse cx="0" cy="0" rx="9" ry="8" fill="#fff" stroke="${INK}" stroke-width="1.5"/><ellipse cx="-4" cy="-11" rx="2.5" ry="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/><ellipse cx="4" cy="-11" rx="2.5" ry="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="3" cy="-1" r="1.3" fill="${INK}"/></g></g>
        <g class="cn3-show" data-ch="1"><rect width="84" height="54" fill="#0B1E3F"/><circle cx="42" cy="27" r="19" fill="#38BDF8"/><g class="cn3-land"><ellipse cx="34" cy="22" rx="8" ry="5" fill="#22C55E"/><ellipse cx="50" cy="33" rx="6" ry="4" fill="#22C55E"/></g><circle cx="12" cy="10" r="1" fill="#fff"/><circle cx="72" cy="44" r="1" fill="#fff"/></g>
        <g class="cn3-show" data-ch="2"><rect width="84" height="54" fill="#1D4ED8"/><circle cx="42" cy="20" r="8" fill="#FCD9B6"/><rect x="32" y="28" width="20" height="14" rx="4" fill="#334155"/><rect y="40" width="84" height="14" fill="#DC2626"/><text class="cn3-ticker" y="51" font-size="8" fill="#fff" font-weight="800">TIN TỨC TRONG NƯỚC VÀ QUỐC TẾ · THỜI TIẾT · GIAO THÔNG</text></g>
        <g class="cn3-show" data-ch="3"><rect width="84" height="54" fill="#7F1D1D"/><rect x="4" y="16" width="22" height="38" fill="#451A03"/><g class="cn3-jumper"><circle cx="0" cy="-10" r="3.5" fill="#FDE68A"/><path d="M0 -6 L 0 4 M-6 -2 L 6 -4 M0 4 L -5 11 M0 4 L 6 10" stroke="#FDE68A" stroke-width="2" fill="none"/></g><text x="56" y="14" font-size="10" fill="#FDE047" font-weight="900">BÙM!</text></g>
        <rect class="cn3-static" width="84" height="54" fill="#94A3B8" opacity="0"/>
      </svg>
      <circle class="cn3-led" cx="468" cy="208" r="2.5"/>
    </g>
    <line class="cn3-eyeline" y1="0" y2="0" x2="428" stroke="#16A34A" stroke-width="2.5" stroke-dasharray="6 5"/>
    <g class="cn3-seat"><rect x="-22" y="226" width="44" height="8" fill="#F97316" ${S}/><line x1="-18" y1="234" x2="-18" y2="262" ${S}/><line x1="18" y1="234" x2="18" y2="262" ${S}/><rect x="-26" y="190" width="8" height="44" fill="#F97316" ${S}/>
      <g transform="translate(0 176)">${kid()}</g></g>
    <g class="cn3-bubble"><rect rx="12" height="30" fill="#fff" ${S}/><text y="20" font-size="13" font-weight="800" fill="${INK}"></text></g>
  </svg>`;
  const api = frame(host, {
    kind: 'tv', svg, hello: ['📺 Giờ xem ti vi', 'Đài truyền hình phát sóng, ăng ten trên mái nhà thu sóng đưa vào ti vi. Em giúp bạn nhỏ xem ti vi đúng cách.'],
    ctrl: `<div class="cn3-ctrl-row"><button type="button" class="cn3-cbtn" data-act="power" data-go="0 4">⏻ Bật / Tắt</button></div>
      <div class="cn3-ctrl-row cn3-chs"><span>Kênh</span>${TV_CH.map((c, k) => `<button type="button" class="cn3-cbtn" data-ch="${k}" data-go="1">${c.n}</button>`).join('')}</div>
      <div class="cn3-ctrl-row"><span>Âm lượng</span><button type="button" class="cn3-cbtn" data-vol="-1" data-go="2">🔉 Nhỏ</button><span class="cn3-vol"></span><button type="button" class="cn3-cbtn" data-vol="1">🔊 To</button></div>
      <div class="cn3-ctrl-row"><span>Ghế ngồi</span><button type="button" class="cn3-cbtn" data-seat="1" data-go="3">🪑 Lùi ra xa</button><button type="button" class="cn3-cbtn" data-seat="-1">Lại gần 🪑</button></div>`,
    steps: ['Bật ti vi', 'Chọn kênh phù hợp lứa tuổi', 'Chỉnh âm lượng vừa đủ nghe', 'Ngồi cách ti vi vừa phải, ngang tầm mắt', 'Xem xong thì tắt ti vi'],
  });
  const st = { on: false, ch: -1, vol: 5, seat: 0, sx: SEATS[0] };
  const svgEl = api.$('svg');
  const waves = waveLayer(svgEl, [126, 80], [410, 40], '#EF4444');
  const bubble = api.$('.cn3-bubble');
  let raf = 0;
  const kidSay = (t) => {
    const txt = bubble.querySelector('text');
    if (!t) { bubble.style.opacity = 0; return; }
    txt.textContent = t;
    const w = txt.getComputedTextLength() + 22;
    bubble.querySelector('rect').setAttribute('width', w);
    txt.setAttribute('x', 11);
    bubble.setAttribute('transform', `translate(${Math.max(156, Math.min(476 - w, st.sx - w / 2))} 112)`);
    bubble.style.opacity = 1;
  };
  function paint() {
    const x = st.sx;
    api.$('.cn3-seat').setAttribute('transform', `translate(${x} 0)`);
    const eye = api.$('.cn3-eyeline');
    eye.setAttribute('x1', x + 12); eye.setAttribute('y1', 176); eye.setAttribute('y2', 178);
    const c = TV_CH[st.ch];
    api.root.classList.toggle('is-on', st.on);
    api.$$('.cn3-show').forEach(g => g.style.display = st.on && +g.dataset.ch === st.ch ? '' : 'none');
    api.$('.cn3-static').setAttribute('opacity', st.on && st.ch < 0 ? 0.9 : 0);
    api.$$('.cn3-cbtn[data-ch]').forEach(b => b.classList.toggle('is-sel', st.on && +b.dataset.ch === st.ch));
    api.$('.cn3-vol').innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= st.vol ? 'is-on' : ''}${i >= 5 ? ' is-red' : ''}"></i>`).join('');
    const bad = st.on && (st.seat === 0 || st.vol >= 5 || (c && !c.ok));
    api.root.classList.toggle('is-bad', bad);
    kidSay(!st.on ? '' : st.seat === 0 ? 'Gần quá, mỏi mắt!' : st.vol >= 5 ? 'To quá, đau tai!' : c && !c.ok ? 'Chương trình này không dành cho em.' : st.seat === 2 ? 'Xa quá, khó nhìn.' : c ? 'Xem vui quá!' : '');
  }
  function loop(now) {
    const t = now / 1000;
    waves(t);
    const b = api.$('.cn3-bunny'); if (b) b.setAttribute('transform', `translate(${12 + ((t * 18) % 60)} ${34 - Math.abs(Math.sin(t * 5)) * 12})`);
    api.$('.cn3-land')?.setAttribute('transform', `translate(${((t * 10) % 30) - 15} 0)`);
    api.$('.cn3-ticker')?.setAttribute('x', 84 - ((t * 30) % 360));
    api.$('.cn3-jumper')?.setAttribute('transform', `translate(${18 + ((t * 25) % 50)} ${14 + Math.abs(Math.sin(t * 3)) * 24})`);
    if (st.on && st.ch < 0) api.$('.cn3-static').setAttribute('fill', Math.random() > 0.5 ? '#94A3B8' : '#CBD5E1');
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  const okNow = () => st.on && st.seat === 1 && st.vol < 5 && st.vol > 1 && TV_CH[st.ch]?.ok;
  api.root.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-act], [data-ch], [data-vol], [data-seat]');
    if (!hit || hit.closest('.cn3-screen') && !hit.dataset.act) return;
    sfx.tick();
    if (hit.dataset.act === 'power') {
      st.on = !st.on;
      stopSpeaking();
      if (st.on) { api.step(0); api.msg('Đã bật ti vi', 'Ăng ten <b>thu</b> tín hiệu truyền hình, ti vi phát ra hình ảnh và âm thanh. Em chọn một kênh.'); }
      else if (api.next === 4) api.step(4);
      else api.msg('Đã tắt ti vi', '');
    } else if (hit.dataset.ch) {
      if (!st.on) { api.msg('Ti vi đang tắt', 'Em bật ti vi trước.', 'is-warn'); sfx.boing(); return; }
      st.ch = +hit.dataset.ch;
      const c = TV_CH[st.ch];
      if (c.t) say(c.t); else stopSpeaking();
      if (c.ok) { api.msg(`Kênh ${c.n}`, 'Chương trình <b>phù hợp với lứa tuổi</b> của em.', 'is-ok'); api.step(1); }
      else api.msg(`Kênh ${c.n}`, c.n === 'Thời sự' ? 'Chương trình dành cho người lớn. Em chọn kênh khác hợp với em hơn.' : 'Phim có cảnh nguy hiểm, <b>không dành cho em</b>. Không bắt chước hành động nguy hiểm trên ti vi.', 'is-warn');
    } else if (hit.dataset.vol) {
      if (!st.on) { api.msg('Ti vi đang tắt', 'Em bật ti vi rồi mới chỉnh âm lượng.', 'is-warn'); sfx.boing(); return; }
      st.vol = Math.max(1, Math.min(5, st.vol + +hit.dataset.vol));
      if (st.vol >= 5) api.msg('To quá!', 'Âm thanh to làm đau tai, phiền mọi người.', 'is-warn');
      else if (st.vol === 1) api.msg('Nhỏ quá', 'Nhỏ quá, khó nghe.');
      else { api.msg('Vừa đủ nghe', 'Âm lượng vừa phải.', 'is-ok'); if (api.next === 2) api.step(2); }
    } else if (hit.dataset.seat) {
      st.seat = Math.max(0, Math.min(2, st.seat + +hit.dataset.seat));
      tween(st, 'sx', SEATS[st.seat], paint, 700);
      if (st.seat === 0) api.msg('Gần quá', 'Ngồi sát ti vi làm <b>hại mắt</b>.', 'is-warn');
      else if (st.seat === 2) api.msg('Xa quá', 'Ngồi xa quá, khó nhìn rõ.', 'is-warn');
      else { api.msg('Vừa phải', 'Ngồi <b>chính diện, ngang tầm mắt</b>, cách ti vi một khoảng vừa phải.', 'is-ok'); if (api.next === 3) api.step(3); }
    }
    paint();
    if (okNow() && api.next === 4) api.msg('👍 Xem ti vi đúng cách', 'Khi xem xong, em nhớ <b>tắt ti vi</b>.', 'is-ok');
  });
  api.onAll = () => done(api, '🎉 Em xem ti vi đúng cách!', 'Đài truyền hình <b>phát</b> tín hiệu, máy thu hình (ti vi) <b>thu</b> tín hiệu và phát ra hình ảnh, âm thanh.');
  api.guide();
  paint();
  return () => { cancelAnimationFrame(raf); stopSpeaking(); };
}

// ── Bài 6: tìm chỗ nguy hiểm ──────────────────────────────────────────────────
const HAZ = [
  { x: 62, y: 150, e: '⚡', n: 'Dây điện bị hở', t: 'Có thể bị <b>điện giật</b>. Không chạm vào, báo người lớn sửa.', bad: true },
  { x: 178, y: 214, e: '♨️', n: 'Bàn là đang nóng để trên ghế', t: 'Dễ <b>bỏng</b>, dễ rơi. Bàn là phải để chỗ cao, xa tầm tay em nhỏ.', bad: true },
  { x: 300, y: 160, e: '🔥', n: 'Bếp đang cháy, không ai trông', t: 'Dễ gây <b>cháy</b>. Báo ngay người lớn.', bad: true },
  { x: 380, y: 136, e: '🫖', n: 'Ấm nước sôi ở mép bàn', t: 'Dễ đổ, gây <b>bỏng</b>.', bad: true },
  { x: 118, y: 262, e: '🔌', n: 'Một ổ cắm cắm quá nhiều phích', t: 'Dễ <b>chập điện, cháy</b>.', bad: true },
  { x: 436, y: 196, e: '🔪', n: 'Dao sắc để ở mép bàn', t: 'Dễ rơi, <b>đứt tay</b>.', bad: true },
  { x: 250, y: 70, e: '🖼️', n: 'Bức tranh', t: 'Treo chắc trên tường, an toàn.' },
  { x: 30, y: 250, e: '🪴', n: 'Chậu cây', t: 'An toàn.' },
  { x: 330, y: 250, e: '🧸', n: 'Gấu bông', t: 'An toàn.' },
];
function labHazard(host) {
  const svg = `<svg viewBox="0 0 480 300" class="cn3-scene">
    <rect width="480" height="300" fill="#FEF3C7"/><rect y="236" width="480" height="64" fill="#D6B88A"/><line x1="0" y1="236" x2="480" y2="236" ${S}/>
    <rect x="44" y="132" width="34" height="40" rx="5" fill="#fff" ${S}/><path d="M61 172 C 60 200, 90 196, 86 236" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="150" y="220" width="56" height="8" fill="#F97316" ${S}/><line x1="156" y1="228" x2="156" y2="260" ${S}/><line x1="200" y1="228" x2="200" y2="260" ${S}/>
    <rect x="260" y="174" width="88" height="62" fill="#E2E8F0" ${S}/><rect x="270" y="168" width="68" height="8" fill="#334155" ${S}/>
    <rect x="350" y="150" width="128" height="10" fill="#B45309" ${S}/><line x1="362" y1="160" x2="362" y2="236" ${S}/><line x1="466" y1="160" x2="466" y2="236" ${S}/>
    <rect x="400" y="206" width="70" height="8" fill="#B45309" ${S}/>
    <rect x="94" y="256" width="58" height="14" rx="4" fill="#F8FAFC" ${S}/>
    <rect x="214" y="40" width="72" height="52" fill="#fff" ${S}/>
    ${HAZ.map((h, k) => `<g class="cn3-haz cn3-hit" data-h="${k}"><circle cx="${h.x}" cy="${h.y}" r="24" fill="rgba(255,255,255,0.01)"/><text x="${h.x}" y="${h.y + 11}" text-anchor="middle" font-size="30">${h.e}</text>
      <circle class="cn3-ring" cx="${h.x}" cy="${h.y}" r="25" fill="none" stroke="#DC2626" stroke-width="4"/></g>`).join('')}
  </svg>`;
  const total = HAZ.filter(h => h.bad).length;
  const api = frame(host, {
    kind: 'hazard', svg, hello: ['🔎 Tìm chỗ nguy hiểm', `Trong nhà có <b>${total} chỗ</b> không an toàn. Em chạm vào từng chỗ để tìm.`],
    ctrl: `<div class="cn3-found">Tìm được <b>0/${total}</b></div>`,
  });
  let found = 0;
  api.$$('.cn3-haz').forEach(g => {
    g.onclick = () => {
      const h = HAZ[+g.dataset.h];
      if (!h.bad) { sfx.tap(); api.msg(`${h.e} ${h.n}`, h.t); return; }
      if (g.classList.contains('is-found')) { api.msg(`${h.e} ${h.n}`, h.t, 'is-warn'); return; }
      g.classList.add('is-found');
      found++;
      sfx.boing();
      api.msg(`⚠️ ${h.n}`, h.t, 'is-warn');
      api.$('.cn3-found').innerHTML = `Tìm được <b>${found}/${total}</b>`;
      if (found === total) setTimeout(() => done(api, '🎉 Em tìm đủ rồi!', 'Khi gặp tình huống không an toàn: em <b>tránh xa</b> và <b>báo ngay cho người lớn</b>. Có cháy thì nhờ người lớn gọi <b>114</b>.'), 900);
    };
  });
  return () => {};
}

const LABS = { sort: labSort, lamp: labLamp, fan: labFan, radio: labRadio, tv: labTv, hazard: labHazard };
export function mountLab(host, kind, opts = {}) { return LABS[kind]?.(host, opts) || (() => {}); }
