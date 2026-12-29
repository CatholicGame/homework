/**
 * Nội dung 🧊 Tập xoay Rubik: 11 bài theo 4 chặng rồi 🏆 Giải cả khối. Cách giải tầng này tới tầng kia, vàng luôn ở trên.
 * Bước của bài:
 *   { say, voice?, from?: công thức dựng trạng thái đầu, dim?: hàm giữ sáng, demo?: công thức tự chạy, demoText? }
 *   { …, tap: { kind, n } }                 chạm n khối nhỏ khác nhau thuộc loại đó
 *   { …, ask: { opts, a, why } }            chọn đáp án
 *   { …, follow: công thức, times?, blind? } bé tự xoay từng bước (blind: không có mũi tên)
 *   { …, practice: số chặng, rounds }       tự làm trên khối trộn (solver.js STAGES)
 */
import { ALG } from './solver.js';
import { invert } from './cube.js';

export const MOVES = {
  R: 'Phải lên', "R'": 'Phải xuống', L: 'Trái xuống', "L'": 'Trái lên',
  U: 'Trên sang trái', "U'": 'Trên sang phải', D: 'Đáy sang phải', "D'": 'Đáy sang trái',
  F: 'Trước quay phải', "F'": 'Trước quay trái', B: 'Sau quay trái', "B'": 'Sau quay phải',
  y: 'Cả khối sang trái', "y'": 'Cả khối sang phải',
};
export const moveName = (m) => (m[1] === '2' ? `${{ y: 'Cả khối', U: 'Trên', D: 'Đáy', R: 'Phải', L: 'Trái', F: 'Trước', B: 'Sau' }[m[0]]} hai lần` : MOVES[m]);

const before = (alg) => invert(alg).join(' ');
const kind = (...k) => (pc) => k.includes(pc.kind);
const T = ALG.twist, TWIST = `${T} ${T} U ${T} ${T} ${T} ${T} U'`;

