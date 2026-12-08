// Kiểm tra đoạn dịch 📝 của Ngữ pháp tiếng Anh (src/data/enGrammar/paragraphs.js):
// đủ 64 bài, độ dài bản mẫu 40–65 từ, không "—", không "nhé", có từ khó đúng khuôn.
// Chạy: node scripts/en-grammar-para-check.mjs
import { UNITS } from '../src/data/enGrammar/units.js';
import { PARAS, paraWords } from '../src/data/enGrammar/paragraphs.js';

const words = (s) => (s.match(/[A-Za-z']+/g) || []).length;
let bad = 0;
const fail = (id, msg) => { bad++; console.log(`✗ ${id}: ${msg}`); };
for (const u of UNITS) {
  const p = PARAS[u.id];
  if (!p) { fail(u.id, 'thiếu đoạn'); continue; }
  const n = words(p.en);
  if (n < 40 || n > 65) fail(u.id, `bản mẫu ${n} từ`);
  for (const k of ['title', 'vi', 'en']) if (!p[k]) fail(u.id, `thiếu ${k}`);
  if (/—|nhé/.test(p.vi + p.en + p.title + p.words)) fail(u.id, 'có "—" hoặc "nhé"');
  if (paraWords(p).some((w) => !w.en)) fail(u.id, 'từ khó sai khuôn');
  console.log(`  Bài ${String(u.no).padStart(2)} ${u.id} ${n} từ  ${p.title}`);
}
const extra = Object.keys(PARAS).filter((id) => !UNITS.some((u) => u.id === id));
if (extra.length) fail('?', `thừa ${extra.join(', ')}`);
console.log(bad ? `\n${bad} lỗi` : '\nOK');
process.exit(bad ? 1 : 0);
