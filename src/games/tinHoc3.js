/**
 * 💻 Tin học 3: Ôn tập học kì I. Đề cương 50 câu trắc nghiệm (docs/lop_3/tin_học_cong_nghe/), chia 7 chủ đề + 📝 Thi thử.
 * Mỗi câu: ① chọn đáp án A-D, ② thực hành trên hình mô phỏng (tinHoc3/play.js, tinHoc3/sims/). Sao 'tin3:<chủ đề>'.
 */

import { TOPICS } from './tinHoc3/data.js';
import { GAME, EXAM, FULL } from './tinHoc3/game.js';
import { playRound, bestFor } from './grade3Games/loop.js';
import { injectGameStyles, menuBackdrop, fitMenu } from './grade3Games/styles.js';
import { preloadNpcs } from './grade3Games/npc.js';
import { getTotalStars, hasEarned } from '../engine/stars.js';
import { stopSpeaking } from './preschool/fx.js';

export function render(app, onBack, { open } = {}) {
  app.setAttribute('data-no-i18n', '');
  injectGameStyles();
  injectHubStyles();
  preloadNpcs();

  const items = [...TOPICS.map((t, i) => ({ ...t, n: i + 1, count: t.qs.length, level: GAME.levels[i] })), { ...EXAM, n: '', level: GAME.levels[TOPICS.length] }, { ...FULL, n: '', level: GAME.levels[TOPICS.length + 1] }];

  function showList() {
    stopSpeaking();
    app.innerHTML = `<div class="g3g-wrap g3g-menu th3" data-zmax="1.4">${menuBackdrop()}<div class="g3g-screen animate-fadeIn">
      <div class="g3g-top">
        <button type="button" class="g3g-round-btn" data-act="back" aria-label="Quay lại">←</button>
        <div class="g3g-title"><span class="g3g-kicker">Tin học lớp 3 · Đề cương học kì I</span><h1>💻 Ôn tập Tin học 3</h1></div>
        <span class="g3g-stars">⭐ ${getTotalStars()}</span>
      </div>
      <div class="th3-how"><span><b>①</b> Chọn đáp án</span><i>➜</i><span><b>②</b> Thực hành trên hình</span><i>➜</i><span><b>✔</b> Ghi nhớ</span></div>
      <div class="th3-list">${items.map(it => {
        const best = bestFor(it.level.id);
        return `<button type="button" class="th3-tile${it.level.exam || it.level.full ? ' is-exam' : ''}" data-id="${it.level.id}" style="--c:${it.color}">
          <span class="th3-ic">${it.icon}</span>
          <span class="th3-info"><strong>${it.n ? `Chủ đề ${it.n}: ` : ''}${it.title}</strong><small>${it.desc}</small>
            <span class="th3-meta"><i>${it.count} câu</i>${best ? `<i>🏆 ${best.ok}/${best.total}</i>` : ''}</span></span>
          <span class="th3-star">${hasEarned(`${GAME.starPrefix}:${it.level.id}`) ? '⭐' : ''}</span>
        </button>`;
      }).join('')}</div>
    </div></div>`;
    fitMenu(app);
    app.querySelector('[data-act="back"]').onclick = onBack;
    app.querySelectorAll('.th3-tile').forEach(b => { b.onclick = () => start(GAME.levels.findIndex(l => l.id === b.dataset.id)); });
  }

  function start(i) {
    const level = GAME.levels[i];
    playRound(app, { game: GAME, level, onExit: showList, onNextLevel: i + 1 < GAME.levels.length ? () => start(i + 1) : null });
  }

  const at = open ? GAME.levels.findIndex(l => l.id === open) : -1;
  if (at >= 0) start(at); else showList();
}

let styled = false;
function injectHubStyles() {
  if (styled) return;
  styled = true;
  const st = document.createElement('style');
  st.textContent = `
    .th3-how { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.5rem; margin: 0.9rem 0 0.2rem; font-weight: 800; color: #334155; }
    .th3-how span { background: #fff; border: 2px solid #D6E2F0; border-radius: 999px; padding: 0.2rem 0.9rem; }
    .th3-how b { color: #2563EB; }
    .th3-how i { font-style: normal; color: #94A3B8; }
    .th3-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 0.8rem 0.9rem; margin-top: 1rem; }
    @media (min-width: 1300px) { .th3-list { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    .th3-tile { display: flex; align-items: center; gap: 0.8rem; text-align: left; background: #fff; border: 3px solid #fff; border-radius: 1.2rem; padding: 0.7rem 0.9rem; cursor: pointer; font-family: inherit;
      box-shadow: 0 6px 0 color-mix(in srgb, var(--c) 35%, #fff), 0 10px 18px rgba(15,23,42,0.08); transition: transform .12s, border-color .15s; }
    .th3-tile:hover { border-color: color-mix(in srgb, var(--c) 45%, #fff); transform: translateY(-2px); }
    .th3-tile:active { transform: translateY(4px); box-shadow: 0 2px 0 color-mix(in srgb, var(--c) 35%, #fff); }
    .th3-tile.is-exam { background: color-mix(in srgb, var(--c) 8%, #fff); }
    .th3-ic { flex: none; display: grid; place-items: center; width: 3.4rem; height: 3.4rem; border-radius: 1rem; background: color-mix(in srgb, var(--c) 14%, #fff); font-size: 2rem; }
    .th3-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.15rem; }
    .th3-info strong { color: #1E293B; font-size: 1.12rem; line-height: 1.25; }
    .th3-info small { color: #475569; font-weight: 600; font-size: 0.9rem; line-height: 1.3; }
    .th3-meta { display: flex; gap: 0.4rem; }
    .th3-meta i { font-style: normal; font-weight: 800; font-size: 0.82rem; color: var(--c); background: color-mix(in srgb, var(--c) 12%, #fff); border-radius: 999px; padding: 0.02rem 0.6rem; }
    .th3-star { flex: none; font-size: 1.3rem; }
  `;
  document.head.appendChild(st);
}
