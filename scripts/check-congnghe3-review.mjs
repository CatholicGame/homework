// Kiểm dữ liệu Ôn tập Công nghệ 3 (src/data/congNghe3Review.js): đáp án trong khoảng, từ điền có trong ô gợi ý,
// số chỗ trống khớp đáp án, hình có trong pics.js, mỗi câu có bai + why.   node scripts/check-congnghe3-review.mjs
import { SHEETS, LESSONS } from '../src/data/congNghe3Review.js';
import { readFileSync } from 'node:fs';

const pics = readFileSync(new URL('../src/games/congNghe3Review/pics.js', import.meta.url), 'utf8');
const hasPic = (p) => new RegExp(`\\b${p}\\b`).test(pics.slice(pics.indexOf('const PICS')));
const bad = [];
let n = 0;
for (const s of SHEETS) {
  for (const p of s.parts) for (const it of p.items) {
    n++;
    const at = `${s.id} câu ${it.n}`;
    if (!it.why || !LESSONS[it.bai - 1]) bad.push(`${at}: thiếu why / bai`);
    for (const pic of [it.pic, ...(it.opics || [])].filter(Boolean)) if (!hasPic(pic)) bad.push(`${at}: không có hình ${pic}`);
    if (it.type === 'choose' && ![].concat(it.a).every(a => a >= 0 && a < it.o.length)) bad.push(`${at}: a ngoài khoảng`);
    if (it.type === 'match' && [...it.a].sort().join() !== it.right.map((_, j) => j).join()) bad.push(`${at}: match a phải là hoán vị`);
    if (it.type === 'fill') {
      if ((it.text.match(/\{\d\}/g) || []).length !== it.a.length) bad.push(`${at}: số chỗ trống ≠ số đáp án`);
      if (!it.a.every(w => it.words.includes(w))) bad.push(`${at}: đáp án không có trong ô gợi ý`);
    }
    if (it.type === 'check' && it.need && it.rows.filter(r => r.a).length !== it.need) bad.push(`${at}: need ≠ số ô đúng`);
    if (it.type === 'reason' && !it.reasons.some(r => r.fan >= 0)) bad.push(`${at}: không có lí do đúng`);
  }
  console.log(`${s.id}: ${s.parts.map(p => p.items.length).join(' + ')} câu`);
}
for (const l of LESSONS) for (const p of l.pics || []) if (!hasPic(p)) bad.push(`Bài ${l.n}: không có hình ${p}`);
console.log(`${SHEETS.length} phần, ${n} câu, ${LESSONS.length} bài`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
console.log('OK');
