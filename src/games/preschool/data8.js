/**
 * 🌍 Bé Học Tiếng Anh (Tiền tiểu học, 3 đến 5 tuổi): nghe và chạm, chưa cần biết đọc. Từ vựng theo tám chủ đề quen thuộc của
 * tiếng Anh mầm non quốc tế (EYFS, Cambridge Early Years), mỗi trạm 3 đến 5 từ, mỗi từ gắn một câu ngắn.
 * Từ và câu: english/words.js · hình: english/art.js · dạng lượt chơi: play8.js
 *   enLearn · enListen · enPairs · enShadow · enGive · enPlace · enSort.
 */
import { PLAYERS8 } from './play8.js';

const L = (s) => s.split(' ');
const learn = (w, tip) => ({ type: 'enLearn', words: L(w), tip });
/** Nghe câu hỏi, chạm hình. ask = số câu hỏi (mặc định hỏi hết các từ). */
const listen = (w, ask) => ({ type: 'enListen', sets: [L(w)], ask });
/** Mỗi cặp trái nghĩa một màn, hỏi cả hai từ. */
const either = (...pairs) => ({ type: 'enListen', sets: pairs.map(L) });
const pairs = (w) => ({ type: 'enPairs', words: L(w) });
const shadow = (w) => ({ type: 'enShadow', words: L(w) });
/** Đưa đồ cho Thỏ: asks = [từ, số lượng]; tray = các hình trên khay. */
const give = (tray, ...asks) => ({ type: 'enGive', tray, asks });
const giveOne = (w, ask) => ({ type: 'enGive', tray: L(w).map(k => [k, 1]), asks: L(ask).map(k => [k, 1]) });
const place = (w) => ({ type: 'enPlace', asks: L(w) });
const sort = (...groups) => ({ type: 'enSort', groups: groups.map(([label, vi, w]) => ({ label, vi, words: L(w) })) });

const st = (id, icon, color, part, title, rounds) => ({ id, icon, color, part, title, name: title, rounds });

