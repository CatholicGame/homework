/**
 * 🎨 Bé Học Màu Sắc — Tiền tiểu học. Soạn theo chương trình làm quen màu sắc mầm non: nhận biết 11 màu
 * (đỏ, vàng, xanh dương, xanh lá, cam, tím, hồng, nâu, đen, trắng, xám), phân loại theo màu, pha màu, cầu vồng
 * và quy luật màu. Hình vẽ riêng (color/art.js). Dạng lượt chơi ở play7.js:
 *   learn · find · paint · sort · mixShow · mix · rainbow · pattern.
 * Hình: 'tao' = màu thật của hình, 'bong:do' = hình tô màu nào cũng được.
 */

import { PLAYERS7 } from './play7.js';

const learn = (color, items) => ({ type: 'learn', color, items });
const find = (color, items) => ({ type: 'find', color, items });
const paint = (items, palette) => ({ type: 'paint', items, palette });
const sort = (colors, items) => ({ type: 'sort', colors, items });
const mixShow = (a, b) => ({ type: 'mixShow', colors: [a, b] });
const mix = (a, b, others) => ({ type: 'mix', colors: [a, b], others });
const pattern = (seq, others, blanks = 1, item = 'bong') => ({ type: 'pattern', seq, others, blanks, item });
const L = (s) => s.split(' ');

const color = (id, icon, col, part, title, rounds) => ({ id, icon, color: col, part, title, name: title, rounds });

