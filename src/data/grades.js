/**
 * Danh sách lớp (Tiền tiểu học, lớp 1–5) và các sách/trò chơi của từng lớp.
 * Bé chọn lớp trong hồ sơ; trang chủ chỉ hiện card của lớp đó.
 */

import { MEMORY_ISLAND, LIFE_SKILLS, RUBIK } from './features.js';

// Mã lớp của Tiền tiểu học. Không dùng 0: 0 / thiếu nghĩa là "chưa chọn lớp" (hồ sơ, bảng xếp hạng,
// firestore.rules). Mã này phải khớp với firestore.rules và BOOK_GRADE trong engine/stars.js.
export const PRESCHOOL = -1;

// 🗺️ Bản đồ kiến thức (games/knowledgeMap.js): cùng một thẻ cho lớp 1–5, trang tự lấy lớp trong hồ sơ.
const KNOWLEDGE_MAP = { id: 'knowledge-map', icon: '🗺️', color: '#16A34A', title: 'Bản đồ kiến thức', desc: 'Các kiến thức quan trọng của lớp: em đã vững, đang học hay chưa học, chạm để học tiếp' };

// 🏘️ Phố Kỹ Năng (games/lifeSkills.js): trang riêng, cùng một thẻ cho mọi lớp (kể cả Tiền tiểu học).
// 📚 Tiếng Việt: thẻ có group 'tiengviet' gom vào một thẻ ở trang chủ (home.js renderHub).
// Luật chính tả dùng chung cho lớp 1–5; Luyện Viết Văn tự lấy lớp trong hồ sơ (cô chấm theo lớp).
const SPELL = { id: 'tv3-spell', group: 'tiengviet', icon: '🔤', color: '#EA580C', title: 'Luật chính tả', desc: 'Chơi để nhớ luật c/k, g/gh, ng/ngh và mẹo s/x, ch/tr, r/d/gi, l/n, dấu hỏi/ngã; mỗi luật có 3 đề luyện 30 từ' };
const writing = (desc) => ({ id: 'writing', group: 'tiengviet', icon: '✍️', color: '#DB2777', title: 'Luyện Viết Văn', desc });

// 🌍 Tiếng Anh: thẻ có group 'tienganh' thành tab riêng ở trang chủ. Đọc tiếng Anh: 100 bài, 5 cấp (docs/tieng-anh/thiet-ke-bai-doc.md),
// cùng một thẻ cho lớp 1–5, trang tự mở cấp hợp với lớp trong hồ sơ.
const ENGLISH = { id: 'english-reading', group: 'tienganh', icon: '📖', color: '#2563EB', title: 'Đọc tiếng Anh', desc: '100 bài đọc ngắn từ dễ đến khó và 30 bài chủ đề (bạn từ hành tinh khác, chuyện nhân văn, nhân vật lịch sử Việt Nam): nghe đọc, chạm từ xem nghĩa, ngữ pháp, trả lời câu hỏi, chép chính tả' };

// 📐 Ngữ pháp tiếng Anh cho bé (games/enGrammar.js, dữ liệu src/data/enGrammar/units.js): 64 bài theo chuẩn Cambridge Starters, Movers, Flyers; mỗi bài Học, Luyện, Xong.
const EN_GRAMMAR = { id: 'english-grammar', group: 'tienganh', icon: '📐', color: '#7C3AED', title: 'Ngữ pháp tiếng Anh', desc: '64 bài theo chuẩn Cambridge Starters, Movers, Flyers: xem cách dùng có hình, nghe câu mẫu, luyện 8 câu bằng nút to' };

