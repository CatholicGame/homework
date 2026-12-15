/**
 * Màn làm một câu của 💻 Tin học 3: ① chọn đáp án A-D, rồi ② thực hành ngay trên hình mô phỏng (sims/).
 * Dựng trên khung Luyện Tính (grade3Drills/kit.js mountDrill: thầy + bong bóng, tờ đề, vùng nút), vòng chơi grade3Games/loop.js.
 *
 * Bố cục giữ nguyên cả lượt. Ngang: tờ đề (câu hỏi · dải việc cần làm · hình mô phỏng) | cột phải (thầy · 4 đáp án · chỗ nút "Câu tiếp theo").
 * Dọc: thầy / tờ đề / 4 đáp án / chỗ nút. Chỗ nút giữ sẵn từ đầu nên thẻ kết quả không đè lên gì.
 * Chấm: chọn đúng ngay lần đầu thì câu đó đúng. Chọn sai: không cho chọn lại, em thực hành để tự thấy đáp án, làm xong mới hiện đáp án đúng.
 */

import { mountDrill, sfx, EDGE } from '../grade3Drills/kit.js';
import { mountSim } from './sims/index.js';

const plain = (html) => String(html).replace(/<[^>]*>/g, '');
const L = 'ABCD';

/** Thu nhỏ chữ của el tới khi nội dung vừa khung (khung cao cố định, chữ dài thì nhỏ lại, không đẩy bố cục). */
function fitText(el, min = 11) {
  const fit = () => {
    el.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollHeight > el.clientHeight + 1 && fs > min) el.style.fontSize = `${--fs}px`;
  };
  fit();
  new ResizeObserver(fit).observe(el.parentElement);
  document.fonts?.ready.then(() => el.isConnected && fit());
  return fit;
}

/** Bốn đáp án cùng một cỡ chữ: lớn nhất mà đáp án dài nhất vẫn nằm gọn trong nút của nó. */
function fitOpts(grid) {
  const btns = [...grid.children];
  const fit = () => {
    if (!grid.clientHeight) return;
    let lo = 10, hi = 46;
    for (let k = 0; k < 9; k++) {
      const mid = (lo + hi) / 2;
      grid.style.setProperty('--fs', `${mid}px`);
      if (btns.every(b => b.querySelector('.th-opt-t').offsetHeight <= b.clientHeight - 4 && b.scrollWidth <= b.clientWidth + 1)) lo = mid; else hi = mid;
    }
    grid.style.setProperty('--fs', `${Math.floor(lo)}px`);
  };
  fit();
  new ResizeObserver(fit).observe(grid);
  document.fonts?.ready.then(() => grid.isConnected && fit());
}

