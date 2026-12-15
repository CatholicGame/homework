/**
 * Các cảnh "Thông tin → Quyết định → Hành động" (cảnh của spot.js): ngã tư, biển báo cấm vào, trời sắp mưa,
 * điều khiển ti vi, trống trường, cơ thể người. Hộp vẽ 900 × 480 (phía trên cảnh có dải ba ô Thông tin / Quyết định / Hành động).
 * spot.js thêm lớp is-found (em đã chạm đúng) rồi is-done (nhân vật hành động) lên svg.
 */

import { backdrop, kid, OUT, SKIN } from './kit.js';

const S = `stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`;
const VB = '0 0 900 480';

const car = (x, y, color, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">
    <rect x="0" y="22" width="150" height="40" rx="14" fill="${color}" ${S}/>
    <path d="M26 24 q10 -26 36 -26 h30 q22 0 32 26 z" fill="${color}" ${S}/>
    <path d="M42 22 q6 -15 21 -15 h8 v15 z M80 7 h11 q13 0 19 15 h-30 z" fill="#E0F2FE"/>
    <circle cx="36" cy="62" r="13" fill="#1E293B"/><circle cx="114" cy="62" r="13" fill="#1E293B"/><circle cx="36" cy="62" r="5" fill="#CBD5E1"/><circle cx="114" cy="62" r="5" fill="#CBD5E1"/>
    <rect x="138" y="32" width="12" height="10" rx="3" fill="#FDE047"/></g>`;

function crossing() {
  const inner = `${backdrop('#BFE6FF', '#E2E8F0', 150)}
    <g ${S}><rect x="40" y="62" width="130" height="90" fill="#FDE68A"/><rect x="200" y="36" width="110" height="116" fill="#FCA5A5"/><rect x="720" y="52" width="150" height="100" fill="#A7F3D0"/></g>
    <g fill="#fff" opacity="0.8">${[[62, 82], [112, 82], [62, 116], [112, 116], [222, 58], [266, 58], [222, 98], [266, 98], [744, 74], [800, 74], [744, 110], [800, 110]].map(([x, y]) => `<rect x="${x}" y="${y}" width="24" height="22" rx="3"/>`).join('')}</g>
    <rect x="-3000" y="190" width="6900" height="210" fill="#64748B"/>
    <g fill="#F8FAFC" opacity="0.7">${[-2, -1, 0, 1, 2, 5, 6, 7, 8, 9].map(k => `<rect x="${k * 110 + 30}" y="291" width="60" height="7" rx="3"/>`).join('')}</g>
    <rect x="-3000" y="400" width="6900" height="6" fill="#94A3B8"/>
    <g data-spot="zebra"><rect class="ths-hit" x="370" y="190" width="160" height="210"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(k => `<rect x="380" y="${197 + k * 29}" width="140" height="17" rx="3" fill="#F8FAFC"/>`).join('')}</g>
    <g data-spot="car">${car(160, 212, '#F87171')}${car(770, 300, '#60A5FA', true)}</g>
    <g data-spot="light"><rect class="ths-hit" x="550" y="10" width="110" height="185"/>
      <rect x="596" y="140" width="12" height="54" fill="#94A3B8" ${S}/>
      <rect x="566" y="18" width="72" height="128" rx="14" fill="#1F2937" ${S}/>
      <circle cx="602" cy="52" r="24" fill="#7F1D1D"/>
      <g stroke="#FCA5A5" stroke-width="4" stroke-linecap="round" opacity="0.6"><circle cx="602" cy="40" r="4" fill="#FCA5A5" stroke="none"/><path d="M602 47 v14 M602 61 l-5 9 M602 61 l5 9 M595 50 h14" fill="none"/></g>
      <circle class="tha-glow" cx="602" cy="110" r="31" fill="#86EFAC" opacity="0.5"/><circle cx="602" cy="110" r="24" fill="#22C55E"/>
      <g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="604" cy="97" r="4" fill="#fff" stroke="none"/><path d="M603 104 l-2 11 l-7 10 M601 115 l8 8 M596 108 l8 -2 l6 5"/></g>
    </g>
    <g class="tha-walk" data-spot="an"><rect class="ths-hit" x="410" y="310" width="80" height="165"/>${kid(450, 468, { s: 0.78, shirt: '#F97316' })}</g>`;
  return { inner, vb: VB, spots: {
    light: { name: 'Đèn tín hiệu', tag: [752, 84], good: 'Đèn cho người đi bộ đang xanh: đó là thông tin An nhận được.' },
    car: { name: 'Ô tô', tag: [235, 196], hint: 'Ô tô đang dừng chờ. Thứ báo cho An biết lúc được đi là thứ khác.' },
    zebra: { name: 'Vạch qua đường', tag: [450, 300], hint: 'Vạch kẻ đường chỉ chỗ để đi qua. Thứ nào báo cho An biết lúc được đi?' },
    an: { name: 'Bạn An', tag: [570, 440], hint: 'Đây là bạn An, người nhận thông tin. Thông tin đến từ đâu?' },
  } };
}

function sign() {
  const plank = (y) => `<rect x="300" y="${y}" width="640" height="18" rx="5" fill="#FB923C" ${S}/>`;
  const inner = `${backdrop('#BFE6FF', '#BBF7D0', 320)}
    <path d="M-40 520 L330 322 L480 322 L330 520 Z" fill="#FDE68A"/>
    <path d="M250 366 q-120 30 -330 20 v60 q200 20 300 -20 z" fill="#FDE68A"/>
    <g data-spot="site"><rect class="ths-hit" x="560" y="150" width="320" height="130"/>
      <g fill="#C2410C" ${S}>${[[600, 222], [666, 222], [732, 222], [633, 188], [699, 188], [666, 154]].map(([x, y]) => `<rect x="${x}" y="${y}" width="64" height="32" rx="3"/>`).join('')}</g>
      <path d="M820 250 l22 -70 l22 70 z" fill="#F97316" ${S}/><rect x="812" y="248" width="60" height="10" rx="4" fill="#F97316" ${S}/></g>
    <g data-spot="fence"><rect class="ths-hit" x="300" y="256" width="640" height="100"/>
      ${[330, 470, 610, 750, 890].map(x => `<rect x="${x}" y="246" width="16" height="110" rx="4" fill="#E2E8F0" ${S}/>`).join('')}${plank(268)}${plank(308)}</g>
    <g data-spot="sign"><rect class="ths-hit" x="390" y="46" width="140" height="290"/>
      <rect x="454" y="150" width="12" height="190" fill="#94A3B8" ${S}/>
      <circle cx="460" cy="108" r="54" fill="#fff" ${S}/><circle cx="460" cy="108" r="46" fill="#EF4444"/><rect x="426" y="97" width="68" height="22" rx="4" fill="#fff"/>
      <rect x="398" y="172" width="124" height="38" rx="6" fill="#fff" ${S}/><text x="460" y="199" font-size="22" text-anchor="middle" fill="#B91C1C">CẤM VÀO</text></g>
    <g><rect x="52" y="262" width="12" height="100" fill="#94A3B8" ${S}/><rect x="14" y="230" width="150" height="44" rx="8" fill="#22C55E" ${S}/><text x="89" y="260" font-size="22" text-anchor="middle" fill="#fff">← LỐI ĐI</text></g>
    <g class="tha-walk" data-spot="kid"><rect class="ths-hit" x="190" y="290" width="90" height="180"/>${kid(236, 462, { s: 0.82, shirt: '#A78BFA', girl: true })}</g>`;
  return { inner, vb: VB, spots: {
    sign: { name: 'Biển báo', tag: [460, 30], good: 'Biển báo cho em thông tin: khu vực này cấm vào.' },
    fence: { name: 'Hàng rào', tag: [700, 384], hint: 'Hàng rào chắn lối đi. Nhưng thứ nào cho em biết "cấm vào"?' },
    site: { name: 'Công trường', tag: [720, 128], hint: 'Công trường là nơi nguy hiểm. Thứ nào báo cho em biết không được vào?' },
    kid: { name: 'Em', tag: [330, 440], hint: 'Đây là em, người nhận thông tin. Thông tin đến từ đâu?' },
  } };
}

function rain() {
  const cloud = (x, y, k, fill) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${fill}"><ellipse cx="0" cy="0" rx="44" ry="24"/><circle cx="-18" cy="-16" r="22"/><circle cx="14" cy="-22" r="26"/></g>`;
  const inner = `${backdrop('#FEF3C7', '#E7C9A0', 360, '#C9A27A')}
    <g data-spot="cloud"><rect x="50" y="50" width="250" height="200" rx="10" fill="#B6C3D1" ${S}/>
      ${cloud(120, 130, 1, '#64748B')}${cloud(220, 110, 1.1, '#475569')}${cloud(170, 190, 0.9, '#64748B')}
      <path d="M175 50 v200 M50 150 h250" stroke="${OUT}" stroke-width="5"/><rect x="38" y="246" width="274" height="14" rx="6" fill="#fff" ${S}/></g>
    <g data-spot="tv"><rect x="352" y="292" width="256" height="70" rx="8" fill="#C9A27A" ${S}/>
      <rect x="360" y="116" width="240" height="166" rx="12" fill="#1F2937" ${S}/><rect x="372" y="128" width="216" height="142" rx="6" fill="#E0F2FE"/>
      <rect x="372" y="128" width="216" height="26" fill="#2563EB"/><text x="480" y="147" font-size="16" text-anchor="middle" fill="#fff">DỰ BÁO THỜI TIẾT</text>
      ${cloud(480, 200, 0.8, '#94A3B8')}
      <g class="tha-drops" stroke="#2563EB" stroke-width="4" stroke-linecap="round"><path d="M456 222 l-5 12 M478 222 l-5 12 M500 222 l-5 12"/></g>
      <text x="480" y="262" font-size="18" text-anchor="middle" fill="#1E3A8A">Hôm nay có mưa</text></g>
    <rect x="736" y="110" width="126" height="252" rx="6" fill="#B45309" ${S}/><rect x="752" y="126" width="94" height="96" rx="4" fill="#D97706"/><circle cx="756" cy="246" r="7" fill="#FDE047" ${S}/>
    <g data-spot="huy"><rect class="ths-hit" x="520" y="318" width="84" height="160"/>${kid(562, 470, { s: 0.78, shirt: '#22C55E' })}</g>
    <g class="tha-umb" data-spot="umbrella"><rect class="ths-hit" x="660" y="230" width="70" height="150"/>
      <path d="M690 262 l12 92" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/><path d="M702 354 q4 16 -10 14" fill="none" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>
      <path d="M678 248 q10 -8 20 0 l12 84 q-10 6 -20 0 z" fill="#EF4444" ${S}/></g>`;
  return { inner, vb: VB, spots: {
    cloud: { name: 'Trời nhiều mây', tag: [175, 286], good: 'Trời nhiều mây đen: một thông tin cho biết sắp mưa.' },
    tv: { name: 'Dự báo thời tiết', tag: [480, 92], good: 'Ti vi báo hôm nay có mưa: thêm một thông tin nữa.' },
    umbrella: { name: 'Chiếc ô', tag: [690, 210], hint: 'Chiếc ô là thứ Huy mang theo sau khi quyết định. Thông tin đến từ đâu?' },
    huy: { name: 'Bạn Huy', tag: [562, 300], hint: 'Bạn Huy là người nhận thông tin. Thông tin đến từ đâu?' },
  } };
}