// `important: true` = thẻ có nhãn "⭐ Quan trọng" ở trang chủ (Luyện Tính, đặt ngay sau Bản đồ kiến thức).
// `hidden: true` = ẩn với mọi người (kể cả admin), vẫn mở được bằng #id.
// 🏆 Đấu Trường Nhí: mở cho mọi người (lớp 1–5) từ 2026-11-09, `live` = thẻ LIVE to đầu tab Trò chơi. Thiết kế docs/dau-truong/thiet-ke.md.
const DAUTRUONG = { id: 'dautruong-preview', group: 'challenge', live: true, cover: '/dautruong/cover-card.webp', icon: '🏆', color: '#1D4ED8', title: 'Đấu Trường Nhí', desc: '4 bạn thi cùng lúc trên sân khấu, hai MC dẫn chương trình: Khởi động, Tăng tốc, Về đích. Khán giả cũng có điểm!' };

// 🏆 Đấu Trường Nhí Tiếng Anh: cùng sân khấu, luật, bạn ảo; phòng riêng arena-en-g<lớp>, câu Nghe / Từ vựng / Ngữ pháp / Đọc hiểu
// theo Tiếng Anh Global Success (src/dauTruong/subject.js, enQuestions.js, bank/en/).
const DAUTRUONG_EN = { id: 'dautruong-en', group: 'tienganh', cover: '/dautruong/cover-card-en.webp', icon: '🏆', color: '#7C3AED', title: 'Đấu Trường Nhí Tiếng Anh', desc: '4 bạn thi cùng lúc trên sân khấu, cả khán phòng cùng trả lời: nghe, từ vựng, ngữ pháp, đọc hiểu tiếng Anh qua Khởi động, Tăng tốc, Về đích' };

const LIFE = LIFE_SKILLS ? [{ id: 'life-skills', icon: '🏘️', color: '#F97316', title: 'Phố Kỹ Năng', desc: 'Truyện kỹ năng sống: em nhập vai, chọn cách xử lý khi qua đường, đi lạc, ở nhà một mình… và xem chuyện gì xảy ra' }] : [];

// 🧊 Tập xoay Rubik (games/rubik.js): cùng một thẻ cho lớp 1–5.
const RUBIK_CARD = RUBIK ? [{ id: 'rubik', group: 'challenge', icon: '🧊', color: '#F97316', title: 'Tập xoay Rubik', desc: 'Học giải khối 3×3 từng bước trên khối 3D: 11 bài từ làm quen tới giải cả khối, bí có gợi ý' }] : [];

