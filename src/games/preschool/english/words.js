/**
 * 🌍 Bé Học Tiếng Anh: bảng từ. Mỗi từ: chữ hiện dưới thẻ, câu mẫu khi chạm nghe, câu hỏi khi tìm hình, nghĩa cho bố mẹ, hình.
 * Mỗi nhóm từ có một mẫu câu ngắn đúng cách nói (a / an, số nhiều, danh từ không đếm được).
 */
import { ART as FLASH } from '../flash/art.js';
import { ITEMS } from '../color/art.js';
import { COLORS } from '../color/colors.js';
import { EN_ART, numberPic } from './art.js';

export const W = {};
const add = (key, word, say, ask, vi, pic, extra = {}) => { W[key] = { key, word, say, ask, vi, pic, ...extra }; };
const fromFlash = (k) => ({ svg: FLASH[k] });
const fromColor = (s) => { const [k, c] = s.split(':'); return { svg: ITEMS[k].svg, c: COLORS[c || ITEMS[k].color].hex }; };
const own = (k) => ({ svg: EN_ART[k] });

/** Danh từ đếm được: "It's a dog." / "Where's the dog?"; `many` = số nhiều cho "Give me three apples!". */
const noun = (key, vi, pic, { word = key, an = false, many = `${word}s` } = {}) =>
  add(key, word, `It's ${an ? 'an' : 'a'} ${word}.`, `Where's the ${word}?`, vi, pic, { many });
const pair = (key, vi, pic) => add(key, key, `They're ${key}.`, `Where are the ${key}?`, vi, pic);
const mass = (key, vi, pic) => add(key, key, `It's ${key}.`, `Where's the ${key}?`, vi, pic);

// 1. Chào hỏi, cảm xúc
add('hello', 'hello', 'Hello! Hello!', 'Hello!', 'xin chào', own('hello'));
add('goodbye', 'goodbye', 'Goodbye! See you!', 'Goodbye!', 'tạm biệt', own('goodbye'));
add('morning', 'good morning', 'Good morning! Wake up!', 'Good morning!', 'chào buổi sáng', own('morning'));
add('night', 'good night', 'Good night! Sleep well!', 'Good night!', 'chúc ngủ ngon', own('night'));
[['happy', 'vui'], ['sad', 'buồn'], ['angry', 'giận'], ['sleepy', 'buồn ngủ']].forEach(([k, vi]) => add(k, k, `I'm ${k}.`, `Who is ${k}?`, vi, own(k)));

// 2. Màu sắc, hình khối (cùng một quả bóng bay, chỉ khác màu)
[['red', 'do'], ['yellow', 'vang'], ['blue', 'duong'], ['green', 'la'], ['orange', 'cam'], ['purple', 'tim'], ['pink', 'hong'], ['black', 'den'], ['white', 'trang']]
  .forEach(([k, c]) => add(k, k, `It's ${k}.`, `Where's the ${k} balloon?`, `màu ${COLORS[c].name}`, fromColor(`bong:${c}`), { give: `Give me the ${k} balloon!` }));
[['circle', 'hình tròn'], ['square', 'hình vuông'], ['triangle', 'hình tam giác'], ['star', 'ngôi sao'], ['heart', 'trái tim']].forEach(([k, vi]) => noun(k, vi, own(k)));

// 3. Số
export const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
NUM.forEach((k, n) => { if (n) add(k, k, `Number ${k}.`, `Where's number ${k}?`, `số ${n}`, { svg: numberPic(n) }, { n }); });

// 4. Cơ thể, gia đình
[['nose', 'cái mũi'], ['mouth', 'cái miệng'], ['hand', 'bàn tay'], ['foot', 'bàn chân'], ['hair', 'tóc']].forEach(([k, vi]) => add(k, k, `This is my ${k}.`, `Where's the ${k}?`, vi, own(k)));
[['eyes', 'đôi mắt'], ['ears', 'đôi tai']].forEach(([k, vi]) => add(k, k, `These are my ${k}.`, `Where are the ${k}?`, vi, own(k)));
[['mom', 'mẹ'], ['dad', 'bố'], ['grandma', 'bà'], ['grandpa', 'ông']].forEach(([k, vi]) => add(k, k, `This is my ${k}.`, `Where's ${k}?`, vi, own(k)));
[['baby', 'em bé'], ['brother', 'anh / em trai'], ['sister', 'chị / em gái']].forEach(([k, vi]) => add(k, k, k === 'baby' ? "It's a baby." : `This is my ${k}.`, `Where's the ${k}?`, vi, own(k)));

