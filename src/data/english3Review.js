/**
 * Đề cương ôn tập cuối học kì I, Tiếng Anh 3 Global Success, Unit 1–10 (docs/lop_3/Tiếng Anh/ĐỀ CƯƠNG ÔN TẬP CUỐI HỌC KÌ I.c3..docx).
 * Đề không kèm đáp án: đáp án và lời giải thích tự soạn. "Circle the word with a different sound" trong đề không gạch chân
 * phần cần so: chọn theo âm đầu (âm khác hẳn ba từ còn lại), Câu 4 theo vần air / ear.
 *
 * UNITS: lý thuyết (từ vựng + mẫu câu) từng Unit.
 * SHEETS: các đề; mỗi phần { en, vi, type, passage?, items }. Dạng câu:
 *   odd / sound  { o: [4 từ], a, why }
 *   choose       { q: 'câu có ___', o: [...], a, why }
 *   write        { pic, q: 'câu có ___', a: [các từ được chấp nhận], why }
 *   tf           { q, a: true|false, quote: 'câu trong đoạn văn', why }
 *   order        { w: [thẻ từ], a: [các câu đúng], why }
 */

export const UNITS = [
  { n: 1, title: 'Hello', vocab: [['hello', 'xin chào'], ['hi', 'chào (thân mật)'], ['I', 'tôi, mình'], ["I'm (= I am)", 'tôi là, mình là'], ['you', 'bạn'], ['how', 'thế nào'], ['fine', 'khỏe, tốt'], ['thank you', 'cảm ơn'], ['goodbye', 'tạm biệt'], ['bye', 'tạm biệt (thân mật)'], ['see you later', 'hẹn gặp lại']],
    grammar: [["Hello. / Hi. I'm + tên.", ["Hello. I'm Mai."], 'Chào. Mình là Mai.'], ['How are you?', ["How are you?", "I'm fine, thank you."], 'Bạn khỏe không? Mình khỏe, cảm ơn.'], ['Goodbye. / Bye.', ['Goodbye. See you later.'], 'Tạm biệt. Hẹn gặp lại.']] },
  { n: 2, title: 'Our names', vocab: [['my', 'của tôi, của mình'], ['name', 'tên'], ['what', 'cái gì'], ['your', 'của bạn'], ['how old', 'bao nhiêu tuổi'], ['years old', 'tuổi'], ["What's (= What is)", '... là gì'], ["My name's (= My name is)", 'tên mình là'],
      ['one', '1'], ['two', '2'], ['three', '3'], ['four', '4'], ['five', '5'], ['six', '6'], ['seven', '7'], ['eight', '8'], ['nine', '9'], ['ten', '10']],
    grammar: [["What's your name? My name's + tên.", ["What's your name?", "My name's Linh."], 'Bạn tên là gì? Mình tên là Linh.'], ['How old are you? I\'m + số + years old.', ['How old are you?', "I'm eight years old."], 'Bạn bao nhiêu tuổi? Mình 8 tuổi.']] },
  { n: 3, title: 'Our friends', vocab: [['friend', 'bạn, bạn bè'], ['this', 'đây, người này'], ['that', 'kia, đó'], ['it', 'nó'], ['teacher', 'giáo viên'], ['Mr', 'ông, thầy (nam)'], ['Ms', 'bà, cô (nữ)'], ['yes', 'vâng, đúng'], ['no', 'không']],
    grammar: [["This is … / That's …", ['This is Mai.', "That's Ben."], 'Đây là Mai. Kia là Ben.'], ["Is this / that …? Yes, it is. / No, it isn't.", ['Is that Nam?', "No, it isn't."], 'Kia có phải Nam không? Không phải.'], ["Who's this / that? It's …", ["Who's this?", "It's my teacher."], 'Đây là ai? Đó là cô giáo của mình.']] },
  { n: 4, title: 'Our bodies', vocab: [['ear', 'tai'], ['eye', 'mắt'], ['face', 'khuôn mặt'], ['hair', 'tóc'], ['hand', 'bàn tay'], ['mouth', 'miệng'], ['nose', 'mũi'], ['open', 'mở'], ['touch', 'chạm vào'], ['close', 'đóng, nhắm']],
    grammar: [["What's this? It's a / an + đồ vật.", ["What's this?", "It's a nose.", "It's an ear."], 'Đây là gì? Đó là cái mũi. Đó là cái tai. (an đứng trước từ bắt đầu bằng a, e, i, o, u)'], ['Touch / Open / Close your …!', ['Touch your face!', 'Open your mouth!'], 'Chạm vào mặt! Mở miệng ra!']] },
  { n: 5, title: 'My hobbies', vocab: [['hobby', 'sở thích'], ['cooking', 'nấu ăn'], ['dancing', 'nhảy múa'], ['drawing', 'vẽ (bút chì)'], ['painting', 'vẽ tranh, tô màu'], ['running', 'chạy bộ'], ['singing', 'hát'], ['swimming', 'bơi lội'], ['walking', 'đi bộ'], ['like', 'thích']],
    grammar: [["What's your hobby? It's + V-ing.", ["What's your hobby?", "It's swimming."], 'Sở thích của bạn là gì? Đó là bơi lội.'], ['I like + V-ing. / My hobby is + V-ing.', ['I like singing.', 'My hobby is drawing.'], 'Mình thích hát. Sở thích của mình là vẽ.']] },
  { n: 6, title: 'Our school', vocab: [['school', 'trường học'], ['classroom', 'lớp học'], ['art room', 'phòng mĩ thuật'], ['computer room', 'phòng máy tính'], ['gym', 'phòng thể dục'], ['library', 'thư viện'], ['music room', 'phòng âm nhạc'], ['playground', 'sân chơi'], ['our', 'của chúng mình'], ["let's (= let us)", 'chúng ta hãy']],
    grammar: [["Is this our …? Yes, it is. / No, it isn't.", ['Is this our school?', 'Yes, it is.'], 'Đây có phải trường của chúng mình không? Đúng rồi.'], ["Let's go to the + nơi chốn.", ["Let's go to the library.", "OK, let's go."], 'Chúng mình đi thư viện đi. Ừ, đi thôi.']] },
  { n: 7, title: 'Classroom instructions', vocab: [['close', 'đóng'], ['come in', 'đi vào'], ['go out', 'đi ra ngoài'], ['sit down', 'ngồi xuống'], ['speak', 'nói'], ['stand up', 'đứng lên'], ['please', 'làm ơn, xin mời'], ['may', 'có thể (xin phép)'], ["can / can't", 'có thể / không thể'], ['open', 'mở'], ['come here', 'đến đây']],
    grammar: [['Động từ + please.', ['Stand up, please.', 'Close your book, please.'], 'Mời em đứng lên. Em gấp sách lại.'], ["May I + động từ? Yes, you can. / No, you can't.", ['May I come in?', 'Yes, you can.'], 'Em vào được không ạ? Được, em vào đi.']] },
  { n: 8, title: 'My school things', vocab: [['book', 'quyển sách'], ['eraser', 'cục tẩy'], ['notebook', 'quyển vở'], ['pen', 'bút mực'], ['pencil', 'bút chì'], ['pencil case', 'hộp bút'], ['ruler', 'thước kẻ'], ['school bag', 'cặp sách'], ['have', 'có']],
    grammar: [['I have a / an + đồ dùng.', ['I have a pen.', 'I have an eraser.'], 'Mình có một cây bút. Mình có một cục tẩy.'], ["Do you have …? Yes, I do. / No, I don't.", ['Do you have a ruler?', "No, I don't."], 'Bạn có thước kẻ không? Mình không có.']] },
  { n: 9, title: 'Colours', vocab: [['colour', 'màu sắc'], ['black', 'màu đen'], ['blue', 'màu xanh biển'], ['brown', 'màu nâu'], ['green', 'màu xanh lá'], ['orange', 'màu cam'], ['red', 'màu đỏ'], ['white', 'màu trắng'], ['yellow', 'màu vàng'], ['they', 'chúng, họ']],
    grammar: [["What colour is it? It's + màu.", ['What colour is it?', "It's red."], 'Nó màu gì? Nó màu đỏ. (một vật)'], ["What colour are they? They're + màu.", ['What colour are they?', "They're green."], 'Chúng màu gì? Chúng màu xanh lá. (nhiều vật)']] },
  { n: 10, title: 'Break time activities', vocab: [['break time', 'giờ ra chơi'], ['chat', 'trò chuyện'], ['play badminton', 'chơi cầu lông'], ['play basketball', 'chơi bóng rổ'], ['play chess', 'chơi cờ vua'], ['play football', 'chơi bóng đá'], ['play table tennis', 'chơi bóng bàn'], ['play volleyball', 'chơi bóng chuyền'], ['play word puzzles', 'chơi giải ô chữ']],
    grammar: [['What do you do at break time? I + hoạt động.', ['What do you do at break time?', 'I play football.'], 'Bạn làm gì vào giờ ra chơi? Mình chơi bóng đá.'], ["Do you like …? Yes, I do. / No, I don't.", ['Do you like chess?', 'Yes, I do.'], 'Bạn có thích cờ vua không? Có, mình thích.']] },
];