export const GRADES = [
  {
    num: PRESCHOOL, title: 'Tiền tiểu học', short: '🧸', sub: 'Tiền TH', icon: '🧸', color: '#EC4899',
    games: [
      { id: 'pre3-abc', icon: '🔤', color: '#0EA5E9', title: 'Làm quen chữ cái', desc: 'Tô chữ cái, chữ ghép, dấu thanh; học âm, học vần Bài 1–105' },
      { id: 'pre6-flash', icon: '🃏', color: '#E11D48', title: 'Thẻ chữ cái', desc: '29 thẻ chữ cái tiếng Việt: lật thẻ xem hình, tìm chữ trong tên hình, ghép chữ với hình' },
      { id: 'pre7-color', icon: '🎨', color: '#F97316', title: 'Bé Học Màu Sắc', desc: 'Nhận biết 11 màu, tô màu, xếp theo màu, pha màu, cầu vồng và quy luật màu' },
      { id: 'pre8-english', icon: '🌍', color: '#2563EB', title: 'Bé Học Tiếng Anh', desc: 'Nghe rồi chạm hình: 101 từ đầu tiên theo 8 chủ đề, cho bé 3–5 tuổi chưa biết đọc' },
      { id: 'pre1-math', icon: '🐰', color: '#EC4899', title: 'Bé Học Vui Toán — Tập 1', desc: 'Đếm và viết số 1–20' },
      { id: 'pre2-math', icon: '🐊', color: '#7C3AED', title: 'Bé Học Vui Toán — Tập 2', desc: 'So sánh: bằng nhau, nhiều hơn – ít hơn, dấu > < =' },
      { id: 'pre4-math', icon: '🧮', color: '#F59E0B', title: 'Bé Tập Làm Toán', desc: '99 đề toán chuẩn bị vào lớp 1: cộng trừ, số đến 100, hình, quy luật, giờ, tiền' },
      { id: 'pre5-photo', group: 'challenge', icon: '📷', color: '#0EA5E9', title: 'Bé Chụp Ảnh Chim', desc: 'Chụp ảnh đàn chim rồi chạm đếm: đến 5, 10, 20' },
      ...LIFE,
    ],
  },
  {
    num: 1, title: 'Lớp 1', icon: '1️⃣', color: '#FF6B9D',
    games: [
      KNOWLEDGE_MAP,
      { id: 'grade1-workbook', icon: '📒', color: '#FF6B9D', title: 'Vở Bài Tập Toán 1 — Tập Một', desc: 'Bài 1–34' },
      { id: 'grade1-workbook-2', icon: '📗', color: '#22C55E', title: 'Vở Bài Tập Toán 1 — Tập Hai', desc: 'Bài 21–41' },
      { id: 'grade1-tests', icon: '✏️', color: '#8B5CF6', title: 'Luyện Đề', desc: 'Kiểm tra theo lộ trình: học xong mỗi chặng làm một bài 10 câu, cô chỉ Bài cần ôn lại' },
      { id: 'grade1-photo', group: 'challenge', icon: '📷', color: '#0EA5E9', title: 'Bé Chụp Ảnh Chim', desc: 'Chụp ảnh đàn chim rồi chạm đếm: đến 20, đếm theo chục đến 100' },
      { id: 'grade1-shark', group: 'challenge', icon: '🦈', color: '#0284C7', title: 'Săn cá mập', desc: 'Cá mập mang phép tính bơi tới: gõ đúng kết quả để bắn trúng. Cộng, trừ trong phạm vi 10, 20, 100' },
      { id: 'grade1-ufo', group: 'challenge', icon: '🛸', color: '#7C3AED', title: 'Bảo vệ Trái Đất', desc: 'Con Zíp trốn trong phép tính: chọn viên đạn mang đúng số bị giấu. Phạm vi 10, 20, số tròn chục' },
      DAUTRUONG,
      { id: 'grade1-thandong', group: 'challenge', hidden: true, icon: '🎤', color: '#2F5FD0', title: 'Ai tài năng nhất?', desc: 'Lên ghế nóng trả lời 15 câu toán từ dễ tới khó: đếm, cộng trừ, hình, giờ. Thắng sao, đổi trang phục cho nhân vật 3D' },
      SPELL,
      writing('Viết 1 đến 3 câu theo đề, cô giáo chấm, chỉ lỗi chính tả, nhắc viết hoa đầu câu và dấu chấm cuối câu'),
      ENGLISH,
      EN_GRAMMAR,
      DAUTRUONG_EN,
      ...RUBIK_CARD,
      ...LIFE,
    ],
  },
  {
    num: 2, title: 'Lớp 2', icon: '2️⃣', color: '#60A5FA',
    games: [
      KNOWLEDGE_MAP,
      { id: 'grade2-drills', important: true, icon: '🧮', color: '#0D9488', title: 'Luyện Tính', desc: 'Làm tròn 10, bảng cộng trừ, đặt tính, bảng nhân chia 2 và 5, tính nhẩm, bài toán có lời văn' },
      { id: 'grade2-workbook', icon: '📒', color: '#0EA5E9', title: 'Vở Bài Tập Toán 2 — Tập Một', desc: 'Bài 1–36' },
      { id: 'grade2-workbook-2', icon: '📙', color: '#F59E0B', title: 'Vở Bài Tập Toán 2 — Tập Hai', desc: 'Bài 37–75' },
      { id: 'grade2-tests', icon: '✏️', color: '#8B5CF6', title: 'Luyện Đề', desc: 'Kiểm tra theo lộ trình: cứ vài Bài trong vở làm một bài kiểm tra, cô chỉ Bài cần ôn lại' },
      { id: 'grade2-shark', group: 'challenge', icon: '🦈', color: '#0284C7', title: 'Săn cá mập', desc: 'Cá mập mang phép tính bơi tới: gõ đúng kết quả để bắn trúng. Cộng, trừ qua 10, có nhớ; bảng nhân, chia 2 và 5' },
      { id: 'grade2-ufo', group: 'challenge', icon: '🛸', color: '#7C3AED', title: 'Bảo vệ Trái Đất', desc: 'Đĩa bay mang ổ khoá có số còn thiếu: chọn đúng viên đạn để phá khiên. Cộng, trừ qua 10, có nhớ; nhân, chia 2 và 5' },
      DAUTRUONG,
      { id: 'grade2-thandong', group: 'challenge', hidden: true, icon: '🎤', color: '#2F5FD0', title: 'Ai tài năng nhất?', desc: 'Lên ghế nóng trả lời 15 câu toán: có nhớ, nhân chia 2 và 5, đơn vị đo, giờ, tiền. Thắng sao, đổi trang phục 3D' },
      { id: 'tv2-tools', group: 'tiengviet', icon: '🧰', color: '#0D9488', title: 'Công cụ Tiếng Việt 2', desc: 'Tập Một, Bài 1–32: xếp từ vào nhóm, tìm từ trong câu, ghép câu, kiểu câu, dấu câu, bảng chữ cái, chính tả… mỗi lượt đề mới' },
      SPELL,
      writing('Viết vài câu theo đề, cô giáo chấm điểm, chỉ lỗi chính tả, gợi ý từ ngữ hay để em sửa bài'),
      ENGLISH,
      EN_GRAMMAR,
      DAUTRUONG_EN,
      ...RUBIK_CARD,
      ...LIFE,
    ],
  },
  {
    num: 3, title: 'Lớp 3', icon: '3️⃣', color: '#34D399',
    games: [
      KNOWLEDGE_MAP,
      { id: 'grade3-drills', important: true, icon: '🧮', color: '#0D9488', title: 'Luyện Tính', desc: 'Đặt tính cộng trừ nhân chia, bảng nhân chia, tìm thành phần, biểu thức, lời văn hai bước, số đến 100 000, đổi đơn vị đo, chu vi diện tích, số La Mã' },
      ...(MEMORY_ISLAND ? [{ id: 'memory-island', group: 'challenge', icon: '🏝️', color: '#0EA5E9', title: 'Đảo Trí Nhớ', desc: 'Ôn bảng nhân chia, đổi đơn vị, số La Mã bằng trò chơi lật thẻ' }] : []),
      { id: 'grade3-workbook', icon: '📗', color: '#10B981', title: 'Vở Bài Tập Toán 3 — Tập Một', desc: 'Bài 1–44' },
      { id: 'grade3-workbook-2', icon: '📕', color: '#EF4444', title: 'Vở Bài Tập Toán 3 — Tập Hai', desc: 'Bài 45–81' },
      { id: 'grade3-practice', icon: '📘', color: '#3B82F6', title: 'Luyện Tập Toán 3', desc: 'Tập Một — Luyện tập theo tuần' },
      { id: 'grade3-worksheet', icon: '✏️', color: '#8B5CF6', title: 'Luyện Đề', desc: 'Kiểm tra theo lộ trình (nhanh, tổng hợp, giữa kì, cuối kì), phiếu bài tập theo bài học, 65 đề ôn tập giữa học kì I, 8 đề ôn tổng hợp' },
      { id: 'grade3-shark', group: 'challenge', icon: '🦈', color: '#0284C7', title: 'Săn cá mập', desc: 'Cá mập mang phép tính bơi tới: gõ đúng kết quả để bắn trúng. Bảng nhân, bảng chia 2 đến 9, cộng trừ có nhớ' },
      { id: 'grade3-ufo', group: 'challenge', icon: '🛸', color: '#7C3AED', title: 'Bảo vệ Trái Đất', desc: 'Đĩa bay mang ổ khoá "tìm x": bắn đạn mang đúng giá trị của x, số thay vào là thấy đúng sai. Cộng trừ, nhân chia, số lớn' },
      DAUTRUONG,
      { id: 'grade3-thandong', group: 'challenge', hidden: true, icon: '🎤', color: '#2F5FD0', title: 'Ai tài năng nhất?', desc: 'Lên ghế nóng trả lời 15 câu toán: bảng nhân chia, biểu thức, chu vi diện tích, số La Mã. Thắng sao, đổi trang phục 3D' },
      { id: 'tv3-weekly', group: 'tiengviet', icon: '📖', color: '#16A34A', title: 'Bài tập cuối tuần Tiếng Việt', desc: '35 tuần cả học kì I và II (Kết nối tri thức): đọc hiểu, chính tả, luyện từ và câu; làm xong có chữa bài từng câu' },
      { id: 'tv3-tools', group: 'tiengviet', icon: '🧰', color: '#0D9488', title: 'Công cụ Tiếng Việt 3', desc: 'Tập Một, Bài 1–32: xếp từ vào nhóm, tìm từ trong câu, ghép câu, kiểu câu, dấu câu, so sánh, chính tả… mỗi lượt đề mới' },
      { id: 'tin3-review', group: 'tinhoc', icon: '💻', color: '#0EA5E9', title: 'Ôn tập Tin học 3', desc: 'Đề cương học kì I, 50 câu theo 7 chủ đề và thi thử: chọn đáp án rồi thực hành ngay trên hình (bộ phận máy tính, chuột, bàn phím, Internet, sắp xếp, sơ đồ hình cây)' },
      { id: 'cn3-review', group: 'tinhoc', icon: '⚙️', color: '#0D9488', title: 'Ôn tập Công nghệ 3', desc: 'Đề cương cuối học kì I: kiến thức 6 bài có phòng thực hành (bật đèn học, quạt điện, dò đài, xem ti vi, tìm chỗ nguy hiểm), 20 câu trắc nghiệm và 4 câu tự luận. Làm hết mới nộp bài, câu sai có giải thích' },
      SPELL,
      writing('Viết đoạn văn theo đề, cô giáo chấm điểm, chỉ lỗi chính tả, gợi ý từ ngữ hay để em sửa bài'),
      { id: 'en3-review', group: 'tienganh', icon: '📝', color: '#0284C7', title: 'Đề cương Tiếng Anh 3', desc: 'Ôn tập cuối học kì I, Global Success Unit 1–10: lý thuyết từng Unit có giọng đọc, 4 đề luyện tập và bài tập bổ sung. Làm hết mới nộp bài, câu sai có giải thích' },
      ENGLISH,
      EN_GRAMMAR,
      DAUTRUONG_EN,
      ...RUBIK_CARD,
      ...LIFE,
    ],
  },
  {
    num: 4, title: 'Lớp 4', icon: '4️⃣', color: '#C084FC',
    games: [
      KNOWLEDGE_MAP,
      { id: 'grade4-drills', important: true, icon: '🧮', color: '#0D9488', title: 'Luyện Tính', desc: 'Nhân, chia đặt tính với số có một, hai, ba chữ số: tích riêng, ước lượng thương' },
      { id: 'grade4-textbook', icon: '📖', color: '#6366F1', title: 'Sách Toán 4', desc: 'Sách giáo khoa Toán 4, bài 1–175: làm bài tập ngay trong sách, phép tính lớn có nút ✍️ Tính để đặt tính' },
      { id: 'grade4-tools', icon: '🧰', color: '#8B5CF6', title: 'Toán 4: Học bằng công cụ', desc: 'Tập Một, Bài 1–37: bảng hàng, tia số, thước đo góc, ê ke… em tự tay khám phá rồi thực hành' },
      { id: 'grade4-tests', icon: '✏️', color: '#8B5CF6', title: 'Luyện Đề', desc: 'Kiểm tra theo lộ trình: cứ vài Bài trong sách làm một bài kiểm tra, cô chỉ Bài cần ôn lại' },
      { id: 'grade4-shark', group: 'challenge', hidden: true, icon: '🦈', color: '#0284C7', title: 'Săn cá mập', desc: 'Cá mập mang phép tính bơi tới: gõ đúng kết quả để bắn trúng. Tính nhẩm số tới ba chữ số, nhân chia với 10, 100' },
      { id: 'grade4-ufo', group: 'challenge', hidden: true, icon: '🛸', color: '#7C3AED', title: 'Bảo vệ Trái Đất', desc: 'Đĩa bay mang biểu thức chứa chữ: theo mật mã a, b tính giá trị rồi bắn; tìm x với số lớn' },
      DAUTRUONG,
      { id: 'grade4-thandong', group: 'challenge', hidden: true, icon: '🎤', color: '#2F5FD0', title: 'Ai tài năng nhất?', desc: 'Lên ghế nóng trả lời 15 câu toán: số lớn, phân số, trung bình cộng, tổng hiệu. Thắng sao, đổi trang phục 3D' },
      SPELL,
      writing('Viết đoạn văn theo đề, cô giáo chấm điểm, chỉ lỗi chính tả, gợi ý từ ngữ hay để em sửa bài'),
      ENGLISH,
      EN_GRAMMAR,
      DAUTRUONG_EN,
      ...RUBIK_CARD,
      ...LIFE,
    ],
  },
  {
    num: 5, title: 'Lớp 5', icon: '5️⃣', color: '#FBBF24',
    games: [
      KNOWLEDGE_MAP,
      { id: 'grade5-drills', important: true, icon: '🧮', color: '#0D9488', title: 'Luyện Tính', desc: 'Cộng, trừ, nhân, chia số thập phân đặt tính; nhân chia nhẩm với 10, 100, 0,1; phân số' },
      { id: 'grade5-tools', icon: '🧰', color: '#F59E0B', title: 'Toán 5: Học bằng công cụ', desc: 'Tập Một, Bài 1–35: băng phân số, số thập phân, bảng đơn vị đo, cắt ghép hình… em tự tay khám phá rồi thực hành' },
      { id: 'grade5-tests', icon: '✏️', color: '#8B5CF6', title: 'Luyện Đề', desc: 'Kiểm tra theo lộ trình: cứ vài Bài trong sách làm một bài kiểm tra, cô chỉ Bài cần ôn lại' },
      { id: 'grade5-shark', group: 'challenge', hidden: true, icon: '🦈', color: '#0284C7', title: 'Săn cá mập', desc: 'Cá mập mang phép tính bơi tới: gõ đúng kết quả để bắn trúng. Bảng nhân chia, nhân chia số tròn chục, tròn trăm' },
      { id: 'grade5-ufo', group: 'challenge', hidden: true, icon: '🛸', color: '#7C3AED', title: 'Bảo vệ Trái Đất', desc: 'Đĩa bay mang ổ khoá tìm x với số thập phân, nhân chia với 10, 100; công thức chu vi, diện tích' },
      DAUTRUONG,
      { id: 'grade5-thandong', group: 'challenge', hidden: true, icon: '🎤', color: '#2F5FD0', title: 'Ai tài năng nhất?', desc: 'Lên ghế nóng trả lời 15 câu toán: số thập phân, phần trăm, hình, vận tốc. Thắng sao, đổi trang phục 3D' },
      SPELL,
      writing('Viết đoạn văn theo đề, cô giáo chấm điểm, chỉ lỗi chính tả, gợi ý từ ngữ hay để em sửa bài'),
      ENGLISH,
      EN_GRAMMAR,
      DAUTRUONG_EN,
      ...RUBIK_CARD,
      ...LIFE,
    ],
  },
];

export function getGrade(num) {
  return GRADES.find(g => g.num === num) || null;
}

/** Tên lớp để hiển thị: "Lớp 3", "Tiền tiểu học"; `fallback` khi chưa chọn lớp. */
export function gradeTitle(num, fallback = '') {
  return getGrade(num)?.title || (num ? `Lớp ${num}` : fallback);
}