export function mountMission(stage, m, api) {
  injectStyles();
  const longest = Math.max(...m.o.map(s => plain(s).length));
  const board = `<div class="th">
      <div class="th-ask"><span class="th-num">Câu ${m.n}</span>${m.q}</div>
      <div class="th-strip"><span class="th-step">① Chọn đáp án</span><span class="th-task">Em quan sát hình rồi chọn A, B, C hoặc D.</span></div>
      <div class="th-sim"><div class="ths is-idle"></div></div>
    </div>`;
  const d = mountDrill(stage, { api, board, cls: `th-scene ${longest <= 22 ? 'th-short' : 'th-long'}` });
  // thẻ kết quả của vòng chơi nằm trong chỗ nút đã giữ sẵn (chỉ còn nút "Câu tiếp theo")
  d.scene.removeAttribute('data-result-host');
  d.scene.insertAdjacentHTML('beforeend', '<div class="th-next" data-result-host></div>');
  const zone = d.scene.querySelector('.g3d-padzone');
  zone.innerHTML = `<div class="th-opts is-wait">${m.o.map((t, i) => `<button type="button" class="th-opt" data-i="${i}"><span class="th-key">${L[i]}</span><span class="th-opt-t">${t}</span></button>`).join('')}</div>`;
  const opts = zone.querySelector('.th-opts');
  const strip = d.paper.querySelector('.th-strip');
  const host = d.paper.querySelector('.ths');
  fitOpts(opts);
  fitText(d.paper.querySelector('.th-ask'), 12);
  const refit = fitText(strip);
  const setStrip = (cls, step, html) => {
    strip.className = `th-strip ${cls}`;
    strip.querySelector('.th-step').textContent = step;
    strip.querySelector('.th-task').innerHTML = html;
    refit();
  };

  const ctx = {
    say: (text, shown) => d.say(plain(text), shown || text),
    hint: (text, shown) => d.hint(plain(text), shown || text),
    task: (html) => setStrip('is-do', '② Thực hành', html),
  };
  const sim = mountSim(host, m.sim, ctx);
  let phase = 1;
  d.say(plain(m.q), 'Em đọc kĩ câu hỏi rồi <b>chọn đáp án</b> đúng nhất.');

  // Chưa chọn đáp án mà chạm vào hình: thầy nhắc việc cần làm trước
  let nudged = 0;
  host.addEventListener('click', () => {
    if (phase !== 1 || Date.now() - nudged < 2500) return;
    nudged = Date.now();
    d.hint('Em chọn đáp án A, B, C hoặc D trước, rồi mới thực hành trên hình.', 'Em <b>chọn đáp án</b> A, B, C hoặc D trước đã.');
  });

  opts.addEventListener('click', async (e) => {
    const b = e.target.closest('.th-opt');
    if (!b || phase !== 1) return;
    phase = 2;
    const ok = +b.dataset.i === m.a;
    opts.classList.remove('is-wait');
    opts.querySelectorAll('.th-opt').forEach(x => { x.disabled = true; });
    b.classList.add(ok ? 'is-ok' : 'is-bad');
    if (ok) sfx.ding(); else sfx.boing();
    host.classList.remove('is-idle');
    const task = m.sim.task;
    setStrip('is-do', '② Thực hành', task);
    d.say(ok ? `Đúng rồi! Giờ em thực hành. ${plain(task)}.` : `Chưa đúng. Em thực hành để tìm ra đáp án. ${plain(task)}.`,
      ok ? `<b>Đúng rồi!</b> Giờ em thực hành: ${task}.` : `Chưa đúng. Em <b>thực hành</b> để tìm ra đáp án: ${task}.`, ok ? 'happy' : 'wait');
    await sim.start();
    phase = 3;
    const right = opts.querySelector(`.th-opt[data-i="${m.a}"]`);
    right.classList.add('is-ok');
    const ans = plain(m.o[m.a]);
    setStrip('is-done', '✔ Đáp án đúng', `<b>${L[m.a]}</b>${ans.length <= 46 ? `. ${ans}` : ''}`);
    if (ok) {
      d.say(`Giỏi lắm! ${m.why}`, `<b>Giỏi lắm!</b> ${m.why}`, 'happy');
      api.succeed('Em chọn đúng!');
    } else {
      right.classList.add('is-reveal');
      d.say(`Đáp án đúng là ${L[m.a]}. ${m.why}`, `Đáp án đúng là <b>${L[m.a]}</b>. ${m.why}`, 'wait');
      api.fail(`Đáp án đúng là <b>${L[m.a]}</b>.`, m.why);
    }
  });

  // DEV: tự làm từng bước để chụp màn hình (scripts/games-preview.html &steps=N; &wrong=1: chọn sai ở bước ①)
  if (import.meta.env.DEV) {
    const wrong = new URLSearchParams(location.search).get('wrong');
    window.__g3drill = { m, sim, step: () => (phase === 1 ? opts.querySelector(`.th-opt[data-i="${wrong ? (m.a + 1) % 4 : m.a}"]`).click() : sim.auto?.()) };
  }
}