function remote() {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => {
    const x = 700 + (i % 3) * 45, y = 180 + Math.floor(i / 3) * 56;
    const b = `<circle cx="${x}" cy="${y}" r="19" fill="${n === 3 ? '#FDE047' : '#E2E8F0'}" ${S}/><text x="${x}" y="${y + 8}" font-size="23" text-anchor="middle" fill="#1E293B">${n}</text>`;
    return n === 3 ? `<g data-spot="btn"><circle class="tha-ring" cx="${x}" cy="${y}" r="27" fill="none" stroke="#F59E0B" stroke-width="5"/>${b}</g>` : b;
  }).join('');
  const inner = `${backdrop('#E0E7FF', '#D6C3A5', 392, '#B89B74')}
    <g data-spot="tv"><rect x="300" y="336" width="60" height="42" fill="#94A3B8" ${S}/><rect x="236" y="372" width="188" height="18" rx="9" fill="#94A3B8" ${S}/>
      <rect x="100" y="50" width="460" height="290" rx="16" fill="#1F2937" ${S}/>
      <clipPath id="thaTv"><rect x="118" y="68" width="424" height="254" rx="8"/></clipPath>
      <g clip-path="url(#thaTv)">
        <g class="tha-ch1"><rect x="118" y="68" width="424" height="254" fill="#7DD3FC"/><circle cx="460" cy="130" r="30" fill="#FDE047"/><path d="M118 322 v-70 q100 -70 210 -16 q110 -50 214 6 v80 z" fill="#4ADE80"/>
          <rect x="130" y="80" width="110" height="34" rx="8" fill="#1E293B" opacity="0.75"/><text x="185" y="105" font-size="22" text-anchor="middle" fill="#fff">KÊNH 1</text></g>
        <g class="tha-ch3"><rect x="118" y="68" width="424" height="254" fill="#0EA5E9"/>
          <g fill="#FB923C" ${S}><path d="M250 200 q50 -40 100 0 q-50 40 -100 0 z M350 200 l34 -26 v52 z"/><path d="M400 262 q30 -24 60 0 q-30 24 -60 0 z M460 262 l20 -16 v32 z"/></g>
          <circle cx="278" cy="194" r="5" fill="#1E293B"/><circle cx="418" cy="258" r="4" fill="#1E293B"/>
          <g fill="#E0F2FE" opacity="0.8"><circle cx="210" cy="150" r="9"/><circle cx="226" cy="120" r="6"/><circle cx="500" cy="170" r="8"/></g>
          <rect x="130" y="80" width="110" height="34" rx="8" fill="#1E293B" opacity="0.75"/><text x="185" y="105" font-size="22" text-anchor="middle" fill="#fff">KÊNH 3</text></g>
      </g>
      <circle class="tha-sensor" cx="330" cy="331" r="5" fill="#EF4444"/></g>
    <g class="tha-sig" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"><path d="M640 150 q-18 -40 0 -80"/><path d="M612 166 q-30 -56 0 -112"/><path d="M584 182 q-42 -72 0 -144"/></g>
    <g data-spot="other"><rect x="660" y="60" width="170" height="384" rx="30" fill="#334155" ${S}/><rect x="725" y="48" width="40" height="16" rx="6" fill="#7F1D1D" ${S}/>
      <circle cx="700" cy="112" r="16" fill="#EF4444" ${S}/><rect x="736" y="100" width="72" height="24" rx="8" fill="#64748B"/>
      <rect x="700" y="356" width="90" height="16" rx="8" fill="#64748B"/><rect x="700" y="388" width="90" height="16" rx="8" fill="#64748B"/>${nums}</g>`;
  return { inner, vb: VB, spots: {
    btn: { name: 'Nút số 3', tag: [745, 26], good: 'Điều khiển gửi tín hiệu "mở kênh 3" tới ti vi.' },
    tv: { name: 'Ti vi', tag: [330, 26], hint: 'Ti vi là máy nhận thông tin. Em bấm điều khiển để gửi thông tin cho nó.' },
    other: { name: 'Điều khiển', tag: [745, 462], hint: 'Thầy nhờ em bấm nút số 3 để mở kênh 3.' },
  } };
}

