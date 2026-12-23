/**
 * ⚙️ Ôn tập Công nghệ 3: đề cương cuối kì 1 (Kết nối tri thức). Dữ liệu: src/data/congNghe3Review.js.
 * Ba màn: danh sách (📚 kiến thức 6 bài · ✏️ các phần của đề cương) · kiến thức một bài (chạm bộ phận quạt, đèn học) · làm đề.
 * Làm đề như Đề cương Tiếng Anh 3: không gợi ý, làm hết mới Nộp bài, chấm một lần. Câu nhiều ý chấm theo từng ý
 * (đúng 3/4 ý được 3/4 câu). Câu sai hiện đáp án đúng, lời giải thích và nút xem lại bài học; câu tự luận có bài mẫu.
 * Lưu: 'cn3r-v1' (scopedKey, đồng bộ đám mây). Sao: 'cn3:<phần>' khi cả phần đúng hết.
 */

import { LESSONS, SHEETS, FAN_PARTS, LAMP_PARTS } from '../data/congNghe3Review.js';
import { cnPic, FAN_BOX, LAMP_BOX } from './congNghe3Review/pics.js';
import { mountLab } from './congNghe3Review/labs.js';
import { scopedKey } from '../engine/auth.js';
import { awardStars, recordWrong, earnedFor } from '../engine/stars.js';
import '../styles/tv3.css';
import '../styles/en3.css';
import '../styles/cn3.css';

const STORE = 'cn3r-v1';
const SHEET_STARS = { 'trac-nghiem': 2, 'thuc-hanh': 3, 'tu-luan': 2, 'toan-bo': 5 };
const L = 'ABCD';
const RIGHT_KEYS = 'abcdeg'; // cột B trong đề đánh a, b, c, d, e, g
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = (h) => String(h).replace(/<[^>]*>/g, '');
const fmtScore = (s) => String(s).replace('.', ',');
const RING = '<svg viewBox="0 0 120 100" preserveAspectRatio="none" aria-hidden="true"><path d="M95 22 C 70 4, 20 8, 12 42 C 6 72, 40 94, 72 88 C 104 82, 116 50, 100 28 C 94 20, 84 14, 74 12" /></svg>';

/** Trộn cố định theo số câu (mỗi lần mở đề thứ tự như nhau, không trùng thứ tự đúng). */
function perm(n, seed) {
  const idx = [...Array(n).keys()];
  let s = seed * 9301 + 49297;
  for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}

function loadStore() {
  try { return JSON.parse(localStorage.getItem(scopedKey(STORE))) || {}; } catch { return {}; }
}
function saveStore(s) {
  try { localStorage.setItem(scopedKey(STORE), JSON.stringify(s)); } catch { /* đầy bộ nhớ */ }
  window.dispatchEvent(new CustomEvent('tth:data-changed'));
}

function itemsOf(sheet) {
  const out = [];
  sheet.parts.forEach((p, pi) => p.items.forEach((it, ii) => out.push({ it, pi, key: `${pi}-${ii}` })));
  return out;
}

// ── Chấm: mỗi câu được từ 0 đến 1 ──────────────────────────────────────
const nOf = (it) => (it.type === 'ds' || it.type === 'check' ? it.rows.length : it.type === 'label' ? it.spots.length : it.type === 'match' ? it.left.length
  : it.type === 'order' ? it.steps.length : it.type === 'fill' ? it.a.length : 1);
