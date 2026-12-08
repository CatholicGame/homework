// 📝 Dịch đoạn văn: bước cuối của mỗi bài Ngữ pháp tiếng Anh (src/games/enGrammar/para.js).
// Mỗi bài một đoạn tiếng Việt khoảng 50 từ, bé dịch sang tiếng Anh, cô DeepSeek chấm (api/writing/review.js mode 'engpara').
// Đoạn văn CHỈ dùng ngữ pháp của bài đó và các bài đứng trước theo thứ tự Bài N trên màn hình (UNITS trong units.js),
// ví dụ Bài 10 (g11, tả đồ vật) chưa có my/your (Bài 13), chưa có việc hằng ngày (Bài 19), chưa có and/but (Bài 45).
//   title  tên đoạn
//   vi     đoạn tiếng Việt bé dịch (cậu ấy = he, cô ấy = she)
//   en     một bản dịch mẫu (cô dùng để đối chiếu; bé viết cách khác đúng vẫn được)
//   words  từ khó: 'tiếng Việt: English · ...' (bé bấm 📖 mới hiện)
// Kiểm tra: node scripts/en-grammar-para-check.mjs

export const PARAS = {
  g01: {
    title: 'Các bạn của tớ',
    vi: 'Xin chào! Tớ là Nam. Tớ tám tuổi. Hôm nay tớ rất vui. Lan cũng tám tuổi. Cô ấy tốt bụng. Cô ấy vui tính. Minh chín tuổi. Cậu ấy cao. Cậu ấy khoẻ. Mai bảy tuổi. Cô ấy nhỏ nhắn. Cô ấy nhút nhát. Chúng tớ vui. Bạn cũng vui nữa!',
    en: 'Hello! I am Nam. I am eight. I am very happy today. Lan is eight too. She is kind. She is funny. Minh is nine. He is tall. He is strong. Mai is seven. She is small. She is shy. We are happy. You are happy too!',
    words: 'tốt bụng: kind · vui tính: funny · khoẻ: strong · nhỏ nhắn: small · nhút nhát: shy',
  },
  g02: {
    title: 'Một ngày mưa',
    vi: 'Tớ là Mai. Tớ không cao. Tớ nhỏ người. Hôm nay tớ không buồn. Tớ vui. Bin không có ở đây. Cậu ấy bị ốm. Lan không ốm. Cô ấy khoẻ. Trời không nắng. Trời mưa. Chúng tớ không lạnh. Chúng tớ không đói. Chúng tớ ổn.',
    en: 'I am Mai. I am not tall. I am small. I am not sad today. I am happy. Bin is not here. He is sick. Lan is not sick. She is fine. It is not sunny. It is rainy. We are not cold. We are not hungry. We are OK.',
    words: 'ở đây: here · bị ốm: sick · khoẻ: fine · nắng: sunny · mưa: rainy',
  },
  g03: {
    title: 'Hỏi thăm bạn',
    vi: 'Bin: Chào Lan! Bạn ổn không? Lan: Có, tớ ổn. Bin: Bạn có đói không? Lan: Không, tớ không đói. Tớ khát. Bin: Nam có ở đây không? Lan: Không, cậu ấy không ở đây. Cậu ấy bị ốm. Bin: Cậu ấy có ổn không? Lan: Có, cậu ấy ổn. Bin: Hôm nay trời có lạnh không? Lan: Không. Trời nóng.',
    en: 'Bin: Hi, Lan! Are you OK? Lan: Yes, I am. Bin: Are you hungry? Lan: No, I am not. I am thirsty. Bin: Is Nam here? Lan: No, he is not. He is sick. Bin: Is he OK? Lan: Yes, he is. Bin: Is it cold today? Lan: No, it is not. It is hot.',
    words: 'ổn: OK · đói: hungry · khát: thirsty · bị ốm: sick',
  },
  g04: {
    title: 'Ai đây, cái gì đây?',
    vi: 'Tớ là Minh. Tớ là học sinh. Lan cũng là học sinh. Thầy Tân là giáo viên. Thầy ấy hiền. Cô Hoa là bác sĩ. Bin không phải là học sinh. Cậu ấy là em bé. Nó có phải là quả táo không? Không phải. Nó là quả cam. Nó có phải là con chim không? Đúng rồi. Nó là con cú!',
    en: 'I am Minh. I am a pupil. Lan is a pupil too. Mr Tan is a teacher. He is kind. Mrs Hoa is a doctor. Bin is not a pupil. He is a baby. Is it an apple? No, it is not. It is an orange. Is it a bird? Yes, it is. It is an owl!',
    words: 'học sinh: pupil · giáo viên: teacher · hiền: kind · bác sĩ: doctor · em bé: baby · con cú: owl',
  },
  g05: {
    title: 'Ở nông trại',
    vi: 'Tớ là Tom. Tớ là nông dân. Bò thì to. Vịt thì nhỏ. Thỏ thì dễ thương. Cáo thì xấu tính. Chúng có phải là chó không? Không phải. Chúng là mèo. Chúng có phải là mèo con không? Đúng vậy. Hai con mèo màu đen. Ba con mèo màu trắng. Ngựa thì nhanh. Chó thì thân thiện.',
    en: 'I am Tom. I am a farmer. Cows are big. Ducks are small. Rabbits are cute. Foxes are bad. Are they dogs? No, they are not. They are cats. Are they kittens? Yes, they are. Two cats are black. Three cats are white. Horses are fast. Dogs are friendly.',
    words: 'nông dân: farmer · dễ thương: cute · xấu tính: bad · mèo con: kitten · thân thiện: friendly',
  },
  g38: {
    title: 'Bữa trưa',
    vi: 'Đến giờ ăn trưa rồi. Tớ đói. Cơm nóng. Canh cũng nóng. Sữa lạnh. Bánh mì mềm. Phô mai màu vàng. Một quả trứng màu trắng. Hai quả cam ngọt. Vài quả táo màu đỏ. Vài quả táo màu xanh lá. Nước rất tốt. Nước ép thì ngọt. Bạn có đói không? Có, tớ đói!',
    en: 'It is lunch time. I am hungry. Rice is hot. Soup is hot too. Milk is cold. Bread is soft. Cheese is yellow. An egg is white. Two oranges are sweet. Some apples are red. Some apples are green. Water is very good. Juice is sweet. Are you hungry? Yes, I am!',
    words: 'giờ ăn trưa: lunch time · canh: soup · mềm: soft · phô mai: cheese · nước ép: juice',
  },
  g06: {
    title: 'Trong lớp học',
    vi: 'Đây là Lan. Cô ấy là học sinh. Kia là thầy Nam. Thầy ấy là giáo viên. Đây là một cái cặp. Nó không to. Kia là một cái thước. Nó dài. Đây có phải là cục tẩy không? Đúng rồi. Kia có phải là cây bút mực không? Không phải. Nó là bút chì. Cái này vui quá!',
    en: 'This is Lan. She is a pupil. That is Mr Nam. He is a teacher. This is a bag. It is not big. That is a ruler. It is long. Is this an eraser? Yes, it is. Is that a pen? No, it is not. It is a pencil. This is fun!',
    words: 'cặp: bag · thước: ruler · dài: long · cục tẩy: eraser · bút mực: pen · bút chì: pencil',
  },
  g07: {
    title: 'Đồ vật quanh em',
    vi: 'Đây là những quyển sách. Chúng còn mới. Kia là những cây bút. Chúng màu đỏ. Đây là một cái bàn học. Kia là một cái cửa. Đây có phải là những cây bút sáp màu không? Đúng vậy. Kia có phải là những quả táo không? Không phải. Chúng là những quả bóng. Những quả bóng này nhỏ. Những quả bóng kia to. Kia không phải là mèo. Chúng là chó.',
    en: 'These are books. They are new. Those are pens. They are red. This is a desk. That is a door. Are these crayons? Yes, they are. Are those apples? No, they are not. They are balls. These balls are small. Those balls are big. Those are not cats. They are dogs.',
    words: 'bàn học: desk · cửa: door · bút sáp màu: crayons · quả bóng: ball',
  },
  g08: {
    title: 'Ở sở thú',
    vi: 'Đây là sở thú. Có một con sư tử. Nó to. Có hai con hổ. Chúng không đói. Có một con voi. Nó rất to. Có ba con khỉ. Chúng buồn cười. Có vài con chim. Chúng màu đỏ. Có một ít nước. Nước lạnh. Có con rắn nào không? Không có.',
    en: 'This is a zoo. There is a lion. It is big. There are two tigers. They are not hungry. There is an elephant. It is very big. There are three monkeys. They are funny. There are some birds. They are red. There is some water. It is cold. Is there a snake? No, there is not.',
    words: 'sở thú: zoo · sư tử: lion · con hổ: tiger · con voi: elephant · con khỉ: monkey · con rắn: snake',
  },
  g11: {
    title: 'Công viên',
    vi: 'Đây là một công viên lớn. Có một cái cây cao. Có những bông hoa màu hồng. Có một cái ao nhỏ. Có hai con vịt trắng. Chúng vui vẻ. Kia là một chiếc xe đạp màu đỏ. Có một con chó đen. Nó không phải là con chó to. Nó là một con chó nhỏ. Đây là những quả táo xanh. Chúng ngọt.',
    en: 'This is a big park. There is a tall tree. There are pink flowers. There is a small pond. There are two white ducks. They are happy. That is a red bike. There is a black dog. It is not a big dog. It is a small dog. These are green apples. They are sweet.',
    words: 'công viên: park · bông hoa: flower · cái ao: pond · xe đạp: bike',
  },
  g09: {
    title: 'Ai có gì?',
    vi: 'Tớ có một ngôi nhà nhỏ. Tớ có một con mèo. Nó màu trắng. Lan có một con chó. Nó màu nâu. Nam có hai con chim. Chúng màu vàng. Chúng tớ có một khu vườn. Có vài cái cây cao. Có một cái ao nhỏ. Mai có một chiếc xe đạp mới. Nó màu hồng. Bin có một con diều màu đỏ. Bạn có một quả bóng.',
    en: 'I have a small house. I have a cat. It is white. Lan has a dog. It is brown. Nam has two birds. They are yellow. We have a garden. There are some tall trees. There is a small pond. Mai has a new bike. It is pink. Bin has a red kite. You have a ball.',
    words: 'ngôi nhà: house · màu nâu: brown · khu vườn: garden · con diều: kite',
  },
  g35: {
    title: 'Con vật cưng',
    vi: 'Tớ có một con vật cưng. Nó là một con chuột hamster. Nó có đôi tai nhỏ. Nó có cái đuôi ngắn. Lan có một con vẹt. Nó có đôi cánh màu xanh lá. Nam không có con vật cưng nào. Cậu ấy có một con rô-bốt to. Mai có hai con cá. Chúng có đuôi màu cam. Bạn có con vật cưng không?',
    en: 'I have got a pet. It is a hamster. It has got small ears. It has got a short tail. Lan has got a parrot. It has got green wings. Nam hasn\'t got a pet. He has got a big robot. Mai has got two fish. They have got orange tails. Have you got a pet?',
    words: 'con vật cưng: pet · tai: ears · đuôi: tail · con vẹt: parrot · cánh: wings',
  },
  g10: {
    title: 'Gia đình tớ',
    vi: 'Đây là gia đình tớ. Bố tớ cao. Tóc bố ngắn. Mẹ tớ hiền. Mắt mẹ màu nâu. Em gái tớ sáu tuổi. Tên em ấy là Na. Búp bê của em ấy màu hồng. Anh trai tớ có một con chó. Con chó của anh ấy rất buồn cười. Nhà chúng tớ nhỏ. Vườn của chúng tớ rộng. Gia đình bạn có đông không?',
    en: 'This is my family. My dad is tall. His hair is short. My mum is kind. Her eyes are brown. My sister is six. Her name is Na. Her doll is pink. My brother has got a dog. His dog is very funny. Our house is small. Our garden is big. Is your family big?',
    words: 'gia đình: family · tóc: hair · mắt: eyes · búp bê: doll · đông: big',
  },
  g29: {
    title: 'Quà sinh nhật',
    vi: 'Hôm nay là sinh nhật tớ. Cái bánh này dành cho tớ. Những bông hoa này dành cho mẹ tớ. Chúng dành cho bà ấy. Quả bóng kia dành cho Bin. Nó dành cho cậu ấy. Những cái kẹo này dành cho các bạn tớ. Chúng dành cho họ. Món quà này có phải dành cho bạn không? Đúng vậy, nó dành cho bạn!',
    en: 'It is my birthday. This cake is for me. These flowers are for my mum. They are for her. That ball is for Bin. It is for him. These sweets are for my friends. They are for them. Is this present for you? Yes, it is for you!',
    words: 'sinh nhật: birthday · dành cho: for · kẹo: sweets · món quà: present',
  },
  g30: {
    title: 'Cặp của ai?',
    vi: 'Ở đây có bốn cái cặp. Cái cặp màu đỏ là của tớ. Cái cặp màu xanh dương là của bạn. Cái cặp màu hồng là của cô ấy. Cái cặp màu đen là của cậu ấy. Cây bút này có phải của bạn không? Không, nó không phải của tớ. Nó là của cậu ấy. Những quyển sách này là của chúng tớ. Những quyển sách kia là của họ. Con diều to kia cũng là của chúng tớ!',
    en: 'There are four bags here. The red bag is mine. The blue bag is yours. The pink bag is hers. The black bag is his. Is this pen yours? No, it is not mine. It is his. These books are ours. Those books are theirs. That big kite is ours too!',
    words: 'cặp: bag · màu xanh dương: blue · con diều: kite',
  },
  g31: {
    title: 'Đồ của ai?',
    vi: 'Cái cặp này của ai? Nó là cặp của Lan. Đôi giày này của ai? Đó là giày của Nam. Cái mũ kia của ai? Đó là mũ của bố tớ. Con mèo này của ai? Nó là mèo của Mai. Tên nó là Kitty. Đây có phải là quả bóng của Bin không? Không phải. Đó là quả bóng của Tom. Ô tô của mẹ tớ màu trắng.',
    en: 'Whose bag is this? It is Lan\'s bag. Whose shoes are these? They are Nam\'s shoes. Whose hat is that? It is my dad\'s hat. Whose cat is this? It is Mai\'s cat. Its name is Kitty. Is this Bin\'s ball? No, it is not. It is Tom\'s ball. My mum\'s car is white.',
    words: 'đôi giày: shoes · cái mũ: hat · tên nó: its name · ô tô: car',
  },
  g12: {
    title: 'Tớ biết làm gì?',
    vi: 'Tớ là Nam. Tớ biết bơi. Tớ biết đi xe đạp. Tớ không biết thả diều. Em gái tớ bốn tuổi. Em ấy biết hát. Em ấy chưa biết đọc. Con chó của tớ có thể chạy nhanh. Nó không trèo cây được. Con mèo của tớ trèo cây được. Chim biết bay. Cá biết bơi. Bạn có biết vẽ không?',
    en: 'I am Nam. I can swim. I can ride a bike. I can\'t fly a kite. My sister is four. She can sing. She can\'t read. My dog can run fast. It can\'t climb trees. My cat can climb trees. Birds can fly. Fish can swim. Can you draw?',
    words: 'đi xe đạp: ride a bike · thả diều: fly a kite · trèo cây: climb trees · vẽ: draw',
  },
  g36: {
    title: 'Xin phép mẹ',
    vi: 'Bin: Mẹ ơi, con ăn một quả táo được không ạ? Mẹ: Được con. Bin: Con uống thêm nước ép được không ạ? Mẹ: Được. Bin: Mẹ giúp con được không? Cặp của con nặng. Mẹ: Ừ. Bin: Con xem ti vi được không ạ? Mẹ: Không được. Muộn rồi. Bin: Mẹ đọc truyện cho con được không? Mẹ: Được chứ.',
    en: 'Bin: Mum, can I have an apple, please? Mum: Yes, you can. Bin: Can I have some juice too? Mum: Yes. Bin: Can you help me? My bag is heavy. Mum: OK. Bin: Can I watch TV? Mum: No, you can\'t. It is late. Bin: Can you read a story for me? Mum: Yes, I can.',
    words: 'nước ép: juice · nặng: heavy · xem ti vi: watch TV · muộn: late · truyện: story',
  },
  g13: {
    title: 'Buổi sáng nhà tớ',
    vi: 'Mỗi sáng, tớ dậy sớm. Tớ đánh răng. Tớ ăn bánh mì. Tớ uống sữa. Bố tớ uống cà phê. Mẹ tớ nấu cơm. Anh trai tớ chơi bóng đá. Bà tớ tưới hoa. Ông tớ đọc sách. Em gái tớ xem phim hoạt hình. Con mèo nhà tớ ngủ cả ngày. Chúng tớ rất thích ngày Chủ nhật!',
    en: 'Every morning, I get up early. I brush my teeth. I eat bread. I drink milk. My dad drinks coffee. My mum cooks rice. My brother plays football. My grandma waters the flowers. My grandpa reads books. My sister watches cartoons. Our cat sleeps all day. We love Sundays!',
    words: 'dậy: get up · đánh răng: brush my teeth · tưới: water · phim hoạt hình: cartoons · cả ngày: all day',
  },
  g14: {
    title: 'Mèo lười, chó chăm',
    vi: 'Con mèo của tớ rất lười. Nó không chạy. Nó không chơi. Nó không bắt chuột. Nó ngủ cả ngày. Con chó của tớ không lười. Nó chạy nhanh. Nó không ngủ nhiều. Anh trai tớ không thích mèo. Anh ấy thích chó. Tớ không thích chó. Tớ thích mèo. Chúng tớ không ăn kẹo mỗi ngày.',
    en: 'My cat is very lazy. It doesn\'t run. It doesn\'t play. It doesn\'t catch mice. It sleeps all day. My dog isn\'t lazy. It runs fast. It doesn\'t sleep much. My brother doesn\'t like cats. He likes dogs. I don\'t like dogs. I like cats. We don\'t eat sweets every day.',
    words: 'lười: lazy · bắt chuột: catch mice · nhiều: much · kẹo: sweets',
  },
  g15: {
    title: 'Bạn có thích không?',
    vi: 'Nam: Bạn có thích kem không? Lan: Có, tớ thích. Nam: Anh trai bạn có thích kem không? Lan: Không. Anh ấy thích bánh ngọt. Nam: Bạn có con vật cưng không? Lan: Có. Tớ có một con thỏ. Nam: Nó có ăn cà rốt không? Lan: Có. Nam: Nó có ngủ nhiều không? Lan: Có. Nó ngủ cả ngày!',
    en: 'Nam: Do you like ice cream? Lan: Yes, I do. Nam: Does your brother like ice cream? Lan: No, he doesn\'t. He likes cake. Nam: Do you have a pet? Lan: Yes, I do. I have a rabbit. Nam: Does it eat carrots? Lan: Yes, it does. Nam: Does it sleep a lot? Lan: Yes, it does. It sleeps all day!',
    words: 'kem: ice cream · bánh ngọt: cake · con vật cưng: pet · cà rốt: carrots · nhiều: a lot',
  },
  g16: {
    title: 'Chủ nhật bận rộn',
    vi: 'Hôm nay là Chủ nhật. Hôm nay chúng tớ bận rộn. Bố tớ đang nấu bữa trưa. Mẹ tớ đang đọc sách. Bà tớ đang tưới hoa. Anh trai tớ đang chơi trò chơi. Em gái tớ đang vẽ một con mèo. Con chó nhà tớ đang ngủ. Lúc này tớ không ngủ. Tớ đang giúp bố. Bạn có đang giúp mẹ không?',
    en: 'It is Sunday. We are busy today. My dad is cooking lunch. My mum is reading a book. My grandma is watering the flowers. My brother is playing a game. My sister is drawing a cat. Our dog is sleeping. I am not sleeping now. I am helping my dad. Are you helping your mum?',
    words: 'bận rộn: busy · bữa trưa: lunch · tưới: water · trò chơi: game · lúc này: now',
  },
  g17: {
    title: 'Phòng ngủ của tớ',
    vi: 'Đây là phòng ngủ của tớ. Có một cái giường ở cạnh cửa sổ. Gấu bông của tớ ở trên giường. Sách của tớ ở trên bàn học. Bút chì của tớ ở trong hộp. Con mèo của tớ ở dưới gầm giường. Nó đang ngủ. Cặp của tớ ở cạnh cửa ra vào. Quả bóng của tớ có ở dưới ghế không? Có đấy!',
    en: 'This is my bedroom. There is a bed next to the window. My teddy bear is on the bed. My books are on the desk. My pencils are in the box. My cat is under the bed. It is sleeping. My bag is next to the door. Is my ball under the chair? Yes, it is!',
    words: 'phòng ngủ: bedroom · giường: bed · cửa sổ: window · gấu bông: teddy bear · ghế: chair',
  },
  g26: {
    title: 'Thời gian biểu',
    vi: 'Tớ dậy lúc sáu giờ. Tớ đi học lúc bảy giờ. Tớ ăn trưa lúc mười một giờ. Vào thứ Hai, tớ có môn tiếng Anh. Vào thứ Sáu, tớ có môn mĩ thuật. Tớ chơi bóng đá vào buổi chiều. Tớ đọc sách vào buổi tối. Vào Chủ nhật, tớ thăm bà. Sinh nhật tớ vào tháng Năm. Tháng Năm trời nóng.',
    en: 'I get up at six o\'clock. I go to school at seven o\'clock. I have lunch at eleven o\'clock. On Monday, I have English. On Friday, I have art. I play football in the afternoon. I read books in the evening. On Sunday, I visit my grandma. My birthday is in May. It is hot in May.',
    words: 'đi học: go to school · ăn trưa: have lunch · môn mĩ thuật: art · thăm: visit',
  },
  g25: {
    title: 'Bạn mới',
    vi: 'Mai: Bạn gái kia là ai? Nam: Đó là Lan. Cô ấy là bạn mới của tớ. Mai: Cô ấy đến từ đâu? Nam: Cô ấy đến từ Huế. Mai: Trong tay cô ấy có gì thế? Nam: Đó là một con diều. Mai: Khi nào các bạn thả diều? Nam: Chúng tớ thả diều vào Chủ nhật. Mai: Các bạn thả diều ở đâu? Nam: Ở công viên.',
    en: 'Mai: Who is that girl? Nam: She is Lan. She is my new friend. Mai: Where is she from? Nam: She is from Hue. Mai: What is in her hand? Nam: It is a kite. Mai: When do you fly kites? Nam: We fly kites on Sunday. Mai: Where do you fly them? Nam: In the park.',
    words: 'đến từ: be from · trong tay: in her hand · thả diều: fly kites',
  },
  g37: {
    title: 'Em gái của Nam',
    vi: 'Lan: Em gái bạn mấy tuổi? Nam: Em ấy năm tuổi. Lan: Em ấy có bao nhiêu món đồ chơi? Nam: Em ấy có mười món đồ chơi. Lan: Em ấy thích món đồ chơi nào? Nam: Em ấy thích con gấu màu hồng. Lan: Hôm nay em ấy thế nào? Nam: Em ấy khoẻ. Lan: Bạn có mấy con mèo? Nam: Hai con.',
    en: 'Lan: How old is your sister? Nam: She is five. Lan: How many toys has she got? Nam: She has got ten toys. Lan: Which toy does she like? Nam: She likes the pink bear. Lan: How is she today? Nam: She is fine. Lan: How many cats have you got? Nam: Two.',
    words: 'đồ chơi: toy · con gấu: bear · khoẻ: fine',
  },
  g24: {
    title: 'Làm bánh',
    vi: 'Chúng tớ đang làm một cái bánh. Chúng tớ có một ít bột. Chúng tớ có vài quả trứng. Chúng tớ không có chút đường nào. Trong tủ lạnh có sữa không? Có, có một ít sữa. Có quả táo nào không? Không, không có quả táo nào. Có vài quả chuối. Tớ ăn một ít sô-cô-la được không? Xin lỗi, không có tí sô-cô-la nào.',
    en: 'We are making a cake. We have got some flour. We have got some eggs. We haven\'t got any sugar. Is there any milk in the fridge? Yes, there is some milk. Are there any apples? No, there aren\'t any apples. There are some bananas. Can I have some chocolate? Sorry, there isn\'t any chocolate.',
    words: 'bột: flour · đường: sugar · tủ lạnh: fridge · sô-cô-la: chocolate',
  },
  g32: {
    title: 'Giờ thể dục',
    vi: 'Đến giờ thể dục. Cô giáo nói: Đứng lên! Xếp hàng! Không nói chuyện! Đi bộ ra sân chơi. Đừng chạy trên cầu thang. Giờ thì nhảy lên! Chạm vào ngón chân. Đừng dừng lại! Giỏi lắm! Sau đó cô nói: Chúng ta chơi một trò chơi nào! Chúng ta cùng chạy nào! Chúng tớ rất vui.',
    en: 'It is P.E. time. Our teacher says: Stand up! Line up! Don\'t talk! Walk to the playground. Don\'t run on the stairs. Now jump! Touch your toes. Don\'t stop! Good job! Then she says: Let\'s play a game! Let\'s run! We are very happy.',
    words: 'giờ thể dục: P.E. time · xếp hàng: line up · sân chơi: playground · cầu thang: stairs · ngón chân: toes',
  },
  g33: {
    title: 'Sở thích cả nhà',
    vi: 'Tớ rất thích bơi. Bơi thật vui. Anh trai tớ thích chơi bóng đá. Em gái tớ thích nhảy múa. Em ấy không thích chạy. Bố tớ thích nấu ăn. Mẹ tớ rất thích đọc sách. Ông tớ thích câu cá. Bà tớ thích xem ti vi. Tớ thích vẽ con vật. Với tớ, vẽ thật dễ. Bạn có thích vẽ không?',
    en: 'I love swimming. Swimming is fun. My brother likes playing football. My sister likes dancing. She doesn\'t like running. My dad likes cooking. My mum loves reading books. My grandpa likes fishing. My grandma likes watching TV. I like drawing animals. Drawing is easy for me. Do you like drawing?',
    words: 'nhảy múa: dance · nấu ăn: cook · câu cá: fish · con vật: animals · dễ: easy',
  },
  g34: {
    title: 'Ở nhà hàng',
    vi: 'Bồi bàn: Xin chào! Cháu muốn dùng gì? Nam: Cháu muốn một cái bánh pizza ạ. Bồi bàn: Cháu có muốn uống gì không? Nam: Dạ có. Cháu muốn một ít nước cam. Bồi bàn: Em gái cháu muốn dùng gì? Nam: Em ấy muốn một ít súp gà. Bồi bàn: Em ấy có muốn ăn kem không? Nam: Dạ không, cảm ơn ạ. Bồi bàn: Đây ạ! Nam: Cảm ơn ạ!',
    en: 'Waiter: Hello! What would you like? Nam: I\'d like a pizza, please. Waiter: Would you like a drink? Nam: Yes, please. I\'d like some orange juice. Waiter: What would your sister like? Nam: She\'d like some chicken soup. Waiter: Would she like some ice cream? Nam: No, thank you. Waiter: Here you are! Nam: Thank you!',
    words: 'bồi bàn: waiter · đồ uống: a drink · nước cam: orange juice · súp gà: chicken soup',
  },
  g18: {
    title: 'Đi sở thú hôm qua',
    vi: 'Hôm qua là Chủ nhật. Trời nắng. Tớ ở sở thú cùng gia đình. Những con sư tử rất to. Những con khỉ rất buồn cười. Một chú voi con rất dễ thương. Em gái tớ vui. Anh trai tớ mệt. Buổi trưa chúng tớ đói bụng. Bữa trưa rất ngon. Sở thú thật tuyệt!',
    en: 'Yesterday was Sunday. It was sunny. I was at the zoo with my family. The lions were very big. The monkeys were very funny. A baby elephant was very cute. My sister was happy. My brother was tired. We were hungry at noon. Our lunch was very good. The zoo was great!',
    words: 'sở thú: zoo · voi con: baby elephant · mệt: tired · buổi trưa: at noon · tuyệt: great',
  },
  g19: {
    title: 'Cuối tuần ở nhà bà',
    vi: 'Cuối tuần trước, tớ ở nhà bà. Tớ giúp bà ở ngoài vườn. Chúng tớ tưới hoa. Chúng tớ hái vài quả táo. Buổi chiều, trời mưa. Chúng tớ chơi bài. Bà tớ nấu canh cá. Tớ rửa bát. Buổi tối, chúng tớ xem ti vi. Tớ rất thích cuối tuần đó.',
    en: 'Last weekend, I stayed at my grandma\'s house. I helped her in the garden. We watered the flowers. We picked some apples. In the afternoon, it rained. We played cards. My grandma cooked fish soup. I washed the dishes. In the evening, we watched TV. I liked the weekend very much.',
    words: 'cuối tuần trước: last weekend · ở: stay · hái: pick · chơi bài: play cards · rửa bát: wash the dishes',
  },
  g20: {
    title: 'Đi biển',
    vi: 'Hôm qua tớ đi biển cùng gia đình. Chúng tớ dậy sớm. Chúng tớ đi xe buýt. Biển màu xanh. Tớ bơi ở biển. Em gái tớ làm một lâu đài cát. Bố tớ bắt được một con cá to. Chúng tớ ăn hải sản vào bữa trưa. Tớ uống nước dừa. Chúng tớ ngắm hoàng hôn rất đẹp. Chúng tớ về nhà muộn.',
    en: 'Yesterday I went to the beach with my family. We got up early. We took a bus. The sea was blue. I swam in the sea. My sister made a sand castle. My dad caught a big fish. We ate seafood for lunch. I drank coconut juice. We saw a beautiful sunset. We came home late.',
    words: 'biển: beach, sea · đi xe buýt: take a bus · lâu đài cát: sand castle · hải sản: seafood · nước dừa: coconut juice · hoàng hôn: sunset',
  },
  g21: {
    title: 'Bữa tiệc của Lan',
    vi: 'Mai: Bạn có đi dự tiệc của Lan không? Nam: Có, tớ có đi. Mai: Bạn có ăn bánh không? Nam: Có, tớ có ăn. Bánh ngon lắm. Mai: Bin có đi không? Nam: Không. Cậu ấy bị ốm. Mai: Bạn có nhảy không? Nam: Không, tớ không nhảy. Tớ hát một bài. Mai: Lan có thích quà của cô ấy không? Nam: Có, cô ấy thích.',
    en: 'Mai: Did you go to Lan\'s party? Nam: Yes, I did. Mai: Did you eat cake? Nam: Yes, I did. It was yummy. Mai: Did Bin go? Nam: No, he didn\'t. He was sick. Mai: Did you dance? Nam: No, I didn\'t. I sang a song. Mai: Did Lan like her presents? Nam: Yes, she did.',
    words: 'bữa tiệc: party · ngon: yummy · nhảy: dance · quà: presents',
  },
  g39: {
    title: 'Hồi tớ năm tuổi',
    vi: 'Ba năm trước, tớ năm tuổi. Hồi đó tớ chưa biết bơi. Tớ không biết đi xe đạp. Tớ không đọc được. Tớ hát được nhiều bài. Tớ vẽ được hoa. Anh tớ lúc đó tám tuổi. Anh ấy đã đọc được sách. Anh ấy đã biết bơi. Bây giờ tớ tám tuổi. Tớ biết bơi. Tớ cũng biết đi xe đạp.',
    en: 'Three years ago, I was five. I couldn\'t swim. I couldn\'t ride a bike. I couldn\'t read. I could sing songs. I could draw flowers. My brother was eight. He could read books. He could swim. Now I am eight. I can swim. I can ride a bike too.',
    words: 'ba năm trước: three years ago · đi xe đạp: ride a bike · bây giờ: now',
  },
  g48: {
    title: 'Một ngày bận rộn',
    vi: 'Hôm qua là một ngày bận rộn. Khi thức dậy, tớ đánh răng. Khi ăn sáng xong, tớ đi học. Khi chuông reo, chúng tớ vào lớp. Khi về đến nhà, tớ làm bài tập. Khi bố về nhà, cả nhà ăn tối. Khi tớ đi ngủ, lúc đó là chín giờ.',
    en: 'Yesterday was a busy day. When I got up, I brushed my teeth. When I finished breakfast, I went to school. When the bell rang, we went into the classroom. When I got home, I did my homework. When my dad came home, we had dinner. When I went to bed, it was nine o\'clock.',
    words: 'bận rộn: busy · chuông reo: the bell rang · về đến nhà: get home · bài tập về nhà: homework · ăn tối: have dinner',
  },
  g23: {
    title: 'Ba con vật cưng',
    vi: 'Nhà tớ có ba con vật cưng. Bun là một con chó. Kit là một con mèo. Tom là một con thỏ. Bun to hơn Kit. Tom nhỏ nhất. Bun già nhất. Nó mười tuổi. Kit nhanh hơn Tom. Tom dễ thương nhất! Bố tớ cao nhất nhà. Tớ thấp hơn anh trai tớ.',
    en: 'My family has got three pets. Bun is a dog. Kit is a cat. Tom is a rabbit. Bun is bigger than Kit. Tom is the smallest. Bun is the oldest. He is ten. Kit is faster than Tom. Tom is the cutest! My dad is the tallest in my family. I am shorter than my brother.',
    words: 'con vật cưng: pets · già: old · nhanh: fast · dễ thương: cute · thấp: short',
  },
  g44: {
    title: 'Ngày hội thể thao',
    vi: 'Hôm qua trường tớ có ngày hội thể thao. Nam chạy rất nhanh. Cậu ấy thắng cuộc đua. Lan nhảy cao. Mai ném bóng giỏi. Bin đi chậm chạp. Cậu ấy mệt. Cô giáo vỗ tay thật to. Chúng tớ reo hò vui vẻ. Tớ chơi bóng đá dở. Đội tớ thua. Các bạn nói chuyện với tớ thật ân cần.',
    en: 'Yesterday we had a sports day at school. Nam ran very fast. He won the race. Lan jumped high. Mai threw the ball well. Bin walked slowly. He was tired. Our teacher clapped loudly. We cheered happily. I played football badly. My team lost. My friends talked to me kindly.',
    words: 'ngày hội thể thao: sports day · thắng: win · cuộc đua: race · ném: throw · vỗ tay: clap · reo hò: cheer · đội: team · thua: lose',
  },
  g45: {
    title: 'Bạn Lan chăm chỉ',
    vi: 'Lan luôn luôn dậy sớm. Cô ấy thường đi bộ đến trường. Thỉnh thoảng cô ấy đi xe đạp. Cô ấy không bao giờ đi học muộn. Cô ấy luôn làm bài tập về nhà. Vào thứ Bảy, cô ấy thường thăm bà. Cô ấy luôn tốt bụng. Cô ấy không bao giờ lười biếng. Thỉnh thoảng tớ chơi với cô ấy. Chúng tớ không bao giờ cãi nhau.',
    en: 'Lan always gets up early. She usually walks to school. She sometimes rides her bike. She is never late for school. She always does her homework. On Saturdays, she usually visits her grandma. She is always kind. She is never lazy. I sometimes play with her. We never fight.',
    words: 'đi bộ đến trường: walk to school · muộn: late · lười biếng: lazy · cãi nhau: fight',
  },
  g40: {
    title: 'Nội quy lớp học',
    vi: 'Đây là nội quy lớp tớ. Chúng tớ phải đến trường đúng giờ. Chúng tớ phải nghe lời cô giáo. Chúng tớ phải giơ tay. Chúng tớ không được chạy trong lớp. Chúng tớ không được la hét. Chúng tớ không được ăn trong giờ học. Chúng tớ phải giữ lớp học sạch sẽ. Chúng tớ phải tốt với bạn bè. Các bạn không được quên bài tập về nhà!',
    en: 'These are our class rules. We must come to school on time. We must listen to our teacher. We must put up our hands. We mustn\'t run in the classroom. We mustn\'t shout. We mustn\'t eat in class. We must keep our classroom clean. We must be kind to our friends. You mustn\'t forget your homework!',
    words: 'nội quy lớp: class rules · đúng giờ: on time · giơ tay: put up your hand · la hét: shout · sạch sẽ: clean · quên: forget',
  },
  g41: {
    title: 'Việc nhà',
    vi: 'Ngày nào tớ cũng phải giúp việc nhà. Tớ phải dọn giường. Tớ phải cho mèo ăn. Anh trai tớ phải rửa bát. Em gái tớ không phải nấu ăn. Em ấy mới bốn tuổi. Hôm qua, tớ phải dọn phòng. Phòng rất bẩn! Bạn có phải giúp việc nhà không?',
    en: 'I have to help at home every day. I have to make my bed. I have to feed the cat. My brother has to wash the dishes. My sister doesn\'t have to cook. She is only four. Yesterday, I had to clean my room. It was very dirty! Do you have to help at home?',
    words: 'giúp việc nhà: help at home · dọn giường: make the bed · cho ăn: feed · dọn phòng: clean the room · bẩn: dirty',
  },
  g42: {
    title: 'Ước mơ',
    vi: 'Tớ muốn trở thành bác sĩ. Tớ muốn giúp người bệnh. Bạn Nam của tớ muốn làm phi công. Em gái tớ muốn làm ca sĩ. Em ấy bắt đầu hát từ lúc bốn tuổi. Mẹ muốn tớ đọc sách mỗi ngày. Tớ cố gắng đọc một quyển sách mỗi tuần. Tớ cần học chăm chỉ.',
    en: 'I want to be a doctor. I want to help sick people. My friend Nam wants to be a pilot. My sister wants to be a singer. She started to sing at four. My mum wants me to read every day. I try to read one book every week. I need to study hard.',
    words: 'người bệnh: sick people · phi công: pilot · ca sĩ: singer · cố gắng: try · chăm chỉ: hard',
  },
  g43: {
    title: 'Đi chợ với mẹ',
    vi: 'Hôm qua tớ đi chợ với mẹ. Chúng tớ đến đó để mua thức ăn. Mẹ mua cá để nấu canh. Tớ mua một cây bút chì để vẽ tranh. Sau đó chúng tớ đến bưu điện để gửi một lá thư. Chúng tớ ra công viên để nghỉ ngơi. Tớ về nhà sớm để làm bài tập.',
    en: 'Yesterday I went to the market with my mum. We went there to buy food. Mum bought some fish to make soup. I bought a pencil to draw pictures. Then we went to the post office to send a letter. We went to the park to have a rest. I went home early to do my homework.',
    words: 'chợ: market · thức ăn: food · bưu điện: post office · gửi: send · lá thư: letter · nghỉ ngơi: have a rest',
  },
  g53: {
    title: 'Ngày Nhà giáo',
    vi: 'Hôm đó là ngày Nhà giáo. Chúng tớ tặng cô giáo một ít hoa. Lan tặng cô một tấm thiệp. Nam vẽ một bức tranh. Cậu ấy tặng nó cho cô. Cô giáo rất vui. Cô kể cho chúng tớ một câu chuyện vui. Sau đó cô cho mỗi bạn một cái kẹo. Tớ mang kẹo về nhà. Tớ cho em gái tớ cái kẹo đó.',
    en: 'It was Teachers\' Day. We gave our teacher some flowers. Lan gave her a card. Nam drew a picture. He gave it to her. Our teacher was very happy. She told us a funny story. Then she gave each pupil a sweet. I took my sweet home. I gave it to my little sister.',
    words: 'ngày Nhà giáo: Teachers\' Day · tặng: give · tấm thiệp: card · kể: tell · mỗi bạn: each pupil · mang về nhà: take home',
  },
  g27: {
    title: 'Mèo và chó',
    vi: 'Tớ có một con mèo và một con chó. Con mèo nhỏ và màu trắng. Con chó to nhưng nó rất thân thiện. Tớ yêu con chó vì nó rất buồn cười. Con mèo thích cá nhưng nó không thích sữa. Hôm qua tớ không đi chơi vì trời mưa. Tớ chơi với các con vật cưng và tớ rất vui.',
    en: 'I have got a cat and a dog. My cat is small and white. My dog is big but he is very friendly. I love my dog because he is very funny. My cat likes fish but she doesn\'t like milk. Yesterday I didn\'t go out because it rained. I played with my pets and I was very happy.',
    words: 'thân thiện: friendly · đi chơi: go out · con vật cưng: pets',
  },
  g47: {
    title: 'Đi bơi',
    vi: 'Nam: Bạn đi bơi bao lâu một lần? Mai: Một tuần hai lần. Nam: Bạn đi vào khi nào? Mai: Vào thứ Ba và thứ Bảy. Nam: Tại sao bạn thích bơi? Mai: Vì bơi vui và tốt cho tớ. Nam: Tại sao hôm qua bạn không đi? Mai: Vì tớ bị ốm. Nam: Khi nào bạn bơi lại được? Mai: Tuần sau.',
    en: 'Nam: How often do you go swimming? Mai: Twice a week. Nam: When do you go? Mai: On Tuesdays and Saturdays. Nam: Why do you like swimming? Mai: Because it is fun and good for me. Nam: Why didn\'t you go yesterday? Mai: Because I was sick. Nam: When can you swim again? Mai: Next week.',
    words: 'đi bơi: go swimming · một tuần hai lần: twice a week · lại: again · tuần sau: next week',
  },
  g46: {
    title: 'Trường của tớ',
    vi: 'Đây là trường của tớ. Đó là nơi mà tớ học mỗi ngày. Cô Hoa là cô giáo dạy chúng tớ tiếng Anh. Nam là bạn trai ngồi cạnh tớ. Thư viện là căn phòng nơi chúng tớ đọc sách. Kiki là con chó sống gần trường tớ. Ai cũng yêu nó.',
    en: 'This is my school. It is the place where I learn every day. Mrs Hoa is the teacher who teaches us English. Nam is the boy who sits next to me. The library is the room where we read books. Kiki is the dog which lives near my school. Everyone loves her.',
    words: 'nơi: place · dạy: teach · ngồi cạnh: sit next to · thư viện: library · gần: near · ai cũng: everyone',
  },
  g49: {
    title: 'Giúp bà',
    vi: 'Bà: Ôi, cái túi này nặng quá! Nam: Để cháu xách cho bà ạ? Bà: Ừ, cháu giúp bà với. Nam: Để cháu mở cửa ạ? Bà: Ừ, cảm ơn cháu. Nam: Để cháu pha cho bà một tách trà ạ? Bà: Không, cảm ơn cháu. Bà không khát. Nam: Để cháu đọc truyện cho bà nghe ạ? Bà: Ừ, hay quá! Cháu ngoan quá.',
    en: 'Grandma: Oh, this bag is very heavy! Nam: Shall I carry it for you? Grandma: Yes, please. Nam: Shall I open the door? Grandma: Yes, please. Thank you. Nam: Shall I make you a cup of tea? Grandma: No, thank you. I am not thirsty. Nam: Shall I read you a story? Grandma: Yes, please! You are so kind.',
    words: 'túi: bag · nặng: heavy · xách: carry · pha trà: make tea · tách: cup · ngoan: kind',
  },
  g50: {
    title: 'Kế hoạch thứ Bảy',
    vi: 'Lan: Thứ Bảy này mình đi công viên thì sao? Nam: Ý hay đấy! Hay là mình thả diều ở đó? Lan: Được. Còn bữa trưa thì sao? Nam: Hay mình đi dã ngoại? Tớ có thể mang bánh mì kẹp. Lan: Tớ có thể mang hoa quả. Rủ thêm Mai thì sao? Nam: Ừ! Mình gọi cô ấy ngay đi.',
    en: 'Lan: How about going to the park on Saturday? Nam: Good idea! How about flying our kites there? Lan: OK. What about lunch? Nam: How about a picnic? I can bring some sandwiches. Lan: I can bring some fruit. What about asking Mai? Nam: Yes! Let\'s call her now.',
    words: 'ý hay: good idea · dã ngoại: picnic · mang: bring · bánh mì kẹp: sandwiches · hoa quả: fruit · rủ: ask · gọi: call',
  },
  g51: {
    title: 'Bin bị cảm',
    vi: 'Mẹ: Con bị sao thế, Bin? Bin: Con bị cảm ạ. Mẹ: Ôi trời! Hôm qua thời tiết thế nào? Bin: Trời lạnh và có gió. Con chơi ngoài trời mà không mặc áo khoác. Mẹ: Hôm nay thời tiết thế nào? Bin: Trời mưa ạ. Mẹ: Hôm nay con ở nhà đi. Uống chút nước ấm. Bin: Vâng ạ.',
    en: 'Mum: What\'s the matter, Bin? Bin: I have got a cold. Mum: Oh dear! What was the weather like yesterday? Bin: It was cold and windy. I played outside without a coat. Mum: What\'s the weather like today? Bin: It\'s rainy. Mum: Stay at home today. Drink some warm water. Bin: OK, Mum.',
    words: 'bị cảm: have got a cold · có gió: windy · ngoài trời: outside · không mặc: without · áo khoác: coat · ấm: warm',
  },
  g52: {
    title: 'Bạn thân nhất',
    vi: 'Bạn thân nhất của tớ tên là Minh. Cậu ấy giỏi toán. Cậu ấy cũng giỏi vẽ. Tớ không giỏi vẽ nhưng tớ giỏi hát. Cô giáo của chúng tớ tên là cô Lan. Tớ nghĩ cô là cô giáo tốt nhất trường. Minh có một con chó tên là Lucky. Tớ nghĩ Lucky rất thông minh.',
    en: 'My best friend is called Minh. He is good at maths. He is good at drawing too. I am not good at drawing but I am good at singing. Our teacher is called Mrs Lan. I think she is the best teacher in our school. Minh has got a dog called Lucky. I think Lucky is very clever.',
    words: 'bạn thân nhất: best friend · tên là: be called · toán: maths · tốt nhất: the best · thông minh: clever',
  },
  g22: {
    title: 'Hè này đi đâu?',
    vi: 'Hè tới, gia đình tớ định đi Đà Nẵng. Chúng tớ định ở một khách sạn gần biển. Tớ định đi bơi mỗi ngày. Mẹ tớ định mua vài món quà. Em gái tớ không định bơi vì em ấy sợ nước. Hè này bạn có định đi du lịch không?',
    en: 'Next summer, my family is going to visit Da Nang. We are going to stay in a hotel near the beach. I am going to swim every day. My mum is going to buy some presents. My sister isn\'t going to swim because she is afraid of water. Are you going to travel this summer?',
    words: 'hè tới: next summer · khách sạn: hotel · gần biển: near the beach · món quà: presents · sợ: be afraid of · đi du lịch: travel',
  },
  g28: {
    title: 'Thư gửi bà',
    vi: 'Bà kính yêu, cháu nhớ bà lắm. Tuần sau cháu sẽ về thăm bà. Cháu sẽ mang cho bà ít bánh. Cháu sẽ giúp bà làm vườn. Bà cháu mình sẽ cùng cho gà ăn. Cháu sẽ không xem ti vi cả ngày đâu. Cháu hứa! Mẹ sẽ nấu bữa tối cho cả nhà. Cháu nghĩ đó sẽ là một cuối tuần tuyệt vời. Yêu bà, Lan.',
    en: 'Dear Grandma, I miss you very much. Next week, I will visit you. I will bring you some cakes. I will help you in the garden. We will feed the chickens together. I won\'t watch TV all day. I promise! Mum will cook dinner for us. I think it will be a great weekend. Love, Lan',
    words: 'nhớ: miss · mang: bring · cho gà ăn: feed the chickens · cùng: together · hứa: promise · tuyệt vời: great',
  },
  g57: {
    title: 'Ngày mai thế nào?',
    vi: 'Ngày mai là Chủ nhật. Tớ chưa chắc về kế hoạch của mình. Buổi sáng có thể trời sẽ mưa. Có lẽ chúng tớ sẽ ở nhà. Có thể chúng tớ sẽ xem một bộ phim. Buổi chiều có lẽ trời sẽ nắng. Lúc đó có thể chúng tớ sẽ ra công viên. Chú tớ có thể sẽ đến chơi. Có lẽ chú sẽ mang theo chú cún mới.',
    en: 'Tomorrow is Sunday. I am not sure about my plans. It might rain in the morning. We may stay at home. We might watch a film. In the afternoon, it may be sunny. Then we might go to the park. My uncle may visit us. He might bring his new puppy.',
    words: 'chưa chắc: not sure · kế hoạch: plans · bộ phim: film · chú: uncle · mang theo: bring · chú cún: puppy',
  },
  g58: {
    title: 'Nam bị cảm',
    vi: 'Nam bị cảm nặng. Cậu ấy nên làm gì? Cậu ấy nên nằm trên giường. Cậu ấy nên uống nhiều nước. Cậu ấy nên ăn chút súp nóng. Cậu ấy không nên ra ngoài khi trời mưa. Cậu ấy không nên ăn kem. Cậu ấy nên đi khám bác sĩ. Ngày mai cậu ấy có nên đi học không? Không nên. Cậu ấy nên nghỉ ngơi.',
    en: 'Nam has got a bad cold. What should he do? He should stay in bed. He should drink a lot of water. He should eat some hot soup. He shouldn\'t go out in the rain. He shouldn\'t eat ice cream. He should see a doctor. Should he go to school tomorrow? No, he shouldn\'t. He should rest.',
    words: 'cảm nặng: a bad cold · nằm trên giường: stay in bed · ra ngoài: go out · đi khám bác sĩ: see a doctor · nghỉ ngơi: rest',
  },
  g59: {
    title: 'Chơi gì bây giờ?',
    vi: 'Mai: Tớ chán quá. Chúng mình chơi một trò chơi không? Lan: Được. Mình chơi trốn tìm không? Mai: Ngoài trời nóng quá. Lan: Cậu có thể lấy bộ cờ ra. Mai: Ý hay đấy! Mình chơi cờ vua không? Lan: Tớ không biết chơi cờ vua. Mai: Cậu có thể học mà! Tớ sẽ dạy cậu. Lan: Tuyệt! Mình bắt đầu luôn không?',
    en: 'Mai: I\'m bored. Shall we play a game? Lan: OK. Shall we play hide and seek? Mai: It\'s too hot outside. Lan: You could get your board games. Mai: Good idea! Shall we play chess? Lan: I can\'t play chess. Mai: You could learn! I will teach you. Lan: Great! Shall we start now?',
    words: 'chán: bored · trốn tìm: hide and seek · bộ cờ: board games · cờ vua: chess · dạy: teach · bắt đầu: start',
  },
  g54: {
    title: 'Cơn mưa bất chợt',
    vi: 'Chủ nhật tuần trước, tớ đang đi dạo trong công viên với bố. Mặt trời đang chiếu sáng. Vài bạn nhỏ đang chơi bóng đá. Một ông cụ đang đọc báo. Hai con chó đang chạy trên bãi cỏ. Chúng tớ đang đi ngang qua hồ thì trời bắt đầu mưa. Chúng tớ vừa chạy về nhà vừa cười. Hai bố con ướt hết!',
    en: 'Last Sunday, I was walking in the park with my dad. The sun was shining. Some children were playing football. An old man was reading a newspaper. Two dogs were running on the grass. We were walking past the lake when it started to rain. We were laughing when we ran home. We were all wet!',
    words: 'đi dạo: walk · chiếu sáng: shine · ông cụ: old man · tờ báo: newspaper · bãi cỏ: grass · đi ngang qua: walk past · cái hồ: lake · ướt: wet',
  },
  g55: {
    title: 'Bạn đã bao giờ…?',
    vi: 'Bạn đã bao giờ đến vịnh Hạ Long chưa? Tớ đã đến đó hai lần. Nơi đó rất đẹp. Chị họ tớ ở nước Anh chưa bao giờ ăn phở. Chị ấy chưa bao giờ đến Việt Nam. Tớ chưa bao giờ thấy tuyết. Anh trai tớ đã thấy tuyết ở Nhật Bản. Bạn đã bao giờ cưỡi ngựa chưa? Tớ chưa bao giờ cưỡi ngựa.',
    en: 'Have you ever been to Ha Long Bay? I have been there twice. It is beautiful. My cousin from England has never eaten pho. She has never been to Viet Nam. I have never seen snow. My brother has seen snow in Japan. Have you ever ridden a horse? I have never ridden a horse.',
    words: 'vịnh Hạ Long: Ha Long Bay · hai lần: twice · chị họ: cousin · tuyết: snow · Nhật Bản: Japan · cưỡi ngựa: ride a horse',
  },
  g56: {
    title: 'Xong chưa con?',
    vi: 'Mẹ: Con đã làm bài tập về nhà chưa? Nam: Rồi ạ, con đã làm xong rồi. Mẹ: Con đã dọn phòng chưa? Nam: Dạ chưa ạ. Con vừa mới ăn quà vặt xong. Mẹ: Em gái con đã tắm chưa? Nam: Rồi ạ, em ấy vừa mới tắm xong. Mẹ: Tốt lắm! Bố đã nấu xong bữa tối rồi. Cả nhà mình ăn thôi!',
    en: 'Mum: Have you done your homework yet? Nam: Yes, I have already finished it. Mum: Have you cleaned your room yet? Nam: No, not yet. I have just eaten my snack. Mum: Has your sister had a bath yet? Nam: Yes, she has just had a bath. Mum: Good! Dad has already cooked dinner. Let\'s eat!',
    words: 'làm xong: finish · dọn phòng: clean your room · quà vặt: snack · tắm: have a bath · bữa tối: dinner',
  },
  g61: {
    title: 'Quy tắc nhà tớ',
    vi: 'Nhà tớ có vài quy tắc. Nếu trời nắng, cả nhà đi công viên. Nếu trời mưa, cả nhà ở nhà và chơi cờ. Nếu tớ làm xong bài tập, tớ được xem ti vi. Nếu em gái tớ khóc, mẹ hát cho em ấy nghe. Nếu con chó đói, nó sủa to.',
    en: 'In my family, we have some rules. If it\'s sunny, we go to the park. If it rains, we stay at home and play board games. If I finish my homework, I can watch TV. If my sister cries, my mum sings her a song. If our dog is hungry, it barks loudly.',
    words: 'quy tắc: rules · chơi cờ: play board games · khóc: cry · sủa: bark',
  },
  g62: {
    title: 'Hôm qua của tớ',
    vi: 'Hôm qua tớ dậy muộn nên tớ không ăn sáng. Tớ chạy đến trường nên tớ không bị muộn. Trước giờ học, tớ nói chuyện với Nam. Sau bữa trưa, chúng tớ chơi ở sân trường. Trời rất nóng nên chúng tớ uống nhiều nước. Trước bữa tối, tớ làm bài tập. Sau bữa tối, tớ đọc sách.',
    en: 'Yesterday I woke up late, so I didn\'t have breakfast. I ran to school, so I wasn\'t late. Before class, I talked with Nam. After lunch, we played in the playground. It was very hot, so we drank a lot of water. Before dinner, I did my homework. After dinner, I read a book.',
    words: 'dậy muộn: wake up late · ăn sáng: have breakfast · giờ học: class · sân trường: playground',
  },
  g60: {
    title: 'Phải không nhỉ?',
    vi: 'Lan: Hôm nay trời đẹp, phải không? Nam: Ừ, đẹp thật. Lan: Cậu thích kem, phải không? Nam: Đúng rồi! Lan: Anh trai cậu biết bơi, phải không? Nam: Ừ, anh ấy biết bơi. Lan: Mai không đến, phải không? Nam: Ừ, cô ấy không đến. Cô ấy bị ốm. Lan: Chúng mình không muộn, phải không? Nam: Không muộn đâu. Đi thôi!',
    en: 'Lan: It\'s a lovely day, isn\'t it? Nam: Yes, it is. Lan: You like ice cream, don\'t you? Nam: Yes, I do! Lan: Your brother can swim, can\'t he? Nam: Yes, he can. Lan: Mai isn\'t coming, is she? Nam: No, she isn\'t. She is sick. Lan: We aren\'t late, are we? Nam: No, we aren\'t. Let\'s go!',
    words: 'trời đẹp: a lovely day · đến: come · muộn: late',
  },
  g63: {
    title: 'Kim, bạn mới',
    vi: 'Tớ có một người bạn mới. Cô ấy tên là Kim. Kim là người thế nào? Cô ấy thân thiện và vui tính. Trông cô ấy thế nào? Cô ấy có mái tóc đen dài và đôi mắt to. Trông cô ấy giống mẹ. Kim có một con mèo. Nó trông giống một con hổ nhỏ. Nhà cô ấy trông giống một toà lâu đài.',
    en: 'I have got a new friend. Her name is Kim. What is she like? She is friendly and funny. What does she look like? She has got long black hair and big eyes. She looks like her mum. Kim has got a cat. It looks like a little tiger. Her house looks like a castle.',
    words: 'thân thiện: friendly · vui tính: funny · mái tóc: hair · con hổ: tiger · lâu đài: castle',
  },
  g64: {
    title: 'Ngôi nhà đồ chơi',
    vi: 'Tuần trước tớ làm một ngôi nhà đồ chơi cho em gái. Tường nhà làm bằng giấy. Mái nhà làm bằng gỗ. Cửa sổ làm bằng nhựa. Tớ mất ba ngày để làm. Việc đó làm tớ mệt, nhưng em gái tớ rất thích. Nụ cười của em ấy làm tớ rất vui. Những ngày mưa làm tớ buồn ngủ.',
    en: 'Last week, I made a toy house for my sister. The walls were made of paper. The roof was made of wood. The windows were made of plastic. It took me three days. It made me tired, but my sister loved it. Her smile made me very happy. Rainy days make me sleepy.',
    words: 'tường: walls · mái nhà: roof · gỗ: wood · nhựa: plastic · mất ba ngày: take three days · nụ cười: smile · buồn ngủ: sleepy',
  },
};

/** Từ khó 'a: b · c: d' → [{ vi, en }] */
export const paraWords = (p) => String(p?.words || '').split(/\s*·\s*/).filter(Boolean).map((s) => {
  const [vi, en = ''] = s.split(/\s*:\s*/);
  return { vi, en };
});
