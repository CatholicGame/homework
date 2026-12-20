/**
 * 📝 Đề cương ôn tập cuối học kì I, Tiếng Anh 3 Global Success (Unit 1–10). Dữ liệu: src/data/english3Review.js.
 * Ba màn: danh sách (📚 lý thuyết 10 Unit · ✏️ 4 đề luyện tập + bài tập bổ sung) · lý thuyết một Unit (chạm từ để nghe) ·
 * làm đề như trên giấy. Mỗi Unit có thêm ✏️ Luyện tập Unit (english3Review/practice.js): nghe viết từ, chọn nghĩa,
 * chọn câu trả lời, sắp xếp câu mẫu, phủ hết từ vựng và mẫu câu của Unit; làm và chấm như một đề.
 * Làm đề: không gợi ý, không báo đúng sai từng câu. Làm hết mới Nộp bài; chấm một lần, câu sai hiện đáp án đúng + lời
 * giải thích tiếng Việt dễ hiểu + 🔊 nghe câu đúng. Giọng đọc tiếng Anh: Azure (engine/speakEn.js), đề lẻ Emma, đề chẵn Andrew.
 * Câu viết từ / sắp xếp câu không có nút nghe trước khi nộp (nghe là lộ đáp án).
 * Lưu bài: 'en3r-v1' (scopedKey, đồng bộ đám mây). Sao: 'en3:<đề>:p<phần>' khi cả phần đúng hết.
 */

import { UNITS, SHEETS } from '../data/english3Review.js';
import { enPic } from './english3Review/pics.js';
import { PRACTICE } from './english3Review/practice.js';
import { sayEn, sayEnRate, sayEnSeq, stopEn, prefetchEn, setEnVoice, unlockSpeech } from '../engine/speakEn.js';
import { scopedKey } from '../engine/auth.js';
import { awardStars, recordWrong, earnedFor } from '../engine/stars.js';
import '../styles/tv3.css';
import '../styles/en3.css';

