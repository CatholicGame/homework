/**
 * Tìm kiếm trên Internet (Câu 27, 29), vẽ như một màn hình máy tính:
 *  apps    — Câu 29: màn hình nền có Paint, Công cụ tìm kiếm, Tắt máy, Máy tính cầm tay. Mở nhầm: cửa sổ nhỏ cho thấy
 *            chương trình đó làm gì. Mở công cụ tìm kiếm: từ khoá "các loài động vật" tự gõ vào, em bấm 🔍 thì ra kết quả.
 *  explore — Câu 27: trình duyệt có ô tìm kiếm; em chọn một điều muốn biết rồi bấm 🔍, kết quả hiện ra.
 * Ô kết quả có chỗ sẵn từ đầu (trống, chữ mờ), không đẩy gì.
 */

import { sfx, sleep, bad, esc } from './kit.js';

const TOPICS = {
  animal: { key: 'các loài động vật', res: [['🐘', 'Voi', 'Con vật trên cạn lớn nhất, có vòi dài.'], ['🦒', 'Hươu cao cổ', 'Cổ dài nhất, ăn lá trên ngọn cây.'], ['🐧', 'Chim cánh cụt', 'Bơi rất giỏi nhưng không biết bay.']] },
  dino: { icon: '🦕', name: 'Khủng long', key: 'khủng long', res: [['🦕', 'Khủng long', 'Sống trên Trái Đất từ hàng triệu năm trước.'], ['🦖', 'Khủng long bạo chúa', 'Có hàm răng to và sắc.'], ['🦴', 'Hoá thạch', 'Nhờ xương hoá thạch, ta biết về khủng long.']] },
  volcano: { icon: '🌋', name: 'Núi lửa', key: 'núi lửa', res: [['🌋', 'Núi lửa', 'Phun ra dung nham rất nóng.'], ['🔥', 'Dung nham', 'Đá nóng chảy từ sâu trong lòng đất.'], ['🏝️', 'Đảo núi lửa', 'Có những hòn đảo do núi lửa tạo nên.']] },
  space: { icon: '🪐', name: 'Hệ Mặt Trời', key: 'hệ mặt trời', res: [['☀️', 'Mặt Trời', 'Ngôi sao gần Trái Đất nhất.'], ['🪐', '8 hành tinh', 'Có 8 hành tinh quay quanh Mặt Trời.'], ['🌍', 'Trái Đất', 'Hành tinh thứ ba, nơi chúng ta sống.']] },
};
const APPS = [
  { id: 'paint', icon: '🎨', name: 'Paint', win: '🎨 Paint dùng để <b>vẽ tranh</b>, không tìm được thông tin.' },
  { id: 'search', icon: '🔍', name: 'Công cụ tìm kiếm', ok: true },
  { id: 'off', icon: '⏻', name: 'Tắt máy', win: '⏻ Tắt máy thì <b>không xem được gì</b> nữa.' },
  { id: 'calc', icon: '🧮', name: 'Máy tính cầm tay', win: '🧮 Máy tính cầm tay để <b>làm phép tính</b>: 12 + 7 = 19.' },
];

