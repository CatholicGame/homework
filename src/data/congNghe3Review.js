/**
 * Đề cương môn Công nghệ lớp 3, cuối kì 1 (docs/lop_3/tin_học_cong_nghe/đề_cương_công_nghệ_3.docx), sách Kết nối tri thức.
 * Đề không kèm đáp án: đáp án và lời giải thích tự soạn theo SGK. Hình trong đề vẽ lại (congNghe3Review/pics.js).
 *
 * LESSONS: kiến thức 6 bài (Bài 1–6) để ôn trước khi làm.
 * SHEETS: các phần của đề cương; mỗi câu { n, type, q, bai, why, ... }. Dạng câu:
 *   choose  { o: [...], a: số | [các đáp án được chấp nhận], pic?, opics?: [tên hình cho từng đáp án] }
 *   ds      { rows: [{ t, a: true|false }] }                     Đúng ghi Đ, sai ghi S
 *   label   { pic, spots: [{ name, x, y }] }                     chạm tên rồi chạm chấm trên hình (x, y theo viewBox của hình)
 *   match   { left: [...], right: [...], a: [left i → right j] }
 *   order   { steps: [đúng thứ tự], extra?: [bước nhiễu] }        chạm lần lượt để đánh số
 *   check   { rows: [{ t, a: true|false }], head?, need? }         đánh dấu X; need: phải chọn đúng need ô
 *   fill    { text: 'câu có {0} {1}', words: [...], a: [từ đúng cho từng chỗ trống] }
 *   reason  { opics, reasons: [{ t, fan: chỉ số quạt hợp | -1 }] }  chọn quạt rồi chọn lí do
 *   model: bài mẫu (câu tự luận) hiện sau khi chấm.
 */

/** Bộ phận quạt điện và đèn học, toạ độ theo hình tự vẽ (pics.js FAN_BOX / LAMP_BOX). */
export const FAN_PARTS = [
  { name: 'Cánh quạt', x: 180, y: 143, fn: 'Quay để tạo ra gió.' },
  { name: 'Lồng quạt', x: 73, y: 53, fn: 'Bảo vệ cánh quạt và người sử dụng.' },
  { name: 'Hộp động cơ quạt', x: 266, y: 122, fn: 'Chứa động cơ làm cánh quạt quay.' },
  { name: 'Tuốc năng', x: 270, y: 66, fn: 'Bộ phận điều khiển: làm quạt quay qua lại để gió thổi nhiều hướng.' },
  { name: 'Thân quạt', x: 251, y: 262, fn: 'Đỡ hộp động cơ và cánh quạt, chỉnh được độ cao.' },
  { name: 'Đế quạt', x: 128, y: 344, fn: 'Giúp quạt đứng vững.' },
  { name: 'Các nút điều khiển', x: 182, y: 324, fn: 'Bộ phận điều khiển: bật, tắt, chọn tốc độ quạt.' },
  { name: 'Dây nguồn', x: 343, y: 352, fn: 'Nối quạt với nguồn điện.' },
];
export const LAMP_PARTS = [
  { name: 'Thân đèn', x: 112, y: 212, fn: 'Giữ bóng đèn và chụp đèn, có thể điều chỉnh hướng chiếu sáng của đèn.' },
  { name: 'Công tắc', x: 189, y: 265, fn: 'Bật, tắt, điều chỉnh độ sáng của đèn.' },
  { name: 'Bóng đèn', x: 215, y: 121, fn: 'Phát ra ánh sáng.' },
  { name: 'Chụp đèn', x: 222, y: 86, fn: 'Bảo vệ bóng đèn, tập trung ánh sáng và chống chói mắt.' },
  { name: 'Đế đèn', x: 84, y: 282, fn: 'Giúp đèn đứng vững trên mặt bàn.' },
  { name: 'Dây nguồn', x: 30, y: 282, fn: 'Nối đèn học với nguồn điện.' },
];

