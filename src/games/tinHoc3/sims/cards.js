/**
 * Màn "chọn thẻ" của Tin học 3 (cfg.theme):
 *  post   — Câu 28: một bài đăng trên mạng; em chọn Tin ngay / Chia sẻ ngay / Kiểm tra nguồn tin. Kiểm tra: hiện lời của nguồn
 *           đáng tin cậy và dấu TIN SAI đóng lên bài đăng.
 *  sites  — Câu 36: bốn nơi trên Internet; chạm để mở, mỗi nơi hiện nội dung của nó, chỉ trang web dạy nấu ăn có công thức bánh rán.
 *  market — Câu 41: siêu thị có các quầy cùng loại; đọc biển tên quầy để lấy sữa rồi lấy bánh quy, đồ bay vào giỏ.
 * Chỗ hiện nội dung đều giữ sẵn (visibility), mở ra không làm xô lệch.
 */

import { sfx, sleep, bad, flyIcon, esc } from './kit.js';

const POST_ACTS = [
  { t: '👍 Tin ngay', why: 'Không phải điều gì trên mạng cũng đúng. Em cần kiểm tra trước khi tin.' },
  { t: '🔁 Chia sẻ ngay', why: 'Nếu tin sai mà chia sẻ, nhiều bạn khác cũng hiểu sai. Em kiểm tra trước đã.' },
  { t: '🔍 Kiểm tra nguồn tin', ok: true },
];
const SITES = [
  { icon: '🎬', name: 'Video giải trí', body: '🎵 Ca nhạc thiếu nhi<br>🐱 Phim hoạt hình', why: 'Video giải trí để xem cho vui, không có công thức làm bánh.' },
  { icon: '📰', name: 'Bản tin thời sự', body: '🌧️ Tin thời tiết<br>🏙️ Tin trong nước', why: 'Bản tin thời sự đưa tin tức hằng ngày, không dạy nấu ăn.' },
  { icon: '🍳', name: 'Trang web dạy nấu ăn', body: '🍩 <b>Bánh rán</b>: bột nếp, đỗ xanh, đường.<br>Nặn viên, rán vàng là xong.', ok: true },
  { icon: '📺', name: 'Chương trình Tivi', body: '⏰ 19 giờ: Phim<br>⏰ 20 giờ: Ca nhạc', why: 'Chương trình Tivi chiếu theo giờ, không phải nơi tìm công thức lúc cần.' },
];
const AISLES = [
  { id: 'rau', icon: '🥦', name: 'Rau củ', goods: ['🥕', '🥬', '🍅'] },
  { id: 'banh', icon: '🍬', name: 'Bánh kẹo', goods: ['🍪', '🍭', '🍫'] },
  { id: 'sua', icon: '🥛', name: 'Sữa', goods: ['🥛', '🧃', '🧀'] },
  { id: 'do', icon: '🧸', name: 'Đồ chơi', goods: ['🧸', '🪀', '🚗'] },
];
const BUY = [{ aisle: 'sua', icon: '🥛', name: 'hộp sữa' }, { aisle: 'banh', icon: '🍪', name: 'gói bánh quy' }];

export function cards(host, cfg, ctx) {
  return ({ post, sites, market })[cfg.theme](host, cfg, ctx);
}

