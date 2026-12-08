/**
 * 📝 Dịch đoạn: bước cuối của một bài Ngữ pháp tiếng Anh (src/games/enGrammar.js). Dữ liệu src/data/enGrammar/paragraphs.js.
 * Bé đọc đoạn tiếng Việt (~50 từ, chỉ dùng ngữ pháp tới bài đang học), gõ cả đoạn tiếng Anh rồi bấm 📨 Nộp bài.
 * Cô DeepSeek chấm (requestParagraphCheck → api/writing/review.js mode 'engpara', kèm danh sách cấu trúc đã học):
 *   - chỗ sai được tô ngay trên bài (lớp tô nằm dưới ô gõ, bé vẫn sửa trực tiếp), danh sách bên dưới có số, lời giải thích
 *     tiếng Việt không lộ đáp án; bấm 💡 mới thấy cách sửa; sửa chỗ nào thì chỗ đó thành "✓ Đã sửa";
 *   - câu bị bỏ sót hiện thành "➕ Còn thiếu: …";
 *   - không còn lỗi: 🎉 lời khen + bài mẫu (chạm để nghe), nút Xong.
 * Bài nháp, lần chấm gần nhất, số lần nộp lưu theo bài (h.onSave → engram-v1, đồng bộ cloudSync).
 * Bố cục vùng cố định từ đầu: bảng đề / bảng bài làm (ô gõ + vùng lời cô cao cố định) / thanh dưới.
 */
import { requestParagraphCheck } from '../../engine/writing.js';
import { paraWords } from '../../data/enGrammar/paragraphs.js';