export const LESSONS = [
  { n: 1, icon: '🌳', title: 'Tự nhiên và công nghệ', color: '#16A34A',
    points: [
      ['Tự nhiên', 'là những thứ có sẵn, không do con người làm ra: cây cối, sông suối, đất đá, con vật, mặt trời.'],
      ['Sản phẩm công nghệ', 'là những thứ do con người làm ra: đèn học, quạt điện, ti vi, ra-đi-ô, tủ lạnh, nồi cơm điện, xe đạp.'],
      ['Sản phẩm công nghệ trong gia đình', 'phục vụ các nhu cầu <b>ăn, mặc, nghỉ ngơi, học tập và giải trí</b> của con người.'],
      ['Tủ lạnh', 'làm lạnh, giữ thức ăn tươi lâu hơn. Nồi cơm điện nấu chín cơm. Máy giặt giặt quần áo.'],
      ['Dùng đúng cách', 'Dùng sản phẩm công nghệ <b>không đúng cách</b> có thể làm hỏng sản phẩm và ảnh hưởng đến <b>sức khoẻ, tính mạng</b> của con người.'],
    ], lab: 'sort', pics: ['fridge'] },
  { n: 2, icon: '💡', title: 'Sử dụng đèn học', color: '#F59E0B',
    points: [
      ['Tác dụng', 'Đèn học cung cấp ánh sáng giúp em học tập, đọc sách vào buổi tối hoặc nơi thiếu ánh sáng.'],
      ['Các bộ phận', 'Thân đèn, công tắc, bóng đèn, chụp đèn, đế đèn, dây nguồn. Chạm vào từng bộ phận trên hình để xem chức năng.'],
      ['Các bước sử dụng', '① Đặt đèn đúng vị trí → ② Bật đèn → ③ Điều chỉnh độ sáng và hướng chiếu sáng → ④ Tắt đèn khi không sử dụng.'],
      ['Đặt đèn', 'Đặt đèn ở vị trí <b>chắc chắn</b>, phía bên <b>trái</b> người học (em viết tay phải thì bóng tay không che chữ). Chỉnh hướng chiếu để ánh sáng không <b>chiếu thẳng</b> vào mắt.'],
      ['An toàn', 'Không đặt đèn nơi ẩm ướt, không sờ vào bóng đèn khi đèn đang sáng hoặc vừa tắt (rất nóng), không chạm tay ướt vào đèn, dây điện.'],
    ], lab: 'lamp' },
  { n: 3, icon: '🌀', title: 'Sử dụng quạt điện', color: '#0EA5E9',
    points: [
      ['Tác dụng', 'Quạt điện <b>tạo ra gió, giúp làm mát</b>.'],
      ['Các bộ phận', 'Chạm vào từng bộ phận trên hình để xem tác dụng. <b>Lồng quạt</b> bảo vệ cánh quạt và người sử dụng. <b>Tuốc năng</b> làm quạt quay qua lại.'],
      ['Một số loại quạt', 'Quạt bàn, quạt cây (quạt đứng), quạt trần, quạt treo tường, quạt hộp, quạt cầm tay. <b>Quạt không cánh</b> được chế tạo năm 2009.'],
      ['Các bước sử dụng', '① Đặt quạt → ② Bật quạt → ③ Điều chỉnh tốc độ quạt và hướng gió → ④ Tắt quạt.'],
      ['An toàn', 'Đặt quạt chắc chắn, xa đồ vật dễ cuốn vào cánh quạt, không để nơi ẩm ướt, nhiều bụi. Không cho tay vào lồng quạt, không di chuyển quạt khi quạt đang quay, không để quạt thổi thẳng vào người lâu. Quạt kêu to, có mùi khét thì báo ngay người lớn.'],
    ], lab: 'fan' },
  { n: 4, icon: '📻', title: 'Sử dụng máy thu thanh', color: '#8B5CF6',
    points: [
      ['Đài phát thanh', 'là nơi sản xuất các chương trình phát thanh và phát tín hiệu qua ăng ten (ví dụ: Đài Tiếng nói Việt Nam, kênh VOV1, VOV2, VOV3).'],
      ['Máy thu thanh', 'còn gọi là <b>ra-đi-ô</b>: thiết bị thu nhận tín hiệu truyền thanh qua ăng ten và phát ra loa để em nghe.'],
      ['Sử dụng', 'Bật máy → chọn kênh (dò đài) → chỉnh âm lượng vừa đủ nghe → tắt máy khi nghe xong.'],
    ], lab: 'radio' },
  { n: 5, icon: '📺', title: 'Sử dụng máy thu hình', color: '#EF4444',
    points: [
      ['Đài truyền hình', 'là nơi sản xuất các chương trình truyền hình và phát tín hiệu truyền hình qua ăng ten.'],
      ['Máy thu hình (ti vi)', 'dùng để <b>thu tín hiệu truyền hình</b>, phát ra hình ảnh và âm thanh.'],
      ['Xem ti vi đúng cách', 'Ngồi ngay ngắn ở vị trí chính diện, ngang tầm mắt, cách ti vi một khoảng phù hợp (theo hướng dẫn của nhà sản xuất). Chỉnh âm lượng vừa đủ nghe. Chọn kênh, chương trình phù hợp lứa tuổi. Không xem quá lâu, không bắt chước hành động nguy hiểm trên ti vi.'],
    ], lab: 'tv' },
  { n: 6, icon: '⚠️', title: 'An toàn với môi trường công nghệ trong gia đình', color: '#DC2626',
    points: [
      ['Nguy hiểm có thể gặp', '<b>Điện giật</b> (ổ điện, dây điện hở), <b>bỏng</b> (bàn là, nồi cơm, bếp, bóng đèn nóng), <b>cháy nổ</b> (bình ga, đồ điện quá nóng), đứt tay (dao, quạt đang quay).'],
      ['Nhãn cảnh báo', 'Hình tam giác vàng viền đen có <b>tia sét</b> là cảnh báo <b>có điện</b>, nguy hiểm, không chạm vào.'],
      ['Khi có tình huống không an toàn', 'Em <b>tránh xa</b> nơi nguy hiểm và <b>báo ngay cho người lớn</b>. Không tự sửa đồ điện. Khi có cháy thì gọi người lớn, gọi <b>114</b>.'],
    ], lab: 'hazard', pics: ['signs'] },
];