function post(host, cfg, ctx) {
  host.innerHTML = `<div class="tsc-post">
    <div class="tsc-feed">
      <div class="tsc-card">
        <div class="tsc-src"><span class="tsc-av">❓</span><span><b>Trang tin lạ</b><small>Vừa xong · 🌐</small></span></div>
        <div class="tsc-body">🔥 TIN NÓNG: Ăn thật nhiều kẹo giúp em thông minh hơn! Chia sẻ ngay cho mọi người!</div>
        <div class="tsc-pic">🍬🍭🧠</div>
        <div class="tsc-stamp">TIN SAI</div>
      </div>
      <div class="tsc-check">
        <b>✅ Nguồn đáng tin cậy</b>
        <span>👩‍🏫 Cô giáo, 📚 sách khoa học:</span>
        <span>Ăn nhiều kẹo làm sâu răng, không làm em thông minh hơn.</span>
      </div>
    </div>
    <div class="tsc-acts">${POST_ACTS.map((a, i) => `<button type="button" class="tsc-act" data-i="${i}">${a.t}</button>`).join('')}</div>
  </div>`;
  const wrap = host.firstElementChild;
  let done, busy = false;
  async function act(b) {
    const a = POST_ACTS[+b.dataset.i];
    if (!a.ok) { bad(b); b.classList.add('is-bad'); ctx.hint(a.why); return; }
    busy = true;
    b.classList.add('is-ok');
    sfx.ding();
    wrap.classList.add('is-check');
    ctx.say('Em hỏi cô giáo và đọc sách khoa học: ăn nhiều kẹo làm sâu răng. Đó là tin sai!', 'Nguồn đáng tin cậy nói: ăn nhiều kẹo làm sâu răng. Đó là <b>tin sai</b>!');
    await sleep(1300);
    wrap.classList.add('is-stamp');
    sfx.pop(3);
    await sleep(2600);
    done();
  }
  return {
    start: () => new Promise((res) => { done = res; wrap.addEventListener('click', (e) => { const b = e.target.closest('.tsc-act'); if (b && !busy && !b.classList.contains('is-bad')) act(b); }); }),
    auto: () => { if (!busy) wrap.querySelector('.tsc-act[data-i="2"]').click(); },
  };
}

function sites(host, cfg, ctx) {
  host.innerHTML = `<div class="tsc-sites">${SITES.map((s, i) => `
    <button type="button" class="tsc-site" data-i="${i}">
      <span class="tsc-bar"><i></i><i></i><i></i><span>🔒 ${esc(s.name.toLowerCase())}</span></span>
      <span class="tsc-sh"><span class="tsc-si">${s.icon}</span>${esc(s.name)}</span>
      <span class="tsc-sb"><span>${s.body}</span></span>
    </button>`).join('')}</div>`;
  const wrap = host.firstElementChild;
  let done, busy = false;
  async function open(b) {
    const s = SITES[+b.dataset.i];
    if (b.classList.contains('is-open')) return;
    b.classList.add('is-open');
    sfx.tap?.();
    if (!s.ok) { b.classList.add('is-bad'); bad(b); ctx.hint(s.why); return; }
    busy = true;
    b.classList.add('is-ok');
    sfx.ding();
    ctx.say('Đây rồi! Trang web dạy nấu ăn có công thức bánh rán.', '<b>Đây rồi!</b> Trang web dạy nấu ăn có công thức bánh rán.');
    await sleep(2800);
    done();
  }
  return {
    start: () => new Promise((res) => { done = res; wrap.addEventListener('click', (e) => { const b = e.target.closest('.tsc-site'); if (b && !busy) open(b); }); }),
    auto: () => { if (!busy) wrap.querySelector('.tsc-site[data-i="2"]').click(); },
  };
}

function market(host, cfg, ctx) {
  host.innerHTML = `<div class="tsc-market">
    <div class="tsc-basket"><span class="tsc-bk">🧺 Giỏ của em</span>${BUY.map((b, i) => `<span class="tsc-need" data-i="${i}"><span class="tsc-ni">${b.icon}</span>${esc(b.name)}<i>✓</i></span>`).join('')}</div>
    <div class="tsc-aisles">${AISLES.map(a => `
      <button type="button" class="tsc-aisle" data-a="${a.id}">
        <span class="tsc-sign">${a.icon} ${esc(a.name)}</span>
        <span class="tsc-shelf">${[0, 1].map(r => `<span class="tsc-row">${a.goods.map(g => `<span>${g}</span>`).join('')}</span>`).join('')}</span>
      </button>`).join('')}</div>
  </div>`;
  const wrap = host.firstElementChild;
  let step = 0, done, busy = false;
  async function go(b) {
    const want = BUY[step];
    const a = AISLES.find(x => x.id === b.dataset.a);
    if (a.id !== want.aisle) { bad(b); ctx.hint(`Quầy ${a.name} chỉ bán ${a.name.toLowerCase()}. Em đọc biển tên quầy để tìm ${want.name}.`); return; }
    busy = true;
    sfx.ding();
    b.classList.add('is-ok');
    const need = wrap.querySelector(`.tsc-need[data-i="${step}"]`);
    const from = [...b.querySelectorAll('.tsc-row span')].find(s => s.textContent === want.icon);
    await flyIcon(from, need.querySelector('.tsc-ni'), want.icon);
    need.classList.add('is-got');
    sfx.pop(step + 2);
    step++;
    if (step < BUY.length) {
      ctx.say(`Có ngay! Quầy ${a.name} chỉ toàn ${a.name.toLowerCase()}.`);
      ctx.task(`Giờ lấy thêm ${BUY[step].name}: chạm vào quầy em sẽ tới`);
      await sleep(600);
      b.classList.remove('is-ok');
      busy = false;
      return;
    }
    ctx.say('Hàng cùng loại xếp chung một quầy nên em tìm được ngay.', 'Hàng cùng loại xếp chung một quầy nên em <b>tìm được ngay</b>.');
    await sleep(2600);
    done();
  }
  return {
    start: () => new Promise((res) => { done = res; wrap.addEventListener('click', (e) => { const b = e.target.closest('.tsc-aisle'); if (b && !busy) go(b); }); }),
    auto: () => { if (!busy && step < BUY.length) wrap.querySelector(`.tsc-aisle[data-a="${BUY[step].aisle}"]`).click(); },
  };
}

