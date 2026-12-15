/**
 * Hình bàn máy tính (cảnh của spot.js): màn hình, thân máy, bàn phím, chuột; tuỳ câu có thêm
 *   extra — loa + máy in (câu 8: chọn 4 bộ phận chính),
 *   net   — bộ phát Wi-Fi, máy in, loa, máy quét (câu 26: cần gì để truy cập Internet),
 *   lab   — phòng thực hành: dây chuột bị tuột, cô giáo, chuột của máy bên cạnh (câu 12).
 * Mỗi bộ phận là một <g data-spot="…">; chạm đúng thì spot.js thêm lớp is-live-<id> lên svg: bộ phận đó "hoạt động"
 * (màn hình hiện tranh đang vẽ, chuột đẩy con trỏ, bàn phím gõ ra chữ).
 */

import { backdrop, kid, OUT } from './kit.js';

const S = `stroke="${OUT}" stroke-width="3" stroke-linejoin="round"`;
const WINDOW = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>
  <path d="M${x} ${y + 22} v-14 q0 -8 8 -8 h${w - 16} q8 0 8 8 v14 z" fill="#E2E8F0"/>
  <circle cx="${x + 14}" cy="${y + 11}" r="4" fill="#F87171"/><circle cx="${x + 28}" cy="${y + 11}" r="4" fill="#FBBF24"/><circle cx="${x + 42}" cy="${y + 11}" r="4" fill="#4ADE80"/>`;

const HELLO = 'Xin chào!';
// phím nháy sáng theo từng chữ gõ ra (cột, hàng trên bàn phím nhỏ)
const FLASH = [[3, 2], [8, 1], [6, 2], [0, 3], [4, 2], [5, 1], [1, 2], [9, 1], [2, 0]];

export function desk({ extra = false, net = false, lab = false } = {}) {
  const keys = [0, 1, 2].map(r => Array.from({ length: 13 }, (_, c) => `<rect x="${268 + c * 27.4}" y="${450 + r * 21}" width="23" height="16" rx="3"/>`).join('')).join('');
  const flash = FLASH.map(([c, r], i) => r < 3
    ? `<rect class="tha-kf" style="animation-delay:${0.4 + i * 0.35}s" x="${268 + c * 27.4}" y="${450 + r * 21}" width="23" height="16" rx="3"/>`
    : `<rect class="tha-kf" style="animation-delay:${0.4 + i * 0.35}s" x="350" y="514" width="190" height="16" rx="4"/>`).join('');

  const monitor = `<g data-spot="monitor">
      <rect class="ths-hit" x="275" y="60" width="360" height="310"/>
      <rect x="435" y="298" width="40" height="48" fill="#94A3B8" ${S}/><rect x="385" y="342" width="140" height="18" rx="9" fill="#94A3B8" ${S}/>
      <rect x="285" y="70" width="340" height="232" rx="16" fill="#1F2937" ${S}/>
      <clipPath id="thaScr"><rect x="301" y="86" width="308" height="186" rx="6"/></clipPath>
      <g clip-path="url(#thaScr)">
        <rect x="301" y="86" width="308" height="186" fill="#7DD3FC"/>
        <circle cx="565" cy="122" r="18" fill="#FDE047"/>
        <path d="M301 272 v-46 q70 -46 150 -8 q80 -40 158 2 v52 z" fill="#4ADE80"/>
        <rect class="tha-ico" x="314" y="100" width="26" height="26" rx="6" fill="#F97316"/><rect x="314" y="136" width="26" height="26" rx="6" fill="#A78BFA"/><rect x="314" y="172" width="26" height="26" rx="6" fill="#FACC15"/>
        <rect x="301" y="256" width="308" height="16" fill="#1E3A8A" opacity="0.75"/>
        <g class="tha-live tha-live-monitor">${WINDOW(335, 96, 250, 156)}
          <path class="tha-draw" pathLength="1" d="M385 232 v-46 l38 -32 l38 32 v46 z M411 232 v-26 h24 v26" fill="none" stroke="#EF4444" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
          <path class="tha-draw tha-d2" pathLength="1" d="M352 238 q110 -12 216 0" fill="none" stroke="#22C55E" stroke-width="6" stroke-linecap="round"/>
          <circle class="tha-pop" cx="532" cy="152" r="17" fill="#FBBF24"/>
        </g>
        <g class="tha-live tha-live-keyboard">${WINDOW(335, 96, 250, 156)}
          <text x="352" y="182" font-size="40" fill="#1E293B">${[...HELLO].map((c, i) => `<tspan class="tha-ch" style="animation-delay:${0.4 + i * 0.35}s">${c === ' ' ? '&#160;' : c}</tspan>`).join('')}</text>
          <rect x="352" y="196" width="200" height="4" rx="2" fill="#BFDBFE"/>
        </g>
        <g class="tha-live tha-live-web">${WINDOW(321, 94, 276, 166)}
          <rect x="376" y="98" width="190" height="14" rx="7" fill="#fff"/>
          <text x="459" y="176" font-size="52" text-anchor="middle">🌐</text>
          <rect x="350" y="196" width="218" height="10" rx="5" fill="#BFDBFE"/><rect x="350" y="216" width="170" height="10" rx="5" fill="#BFDBFE"/><rect x="350" y="236" width="198" height="10" rx="5" fill="#BFDBFE"/>
        </g>
        <path class="tha-ptr" d="M470 190 l0 26 l7 -6 l6 13 l6 -3 l-6 -12 l9 -1 z" fill="#fff" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>
      </g>
      <circle cx="455" cy="287" r="3.5" fill="#22C55E"/>
    </g>`;

  const tower = `<g data-spot="tower">
      <rect class="ths-hit" x="680" y="140" width="150" height="290"/>
      <rect x="690" y="150" width="130" height="270" rx="12" fill="#E2E8F0" ${S}/>
      <rect x="706" y="170" width="98" height="16" rx="4" fill="#94A3B8"/><rect x="706" y="196" width="98" height="16" rx="4" fill="#CBD5E1"/>
      <circle cx="745" cy="250" r="14" fill="#fff" ${S}/><circle class="tha-led" cx="786" cy="250" r="5" fill="#22C55E"/>
      ${[0, 1, 2, 3, 4].map(k => `<rect x="712" y="${300 + k * 16}" width="86" height="6" rx="3" fill="#94A3B8"/>`).join('')}
      ${lab ? `<g data-spot="port"><rect class="ths-hit" x="690" y="376" width="60" height="44"/><rect class="tha-port" x="704" y="388" width="30" height="18" rx="4" fill="#1E293B"/></g>` : ''}
    </g>`;

  const keyboard = `<g data-spot="keyboard">
      <rect class="ths-hit" x="245" y="430" width="400" height="120"/>
      <rect x="255" y="440" width="380" height="100" rx="12" fill="#F8FAFC" ${S}/>
      <g fill="#CBD5E1">${keys}<rect x="296" y="514" width="44" height="16" rx="3"/><rect x="350" y="514" width="190" height="16" rx="4"/><rect x="550" y="514" width="44" height="16" rx="3"/></g>
      ${flash}
    </g>`;

  const mouseBody = `<g class="tha-mouse-body"><ellipse cx="720" cy="500" rx="32" ry="46" fill="#F8FAFC" ${S}/>
      <path d="M689 490 q31 -13 62 0 M720 455 v34" fill="none" stroke="${OUT}" stroke-width="2.5"/><rect x="715" y="464" width="10" height="18" rx="5" fill="#94A3B8"/></g>`;
  const cableOn = `<path class="tha-cable-on" d="M720 455 q-4 -22 14 -36" fill="none" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>`;
  const mouse = lab
    ? `<g data-spot="mouse"><rect class="ths-hit" x="676" y="446" width="90" height="110"/>${cableOn}${mouseBody}</g>
       <g data-spot="port" class="tha-cable-off"><rect class="ths-hit" x="585" y="400" width="100" height="56"/>
         <path d="M720 455 q-14 -44 -52 -30 q-22 8 -44 2" fill="none" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>
         <rect x="600" y="418" width="26" height="16" rx="4" fill="#94A3B8" ${S}/></g>`
    : `<g data-spot="mouse"><rect class="ths-hit" x="670" y="425" width="100" height="130"/>${cableOn}${mouseBody}</g>`;

  const speaker = `<g data-spot="speaker"><rect class="ths-hit" x="155" y="180" width="100" height="170"/>
      <rect x="165" y="190" width="80" height="150" rx="12" fill="#64748B" ${S}/><circle cx="205" cy="230" r="15" fill="#1E293B"/><circle cx="205" cy="290" r="26" fill="#1E293B"/><circle cx="205" cy="290" r="10" fill="#64748B"/></g>`;
  const printer = `<g data-spot="printer"><rect class="ths-hit" x="30" y="362" width="200" height="${net ? 130 : 140}"/>
      <rect x="72" y="368" width="116" height="44" rx="4" fill="#fff" ${S}/><rect x="40" y="400" width="180" height="84" rx="12" fill="#CBD5E1" ${S}/>
      <rect x="62" y="450" width="136" height="12" rx="6" fill="#475569"/><circle cx="198" cy="420" r="5" fill="#22C55E"/></g>`;
  const scanner = `<g data-spot="scanner"><rect class="ths-hit" x="20" y="498" width="210" height="90"/>
      <path d="M30 532 l16 -26 h158 l16 26 z" fill="#94A3B8" ${S}/><rect x="30" y="532" width="190" height="42" rx="8" fill="#E2E8F0" ${S}/><rect x="46" y="546" width="110" height="8" rx="4" fill="#38BDF8"/></g>`;
  const router = `<g data-spot="router"><rect class="ths-hit" x="40" y="34" width="210" height="140"/>
      <rect x="44" y="150" width="200" height="10" rx="5" fill="#C9A27A"/>
      <path d="M94 110 v-46 M194 110 v-46" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>
      <rect x="72" y="106" width="144" height="44" rx="10" fill="#fff" ${S}/>
      <circle cx="94" cy="128" r="5" fill="#22C55E"/><circle cx="112" cy="128" r="5" fill="#22C55E"/><circle cx="130" cy="128" r="5" fill="#FBBF24"/>
      <text x="186" y="137" font-size="22" text-anchor="middle">🌐</text>
      <g class="tha-waves" fill="none" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round"><path d="M128 84 q16 -18 32 0"/><path d="M114 70 q30 -34 60 0"/><path d="M100 56 q44 -50 88 0"/></g>
    </g>`;
  const teacher = `<g data-spot="teacher"><rect class="ths-hit" x="40" y="250" width="180" height="330"/>
      ${kid(128, 552, { s: 1.45, shirt: '#F472B6', hair: '#3B2A1A', pants: '#334155', girl: true })}</g>
    <g class="tha-live tha-teach-say"><rect x="24" y="196" width="250" height="52" rx="18" fill="#fff" stroke="#94A3B8" stroke-width="2"/><text x="149" y="231" font-size="23" text-anchor="middle" fill="#1E293B">Để cô cắm giúp em!</text></g>`;
  const other = `<rect x="806" y="432" width="5" height="200" fill="#C9A27A"/>
    <g data-spot="other"><rect class="ths-hit" x="816" y="440" width="84" height="130"/>
      <path d="M858 462 q4 -26 60 -30" fill="none" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="858" cy="506" rx="28" ry="42" fill="#DBEAFE" ${S}/><path d="M831 496 q27 -12 54 0 M858 464 v32" fill="none" stroke="${OUT}" stroke-width="2.5"/></g>`;

  const inner = `${backdrop('#EAF2FB', '#E7C9A0', 350, '#C9A27A')}
    ${net ? router : ''}${extra || net ? speaker + printer : ''}${net ? scanner : ''}${lab ? teacher + other : ''}
    ${monitor}${tower}${keyboard}${mouse}`;

  const why = 'Em nên nhờ ai giúp?';
  const spots = {
    monitor: { name: 'Màn hình', tag: [455, 40], hint: lab ? `Không có chuột thì khó điều khiển máy tính. ${why}` : 'Đây là màn hình: nơi hiện chữ và hình ảnh, là kết quả làm việc của máy tính.', good: 'Đúng rồi, đây là màn hình.' },
    tower: { name: 'Thân máy', tag: [755, 122], hint: lab ? `Thân máy có nhiều cổng cắm. Em không tự ý cắm dây. ${why}` : 'Đây là thân máy: chứa bộ xử lí, điều khiển mọi hoạt động của máy tính.', good: 'Đúng rồi, đây là thân máy.' },
    keyboard: { name: 'Bàn phím', tag: [445, 572], hint: lab ? `Không có chuột thì khó điều khiển máy tính. ${why}` : 'Đây là bàn phím: dùng để gõ chữ, gõ số vào máy tính.', good: 'Đúng rồi, đây là bàn phím.' },
    mouse: { name: 'Chuột', tag: [720, 578], hint: lab ? `Chuột chưa cắm dây nên chưa dùng được. ${why}` : 'Đây là chuột: dùng để điều khiển máy tính.', good: 'Đúng rồi, đây là chuột.' },
  };
  if (extra || net) {
    spots.speaker = { name: 'Loa', tag: [205, 160], hint: net ? 'Loa chỉ phát ra âm thanh, không nối máy tính với Internet.' : 'Loa phát ra âm thanh. Loa là thiết bị gắn thêm, không phải bộ phận chính.' };
    spots.printer = { name: 'Máy in', tag: net ? [130, 345] : [130, 516], hint: net ? 'Máy in chỉ in ra giấy, không nối máy tính với Internet.' : 'Máy in dùng để in ra giấy. Máy in là thiết bị gắn thêm, không phải bộ phận chính.' };
  }
  if (net) {
    spots.scanner = { name: 'Máy quét', tag: [330, 590], hint: 'Máy quét chụp tờ giấy đưa vào máy tính, không nối máy tính với Internet.' };
    spots.router = { name: 'Kết nối Internet', tag: [150, 22], good: 'Bộ phát Wi-Fi nối máy tính với Internet.' };
    for (const k of ['monitor', 'tower', 'keyboard', 'mouse']) spots[k].hint = `Đây là ${spots[k].name.toLowerCase()}, bộ phận của máy tính. Thứ nào nối máy tính với Internet?`;
  }
  if (lab) {
    spots.teacher = { name: 'Báo thầy cô giáo', tag: [150, 578] };
    spots.port = { name: 'Tự cắm dây', tag: [640, 384], hint: 'Tự ý cắm dây có thể cắm sai chỗ, làm hỏng máy và không an toàn về điện.' };
    spots.other = { name: 'Chuột máy bên cạnh', tag: [740, 584], hint: 'Rút dây chuột của máy khác thì bạn bên cạnh không dùng được, lại dễ làm hỏng máy.' };
    spots.mouse.tag = [720, 430];
  }
  return { inner, spots, vb: '0 0 900 600' };
}

export const DESK_CSS = `
  .tha-live { opacity: 0; transition: opacity .35s; pointer-events: none; }
  .tha-kf { fill: #F59E0B; opacity: 0; }
  .tha-waves path { opacity: 0.25; }
  /* chạm đúng: bộ phận sáng viền, các bộ phận khác mờ đi */
  .ths-svg.is-focus [data-spot]:not(.is-on) { opacity: 0.3; transition: opacity .4s; }
  .ths-svg [data-spot].is-on { filter: drop-shadow(0 0 5px #FACC15) drop-shadow(0 0 12px #FDE047); }
  /* màn hình đang làm việc: bức tranh được vẽ dần */
  .is-live-monitor .tha-live-monitor, .is-live-keyboard .tha-live-keyboard { opacity: 1; }
  .is-live-monitor .tha-ptr, .is-live-keyboard .tha-ptr { opacity: 0; }
  .tha-draw { stroke-dasharray: 1; stroke-dashoffset: 1; }
  .is-live-monitor .tha-draw { animation: thaDraw 1.5s .4s ease forwards; }
  .is-live-monitor .tha-d2 { animation-delay: 1.8s; animation-duration: .8s; }
  .tha-pop { transform-box: fill-box; transform-origin: center; scale: 0; }
  .is-live-monitor .tha-pop { animation: thaPop .5s 2.6s cubic-bezier(.2,1.5,.4,1) forwards; }
  @keyframes thaDraw { to { stroke-dashoffset: 0; } }
  @keyframes thaPop { to { scale: 1; } }
  /* bàn phím: phím nháy sáng, chữ hiện dần trên màn hình */
  .tha-ch { fill-opacity: 0; }
  .is-live-keyboard .tha-ch { animation: thaCh .1s forwards; }
  .is-live-keyboard .tha-kf { animation: thaKey .34s both; }
  @keyframes thaCh { to { fill-opacity: 1; } }
  @keyframes thaKey { 0%, 100% { opacity: 0; } 30%, 70% { opacity: 1; } }
  /* chuột: đẩy chuột, con trỏ trên màn hình đi theo tới biểu tượng */
  .is-live-mouse .tha-mouse-body { animation: thaMouse 3s ease-in-out infinite; }
  .is-live-mouse .tha-ptr { animation: thaPtr 3s ease-in-out infinite; }
  .is-live-mouse .tha-ico { animation: thaIco 3s ease-in-out infinite; }
  @keyframes thaMouse { 0%, 15% { translate: 0 0; } 45%, 70% { translate: -26px -15px; } 100% { translate: 0 0; } }
  @keyframes thaPtr { 0%, 15% { translate: 0 0; } 45%, 70% { translate: -145px -74px; } 100% { translate: 0 0; } }
  @keyframes thaIco { 0%, 48% { stroke: none; } 52%, 70% { stroke: #fff; stroke-width: 5px; } 74%, 100% { stroke: none; } }
  .is-live-tower .tha-led { animation: thaLed .5s steps(2) infinite; }
  @keyframes thaLed { 50% { opacity: 0.2; } }
  /* câu 26: có kết nối Internet thì sóng Wi-Fi chạy, trang web hiện lên */
  .tha-desk.is-found .tha-waves path { animation: thaWave 1.2s ease-in-out infinite; }
  .tha-desk.is-found .tha-waves path:nth-child(2) { animation-delay: .2s; }
  .tha-desk.is-found .tha-waves path:nth-child(3) { animation-delay: .4s; }
  @keyframes thaWave { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
  .tha-desk.tha-net.is-done .tha-live-web { opacity: 1; }
  /* câu 12: cô cắm dây, chuột dùng được */
  .tha-cable-off { transition: opacity .4s; }
  .tha-lab .tha-cable-on { opacity: 0; transition: opacity .4s .3s; }
  .tha-lab.is-found .tha-teach-say { opacity: 1; }
  .tha-lab.is-done .tha-cable-on { opacity: 1; }
  .tha-lab.is-done .tha-cable-off { opacity: 0; pointer-events: none; }
  .tha-lab.is-done .tha-mouse-body { animation: thaMouse 3s .6s ease-in-out infinite; }
  .tha-lab.is-done .tha-ptr { animation: thaPtr 3s .6s ease-in-out infinite; }
  .tha-port { animation: thaPort 1.2s ease-in-out infinite; }
  @keyframes thaPort { 50% { fill: #F59E0B; } }
`;
