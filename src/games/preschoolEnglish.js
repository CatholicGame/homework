/**
 * 🌍 Bé Học Tiếng Anh (Tiền tiểu học): nghe tiếng Anh rồi chạm hình, tám chủ đề đầu tiên.
 * Nội dung: preschool/data8.js (BOOK8) · engine chung: preschool/engine.js · dạng chơi: preschool/play8.js.
 */
import { renderPreschool } from './preschool/engine.js';
import { BOOK8 } from './preschool/data8.js';

export function render(app, onBack) {
  renderPreschool(app, onBack, BOOK8);
}
