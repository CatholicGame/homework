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

## Giao diện
Theo màn tập 3D của bệnh nhân trong VTG-Admin (`src/assets/styles/sport*.scss`, `src/coach3d/ui`), bản sáng: tiêu đề và nút chữ Barlow Condensed nghiêng đậm viết hoa, lời đọc chữ Inter, điểm nhấn vàng `#FFD21F`, nút vát xéo, thẻ cắt góc, khối trên sân khấu tối. Lộ trình là 12 thẻ đều nhau (11 bài và Giải cả khối): hình khối ở `rubik/pics.js` vẽ từ trạng thái thật, chỉ sáng các ô bài đó dạy, kèm một câu ý nghĩa (`sub` trong `lessons.js`); thêm bài thì thêm hình ở `SPEC`. Màu nằm ở biến `--rb-*` đầu `src/styles/rubik.css`. Không dùng emoji: mọi biểu tượng lấy từ `rubik/icons.js` (nét 2.2, ăn theo màu chữ), khối vẽ bằng `cubePic` trong `pics.js`. Nền các màn là một màu phẳng.

## Kiểm
- `node scripts/check-rubik.mjs [số khối]`: phép xoay, bộ giải trên khối trộn ngẫu nhiên, trạng thái và công thức trong bài.
- `scripts/rubik-dev.html?id=corners&step=3`: mở thẳng một bước (`id=full`: giải cả khối).

## 🎨 Khối của em (nhập màu khối thật)
Lần đầu vào thì chọn 📷 Chụp 6 mặt hoặc 🎨 Tô từng ô. Chụp xong vẫn qua màn tô để so và sửa.

1. Tô 6 mặt, thẳng trên khối 3D: khối tự xoay tới mặt đang tô đúng cách cầm khối thật, kéo khối sang mặt nào thì chọn luôn mặt đó (ô mặt bên dưới đổi theo). Nút ▦ đổi sang bảng phẳng từng mặt; ở đó bốn dải quanh ô là màu tâm của mặt kề, để cầm khối đúng chiều. Khối có tâm đỏ và cam đổi bên: chạm ô giữa của mặt đó.
2. Kiểm tra (`validate.js`): khối nhỏ không tồn tại hoặc trùng thì viền hồng đúng các khối nhỏ đó; màu hợp lệ mà không thể giải thì nói rõ chỗ nghi: hai ô nhầm màu cho nhau (viền hồng ô đỏ, cam), hoặc một góc bị vặn lúc chơi (chỉ vặn lại góc đó một nấc, không phải tháo khối. Bé so thấy giống cả 6 mặt mà khối vẫn không giải được thì bấm Giống hết rồi (lệch theo kiểu khác thì app nói luôn số chỗ lệch, nút ghi Chỉ chỗ lệch): app chỉ viên cạnh cần lật hoặc hai cạnh cần đổi chỗ (nhờ người lớn nhấc ra lắp lại), nhiều nhất ba việc. Chỉnh xong bấm nút xanh thì chỗ đó trên hình vặn theo, bé so lại với khối thật rồi mới bấm Bắt đầu giải, hoặc bấm Chưa giống để về khối đã tô; chưa bấm Bắt đầu giải thì chưa lưu gì).
3. Chỉ từng bước: bé xoay khối thật rồi bấm Đã xoay. Hình không bao giờ tự lùi, vì khối thật không lùi theo; xoay khác lời chỉ thì app chỉ tiếp từ trạng thái mới.