export const BOOK7 = {
  key: 'pre7',
  title: 'Bé Học Màu Sắc',
  subtitle: 'Tiền tiểu học · Nhận biết màu, pha màu, cầu vồng',
  players: PLAYERS7,
  stations: [
    // ── Phần 1 ──
    color('mau-do', '🍎', '#EF4444', 1, 'Màu đỏ', [
      learn('do', L('tao dau ot')),
      find('do', L('bong:do chuoi xe:do la tao giotnuoc')),
      find('do', L('ao:vang ao:do ao:duong hoa:do o:la ot')),
    ]),
    color('mau-vang', '☀️', '#EAB308', 1, 'Màu vàng', [
      learn('vang', L('chuoi mattroi gacon')),
      find('vang', L('mattroi tao bong:vang dau xe:vang la')),
      paint(L('tao chuoi gacon dau'), L('do vang')),
    ]),
    color('mau-xanh-duong', '💧', '#3B82F6', 1, 'Màu xanh dương', [
      learn('duong', L('giotnuoc cavoi vietquat')),
      find('duong', L('cavoi bong:vang o:duong chuoi ao:duong ot')),
      paint(L('giotnuoc mattroi tao cavoi'), L('do vang duong')),
    ]),
    color('on-1', '⭐', '#0EA5E9', 1, 'Ôn tập phần 1', [
      sort(L('do vang duong'), L('tao chuoi giotnuoc dau mattroi vietquat')),
      find('vang', L('gacon bong:do o:vang cavoi xe:duong chuoi')),
      paint(L('ot vietquat gacon dau chuoi cavoi'), L('do vang duong')),
    ]),

    // ── Phần 2 ──
    color('mau-xanh-la', '🍃', '#22C55E', 2, 'Màu xanh lá', [
      learn('la', L('la ech xuongrong')),
      find('la', L('ech bong:duong la ao:la tao vietquat')),
      paint(L('la tao ech giotnuoc'), L('do vang duong la')),
    ]),
    color('mau-cam', '🥕', '#F97316', 2, 'Màu cam', [
      learn('cam', L('cam carot bingo')),
      find('cam', L('carot chuoi bong:cam tao xe:cam ech')),
      paint(L('cam chuoi carot la'), L('do cam vang la')),
    ]),
    color('mau-tim', '🍇', '#A855F7', 2, 'Màu tím', [
      learn('tim', L('nho catim hoa:tim')),
      find('tim', L('nho bong:duong catim o:tim cavoi bong:do')),
      paint(L('nho catim cam vietquat'), L('cam duong tim la')),
    ]),
    color('on-2', '⭐', '#7C3AED', 2, 'Ôn tập phần 2', [
      sort(L('la cam tim'), L('la cam nho ech carot catim')),
      find('cam', L('bingo nho bong:cam la carot catim')),
      paint(L('xuongrong bingo nho tao chuoi cavoi'), L('do cam vang la duong tim')),
    ]),

    // ── Phần 3 ──
    color('mau-hong', '🐷', '#EC4899', 3, 'Màu hồng', [
      learn('hong', L('heo keobong hoa:hong')),
      find('hong', L('heo bong:do keobong ao:tim ao:hong tao')),
      paint(L('heo tao nho keobong'), L('do tim hong')),
    ]),
    color('mau-nau', '🧸', '#A16207', 3, 'Màu nâu', [
      learn('nau', L('gau socola cay')),
      find('nau', L('gau cam socola carot cay bong:vang')),
      paint(L('gau cam cay heo'), L('cam hong nau')),
    ]),
    color('den-trang', '🐼', '#334155', 3, 'Màu đen và màu trắng', [
      learn('den', L('banhxe kien meo')),
      learn('trang', L('may trung nguoituyet')),
      sort(L('den trang'), L('banhxe may kien trung meo nguoituyet')),
    ]),
    color('mau-xam', '🐘', '#6B7280', 3, 'Màu xám', [
      learn('xam', L('voi chuot da')),
      find('xam', L('voi meo chuot may da banhxe')),
      paint(L('voi kien trung chuot'), L('den trang xam')),
    ]),
    color('on-3', '⭐', '#EC4899', 3, 'Ôn tập phần 3', [
      sort(L('hong nau xam'), L('heo gau voi keobong socola da')),
      find('den', L('meo voi banhxe trung kien chuot')),
      paint(L('heo gau voi cay meo nguoituyet'), L('hong nau xam den trang')),
    ]),

    // ── Phần 4: Pha màu ──
    color('pha-cam', '🧡', '#F97316', 4, 'Pha màu cam', [
      mixShow('do', 'vang'),
      mix('do', 'vang', L('tim la')),
      find('cam', L('cam bong:cam tao chuoi bingo o:do')),
    ]),
    color('pha-xanh-la', '💚', '#22C55E', 4, 'Pha màu xanh lá', [
      mixShow('duong', 'vang'),
      mix('duong', 'vang', L('cam tim')),
      find('la', L('la cavoi ech chuoi xuongrong bong:duong')),
    ]),
    color('pha-tim', '💜', '#A855F7', 4, 'Pha màu tím', [
      mixShow('do', 'duong'),
      mix('do', 'duong', L('cam la')),
      find('tim', L('nho bong:do catim vietquat hoa:tim ot')),
    ]),
    color('pha-nhat', '🤍', '#F472B6', 4, 'Pha màu hồng, xám', [
      mixShow('do', 'trang'),
      mixShow('den', 'trang'),
      mix('do', 'trang', L('cam xam')),
      mix('den', 'trang', L('nau tim')),
    ]),
    color('on-pha', '⭐', '#0EA5E9', 4, 'Ôn tập pha màu', [
      mix('vang', 'do', L('la hong')),
      mix('vang', 'duong', L('tim xam')),
      mix('duong', 'do', L('nau cam')),
      mix('trang', 'den', L('hong tim')),
      mix('trang', 'do', L('cam tim')),
    ]),

    // ── Phần 5: Cầu vồng, quy luật ──
    color('cau-vong', '🌈', '#7C3AED', 5, 'Cầu vồng bảy màu', [
      { type: 'rainbow', show: true },
      { type: 'rainbow', named: true },
    ]),
    color('quy-luat', '🎈', '#E11D48', 5, 'Quy luật màu', [
      pattern(L('do vang do vang do vang do vang'), L('duong la'), 1),
      pattern(L('duong duong la duong duong la duong duong'), L('vang do'), 2, 'hoa'),
      pattern(L('do vang duong do vang duong do vang'), L('la'), 2),
      pattern(L('tim hong tim hong tim hong tim hong'), L('do cam'), 2, 'ao'),
    ]),
    color('on-tat-ca', '🏆', '#E11D48', 5, 'Ôn tập tất cả các màu', [
      { type: 'rainbow' },
      sort(L('do la tim'), L('tao ech nho dau xuongrong catim')),
      paint(L('chuoi cavoi carot heo gau voi'), L('vang duong cam hong nau xam')),
      mix('do', 'vang', L('la tim')),
      pattern(L('cam xam cam xam cam xam cam xam'), L('nau do'), 2, 'xe'),
    ]),
  ],
  parts: [
    { num: 1, title: 'Phần 1: Đỏ, vàng, xanh dương' },
    { num: 2, title: 'Phần 2: Xanh lá, cam, tím' },
    { num: 3, title: 'Phần 3: Hồng, nâu, đen, trắng, xám' },
    { num: 4, title: 'Phần 4: Pha màu' },
    { num: 5, title: 'Phần 5: Cầu vồng và quy luật màu' },
  ],
};
