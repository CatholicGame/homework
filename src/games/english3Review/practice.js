/**
 * ✏️ Luyện tập theo Unit cho Đề cương Tiếng Anh 3: dựng tự động từ phần lý thuyết (UNITS) nên phủ hết từ vựng và mẫu câu.
 *   I.  listen   Nghe và viết từ: mọi từ vựng của Unit (🔊 / 🐢 nghe chậm, gõ từ)
 *   II. meaning  Chọn nghĩa đúng của từ: mọi từ vựng, 4 nghĩa (3 nghĩa nhiễu lấy từ chính Unit đó)
 *   III. choose  Chọn câu trả lời đúng cho câu hỏi trong mẫu câu (câu trả lời nhiễu lấy từ Unit khác, không hợp với câu hỏi)
 *   IV. order    Sắp xếp các từ thành câu mẫu: mọi câu ví dụ của phần mẫu câu
 * Ngẫu nhiên có hạt giống theo số Unit: mỗi lần mở cùng một đề (bài nháp lưu theo vị trí câu vẫn khớp).
 */

import { UNITS } from '../../data/english3Review.js';

function rng(seed) {
  let a = seed * 2654435761 >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shuffle = (arr) => { const x = [...arr]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  return { next, shuffle };
}

/** Từ vựng → từng mục { word, alts, vi }: tách "can / can't", bỏ "(= I am)" nhưng nhận cả "I am" khi viết. */
export function vocabItems(u) {
  return u.vocab.flatMap(([en, vi]) => {
    const alt = en.match(/\(=\s*([^)]+)\)/)?.[1].trim();
    const base = en.replace(/\s*\(=[^)]*\)/, '').trim();
    const words = base.split(' / ');
    const vis = vi.split(' / ');
    return words.map((w, k) => ({ word: w.trim(), alts: alt && words.length === 1 ? [alt] : [], vi: (vis.length === words.length ? vis[k] : vi).trim() }));
  });
}

/** Câu mẫu → thẻ từ (dấu câu là thẻ riêng). */
const tiles = (s) => s.replace(/([.,?!])/g, ' $1').split(/\s+/).filter(Boolean);

/** Các cặp hỏi đáp trong phần mẫu câu của mọi Unit. */
const QA = UNITS.flatMap(u => u.grammar.filter(([, ex]) => ex.length >= 2 && /\?$/.test(ex[0])).map(([pat, ex, vi]) => ({ unit: u.n, pat, q: ex[0], r: ex[1], vi })));
const YESNO = /^(Is|Are|Do|Does|May|Can)\b/;
const first = (q) => q.split(' ')[0];
/** Câu trả lời của cặp b có lắp được vào câu hỏi của cặp a không (khi đó không dùng làm đáp án nhiễu). */
const fits = (a, b) => first(a.q) === first(b.q) || (YESNO.test(a.q) && /^(Yes|No)\b/.test(b.r)) || a.r === b.r;

/** Hai nghĩa gần nhau: một phần (tách dấu phẩy, bỏ ngoặc) của nghĩa này nằm trong nghĩa kia. */
const viParts = (vi) => vi.replace(/\([^)]*\)/g, '').split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
const close = (a, b) => viParts(a).some(x => viParts(b).some(y => x.includes(y) || y.includes(x)));
const ALL_VOCAB = UNITS.flatMap(vocabItems);

export function practiceSheet(u) {
  const r = rng(u.n * 97 + 13);
  const vocab = vocabItems(u);

  const listen = vocab.map(v => ({ say: v.word, a: [v.word, ...v.alts], vi: v.vi,
    why: `Từ em nghe là "${v.word}"${v.alts.length ? ` (viết đầy đủ: ${v.alts[0]})` : ''}, nghĩa là "${v.vi}".` }));

  const meaning = r.shuffle(vocab).map(v => {
    // nghĩa nhiễu: ưu tiên từ cùng Unit, thiếu thì lấy Unit khác; bỏ nghĩa gần giống (có thể / có thể (xin phép), chào / xin chào)
    const pool = [...r.shuffle(vocab), ...r.shuffle(ALL_VOCAB)];
    const others = [];
    for (const x of pool) {
      if (others.length === 3) break;
      if (x.word === v.word || [v, ...others].some(y => close(x.vi, y.vi))) continue;
      others.push(x);
    }
    const opts = r.shuffle([v, ...others]);
    return {
      word: v.word, o: opts.map(x => x.vi), a: opts.indexOf(v),
      why: (got) => {
        const wrong = opts[got];
        return `"${v.word}" nghĩa là "${v.vi}".${wrong && wrong !== v ? ` Còn "${wrong.vi}" là nghĩa của từ "${wrong.word}".` : ''}`;
      },
    };
  });

  const reply = QA.filter(x => x.unit === u.n).map(x => {
    const pool = r.shuffle(QA.filter(y => !fits(x, y) && !fits(y, x)));
    const opts = r.shuffle([x.r, ...pool.slice(0, 2).map(y => y.r)]);
    return { q: `${x.q} ___`, o: opts, a: opts.indexOf(x.r), why: `Hỏi "${x.q}" thì trả lời "${x.r}". Nghĩa: ${x.vi}` };
  });

  const order = u.grammar.flatMap(([pat, ex, vi]) => ex.map(s => {
    const w = tiles(s);
    let mix = r.shuffle(w);
    for (let k = 0; k < 5 && mix.join(' ') === w.join(' '); k++) mix = r.shuffle(w);
    return { w: mix, a: [s], why: `Câu đúng: "${s}". Mẫu câu: ${pat} (${vi})` };
  }));

  const parts = [
    { en: 'Listen and write the word.', vi: 'Bấm 🔊 nghe từ rồi viết lại.', type: 'listen', items: listen },
    { en: 'Choose the correct meaning.', vi: 'Chọn nghĩa đúng của từ.', type: 'meaning', items: meaning },
    reply.length && { en: 'Choose the correct answer.', vi: 'Chọn câu trả lời đúng.', type: 'choose', items: reply },
    { en: 'Reorder the words to make sentences.', vi: 'Sắp xếp các từ thành câu mẫu.', type: 'order', items: order },
  ].filter(Boolean);
  return { id: `lt-${u.n}`, unit: u.n, title: `Luyện tập Unit ${u.n}`, icon: '✏️', color: '#0284C7', voice: u.n % 2 ? 'enEmma' : 'enAndrew', parts };
}

export const PRACTICE = UNITS.map(practiceSheet);