function drum() {
  const inner = `${backdrop('#BFE6FF', '#FDE9B8', 270)}
    <path d="M40 74 L80 26 H560 L600 74 Z" fill="#EF4444" ${S}/><rect x="60" y="74" width="520" height="198" fill="#FEF9C3" ${S}/>
    <g fill="#BAE6FD" ${S}><rect x="92" y="120" width="90" height="80" rx="4"/><rect x="458" y="120" width="90" height="80" rx="4"/></g>
    <g data-spot="door"><rect x="262" y="104" width="116" height="34" rx="8" fill="#fff" ${S}/><text x="320" y="129" font-size="22" text-anchor="middle" fill="#1E3A8A">LỚP 3A</text>
      <rect x="270" y="146" width="100" height="126" fill="#92400E" ${S}/><circle cx="352" cy="214" r="6" fill="#FDE047"/></g>
    <g data-spot="drum"><rect class="ths-hit" x="650" y="200" width="200" height="250"/>
      <path d="M700 440 L790 320 M790 440 L700 320" stroke="#92400E" stroke-width="12" stroke-linecap="round"/>
      <g class="tha-drumface"><circle cx="745" cy="290" r="68" fill="#DC2626" ${S}/><circle cx="745" cy="290" r="54" fill="#FDE8C8" ${S}/></g>
      <g class="tha-stick"><path d="M842 206 L790 258" stroke="#92400E" stroke-width="9" stroke-linecap="round"/><circle cx="788" cy="260" r="11" fill="#FDE68A" ${S}/></g></g>
    <g class="tha-sig" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"><path d="M650 250 q-22 40 0 80"/><path d="M622 232 q-34 58 0 116"/><path d="M594 214 q-46 76 0 152"/></g>
    <g class="tha-kids" data-spot="kids"><rect class="ths-hit" x="150" y="330" width="320" height="140"/>
      ${kid(200, 452, { s: 0.6, shirt: '#38BDF8' })}${kid(312, 466, { s: 0.6, shirt: '#F472B6', girl: true })}${kid(420, 450, { s: 0.6, shirt: '#A3E635' })}
      <circle class="tha-ball" cx="258" cy="452" r="14" fill="#fff" ${S}/></g>`;
  return { inner, vb: VB, spots: {
    drum: { name: 'Trống trường', tag: [745, 190], good: 'Tùng, tùng, tùng! Tiếng trống là thông tin: đã tới giờ vào lớp.' },
    kids: { name: 'Các bạn', tag: [312, 318], hint: 'Các bạn là người nhận thông tin. Thứ nào phát ra thông tin?' },
    door: { name: 'Cửa lớp', tag: [320, 86], hint: 'Cửa lớp là nơi các bạn sẽ vào. Thứ nào báo giờ vào lớp?' },
  } };
}