function isAnswered(it, a) {
  if (a == null) return false;
  if (it.type === 'choose') return true;
  if (it.type === 'reason') return a.f != null && a.r != null;
  if (it.type === 'check') return it.need ? a.filter(Boolean).length === it.need : a.some(Boolean);
  if (it.type === 'order') return a.length === it.steps.length;
  return Array.isArray(a) && Array.from({ length: nOf(it) }, (_, i) => a[i]).every(v => v != null);
}
/** Từng ý đúng hay sai (mảng boolean). */
function marks(it, a) {
  a = a ?? (it.type === 'choose' || it.type === 'reason' ? null : []);
  switch (it.type) {
    case 'choose': return [[].concat(it.a).includes(a)];
    case 'ds': case 'check':
      if (it.need) return it.rows.map((r, i) => (r.a ? !!a[i] : null)).filter(x => x !== null);
      return it.rows.map((r, i) => (it.type === 'ds' ? a[i] === r.a : !!a[i] === r.a));
    case 'label': return it.spots.map((_, s) => a[s] === s);
    case 'match': return it.left.map((_, i) => a[i] === it.a[i]);
    case 'order': return it.steps.map((_, k) => a[k] === k);
    case 'fill': return it.a.map((w, i) => a[i] === w);
    case 'reason': {
      if (!a) return [false, false];
      const fanOk = a.f != null && it.reasons.some(r => r.fan === a.f);
      return [fanOk, fanOk && it.reasons[a.r]?.fan === a.f];
    }
    default: return [false];
  }
}
const fracOf = (it, a) => { const m = marks(it, a); return m.filter(Boolean).length / m.length; };
export function gradeSheet(sheet, answers) {
  const per = {};
  let sum = 0, full = 0;
  const list = itemsOf(sheet);
  for (const x of list) { per[x.key] = fracOf(x.it, answers[x.key]); sum += per[x.key]; if (per[x.key] === 1) full++; }
  return { ok: full, total: list.length, score: Math.round((20 * sum) / list.length) / 2, per };
}
function teacherComment(score) {
  if (score >= 10) return 'Xuất sắc! Em làm đúng hết.';
  if (score >= 9) return 'Giỏi lắm! Em xem lại ý còn sai cho thật nhớ.';
  if (score >= 7) return 'Khá tốt! Em đọc lời giải thích ở các câu sai.';
  if (score >= 5) return 'Em cần ôn thêm. Đọc lại bài học rồi làm lại.';
  return 'Em ôn lại kiến thức từng bài rồi làm lại đề.';
}
function answerText(it) {
  switch (it.type) {
    case 'choose': { const k = [].concat(it.a)[0]; return `${L[k]}${it.o[k] ? `. ${it.o[k]}` : ''}`; }
    case 'ds': return it.rows.map((r, i) => `${'abcd'[i]}) ${r.a ? 'Đ' : 'S'}`).join(', ');
    case 'match': return it.a.map((j, i) => `${i + 1} → ${RIGHT_KEYS[j]}`).join(', ');
    case 'order': return it.steps.map((s, k) => `${k + 1}. ${s}`).join(' · ');
    case 'check': return it.rows.filter(r => r.a).map(r => r.t.replace(/\.$/, '')).join('; ');
    case 'fill': return it.a.join(', ');
    default: return '';
  }
}

function loadHandFont() {
  if (document.getElementById('ws-font')) return;
  const link = document.createElement('link');
  link.id = 'ws-font';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&display=swap';
  document.head.appendChild(link);
}

