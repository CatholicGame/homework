/**
 * 📖 Xem và hiểu (rubik.js mở): chạy lời giải 8 chặng của chính khối bé đang có, từng việc nhỏ một, kèm việc đang làm và quy luật phía sau.
 * Chỉ là hình chạy thử, không đụng tới khối bé đang giải.
 */
import { apply } from './cube.js';
import { STAGES, solve } from './solver.js';
import { createCubeView } from './view3d.js';
import { INTRO, OUTRO, RULES, captions } from './explain.js';
import { buddy } from './art.js';
import { ic } from './icons.js';
import { say, sfx, isMuted, stopSpeaking, whenQuiet } from '../preschool/fx.js';

const PAGE = 8;
/** onPractice(chặng): sang bài tập của chặng đó. onTry: bé tự giải. Trả về hàm dọn. */
export function mountWatch(app, { sound, state, onBack, onPractice, onTry }) {
  let s = state;
  const jobs = solve(state).steps.map((st) => { const from = s; s = apply(s, st.moves); return { ...st, from, caps: captions(st), rule: RULES[st.stage] }; });
  const list = [{ ...INTRO, text: INTRO.say, moves: [], caps: [], from: state, stage: -1 }, ...jobs, { ...OUTRO, text: OUTRO.say, moves: [], caps: [], from: s, stage: 8 }];
  app.innerHTML = `<div class="rb rb-play rb-watch">
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Quay lại">${ic('back', 'only')}</button><h1>${ic('book')}Xem và hiểu</h1><b class="rb-count rb-total"></b>${sound}</header>
    <div class="rb-main"><section class="rb-stage"><div class="rb-flag">${STAGES.map((x, i) => `<button type="button" data-stage="${i}" aria-label="Chặng ${i + 1}: ${x.title}">${i + 1}</button>`).join('')}</div><div class="rb-cube"></div></section>
      <section class="rb-side"><div class="rb-say">${buddy()}<p></p></div><div class="rb-strip"></div>
        <div class="rb-why"><header><b></b><button type="button" data-act="train">${ic('pencil')}Tập chặng này</button></header><p></p></div>
        <div class="rb-acts"><button type="button" data-act="prev">${ic('back')}Trước</button><button type="button" data-act="speed"></button><button type="button" data-act="play"></button><button type="button" data-act="next"></button></div>
      </section></div></div>`;
  const $ = (q) => app.querySelector(q), A = (k) => $(`[data-act="${k}"]`);
  const view = createCubeView($('.rb-cube'), { state });
  let i = 0, run = 0, playing = false, quickly = false, dead = false;
  const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
  /** Chờ đọc xong (tắt tiếng thì chờ đủ lâu để đọc bằng mắt). */
  const heard = (text, min = 500) => (isMuted() ? wait(Math.max(min, text.length * (quickly ? 25 : 45))) : new Promise((r) => { whenQuiet(r, { min, max: 14000, gap: 250 }); }));

  function chips(k) {
    const { moves, caps } = list[i], box = $('.rb-strip');
    if (!moves.length) { box.innerHTML = `<div class="rb-goal"><b>${i ? 'Khối đã xong' : `${jobs.length} việc nhỏ, ${jobs.reduce((n, x) => n + x.moves.length, 0)} bước`}</b></div>`; return; }
    const now = Math.min(Math.max(k, 0), moves.length - 1), page = Math.floor(now / PAGE);
    let a = now, z = now;
    while (a > 0 && caps[a - 1] === caps[now]) a--;
    while (z < moves.length - 1 && caps[z + 1] === caps[now]) z++;
    box.innerHTML = `<div class="rb-chips">${moves.slice(page * PAGE, (page + 1) * PAGE).map((m, x) => {
      const n = page * PAGE + x;
      return `<span class="rb-chip${n < k ? ' is-past' : n === k ? ' is-now' : n >= a && n <= z ? ' is-part' : ''}">${m[0] === 'y' ? ic('redo', 'only') : m[0]}${m[1] ? `<sup>${m[1] === '2' ? '2' : '’'}</sup>` : ''}</span>`;
    }).join('')}</div><div class="rb-now"><b>${k >= moves.length ? 'Xong việc này' : caps[now]}</b></div>`;
  }
  function draw() {
    const x = list[i], st = STAGES[x.stage];
    view.setState(x.from); view.setArrow(null); view.setGlow(x.focus || null);
    $('.rb-say p').textContent = x.text;
    $('.rb-why b').innerHTML = st ? `${ic('bulb')}Vì sao? Chặng ${x.stage + 1}: ${st.title}` : `${ic('bulb')}Quy luật chung`;
    $('.rb-why p').textContent = x.rule;
    $('.rb-total').textContent = x.moves.length ? `Việc ${i}/${jobs.length}` : i ? 'Hết' : 'Mở đầu';
    app.querySelectorAll('[data-stage]').forEach((b) => { const n = Number(b.dataset.stage); b.className = n < x.stage ? 'is-done' : n === x.stage ? 'is-now' : ''; b.disabled = !jobs.some((j) => j.stage === n); });
    A('train').style.visibility = st ? 'visible' : 'hidden';
    A('prev').style.visibility = i ? 'visible' : 'hidden';
    A('next').innerHTML = i === list.length - 1 ? 'Em tự giải' : `Tiếp${ic('next', 'end')}`;
    chips(-1); buttons();
  }
  const buttons = () => { A('play').innerHTML = playing ? `${ic('pause')}Dừng` : `${ic('play')}Chạy`; A('play').classList.toggle('is-hot', !playing); A('speed').innerHTML = `${ic('speed')}${quickly ? 'Nhanh' : 'Chậm'}`; };
  async function play() {
    const r = ++run, off = () => dead || r !== run;
    playing = true; buttons();
    for (;;) {
      const x = list[i], fresh = !i || list[i - 1].stage !== x.stage;
      draw();
      // Chặng mới: đọc quy luật trước, rồi mới tới việc.
      const lead = fresh ? `${STAGES[x.stage] ? `Chặng ${x.stage + 1}: ${STAGES[x.stage].title}. ${x.rule} ` : ''}${x.text}${STAGES[x.stage] ? '' : ` ${x.rule}`}` : x.text;
      say(lead);
      await heard(lead, 900);
      let st = x.from;
      for (let k = 0; k < x.moves.length; k++) {
        if (off()) return;
        const m = x.moves[k], part = !k || x.caps[k - 1] !== x.caps[k];
        if (part && k) await heard('', quickly ? 150 : 450);
        if (off()) return;
        chips(k); view.setArrow(m);
        if (part && x.stage > 0) say(x.caps[k]);
        await wait(quickly ? 120 : 420);
        if (off()) return;
        st = apply(st, m);
        await view.turn(m, st, quickly ? 230 : 480);
      }
      if (off()) return;
      if (x.moves.length) { chips(x.moves.length); view.setArrow(null); await heard('', quickly ? 350 : 900); }
      if (off()) return;
      if (i === list.length - 1) { playing = false; buttons(); return; }
      i++;
    }
  }
  /** Dừng rồi dựng lại từ đầu việc đang xem; đợi góc đang xoay dở xong đã. */
  let turning = Promise.resolve();
  const slowTurn = view.turn;
  view.turn = (...a) => { turning = slowTurn(...a); return turning; };
  async function go(n, on = playing) {
    run++; const r = run;
    stopSpeaking();
    await turning;
    if (dead || r !== run) return;
    i = Math.max(0, Math.min(list.length - 1, n));
    playing = false; draw();
    if (on) play(); else say(list[i].text);
  }
  A('back').onclick = onBack;
  A('prev').onclick = () => { sfx.tap(); go(i - 1); };
  A('next').onclick = () => { sfx.tap(); if (i === list.length - 1) onTry(); else go(i + 1); };
  A('play').onclick = () => { sfx.tap(); if (playing) { playing = false; go(i, false); } else go(i === list.length - 1 ? 0 : i, true); };
  A('speed').onclick = () => { sfx.tap(); quickly = !quickly; buttons(); };
  A('train').onclick = () => { sfx.tap(); onPractice(list[i].stage); };
  app.querySelectorAll('[data-stage]').forEach((b) => { b.onclick = () => { sfx.tap(); go(list.findIndex((x) => x.stage === Number(b.dataset.stage) && x.moves.length)); }; });
  if (import.meta.env.DEV) window.__rubikWatch = { list, at: () => i, playing: () => playing };
  draw();
  play();
  return () => { dead = true; run++; stopSpeaking(); view.dispose(); };
}