export const BOOK8 = {
  key: 'pre8',
  title: 'Bé Học Tiếng Anh',
  subtitle: 'Tiền tiểu học · Nghe tiếng Anh, chạm hình, học từ đầu tiên',
  players: PLAYERS8,
  stations: [
    // ── 1. Chào hỏi, cảm xúc ──
    st('chao-hoi', '👋', '#F59E0B', 1, 'Chào hỏi', [learn('hello goodbye morning night'), listen('hello goodbye morning night'), pairs('hello goodbye morning night')]),
    st('cam-xuc', '😊', '#EC4899', 1, 'Cảm xúc', [learn('happy sad angry sleepy', 'Bé chạm vào từng bạn, nghe rồi làm mặt giống bạn!'), listen('happy sad angry sleepy'), pairs('happy sad angry sleepy')]),
    st('on-1', '⭐', '#0EA5E9', 1, 'Ôn tập phần 1', [listen('hello goodbye night happy sad angry', 5), pairs('morning night happy sad')]),

    // ── 2. Màu sắc, hình khối ──
    st('mau-1', '🎈', '#EF4444', 2, 'Màu sắc 1', [learn('red yellow blue green'), listen('red yellow blue green'), giveOne('red yellow blue green', 'blue red green yellow')]),
    st('mau-2', '🎨', '#A855F7', 2, 'Màu sắc 2', [learn('orange purple pink black white'), listen('orange purple pink black white'), giveOne('orange purple pink black white', 'pink white orange black purple')]),
    st('hinh-khoi', '🔺', '#22C55E', 2, 'Hình khối', [learn('circle square triangle star heart'), listen('circle square triangle star heart'), shadow('circle square triangle star heart')]),
    st('on-2', '⭐', '#0EA5E9', 2, 'Ôn tập phần 2', [listen('red blue green yellow pink black', 5), pairs('star heart circle triangle'), giveOne('red yellow blue green purple orange', 'purple yellow orange green')]),

    // ── 3. Số ──
    st('so-1-5', '🖐️', '#F97316', 3, 'Số 1 đến 5', [learn('one two three four five'), listen('one two three four five'), give([['apple', 6]], ['apple', 1], ['apple', 3], ['apple', 5])]),
    st('so-6-10', '🔟', '#7C3AED', 3, 'Số 6 đến 10', [learn('six seven eight nine ten'), listen('six seven eight nine ten'), give([['ball', 10]], ['ball', 6], ['ball', 8], ['ball', 10])]),
    st('on-3', '⭐', '#0EA5E9', 3, 'Ôn tập phần 3', [listen('two four five seven eight ten', 5), give([['banana', 5], ['egg', 5]], ['banana', 2], ['egg', 4], ['banana', 5]), pairs('one three six nine')]),

    // ── 4. Cơ thể, gia đình ──
    st('khuon-mat', '👀', '#EAB308', 4, 'Khuôn mặt', [learn('eyes ears nose mouth', 'Bé chạm hình, nghe rồi chỉ vào mặt của mình!'), listen('eyes ears nose mouth'), pairs('eyes ears nose mouth')]),
    st('tay-chan', '✋', '#F97316', 4, 'Bàn tay, bàn chân, tóc', [learn('hand foot hair', 'Bé chạm hình, nghe rồi chỉ vào người của mình!'), listen('hand foot hair eyes'), shadow('hand foot nose mouth')]),
    st('gia-dinh-1', '👨‍👩‍👧', '#EC4899', 4, 'Bố, mẹ và em bé', [learn('mom dad baby'), listen('mom dad baby'), pairs('mom dad baby')]),
    st('gia-dinh-2', '👵', '#8B5CF6', 4, 'Ông bà, anh chị', [learn('grandma grandpa brother sister'), listen('grandma grandpa brother sister'), pairs('grandma grandpa brother sister')]),
    st('on-4', '⭐', '#0EA5E9', 4, 'Ôn tập phần 4', [listen('mom dad baby grandma grandpa brother', 5), listen('eyes ears nose mouth hand foot', 5), sort(['My family', 'gia đình', 'mom grandpa sister'], ['My body', 'cơ thể', 'hand ears foot'])]),

    // ── 5. Con vật, đồ ăn, đồ chơi ──
    st('vat-nuoi', '🐶', '#D97706', 5, 'Thú cưng', [learn('dog cat fish bird'), listen('dog cat fish bird'), shadow('dog cat fish bird')]),
    st('nong-trai', '🐮', '#16A34A', 5, 'Nông trại', [learn('cow pig duck horse'), listen('cow pig duck horse'), shadow('cow pig duck horse')]),
    st('rung-xanh', '🦁', '#CA8A04', 5, 'Rừng xanh', [learn('elephant lion monkey bear'), listen('elephant lion monkey bear'), pairs('elephant lion monkey bear')]),
    st('trai-cay', '🍎', '#EF4444', 5, 'Trái cây', [learn('apple banana orangeFruit grapes'), listen('apple banana orangeFruit grapes'), give([['apple', 4], ['banana', 4]], ['apple', 2], ['banana', 3], ['apple', 4])]),
    st('do-an', '🥛', '#0EA5E9', 5, 'Đồ ăn', [learn('milk bread egg cake'), listen('milk bread egg cake'), shadow('milk bread egg cake')]),
    st('do-choi', '🧸', '#A16207', 5, 'Đồ chơi', [learn('ball car doll teddy'), listen('ball car doll teddy'), give([['ball', 4], ['car', 4]], ['car', 2], ['ball', 3], ['car', 4])]),
    st('on-5', '⭐', '#0EA5E9', 5, 'Ôn tập phần 5', [listen('dog cow elephant fish horse monkey', 5), sort(['Animals', 'con vật', 'cat pig lion'], ['Food', 'đồ ăn', 'bread banana cake']), sort(['Food', 'đồ ăn', 'apple egg milk'], ['Toys', 'đồ chơi', 'ball doll car'])]),

    // ── 6. Quần áo, trong nhà, thời tiết ──
    st('quan-ao', '👕', '#3B82F6', 6, 'Quần áo', [learn('tshirt hat shoes socks dress'), listen('tshirt hat shoes socks dress'), shadow('tshirt hat shoes socks dress')]),
    st('trong-nha', '🛏️', '#B45309', 6, 'Trong nhà', [learn('bed chair table door'), listen('bed chair table door'), shadow('bed chair table door')]),
    st('thoi-tiet', '🌤️', '#0EA5E9', 6, 'Thời tiết', [learn('sunny rainy cloudy windy snowy'), listen('sunny rainy cloudy windy snowy'), pairs('sunny rainy windy snowy')]),
    st('on-6', '⭐', '#0EA5E9', 6, 'Ôn tập phần 6', [listen('hat shoes dress bed chair door', 5), sort(['Clothes', 'quần áo', 'tshirt socks hat'], ['At home', 'trong nhà', 'table bed chair'])]),

    // ── 7. Hành động ──
    st('hanh-dong-1', '🤸', '#22C55E', 7, 'Bé vận động', [learn('jump clap dance sing', 'Bé chạm vào Thỏ, nghe rồi làm theo Thỏ!'), listen('jump clap dance sing'), pairs('jump clap dance sing')]),
    st('hanh-dong-2', '🍽️', '#F97316', 7, 'Mỗi ngày', [learn('eat drink sleep read', 'Bé chạm vào Thỏ, nghe rồi làm theo Thỏ!'), listen('eat drink sleep read'), pairs('eat drink sleep read')]),
    st('on-7', '⭐', '#0EA5E9', 7, 'Ôn tập phần 7', [listen('jump clap dance eat sleep read', 5), pairs('sing drink jump sleep')]),

    // ── 8. Trái nghĩa, vị trí ──
    st('trai-nghia', '🐘', '#7C3AED', 8, 'Trái nghĩa', [learn('big small long short hot cold'), either('big small', 'long short', 'hot cold'), pairs('big small hot cold')]),
    st('vi-tri', '📦', '#A16207', 8, 'Trong, trên, dưới', [learn('in on under'), listen('in on under'), place('on under in')]),
    st('on-tat-ca', '🏆', '#EF4444', 8, 'Ôn tập tất cả', [listen('dog apple car happy sunny hat', 5), listen('three red star mom jump bed', 5), place('under in on under'), give([['apple', 5], ['car', 5]], ['apple', 3], ['car', 2], ['apple', 5])]),
  ],
  parts: [
    { num: 1, title: '👋 Phần 1: Xin chào' },
    { num: 2, title: '🎈 Phần 2: Màu sắc, hình khối' },
    { num: 3, title: '🔢 Phần 3: Số 1 đến 10' },
    { num: 4, title: '👨‍👩‍👧 Phần 4: Cơ thể, gia đình' },
    { num: 5, title: '🐶 Phần 5: Con vật, đồ ăn, đồ chơi' },
    { num: 6, title: '👕 Phần 6: Quần áo, nhà, thời tiết' },
    { num: 7, title: '🤸 Phần 7: Hành động' },
    { num: 8, title: '📦 Phần 8: Trái nghĩa, vị trí' },
  ],
};