const why = (s) => s;

const P1 = [
  { n: 1, type: 'choose', bai: 1, q: 'Những sản phẩm công nghệ trong gia đình thường dùng để phục vụ các nhu cầu gì của con người?',
    o: ['Nhu cầu ăn, mặc.', 'Nhu cầu nghỉ ngơi, học tập và giải trí.', 'Nhu cầu ăn, mặc, nghỉ ngơi, học tập và giải trí.'], a: 2,
    why: why('Sản phẩm công nghệ trong gia đình phục vụ đủ các nhu cầu: ăn, mặc, nghỉ ngơi, học tập và giải trí. A và B mới nói một phần.') },
  { n: 2, type: 'choose', bai: 2, q: 'Khi sử dụng đèn học, cần:',
    o: ['Đặt đèn trên bề mặt bàn bị ướt.', 'Tắt đèn khi không sử dụng.', 'Điều chỉnh độ cao, độ sáng và hướng chiếu sáng của đèn cho phù hợp.'], a: [2, 1],
    why: why('Chỉ A là sai (để đèn chỗ ướt dễ bị điện giật). B và C đều là việc cần làm; đáp án thường chọn là C.') },
  { n: 3, type: 'choose', bai: 3, q: 'Quạt điện có tác dụng:', o: ['Tạo ra gió.', 'Tạo ra gió, giúp làm mát.', 'Giúp làm mát.'], a: 1,
    why: why('Quạt điện tạo ra gió và nhờ có gió nên giúp làm mát. B nói đủ cả hai ý.') },
  { n: 4, type: 'choose', bai: 4, q: 'Máy thu thanh còn gọi là gì?', o: ['ti-vi.', 'ka-ra-o-ke.', 'ra-đi-ô.'], a: 2,
    why: why('Máy thu thanh còn gọi là ra-đi-ô (radio). Ti-vi là máy thu hình.') },
  { n: 5, type: 'choose', bai: 3, q: 'Bộ phận lồng quạt có tác dụng gì?', o: ['Bảo vệ cánh quạt và người sử dụng.', 'Chứa động cơ.', 'Giúp quạt đứng vững.'], a: 0, pic: 'fanCage',
    why: why('Lồng quạt bao quanh cánh quạt: bảo vệ cánh quạt và giữ cho tay người không chạm vào cánh đang quay. Chứa động cơ là hộp động cơ, giúp quạt đứng vững là đế quạt.') },
  { n: 6, type: 'choose', bai: 1, q: 'Nếu sử dụng sản phẩm công nghệ không đúng cách có thể xảy ra điều gì?',
    o: ['Gây nguy hiểm cho con người.', 'Gây tử vong.', 'Gây hại cho sản phẩm và ảnh hưởng đến sức khoẻ, tính mạng của con người.'], a: 2,
    why: why('Dùng sai cách vừa làm hỏng sản phẩm, vừa ảnh hưởng đến sức khoẻ, tính mạng con người. C nói đầy đủ nhất.') },
  { n: 7, type: 'choose', bai: 5, q: 'Khi xem truyền hình, em sẽ ngồi như thế nào?', o: ['Ngồi gần sát ti-vi.', 'Ngồi rất xa ti-vi.', 'Ngồi xem vừa với khoảng cách và tầm mắt khi xem.'], a: 2, pic: 'tvSeat',
    why: why('Ngồi sát ti vi hại mắt, ngồi quá xa thì khó nhìn. Em ngồi cách vừa phải, ngang tầm mắt.') },
  { n: 8, type: 'choose', bai: 5, q: 'Máy thu hình được dùng để:', o: ['Sản xuất các chương trình truyền hình.', 'Phát tín hiệu truyền hình.', 'Thu tín hiệu truyền hình.'], a: 2,
    why: why('Sản xuất chương trình và phát tín hiệu là việc của đài truyền hình. Máy thu hình (ti vi) thu tín hiệu rồi phát ra hình ảnh, âm thanh.') },
  { n: 9, type: 'choose', bai: 2, q: 'Những việc <b>không nên</b> làm khi sử dụng đèn học là:',
    o: ['Đặt đèn ở vị trí chắc chắn.', 'Điều chỉnh hướng chiếu sáng để ánh sáng không gây chói mắt.', 'Sờ tay vào bóng đèn khi đèn đang sáng hoặc vừa tắt.'], a: 2,
    why: why('Bóng đèn đang sáng hoặc vừa tắt rất nóng, sờ vào dễ bị bỏng. A và B là việc nên làm.') },
  { n: 10, type: 'choose', bai: 1, q: 'Quan sát hình ảnh dưới đây, mô tả tác dụng chính của sản phẩm công nghệ?', pic: 'fridge',
    o: ['Làm lạnh, giữ đồ ăn tươi lâu hơn.', 'Chứa được nhiều đồ ăn.', 'Tạo ra nước uống.'], a: 0,
    why: why('Đây là tủ lạnh. Tác dụng chính của tủ lạnh là làm lạnh để giữ thức ăn tươi lâu hơn.') },
  { n: 11, type: 'choose', bai: 6, q: 'Nhãn nào dưới đây dùng để cảnh báo có điện?', o: ['', '', ''], opics: ['signVolt', 'signHand', 'signGas'], a: 0,
    why: why('Nhãn A có tia sét: cảnh báo có điện. Nhãn B cảnh báo kẹp tay, nhãn C cảnh báo bình khí ga.') },
];

