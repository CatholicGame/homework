/**
 * Tiến độ 🧊 Tập xoay Rubik, theo tài khoản (scopedKey 'rubik-v1', đồng bộ đám mây):
 * { done: { mã bài: 1 }, step: { mã bài: bước xa nhất }, solves: { mốc thời gian: { s: giây, h: có dùng gợi ý 0/1 } } }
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
export const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