const P_ODD = { en: 'Choose the odd one out.', vi: 'Chọn từ khác loại với ba từ còn lại.', type: 'odd' };
const P_CHOOSE = { en: 'Read and choose A, B or C.', vi: 'Đọc và chọn đáp án đúng.', type: 'choose' };
const P_WRITE = { en: 'Look at the pictures and write one word.', vi: 'Nhìn hình và viết một từ.', type: 'write' };
const P_TF = { en: 'Read the paragraph and tick True or False.', vi: 'Đọc đoạn văn rồi chọn True (Đúng) hoặc False (Sai).', type: 'tf' };
const P_ORDER = { en: 'Reorder the words to make sentences.', vi: 'Sắp xếp các từ thành câu đúng.', type: 'order' };

export const SHEETS = [
  {
    id: 'de-1', title: 'Đề luyện tập 01', icon: '1️⃣', color: '#2563EB', voice: 'enEmma',
    parts: [
      { ...P_ODD, items: [
        { o: ['pen', 'yellow', 'ruler', 'pencil'], a: 1, why: 'pen, ruler, pencil là đồ dùng học tập. yellow (màu vàng) là màu sắc.' },
        { o: ['blue', 'black', 'book', 'red'], a: 2, why: 'blue, black, red là màu sắc. book (quyển sách) là đồ dùng học tập.' },
        { o: ['ear', 'nose', 'eye', 'gym'], a: 3, why: 'ear, nose, eye là bộ phận trên cơ thể. gym (phòng thể dục) là một phòng trong trường.' },
        { o: ['singing', 'drawing', 'teacher', 'swimming'], a: 2, why: 'singing, drawing, swimming là sở thích (có đuôi -ing). teacher (giáo viên) là người.' },
        { o: ['playground', 'eraser', 'library', 'classroom'], a: 1, why: 'playground, library, classroom là nơi trong trường. eraser (cục tẩy) là đồ dùng học tập.' },
        { o: ['are', 'do', 'am', 'is'], a: 1, why: 'are, am, is đều là động từ "là" (to be). do (làm) là động từ khác.' },
      ] },
      { ...P_CHOOSE, items: [
        { q: 'Hello. I ___ Mai.', o: ['am', 'is', 'are'], a: 0, why: 'Đi với I luôn dùng am: I am Mai (I\'m Mai).' },
        { q: "How old are you? I'm ___ years old.", o: ['fine', 'eight', 'hello'], a: 1, why: 'Hỏi tuổi thì trả lời bằng một con số: eight (8). fine là "khỏe", dùng khi hỏi How are you?' },
        { q: "What's this? It's ___ eye.", o: ['a', 'two', 'an'], a: 2, why: 'eye bắt đầu bằng chữ e (nguyên âm a, e, i, o, u) nên dùng an: an eye.' },
        { q: "What's your hobby? It's ___.", o: ['singing', 'sing', 'pen'], a: 0, why: 'Nói về sở thích dùng động từ thêm -ing: It\'s singing.' },
        { q: 'May I come in? Yes, you ___.', o: ['do', 'can', 'are'], a: 1, why: 'Câu xin phép May I …? thì trả lời Yes, you can (được) hoặc No, you can\'t (không được).' },
        { q: 'What colour are your pencils? ___ red.', o: ["It's", "I'm", "They're"], a: 2, why: 'pencils có s, là nhiều cây bút chì, nên dùng They\'re (chúng là).' },
        { q: 'I have a pen and ___ eraser.', o: ['a', 'an', 'two'], a: 1, why: 'eraser bắt đầu bằng chữ e (nguyên âm) nên dùng an: an eraser. two thì phải là erasers.' },
        { q: "We read books there. Let's go to the ___.", o: ['gym', 'music room', 'library'], a: 2, why: 'Đọc sách (read books) ở thư viện: library.' },
      ] },
      { ...P_WRITE, items: [
        { pic: 'ear', q: "It's an ___.", a: ['ear'], why: 'Hình là cái tai: ear. Đứng trước là an vì ear bắt đầu bằng chữ e.' },
        { pic: 'pen', q: 'I have a ___.', a: ['pen'], why: 'Hình là cây bút mực: pen.' },
        { pic: 'swimming', q: 'My hobby is ___.', a: ['swimming'], why: 'Hình là bạn đang bơi: swimming. Sau My hobby is dùng động từ thêm -ing.' },
        { pic: 'badminton', q: 'At break time, I play ___.', a: ['badminton'], why: 'Hình là cây vợt và quả cầu lông: badminton. play badminton là chơi cầu lông.' },
      ] },
      { ...P_TF, passage: "Hello. My name is Linh. I'm eight years old. This is Mai. She's my friend. She's nine. My hobby is drawing. Mai likes singing. At break time, we play chess together.", items: [
        { q: 'Linh is eight years old.', a: true, quote: "I'm eight years old.", why: 'Linh nói I\'m eight years old: Linh 8 tuổi.' },
        { q: 'Mai is eight years old.', a: false, quote: "She's nine.", why: 'Bài viết She\'s nine: Mai 9 tuổi, không phải 8 tuổi.' },
        { q: 'Linh likes drawing.', a: true, quote: 'My hobby is drawing.', why: 'Linh nói My hobby is drawing: sở thích của Linh là vẽ.' },
        { q: 'The two friends play chess at break time.', a: true, quote: 'At break time, we play chess together.', why: 'we play chess together: hai bạn cùng chơi cờ vua vào giờ ra chơi.' },
      ] },
      { ...P_ORDER, items: [
        { w: ['is', 'This', 'my', 'friend', '.'], a: ['This is my friend.'], why: 'Giới thiệu một người: This is + người. Chữ This viết hoa nên đứng đầu câu.' },
        { w: ['your', "What's", 'hobby', '?'], a: ["What's your hobby?"], why: 'Câu hỏi bắt đầu bằng What\'s (cái gì), dấu ? đứng cuối: What\'s your hobby?' },
        { w: ['have', 'you', 'Do', 'a', 'ruler', '?'], a: ['Do you have a ruler?'], why: 'Hỏi ai đó có đồ vật không: Do you have + đồ vật?' },
        { w: ['colour', 'your', 'What', 'pencils', 'are', '?'], a: ['What colour are your pencils?'], why: 'Hỏi màu của nhiều vật: What colour are + đồ vật?' },
      ] },
    ],
  },
  {
    id: 'de-2', title: 'Đề luyện tập 02', icon: '2️⃣', color: '#16A34A', voice: 'enAndrew',
    parts: [
      { ...P_ODD, items: [
        { o: ['fine', 'nine', 'six', 'one'], a: 0, why: 'nine, six, one là số đếm. fine nghĩa là "khỏe".' },
        { o: ['pencil', 'hand', 'mouth', 'face'], a: 0, why: 'hand, mouth, face là bộ phận cơ thể. pencil (bút chì) là đồ dùng học tập.' },
        { o: ['basketball', 'football', 'chess', 'yellow'], a: 3, why: 'basketball, football, chess là trò chơi, môn thể thao. yellow là màu sắc.' },
        { o: ['art room', 'music room', 'gym', 'notebook'], a: 3, why: 'art room, music room, gym là phòng trong trường. notebook (quyển vở) là đồ dùng học tập.' },
        { o: ['cooking', 'walking', 'playground', 'painting'], a: 2, why: 'cooking, walking, painting là sở thích (có đuôi -ing). playground (sân chơi) là một nơi.' },
        { o: ['your', 'they', 'our', 'my'], a: 1, why: 'your, our, my nghĩa là "của ai" (của bạn, của chúng mình, của mình). they nghĩa là "họ, chúng".' },
      ] },
      { ...P_CHOOSE, items: [
        { q: "What's your ___? My name's Ben.", o: ['name', 'hobby', 'colour'], a: 0, why: 'Câu trả lời là My name\'s Ben (tên mình là Ben) nên câu hỏi là hỏi tên: What\'s your name?' },
        { q: 'Is that Nam? No, it ___.', o: ['is', "isn't", "don't"], a: 1, why: 'Câu hỏi Is …? mà trả lời No thì dùng No, it isn\'t.' },
        { q: 'I have ___ ruler.', o: ['an', 'two', 'a'], a: 2, why: 'ruler bắt đầu bằng chữ r (không phải nguyên âm) nên dùng a: a ruler.' },
        { q: '___ up, please!', o: ['Stand', 'Open', 'Close'], a: 0, why: 'Stand up là đứng lên. Open và Close không đi với up.' },
        { q: "What colour is it? ___ blue.", o: ["They're", "It's", "I'm"], a: 1, why: 'Hỏi What colour is it? (một vật) thì trả lời It\'s + màu: It\'s blue.' },
        { q: "Let's go ___ the gym.", o: ['at', 'in', 'to'], a: 2, why: 'Rủ nhau đi đến một nơi: Let\'s go to the + nơi chốn.' },
        { q: 'I have two books. ___ are green.', o: ['They', 'It', 'I'], a: 0, why: 'two books là hai quyển sách (nhiều vật) nên dùng They are.' },
        { q: "I like drawing and painting. Let's go to the ___.", o: ['gym', 'art room', 'computer room'], a: 1, why: 'Vẽ và tô màu thì đến phòng mĩ thuật: art room.' },
      ] },
      { ...P_WRITE, items: [
        { pic: 'eye', q: "It's an ___.", a: ['eye'], why: 'Hình là con mắt: eye. Đứng trước là an vì eye bắt đầu bằng chữ e.' },
        { pic: 'pencil', q: 'I have a ___.', a: ['pencil'], why: 'Hình là cây bút chì: pencil.' },
        { pic: 'singing', q: 'I like ___ songs.', a: ['singing'], why: 'Hình là micro và nốt nhạc: hát là singing. I like singing songs: mình thích hát.' },
        { pic: 'football', q: 'I play ___ at break time.', a: ['football'], why: 'Hình là quả bóng đá: football. play football là chơi bóng đá.' },
      ] },
      { ...P_TF, passage: "Hi. I'm Ben. This is my school. It's big. That is the library. I read books there. That is the gym. I play basketball there. My friend Nam likes chess. We play chess at break time.", items: [
        { q: "Ben's school is big.", a: true, quote: "It's big.", why: 'This is my school. It\'s big: trường của Ben to.' },
        { q: 'The school is small.', a: false, quote: "It's big.", why: 'Bài viết It\'s big (to), còn small nghĩa là nhỏ, nên câu này sai.' },
        { q: 'Ben plays basketball in the library.', a: false, quote: 'That is the gym. I play basketball there.', why: 'Ben chơi bóng rổ ở phòng thể dục (gym). Ở thư viện (library) Ben đọc sách.' },
        { q: 'Ben and Nam play the same game at break time.', a: true, quote: 'We play chess at break time.', why: 'We play chess at break time: hai bạn cùng chơi cờ vua, là cùng một trò.' },
      ] },
      { ...P_ORDER, items: [
        { w: ['your', 'Touch', 'nose', '!'], a: ['Touch your nose!'], why: 'Câu yêu cầu bắt đầu bằng động từ: Touch your nose! (Chạm vào mũi của em!)' },
        { w: ['in', 'May', 'come', 'I', '?'], a: ['May I come in?'], why: 'Xin phép: May I + động từ? May I come in? (Em vào được không ạ?)' },
        { w: ['to', 'go', 'the', "Let's", 'library', '.'], a: ["Let's go to the library."], why: 'Rủ đi đâu đó: Let\'s go to the + nơi chốn.' },
        { w: ['have', 'I', 'a', 'blue', 'pen', 'and', 'two', 'red', 'pencils', '.'], a: ['I have a blue pen and two red pencils.', 'I have two red pencils and a blue pen.'], why: 'I have + đồ vật. Màu đứng trước đồ vật (a blue pen, two red pencils), hai món nối với nhau bằng and.' },
      ] },
    ],
  },
  {
    id: 'de-3', title: 'Đề luyện tập 03', icon: '3️⃣', color: '#EA580C', voice: 'enEmma',
    parts: [
      { ...P_ODD, items: [
        { o: ['brown', 'white', 'orange', 'nose'], a: 3, why: 'brown, white, orange là màu sắc. nose (cái mũi) là bộ phận cơ thể.' },
        { o: ['book', 'eraser', 'notebook', 'library'], a: 3, why: 'book, eraser, notebook là đồ dùng học tập. library (thư viện) là một nơi.' },
        { o: ['ten', 'ear', 'hand', 'mouth'], a: 0, why: 'ear, hand, mouth là bộ phận cơ thể. ten (số 10) là số đếm.' },
        { o: ['running', 'cooking', 'dancing', 'classroom'], a: 3, why: 'running, cooking, dancing là sở thích (có đuôi -ing). classroom (lớp học) là một nơi.' },
        { o: ['stand up', 'sit down', 'school bag', 'come in'], a: 2, why: 'stand up, sit down, come in là lời yêu cầu trong lớp (hành động). school bag (cặp sách) là đồ vật.' },
        { o: ['our', 'he', 'they', 'she'], a: 0, why: 'he, they, she dùng để chỉ người (anh ấy, họ, cô ấy). our nghĩa là "của chúng mình".' },
      ] },
      { ...P_CHOOSE, items: [
        { q: 'Hi, Nam. How ___ you?', o: ['are', 'is', 'am'], a: 0, why: 'Đi với you dùng are: How are you?' },
        { q: "This is my ___. She's Ms Hoa.", o: ['nose', 'teacher', 'pen'], a: 1, why: 'She\'s Ms Hoa: cô Hoa là một người, là cô giáo: teacher.' },
        { q: "What's this? It's ___ nose.", o: ['an', 'two', 'a'], a: 2, why: 'nose bắt đầu bằng chữ n (không phải nguyên âm) nên dùng a: a nose.' },
        { q: 'Do you have a pen? Yes, I ___.', o: ['do', 'can', 'am'], a: 0, why: 'Câu hỏi Do you …? thì trả lời Yes, I do hoặc No, I don\'t.' },
        { q: '___ your mouth, please.', o: ['Stand', 'Open', 'Sit'], a: 1, why: 'Open your mouth: mở miệng ra. Stand và Sit không đi với mouth.' },
        { q: 'What do you do ___ break time?', o: ['on', 'to', 'at'], a: 2, why: 'Vào giờ ra chơi nói là at break time.' },
        { q: 'My rulers are yellow. What colour ___ they?', o: ['are', 'is', 'am'], a: 0, why: 'they (nhiều vật) đi với are: What colour are they?' },
        { q: "It's lesson time. May I go out? No, you ___.", o: ["don't", "can't", "isn't"], a: 1, why: 'Đang giờ học nên không được ra ngoài. Trả lời câu May I …? là No, you can\'t.' },
      ] },
      { ...P_WRITE, items: [
        { pic: 'nose', q: "It's a ___.", a: ['nose'], why: 'Hình là cái mũi: nose.' },
        { pic: 'ruler', q: 'I have a ___.', a: ['ruler'], why: 'Hình là cây thước kẻ: ruler.' },
        { pic: 'dancing', q: 'Her hobby is ___.', a: ['dancing'], why: 'Hình là bạn gái đang nhảy múa: dancing. Sau hobby is dùng động từ thêm -ing.' },
        { pic: 'chess', q: 'I play ___ with my friend.', a: ['chess'], why: 'Hình là quân cờ: chess. play chess là chơi cờ vua.' },
      ] },
      { ...P_TF, passage: "My name is Lucy. I'm nine years old. I have a red school bag, a blue pen and two yellow pencils. My friend Mai has a green school bag. I like singing. Mai likes swimming. We play badminton at break time.", items: [
        { q: 'Lucy is nine years old.', a: true, quote: "I'm nine years old.", why: 'Lucy nói I\'m nine years old: Lucy 9 tuổi.' },
        { q: 'Lucy has a green pen.', a: false, quote: 'a blue pen', why: 'Lucy có a blue pen (bút mực màu xanh biển), không phải green (xanh lá).' },
        { q: 'Mai likes swimming.', a: true, quote: 'Mai likes swimming.', why: 'Bài viết Mai likes swimming: Mai thích bơi.' },
        { q: 'Lucy and Mai have school bags of the same colour.', a: false, quote: 'My friend Mai has a green school bag.', why: 'Cặp của Lucy màu đỏ (red), cặp của Mai màu xanh lá (green): hai cặp khác màu.' },
      ] },
      { ...P_ORDER, items: [
        { w: ['fine', "I'm", '.'], a: ["I'm fine."], why: 'I\'m fine: mình khỏe. I\'m đứng đầu câu.' },
        { w: ['this', 'Is', 'our', 'gym', '?'], a: ['Is this our gym?'], why: 'Câu hỏi có hoặc không bắt đầu bằng Is: Is this our gym? (Đây là phòng thể dục của chúng mình phải không?)' },
        { w: ['colour', 'your', 'is', 'What', 'pen', '?'], a: ['What colour is your pen?'], why: 'Hỏi màu của một vật: What colour is + đồ vật?' },
        { w: ['do', 'at', 'What', 'you', 'break time', 'do', '?'], a: ['What do you do at break time?'], why: 'What do you do at break time? (Bạn làm gì vào giờ ra chơi?). Chữ do thứ nhất để hỏi, chữ do thứ hai nghĩa là "làm".' },
      ] },
    ],
  },
  {
    id: 'de-4', title: 'Đề luyện tập 04', icon: '4️⃣', color: '#9333EA', voice: 'enAndrew',
    parts: [
      { ...P_ODD, items: [
        { o: ['hello', 'hi', 'goodbye', 'eight'], a: 3, why: 'hello, hi, goodbye là lời chào. eight (số 8) là số đếm.' },
        { o: ['chess', 'ruler', 'football', 'basketball'], a: 1, why: 'chess, football, basketball là trò chơi, môn thể thao. ruler (thước kẻ) là đồ dùng học tập.' },
        { o: ['music room', 'face', 'mouth', 'eye'], a: 0, why: 'face, mouth, eye là bộ phận cơ thể. music room (phòng âm nhạc) là một phòng trong trường.' },
        { o: ['singing', 'library', 'gym', 'school'], a: 0, why: 'library, gym, school là nơi chốn. singing (hát) là sở thích.' },
        { o: ['swimming', 'pen', 'notebook', 'pencil'], a: 0, why: 'pen, notebook, pencil là đồ dùng học tập. swimming (bơi) là sở thích.' },
        { o: ['have', 'is', 'are', 'am'], a: 0, why: 'is, are, am đều là động từ "là" (to be). have nghĩa là "có".' },
      ] },
      { ...P_CHOOSE, items: [
        { q: 'My name ___ Lucy.', o: ['am', 'is', 'are'], a: 1, why: 'My name là một cái tên nên dùng is: My name is Lucy.' },
        { q: '___ this Mai? Yes, it is.', o: ['Is', 'Do', 'May'], a: 0, why: 'Câu trả lời Yes, it is nên câu hỏi bắt đầu bằng Is: Is this Mai?' },
        { q: "What's your hobby? I like ___.", o: ['swim', 'swimming', 'swims'], a: 1, why: 'Sau like dùng động từ thêm -ing để nói sở thích: I like swimming.' },
        { q: 'Sit ___, please.', o: ['in', 'up', 'down'], a: 2, why: 'Sit down: ngồi xuống. (Stand up mới là đứng lên.)' },
        { q: 'Do you have an eraser? No, I ___.', o: ["don't", "can't", "isn't"], a: 0, why: 'Câu hỏi Do you …? trả lời No, I don\'t.' },
        { q: 'What colour ___ your school bag?', o: ['are', 'is', 'am'], a: 1, why: 'your school bag là một cái cặp (một vật) nên dùng is.' },
        { q: 'I have three pencils. ___ are red.', o: ["It's", "I'm", "They're"], a: 2, why: 'three pencils là ba cây bút chì (nhiều vật) nên dùng They\'re.' },
        { q: "We sing songs in the ___. Let's go there.", o: ['music room', 'library', 'computer room'], a: 0, why: 'Hát (sing songs) ở phòng âm nhạc: music room.' },
      ] },
      { ...P_WRITE, items: [
        { pic: 'mouth', q: "It's a ___.", a: ['mouth'], why: 'Hình là cái miệng: mouth.' },
        { pic: 'red', q: 'The apple is ___.', a: ['red'], why: 'Quả táo trong hình màu đỏ: red.' },
        { pic: 'painting', q: 'My hobby is ___ pictures.', a: ['painting'], why: 'Hình là bảng màu để vẽ tranh tô màu: painting. painting pictures là vẽ tranh.' },
        { pic: 'basketball', q: 'I play ___ with my friends.', a: ['basketball'], why: 'Hình là quả bóng rổ: basketball. play basketball là chơi bóng rổ.' },
      ] },
      { ...P_TF, passage: "Hi. I'm Nam. I'm eight years old. This is my classroom. I have a blue ruler and two red pens. My friend Minh has a blue ruler, too. He likes running. I like swimming. At break time, we play football in the playground.", items: [
        { q: 'Nam is eight years old.', a: true, quote: "I'm eight years old.", why: 'Nam nói I\'m eight years old: Nam 8 tuổi.' },
        { q: 'Nam has two blue pens.', a: false, quote: 'two red pens', why: 'Nam có two red pens (hai bút màu đỏ), không phải blue. Màu xanh là cây thước.' },
        { q: 'Minh likes running.', a: true, quote: 'He likes running.', why: 'He likes running: Minh thích chạy bộ.' },
        { q: 'Nam and Minh have rulers of the same colour.', a: true, quote: 'My friend Minh has a blue ruler, too.', why: 'Nam có thước màu xanh, Minh cũng có thước màu xanh (a blue ruler, too): cùng màu.' },
      ] },
      { ...P_ORDER, items: [
        { w: ['a', 'have', 'I', 'book', '.'], a: ['I have a book.'], why: 'I have + a + đồ vật: I have a book.' },
        { w: ['your', 'please', 'Open', 'book', ',', '.'], a: ['Open your book, please.'], why: 'Câu yêu cầu lịch sự: Open your book, please. Từ please đứng cuối, sau dấu phẩy.' },
        { w: ['old', 'How', 'you', 'are', '?'], a: ['How old are you?'], why: 'Hỏi tuổi: How old are you?' },
        { w: ['play', 'I', 'football', 'with my friends', 'at break time', '.'], a: ['I play football with my friends at break time.', 'I play football at break time with my friends.'], why: 'I play football (mình chơi bóng đá), with my friends (với các bạn), at break time (vào giờ ra chơi).' },
      ] },
    ],
  },
  {
    id: 'bai-tap', title: 'Bài tập bổ sung', icon: '➕', color: '#DB2777', voice: 'enEmma',
    parts: [
      { en: 'Exercise 1. Circle the odd one out.', vi: 'Chọn từ khác loại.', type: 'odd', items: [
        { o: ['seven', 'nine', 'name', 'six'], a: 2, why: 'seven, nine, six là số đếm. name nghĩa là "tên".' },
        { o: ['mouth', 'teacher', 'nose', 'face'], a: 1, why: 'mouth, nose, face là bộ phận cơ thể. teacher (giáo viên) là người.' },
        { o: ['cooking', 'drawing', 'dancing', 'classroom'], a: 3, why: 'cooking, drawing, dancing là sở thích. classroom (lớp học) là một nơi.' },
        { o: ['library', 'gym', 'notebook', 'playground'], a: 2, why: 'library, gym, playground là nơi trong trường. notebook (quyển vở) là đồ dùng học tập.' },
        { o: ['stand up', 'sit down', 'yellow', 'come here'], a: 2, why: 'stand up, sit down, come here là lời yêu cầu (hành động). yellow là màu sắc.' },
        { o: ['pencil case', 'eraser', 'hand', 'school bag'], a: 2, why: 'pencil case, eraser, school bag là đồ dùng học tập. hand (bàn tay) là bộ phận cơ thể.' },
        { o: ['orange', 'white', 'brown', 'chess'], a: 3, why: 'orange, white, brown là màu sắc. chess (cờ vua) là trò chơi.' },
        { o: ['football', 'badminton', 'painting', 'volleyball'], a: 2, why: 'football, badminton, volleyball là môn thể thao chơi với bóng, cầu. painting (vẽ tranh) là sở thích.' },
      ] },
      { en: 'Exercise 2. Circle the word with a different sound.', vi: 'Chạm vào từ để nghe, chọn từ có âm khác ba từ còn lại.', type: 'sound', items: [
        { o: ['hi', 'hello', 'bye', 'hair'], a: 2, why: 'hi, hello, hair đều bắt đầu bằng âm /h/. bye bắt đầu bằng âm /b/.' },
        { o: ['nine', 'my', 'name', 'nose'], a: 1, why: 'nine, name, nose đều bắt đầu bằng âm /n/. my bắt đầu bằng âm /m/.' },
        { o: ['this', 'thank', 'that', 'they'], a: 1, why: 'this, that, they: th đọc là /ð/, cổ rung. thank: th đọc là /θ/, chỉ thổi hơi, cổ không rung.' },
        { o: ['hair', 'chair', 'ear', 'pair'], a: 2, why: 'hair, chair, pair có vần air đọc là /eə/ (e-ơ). ear đọc là /ɪə/ (i-ơ).' },
        { o: ['pen', 'running', 'painting', 'pencil'], a: 1, why: 'pen, painting, pencil đều bắt đầu bằng âm /p/. running bắt đầu bằng âm /r/.' },
        { o: ['play', 'classroom', 'playground', 'playing'], a: 1, why: 'play, playground, playing đều bắt đầu bằng /pl/. classroom bắt đầu bằng /kl/.' },
        { o: ['stand', 'speak', 'stop', 'start'], a: 1, why: 'stand, stop, start đều bắt đầu bằng /st/. speak bắt đầu bằng /sp/.' },
        { o: ['brown', 'black', 'blue', 'block'], a: 0, why: 'black, blue, block đều bắt đầu bằng /bl/. brown bắt đầu bằng /br/.' },
      ] },
      { en: 'Exercise 3. Circle the correct answer.', vi: 'Chọn đáp án đúng.', type: 'choose', items: [
        { q: 'Hi! ___ am Peter.', o: ['My', 'I', 'You'], a: 1, why: 'Đi với am luôn là I: I am Peter (mình là Peter).' },
        { q: 'My ___ is Daisy.', o: ['name', 'old', 'fine'], a: 0, why: 'Daisy là một cái tên: My name is Daisy.' },
        { q: "I'm seven ___ old.", o: ['year', 'name', 'years'], a: 2, why: 'seven là nhiều năm nên years có s: seven years old.' },
        { q: 'That ___ my teacher, Ms Hoa.', o: ['are', 'is', 'am'], a: 1, why: 'That (một người) đi với is: That is my teacher.' },
        { q: 'Touch ___ face, please!', o: ['you', 'I', 'your'], a: 2, why: 'your face là "mặt của em". you và I không đứng trước đồ vật để chỉ của ai.' },
        { q: 'I like ___ pictures.', o: ['drawing', 'draw', 'draws'], a: 0, why: 'Sau like dùng động từ thêm -ing: I like drawing pictures.' },
        { q: 'Is this ___ gym? Yes, it is.', o: ['we', 'our', 'us'], a: 1, why: 'our gym là "phòng thể dục của chúng mình". Chỉ của ai thì dùng our.' },
        { q: 'May I sit down? Yes, you ___.', o: ['do', 'are', 'can'], a: 2, why: 'Câu xin phép May I …? trả lời Yes, you can.' },
        { q: 'I have ___ eraser and a pencil.', o: ['an', 'a', 'two'], a: 0, why: 'eraser bắt đầu bằng chữ e (nguyên âm) nên dùng an.' },
        { q: 'My notebooks ___ green.', o: ['am', 'are', 'is'], a: 1, why: 'notebooks có s, là nhiều quyển vở, nên dùng are.' },
        { q: 'I ___ word puzzles at break time.', o: ['play', 'have', 'do'], a: 0, why: 'play word puzzles là chơi giải ô chữ.' },
        { q: 'Do you like volleyball? No, I ___.', o: ["don't", "isn't", "can't"], a: 0, why: 'Câu hỏi Do you …? trả lời No, I don\'t.' },
      ] },
    ],
  },
];
