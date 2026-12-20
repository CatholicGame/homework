// Kiểm dữ liệu Đề cương Tiếng Anh 3 (src/data/english3Review.js): đáp án trong khoảng, câu sắp xếp dùng đúng đủ thẻ từ,
// câu chọn / viết có đúng một chỗ trống, hình có trong pics.js.   node scripts/check-english3-review.mjs
import { SHEETS, UNITS } from '../src/data/english3Review.js';
import { readFileSync } from 'node:fs';
import { PRACTICE, vocabItems } from '../src/games/english3Review/practice.js';

const pics = readFileSync(new URL('../src/games/english3Review/pics.js', import.meta.url), 'utf8');
const bad = [];
const tok = (s) => s.replace(/([.,?!])/g, ' $1 ').split(/\s+/).filter(Boolean).map(w => w.toLowerCase());
const sorted = (a) => [...a].sort().join('|');
let n = 0;
for (const s of [...SHEETS, ...PRACTICE]) {
  s.parts.forEach((p, pi) => p.items.forEach((it, ii) => {
    n++;
    const at = `${s.id} phần ${pi + 1} câu ${ii + 1}`;
    if (!it.why) bad.push(`${at}: thiếu why`);
    if (['odd', 'sound', 'choose', 'meaning'].includes(p.type) && new Set(it.o).size !== it.o.length) bad.push(`${at}: lựa chọn trùng ${it.o.join(' | ')}`);
    if (p.type === 'meaning' && (it.o.length !== 4 || !(it.a >= 0 && it.a < 4))) bad.push(`${at}: meaning cần 4 nghĩa`);
    if (['odd', 'sound', 'choose'].includes(p.type) && !(it.a >= 0 && it.a < it.o.length)) bad.push(`${at}: a ngoài khoảng`);
    if (['choose', 'write'].includes(p.type) && it.q.split('___').length !== 2) bad.push(`${at}: cần đúng một ___`);
    if (p.type === 'write' && !pics.includes(`  ${it.pic}: `)) bad.push(`${at}: không có hình ${it.pic}`);
    if (p.type === 'tf' && (typeof it.a !== 'boolean' || (it.quote && !p.passage.includes(it.quote)))) bad.push(`${at}: tf sai (a / quote)`);
    if (p.type === 'order') {
      const tiles = it.w.flatMap(w => tok(w));
      for (const ans of it.a) if (sorted(tok(ans)) !== sorted(tiles)) bad.push(`${at}: "${ans}" không khớp thẻ ${it.w.join(' / ')}`);
    }
  }));
}
if (UNITS.length !== 10) bad.push('cần 10 Unit');
// luyện tập phủ hết từ vựng và câu mẫu
for (const [i, u] of UNITS.entries()) {
  const sh = PRACTICE[i];
  const heard = new Set(sh.parts.find(p => p.type === 'listen').items.map(x => x.say));
  const meant = new Set(sh.parts.find(p => p.type === 'meaning').items.map(x => x.word));
  for (const v of vocabItems(u)) if (!heard.has(v.word) || !meant.has(v.word)) bad.push(`Unit ${u.n}: thiếu từ ${v.word}`);
  const ord = new Set(sh.parts.find(p => p.type === 'order').items.map(x => x.a[0]));
  for (const g of u.grammar) for (const e of g[1]) if (!ord.has(e)) bad.push(`Unit ${u.n}: thiếu câu ${e}`);
  console.log(`Unit ${u.n}: ${sh.parts.map(p => `${p.type} ${p.items.length}`).join(', ')}`);
  for (const it of sh.parts.find(p => p.type === 'choose')?.items || []) console.log('   ', it.q, '→', it.o.map((o, k) => (k === it.a ? `[${o}]` : o)).join(' | '));
}
console.log(`${SHEETS.length} đề, ${n} câu, ${UNITS.length} Unit`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log('OK');