const P2 = [
  { n: 12, type: 'ds', bai: 3, q: 'Đúng ghi Đ, sai ghi S vào ô trống:',
    rows: [
      { t: 'Tuốc năng là một bộ phận của chiếc quạt điện.', a: true },
      { t: 'Đài phát thanh còn gọi là ra-đi-ô.', a: false },
      { t: 'Chụp đèn để bảo vệ bóng đèn, tập trung ánh sáng và chống mỏi mắt.', a: true },
      { t: 'Quạt không cánh được chế tạo ra từ năm 2009.', a: true },
    ],
    why: why('b sai: <b>máy thu thanh</b> mới gọi là ra-đi-ô; đài phát thanh là nơi làm ra chương trình. a, c, d đúng: tuốc năng làm quạt quay qua lại, chụp đèn tập trung ánh sáng và chống chói mắt, quạt không cánh có từ năm 2009.') },
  { n: 13, type: 'label', bai: 3, q: 'Em hãy nối tên các bộ phận với các bộ phận tương ứng trên hình ảnh của quạt điện.', pic: 'fan',
    spots: FAN_PARTS.map(({ name, x, y }) => ({ name, x, y })),
    why: why('Lồng quạt bọc ngoài, cánh quạt ở trong lồng, hộp động cơ phía sau cánh, tuốc năng là núm trên hộp động cơ, thân quạt nối với đế, nút điều khiển nằm trên đế, dây nguồn cắm vào ổ điện.') },
  { n: 14, type: 'order', bai: 2, q: 'Trình tự các thao tác khi sử dụng đèn là: chạm lần lượt các thao tác theo đúng thứ tự.',
    steps: ['Đặt đèn đúng vị trí', 'Bật đèn', 'Điều chỉnh độ sáng và hướng chiếu sáng', 'Tắt đèn khi không sử dụng'],
    why: why('Phải đặt đèn chắc chắn trước, rồi mới bật, bật lên mới chỉnh được độ sáng và hướng chiếu, học xong thì tắt.') },
  { n: 15, type: 'check', bai: 3, q: 'Đánh dấu X vào ô chỉ những việc <b>nên làm</b> khi sử dụng quạt điện:', head: 'Nên làm',
    rows: [
      { t: 'Không để quạt gần các đồ vật dễ bị quấn vào cánh quạt.', a: true },
      { t: 'Không để quạt nơi ẩm ướt, nhiều bụi.', a: true },
      { t: 'Di chuyển quạt khi quạt đang quay.', a: false },
      { t: 'Bật quạt hướng thẳng vào người trong thời gian dài.', a: false },
      { t: 'Báo cho người lớn khi quạt có dấu hiệu bất thường.', a: true },
    ],
    why: why('Di chuyển quạt đang quay dễ đổ, kẹp tay; quạt thổi thẳng vào người lâu dễ bị ốm. Ba việc còn lại là nên làm.') },
  { n: 16, type: 'order', bai: 3, q: 'Đánh số thứ tự đúng trình tự các thao tác sử dụng quạt điện: chạm lần lượt theo đúng thứ tự.',
    steps: ['Đặt quạt', 'Bật quạt', 'Điều chỉnh tốc độ quạt và hướng gió', 'Tắt quạt'],
    why: why('Đặt quạt chỗ chắc chắn → bật quạt → chỉnh tốc độ, hướng gió cho vừa → dùng xong thì tắt.') },
  { n: 17, type: 'check', bai: 5, q: 'Đánh dấu X vào ô trống phù hợp với hành động xem ti vi <b>đúng cách</b>:', head: 'Phù hợp',
    rows: [
      { t: 'Ngồi xem ti vi ở vị trí chính diện và ngang tầm mắt.', a: true },
      { t: 'Bắt chước hành động nguy hiểm trên ti vi.', a: false },
      { t: 'Ngồi xem ti vi càng gần càng tốt.', a: false },
      { t: 'Chọn kênh truyền hình phù hợp với lứa tuổi.', a: true },
      { t: 'Điều chỉnh âm lượng vừa đủ nghe.', a: true },
      { t: 'Ngồi cách ti vi một khoảng theo hướng dẫn của nhà sản xuất.', a: true },
    ],
    why: why('Không bắt chước hành động nguy hiểm, không ngồi quá gần (hại mắt). Bốn việc còn lại là xem ti vi đúng cách.') },
  { n: 18, type: 'match', bai: 2, q: 'Nối tên các bộ phận chính của đèn học với chức năng của chúng cho phù hợp.', pic: 'lamp',
    left: ['Thân đèn', 'Công tắc', 'Bóng đèn', 'Chụp đèn', 'Đế đèn', 'Dây nguồn'],
    right: ['Bật, tắt, điều chỉnh độ sáng của đèn', 'Phát ra ánh sáng', 'Giúp đèn đứng vững trên mặt bàn', 'Bảo vệ bóng đèn, tập trung ánh sáng và chống chói mắt', 'Nối đèn học với nguồn điện', 'Giữ bóng đèn và chụp đèn, có thể điều chỉnh hướng chiếu sáng của đèn'],
    a: [5, 0, 1, 3, 2, 4],
    why: why('Công tắc để bật, tắt; bóng đèn phát sáng; chụp đèn bao quanh bóng để tập trung ánh sáng; thân đèn giữ bóng và chụp, bẻ được để đổi hướng chiếu; đế giúp đèn đứng vững; dây nguồn nối với ổ điện.') },
  { n: 19, type: 'fill', bai: 4, q: 'Điền từ thích hợp (Máy thu thanh, Đài truyền hình) để hoàn thiện câu:',
    text: '{0} là nơi sản xuất các chương trình truyền hình và phát tín hiệu truyền hình qua ăng ten.\n{1} là thiết bị thu nhận các tín hiệu truyền thanh qua ăng ten và phát ra loa.',
    words: ['Máy thu thanh', 'Đài truyền hình'], a: ['Đài truyền hình', 'Máy thu thanh'],
    why: why('Đài truyền hình làm ra chương trình và phát tín hiệu. Máy thu thanh (ra-đi-ô) thu tín hiệu và phát ra loa.') },
  { n: 20, type: 'fill', bai: 2, q: 'Chọn từ gợi ý và điền vào chỗ trống cho phù hợp:',
    text: 'Đặt đèn học ở vị trí {0} phía bên {1} người học. Điều chỉnh hướng chiếu sáng để ánh sáng không {2} vào mắt, gây chói mắt.',
    words: ['trái', 'phải', 'chắc chắn', 'chiếu thẳng', 'điều chỉnh'], a: ['chắc chắn', 'trái', 'chiếu thẳng'],
    why: why('Đặt đèn chắc chắn để không đổ. Để đèn bên trái thì bàn tay phải đang viết không che bóng lên chữ. Ánh sáng chiếu thẳng vào mắt làm chói mắt.') },
];