function body() {
  const X = 450;
  const hit = (id, pts, r = 30) => `<g data-spot="${id}">${pts.map(([x, y]) => `<circle class="ths-hit tha-zone" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const inner = `${backdrop('#EAF2FB', '#D6E2F0', 456)}
    <text x="196" y="124" font-size="64" text-anchor="middle">🚦</text><text x="196" y="232" font-size="58" text-anchor="middle">🔔</text>
    <g fill="none" stroke="#F59E0B" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"><path d="M240 100 Q330 84 404 108"/><path d="M236 206 Q310 180 366 126"/></g>
    <path d="M430 332 L424 436 M470 332 L476 436" stroke="#1E3A8A" stroke-width="32" stroke-linecap="round"/>
    <ellipse cx="416" cy="446" rx="28" ry="13" fill="#475569"/><ellipse cx="484" cy="446" rx="28" ry="13" fill="#475569"/>
    <rect x="398" y="180" width="104" height="164" rx="26" fill="#38BDF8"/>
    <path d="M404 204 L350 264 M496 204 L550 264" stroke="#38BDF8" stroke-width="30" stroke-linecap="round"/>
    <g class="tha-arm"><path d="M350 264 L372 328 M550 264 L528 328" stroke="${SKIN}" stroke-width="22" stroke-linecap="round"/><circle cx="374" cy="336" r="14" fill="${SKIN}"/><circle cx="526" cy="336" r="14" fill="${SKIN}"/></g>
    <circle cx="376" cy="112" r="15" fill="${SKIN}"/><circle cx="524" cy="112" r="15" fill="${SKIN}"/>
    <circle cx="${X}" cy="106" r="74" fill="${SKIN}"/>
    <g class="tha-brain"><path d="M394 86 q-4 -34 30 -40 q14 -14 34 -4 q24 -10 36 10 q22 6 14 34 q-10 14 -30 10 q-14 12 -30 2 q-18 10 -32 -2 q-16 2 -22 -10 z" fill="#F9A8D4" stroke="#DB2777" stroke-width="3"/>
      <path d="M424 52 q-6 20 10 30 M458 46 q-8 22 6 44 M492 60 q-12 14 -2 32" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/>
      <text class="tha-gear" x="${X}" y="82" font-size="34" text-anchor="middle">⚙️</text></g>
    <path class="tha-hair" d="M376 106 a74 74 0 0 1 148 0 q-26 -34 -74 -28 q-48 -6 -74 28 z" fill="#4B3621"/>
    <circle cx="424" cy="116" r="7" fill="#1E293B"/><circle cx="476" cy="116" r="7" fill="#1E293B"/>
    <circle cx="408" cy="136" r="9" fill="#FDA4AF" opacity="0.7"/><circle cx="492" cy="136" r="9" fill="#FDA4AF" opacity="0.7"/>
    <path d="M434 144 q16 13 32 0" fill="none" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>
    <g class="tha-nerve" fill="none" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"><path d="M424 108 q-2 -22 14 -32"/><path d="M380 104 q14 -26 40 -34"/></g>
    ${hit('foot', [[416, 444], [484, 444]], 32)}${hit('elbow', [[350, 264], [550, 264]])}${hit('shoulder', [[404, 200], [496, 200]], 28)}
    ${hit('ear', [[376, 112], [524, 112]], 22)}${hit('eye', [[424, 118], [476, 118]], 20)}
    <g data-spot="brain"><ellipse class="ths-hit tha-zone" cx="${X}" cy="66" rx="68" ry="38"/></g>`;
  const no = 'Nó không xử lí thông tin.';
  return { inner, vb: VB, spots: {
    brain: { name: 'Bộ não', tag: [640, 56], good: 'Bộ não nhận thông tin từ mắt, tai rồi xử lí để đưa ra quyết định.' },
    eye: { name: 'Mắt', tag: [640, 118], hint: 'Mắt nhận thông tin dạng hình ảnh rồi gửi đi. Gửi tới đâu để xử lí?' },
    ear: { name: 'Tai', tag: [640, 118], hint: 'Tai nhận thông tin dạng âm thanh rồi gửi đi. Gửi tới đâu để xử lí?' },
    shoulder: { name: 'Bả vai', tag: [640, 200], hint: `Bả vai nối cánh tay với thân. ${no}` },
    elbow: { name: 'Khuỷu tay', tag: [680, 264], hint: `Khuỷu tay giúp gập, duỗi cánh tay. ${no}` },
    foot: { name: 'Bàn chân', tag: [640, 440], hint: `Bàn chân dùng để đứng, đi, chạy. ${no}` },
  } };
}