const BTN = (c = '#D6E2F0') => `border: 2px solid ${c}; border-radius: 1rem; background: #fff; box-shadow: 0 5px 0 ${c}; font: inherit; color: #1E293B; cursor: pointer; touch-action: manipulation;`;

export const CARDS_CSS = `
  /* bài đăng trên mạng */
  .tsc-post { position: absolute; inset: 0; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 2.4cqh; padding: 2.4cqh 2cqi; box-sizing: border-box; }
  .tsc-feed { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 2cqi; min-height: 0; font-size: min(4.4cqh, 2.4cqi); }
  @container (aspect-ratio < 1.2) { .tsc-feed { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1.5fr) minmax(0, 1fr); gap: 1.6cqh; font-size: min(3.6cqh, 3.6cqi); } }
  .tsc-card { position: relative; display: flex; flex-direction: column; gap: 0.4em; min-height: 0; padding: 0.7em 0.9em; background: #fff; border: 2px solid #D6E2F0; border-radius: 1rem; overflow: hidden; }
  .tsc-src { display: flex; align-items: center; gap: 0.5em; line-height: 1.1; }
  .tsc-src small { display: block; color: #94A3B8; font-size: 0.75em; }
  .tsc-av { display: grid; place-items: center; width: 2em; height: 2em; border-radius: 50%; background: #F1F5F9; }
  .tsc-body { font-weight: 800; color: #B91C1C; line-height: 1.3; }
  .tsc-pic { flex: 1; min-height: 0; display: grid; place-items: center; background: #FEF3C7; border-radius: 0.8rem; font-size: 2.4em; }
  .tsc-stamp { position: absolute; left: 50%; top: 55%; translate: -50% -50%; rotate: -14deg; padding: 0.1em 0.6em; border: 0.18em solid #DC2626; border-radius: 0.4em; color: #DC2626; background: rgba(255,255,255,0.85);
    font-weight: 900; font-size: 2.2em; letter-spacing: 0.06em; visibility: hidden; opacity: 0; scale: 2; transition: opacity .25s, scale .35s cubic-bezier(.2,1.4,.4,1); }
  .tsc-post.is-stamp .tsc-stamp { visibility: visible; opacity: 1; scale: 1; }
  .tsc-check { display: flex; flex-direction: column; justify-content: center; gap: 0.4em; padding: 0.7em 0.9em; background: #F0FDF4; border: 2px solid #86EFAC; border-radius: 1rem; line-height: 1.3; font-weight: 700; color: #166534; visibility: hidden; opacity: 0; transition: opacity .4s; }
  .tsc-check b { font-size: 1.1em; }
  .tsc-post.is-check .tsc-check { visibility: visible; opacity: 1; }
  .tsc-acts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.6cqi; padding-bottom: 5px; }
  .tsc-act { ${BTN()} font-weight: 800; font-size: min(4.4cqh, 2.6cqi); padding: 0.5em 0.4em; }
  .tsc-act:active { translate: 0 3px; box-shadow: 0 2px 0 #D6E2F0; }
  .tsc-act.is-bad { background: #FEF2F2; border-color: #FCA5A5; color: #B91C1C; box-shadow: 0 5px 0 #FECACA; }
  .tsc-act.is-ok { background: #F0FDF4; border-color: #4ADE80; color: #15803D; box-shadow: 0 5px 0 #86EFAC; }

  /* bốn nơi trên Internet */
  .tsc-sites { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 2.4cqh 2cqi; padding: 2.4cqh 2cqi 3cqh; box-sizing: border-box; }
  .tsc-site { display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 0; overflow: hidden; text-align: left; ${BTN()} font-size: min(4.6cqh, 2.5cqi); }
  .tsc-site:active { translate: 0 3px; box-shadow: 0 2px 0 #D6E2F0; }
  .tsc-bar { display: flex; align-items: center; gap: 0.3em; padding: 0.25em 0.5em; background: #F1F5F9; font-size: 0.6em; color: #64748B; white-space: nowrap; overflow: hidden; }
  .tsc-bar i { width: 0.7em; height: 0.7em; border-radius: 50%; background: #CBD5E1; }
  .tsc-bar span { margin-left: 0.4em; background: #fff; border-radius: 999px; padding: 0 0.7em; }
  .tsc-sh { display: flex; align-items: center; gap: 0.4em; padding: 0.3em 0.6em 0; font-weight: 800; line-height: 1.15; }
  .tsc-si { font-size: 1.6em; }
  .tsc-sb { flex: 1; min-height: 0; display: grid; align-items: center; padding: 0.2em 0.7em 0.4em; font-size: 0.82em; font-weight: 700; line-height: 1.3; color: #475569; }
  .tsc-sb > span { visibility: hidden; }
  .tsc-site.is-open .tsc-sb > span { visibility: visible; animation: tscIn .35s ease; }
  @keyframes tscIn { from { opacity: 0; } }
  .tsc-site.is-bad { border-color: #FCA5A5; box-shadow: 0 5px 0 #FECACA; }
  .tsc-site.is-bad .tsc-sh { color: #B91C1C; }
  .tsc-site.is-ok { border-color: #4ADE80; box-shadow: 0 5px 0 #86EFAC; background: #F0FDF4; }
  .tsc-site.is-ok .tsc-sb { color: #166534; }

  /* siêu thị */
  .tsc-market { position: absolute; inset: 0; display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 2.4cqh; padding: 2.4cqh 2cqi; box-sizing: border-box; background: linear-gradient(#FFF7ED 0 70%, #FED7AA 70%); }
  .tsc-basket { display: flex; align-items: center; gap: 1.4cqi; padding: 0.4em 0.8em; background: #fff; border: 2px solid #D6E2F0; border-radius: 1rem; font-size: min(4.6cqh, 2.6cqi); font-weight: 700; }
  .tsc-bk { font-weight: 800; color: #9A3412; white-space: nowrap; }
  .tsc-need { display: flex; align-items: center; gap: 0.3em; padding: 0.1em 0.7em; border: 2px dashed #CBD5E1; border-radius: 999px; color: #64748B; white-space: nowrap; }
  .tsc-ni { font-size: 1.3em; opacity: 0.35; }
  .tsc-need i { font-style: normal; color: #16A34A; visibility: hidden; }
  .tsc-need.is-got { border-style: solid; border-color: #4ADE80; background: #F0FDF4; color: #166534; }
  .tsc-need.is-got .tsc-ni { opacity: 1; }
  .tsc-need.is-got i { visibility: visible; }
  .tsc-aisles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.6cqi; padding-bottom: 6px; }
  @container (aspect-ratio < 1.1) { .tsc-aisles { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 2cqh 2cqi; } }
  .tsc-aisle { display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 0; overflow: hidden; ${BTN('#C2410C')} border-color: #FDBA74; }
  .tsc-aisle:active { translate: 0 3px; box-shadow: 0 2px 0 #C2410C; }
  .tsc-sign { padding: 0.3em 0.2em; background: #EA580C; color: #fff; font-weight: 800; font-size: min(4.6cqh, 2.4cqi); text-align: center; white-space: nowrap; }
  .tsc-shelf { flex: 1; min-height: 0; display: grid; grid-template-rows: repeat(2, minmax(0, 1fr)); padding: 0 0.4em; background: #FFFBEB; }
  .tsc-row { display: flex; justify-content: space-around; align-items: end; border-bottom: 0.4em solid #A16207; font-size: min(11cqh, 5cqi); line-height: 1.1; }
  .tsc-aisle.is-ok { border-color: #4ADE80; box-shadow: 0 5px 0 #16A34A; }
`;
