/** Chạy solveFast (fast.js) ngoài luồng vẽ. Nhận { id, state }, trả { id, moves }. */
import { solveFast } from './fast.js';

self.onmessage = ({ data: { id, state } }) => {
  let moves = null;
  try { moves = solveFast(state); } catch { /* báo null: chỉ còn cách từng chặng */ }
  self.postMessage({ id, moves });
};