let styled = false;
function injectStyles() {
  if (styled) return;
  styled = true;
  const st = document.createElement('style');
  st.id = 'th-styles';
  st.textContent = `
    .g3d-scene.th-scene { --d-teach: clamp(78px, 15vh, 150px); --th-next: clamp(2.8rem, 7.5vh, 3.9rem);
      grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) var(--th-next);
      grid-template-areas: "board teach" "board pad" "board next"; gap: clamp(0.4rem, 1.2vh, 0.8rem); padding: clamp(0.4rem, 1.2vh, 0.8rem); }
    .th-scene .g3d-teach { grid-template-columns: auto minmax(0, 1fr); gap: 0.7rem; }
    .th-scene .g3d-bubble { font-size: clamp(0.95rem, 1.3vh + 0.6rem, 1.4rem); padding: 0.4rem 0.8rem; }
    .th-scene .g3d-say b { color: #1D4ED8; }

    /* chỗ nút "Câu tiếp theo": giữ sẵn từ đầu lượt */
    .th-next { grid-area: next; display: flex; }
    .th-next > .g3g-result { flex: 1; padding: 0; gap: 0; background: none; border: none; animation: thNext .3s ease; }
    .th-next .g3g-result-text, .th-next .g3g-tip { display: none; }
    .th-next .g3g-btn { flex: 1; min-height: 0; padding: 0 1em; font-size: clamp(1rem, 1.6vh + 0.6rem, 1.45rem); box-shadow: 0 5px 0 #15803D; margin-bottom: 5px; }
    @keyframes thNext { from { opacity: 0; } }

    /* tờ đề: câu hỏi · dải việc cần làm · hình mô phỏng */
    .th { flex: 1; min-height: 0; display: grid; grid-template-rows: auto auto minmax(0, 1fr); font-family: 'Baloo 2', 'Quicksand', sans-serif; }
    .th-ask { box-sizing: border-box; max-height: 36cqh; overflow: hidden; padding: 0.5em 0.8em 0.45em; font-weight: 700; color: #1E293B; line-height: 1.3; text-wrap: pretty;
      font-size: clamp(1rem, 1.3vh + 0.72rem, 1.7rem); }
    .th-ask b { color: #B91C1C; }
    .th-num { display: inline-block; margin-right: 0.5em; padding: 0 0.65em; border-radius: 999px; background: #2563EB; color: #fff; font-size: 0.78em; font-weight: 800; white-space: nowrap; vertical-align: 0.1em; }
    .th-strip { display: flex; align-items: center; gap: 0.6em; height: 3.1em; box-sizing: border-box; padding: 0 0.8em; overflow: hidden; background: #F1F5F9; border-block: 2px solid ${EDGE};
      font-size: clamp(0.85rem, 1vh + 0.6rem, 1.3rem); font-weight: 700; color: #64748B; line-height: 1.2; transition: background .3s; }
    .th-step { flex: none; padding: 0.15em 0.7em; border-radius: 999px; background: #E2E8F0; color: #475569; font-weight: 800; white-space: nowrap; }
    .th-task { flex: 1; min-width: 0; }
    .th-strip.is-do { background: #FFFBEB; color: #78350F; }
    .th-strip.is-do .th-step { background: #F59E0B; color: #fff; }
    .th-strip.is-done { background: #F0FDF4; color: #166534; }
    .th-strip.is-done .th-step { background: #22C55E; color: #fff; }
    .th-sim { position: relative; min-height: 0; overflow: hidden; background: #EAF2FB; }

    /* bốn đáp án: nút to, chữ cái trong vòng tròn bên trái */
    .th-scene .g3d-padzone { container-type: size; }
    .th-opts { height: 100%; box-sizing: border-box; padding-bottom: 5px; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: min(2.4cqh, 0.7rem); }
    @container (aspect-ratio > 1.9) { .th-short .th-opts { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } }
    .th-opt { display: flex; align-items: center; gap: 0.6em; min-width: 0; min-height: 0; overflow: hidden; text-align: left; padding: 0 0.7em; border: 2px solid ${EDGE}; border-radius: 1rem;
      background: #fff; color: #1E293B; box-shadow: 0 4px 0 ${EDGE}; font-family: inherit; font-weight: 700; font-size: var(--fs, 1.1rem); line-height: 1.22; cursor: pointer;
      touch-action: manipulation; transition: border-color .15s, background .15s; }
    @media (hover: hover) { .th-opt:not(:disabled):hover { border-color: #93C5FD; } }
    .th-opt:not(:disabled):active { translate: 0 3px; box-shadow: 0 1px 0 ${EDGE}; }
    .th-key { flex: none; width: 1.9em; height: 1.9em; display: grid; place-items: center; border-radius: 50%; background: #EEF2FF; color: #3730A3; font-weight: 800; line-height: 1; }
    .th-opt-t { flex: 1; min-width: 0; }
    .th-opt-t b { color: #1D4ED8; }
    .th-opts.is-wait .th-key { animation: thKey 1.6s ease-in-out infinite; }
    @keyframes thKey { 50% { background: #C7D2FE; } }
    .th-opt:disabled { cursor: default; color: #94A3B8; background: #F8FAFC; border-color: #E2E8F0; box-shadow: 0 4px 0 #E2E8F0; }
    .th-opt:disabled .th-key { background: #F1F5F9; color: #94A3B8; }
    .th-opt:disabled .th-opt-t b { color: inherit; }
    .th-opt.is-bad { background: #FEF2F2; border-color: #FCA5A5; color: #B91C1C; box-shadow: 0 4px 0 #FECACA; }
    .th-opt.is-bad .th-key { background: #FEE2E2; color: #B91C1C; }
    .th-opt.is-ok { background: #F0FDF4; border-color: #4ADE80; color: #15803D; box-shadow: 0 4px 0 #86EFAC; }
    .th-opt.is-ok .th-key { background: #22C55E; color: #fff; }
    .th-opt.is-reveal { animation: thReveal .5s cubic-bezier(.2,1.4,.4,1); }
    @keyframes thReveal { from { scale: 0.94; } }

    @media (orientation: portrait) {
      .g3d-scene.th-scene { --d-teach: clamp(72px, 10.5vh, 140px); grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 2.1fr) minmax(0, 1fr) var(--th-next);
        grid-template-areas: "teach" "board" "pad" "next"; }
      .g3d-scene.th-scene.th-short { grid-template-rows: auto minmax(0, 1fr) clamp(120px, 19%, 230px) var(--th-next); }
    }
    @media (orientation: landscape) and (max-height: 500px) {
      .g3d-scene.th-scene { --d-teach: 54px; --th-next: 2.3rem; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); }
      .th-scene .g3d-bubble { font-size: 0.82rem; padding: 0.25rem 0.5rem; }
      .th-ask { font-size: 0.92rem; padding: 0.3em 0.6em; max-height: 40cqh; }
      .th-strip { font-size: 0.8rem; height: 2.7em; }
      .th-opt { border-radius: 0.7rem; padding: 0 0.5em; gap: 0.45em; }
    }
  `;
  document.head.appendChild(st);
}