export const PARTS = ['Làm quen', 'Tầng một', 'Tầng hai', 'Tầng ba'];
export const LESSONS = [
  { id: 'parts', part: 0, icon: '🧩', title: 'Khối có gì?', sub: 'Sáu ô tâm không bao giờ đổi chỗ. Nhìn tâm là biết màu của cả mặt.', stars: 2, steps: [
    { say: 'Khối Rubik có 6 mặt, 6 màu. Kéo vào nền trống để nhìn quanh khối, thả tay là khối quay về.' },
    { say: 'Ô giữa mỗi mặt là tâm. Các tâm không đổi chỗ cho nhau. Tâm màu gì thì mặt đó phải thành màu ấy.', dim: kind('tam'), demo: "R U F' L D2" },
    { say: 'Khối nhỏ có hai màu là cạnh. Chạm 3 cạnh khác nhau.', tap: { kind: 'canh', n: 3 } },
    { say: 'Khối nhỏ có ba màu là góc. Chạm 3 góc khác nhau.', tap: { kind: 'goc', n: 3 } },
    { say: 'Tâm trắng luôn đối diện tâm vàng. Kéo nền để nhìn xuống đáy. Tâm xanh lá đối diện tâm màu gì?', ask: { opts: ['Đỏ', 'Xanh dương', 'Cam'], a: 1, why: 'Xanh lá đối diện xanh dương, đỏ đối diện cam, trắng đối diện vàng.' } },
    { say: 'Một góc có thể nằm vào chỗ của một cạnh không?', ask: { opts: ['Có', 'Không'], a: 1, why: 'Góc chỉ đi tới chỗ của góc, cạnh chỉ đi tới chỗ của cạnh.' } },
  ] },
  { id: 'turns', part: 0, icon: '🔁', title: 'Cầm và xoay', sub: 'Mỗi chữ là một mặt cần xoay. Đọc được chữ là theo được mọi công thức.', stars: 2, steps: [
    { say: 'Cầm khối: tâm vàng ở trên, tâm xanh lá trước mặt em. Từ giờ vàng luôn ở trên.' },
    { say: 'R là mặt phải. R trơn: phải lên. R có dấu phẩy: phải xuống. Kéo khối hoặc bấm nút.', voice: 'Mặt phải có hai chiều xoay: phải lên và phải xuống. Kéo trên khối hoặc bấm nút.', follow: "R R'" },
    { say: 'L là mặt trái. L: trái xuống. L có dấu phẩy: trái lên.', voice: 'Mặt trái cũng có hai chiều: trái xuống và trái lên.', follow: "L L'" },
    { say: 'U là mặt trên. U: hàng trên sang trái. U có dấu phẩy: sang phải.', voice: 'Mặt trên: sang trái, rồi sang phải.', follow: "U U'" },
    { say: 'F là mặt trước. F: quay phải như kim đồng hồ. F có dấu phẩy: quay trái.', voice: 'Mặt trước: quay phải như kim đồng hồ, rồi quay trái.', follow: "F F'" },
    { say: 'D là đáy, B là mặt sau. Số 2 nghĩa là xoay hai lần.', voice: 'Đây là đáy và mặt sau. Số hai nghĩa là xoay hai lần.', follow: "D D' B B' U2" },
    { say: 'Xoay cả khối để đưa mặt bên ra trước. Vàng vẫn ở trên.', follow: "y y'" },
    { say: 'Không còn mũi tên. Em đọc kí hiệu rồi tự xoay.', blind: true, follow: "R U L' F' U' R' F L" },
  ] },
  { id: 'magic', part: 0, icon: '✨', title: '4 bước thần kì', sub: 'R U R’ U’: công thức ngắn mà nhiều bài sau dùng lại.', stars: 3, steps: [
    { say: 'Góc viền sáng đang ở ngay trên nhà của nó. Em xem 4 bước đưa nó về: phải lên, trên sang trái, phải xuống, trên sang phải.', from: before(ALG.corner), glow: 'DFR', demo: ALG.corner, demoText: true },
    { say: 'Em làm theo mũi tên. Có khối thật thì cầm làm cùng.', follow: ALG.corner },
    { say: 'Điều kì lạ: khối đang rối, nhưng làm 4 bước thần kì thêm 5 lần nữa thì khối tự về đủ màu. Em thử xem.', from: ALG.corner, follow: ALG.corner, times: 5 },
    { say: 'Giờ tự làm một lần, không có mũi tên.', blind: true, follow: ALG.corner },
  ] },
  { id: 'daisy', part: 1, icon: '🌼', title: 'Bông cúc', sub: 'Gom 4 cạnh trắng quanh tâm vàng để dễ đưa xuống đáy.', stars: 3, steps: [
    { say: 'Bông cúc có nhị là tâm vàng, bốn cánh là bốn cạnh trắng. Màu ở hông cánh chưa cần quan tâm.', from: 'F2 R2 B2 L2', dim: (pc, s) => pc.p[1] === 1 && pc.kind !== 'goc' },
    { say: 'Cạnh trắng nằm ở tầng giữa: xoay mặt bên một lần là nó lên trên.', from: "F2 B2 L2 R'", follow: "R'" },
    { say: 'Chỗ sắp đưa lên đã có cánh trắng? Xoay tầng trên cho trống chỗ trước, rồi mới đưa cánh mới lên.', from: 'B2 R2 F U', follow: "U' F" },
    { say: 'Em tự làm bông cúc. Cạnh trắng hay trốn ở đáy và phía sau: bấm Mặt sau để tìm. Bí thì bấm Gợi ý.', practice: 0, rounds: 3 },
  ] },
  { id: 'cross', part: 1, icon: '➕', title: 'Chữ thập trắng', sub: 'Hạ 4 cạnh trắng xuống đáy, màu hông trùng tâm. Đây là nền của cả khối.', stars: 3, steps: [
    { say: 'Nhìn màu ở hông cánh trắng. Xoay tầng trên tới khi màu ấy trùng với tâm của mặt đó.', from: 'F2 R2 B2 L2 U', demo: "U'" },
    { say: 'Trùng màu rồi thì xoay mặt trước hai lần: cánh trắng xuống đáy.', from: 'F2 R2 B2 L2', follow: 'F2' },
    { say: 'Xoay cả khối sang mặt khác và làm tiếp. Xong bốn cánh là có chữ thập trắng ở đáy.', from: 'R2 B2 L2', follow: 'y F2 y F2 y F2' },
    { say: 'Tự làm: từ bông cúc ra chữ thập trắng.', practice: 1, rounds: 3 },
  ] },
  { id: 'corners', part: 1, icon: '⬜', title: 'Góc trắng', sub: 'Đưa 4 góc trắng về đúng nhà, xong trọn tầng dưới cùng.', stars: 4, steps: [
    { say: 'Tìm góc có màu trắng ở tầng trên. Nhà của nó nằm giữa hai mặt có tâm trùng với hai màu còn lại của góc.', from: before(ALG.corner), glow: 'DFR' },
    { say: 'Để góc ngay phía trên nhà, ở trước bên phải. Rồi làm 4 bước thần kì tới khi góc chui vào đúng.', from: before(ALG.corner), glow: 'DFR', follow: ALG.corner },
    { say: 'Có góc phải làm 3 lần hoặc 5 lần mới đúng. Cứ bình tĩnh lặp lại.', from: before(`${ALG.corner} ${ALG.corner} ${ALG.corner}`), glow: 'DFR', follow: ALG.corner, times: 3 },
    { say: 'Tự làm bốn góc trắng.', practice: 2, rounds: 2 },
  ] },
  { id: 'middle', part: 2, icon: '🥪', title: 'Cạnh tầng hai', sub: 'Đưa 4 cạnh từ tầng trên vào giữa, xong hai phần ba khối.', stars: 4, steps: [
    { say: 'Tìm cạnh ở tầng trên không có màu vàng. Xoay tầng trên cho màu mặt trước của nó trùng với tâm, thành một vạch dọc.', from: before(ALG.right), glow: 'FR' },
    { say: 'Màu trên của cạnh giống mặt phải: làm công thức sang phải.', from: before(ALG.right), glow: 'FR', follow: ALG.right },
    { say: 'Màu trên giống mặt trái: làm công thức sang trái, như soi gương.', from: before(ALG.left), glow: 'FL', follow: ALG.left },
    { say: 'Tự làm bốn cạnh tầng hai.', practice: 3, rounds: 2 },
  ] },
  { id: 'ycross', part: 3, icon: '🌟', title: 'Chữ thập vàng', sub: 'Lật các cạnh tầng trên để mặt vàng hiện hình chữ thập.', stars: 3, steps: [
    { say: 'Chỉ nhìn các cạnh vàng ở mặt trên. Nếu thấy một vạch, để vạch nằm ngang.', from: before(ALG.cross), dim: (pc) => pc.p[1] === 1 && pc.kind !== 'goc' },
    { say: 'Công thức: mặt trước quay phải, 4 bước thần kì, mặt trước quay trái.', from: before(ALG.cross), follow: ALG.cross },
    { say: 'Thấy chữ L thì để L ở góc sau bên trái, làm công thức hai lần. Chỉ có chấm thì làm một lần rồi nhìn lại.', from: before(`${ALG.cross} ${ALG.cross}`), follow: ALG.cross, times: 2 },
    { say: 'Tự làm chữ thập vàng.', practice: 4, rounds: 3 },
  ] },
  { id: 'edges', part: 3, icon: '🔄', title: 'Cạnh tầng ba', sub: 'Đổi chỗ các cạnh trên cho màu hông trùng tâm từng mặt.', stars: 3, steps: [
    { say: 'Xoay tầng trên tới khi có đúng hai cạnh trùng màu tâm. Để hai cạnh đúng ở phía sau và bên phải.', from: before(`${ALG.edges} U`), dim: (pc) => pc.kind === 'tam' || (pc.p[1] === 1 && pc.kind === 'canh') },
    { say: 'Làm công thức này, rồi xoay tầng trên cho trùng màu. Hai cạnh sai đã đổi chỗ cho nhau.', from: before(`${ALG.edges} U`), follow: `${ALG.edges} U` },
    { say: 'Hai cạnh đúng nằm đối diện nhau thì làm công thức một lần, rồi xoay tầng trên tìm lại. Em tự làm.', practice: 5, rounds: 3 },
  ] },
  { id: 'place', part: 3, icon: '📍', title: 'Góc đúng chỗ', sub: 'Đưa 4 góc trên về đúng nhà. Vàng chưa ngửa lên cũng được.', stars: 3, steps: [
    { say: 'Góc đúng chỗ là góc có đủ ba màu của ba tâm quanh nó, dù còn xoay sai chiều. Để góc đúng chỗ ở trước bên phải.', from: before(ALG.place), glow: 'UFR' },
    { say: 'Công thức này giữ yên góc đó và đổi chỗ ba góc còn lại.', from: before(ALG.place), glow: 'UFR', follow: ALG.place },
    { say: 'Chưa có góc nào đúng thì làm công thức một lần rồi tìm lại. Em tự làm.', practice: 6, rounds: 3 },
  ] },
  { id: 'twist', part: 3, icon: '🏁', title: 'Lật góc vàng', sub: 'Vặn từng góc cho vàng ngửa lên. Khối hoàn thành!', stars: 4, steps: [
    { say: 'Để góc chưa vàng ở trước bên phải. Lặp công thức 4 bước này tới khi mặt vàng của góc ngửa lên.', from: before(TWIST), glow: 'UFR', follow: T, times: 2 },
    { say: 'Khối trông rối, đừng lo. Chỉ xoay tầng trên để đưa góc khác tới, không xoay cả khối. Rồi lặp tiếp.', from: `${before(TWIST)} ${T} ${T}`, follow: `U ${T} ${T} ${T} ${T} U'` },
    { say: 'Tự làm bước cuối. Nhớ: làm trọn đủ 4 bước rồi mới xoay tầng trên.', practice: 7, rounds: 2 },
  ] },
];