export function search(host, cfg, ctx) {
  const apps = cfg.mode === 'apps';
  const browser = `<div class="tsx-br">
      <div class="tsx-tab"><i></i><i></i><i></i><span>🔍 Tìm kiếm</span></div>
      <div class="tsx-q"><span class="tsx-box"><span class="tsx-typed"></span><span class="tsx-caret"></span></span><button type="button" class="tsx-go">🔍 Tìm</button></div>
      ${apps ? '' : `<div class="tsx-chips">${['dino', 'volcano', 'space'].map(k => `<button type="button" class="tsx-chip" data-k="${k}">${TOPICS[k].icon} ${TOPICS[k].name}</button>`).join('')}</div>`}
      <div class="tsx-res">${[0, 1, 2].map(i => `<div class="tsx-r" data-i="${i}"><span class="tsx-ri"></span><span><b></b><small></small></span></div>`).join('')}</div>
    </div>`;
  host.innerHTML = `<div class="tsx${apps ? ' tsx-apps' : ' is-browse'}"><div class="tsx-mon"><div class="tsx-scr">
      ${apps ? `<div class="tsx-desk">${APPS.map(a => `<button type="button" class="tsx-app" data-a="${a.id}"><span>${a.icon}</span>${esc(a.name)}</button>`).join('')}</div>
        <div class="tsx-win"><div class="tsx-wt">Cửa sổ</div><div class="tsx-wb"></div></div>` : ''}
      ${browser}
    </div></div><div class="tsx-stand"></div></div>`;
  const wrap = host.firstElementChild;
  const typed = wrap.querySelector('.tsx-typed');
  const goBtn = wrap.querySelector('.tsx-go');
  let topic = apps ? 'animal' : null, phase = apps ? 'app' : 'chip', busy = false, done;

  async function type(text) {
    typed.textContent = '';
    for (const ch of text) { typed.textContent += ch; await sleep(45); }
  }
  async function openApp(b) {
    const a = APPS.find(x => x.id === b.dataset.a);
    if (!a.ok) {
      bad(b);
      const w = wrap.querySelector('.tsx-win');
      w.querySelector('.tsx-wt').textContent = `${a.icon} ${a.name}`;
      w.querySelector('.tsx-wb').innerHTML = a.win;
      w.classList.add('is-on');
      clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('is-on'), 2600);
      ctx.hint(`${a.name} không giúp em tìm hiểu về động vật. Em mở thứ khác.`);
      return;
    }
    busy = true;
    sfx.ding();
    wrap.classList.add('is-browse');
    await sleep(400);
    await type(TOPICS.animal.key);
    phase = 'go';
    goBtn.classList.add('is-blink');
    ctx.task('Em bấm nút <b>🔍 Tìm</b>');
    ctx.say('Công cụ tìm kiếm đã mở, từ khoá đã gõ xong. Em bấm nút Tìm.', 'Từ khoá đã gõ xong. Em bấm nút <b>🔍 Tìm</b>.');
    busy = false;
  }
  async function pickChip(b) {
    busy = true;
    wrap.querySelectorAll('.tsx-chip').forEach(c => c.classList.toggle('is-on', c === b));
    topic = b.dataset.k;
    sfx.tap?.();
    await type(TOPICS[topic].key);
    phase = 'go';
    goBtn.classList.add('is-blink');
    ctx.task('Em bấm nút <b>🔍 Tìm</b>');
    busy = false;
  }
  async function go() {
    busy = true;
    goBtn.classList.remove('is-blink');
    sfx.pop(2);
    const rs = wrap.querySelectorAll('.tsx-r');
    for (let i = 0; i < 3; i++) {
      const [ic, t, s] = TOPICS[topic].res[i];
      rs[i].querySelector('.tsx-ri').textContent = ic;
      rs[i].querySelector('b').textContent = t;
      rs[i].querySelector('small').textContent = s;
      rs[i].classList.add('is-on');
      sfx.pop(i + 3);
      await sleep(350);
    }
    sfx.ding();
    ctx.say(apps ? 'Công cụ tìm kiếm tìm ra rất nhiều thông tin về các loài động vật.' : `Internet giúp em tìm kiếm và khám phá: ${TOPICS[topic].res[0][2]}`,
      apps ? 'Công cụ tìm kiếm tìm ra thông tin về <b>các loài động vật</b>.' : 'Internet giúp em <b>tìm kiếm và khám phá</b> thông tin.');
    await sleep(3000);
    done();
  }

  wrap.addEventListener('click', (e) => {
    if (busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    const app = e.target.closest('.tsx-app'), chip = e.target.closest('.tsx-chip'), g = e.target.closest('.tsx-go');
    if (app && phase === 'app') openApp(app);
    else if (chip && phase !== 'done') pickChip(chip);
    else if (g && phase === 'go') { phase = 'done'; go(); }
    else if (g && phase === 'chip') { bad(g); ctx.hint('Ô tìm kiếm còn trống. Em chọn một điều muốn biết trước.', 'Ô tìm kiếm còn trống. Em <b>chọn một điều</b> muốn biết trước.'); }
  });
  return {
    start: () => new Promise((res) => { done = res; }),
    auto() {
      if (busy) return;
      if (phase === 'app') wrap.querySelector('.tsx-app[data-a="search"]').click();
      else if (phase === 'chip') wrap.querySelector('.tsx-chip').click();
      else if (phase === 'go') goBtn.click();
    },
  };
}

