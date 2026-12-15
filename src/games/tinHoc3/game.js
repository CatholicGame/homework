/**
 * Trò (theo định dạng của grade3Games/loop.js) cho 💻 Tin học 3: mỗi chủ đề của đề cương là một cấp (làm lần lượt các câu
 * của chủ đề), thêm cấp 📝 Thi thử rút 10 câu từ cả đề cương (mỗi chủ đề ít nhất một câu, mỗi lần một đề).
 */

import { TOPICS, question } from './data.js';
import { mountMission } from './play.js';
import { TEACHER } from '../grade3Drills/kit.js';

export const EXAM = { id: 'thi-thu', icon: '📝', color: '#DC2626', title: 'Thi thử', desc: '10 câu rút từ cả 7 chủ đề, mỗi lần một đề mới', count: 10 };
/** 🏁 Thi toàn bộ: đủ 50 câu theo đúng thứ tự đề cương. */
export const FULL = { id: 'toan-bo', icon: '🏁', color: '#7C3AED', title: 'Thi toàn bộ đề cương', desc: 'Làm lần lượt cả 50 câu từ Câu 1 đến Câu 50', count: 50 };
const ALL = TOPICS.flatMap(t => t.qs).sort((a, b) => a - b);

/** Đề thi thử: mỗi chủ đề một câu, còn lại rút thêm ngẫu nhiên; giữ thứ tự chủ đề như đề cương. */
function pickExam(rng, count) {
  const picked = TOPICS.map(t => rng.pick(t.qs));
  const rest = rng.shuffle(TOPICS.flatMap(t => t.qs).filter(n => !picked.includes(n)));
  const all = new Set([...picked, ...rest.slice(0, Math.max(0, count - picked.length))]);
  return TOPICS.flatMap(t => t.qs).filter(n => all.has(n));
}

export const GAME = {
  id: 'tin3', title: 'Tin học 3', icon: '💻', unitWord: 'câu', starPrefix: 'tin3', npcs: [TEACHER], againText: 'Làm lại',
  levels: [
    ...TOPICS.map((t, i) => ({ id: t.id, n: i + 1, title: `${t.icon} ${t.title}`, qs: t.qs, missions: t.qs.length })),
    { id: EXAM.id, n: TOPICS.length + 1, title: `${EXAM.icon} ${EXAM.title}`, exam: true, missions: EXAM.count },
    { id: FULL.id, n: TOPICS.length + 2, title: `${FULL.icon} ${FULL.title}`, full: true, qs: ALL, missions: ALL.length },
  ],
  summaryText: (ok, total) => `Em chọn đúng ngay <strong>${ok}/${total}</strong> câu.`,
  makeMission(rng, level, history) {
    if (level.exam && !history.length) this._exam = pickExam(rng, level.missions);
    const list = level.exam ? this._exam : level.qs;
    return { ...question(list[history.length % list.length]) };
  },
  mountMission(stage, m, level, api) { mountMission(stage, m, api); },
};