Bấm Kiểm tra xong thì chọn cách giải (đổi lại bất cứ lúc nào bằng cách chạm số bước): 🎥 Camera nhìn em xoay, ⚡ Giải nhanh (hai cách này khoảng 18 đến 25 bước, `fast.js`, thuật toán hai pha, không dùng mặt sau, không xoay cả khối) hoặc 🎓 Học từng chặng (khoảng 170 bước). Camera chỉ nhìn mặt trước: `judge.js` so 9 ô với các trường hợp có thể xảy ra để biết bé vừa xoay bước nào, mũi tên vẽ lên hình khối thật, camera trước thì soi gương cả hình lẫn lời. Màn chụp 6 mặt tự chụp khi đúng mặt nằm khít khung và đứng yên khoảng một giây. 📖 Xem và hiểu (`watch.js`, lời ở `explain.js`): app chạy lời giải 8 chặng của chính khối đó, từng việc nhỏ, mỗi đoạn công thức ghi đang làm gì, ô vàng ghi quy luật của chặng; chạm hình chặng để nhảy tới, Tập chặng này sang bài luyện. Mở từ thẻ chọn cách giải hoặc sau khi giải xong. Màn giải ghi Bước n / tổng số bước ở đầu trang. Nút ‹ về danh sách khối (khối đang giải đứng đầu, bấm để giải tiếp), nút Bỏ cuộc bấm hai lần thì thôi khối đang giải, bản lưu vẫn còn. Khối đang tô, đang giải dở nằm trên máy (`rubik-own`), không đồng bộ. 30 khối đã lưu gần nhất nằm trong `rubik-v1` (`cubes`), đồng bộ theo tài khoản: lưu hay xóa ở máy này thì máy kia cũng có hay mất. Không tạo khoá đồng bộ riêng vì máy còn chạy bản cũ sẽ xoá khoá lạ khỏi đám mây. Khối đủ màu tự lưu khi chụp xong hoặc khi bấm Kiểm tra, chỉ trạng thái, không có ảnh; mở lại ở màn chọn cách nhập. Nút 📤 JSON xuất khối đang mở (chữ cái màu từng mặt, trạng thái, kết quả kiểm, màu camera đọc ở 54 ô) để gửi đi tìm lỗi. Chưa hỗ trợ khối có bộ màu khác (vd. trắng đối diện xanh dương).

### 📷 Chụp 6 mặt (`camera.js`, `scan.js`)
- Đưa mặt khối vào khung 3×3, chụp từng mặt; khối 3D mẫu tự xoay tới mặt cần chụp (mặt tham chiếu ở trên) để bé cầm theo; bốn dải quanh khung là màu tâm của mặt kề. Chấm giữa ô là màu app đang thấy, kèm chữ cái R G B W O Y. Camera trước thì hình và hai dải trái phải soi gương.
- Nhắc trước khi nhận: khối chưa khít khung, 9 ô cùng một màu (tường, mặt bàn), mặt đã chụp rồi. Hai lời nhắc đầu bấm Chụp lần nữa thì vẫn nhận.
- Nhận màu: sáu ô tâm làm mốc, chia đều mỗi màu 9 ô, nên không phụ thuộc màu đèn. Khối ghép ra không hợp lệ thì tự thử đổi hai ô khó phân biệt (đỏ, cam) rồi thử xoay mặt bị chụp nghiêng. Ô phải đoán lại có viền hồng.
- Chụp sai thứ tự vẫn nhận ra nhờ màu tâm. Chụp lại một mặt: chọn mặt đó ở màn tô rồi bấm 📷 Chụp (ghép lại cả khối, mất các ô đã sửa tay).
- Ảnh chỉ đọc màu trên máy, không lưu, không gửi đi. Camera chỉ chạy qua https hoặc localhost.

💡 Vì sao? (`why.js`): mỗi bước của 11 bài có một lời giải thích lý do, bước đầu trả lời "học bài này để làm gì". Ô vàng nằm đúng chỗ bảng nút xoay nên màn không nhảy: bước chỉ xem thì hiện sẵn, bước làm theo công thức thì tự hiện khi xoay xong, bước tự làm thì bấm nút 💡 Vì sao?. Con số trong lời (7 viên, 6 lần…) được kiểm trong `check-rubik.mjs`. Thêm bước mới vào `lessons.js` thì phải thêm lời ở `why.js`.
