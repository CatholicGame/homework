# 🧊 Tập xoay Rubik 3×3

Thẻ `rubik` ở tab 🎮 Trò chơi, lớp 1–5. Cờ `RUBIK` trong `src/data/features.js` (đã bật cho mọi người 2026-12-26).

## Cách giải
Tầng này tới tầng kia, vàng luôn ở trên, không bao giờ lật khối. Muốn làm mặt khác thì xoay cả khối (↻).

| Bài | Nội dung | Công thức |
|---|---|---|
| 1 Khối có gì? | tâm, cạnh, góc | |
| 2 Cầm và xoay | kí hiệu R L U D F B, dấu phẩy, số 2 | |
| 3 4 bước thần kì | lặp 6 lần thì về như cũ | R U R' U' |
| 4 Bông cúc | 4 cạnh trắng quanh tâm vàng | |
| 5 Chữ thập trắng | trùng màu hông rồi hạ xuống đáy | F2 |
| 6 Góc trắng | góc ở trên nhà, lặp tới khi vào đúng | R U R' U' |
| 7 Cạnh tầng hai | sang phải / sang trái | U R U' R' U' F' U F / U' L' U L U F U' F' |
| 8 Chữ thập vàng | chấm, chữ L sau trái, vạch ngang | F R U R' U' F' |
| 9 Cạnh tầng ba | hai cạnh đúng ở sau và phải | R U R' U R U2 R', rồi U |
| 10 Góc đúng chỗ | góc đúng ở trước phải | U R U' L' U R' U' L |
| 11 Lật góc vàng | lặp, chỉ xoay tầng trên để đổi góc | R' D' R D |
| 🏆 Giải cả khối | khối trộn, 8 chặng, đồng hồ, kỉ lục | |

## Một bài học
Xem mẫu → làm theo mũi tên (sai thì khối tự quay lại) → tự làm 2 hoặc 3 khối trộn dở đúng chặng của bài.

- 💡 Gợi ý: `solver.js` tìm việc nhỏ kế tiếp từ trạng thái hiện tại. Bé đang đi đúng dãy thì chỉ tiếp; đang dở một dãy khác thì khối lùi về mốc an toàn gần nhất rồi chỉ.
- Xoay bằng cách kéo trên khối, bấm nút, hoặc phím R L U D F B Y (giữ Shift = chiều ngược).
- Kéo nền để nhìn quanh, 👀 để nhìn mặt sau và đáy.
- Sao: một lần mỗi bài, khoá `rubik<lớp>:<bài>`. Tiến độ: `rubik-v1`, đồng bộ đám mây.

## Kiểm
- `node scripts/check-rubik.mjs [số khối]`: phép xoay, bộ giải trên khối trộn ngẫu nhiên, trạng thái và công thức trong bài.
- `scripts/rubik-dev.html?id=corners&step=3`: mở thẳng một bước (`id=full`: giải cả khối).

## 🎨 Khối của em (nhập màu khối thật)
1. Tô 6 mặt, thẳng trên khối 3D: khối tự xoay tới mặt đang tô đúng cách cầm khối thật, kéo để nhìn quanh. Nút ▦ đổi sang bảng phẳng từng mặt; ở đó bốn dải quanh ô là màu tâm của mặt kề, để cầm khối đúng chiều. Khối có tâm đỏ và cam đổi bên: chạm ô giữa của mặt đó.
2. Kiểm tra (`validate.js`): khối nhỏ không tồn tại hoặc trùng thì viền hồng đúng các khối nhỏ đó; màu hợp lệ mà không thể giải (góc bị vặn, lắp sai) thì báo riêng.
3. Chỉ từng bước: bé xoay khối thật rồi bấm Đã xoay. Hình không bao giờ tự lùi, vì khối thật không lùi theo; xoay khác lời chỉ thì app chỉ tiếp từ trạng thái mới.

Khối đang tô và đang giải dở lưu trên máy (`rubik-own`), không đồng bộ. Chưa hỗ trợ khối có bộ màu khác (vd. trắng đối diện xanh dương).
