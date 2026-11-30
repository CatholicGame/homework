/**
 * 🎨 Bé Học Màu Sắc — hình vẽ riêng (khung 120×120, nét mực đậm). Phần mang màu của đồ vật có class "m":
 * màu lấy từ biến CSS --c của khung chứa (play7.js), nên cùng một hình vừa tô được (trắng → màu) vừa đổi màu
 * được (quả bóng đỏ, vàng, xanh…). Chi tiết khác (cuống, lá, mắt…) giữ màu riêng.
 *   ITEMS[key] = { name, color?, svg }: color = màu thật của đồ vật (không có: đồ vật tô màu nào cũng được).
 */

const INK = '#3F3A40';
const S = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const s2 = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
const M = `class="m" ${S}`;
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;
const shine = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
const svg = (inner) => `<svg viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;

const RAW = {
  // ── Đỏ ──
  tao: ['quả táo', 'do', `
    <path d="M60 32 C44 20 18 26 18 56 C18 86 40 106 52 104 C56 103 58 101 60 101 C62 101 64 103 68 104 C80 106 102 86 102 56 C102 26 76 20 60 32 Z" ${M}/>
    <path d="M60 32 C60 24 62 16 66 10" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    <path d="M64 20 C72 8 88 8 94 14 C86 24 74 26 64 20 Z" fill="#4ADE80" ${s2}/>
    ${shine('M32 52 C32 44 36 40 42 38')}`],
  dau: ['quả dâu tây', 'do', `
    <path d="M24 40 C24 28 96 28 96 40 C96 70 74 106 60 108 C46 106 24 70 24 40 Z" ${M}/>
    ${[[40, 48], [58, 46], [76, 48], [48, 64], [68, 64], [58, 82], [42, 80], [76, 80], [58, 98]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.6" fill="#FDE68A"/>`).join('')}
    <path d="M30 36 L44 22 L52 32 L60 16 L68 32 L76 22 L90 36 C78 42 42 42 30 36 Z" fill="#4ADE80" ${s2}/>
    <path d="M60 18 V8" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>`],
  ot: ['quả ớt', 'do', `
    <path d="M36 30 C24 46 28 76 50 94 C64 105 84 110 100 106 C84 98 70 86 62 66 C56 50 56 36 52 28 C48 22 40 24 36 30 Z" ${M}/>
    <path d="M34 30 C38 22 50 20 56 28 C50 34 40 34 34 30 Z" fill="#4ADE80" ${s2}/>
    <path d="M44 22 C44 14 50 8 58 8" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    ${shine('M42 48 C42 62 48 74 56 82')}`],

  // ── Vàng ──
  chuoi: ['quả chuối', 'vang', `
    <path d="M22 34 C16 66 38 98 76 100 C92 101 104 94 106 88 C96 90 84 90 72 86 C46 78 34 58 34 34 C34 28 24 28 22 34 Z" ${M}/>
    <path d="M24 34 C22 28 26 20 30 18 L36 22 C34 26 34 30 34 34 Z" fill="#65A30D" ${s2}/>
    <path d="M106 88 L110 92" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 50 C40 70 56 84 80 90" fill="none" stroke="#CA8A04" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`],
  mattroi: ['ông mặt trời', 'vang', `
    ${Array.from({ length: 10 }, (_, i) => { const a = (i * 36) * Math.PI / 180; const p = (r, d = 0) => `${(60 + r * Math.cos(a + d)).toFixed(1)} ${(60 + r * Math.sin(a + d)).toFixed(1)}`; return `<path d="M${p(36, -.2)} L${p(56)} L${p(36, .2)} Z" ${M}/>`; }).join('')}
    <circle cx="60" cy="60" r="32" ${M}/>
    ${eye(49, 55, 4)}${eye(71, 55, 4)}
    <path d="M48 70 C54 77 66 77 72 70" fill="none" ${S}/>
    <circle cx="42" cy="66" r="4.5" fill="#FB923C" opacity=".6"/><circle cx="78" cy="66" r="4.5" fill="#FB923C" opacity=".6"/>`],
  gacon: ['bạn gà con', 'vang', `
    <ellipse cx="62" cy="76" rx="38" ry="30" ${M}/>
    <circle cx="44" cy="44" r="24" ${M}/>
    <path d="M40 22 C38 14 44 12 46 20 C48 12 54 14 50 22" fill="none" ${s2}/>
    <path d="M70 72 C78 64 92 66 94 76 C86 82 76 82 70 72 Z" ${M}/>
    ${eye(40, 42, 4)}
    <path d="M22 46 L10 50 L22 54 Z" fill="#F97316" ${s2}/>
    <path d="M50 104 V112 M44 112 H56 M74 104 V112 M68 112 H80" stroke="#F97316" stroke-width="4" stroke-linecap="round"/>`],

  // ── Xanh dương ──
  giotnuoc: ['giọt nước', 'duong', `
    <path d="M60 10 C60 10 24 54 24 76 C24 96 40 110 60 110 C80 110 96 96 96 76 C96 54 60 10 60 10 Z" ${M}/>
    ${shine('M40 72 C40 82 44 90 52 94')}
    ${eye(50, 70, 3.6)}${eye(70, 70, 3.6)}
    <path d="M52 84 C56 88 64 88 68 84" fill="none" ${s2}/>`],
  cavoi: ['chú cá voi', 'duong', `
    <path d="M12 72 C12 44 44 34 70 40 C90 44 98 56 98 66 L112 52 C116 62 114 76 104 82 L98 78 C92 96 70 102 46 100 C26 98 12 88 12 72 Z" ${M}/>
    <path d="M14 80 C30 90 70 94 92 84" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    ${eye(34, 66, 4.5)}
    <path d="M26 82 C30 86 36 86 40 82" fill="none" ${s2}/>
    <path d="M50 36 C48 26 42 20 36 18 M50 36 C52 24 58 18 66 16" fill="none" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/>
    <circle cx="36" cy="16" r="4" fill="#BAE6FD" ${s2}/><circle cx="66" cy="14" r="4" fill="#BAE6FD" ${s2}/>`],
  vietquat: ['quả việt quất', 'duong', `
    ${[[40, 76, 24], [80, 78, 22], [60, 46, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${M}/><path d="M${x - 6} ${y - r + 6} L${x} ${y - r + 12} L${x + 6} ${y - r + 6}" fill="none" ${s2}/>${shine(`M${x - r * .55} ${y} C${x - r * .55} ${y - r * .3} ${x - r * .4} ${y - r * .5} ${x - r * .2} ${y - r * .6}`)}`).join('')}
    <path d="M60 22 C66 10 80 8 88 12 C82 22 70 24 60 22 Z" fill="#4ADE80" ${s2}/>`],

  // ── Xanh lá ──
  la: ['chiếc lá', 'la', `
    <path d="M20 100 C16 60 40 22 100 14 C106 60 80 100 20 100 Z" ${M}/>
    <path d="M20 100 C44 76 66 52 92 24 M44 76 L40 56 M44 76 L64 76 M64 54 L62 38 M64 54 L80 54" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M20 100 L10 110" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>`],
  ech: ['chú ếch', 'la', `
    <ellipse cx="60" cy="80" rx="42" ry="28" ${M}/>
    <circle cx="38" cy="46" r="16" ${M}/><circle cx="82" cy="46" r="16" ${M}/>
    <circle cx="38" cy="46" r="9" fill="#fff" ${s2}/><circle cx="82" cy="46" r="9" fill="#fff" ${s2}/>
    <circle cx="40" cy="47" r="4.5" fill="${INK}"/><circle cx="80" cy="47" r="4.5" fill="${INK}"/>
    <path d="M38 78 C50 90 70 90 82 78" fill="none" ${S}/>
    <circle cx="30" cy="74" r="5" fill="#F9A8D4" opacity=".7"/><circle cx="90" cy="74" r="5" fill="#F9A8D4" opacity=".7"/>
    <path d="M22 104 C28 96 40 98 44 106 M98 104 C92 96 80 98 76 106" ${M}/>`],
  xuongrong: ['cây xương rồng', 'la', `
    <path d="M50 92 V30 C50 16 70 16 70 30 V92 Z" ${M}/>
    <path d="M50 62 H38 C32 62 30 58 30 52 V40 C30 32 40 32 40 40 V50 H50 M70 54 H82 C88 54 90 50 90 44 V34 C90 26 80 26 80 34 V42 H70" ${M}/>
    <path d="M60 26 V40 M60 52 V66 M60 76 V86" stroke="#14532D" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
    <path d="M30 88 H90 L84 112 H36 Z" fill="#C2410C" ${S}/><path d="M28 86 H92 V96 H28 Z" fill="#EA580C" ${S}/>
    <circle cx="60" cy="16" r="6" fill="#F472B6" ${s2}/>`],

  // ── Cam ──
  cam: ['quả cam', 'cam', `
    <circle cx="60" cy="66" r="42" ${M}/>
    ${[[44, 54], [74, 50], [56, 80], [80, 76], [40, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#9A3412" opacity=".45"/>`).join('')}
    <path d="M60 26 C60 18 62 14 64 12" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    <path d="M62 22 C70 10 88 10 94 16 C86 26 72 28 62 22 Z" fill="#4ADE80" ${s2}/>
    ${shine('M30 62 C30 50 36 42 44 38')}`],
  carot: ['củ cà rốt', 'cam', `
    <path d="M38 34 C30 34 28 40 32 50 C42 74 56 96 66 110 C72 112 74 108 74 104 C78 82 84 58 86 46 C88 36 82 32 76 32 Z" ${M}/>
    <path d="M40 52 L50 50 M48 70 L58 68 M58 88 L66 86 M74 48 L82 46 M72 66 L78 64" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
    <path d="M56 32 C50 20 40 14 32 14 C38 20 44 26 50 32 M60 32 C60 20 62 10 68 4 C70 14 68 24 64 32 M66 32 C74 22 84 18 92 20 C84 24 76 28 70 34" fill="#4ADE80" ${s2}/>`],
  bingo: ['quả bí ngô', 'cam', `
    <ellipse cx="60" cy="70" rx="46" ry="36" ${M}/>
    <ellipse cx="60" cy="70" rx="26" ry="36" ${M}/>
    <ellipse cx="60" cy="70" rx="8" ry="36" ${M}/>
    <path d="M56 36 C56 26 60 20 66 18 L70 24 C66 26 64 30 64 36 Z" fill="#65A30D" ${s2}/>
    <path d="M68 24 C80 16 92 20 94 30" fill="none" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>`],

  // ── Tím ──
  nho: ['chùm nho', 'tim', `
    ${[[42, 42], [62, 40], [82, 42], [52, 60], [72, 60], [42, 78], [62, 78], [82, 76], [52, 96], [72, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" ${M}/>${shine(`M${x - 6} ${y - 1} C${x - 6} ${y - 4} ${x - 4} ${y - 6} ${x - 2} ${y - 7}`)}`).join('')}
    <path d="M62 28 C62 20 60 14 56 8" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    <path d="M62 24 C72 10 92 10 98 18 C90 28 74 30 62 24 Z" fill="#4ADE80" ${s2}/>`],
  catim: ['quả cà tím', 'tim', `
    <path d="M70 26 C90 30 96 52 88 70 C78 92 56 108 36 104 C18 100 16 80 28 66 C40 52 46 30 70 26 Z" ${M}/>
    <path d="M58 30 C62 22 74 18 84 24 C90 30 86 40 80 38 C76 30 66 30 58 30 Z" fill="#4ADE80" ${s2}/>
    <path d="M80 22 C82 14 86 10 92 8" fill="none" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    ${shine('M38 84 C44 74 52 62 58 54')}`],

  // ── Hồng ──
  heo: ['chú heo', 'hong', `
    <path d="M24 40 L18 14 L44 28 Z M96 40 L102 14 L76 28 Z" ${M}/>
    <circle cx="60" cy="64" r="42" ${M}/>
    ${eye(44, 52, 4.5)}${eye(76, 52, 4.5)}
    <ellipse cx="60" cy="76" rx="18" ry="13" ${M}/>
    <ellipse cx="54" cy="76" rx="3" ry="4.5" fill="${INK}"/><ellipse cx="66" cy="76" rx="3" ry="4.5" fill="${INK}"/>
    <path d="M50 94 C56 98 64 98 70 94" fill="none" ${s2}/>`],
  keobong: ['kẹo bông', 'hong', `
    <path d="M62 112 L58 66" stroke="#F5F5F4" stroke-width="7" stroke-linecap="round"/><path d="M62 112 L58 66" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" opacity=".4"/>
    <path d="M40 72 C24 72 18 56 28 48 C20 36 32 22 44 26 C48 12 70 10 76 22 C90 16 104 28 98 42 C108 50 102 68 88 68 C84 80 66 82 60 74 C54 80 44 80 40 72 Z" ${M}/>
    <path d="M40 50 C46 44 54 46 56 52 M66 38 C72 34 80 36 82 42 M70 58 C74 54 82 56 84 60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`],

  // ── Nâu ──
  gau: ['chú gấu bông', 'nau', `
    <circle cx="30" cy="32" r="14" ${M}/><circle cx="90" cy="32" r="14" ${M}/>
    <circle cx="30" cy="32" r="6" fill="#FDE68A"/><circle cx="90" cy="32" r="6" fill="#FDE68A"/>
    <circle cx="60" cy="62" r="40" ${M}/>
    <ellipse cx="60" cy="78" rx="18" ry="14" fill="#FDE68A" ${s2}/>
    <ellipse cx="60" cy="72" rx="6" ry="4.5" fill="${INK}"/>
    <path d="M60 76 V82 M52 84 C56 88 64 88 68 84" fill="none" ${s2}/>
    ${eye(44, 54, 4.5)}${eye(76, 54, 4.5)}`],
  socola: ['thanh sô-cô-la', 'nau', `
    <path d="M26 22 H94 V108 H26 Z" ${M}/>
    ${[0, 1].map(c => [0, 1, 2].map(r => `<rect x="${32 + c * 30}" y="${28 + r * 18}" width="26" height="14" rx="3" ${M}/>`).join('')).join('')}
    <path d="M22 80 H98 V112 H22 Z" fill="#E11D48" ${S}/>
    <path d="M22 88 H98" stroke="#FDE68A" stroke-width="4"/>`],
  cay: ['thân cây', 'nau', `
    <path d="M50 110 C52 90 52 72 48 56 L72 56 C68 72 68 90 70 110 Z" ${M}/>
    <path d="M48 70 C40 64 34 60 28 60 M70 76 C78 70 84 68 90 68" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M56 80 C58 86 58 92 56 98 M64 66 C66 70 66 74 64 78" fill="none" stroke="#451A03" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
    <path d="M60 8 C80 8 96 20 96 38 C106 44 104 62 90 64 C80 70 40 70 30 64 C16 62 14 44 24 38 C24 20 40 8 60 8 Z" fill="#4ADE80" ${S}/>`],

  // ── Đen ──
  banhxe: ['bánh xe', 'den', `
    <circle cx="60" cy="60" r="48" ${M}/>
    <circle cx="60" cy="60" r="24" fill="#D1D5DB" ${S}/>
    <circle cx="60" cy="60" r="7" fill="#6B7280" ${s2}/>
    ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(60 + 15 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(60 + 15 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3" fill="#6B7280"/>`).join('')}
    <path d="M24 40 C28 30 36 22 46 18" fill="none" stroke="#9CA3AF" stroke-width="4" stroke-linecap="round" opacity=".7"/>`],
  kien: ['chú kiến', 'den', `
    <path d="M44 76 L30 96 M56 78 L56 102 M66 76 L80 96 M46 70 L26 66 M64 70 L84 64" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="90" cy="70" rx="22" ry="18" ${M}/>
    <ellipse cx="56" cy="70" rx="14" ry="12" ${M}/>
    <circle cx="28" cy="58" r="16" ${M}/>
    <path d="M22 44 C18 32 12 26 6 24 M32 42 C34 30 40 22 46 20" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="22" cy="56" r="5" fill="#fff"/><circle cx="21" cy="56" r="2.5" fill="${INK}"/>
    ${shine('M80 60 C84 56 90 56 94 58')}`],
  meo: ['chú mèo', 'den', `
    <path d="M84 104 C108 100 112 74 98 66" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M84 104 C108 100 112 74 98 66" class="ms" fill="none" stroke-width="4" stroke-linecap="round"/>
    <path d="M30 110 C26 80 36 64 60 64 C84 64 94 80 90 110 Z" ${M}/>
    <path d="M28 42 L28 12 L50 28 Z M92 42 L92 12 L70 28 Z" ${M}/>
    <ellipse cx="60" cy="46" rx="34" ry="28" ${M}/>
    <ellipse cx="47" cy="44" rx="6" ry="7" fill="#FACC15"/><ellipse cx="73" cy="44" rx="6" ry="7" fill="#FACC15"/>
    <ellipse cx="47" cy="45" rx="2" ry="5" fill="${INK}"/><ellipse cx="73" cy="45" rx="2" ry="5" fill="${INK}"/>
    <path d="M56 56 L64 56 L60 61 Z" fill="#F472B6"/>
    <path d="M34 56 L16 52 M34 60 L16 62 M86 56 L104 52 M86 60 L104 62" stroke="#E5E7EB" stroke-width="2" stroke-linecap="round"/>`],

  // ── Trắng ──
  may: ['đám mây', 'trang', `
    <path d="M28 86 C10 86 6 62 24 58 C22 38 46 30 56 44 C62 26 92 28 92 50 C110 50 114 76 98 86 Z" ${M}/>
    ${eye(48, 66, 3.6)}${eye(72, 66, 3.6)}
    <path d="M54 76 C58 80 64 80 68 76" fill="none" ${s2}/>
    <circle cx="40" cy="74" r="4" fill="#F9A8D4" opacity=".7"/><circle cx="80" cy="74" r="4" fill="#F9A8D4" opacity=".7"/>`],
  trung: ['quả trứng', 'trang', `
    <path d="M60 12 C84 12 98 52 98 74 C98 96 80 110 60 110 C40 110 22 96 22 74 C22 52 36 12 60 12 Z" ${M}/>
    <path d="M36 66 C36 50 42 36 50 28" fill="none" stroke="#E5E7EB" stroke-width="5" stroke-linecap="round"/>`],
  nguoituyet: ['người tuyết', 'trang', `
    <circle cx="60" cy="82" r="30" ${M}/>
    <circle cx="60" cy="40" r="22" ${M}/>
    <path d="M42 22 H78 L74 6 H46 Z" fill="${INK}"/><path d="M36 24 H84" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    ${eye(52, 38, 3.6)}${eye(68, 38, 3.6)}
    <path d="M60 44 L78 48 L60 50 Z" fill="#F97316" ${s2}/>
    <circle cx="60" cy="74" r="3.5" fill="${INK}"/><circle cx="60" cy="88" r="3.5" fill="${INK}"/>
    <path d="M32 72 L12 60 M88 72 L108 60" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 60 C52 66 68 66 78 60" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>`],

  // ── Xám ──
  voi: ['chú voi', 'xam', `
    <path d="M28 70 C28 44 46 36 66 36 C88 36 104 48 104 72 V100 H92 V84 H76 V100 H64 V86 C50 88 38 84 34 78 Z" ${M}/>
    <path d="M34 54 C24 58 18 72 20 86 C22 100 14 106 8 102" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
    <path d="M34 54 C24 58 18 72 20 86 C22 100 14 106 8 102" class="ms" fill="none" stroke-width="7" stroke-linecap="round"/>
    <path d="M52 44 C40 40 30 54 36 70 C42 80 58 76 62 66 C66 54 62 46 52 44 Z" ${M}/>
    ${eye(34, 52, 3.6)}
    <path d="M104 60 C110 62 112 68 110 72" fill="none" ${s2}/>`],
  chuot: ['chú chuột', 'xam', `
    <path d="M98 88 C110 88 114 100 104 106 C96 110 88 104 92 98" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M18 84 C20 62 42 50 64 54 C88 58 100 74 98 92 C70 98 40 98 18 92 Z" ${M}/>
    <circle cx="46" cy="48" r="16" ${M}/><circle cx="46" cy="48" r="8" fill="#F9A8D4"/>
    ${eye(30, 72, 3.6)}
    <circle cx="14" cy="86" r="5" fill="#F472B6" ${s2}/>
    <path d="M22 84 L4 80 M22 88 L6 92" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`],
  da: ['hòn đá', 'xam', `
    <path d="M14 96 C10 76 22 52 40 44 C50 30 76 28 88 42 C104 48 112 72 106 96 Z" ${M}/>
    <path d="M40 60 L48 70 L44 80 M76 54 L84 64 M70 82 L80 86" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
    ${shine('M34 62 C38 54 44 50 50 48')}`],

  // ── Đồ vật tô màu nào cũng được ──
  bong: ['quả bóng bay', null, `
    <path d="M60 96 C62 104 56 108 58 116" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M60 8 C84 8 96 28 96 50 C96 74 76 92 60 92 C44 92 24 74 24 50 C24 28 36 8 60 8 Z" ${M}/>
    <path d="M54 98 L60 90 L66 98 Z" ${M}/>
    ${shine('M38 40 C38 30 44 22 52 20')}`],
  ao: ['chiếc áo', null, `
    <path d="M42 14 L18 26 L6 52 L24 60 L30 48 V108 H90 V48 L96 60 L114 52 L102 26 L78 14 C74 24 66 28 60 28 C54 28 46 24 42 14 Z" ${M}/>
    <path d="M42 14 C46 24 54 28 60 28 C66 28 74 24 78 14" fill="none" ${S}/>
    <circle cx="60" cy="62" r="10" fill="#fff" ${s2}/><path d="M55 62 L59 66 L66 58" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`],
  xe: ['chiếc xe', null, `
    <path d="M8 80 V66 C8 58 14 56 22 54 L36 32 C38 28 42 26 46 26 H76 C80 26 84 28 86 32 L98 54 C108 56 112 60 112 68 V80 Z" ${M}/>
    <path d="M42 34 H58 V54 H30 Z M66 34 H80 L90 54 H66 Z" fill="#BAE6FD" ${s2}/>
    <circle cx="32" cy="82" r="13" fill="${INK}"/><circle cx="32" cy="82" r="5" fill="#D1D5DB"/>
    <circle cx="88" cy="82" r="13" fill="${INK}"/><circle cx="88" cy="82" r="5" fill="#D1D5DB"/>
    <circle cx="106" cy="64" r="4" fill="#FDE68A" ${s2}/>`],
  hoa: ['bông hoa', null, `
    <path d="M60 64 V112" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 96 C70 84 84 84 90 88 C82 98 70 100 60 96 Z" fill="#4ADE80" ${s2}/>
    ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="60" cy="22" rx="14" ry="20" transform="rotate(${a} 60 46)" ${M}/>`).join('')}
    <circle cx="60" cy="46" r="12" fill="#FACC15" ${S}/>`],
  o: ['chiếc ô', null, `
    <path d="M60 50 V100 C60 108 50 108 50 100" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
    <path d="M10 56 C12 28 34 12 60 12 C86 12 108 28 110 56 C102 50 94 50 87 56 C80 50 68 50 60 56 C52 50 40 50 33 56 C26 50 18 50 10 56 Z" ${M}/>
    <path d="M33 56 C36 36 46 20 60 12 C74 20 84 36 87 56 M60 12 V56" fill="none" ${s2}/>
    <path d="M60 12 V6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`],
};

export const ITEMS = Object.fromEntries(Object.entries(RAW).map(([key, [name, color, inner]]) => [key, { key, name, color, svg: svg(inner) }]));