// 5. Con vật, đồ ăn, đồ chơi
noun('dog', 'con chó', own('dog')); noun('cat', 'con mèo', fromFlash('meo')); noun('fish', 'con cá', own('fish'), { many: 'fish' }); noun('bird', 'con chim', own('bird'));
noun('cow', 'con bò', fromFlash('bo')); noun('pig', 'con lợn', fromFlash('lon')); noun('duck', 'con vịt', own('duck')); noun('horse', 'con ngựa', fromFlash('ngua'));
noun('elephant', 'con voi', fromFlash('voi'), { an: true }); noun('lion', 'con sư tử', fromFlash('su-tu')); noun('monkey', 'con khỉ', fromFlash('khi')); noun('bear', 'con gấu', fromFlash('gau'));
noun('apple', 'quả táo', fromColor('tao'), { an: true }); noun('banana', 'quả chuối', fromColor('chuoi')); noun('orangeFruit', 'quả cam', fromColor('cam'), { word: 'orange', an: true }); pair('grapes', 'chùm nho', fromColor('nho'));
mass('milk', 'sữa', own('milk')); mass('bread', 'bánh mì', own('bread')); noun('egg', 'quả trứng', fromColor('trung'), { an: true }); noun('cake', 'bánh kem', own('cake'));
noun('ball', 'quả bóng', own('ball')); noun('car', 'ô tô', fromColor('xe:do')); noun('doll', 'búp bê', fromFlash('bup-be')); noun('teddy', 'gấu bông', fromColor('gau'), { word: 'teddy bear' });

// 6. Quần áo, đồ trong nhà, thời tiết
noun('tshirt', 'áo phông', fromColor('ao:duong'), { word: 'T-shirt' }); noun('hat', 'cái mũ', fromFlash('mu')); pair('shoes', 'đôi giày', own('shoes')); pair('socks', 'đôi tất', own('socks')); noun('dress', 'cái váy', own('dress'));
noun('bed', 'cái giường', own('bed')); noun('chair', 'cái ghế', own('chair')); noun('table', 'cái bàn', own('table')); noun('door', 'cái cửa', own('door'));
[['sunny', 'trời nắng'], ['rainy', 'trời mưa'], ['cloudy', 'trời nhiều mây'], ['windy', 'trời gió'], ['snowy', 'trời tuyết']].forEach(([k, vi]) => add(k, k, `It's ${k} today.`, `Look! It's ${k}!`, vi, own(k)));

// 7. Hành động
[['jump', 'nhảy'], ['clap', 'vỗ tay'], ['dance', 'múa'], ['sing', 'hát'], ['eat', 'ăn'], ['drink', 'uống'], ['sleep', 'ngủ'], ['read', 'đọc sách']].forEach(([k, vi]) => add(k, k, `I can ${k}.`, `Let's ${k}!`, vi, own(k)));

// 8. Trái nghĩa, vị trí
add('big', 'big', "It's a big ball.", 'Which ball is big?', 'to', own('big'));
add('small', 'small', "It's a small ball.", 'Which ball is small?', 'nhỏ', own('small'));
add('long', 'long', "It's a long pencil.", 'Which pencil is long?', 'dài', own('pencilLong'));
add('short', 'short', "It's a short pencil.", 'Which pencil is short?', 'ngắn', own('pencilShort'));
add('hot', 'hot', "It's hot!", 'Which one is hot?', 'nóng', own('hot'));
add('cold', 'cold', "It's cold!", 'Which one is cold?', 'lạnh', own('cold'));
[['in', 'ở trong'], ['on', 'ở trên'], ['under', 'ở dưới']].forEach(([k, vi]) => add(k, k, `The cat is ${k} the box.`, `The cat is ${k} the box.`, vi, own(k), { put: `Put the cat ${k} the box!` }));
