/**
 * 💡 Vì sao? của từng bước trong 11 bài (lessons.js): WHY[mã bài][số thứ tự bước], null = bước không cần (câu hỏi đã có lời giải thích riêng).
 * Lời là chuỗi, hoặc [tên ô, lời] khi không phải câu Vì sao (dấu hiệu nhận ra). Bước 0 trả lời "học bài này để làm gì". Mọi con số ở đây được kiểm trong scripts/check-rubik.mjs.
 */
import { RULES } from './explain.js';

export const WHY = {
  parts: [
    'Giải Rubik là đưa từng viên về nhà của nó, không phải gom từng ô cùng màu. Biết viên nào là tâm, cạnh, góc thì mới biết nó phải về đâu.',
    'Sáu tâm gắn vào trục bên trong nên chỉ quay tại chỗ. Vì vậy tâm là mốc: nhìn tâm là biết mặt đó sẽ thành màu gì.',
    'Cạnh có hai màu nên nhà của nó nằm giữa đúng hai mặt có tâm mang hai màu ấy. Khối có 12 cạnh.',
    'Góc có ba màu nên nhà của nó là chỗ ba mặt cùng màu gặp nhau. Khối có 8 góc.',
    null, null,
  ],
  turns: [
    'Công thức nào cũng viết bằng chữ cái. Đọc được chữ là làm được mọi công thức. Vàng luôn ở trên thì trái, phải, trước mới không lẫn.',
    'R là chữ đầu của Right, tiếng Anh nghĩa là bên phải. Cả thế giới dùng chung kí hiệu này. Dấu phẩy là xoay ngược lại.',
    'L là Left, bên trái. Chữ trơn là xoay theo kim đồng hồ khi nhìn thẳng vào mặt đó, nên cột trái đi xuống chứ không đi lên.',
    'U là Up, phía trên. Tầng trên là chỗ làm việc: xoay nó để đưa viên tới chỗ bắt đầu, hai tầng dưới không hề bị động tới.',
    'F là Front, phía trước. Em nhìn thẳng vào mặt này nên thấy ngay chiều kim đồng hồ.',
    'D là Down, đáy. B là Back, phía sau. Xoay hai lần là nửa vòng, chiều nào cũng ra như nhau nên số 2 không cần dấu phẩy.',
    'Công thức chỉ viết cho chỗ ở phía trước. Xoay cả khối để đưa chỗ cần sửa ra trước thì khỏi học thêm công thức. Không viên nào bị xáo.',
    'Khi tự giải sẽ không có mũi tên. Đọc được chữ thì em học được công thức ở bất cứ đâu.',
  ],
  magic: [
    'Đưa một góc xuống đáy thì dễ làm hỏng phần đã xong. Bốn bước này đưa góc xuống mà chỉ động tới 7 viên, 13 viên kia còn nguyên.',
    'Mượn rồi trả. R nhấc cột phải lên. U cất góc cũ đi, mang góc mới tới. R’ hạ cột xuống. U’ trả tầng trên về chỗ cũ.',
    'Lần nào cũng đúng những viên đó đổi chỗ và nghiêng đi. Đủ 6 lần thì tất cả về chỗ cũ. Lỡ làm sai số lần cũng không hỏng khối.',
    ['Khi nào dùng?', 'Đáy đã có chữ thập trắng, và một góc có màu trắng nằm ngay trên nhà của nó, ở trước bên phải. Bài Chữ thập vàng dùng lại, chỉ thêm F ở đầu, F’ ở cuối.'],
  ],
  daisy: [
    'Ta giải từ tầng dưới lên, bắt đầu bằng 4 cạnh trắng. Gom chúng quanh tâm vàng trước vì ở trên em nhìn thấy hết, xếp xuống đáy sau.',
    'Cạnh ở tầng giữa nằm trên vòng xoay của mặt bên, nên xoay một phần tư vòng là nó lên tầng trên.',
    'Mặt bên xoay lên thì cánh hoa đang nằm trên mặt đó cũng bị cuốn đi. Để trống chỗ trước thì không mất cánh nào.',
    RULES[0],
  ],
  cross: [
    'Cạnh trắng có hai màu nên phải đúng cả hai. Trắng nằm ở đáy mà màu hông lệch tâm thì cạnh vẫn đang ở nhầm nhà.',
    'Xoay hai lần là nửa vòng: cạnh lộn từ trên xuống đáy, còn màu hông vẫn ở mặt trước nên vẫn trùng tâm.',
    'Xoay cả khối không làm viên nào đổi chỗ, nên cạnh đã xuống đáy vẫn đúng. Vì vậy cứ làm từng cạnh một.',
    RULES[1],
  ],
  corners: [
    'Đáy đã có chữ thập trắng, thêm 4 góc nữa là xong tầng một. Ba màu của góc cho biết nhà của nó, không phải đoán.',
    'Chỉ xoay mặt phải thì góc xuống được, nhưng chữ thập trắng hỏng theo. 4 bước thần kì mượn cột phải rồi trả lại, chữ thập còn nguyên.',
    ['Làm mấy lần?', 'Nhìn ô trắng của góc đang ở trên nhà. Ô trắng ở bên phải: 1 lần. Ngửa lên trên: 3 lần. Ở phía trước: 5 lần.'],
    RULES[2],
  ],
  middle: [
    'Tầng hai đã có sẵn 4 tâm, chỉ thiếu 4 cạnh. Cạnh có màu vàng là của tầng ba, nên ta chỉ tìm cạnh không có vàng.',
    'Đẩy thẳng cạnh vào thì góc trắng bên dưới bật ra. Vì vậy ta nhấc góc trắng lên, ghép với cạnh thành một đôi, rồi đưa cả đôi vào.',
    'Bên trái là bên phải soi gương: đổi R thành L, xuôi thành ngược. Hiểu một công thức là có luôn công thức kia.',
    RULES[3],
  ],
  ycross: [
    'Hai tầng dưới đã xong, từ giờ công thức phải giữ nguyên chúng. Ta lo 4 cạnh vàng trước, góc để sau, nên công thức ngắn và dễ nhớ.',
    'F mở ra, 4 bước thần kì ở giữa, F’ đóng lại. Mọi thứ mượn ra đều được trả về, nên hai tầng dưới còn nguyên.',
    'Số cạnh vàng ngửa lên chỉ có thể là 0, 2 hoặc 4. Để đúng hướng thì mỗi lần làm lên một bậc: chấm, chữ L, vạch, chữ thập.',
    RULES[4],
  ],
  edges: [
    'Bốn cạnh vàng đã ngửa lên nhưng có thể nằm nhầm nhà. Màu hông trùng với tâm thì cạnh mới đúng nhà.',
    'Hai cạnh ở phía sau và bên phải về lại chỗ cũ, hai cạnh kia đổi chỗ cho nhau. Vì vậy phải để hai cạnh đúng ở phía sau và bên phải.',
    RULES[5],
  ],
  place: [
    'Chỉ còn 4 góc vàng. Đưa góc về đúng nhà trước, xoay cho đúng chiều sau. Làm từng việc một thì công thức nào cũng ngắn.',
    'Ba góc chạy vòng tròn, còn mọi cạnh đều về chỗ cũ. Vì vậy chữ thập vàng và hai tầng dưới còn nguyên.',
    RULES[6],
  ],
  twist: [
    'Mọi góc đã về đúng nhà, chỉ còn vài góc nghiêng sai. Cứ làm công thức 2 lần thì góc đó nghiêng đi một nấc ngay tại chỗ.',
    'Hai tầng dưới chỉ rối tạm. Cộng số lần lặp của mọi góc luôn được 6 hoặc 12, mà cứ đủ 6 lần thì phần rối tự về như cũ.',
    RULES[7],
  ],
};
