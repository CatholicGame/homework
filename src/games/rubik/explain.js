/** Lời giải thích vì sao cho 📖 Xem và hiểu (watch.js). Mọi con số trong RULES được kiểm trong scripts/check-rubik.mjs. */
import { ALG } from './solver.js';

export const INTRO = {
  say: 'Đường giải nhanh là do máy dò, người khó nhớ. Muốn tự giải thì chia thành 8 chặng, xong chặng nào giữ chặng đó.',
  rule: 'Công thức nào cũng theo một ý: mượn rồi trả. Nhấc một mảnh ra, làm việc cần làm, rồi trả mảnh đó về. Vì vậy phần đã xong vẫn còn nguyên.',
};
export const OUTRO = {
  say: 'Xong cả 8 chặng! Em xem lại chặng nào chưa rõ bằng cách chạm hình của chặng đó.',
  rule: 'Em chỉ cần nhớ: nhìn xem đang ở chặng nào, tìm mảnh cần đưa về, đưa nó tới đúng chỗ bắt đầu, rồi làm công thức của chặng đó.',
};
/** Theo thứ tự STAGES của solver.js. */
export const RULES = [
  'Chưa có gì phải giữ nên chặng này tự do nhất. Trước khi đưa cạnh trắng lên, xoay tầng trên cho chỗ đó trống, kẻo cánh hoa đã có bị rơi ra.',
  'Mỗi cạnh có hai màu. Cho màu bên trùng tâm trước, rồi xoay mặt đó hai lần: cạnh lộn xuống đáy, trắng về với trắng, màu bên vẫn trùng tâm.',
  'R nhấc cột phải lên, U đưa góc đi, R’ trả cột về, U’ đưa góc lại. Chữ thập trắng còn nguyên. Mỗi lần góc nghiêng khác đi, nên cần 1, 3 hoặc 5 lần.',
  'Cạnh không có màu vàng là của tầng hai. Công thức nhấc góc trắng lên, ghép với cạnh thành một đôi, rồi đưa cả đôi vào. Tầng một lại nguyên.',
  'F mở ra, 4 bước thần kì ở giữa, F’ đóng lại. Số cạnh vàng ngửa lên chỉ có thể là 0, 2 hoặc 4. Thứ tự: chấm, chữ L, vạch, chữ thập.',
  'Công thức chỉ đổi chỗ các cạnh, chữ thập vàng còn nguyên. Xoay tầng trên thì luôn có lúc 2 hoặc cả 4 cạnh trùng tâm: tìm lúc đó trước.',
  'Công thức giữ yên góc trước bên phải, ba góc kia đổi chỗ vòng tròn. Vì vậy chỉ có 0, 1 hoặc 4 góc đúng chỗ.',
  'Mỗi góc cần lặp 2 hoặc 4 lần. Hai tầng dưới rối tạm, xong góc cuối thì tự về. Giữa chừng chỉ xoay tầng trên, không xoay cả khối.',
];

const len = (alg) => alg.split(' ').length;
const fill = (out, n, text) => { for (let i = 0; i < n; i++) out.push(text); };
const PARTS = {
  right: [[1, 'Đưa cạnh ra xa chỗ của nó'], [3, 'Nhấc góc trắng lên, ghép với cạnh'], [4, 'Đưa cả đôi vào chỗ']],
  cross: [[1, 'F mở ra'], [4, '4 bước thần kì'], [1, 'F’ đóng lại']],
};
/** Việc của từng bước trong một việc nhỏ (solver.js): mảng cùng độ dài với st.moves. */
export function captions(st) {
  const out = [], pre = st.pre || 0, rest = st.moves.length - pre, parts = (list) => list.forEach(([n, t]) => fill(out, n, t));
  switch (st.stage) {
    case 0: fill(out, rest, 'Đưa cạnh trắng lên'); break;
    case 1: fill(out, pre, 'Cho màu bên trùng tâm'); fill(out, rest, 'Lộn cạnh xuống đáy'); break;
    case 2: {
      const lift = /lấy nó lên/.test(st.text);
      fill(out, pre, lift ? 'Tìm góc trắng nằm sai' : 'Đưa góc lên ngay trên nhà của nó');
      for (let i = 0; i < rest / 4; i++) fill(out, 4, lift ? 'Lấy góc lên tầng trên' : `4 bước thần kì, lần ${i + 1}`);
      break;
    }
    case 3:
      if (/lấy cạnh sai ra/.test(st.text)) { fill(out, pre, 'Tìm chỗ có cạnh sai'); fill(out, rest, 'Đẩy cạnh sai lên tầng trên'); } else { fill(out, pre, 'Cho màu mặt trước trùng tâm'); parts(PARTS.right); }
      break;
    case 4: fill(out, pre, 'Để hình vàng đúng chiều'); parts(PARTS.cross); break;
    case 5: {
      const setup = st.moves.length - (st.moves.length >= len(ALG.edges) ? len(ALG.edges) : 0);
      fill(out, setup, setup === st.moves.length ? 'Xoay cho cả bốn cạnh trùng tâm' : 'Đưa hai cạnh đúng về chỗ bắt đầu');
      fill(out, st.moves.length - setup, 'Các cạnh khác đổi chỗ');
      break;
    }
    case 6: fill(out, pre, 'Đưa góc đúng về trước bên phải'); fill(out, rest, 'Ba góc kia đổi chỗ vòng tròn'); break;
    default: {
      const last = st.moves.lastIndexOf('D');
      let n = 0;
      for (let i = 0; i < st.moves.length;) {
        if (st.moves[i][0] === 'U') { fill(out, 1, i > last ? 'Xoay tầng trên cho khớp' : 'Đưa góc tiếp theo tới'); n = 0; i++; } else { n++; fill(out, 4, `Lật góc, lần ${n}`); i += 4; }
      }
    }
  }
  return out;
}
