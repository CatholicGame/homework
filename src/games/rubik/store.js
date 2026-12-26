/**
 * Tiến độ 🧊 Tập xoay Rubik, theo tài khoản (scopedKey 'rubik-v1', đồng bộ đám mây):
 * { done: { mã bài: 1 }, step: { mã bài: bước xa nhất }, solves: { mốc thời gian: { s: giây, h: có dùng gợi ý 0/1 } } }
 * cubes: { lúc lưu: JSON { s: 54 kí tự, c: màu camera đọc } } là 💾 khối đã lưu. Mỗi khối là một chuỗi để khi gộp hai máy thì lấy trọn khối
 *   của một bên, không trộn ô; để chung khoá này vì máy còn chạy bản cũ sẽ xoá khỏi đám mây những khoá nó không biết.
 * solves giữ mọi lần dưới dạng khoá riêng vì đồng bộ gộp số bằng cách lấy số lớn hơn (kỉ lục là số nhỏ hơn).
 */
import { scopedKey } from '../../engine/auth.js';

const KEY = 'rubik-v1';
export function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(scopedKey(KEY))); } catch { /* hỏng thì làm lại */ }
  return { done: {}, step: {}, solves: {}, ...(d && typeof d === 'object' ? d : {}) };
}
function save(d) {
  try { localStorage.setItem(scopedKey(KEY), JSON.stringify(d)); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('tth:data-changed'));
}
export function saveStep(id, i) { const d = load(); if ((d.step[id] || 0) < i) { d.step[id] = i; save(d); } }
/** Trả về true nếu đây là lần đầu xong bài. */
export function markDone(id) { const d = load(); if (d.done[id]) return false; d.done[id] = 1; save(d); return true; }
/** Ghi một lần giải cả khối; trả về { best, isBest } (kỉ lục chỉ tính lần không gợi ý). */
export function addSolve(s, hinted) {
  const d = load(), old = bestTime(d);
  d.solves[Date.now()] = { s, h: hinted ? 1 : 0 };
  save(d);
  return { best: bestTime(d), isBest: !hinted && (old == null || s < old) };
}
export function bestTime(d = load()) {
  const t = Object.values(d.solves).filter((x) => !x.h).map((x) => x.s);
  return t.length ? Math.min(...t) : null;
}
const KEEP = 30;
/** 💾 Khối đã lưu [{ t, s, c? }], mới nhất trước. */
export function loadCubes(d = load()) {
  return Object.entries(d.cubes || {}).flatMap(([t, v]) => {
    try { const x = JSON.parse(v); return /^[URFDLB]{54}$/.test(x.s) ? [{ t: Number(t), s: x.s, ...(x.c && { c: x.c }) }] : []; } catch { return []; }
  }).sort((a, b) => b.t - a.t);
}
/** Thêm hoặc sửa các khối; thêm khối mới mà quá KEEP thì bỏ khối cũ nhất. */
export function putCubes(list) {
  const d = load(), was = JSON.stringify(d.cubes || {}), had = Object.keys(d.cubes || {}).length;
  d.cubes = { ...d.cubes };
  for (const { t, s, c } of list) d.cubes[t] = JSON.stringify({ s, ...(c && { c }) });
  if (Object.keys(d.cubes).length > had) loadCubes(d).slice(KEEP).forEach((x) => { delete d.cubes[x.t]; });
  if (JSON.stringify(d.cubes) !== was) save(d);
}
export function dropCubes(times) {
  const d = load();
  d.cubes = { ...d.cubes };
  times.forEach((t) => { delete d.cubes[t]; });
  save(d);
}
export const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