const STORE = 'en3r-v1';
const STAR_PREFIX = 'en3';
const PART_STARS = { odd: 1, sound: 2, choose: 2, write: 2, tf: 1, order: 2, listen: 2, meaning: 1 };
const ALL_SHEETS = [...SHEETS, ...PRACTICE];
const sheetById = (id) => ALL_SHEETS.find(s => s.id === id);
const TYPE_NAME = { listen: 'Nghe viết từ', meaning: 'Chọn nghĩa', odd: 'Từ khác loại', sound: 'Âm khác', choose: 'Chọn đáp án', write: 'Nhìn hình viết từ', tf: 'Đúng hay sai', order: 'Sắp xếp câu' };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const L = 'ABCD';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const apos = (s) => String(s ?? '').replace(/[’‘]/g, "'");
const normWord = (s) => apos(s).toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
const normSent = (s) => apos(s).toLowerCase().replace(/\s*([.,?!])/g, '$1').replace(/\s+/g, ' ').trim();
const PUNCT = /^[.,?!]$/;
/** Dấu nháy cong cho thẻ từ (phông chữ vẽ dấu ' thẳng rất nhỏ, khó thấy). */
const curly = (w) => esc(w).replace(/&#39;/g, '’');
/** Ghép các thẻ từ thành câu: dấu câu dính vào từ trước. */
const joinTiles = (tiles) => tiles.reduce((s, t) => (PUNCT.test(t) ? s + t : s ? `${s} ${t}` : t), '');
const blankHtml = (q, fill, cls = '') => esc(q).replace('___', `<span class="en3-blank ${cls}">${fill ? esc(fill) : '&nbsp;'}</span>`);

function loadStore() {
  try { return JSON.parse(localStorage.getItem(scopedKey(STORE))) || {}; } catch { return {}; }
}
function saveStore(s) {
  try { localStorage.setItem(scopedKey(STORE), JSON.stringify(s)); } catch { /* đầy bộ nhớ */ }
  window.dispatchEvent(new CustomEvent('tth:data-changed'));
}

/** Các câu của một đề, kèm số câu như trong đề (bài tập bổ sung: mỗi Exercise đánh số lại từ 1). */
function itemsOf(sheet) {
  const out = [];
  let n = 0;
  sheet.parts.forEach((p, pi) => {
    if (/^Exercise/.test(p.en)) n = 0;
    p.items.forEach((it, ii) => out.push({ it, p, pi, key: `${pi}-${ii}`, n: ++n }));
  });
  return out;
}

/** Câu tiếng Anh đầy đủ (đã điền đáp án đúng) để nghe sau khi chấm. */
function fullText(type, it) {
  if (type === 'choose') return it.q.replace('___', it.o[it.a]);
  if (type === 'write') return it.q.replace('___', it.a[0]);
  if (type === 'order') return it.a[0];
  if (type === 'tf') return it.q;
  if (type === 'listen') return it.say;
  if (type === 'meaning') return it.word;
  return it.o.join('. ');
}
/** Lời đọc trước khi nộp (null = không có nút nghe). */
function sayText(type, it) {
  if (type === 'choose') return it.q.replace(/___/g, '...');
  if (type === 'tf') return it.q;
  if (type === 'odd') return it.o.join('. ');
  if (type === 'meaning') return it.word;
  return null;
}
const answerText = (type, it) => (type === 'odd' || type === 'sound' || type === 'choose' || type === 'meaning' ? `${L[it.a]}. ${it.o[it.a]}`
  : type === 'tf' ? (it.a ? 'True (Đúng)' : 'False (Sai)') : type === 'write' ? it.a[0] : it.a[0]);

// ── Chấm ─────────────────────────────────────────────────────────────────
function isAnswered(type, it, a) {
  if (type === 'write' || type === 'listen') return !!normWord(a);
  if (type === 'order') return Array.isArray(a) && a.length === it.w.length;
  return a !== undefined && a !== null;
}
function isRight(type, it, a) {
  if (type === 'write' || type === 'listen') return it.a.some(w => normWord(w) === normWord(a));
  if (type === 'order') return Array.isArray(a) && it.a.some(s => normSent(s) === normSent(joinTiles(a.map(i => it.w[i]))));
  return a === it.a;
}
export function gradeSheet(sheet, answers) {
  const per = {};
  let ok = 0;
  const list = itemsOf(sheet);
  for (const x of list) { per[x.key] = isRight(x.p.type, x.it, answers[x.key]); if (per[x.key]) ok++; }
  return { ok, total: list.length, score: Math.round((20 * ok) / list.length) / 2, per };
}
const fmtScore = (s) => String(s).replace('.', ',');
function teacherComment(score) {
  if (score >= 10) return 'Excellent! Em làm đúng hết.';
  if (score >= 9) return 'Very good! Em xem lại câu sai cho thật nhớ.';
  if (score >= 7) return 'Good! Em đọc lời giải thích ở các câu sai.';
  if (score >= 5) return 'Em cần ôn thêm. Đọc kĩ lời giải thích rồi làm lại.';
  return 'Em ôn lại lý thuyết từng Unit rồi làm lại đề.';
}

function loadHandFont() {
  if (document.getElementById('ws-font')) return;
  const link = document.createElement('link');
  link.id = 'ws-font';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&display=swap';
  document.head.appendChild(link);
}

const RING = '<svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true"><path d="M95 22 C 70 4, 20 8, 12 42 C 6 72, 40 94, 72 88 C 104 82, 116 50, 100 28 C 94 20, 84 14, 74 12" /></svg>';

export function render(app, onBack, ctx = {}) {
  app.setAttribute('data-no-i18n', '');
  loadHandFont();
  const unlock = () => unlockSpeech();
  app.addEventListener('pointerdown', unlock);

  // open: { sheet: 'de-1' } | { unit: 3 } | chuỗi 'de-1' / 'unit-3' (scripts/games-preview.html?book=english3Review.js&open=de-1)
  const open = typeof ctx.open === 'string' ? (/^unit-/.test(ctx.open) ? { unit: ctx.open.slice(5) } : { sheet: ctx.open }) : ctx.open;
  if (open?.unit) showUnit(UNITS.find(u => u.n === +open.unit) || UNITS[0]);
  else if (open?.sheet && sheetById(open.sheet)) showSheet(sheetById(open.sheet));
  else showList();
  function dispose() { stopEn(); setEnVoice(); app.removeEventListener('pointerdown', unlock); }
  // hàm khai báo bên dưới được kéo lên đầu (hoisting), nên return sớm vẫn dùng được chúng
  return dispose;

  function frame({ back, backLabel, title, right = '', cls = '' }, bodyHtml) {
    stopEn();
    app.innerHTML = `
      <div class="tv-page en3 ${cls}">
        <div class="tv-top">
          <button type="button" class="btn btn-ghost tv-back">${backLabel}</button>
          <h1 class="tv-title">${title}</h1>
          <div class="tv-top-right">${right}</div>
        </div>
        <div class="tv-body">${bodyHtml}</div>
      </div>`;
    app.querySelector('.tv-back').onclick = () => { stopEn(); back(); };
    app.scrollTop = 0;
    return app.querySelector('.tv-body');
  }
  function leave() { dispose(); onBack(); }

  // ── 1. Danh sách ────────────────────────────────────────────────────────
  function showList() {
    setEnVoice();
    const store = loadStore();
    const body = frame({ back: leave, backLabel: '← Tiếng Anh', title: '📝 Đề cương Tiếng Anh 3', cls: 'tv-list-page' }, `
      <p class="tv-lead">Ôn tập cuối học kì I, Global Success, Unit 1 đến Unit 10. Ôn lý thuyết rồi làm đề: làm hết các câu mới nộp bài, câu nào sai có lời giải thích.</p>
      <h2 class="en3-h">📚 Lý thuyết và luyện tập từng Unit</h2>
      <div class="en3-units">${UNITS.map(u => {
        const rec = store[`lt-${u.n}`];
        const mark = rec?.result ? rec.result.score : rec?.best;
        return `<button type="button" class="en3-unit" data-u="${u.n}"><b>Unit ${u.n}</b><span>${esc(u.title)}</span>
          ${mark != null ? `<i class="en3-unit-mark">✏️ ${fmtScore(mark)}</i>` : ''}</button>`;
      }).join('')}</div>
      <h2 class="en3-h">✏️ Bài tập ôn tập</h2>
      <div class="tv-weeks en3-sheets">${SHEETS.map(s => {
        const rec = store[s.id];
        const done = rec?.result;
        const mark = done ? done.score : rec?.best;
        const started = rec?.draft && Object.keys(rec.draft).length;
        const count = itemsOf(s).length;
        const st = done ? `Đã chấm · đúng ${done.ok}/${done.total}` : mark != null ? (started ? 'Đang làm lại' : 'Làm lại') : started ? 'Đang làm' : `${count} câu`;
        return `<button type="button" class="tv-week${done ? ' is-done' : started ? ' is-started' : ''}" data-id="${s.id}" style="--c:${s.color}">
          <span class="tv-week-head"><span class="tv-week-n">${s.icon} ${esc(s.title)}</span>
            ${mark != null ? `<span class="tv-week-mark${done ? '' : ' is-old'}" aria-label="Điểm ${fmtScore(mark)}">${fmtScore(mark)}${RING}</span>` : ''}</span>
          <span class="tv-week-topic">${s.parts.map(p => TYPE_NAME[p.type]).join(' · ')}</span>
          <span class="tv-week-st">${st}</span>
        </button>`;
      }).join('')}</div>`);
    body.querySelectorAll('.en3-unit').forEach(b => { b.onclick = () => showUnit(UNITS.find(u => u.n === +b.dataset.u)); });
    body.querySelectorAll('.tv-week').forEach(b => { b.onclick = () => showSheet(sheetById(b.dataset.id)); });
  }

  // ── 2. Lý thuyết một Unit ─────────────────────────────────────────────
  function showUnit(u) {
    setEnVoice();
    const i = UNITS.indexOf(u);
    const speak = (t) => t.replace(/\s*\(=.*\)/, '').replace(' / ', ', ');
    const prac = PRACTICE[i];
    const prec = loadStore()[prac.id];
    const pmark = prec?.result ? prec.result.score : prec?.best;
    const body = frame({ back: showList, backLabel: '← Đề cương', title: `📚 Unit ${u.n}. ${esc(u.title)}`, cls: 'en3-unit-page',
      right: '<button type="button" class="btn btn-primary en3-go-prac">✏️ Luyện tập</button>' }, `
      <section class="tv-card">
        <div class="tv-part-h">A. Vocabulary · Từ vựng <small>(chạm để nghe)</small></div>
        <div class="en3-vocab">${u.vocab.map(([en, vi], k) => `<button type="button" class="en3-word" data-k="${k}"><b>${esc(en)}</b><span>${esc(vi)}</span></button>`).join('')}</div>
      </section>
      <section class="tv-card">
        <div class="tv-part-h">B. Grammar · Mẫu câu</div>
        <div class="en3-grammar">${u.grammar.map(([pat, ex, vi], k) => `<div class="en3-pat">
          <div class="en3-pat-h">${esc(pat)}</div>
          <button type="button" class="en3-ex" data-k="${k}"><span class="en3-spk">🔊</span><span>${ex.map(esc).join('<br>')}</span></button>
          <div class="en3-pat-vi">${esc(vi)}</div></div>`).join('')}</div>
      </section>
      <button type="button" class="tv-card en3-prac-card en3-go-prac">
        <span class="en3-prac-ic">✏️</span>
        <span class="en3-prac-info"><b>Luyện tập Unit ${u.n}</b>
          <span>${prac.parts.map(p => TYPE_NAME[p.type]).join(' · ')} · ${itemsOf(prac).length} câu, đủ mọi từ và mẫu câu của Unit</span></span>
        ${pmark != null ? `<span class="tv-week-mark${prec?.result ? '' : ' is-old'}">${fmtScore(pmark)}${RING}</span>` : '<span class="en3-prac-go">Bắt đầu →</span>'}
      </button>
      <div class="tv-review-nav">
        <button type="button" class="btn en3-prev" ${i <= 0 ? 'disabled' : ''}>← Unit ${i}</button>
        ${i < UNITS.length - 1 ? `<button type="button" class="btn btn-primary en3-next">Unit ${i + 2} →</button>` : '<button type="button" class="btn btn-primary en3-done">Làm đề ✏️</button>'}
      </div>`);
    prefetchEn([...u.vocab.map(([en]) => speak(en)), ...u.grammar.flatMap(g => g[1])]);
    body.querySelectorAll('.en3-word').forEach(b => {
      b.onclick = () => { body.querySelectorAll('.en3-word').forEach(x => x.classList.toggle('is-on', x === b)); sayEn(speak(u.vocab[+b.dataset.k][0])); };
    });
    body.querySelectorAll('.en3-ex').forEach(b => {
      b.onclick = () => {
        b.classList.add('is-on');
        sayEnSeq(u.grammar[+b.dataset.k][1], { onEnd: () => b.classList.remove('is-on') });
      };
    });
    app.querySelectorAll('.en3-go-prac').forEach(b => { b.onclick = () => showSheet(prac); });
    body.querySelector('.en3-prev').onclick = () => showUnit(UNITS[i - 1]);
    body.querySelector('.en3-next')?.addEventListener('click', () => showUnit(UNITS[i + 1]));
    body.querySelector('.en3-done')?.addEventListener('click', showList);
  }

  // ── 3. Làm đề / xem bài đã chấm ──────────────────────────────────────────
  function showSheet(sheet, { keepScroll } = {}) {
    setEnVoice(sheet.voice);
    const rec = loadStore()[sheet.id] || {};
    const graded = !!rec.result;
    const answers = graded ? rec.result.answers : { ...(rec.draft || {}) };
    const per = graded ? rec.result.per : null;
    const list = itemsOf(sheet);
    const y = app.scrollTop;
    const unitBack = sheet.unit ? () => showUnit(UNITS.find(u => u.n === sheet.unit)) : null;

    const body = frame({
      back: unitBack || showList, backLabel: sheet.unit ? `← Unit ${sheet.unit}` : '← Đề cương', title: `${sheet.icon} ${esc(sheet.title)}`,
      right: graded ? '' : '<span class="tv-progress"></span>', cls: graded ? 'is-graded' : '',
    }, `
      ${markRow(graded ? rec : null)}
      ${sheet.parts.map((p, pi) => `
        <section class="tv-part en3-part">
          <div class="tv-part-h">${/^Exercise/.test(p.en) ? '' : `${ROMAN[pi]}. `}${esc(p.en)} <small>${esc(p.vi)}</small></div>
          ${p.passage ? `<div class="tv-card en3-passage"><button type="button" class="en3-say en3-say-passage" aria-label="Nghe đoạn văn">🔊 Nghe</button>
            <p>${p.passage.match(/[^.!?]+[.!?]+/g).map((t, k) => `<span class="en3-sent" data-s="${k}">${esc(t.trim())}</span>`).join(' ')}</p></div>` : ''}
          <div class="en3-grid is-${p.type}">${list.filter(x => x.pi === pi).map(x => card(x)).join('')}</div>
        </section>`).join('')}
      <div class="tv-foot">${graded
        ? `<button type="button" class="btn btn-primary en3-redo">🔄 Làm lại${sheet.unit ? '' : ' đề này'}</button><button type="button" class="btn en3-tolist">${sheet.unit ? `Về Unit ${sheet.unit}` : 'Đề khác'}</button>`
        : '<p class="tv-foot-msg"></p><button type="button" class="btn btn-primary tv-submit">📮 Nộp bài</button>'}</div>`);

    function card(x) {
      const { it, p } = x;
      const ok = per?.[x.key];
      const say = !graded && sayText(p.type, it);
      const st = graded ? `<span class="tv-q-st ${ok ? 'is-ok' : 'is-no'}">${ok ? '✓ Đúng' : '✗ Sai'}</span>` : '';
      const head = p.type === 'meaning' ? `<span class="en3-q-text en3-big">${esc(it.word)}</span>`
        : p.type === 'listen' && graded ? `<span class="en3-q-text">${esc(it.say)} <small class="en3-vi">${esc(it.vi)}</small></span>`
          : p.type === 'choose' || p.type === 'tf' || p.type === 'write'
            ? `<span class="en3-q-text" data-q="${x.key}">${p.type === 'tf' ? esc(it.q) : blankHtml(it.q, p.type === 'write' ? '' : null)}</span>` : '';
      const why = typeof it.why === 'function' ? it.why(answers[x.key]) : it.why;
      return `<div class="tv-card tv-q en3-q is-${p.type}${graded ? (ok ? ' is-right' : ' is-wrong') : ''}" id="en3q-${x.key}">
        <div class="tv-q-h"><b class="tv-q-n">${x.n}.</b> ${head}
          ${say ? `<button type="button" class="en3-say" data-say="${x.key}" aria-label="Nghe">🔊</button>` : ''}
          ${graded ? `<button type="button" class="en3-say" data-full="${x.key}" aria-label="Nghe câu đúng">🔊</button>` : ''}${st}</div>
        ${p.type === 'write' ? `<div class="en3-pic">${enPic(it.pic)}</div>` : ''}
        <div class="en3-body" data-b="${x.key}"></div>
        ${graded && !ok ? `<div class="en3-why"><div class="en3-key">Đáp án đúng: <b>${esc(answerText(p.type, it))}</b></div>
          ${it.quote ? `<div class="en3-quote">Trong bài: “${esc(it.quote)}”</div>` : ''}<p>💡 ${esc(why)}</p></div>` : ''}
      </div>`;
    }

    const mode = graded ? 'show' : 'do';
    list.forEach(x => {
      const el = body.querySelector(`[data-b="${x.key}"]`);
      mountItem(el, x, { a: answers[x.key], mode, set: (v) => { answers[x.key] = v; saveDraft(); } });
    });

    // 🔊
    const texts = [];
    list.forEach(x => {
      const t = graded ? fullText(x.p.type, x.it) : sayText(x.p.type, x.it);
      if (t) texts.push(t);
      if (!graded && x.p.type === 'sound') texts.push(...x.it.o);
      if (!graded && x.p.type === 'listen') texts.push(x.it.say);
    });
    sheet.parts.forEach(p => p.passage && texts.unshift(...p.passage.match(/[^.!?]+[.!?]+/g).map(s => s.trim())));
    prefetchEn(texts);
    body.querySelectorAll('[data-say]').forEach(b => {
      const x = list.find(z => z.key === b.dataset.say);
      b.onclick = () => (x.p.type === 'odd' ? sayEnSeq(x.it.o, { rate: 0.8 }) : sayEn(sayText(x.p.type, x.it)));
    });
    body.querySelectorAll('[data-full]').forEach(b => {
      const x = list.find(z => z.key === b.dataset.full);
      b.onclick = () => (x.p.type === 'odd' || x.p.type === 'sound' ? sayEnSeq(x.it.o, { rate: 0.8 }) : sayEn(fullText(x.p.type, x.it)));
    });
    body.querySelectorAll('.en3-say-passage').forEach(b => {
      const box = b.closest('.en3-passage');
      const sents = [...box.querySelectorAll('.en3-sent')];
      b.onclick = () => {
        const off = () => sents.forEach(s => s.classList.remove('is-on'));
        sayEnSeq(sents.map(s => s.textContent), { onEach: (k) => { off(); sents[k].classList.add('is-on'); }, onEnd: off });
      };
    });

    function saveDraft() {
      const s = loadStore();
      s[sheet.id] = { ...(s[sheet.id] || {}), draft: answers };
      saveStore(s);
      paintProgress();
    }
    function paintProgress() {
      if (graded) return;
      const done = list.filter(x => isAnswered(x.p.type, x.it, answers[x.key])).length;
      app.querySelector('.tv-progress').textContent = `Đã làm ${done}/${list.length}`;
      const left = list.length - done;
      app.querySelector('.tv-submit').classList.toggle('is-off', left > 0);
      app.querySelector('.tv-foot-msg').textContent = left > 0 ? `Còn ${left} câu chưa làm.` : 'Em làm xong rồi! Xem lại một lượt rồi nộp bài.';
      list.forEach(x => app.querySelector(`#en3q-${x.key}`)?.classList.toggle('is-answered', isAnswered(x.p.type, x.it, answers[x.key])));
    }
    paintProgress();

    if (!graded) {
      body.querySelector('.tv-submit').onclick = () => {
        const first = list.find(x => !isAnswered(x.p.type, x.it, answers[x.key]));
        if (first) {
          const c = app.querySelector(`#en3q-${first.key}`);
          c.scrollIntoView({ behavior: 'smooth', block: 'center' });
          c.classList.remove('is-nudge'); void c.offsetWidth; c.classList.add('is-nudge');
          return;
        }
        submit(sheet, answers);
      };
    } else {
      body.querySelector('.en3-redo').onclick = () => {
        const s = loadStore();
        s[sheet.id] = { ...s[sheet.id], result: null, draft: {} };
        saveStore(s);
        showSheet(sheet);
      };
      body.querySelector('.en3-tolist').onclick = unitBack || showList;
      body.querySelector('.tv-review-go')?.addEventListener('click', () => {
        body.querySelector('.en3-q.is-wrong')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    if (keepScroll) app.scrollTop = y;
  }

  function markRow(rec) {
    const r = rec?.result;
    const lines = r ? (teacherComment(r.score).match(/[^.!?]+[.!?]+/g) || []).map(t => t.trim()) : [];
    const comment = lines.length > 2 ? [lines[0], lines.slice(1).join(' ')] : lines;
    return `
      <section class="tv-mark-row${r ? ' is-graded' : ''}">
        <div class="tv-scorebox">
          <div class="tv-box-label">ĐIỂM</div>
          <div class="tv-score-area">${r ? `<span class="tv-score tv-write" style="--d:0.2s">${fmtScore(r.score)}</span>
            <svg class="tv-ring" viewBox="0 0 120 100" aria-hidden="true"><path d="M95 22 C 70 4, 20 8, 12 42 C 6 72, 40 94, 72 88 C 104 82, 116 50, 100 28 C 94 20, 84 14, 74 12" /></svg>` : ''}</div>
        </div>
        <div class="tv-commentbox">
          <div class="tv-box-label">Nhận xét của thầy cô:</div>
          <div class="tv-comment-lines">${[0, 1].map(i => `<div class="tv-cline">${comment[i] ? `<span class="tv-comment tv-write" style="--d:${1.1 + i * 0.9}s">${esc(comment[i])}</span>` : ''}</div>`).join('')}</div>
          ${r ? `<div class="tv-result-row"><span class="tv-result-sub">Đúng ${r.ok}/${r.total} câu${rec.attempts > 1 ? ` · Lần làm thứ ${rec.attempts}` : ''}</span>
            ${r.ok < r.total ? '<button type="button" class="btn btn-primary tv-review-go">🔎 Xem câu sai</button>' : ''}</div>` : ''}
        </div>
      </section>`;
  }

  function submit(sheet, answers) {
    const g = gradeSheet(sheet, answers);
    let delay = 300;
    sheet.parts.forEach((p, pi) => {
      const key = `${STAR_PREFIX}:${sheet.id}:p${pi + 1}`;
      if (earnedFor(key)) return;
      const q = { stars: PART_STARS[p.type] || 1 };
      const full = p.items.every((_, ii) => g.per[`${pi}-${ii}`]);
      if (full) { setTimeout(() => awardStars(key, q), delay); delay += 900; } else recordWrong(key, q);
    });
    const s = loadStore();
    const prev = s[sheet.id] || {};
    s[sheet.id] = { draft: null, result: { answers, ...g, at: Date.now() }, best: Math.max(prev.best ?? 0, g.score), attempts: (prev.attempts || 0) + 1 };
    saveStore(s);
    showSheet(sheet);
  }
}

// ── Các dạng câu ─────────────────────────────────────────────────────────
function mountItem(el, x, { a, mode, set }) {
  const { it, p } = x;
  const type = p.type;
  const card = el.closest('.en3-q');
  const done = mode !== 'do';
  const right = done && isRight(type, it, a);

  if (type === 'odd' || type === 'sound' || type === 'choose' || type === 'tf' || type === 'meaning') {
    const opts = type === 'tf' ? ['True', 'False'] : it.o;
    const val = (k) => (type === 'tf' ? k === 0 : k);
    const paint = () => {
      el.querySelectorAll('.en3-opt').forEach((b, k) => {
        const v = val(k);
        b.classList.toggle('is-sel', a === v);
        if (done) { b.classList.toggle('is-right', v === it.a && a === v); b.classList.toggle('is-wrong', a === v && v !== it.a); b.classList.toggle('is-key', v === it.a && a !== v); }
      });
      if (type === 'choose' && card.querySelector('.en3-blank')) {
        const bl = card.querySelector('.en3-blank');
        bl.textContent = a == null ? '\u00a0' : it.o[a];
        bl.classList.toggle('is-filled', a != null);
        if (done) bl.classList.add(right ? 'is-right' : 'is-wrong');
      }
    };
    el.innerHTML = `<div class="en3-opts n${opts.length}${type === 'tf' ? ' is-tf' : ''}">${opts.map((o, k) => `<button type="button" class="en3-opt" data-k="${k}" ${done ? 'disabled' : ''}>
        ${type === 'tf' ? `<span class="en3-tf">${k ? '✗' : '✓'}</span>` : `<span class="tvc-letter">${L[k]}</span>`}<span class="en3-opt-t">${esc(o)}${type === 'tf' ? `<small>${k ? 'Sai' : 'Đúng'}</small>` : ''}</span></button>`).join('')}</div>`;
    paint();
    // chạm từ (từ khác loại, âm khác): chọn và nghe từ đó luôn
    const speakWord = type === 'odd' || type === 'sound';
    if (!done) el.querySelectorAll('.en3-opt').forEach(b => { b.onclick = () => { a = val(+b.dataset.k); set(a); paint(); if (speakWord) sayEn(it.o[a]); }; });
    return;
  }

  if (type === 'listen') {
    // nghe và viết: 🔊 / 🐢 to, ô gõ từ; sau khi chấm: chữ em viết và từ đúng
    if (done) {
      el.innerHTML = `<div class="en3-listen-done ${right ? 'is-right' : 'is-wrong'}">${right ? esc(a) : `${normWord(a) ? `<s>${esc(a)}</s> ` : ''}<b>${esc(it.a[0])}</b>`}</div>`;
      return;
    }
    el.innerHTML = `<div class="en3-listen">
      <button type="button" class="en3-play" aria-label="Nghe">🔊</button><button type="button" class="en3-play is-slow" aria-label="Nghe chậm">🐢</button>
      <input type="text" class="en3-in en3-lin" value="${esc(a || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Viết từ em nghe được"></div>`;
    const [fast, slow] = el.querySelectorAll('.en3-play');
    fast.onclick = () => sayEn(it.say);
    slow.onclick = () => sayEnRate(it.say, 0.6);
    const inp = el.querySelector('input');
    inp.oninput = () => { inp.value = inp.value.replace(/[^A-Za-z'’ ]/g, ''); set(inp.value); };
    inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); };
    return;
  }

  if (type === 'write') {
    const bl = card.querySelector('.en3-blank');
    const longest = Math.max(...it.a.map(w => w.length), 6);
    bl.classList.add('is-input');
    if (done) {
      bl.innerHTML = right ? `<span class="is-right">${esc(a)}</span>` : `${normWord(a) ? `<s>${esc(a)}</s> ` : ''}<span class="is-fix">${esc(it.a[0])}</span>`;
      bl.classList.add(right ? 'is-right' : 'is-wrong');
      el.remove();
      return;
    }
    bl.innerHTML = `<input type="text" class="en3-in" value="${esc(a || '')}" style="--w:${longest + 2}ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" aria-label="Viết một từ">`;
    const inp = bl.querySelector('input');
    inp.oninput = () => { inp.value = inp.value.replace(/[^A-Za-z' ]/g, ''); set(inp.value); };
    inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); };
    el.remove();
    return;
  }

  if (type === 'order') {
    let placed = Array.isArray(a) ? [...a] : [];
    const paint = () => {
      const sent = placed.map(i => it.w[i]);
      el.querySelector('.en3-line').innerHTML = placed.length
        ? placed.map((i, k) => `<button type="button" class="en3-tile is-placed${PUNCT.test(it.w[i]) ? ' is-punct' : ''}" data-at="${k}" ${done ? 'disabled' : ''}>${curly(it.w[i])}</button>`).join('')
        : '<span class="en3-line-empty">Chạm vào từng thẻ theo đúng thứ tự</span>';
      el.querySelectorAll('.en3-pool .en3-tile').forEach(b => b.classList.toggle('is-used', placed.includes(+b.dataset.i)));
      if (done) el.querySelector('.en3-line').classList.add(right ? 'is-right' : 'is-wrong');
      return sent;
    };
    el.innerHTML = `<div class="en3-line"></div>
      ${done ? '' : `<div class="en3-pool">${it.w.map((w, i) => `<button type="button" class="en3-tile${PUNCT.test(w) ? ' is-punct' : ''}" data-i="${i}">${curly(w)}</button>`).join('')}</div>`}`;
    paint();
    if (done) return;
    el.querySelector('.en3-pool').onclick = (e) => {
      const b = e.target.closest('.en3-tile');
      if (!b || b.classList.contains('is-used')) return;
      placed.push(+b.dataset.i);
      set([...placed]);
      paint();
      el.querySelector('.en3-line .en3-tile:last-child')?.classList.add('is-pop');
    };
    el.querySelector('.en3-line').onclick = (e) => {
      const b = e.target.closest('.en3-tile');
      if (!b) return;
      placed.splice(+b.dataset.at, 1);
      set(placed.length ? [...placed] : null);
      paint();
    };
  }
}