export function render(app, onBack, ctx = {}) {
  app.setAttribute('data-no-i18n', '');
  loadHandFont();
  let disposeLab = null;
  function stopLab() { disposeLab?.(); disposeLab = null; }
  // open: 'bai-3' | 'trac-nghiem' … (scripts/games-preview.html?book=congNghe3Review.js&open=thuc-hanh)
  const open = typeof ctx.open === 'string' ? ctx.open : null;
  if (open && /^bai-\d$/.test(open)) showLesson(LESSONS[+open.slice(4) - 1] || LESSONS[0]);
  else if (open && SHEETS.find(s => s.id === open)) showSheet(SHEETS.find(s => s.id === open));
  else showList();
  return stopLab;

  function frame({ back, backLabel, title, right = '', cls = '' }, bodyHtml) {
    stopLab();
    app.innerHTML = `
      <div class="tv-page en3 cn3 ${cls}">
        <div class="tv-top">
          <button type="button" class="btn btn-ghost tv-back">${backLabel}</button>
          <h1 class="tv-title">${title}</h1>
          <div class="tv-top-right">${right}</div>
        </div>
        <div class="tv-body">${bodyHtml}</div>
      </div>`;
    app.querySelector('.tv-back').onclick = () => { stopLab(); back(); };
    app.scrollTop = 0;
    return app.querySelector('.tv-body');
  }

  // ── 1. Danh sách ────────────────────────────────────────────────────────
  function showList() {
    const store = loadStore();
    const body = frame({ back: onBack, backLabel: '← Trang chủ', title: '⚙️ Ôn tập Công nghệ 3', cls: 'tv-list-page' }, `
      <p class="tv-lead">Đề cương cuối học kì I, sách Kết nối tri thức. Ôn kiến thức từng bài rồi làm đề: làm hết các câu mới nộp bài, câu nào sai có lời giải thích.</p>
      <h2 class="en3-h">📚 Kiến thức từng bài</h2>
      <div class="cn3-lessons">${LESSONS.map(l => `<button type="button" class="cn3-lesson" data-b="${l.n}" style="--c:${l.color}">
        <span class="cn3-lesson-ic">${l.icon}</span><span><b>Bài ${l.n}</b><span>${esc(l.title)}</span></span></button>`).join('')}</div>
      <h2 class="en3-h">✏️ Làm đề cương</h2>
      <div class="tv-weeks en3-sheets">${SHEETS.map(s => {
        const rec = store[s.id];
        const done = rec?.result;
        const mark = done ? done.score : rec?.best;
        const started = rec?.draft && Object.keys(rec.draft).length;
        const count = itemsOf(s).length;
        const st = done ? `Đã chấm · đúng trọn ${done.ok}/${done.total} câu` : mark != null ? (started ? 'Đang làm lại' : 'Làm lại') : started ? 'Đang làm' : `${count} câu`;
        return `<button type="button" class="tv-week${done ? ' is-done' : started ? ' is-started' : ''}${s.id === 'toan-bo' ? ' cn3-full' : ''}" data-id="${s.id}" style="--c:${s.color}">
          <span class="tv-week-head"><span class="tv-week-n">${s.icon} ${esc(s.title)}</span>
            ${mark != null ? `<span class="tv-week-mark${done ? '' : ' is-old'}" aria-label="Điểm ${fmtScore(mark)}">${fmtScore(mark)}${RING}</span>` : ''}</span>
          <span class="tv-week-topic">${esc(s.desc)}</span>
          <span class="tv-week-st">${st}</span>
        </button>`;
      }).join('')}</div>`);
    body.querySelectorAll('.cn3-lesson').forEach(b => { b.onclick = () => showLesson(LESSONS[+b.dataset.b - 1]); });
    body.querySelectorAll('.tv-week').forEach(b => { b.onclick = () => showSheet(SHEETS.find(s => s.id === b.dataset.id)); });
  }

  // ── 2. Kiến thức một bài ───────────────────────────────────────────────
  function showLesson(l, back = showList) {
    const i = LESSONS.indexOf(l);
    const parts = l.lab === 'fan' ? FAN_PARTS : l.lab === 'lamp' ? LAMP_PARTS : null;
    const body = frame({ back, backLabel: back === showList ? '← Đề cương' : '← Về bài làm', title: `${l.icon} Bài ${l.n}. ${esc(l.title)}`, cls: 'cn3-lesson-page' }, `
      ${l.lab ? '<section class="tv-card cn3-lab-card"><div class="cn3-lab-host"></div></section>' : ''}
      <section class="tv-card cn3-points">${l.points.map(([h, t]) => `<div class="cn3-point"><b>${h}</b><p>${t}</p></div>`).join('')}</section>
      ${l.pics ? `<section class="cn3-pics">${l.pics.map(p => `<div class="tv-card cn3-pic">${cnPic(p)}</div>`).join('')}</section>` : ''}
      ${back === showList ? `<div class="tv-review-nav">
        <button type="button" class="btn cn3-prev" ${i <= 0 ? 'disabled' : ''}>← Bài ${i}</button>
        ${i < LESSONS.length - 1 ? `<button type="button" class="btn btn-primary cn3-next">Bài ${i + 2} →</button>` : '<button type="button" class="btn btn-primary cn3-done">Làm đề ✏️</button>'}
      </div>` : ''}`);
    if (l.lab) disposeLab = mountLab(body.querySelector('.cn3-lab-host'), l.lab, { parts });
    body.querySelector('.cn3-prev')?.addEventListener('click', () => showLesson(LESSONS[i - 1]));
    body.querySelector('.cn3-next')?.addEventListener('click', () => showLesson(LESSONS[i + 1]));
    body.querySelector('.cn3-done')?.addEventListener('click', showList);
  }

  // ── 3. Làm đề / xem bài đã chấm ──────────────────────────────────────────
  function showSheet(sheet, { scrollTo } = {}) {
    const rec = loadStore()[sheet.id] || {};
    const graded = !!rec.result;
    const answers = graded ? rec.result.answers : { ...(rec.draft || {}) };
    const per = graded ? rec.result.per : null;
    const list = itemsOf(sheet);

    const body = frame({ back: showList, backLabel: '← Đề cương', title: `${sheet.icon} ${esc(sheet.title)}`,
      right: graded ? '' : '<span class="tv-progress"></span>', cls: graded ? 'is-graded' : '' }, `
      ${markRow(graded ? rec : null)}
      ${sheet.parts.map((p, pi) => `
        <section class="tv-part en3-part">
          <div class="tv-part-h">${esc(p.title)}</div>
          <div class="cn3-grid">${list.filter(x => x.pi === pi).map(x => card(x)).join('')}</div>
        </section>`).join('')}
      <div class="tv-foot">${graded
        ? '<button type="button" class="btn btn-primary cn3-redo">🔄 Làm lại phần này</button><button type="button" class="btn cn3-tolist">Phần khác</button>'
        : '<p class="tv-foot-msg"></p><button type="button" class="btn btn-primary tv-submit">📮 Nộp bài</button>'}</div>`);

    function card(x) {
      const { it } = x;
      const f = per?.[x.key];
      const m = graded ? marks(it, answers[x.key]) : null;
      const st = graded ? `<span class="tv-q-st ${f === 1 ? 'is-ok' : 'is-no'}">${f === 1 ? '✓ Đúng' : m.length > 1 && f > 0 ? `Đúng ${m.filter(Boolean).length}/${m.length} ý` : '✗ Sai'}</span>` : '';
      const key = graded && f < 1 ? answerText(it) : '';
      return `<div class="tv-card tv-q en3-q cn3-q is-${it.type}${graded ? (f === 1 ? ' is-right' : ' is-wrong') : ''}" id="cn3q-${x.key}">
        <div class="tv-q-h"><b class="tv-q-n">Câu ${it.n}.</b> <span class="en3-q-text">${it.q}</span>${st}</div>
        ${it.pic && it.type === 'choose' ? `<div class="cn3-qpic">${cnPic(it.pic)}</div>` : ''}
        <div class="cn3-body" data-b="${x.key}"></div>
        ${graded && f < 1 ? `<div class="en3-why">${key ? `<div class="en3-key">Đáp án đúng: <b>${esc(key)}</b></div>` : ''}
          <p>💡 ${it.why}</p><button type="button" class="cn3-relearn" data-bai="${it.bai}">📚 Xem lại Bài ${it.bai}</button></div>` : ''}
        ${graded && it.model ? `<div class="cn3-model"><b>📝 Bài mẫu</b>${it.model.split('\n').map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
      </div>`;
    }

    list.forEach(x => {
      const el = body.querySelector(`[data-b="${x.key}"]`);
      mountItem(el, x.it, { a: answers[x.key], done: graded, set: (v) => { answers[x.key] = v; saveDraft(); } });
    });

    function saveDraft() {
      const s = loadStore();
      s[sheet.id] = { ...(s[sheet.id] || {}), draft: answers };
      saveStore(s);
      paintProgress();
    }
    function paintProgress() {
      if (graded) return;
      const done = list.filter(x => isAnswered(x.it, answers[x.key])).length;
      app.querySelector('.tv-progress').textContent = `Đã làm ${done}/${list.length}`;
      const left = list.length - done;
      app.querySelector('.tv-submit').classList.toggle('is-off', left > 0);
      app.querySelector('.tv-foot-msg').textContent = left > 0 ? `Còn ${left} câu chưa làm xong.` : 'Em làm xong rồi! Xem lại một lượt rồi nộp bài.';
      list.forEach(x => app.querySelector(`#cn3q-${x.key}`)?.classList.toggle('is-answered', isAnswered(x.it, answers[x.key])));
    }
    paintProgress();

    if (!graded) {
      body.querySelector('.tv-submit').onclick = () => {
        const first = list.find(x => !isAnswered(x.it, answers[x.key]));
        if (first) {
          const c = app.querySelector(`#cn3q-${first.key}`);
          c.scrollIntoView({ behavior: 'smooth', block: 'center' });
          c.classList.remove('is-nudge'); void c.offsetWidth; c.classList.add('is-nudge');
          return;
        }
        submit(sheet, answers);
      };
    } else {
      body.querySelector('.cn3-redo').onclick = () => {
        const s = loadStore();
        s[sheet.id] = { ...s[sheet.id], result: null, draft: {} };
        saveStore(s);
        showSheet(sheet);
      };
      body.querySelector('.cn3-tolist').onclick = showList;
      body.querySelector('.tv-review-go')?.addEventListener('click', () => body.querySelector('.cn3-q.is-wrong')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      body.querySelectorAll('.cn3-relearn').forEach(b => {
        b.onclick = () => {
          const id = b.closest('.cn3-q').id;
          showLesson(LESSONS[+b.dataset.bai - 1], () => showSheet(sheet, { scrollTo: id }));
        };
      });
    }
    if (scrollTo) app.querySelector(`#${scrollTo}`)?.scrollIntoView({ block: 'center' });
  }

  function markRow(rec) {
    const r = rec?.result;
    const lines = r ? (teacherComment(r.score).match(/[^.!?]+[.!?]+/g) || []).map(t => t.trim()) : [];
    return `
      <section class="tv-mark-row${r ? ' is-graded' : ''}">
        <div class="tv-scorebox">
          <div class="tv-box-label">ĐIỂM</div>
          <div class="tv-score-area">${r ? `<span class="tv-score tv-write" style="--d:0.2s">${fmtScore(r.score)}</span>
            <svg class="tv-ring" viewBox="0 0 120 100" aria-hidden="true"><path d="M95 22 C 70 4, 20 8, 12 42 C 6 72, 40 94, 72 88 C 104 82, 116 50, 100 28 C 94 20, 84 14, 74 12" /></svg>` : ''}</div>
        </div>
        <div class="tv-commentbox">
          <div class="tv-box-label">Nhận xét của thầy cô:</div>
          <div class="tv-comment-lines">${[0, 1].map(i => `<div class="tv-cline">${lines[i] ? `<span class="tv-comment tv-write" style="--d:${1.1 + i * 0.9}s">${esc(lines[i])}</span>` : ''}</div>`).join('')}</div>
          ${r ? `<div class="tv-result-row"><span class="tv-result-sub">Đúng trọn ${r.ok}/${r.total} câu${rec.attempts > 1 ? ` · Lần làm thứ ${rec.attempts}` : ''}</span>
            ${r.ok < r.total ? '<button type="button" class="btn btn-primary tv-review-go">🔎 Xem câu sai</button>' : ''}</div>` : ''}
        </div>
      </section>`;
  }

  function submit(sheet, answers) {
    const g = gradeSheet(sheet, answers);
    const key = `cn3:${sheet.id}`;
    const q = { stars: SHEET_STARS[sheet.id] || 1 };
    if (!earnedFor(key)) { if (g.ok === g.total) setTimeout(() => awardStars(key, q), 300); else recordWrong(key, q); }
    const s = loadStore();
    const prev = s[sheet.id] || {};
    s[sheet.id] = { draft: null, result: { answers, ...g, at: Date.now() }, best: Math.max(prev.best ?? 0, g.score), attempts: (prev.attempts || 0) + 1 };
    saveStore(s);
    showSheet(sheet);
  }
}

const pos = (p, box) => `left:${(100 * p.x) / box[0]}%;top:${(100 * p.y) / box[1]}%`;
const figure = (pic, box, dots) => `<div class="cn3-fig" style="aspect-ratio:${box[0]}/${box[1]}">${cnPic(pic)}${dots}</div>`;

// ── Các dạng câu ─────────────────────────────────────────────────────────
function mountItem(el, it, { a, done, set }) {
  const res = done ? marks(it, a) : null;
  const dis = done ? 'disabled' : '';

  if (it.type === 'choose') {
    const ok = [].concat(it.a);
    const pics = !!it.opics;
    el.innerHTML = `<div class="en3-opts n${it.o.length}${pics ? ' cn3-picopts' : ''}">${it.o.map((o, k) => `<button type="button" class="en3-opt" data-k="${k}" ${dis}>
      <span class="tvc-letter">${L[k]}</span>${pics ? `<span class="cn3-optpic">${cnPic(it.opics[k])}</span>` : `<span class="en3-opt-t">${esc(o)}</span>`}</button>`).join('')}</div>`;
    const paint = () => el.querySelectorAll('.en3-opt').forEach((b, k) => {
      b.classList.toggle('is-sel', a === k);
      if (done) { b.classList.toggle('is-right', a === k && ok.includes(k)); b.classList.toggle('is-wrong', a === k && !ok.includes(k)); b.classList.toggle('is-key', k === ok[0] && a !== k); }
    });
    paint();
    if (!done) el.querySelectorAll('.en3-opt').forEach(b => { b.onclick = () => { a = +b.dataset.k; set(a); paint(); }; });
    return;
  }

  if (it.type === 'ds') {
    let v = Array.isArray(a) ? [...a] : [];
    el.innerHTML = `<div class="cn3-ds">${it.rows.map((r, i) => `<div class="cn3-ds-row" data-i="${i}">
      <span class="cn3-ds-t"><b>${'abcd'[i]})</b> ${esc(r.t)}</span>
      <span class="cn3-ds-btns"><button type="button" class="cn3-ds-b" data-v="1" ${dis}>Đ</button><button type="button" class="cn3-ds-b" data-v="0" ${dis}>S</button></span></div>`).join('')}</div>`;
    const paint = () => el.querySelectorAll('.cn3-ds-row').forEach((row, i) => {
      row.querySelectorAll('.cn3-ds-b').forEach(b => {
        const val = b.dataset.v === '1';
        b.classList.toggle('is-sel', v[i] === val);
        if (done) { b.classList.toggle('is-right', v[i] === val && res[i]); b.classList.toggle('is-wrong', v[i] === val && !res[i]); b.classList.toggle('is-key', val === it.rows[i].a && v[i] !== val); }
      });
    });
    paint();
    if (!done) el.querySelectorAll('.cn3-ds-b').forEach(b => { b.onclick = () => { v[+b.closest('.cn3-ds-row').dataset.i] = b.dataset.v === '1'; set([...v]); paint(); }; });
    return;
  }

  if (it.type === 'label') {
    // chạm tên (thẻ số) rồi chạm chấm trên hình; chấm mang số của thẻ
    const order = perm(it.spots.length, it.n);
    const numOf = (nameIdx) => order.indexOf(nameIdx) + 1;
    let v = Array.isArray(a) ? [...a] : [];
    let sel = null;
    el.innerHTML = `<div class="cn3-label">
      ${figure(it.pic, FAN_BOX, it.spots.map((p, s) => `<button type="button" class="cn3-dot is-num" data-s="${s}" style="${pos(p, FAN_BOX)}" ${dis}><span></span></button>`).join(''))}
      <div class="cn3-chips">${order.map((ni, k) => `<button type="button" class="cn3-chip" data-n="${ni}" ${dis}><i>${k + 1}</i>${esc(it.spots[ni].name)}</button>`).join('')}</div></div>`;
    const paint = () => {
      el.querySelectorAll('.cn3-dot').forEach(d => {
        const s = +d.dataset.s;
        d.querySelector('span').textContent = v[s] != null ? numOf(v[s]) : '';
        d.classList.toggle('is-set', v[s] != null);
        if (done) { d.classList.toggle('is-right', res[s]); d.classList.toggle('is-wrong', !res[s]); if (!res[s]) d.querySelector('span').textContent = numOf(s); }
      });
      el.querySelectorAll('.cn3-chip').forEach(c => { const ni = +c.dataset.n; c.classList.toggle('is-sel', sel === ni); c.classList.toggle('is-used', v.includes(ni)); });
      el.querySelector('.cn3-label').classList.toggle('is-picking', sel != null);
    };
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-chip').forEach(c => { c.onclick = () => { const ni = +c.dataset.n; sel = sel === ni ? null : ni; paint(); }; });
    el.querySelectorAll('.cn3-dot').forEach(d => {
      d.onclick = () => {
        const s = +d.dataset.s;
        if (sel == null) { if (v[s] != null) { sel = v[s]; v[s] = null; set([...v]); } paint(); return; }
        const was = v.indexOf(sel);
        if (was >= 0) v[was] = null;
        v[s] = sel;
        sel = null;
        set([...v]);
        paint();
        d.classList.remove('is-pop'); void d.offsetWidth; d.classList.add('is-pop');
      };
    });
    return;
  }

  if (it.type === 'match') {
    const order = perm(it.right.length, it.n);
    let v = Array.isArray(a) ? [...a] : [];
    let sel = null;
    el.innerHTML = `${it.pic ? `<div class="cn3-match-pic">${figure(it.pic, LAMP_BOX, '')}</div>` : ''}<div class="cn3-match">
      <div class="cn3-col"><div class="cn3-col-h">Tên bộ phận chính</div>${it.left.map((t, i) => `<button type="button" class="cn3-mL" data-i="${i}" ${dis}><i>${i + 1}</i><span>${esc(t)}</span><em></em></button>`).join('')}</div>
      <div class="cn3-col"><div class="cn3-col-h">Chức năng</div>${order.map((j, r) => `<button type="button" class="cn3-mR" data-j="${j}" ${dis}><i>${RIGHT_KEYS[r]}</i><span>${esc(it.right[j])}</span><em></em></button>`).join('')}</div></div>`;
    const letter = (j) => RIGHT_KEYS[order.indexOf(j)];
    const paint = () => {
      el.querySelectorAll('.cn3-mL').forEach(b => {
        const i = +b.dataset.i;
        b.classList.toggle('is-sel', sel === i);
        b.classList.toggle('is-set', v[i] != null);
        b.style.setProperty('--pc', `var(--p${i})`);
        b.querySelector('em').textContent = v[i] != null ? `→ ${letter(v[i])}` : '';
        if (done) { b.classList.toggle('is-right', res[i]); b.classList.toggle('is-wrong', !res[i]); if (!res[i]) b.querySelector('em').innerHTML = `${v[i] != null ? `<s>${letter(v[i])}</s> ` : ''}→ ${letter(it.a[i])}`; }
      });
      el.querySelectorAll('.cn3-mR').forEach(b => {
        const i = v.indexOf(+b.dataset.j);
        b.classList.toggle('is-set', i >= 0);
        b.style.setProperty('--pc', i >= 0 ? `var(--p${i})` : '');
        b.querySelector('em').textContent = i >= 0 ? i + 1 : '';
      });
      el.querySelector('.cn3-match').classList.toggle('is-picking', sel != null);
    };
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-mL').forEach(b => { b.onclick = () => { const i = +b.dataset.i; sel = sel === i ? null : i; paint(); }; });
    el.querySelectorAll('.cn3-mR').forEach(b => {
      b.onclick = () => {
        const j = +b.dataset.j;
        const had = v.indexOf(j);
        if (sel == null) { if (had >= 0) { v[had] = null; set([...v]); paint(); } return; }
        if (had >= 0) v[had] = null;
        v[sel] = j;
        sel = null;
        set([...v]);
        paint();
      };
    });
    return;
  }

  if (it.type === 'order') {
    const cards = [...it.steps, ...(it.extra || [])];
    const show = perm(cards.length, it.n + 7);
    let v = Array.isArray(a) ? [...a] : [];
    el.innerHTML = `<div class="cn3-order${cards.length > 4 ? ' is-many' : ''}">${show.map(c => `<button type="button" class="cn3-step" data-c="${c}" ${dis}><i></i><span>${esc(cards[c])}</span></button>`).join('')}</div>`;
    const paint = () => el.querySelectorAll('.cn3-step').forEach(b => {
      const c = +b.dataset.c;
      const k = v.indexOf(c);
      b.classList.toggle('is-set', k >= 0);
      b.querySelector('i').textContent = k >= 0 ? k + 1 : '';
      if (done) {
        const want = c < it.steps.length ? c : -1;
        b.classList.toggle('is-right', k >= 0 && k === want);
        b.classList.toggle('is-wrong', (k >= 0 && k !== want) || (k < 0 && want >= 0));
        if (k !== want) b.querySelector('i').innerHTML = want >= 0 ? `${k >= 0 ? `<s>${k + 1}</s>` : ''}${want + 1}` : `<s>${k + 1}</s>`;
      }
    });
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-step').forEach(b => {
      b.onclick = () => {
        const c = +b.dataset.c;
        const k = v.indexOf(c);
        if (k >= 0) v.splice(k, 1); else if (v.length < it.steps.length) v.push(c);
        else { b.classList.remove('is-nudge'); void b.offsetWidth; b.classList.add('is-nudge'); return; }
        set([...v]);
        paint();
      };
    });
    return;
  }

  if (it.type === 'check') {
    let v = Array.isArray(a) ? [...a] : [];
    const row = (r, i) => `<button type="button" class="cn3-ck" data-i="${i}" ${dis}>${r.at ? `<small>${r.at}</small>` : ''}<span>${esc(r.t)}</span><b class="cn3-box"></b></button>`;
    el.innerHTML = it.layout === 'tv'
      ? `<div class="cn3-need"></div><div class="cn3-tvs">${it.groups.map(g => `<div class="cn3-tv"><div class="cn3-tv-ch">${g.ch}<small>Hôm nay</small></div>
          <div class="cn3-tv-list">${g.rows.map(i => row(it.rows[i], i)).join('')}</div></div>`).join('')}</div>`
      : `<div class="cn3-ck-head"><span>Việc làm</span><span>${esc(it.head || 'Chọn')}</span></div><div class="cn3-cks">${it.rows.map(row).join('')}</div>`;
    const paint = () => {
      el.querySelectorAll('.cn3-ck').forEach(b => {
        const i = +b.dataset.i;
        b.classList.toggle('is-sel', !!v[i]);
        b.querySelector('.cn3-box').textContent = v[i] ? 'X' : '';
        if (done) {
          const good = !!v[i] === it.rows[i].a;
          b.classList.toggle('is-right', !!v[i] && good);
          b.classList.toggle('is-wrong', !good);
          b.classList.toggle('is-key', !v[i] && it.rows[i].a);
        }
      });
      const need = el.querySelector('.cn3-need');
      if (need) need.innerHTML = `Đã chọn <b>${v.filter(Boolean).length}/${it.need}</b> chương trình`;
    };
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-ck').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        if (!v[i] && it.need && v.filter(Boolean).length >= it.need) {
          const n = el.querySelector('.cn3-need');
          n.classList.remove('is-nudge'); void n.offsetWidth; n.classList.add('is-nudge');
          return;
        }
        v[i] = !v[i];
        set([...v]);
        paint();
      };
    });
    return;
  }

  if (it.type === 'fill') {
    let v = Array.isArray(a) ? [...a] : [];
    let sel = null;
    const longest = Math.max(...it.words.map(w => w.length));
    const text = esc(it.text).split('\n').map(line => `<p>${line.replace(/\{(\d)\}/g, (_, k) => `<button type="button" class="cn3-blank" data-k="${k}" style="--w:${longest + 1}ch" ${dis}></button>`)}</p>`).join('');
    el.innerHTML = `<div class="cn3-fill">${text}</div>${done ? '' : `<div class="cn3-bank">${it.words.map(w => `<button type="button" class="cn3-word">${esc(w)}</button>`).join('')}</div>`}`;
    const paint = () => {
      el.querySelectorAll('.cn3-blank').forEach(b => {
        const k = +b.dataset.k;
        b.textContent = v[k] || '';
        b.classList.toggle('is-filled', !!v[k]);
        b.classList.toggle('is-sel', sel === k);
        if (done) { b.classList.toggle('is-right', res[k]); b.classList.toggle('is-wrong', !res[k]); if (!res[k]) b.innerHTML = `${v[k] ? `<s>${esc(v[k])}</s> ` : ''}${esc(it.a[k])}`; }
      });
      el.querySelectorAll('.cn3-word').forEach(w => w.classList.toggle('is-used', v.includes(w.textContent)));
    };
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-blank').forEach(b => {
      b.onclick = () => {
        const k = +b.dataset.k;
        if (v[k]) { v[k] = null; set([...v]); sel = k; } else sel = sel === k ? null : k;
        paint();
      };
    });
    el.querySelectorAll('.cn3-word').forEach(w => {
      w.onclick = () => {
        if (w.classList.contains('is-used')) return;
        const n = it.a.length;
        const k = sel != null ? sel : Array.from({ length: n }, (_, i) => i).find(i => !v[i]);
        if (k == null) return;
        v[k] = w.textContent;
        sel = null;
        set([...v]);
        paint();
      };
    });
    return;
  }

  if (it.type === 'reason') {
    let v = a ? { ...a } : { f: null, r: null };
    el.innerHTML = `<div class="en3-opts n3 cn3-picopts cn3-fans">${it.opics.map((p, k) => `<button type="button" class="en3-opt cn3-fan" data-f="${k}" ${dis}>
        <span class="tvc-letter">${k + 1}</span><span class="cn3-optpic">${cnPic(p)}</span></button>`).join('')}</div>
      <div class="cn3-why-h">Vì sao em chọn chiếc quạt đó?</div>
      <div class="cn3-reasons">${it.reasons.map((r, k) => `<button type="button" class="en3-opt cn3-reason" data-r="${k}" ${dis}><span class="en3-opt-t">${esc(r.t)}</span></button>`).join('')}</div>`;
    const paint = () => {
      el.querySelectorAll('.cn3-fan').forEach(b => {
        const k = +b.dataset.f;
        b.classList.toggle('is-sel', v.f === k);
        if (done) { b.classList.toggle('is-right', v.f === k && res[0]); b.classList.toggle('is-wrong', v.f === k && !res[0]); }
      });
      el.querySelectorAll('.cn3-reason').forEach(b => {
        const k = +b.dataset.r;
        b.classList.toggle('is-sel', v.r === k);
        if (done) { b.classList.toggle('is-right', v.r === k && res[1]); b.classList.toggle('is-wrong', v.r === k && !res[1]); }
      });
    };
    paint();
    if (done) return;
    el.querySelectorAll('.cn3-fan').forEach(b => { b.onclick = () => { v.f = +b.dataset.f; set({ ...v }); paint(); }; });
    el.querySelectorAll('.cn3-reason').forEach(b => { b.onclick = () => { v.r = +b.dataset.r; set({ ...v }); paint(); }; });
  }
}