export const SEARCH_CSS = `
  .tsx { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; padding: 2.4cqh 2cqi 0; box-sizing: border-box;
    background: linear-gradient(#E0F2FE 0 82%, #D6B98C 82%); }
  .tsx-mon { flex: 1; min-height: 0; width: min(100%, 165cqh); padding: 1.6cqh; box-sizing: border-box; background: #1E293B; border-radius: 1.2rem; }
  .tsx-stand { flex: none; width: 18%; height: 5cqh; background: linear-gradient(#64748B 0 60%, #475569 60%); border-radius: 0 0 0.6rem 0.6rem; }
  .tsx-scr { position: relative; height: 100%; overflow: hidden; border-radius: 0.4rem; background: linear-gradient(#38BDF8, #1D4ED8); font-size: min(4.4cqh, 2.5cqi); }
  .tsx-desk { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 3cqh 3cqi; padding: 4cqh 6cqi; }
  .tsx-app { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.15em; border: 2px solid rgba(255,255,255,0.5); border-radius: 1rem; background: rgba(255,255,255,0.16);
    color: #fff; font: inherit; font-weight: 800; text-shadow: 0 1px 2px rgba(0,0,0,0.4); cursor: pointer; touch-action: manipulation; }
  .tsx-app span { font-size: 2.4em; line-height: 1; }
  .tsx-app:active { translate: 0 2px; background: rgba(255,255,255,0.3); }
  .tsx-win { position: absolute; left: 50%; top: 50%; width: 70%; translate: -50% -50%; background: #fff; border-radius: 0.7rem; box-shadow: 0 10px 30px rgba(0,0,0,0.35); overflow: hidden; visibility: hidden; opacity: 0; transition: opacity .25s; }
  .tsx-win.is-on { visibility: visible; opacity: 1; }
  .tsx-wt { background: #64748B; color: #fff; font-weight: 800; padding: 0.2em 0.6em; }
  .tsx-wb { padding: 0.7em 0.8em; font-weight: 700; color: #334155; line-height: 1.35; }
  .tsx-br { position: absolute; inset: 0; display: flex; flex-direction: column; gap: 1.6cqh; padding-bottom: 2cqh; background: #F8FAFC; visibility: hidden; opacity: 0; transition: opacity .35s; }
  .tsx.is-browse .tsx-br { visibility: visible; opacity: 1; }
  .tsx-tab { display: flex; align-items: center; gap: 0.3em; padding: 0.3em 0.6em; background: #E2E8F0; font-size: 0.7em; color: #475569; font-weight: 700; }
  .tsx-tab i { width: 0.75em; height: 0.75em; border-radius: 50%; background: #CBD5E1; }
  .tsx-tab span { margin-left: 0.5em; background: #fff; padding: 0.1em 0.8em; border-radius: 0.4em 0.4em 0 0; }
  .tsx-q { display: flex; gap: 0.5em; padding: 0 4%; }
  .tsx-box { flex: 1; min-width: 0; display: flex; align-items: center; padding: 0.3em 0.8em; border: 2px solid #CBD5E1; border-radius: 999px; background: #fff; font-weight: 700; white-space: nowrap; overflow: hidden; min-height: 1.6em; }
  .tsx-caret { width: 2px; height: 1.1em; background: #334155; animation: tsxCaret 1s steps(1) infinite; }
  @keyframes tsxCaret { 50% { opacity: 0; } }
  .tsx-go { flex: none; border: none; border-radius: 999px; padding: 0.3em 1em; background: #2563EB; color: #fff; font: inherit; font-weight: 800; box-shadow: 0 4px 0 #1E40AF; cursor: pointer; }
  .tsx-go:active { translate: 0 3px; box-shadow: 0 1px 0 #1E40AF; }
  .tsx-go.is-blink { animation: tsxBlink 1.1s ease-in-out infinite; }
  @keyframes tsxBlink { 50% { background: #F59E0B; box-shadow: 0 4px 0 #B45309; } }
  .tsx-chips { display: flex; gap: 0.6em; justify-content: center; padding: 0 4%; }
  .tsx-chip { flex: 1 1 0; min-width: 0; border: 2px solid #D6E2F0; border-radius: 0.9rem; background: #fff; box-shadow: 0 4px 0 #D6E2F0; padding: 0.35em 0.3em; font: inherit; font-weight: 800; color: #1E293B; cursor: pointer; white-space: nowrap; overflow: hidden; }
  .tsx-chip:active { translate: 0 3px; box-shadow: 0 1px 0 #D6E2F0; }
  .tsx-chip.is-on { border-color: #60A5FA; background: #EFF6FF; box-shadow: 0 4px 0 #93C5FD; }
  .tsx-res { flex: 1; min-height: 0; display: grid; grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 1.2cqh; padding: 0 4%; }
  .tsx-r { display: flex; align-items: center; gap: 0.6em; min-height: 0; padding: 0 0.7em; border: 2px dashed #E2E8F0; border-radius: 0.8rem; line-height: 1.2; overflow: hidden; }
  .tsx-r b { display: block; color: #1D4ED8; }
  .tsx-r small { display: block; font-size: 0.85em; font-weight: 700; color: #475569; }
  .tsx-ri { font-size: 1.8em; line-height: 1; }
  .tsx-r.is-on { border: 2px solid #D6E2F0; background: #fff; animation: tscIn .35s ease; }
`;