const P3 = [
  { n: 1, type: 'order', bai: 2, q: 'Hãy nêu các bước sử dụng đèn học đúng cách và an toàn? Chạm chọn các bước theo đúng thứ tự (có 2 thẻ là việc không nên làm).',
    steps: ['Đặt đèn ở vị trí chắc chắn, phía bên trái người học', 'Bật công tắc cho đèn sáng', 'Điều chỉnh độ cao, độ sáng và hướng chiếu sáng cho phù hợp', 'Tắt đèn khi không sử dụng'],
    extra: ['Sờ tay vào bóng đèn để xem đèn nóng chưa', 'Đặt đèn ở mép bàn, gần cốc nước'],
    model: 'Bước 1: Đặt đèn ở vị trí chắc chắn, phía bên trái người học.\nBước 2: Bật công tắc cho đèn sáng.\nBước 3: Điều chỉnh độ cao, độ sáng và hướng chiếu sáng cho phù hợp, ánh sáng không chiếu thẳng vào mắt.\nBước 4: Tắt đèn khi không sử dụng.\nAn toàn: không để đèn chỗ ướt, không sờ vào bóng đèn đang sáng hoặc vừa tắt, không chạm tay ướt vào đèn và dây điện.',
    why: why('Không sờ vào bóng đèn (dễ bỏng) và không để đèn ở mép bàn, gần nước (dễ đổ, dễ bị điện giật).') },
  { n: 2, type: 'check', bai: 6, q: 'Khi có tình huống không an toàn xảy ra, em cần làm gì? Đánh dấu X vào những việc em nên làm.', head: 'Nên làm',
    rows: [
      { t: 'Tránh xa nơi đang xảy ra nguy hiểm.', a: true },
      { t: 'Báo ngay cho bố mẹ hoặc người lớn ở gần.', a: true },
      { t: 'Lại gần để xem cho rõ.', a: false },
      { t: 'Tự sửa ổ điện, dây điện bị hở.', a: false },
      { t: 'Khi có cháy, nhờ người lớn gọi số 114.', a: true },
      { t: 'Dội nước vào ổ điện đang bốc khói.', a: false },
    ],
    model: 'Khi có tình huống không an toàn, em cần tránh xa nơi nguy hiểm và báo ngay cho bố mẹ, người lớn để xử lí. Không tự sửa đồ điện, không lại gần. Khi có cháy thì nhờ người lớn gọi 114.',
    why: why('Lại gần, tự sửa đồ điện hay dội nước vào ổ điện đều rất nguy hiểm (nước dẫn điện).') },
  { n: 3, type: 'reason', bai: 3, q: 'Nếu được chọn một trong những chiếc quạt điện sau đây dùng cho góc học tập của mình, em sẽ chọn chiếc quạt số mấy? Tại sao?',
    opics: ['fanHand', 'fanCeiling', 'fanStand'],
    reasons: [
      { t: 'Quạt nhỏ gọn, để trên bàn hoặc cầm tay được, đủ mát cho một người ngồi học, ít tốn điện.', fan: 0 },
      { t: 'Quạt đứng chỉnh được độ cao, hướng gió và tốc độ, đặt cạnh bàn học được.', fan: 2 },
      { t: 'Quạt to, đẹp nhất nên chắc chắn mát nhất.', fan: -1 },
      { t: 'Quạt có đèn chùm nên vừa mát vừa đủ sáng để học.', fan: -1 },
    ],
    model: 'Em chọn quạt số 3 (quạt đứng) vì quạt đặt được cạnh bàn học, chỉnh được độ cao, hướng gió và tốc độ cho vừa. (Chọn quạt số 1 cũng được: quạt nhỏ gọn, đủ mát cho một người, ít tốn điện.) Quạt số 2 là quạt trần có đèn chùm, phải lắp trên trần, to và đắt, đèn chùm không thay được đèn học.',
    why: why('Quạt số 2 là quạt trần, phải lắp trên trần nhà, không hợp với góc học tập; đèn chùm không phải đèn học. Quạt 1 hoặc quạt 3 đều hợp, lí do phải đúng với chiếc quạt em chọn.') },
  { n: 4, type: 'check', bai: 5, q: 'Em hãy đọc thông tin trong hình và chọn <b>4 chương trình</b> truyền hình phù hợp với em.', need: 4, layout: 'tv',
    groups: [
      { ch: 'VTV3', rows: [0, 1, 2, 3] }, { ch: 'VTV1', rows: [4, 5, 6, 7] }, { ch: 'VTV6', rows: [8, 9, 10, 11] }, { ch: 'VTV7', rows: [12, 13, 14] },
    ],
    rows: [
      { t: 'Thời sự', at: '19:00', a: false }, { t: 'V – Việt Nam', at: '19:55', a: false }, { t: 'Giọng hát Việt nhí', at: '20:00', a: true }, { t: 'Ký ức vui vẻ', at: '21:10', a: false },
      { t: 'Nhịp đập thể thao', at: '06:00', a: false }, { t: 'Khám phá thế giới', at: '08:45', a: true }, { t: 'Bữa trưa vui vẻ', at: '12:00', a: false }, { t: 'Quán thanh xuân', at: '20:14', a: false },
      { t: 'Chào buổi sáng', at: '05:30', a: false }, { t: 'Báo chí toàn cầu', at: '07:00', a: false }, { t: 'Cặp lá yêu thương', at: '10:28', a: false }, { t: 'Chuyển động 24h', at: '11:20', a: false },
      { t: 'Học cùng con', at: '17:00', a: true }, { t: 'Baby on the way', at: '17:30', a: false }, { t: 'Học thông qua chơi', at: '17:45', a: true },
    ],
    model: '4 chương trình phù hợp với em: Giọng hát Việt nhí (VTV3), Khám phá thế giới (VTV1), Học cùng con và Học thông qua chơi (VTV7).',
    why: why('Chương trình phù hợp là chương trình dành cho thiếu nhi hoặc giúp em học hỏi, vào giờ không quá khuya. Thời sự, thể thao, chương trình cho người lớn hay chiếu muộn (sau 21 giờ) không dành cho em.') },
];

const D1 = { id: 'trac-nghiem', icon: '🔘', color: '#2563EB', title: 'Khoanh đáp án đúng', desc: 'Câu 1–11, chọn A, B hoặc C', parts: [{ title: 'I. Khoanh vào đáp án đúng', items: P1 }] };
const D2 = { id: 'thuc-hanh', icon: '🔗', color: '#0D9488', title: 'Đúng sai, nối, sắp xếp, điền từ', desc: 'Câu 12–20', parts: [{ title: 'I. Trắc nghiệm (tiếp)', items: P2 }] };
const D3 = { id: 'tu-luan', icon: '✍️', color: '#9333EA', title: 'Tự luận', desc: '4 câu, có bài mẫu sau khi chấm', parts: [{ title: 'II. Tự luận', items: P3 }] };
const FULL = { id: 'toan-bo', icon: '🏁', color: '#DC2626', title: 'Làm cả đề cương', desc: '20 câu trắc nghiệm và 4 câu tự luận như đề thi', parts: [{ title: 'I. Trắc nghiệm', items: [...P1, ...P2] }, { title: 'II. Tự luận', items: P3 }] };

export const SHEETS = [D1, D2, D3, FULL];
