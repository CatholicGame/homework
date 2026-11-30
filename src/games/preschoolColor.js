/**
 * 🎨 Bé Học Màu Sắc (Tiền tiểu học): nhận biết 11 màu, tô màu, xếp theo màu, pha màu, cầu vồng, quy luật màu.
 * Nội dung: preschool/data7.js (BOOK7) · engine chung: preschool/engine.js · dạng chơi: preschool/play7.js.
 */

import { renderPreschool } from './preschool/engine.js';
import { BOOK7 } from './preschool/data7.js';

export function render(app, onBack) {
  renderPreschool(app, onBack, BOOK7);
}
