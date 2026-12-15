/**
 * Chỉ để xem thử bố cục (scripts/games-preview.html): mỗi cấp là một câu của đề cương, lv = số câu − 1.
 *   /scripts/games-preview.html?mod=tinHoc3/preview.js&game=PREVIEW&lv=8&mute=1&steps=2&gap=1500   (câu 9; &wrong=1: chọn sai ở bước ①)
 * Bước 1 = chọn đáp án, các bước sau = tự thực hành từng thao tác (sim.auto()).
 */

import { QUESTIONS } from './data.js';
import { GAME } from './game.js';

export const PREVIEW = {
  ...GAME, id: 'tin3-preview', starPrefix: 'tin3-dev',
  levels: [...QUESTIONS].sort((a, b) => a.n - b.n).map(q => ({ id: `dev-${q.n}`, n: q.n, title: `Câu ${q.n}`, qs: [q.n], missions: 1 })),
};