export const STORY = { crossing, sign, rain, remote, drum, body };

export const STORY_CSS = `
  .tha-glow { animation: thaGlow 1.4s ease-in-out infinite; }
  @keyframes thaGlow { 50% { opacity: 0.15; } }
  .tha-walk, .tha-umb, .tha-kids { transition: translate 2.2s ease-in-out, scale 2.2s ease-in-out; transform-box: fill-box; transform-origin: 50% 100%; }
  .tha-crossing.is-done .tha-walk { translate: 0 -262px; scale: 0.82; }
  .tha-sign.is-done .tha-walk { translate: -190px 10px; }
  .tha-rain.is-done .tha-umb { translate: -104px 62px; transition-duration: 1.2s; }
  .tha-rain .tha-drops { animation: thaDrops .8s linear infinite; }
  @keyframes thaDrops { from { translate: 0 -4px; opacity: 1; } to { translate: -3px 8px; opacity: 0.2; } }
  /* sóng tín hiệu (điều khiển → ti vi, trống → các bạn): chỉ chạy khi em đã chạm đúng */
  .tha-sig path { opacity: 0; }
  .ths-svg.is-found .tha-sig path { animation: thaSig 1s ease-in-out 3; }
  .ths-svg.is-found .tha-sig path:nth-child(2) { animation-delay: .15s; }
  .ths-svg.is-found .tha-sig path:nth-child(3) { animation-delay: .3s; }
  @keyframes thaSig { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
  .tha-ch3 { opacity: 0; transition: opacity .5s; }
  .tha-remote.is-done .tha-ch3 { opacity: 1; }
  .ths:not(.is-idle) .tha-remote:not(.is-found) .tha-ring { animation: thaRing 1.1s ease-in-out infinite; }
  .tha-ring { opacity: 0; transform-box: fill-box; transform-origin: center; }
  @keyframes thaRing { 0% { opacity: 1; scale: 0.8; } 100% { opacity: 0; scale: 1.35; } }
  .tha-drum.is-found .tha-stick { animation: thaStick .3s ease-in-out 5; transform-box: fill-box; transform-origin: 100% 0; }
  @keyframes thaStick { 50% { rotate: -14deg; } }
  .tha-drum.is-found .tha-drumface { animation: thaDrumFace .3s ease-in-out 5; transform-box: fill-box; transform-origin: center; }
  @keyframes thaDrumFace { 50% { scale: 1.04; } }
  .tha-drum.is-done .tha-kids { translate: 10px -176px; scale: 0.8; }
  .tha-drum.is-done .tha-ball { opacity: 0; transition: opacity .3s; }
  /* cơ thể: chạm đúng thì tóc mờ đi, hiện bộ não đang làm việc */
  .tha-brain, .tha-nerve { opacity: 0; transition: opacity .5s; }
  .tha-hair { transition: opacity .5s; }
  .tha-body.is-found .tha-brain, .tha-body.is-found .tha-nerve { opacity: 1; }
  .tha-body.is-found .tha-hair { opacity: 0.12; }
  .tha-gear { transform-box: fill-box; transform-origin: center; }
  .tha-body.is-found .tha-gear { animation: thaSpin 3s linear infinite; }
  @keyframes thaSpin { to { rotate: 360deg; } }
  .tha-body.is-found .tha-nerve path { stroke-dasharray: 6 8; animation: thaNerve .6s linear infinite; }
  @keyframes thaNerve { to { stroke-dashoffset: -14; } }
  .tha-body.is-done .tha-arm { animation: thaArm .9s ease-in-out 3; }
  @keyframes thaArm { 50% { translate: 0 -10px; } }
  .tha-zone:hover { fill: rgba(250,204,21,0.18); }
  .ths.is-idle .tha-zone:hover { fill: transparent; }
`;