const MIN_WORDS = 8;
const AI_ERR = {
  auth: 'Em cần đăng nhập để cô chấm bài.',
  limit: 'Hôm nay cô chấm nhiều quá rồi, mai em nộp lại.',
  net: 'Mạng đang yếu nên cô chưa nhận được bài.',
  'too-long': 'Bài dài quá, em xem lại đoạn văn.',
};
const KIND = { grammar: 'Ngữ pháp', spelling: 'Chính tả', word: 'Dùng từ', missing: 'Còn thiếu' };
const countWords = (s) => (String(s || '').trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

/**
 * @param view  vùng .eg-view
 * @param u     bài (u.en, u.rule, u.vi)
 * @param P     PARAS[u.id] = { title, vi, en, words }
 * @param h     { esc, rich, reduced, sayEn, stopEn, playSfx, scene, grade, learned, focus, saved, onSave(state), onDone() }
 */
export function mountPara(view, u, P, h) {
  const { esc, reduced, sayEn, stopEn, playSfx } = h;
  const st = { text: '', review: null, done: false, tries: 0, ...(h.saved || {}) };
  const words = paraWords(P);
  let alive = true, busy = false, saveTimer = 0, opened = new Set();

  view.innerHTML = `
    <div class="eg-para">
      <div class="eg-pscene">${h.scene}
        <section class="eg-pboard eg-pvi">
          <header class="eg-ph"><span class="eg-ph-ic" aria-hidden="true">📝</span><div><h2>${esc(P.title)}</h2><small>Dịch đoạn này sang tiếng Anh · dùng <b lang="en">${esc(u.en)}</b></small></div></header>
          <p class="eg-pvi-t">${esc(P.vi)}</p>
          <div class="eg-pwords-row">
            <button type="button" class="eg-pbtn eg-pwords-btn">📖 Từ khó</button>
            <div class="eg-pwords" lang="en">${words.map((w, i) => `<button type="button" class="eg-pword" data-i="${i}"><small>${esc(w.vi)}</small>${esc(w.en)}</button>`).join('')}</div>
          </div>
        </section>
        <section class="eg-pboard eg-pwrite">
          <div class="eg-pedit">
            <div class="eg-ptext eg-pmirror" aria-hidden="true"></div>
            <textarea class="eg-ptext eg-pta" lang="en" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="sentences" maxlength="1400" placeholder="Viết đoạn văn tiếng Anh của em ở đây…" aria-label="Bài dịch tiếng Anh của em"></textarea>
          </div>
          <div class="eg-pnotes" aria-live="polite"></div>
        </section>
      </div>
      <div class="eg-fb eg-pfb">
        <p class="eg-fb-t">&nbsp;</p>
        <button type="button" class="eg-pbtn eg-pskip"></button>
        <button type="button" class="eg-fb-next eg-pgo"></button>
      </div>
    </div>`;
  const $ = (s) => view.querySelector(s);
  const ta = $('.eg-pta'), mirror = $('.eg-pmirror'), notes = $('.eg-pnotes');
  const fb = $('.eg-pfb'), fbT = $('.eg-pfb .eg-fb-t'), go = $('.eg-pgo'), skip = $('.eg-pskip');
  const wordsBox = $('.eg-pwords'), wordsBtn = $('.eg-pwords-btn');
  ta.value = st.text || '';

  const save = (now) => {
    clearTimeout(saveTimer);
    const run = () => h.onSave({ text: st.text, review: st.review, done: st.done, tries: st.tries });
    if (now) run(); else saveTimer = setTimeout(run, 600);
  };

  /** Chỗ sai còn trong bài: mỗi lỗi lấy lần xuất hiện đầu tiên chưa bị lỗi khác chiếm. */
  function marks(text) {
    const issues = st.review?.issues || [], taken = [];
    issues.forEach((iss, i) => {
      if (iss.type === 'missing' || !iss.text) return;
      for (let at = text.indexOf(iss.text); at >= 0; at = text.indexOf(iss.text, at + 1)) {
        const end = at + iss.text.length;
        if (taken.every((r) => end <= r.start || at >= r.end)) { taken.push({ start: at, end, i }); break; }
      }
    });
    return taken.sort((a, b) => a.start - b.start);
  }

  function paintMirror() {
    const text = ta.value, ms = st.done ? [] : marks(text);
    let html = '', at = 0;
    for (const m of ms) {
      html += esc(text.slice(at, m.start)) + `<mark class="eg-pm" data-i="${m.i}">${esc(text.slice(m.start, m.end))}</mark>`;
      at = m.end;
    }
    mirror.innerHTML = `${html}${esc(text.slice(at))}\n `;
    mirror.scrollTop = ta.scrollTop;
    // đánh dấu đã sửa trong danh sách lời cô
    const live = new Set(ms.map((m) => m.i));
    let fixed = 0, n = 0;
    notes.querySelectorAll('.eg-pnote[data-i]').forEach((li) => {
      const iss = st.review.issues[li.dataset.i];
      if (iss.type === 'missing') return;
      n++;
      const ok = !live.has(Number(li.dataset.i));
      li.classList.toggle('is-fixed', ok);
      fixed += ok;
    });
    const cnt = notes.querySelector('.eg-pfixed');
    if (cnt) cnt.textContent = n ? `Đã sửa ${fixed}/${n}` : '';
  }

  function paintNotes() {
    const rv = st.review;
    if (st.done) {
      notes.className = 'eg-pnotes is-ok';
      notes.innerHTML = `
        <p class="eg-pyay">🎉 Bài dịch đúng hết rồi!${rv?.praise ? ` <span>${esc(rv.praise)}</span>` : ''}</p>
        <button type="button" class="eg-pmodel" lang="en"><b>🔊 Bài mẫu</b> ${esc(P.en)}</button>`;
      return;
    }
    if (!rv) {
      notes.className = 'eg-pnotes is-empty';
      notes.innerHTML = `<ol class="eg-phow">
          <li><span aria-hidden="true">✍️</span>Viết cả đoạn bằng tiếng Anh</li>
          <li><span aria-hidden="true">📨</span>Bấm Nộp bài</li>
          <li><span aria-hidden="true">👩‍🏫</span>Cô tô chỗ cần sửa</li>
        </ol>`;
      return;
    }
    notes.className = 'eg-pnotes';
    const showModel = st.tries >= 3;
    notes.innerHTML = `
      <header class="eg-pnotes-h"><b>👩‍🏫 Cô chỉ ra ${rv.issues.length} chỗ cần sửa</b><span class="eg-pfixed"></span>
        ${showModel ? '<button type="button" class="eg-pbtn eg-pseemodel">👀 Bài mẫu</button>' : ''}</header>
      ${rv.praise ? `<p class="eg-ppraise">👍 ${esc(rv.praise)}</p>` : ''}
      <ol class="eg-plist">${rv.issues.map((iss, i) => `
        <li class="eg-pnote${iss.type === 'missing' ? ' is-missing' : ''}" data-i="${i}">
          <span class="eg-pno">${iss.type === 'missing' ? '➕' : i + 1}</span>
          <span class="eg-pwhat">
            <small>${KIND[iss.type]}</small>
            ${iss.type === 'missing' ? `<q>${esc(iss.text)}</q>` : `<s lang="en">${esc(iss.text)}</s>`}
            <span class="eg-pexp">${esc(iss.explain)}</span>
            <span class="eg-pfix" lang="en"${opened.has(i) ? '' : ' hidden'}>→ ${esc(iss.fix)}</span>
          </span>
          <span class="eg-pdone">✓ Đã sửa</span>
          ${iss.fix ? `<button type="button" class="eg-pbtn eg-phint" title="Xem cách sửa"${opened.has(i) ? ' hidden' : ''}>💡</button>` : ''}
        </li>`).join('')}</ol>
      ${showModel ? `<p class="eg-pmodel-t" lang="en" hidden>${esc(P.en)}</p>` : ''}`;
    paintMirror();
  }

  function paintBar(msg, cls = '') {
    const n = countWords(ta.value);
    fb.className = `eg-fb eg-pfb ${cls}`;
    fbT.innerHTML = msg ?? (st.done ? '🎉 Em dịch xong rồi' : `📝 <b>${n}</b> từ <span>· đoạn mẫu khoảng ${countWords(P.en)} từ</span>`);
    go.textContent = st.done ? (h.nextLabel || 'Xong ▶') : st.review ? '📨 Nộp lại' : '📨 Nộp bài';
    go.classList.toggle('is-off', !st.done && (busy || n < MIN_WORDS));
    go.disabled = busy;
    skip.textContent = st.done ? '🔁 Dịch lại' : 'Để sau';
    skip.disabled = busy;
  }

  async function submit() {
    if (busy) return;
    const text = ta.value.trim();
    if (countWords(text) < MIN_WORDS) {
      paintBar('✏️ Em viết cả đoạn rồi mới nộp', 'is-bad');
      ta.animate?.(reduced() ? [{ opacity: 1 }, { opacity: 0.6 }, { opacity: 1 }] : [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 320);
      ta.focus();
      return;
    }
    busy = true;
    ta.readOnly = true;
    paintBar('⏳ Cô đang đọc bài của em…', 'is-wait');
    let rv = null, code = '';
    try {
      rv = await requestParagraphCheck({ vi: P.vi, model: P.en, text, grade: h.grade || 3, learned: h.learned, focus: h.focus });
    } catch (e) { code = e?.code || 'ai'; }
    if (!alive) return;
    busy = false;
    ta.readOnly = false;
    if (!rv) { paintBar(`💡 ${esc(AI_ERR[code] || 'Cô chưa chấm được, em bấm Nộp lại.')}`, 'is-bad'); return; }
    st.tries++;
    st.text = ta.value;
    st.review = { ok: rv.ok, praise: rv.praise, issues: rv.issues || [] };
    st.done = !!rv.ok;
    opened = new Set();
    save(true);
    if (st.done) ta.readOnly = true;
    paintNotes();
    paintMirror();
    paintBar(st.done ? null : '💡 Sửa chỗ cô tô màu rồi nộp lại', st.done ? 'is-ok' : 'is-bad');
    playSfx(st.done ? 'complete' : 'wrong', { vol: 0.5 });
    if (st.done) notes.animate?.([{ transform: 'scale(.96)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: reduced() ? 160 : 360, easing: 'ease-out' });
  }

  // ── sự kiện ──
  ta.addEventListener('input', () => { st.text = ta.value; paintMirror(); paintBar(); save(); });
  ta.addEventListener('scroll', () => { mirror.scrollTop = ta.scrollTop; });
  go.onclick = () => (st.done ? h.onDone() : submit());
  skip.onclick = () => {
    if (busy) return;
    if (!st.done) { save(true); h.onDone(); return; }
    st.done = false; st.review = null; st.tries = 0; ta.readOnly = false;
    save(true); paintNotes(); paintMirror(); paintBar(); ta.focus();
  };
  wordsBtn.onclick = () => { wordsBox.classList.toggle('is-on'); wordsBtn.classList.toggle('is-on', wordsBox.classList.contains('is-on')); playSfx('tap', { vol: 0.4 }); };
  // chạm từ khó: đọc to, chèn vào chỗ con trỏ
  wordsBox.addEventListener('click', (e) => {
    const b = e.target.closest('.eg-pword');
    if (!b) return;
    const w = words[b.dataset.i].en.split(/\s*,\s*/)[0];
    sayEn(w);
    if (ta.readOnly) return;
    const v = ta.value, at = ta.selectionStart ?? v.length, end = ta.selectionEnd ?? at;
    const left = v.slice(0, at), right = v.slice(end);
    const pre = left && !/\s$/.test(left) ? ' ' : '', post = right && !/^[\s.,!?]/.test(right) ? ' ' : '';
    ta.value = `${left}${pre}${w}${post}${right}`;
    const caret = left.length + pre.length + w.length;
    ta.setSelectionRange(caret, caret);
    ta.dispatchEvent(new Event('input'));
    b.classList.add('is-used');
  });
  notes.addEventListener('click', (e) => {
    const hint = e.target.closest('.eg-phint');
    if (hint) {
      const li = hint.closest('.eg-pnote'), i = Number(li.dataset.i);
      opened.add(i);
      li.querySelector('.eg-pfix').hidden = false;
      hint.hidden = true;
      playSfx('tap', { vol: 0.4 });
      return;
    }
    if (e.target.closest('.eg-pseemodel')) { const m = notes.querySelector('.eg-pmodel-t'); m.hidden = !m.hidden; return; }
    if (e.target.closest('.eg-pmodel')) { sayEn(P.en); return; }
    // chạm một lỗi: chọn đúng chỗ đó trong bài
    const li = e.target.closest('.eg-pnote[data-i]');
    if (!li || ta.readOnly) return;
    const m = marks(ta.value).find((x) => x.i === Number(li.dataset.i));
    if (!m) return;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(m.start, m.end);
    const mk = mirror.querySelector(`.eg-pm[data-i="${m.i}"]`);
    if (mk) { ta.scrollTop = Math.max(0, mk.offsetTop - ta.clientHeight / 3); mirror.scrollTop = ta.scrollTop; }
  });

  if (st.done) ta.readOnly = true;
  paintNotes();
  paintMirror();
  paintBar();
  if (!st.done && !matchMedia?.('(pointer: coarse)').matches) ta.focus({ preventScroll: true });
  return () => {
    alive = false; clearTimeout(saveTimer); stopEn();
    if (!st.done && (ta.value.trim() || st.review)) h.onSave({ text: ta.value, review: st.review, done: st.done, tries: st.tries });
  };
}
