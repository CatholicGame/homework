/**
 * Hình tự vẽ cho ⚙️ Ôn tập Công nghệ 3 (vẽ lại theo nội dung đề cương, không dùng ảnh gốc).
 * FAN_BOX / LAMP_BOX: viewBox của quạt và đèn học, các chấm bộ phận (data) tính theo hệ toạ độ này.
 */

const INK = '#3F3A40';
const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

export const FAN_BOX = [370, 380];
export const LAMP_BOX = [300, 300];

function fanBody({ hiCage = false } = {}) {
  const cx = 140, cy = 120, r = 95;
  const spokes = Array.from({ length: 16 }, (_, k) => {
    const t = (k * Math.PI) / 8;
    return `<line x1="${cx + 20 * Math.cos(t)}" y1="${cy + 20 * Math.sin(t)}" x2="${cx + r * Math.cos(t)}" y2="${cy + r * Math.sin(t)}" stroke="#64748B" stroke-width="1.6"/>`;
  }).join('');
  const blades = [-90, 30, 150].map(d => `<ellipse cx="${cx}" cy="${cy - 46}" rx="22" ry="40" transform="rotate(${d + 90} ${cx} ${cy})" fill="#7DD3FC" ${S}/>`).join('');
  return `
    <ellipse cx="220" cy="336" rx="118" ry="30" fill="#60A5FA" ${S}/>
    <ellipse cx="220" cy="326" rx="108" ry="22" fill="#BFDBFE" stroke="none"/>
    <rect x="160" y="316" width="44" height="16" rx="5" fill="#334155" ${S}/>
    <circle cx="170" cy="324" r="3" fill="#FDE047"/><circle cx="182" cy="324" r="3" fill="#FDE047"/><circle cx="194" cy="324" r="3" fill="#86EFAC"/>
    <path d="M330 334 C 352 334, 356 350, 340 356 C 326 362, 330 372, 346 372" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="342" y="362" width="16" height="12" rx="2" fill="#1E293B" ${S}/><line x1="346" y1="374" x2="346" y2="380" ${S}/><line x1="354" y1="374" x2="354" y2="380" ${S}/>
    <rect x="239" y="140" width="24" height="186" rx="8" fill="#FDE68A" ${S}/>
    <rect x="232" y="196" width="38" height="12" rx="4" fill="#64748B" ${S}/>
    <rect x="214" y="86" width="74" height="66" rx="28" fill="#60A5FA" ${S}/>
    <rect x="264" y="62" width="11" height="28" rx="4" fill="#E2E8F0" ${S}/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${hiCage ? '#FEF3C7' : '#F0F9FF'}" stroke="none"/>
    ${blades}
    <circle cx="${cx}" cy="${cy}" r="18" fill="#3B82F6" ${S}/>
    ${spokes}
    <circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="#64748B" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${hiCage ? '#F59E0B' : INK}" stroke-width="${hiCage ? 7 : 4}"/>`;
}

function lampBody() {
  return `
    <path d="M70 272 C 40 274, 30 286, 16 290" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="4" y="284" width="14" height="11" rx="2" fill="#1E293B" ${S}/>
    <ellipse cx="130" cy="276" rx="78" ry="18" fill="#F97316" ${S}/>
    <ellipse cx="130" cy="270" rx="70" ry="12" fill="#FDBA74" stroke="none"/>
    <rect x="176" y="258" width="26" height="14" rx="5" fill="#FFF" ${S}/><circle cx="189" cy="265" r="3.5" fill="#22C55E"/>
    <path d="M112 266 L 112 150 L 200 78" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M112 266 L 112 150 L 200 78" fill="none" stroke="#FB923C" stroke-width="7" stroke-linecap="round"/>
    <circle cx="112" cy="150" r="9" fill="#FED7AA" ${S}/>
    <path d="M168 142 L 262 142 L 240 96 L 196 70 Z" fill="#FEF9C3" opacity=".75"/>
    <path d="M170 110 L 196 62 L 252 92 L 250 118 Z" fill="#F97316" ${S}/>
    <ellipse cx="215" cy="118" rx="16" ry="12" fill="#FEF08A" ${S}/>`;
}

function dot(x, y, cls = '') {
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="7" fill="#EF4444" stroke="#fff" stroke-width="3"/>`;
}

const fridge = `<svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="10" width="140" height="222" rx="12" fill="#CBD5E1" ${S}/>
  <rect x="48" y="18" width="124" height="88" rx="6" fill="#E0F2FE" ${S}/>
  <rect x="48" y="114" width="124" height="110" rx="6" fill="#EFF6FF" ${S}/>
  <line x1="52" y1="62" x2="168" y2="62" stroke="#94A3B8" stroke-width="3"/>
  <line x1="52" y1="168" x2="168" y2="168" stroke="#94A3B8" stroke-width="3"/>
  <circle cx="76" cy="48" r="11" fill="#EF4444" ${S}/><rect x="96" y="36" width="20" height="24" rx="4" fill="#FDE68A" ${S}/><rect x="128" y="30" width="16" height="30" rx="5" fill="#93C5FD" ${S}/>
  <ellipse cx="80" cy="96" rx="18" ry="8" fill="#F8FAFC" ${S}/><rect x="120" y="80" width="34" height="20" rx="4" fill="#FCA5A5" ${S}/>
  <circle cx="72" cy="152" r="12" fill="#22C55E" ${S}/><circle cx="96" cy="154" r="10" fill="#F97316" ${S}/><path d="M122 160 C 128 138, 156 138, 160 160 Z" fill="#84CC16" ${S}/>
  <rect x="64" y="186" width="40" height="30" rx="6" fill="#FDE68A" ${S}/><rect x="114" y="190" width="44" height="26" rx="6" fill="#BAE6FD" ${S}/>
  <path d="M20 40 L 30 34 M14 66 L 28 66 M20 92 L 30 98" ${S} stroke="#38BDF8" fill="none"/>
  <text x="18" y="132" font-size="20" fill="#38BDF8" font-weight="800">❄</text>
  <text x="186" y="80" font-size="20" fill="#38BDF8" font-weight="800">❄</text>
</svg>`;

const sign = (inner) => `<svg viewBox="0 0 140 128" xmlns="http://www.w3.org/2000/svg">
  <path d="M70 8 L 134 120 L 6 120 Z" fill="#FACC15" stroke="#1E1B1B" stroke-width="9" stroke-linejoin="round"/>${inner}</svg>`;
const signVolt = sign('<path d="M78 40 L 56 80 L 72 80 L 62 108 L 90 70 L 74 70 L 86 40 Z" fill="#1E1B1B"/>');
const signHand = sign(`<path d="M46 74 L 72 74 L 80 66 L 92 66 L 92 98 L 60 98 Q 46 98 46 86 Z" fill="#1E1B1B"/>
  <rect x="80" y="58" width="8" height="48" fill="#FACC15" stroke="#1E1B1B" stroke-width="3"/><rect x="66" y="44" width="6" height="66" fill="#1E1B1B"/>`);
const signGas = sign(`<rect x="52" y="54" width="36" height="52" rx="10" fill="#1E1B1B"/><rect x="62" y="44" width="16" height="12" rx="3" fill="#1E1B1B"/>
  <text x="70" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#FACC15" font-family="Arial, sans-serif">GAS</text>`);

const fanHand = `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
  <rect x="78" y="118" width="44" height="112" rx="16" fill="#FDA4AF" ${S}/>
  <rect x="92" y="132" width="16" height="8" rx="4" fill="#FFF1F2" ${S}/>
  <circle cx="100" cy="74" r="62" fill="#FECDD3" ${S}/>
  ${Array.from({ length: 10 }, (_, k) => `<path d="M100 74 Q ${100 + 46 * Math.cos(k * 0.628)} ${74 + 46 * Math.sin(k * 0.628)} ${100 + 52 * Math.cos(k * 0.628 + 0.4)} ${74 + 52 * Math.sin(k * 0.628 + 0.4)}" fill="none" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>`).join('')}
  <circle cx="100" cy="74" r="20" fill="#1E293B" ${S}/><text x="100" y="79" text-anchor="middle" font-size="12" fill="#fff" font-family="Arial">100%</text>
</svg>`;

const fanCeiling = `<svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="260" height="14" fill="#E2E8F0"/>
  <rect x="124" y="12" width="12" height="44" fill="#EAB308" ${S}/>
  <path d="M130 64 L 18 54 L 22 70 Z M130 64 L 242 54 L 238 70 Z M130 64 L 70 102 L 84 110 Z M130 64 L 190 102 L 176 110 Z" fill="#92400E" ${S}/>
  <ellipse cx="130" cy="66" rx="26" ry="14" fill="#FACC15" ${S}/>
  <path d="M110 76 Q 130 132 150 76" fill="#FDE047" ${S}/>
  ${[86, 108, 130, 152, 174].map((x, k) => `<line x1="130" y1="96" x2="${x}" y2="${132 + (k % 2) * 14}" stroke="#CA8A04" stroke-width="3"/>
    <path d="M${x - 9} ${136 + (k % 2) * 14} L ${x + 9} ${136 + (k % 2) * 14} L ${x + 6} ${156 + (k % 2) * 14} L ${x - 6} ${156 + (k % 2) * 14} Z" fill="#E0F2FE" ${S}/>`).join('')}
</svg>`;

const fanStand = `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="240" rx="58" ry="14" fill="#F1F5F9" ${S}/>
  <rect x="92" y="110" width="16" height="128" rx="7" fill="#FFF" ${S}/>
  <circle cx="100" cy="72" r="58" fill="#F8FAFC" ${S}/>
  <circle cx="100" cy="72" r="44" fill="none" stroke="#94A3B8" stroke-width="2"/>
  ${Array.from({ length: 7 }, (_, k) => `<path d="M100 72 Q ${100 + 30 * Math.cos(k * 0.9)} ${72 + 30 * Math.sin(k * 0.9)} ${100 + 40 * Math.cos(k * 0.9 + 0.5)} ${72 + 40 * Math.sin(k * 0.9 + 0.5)}" fill="none" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>`).join('')}
  <circle cx="100" cy="72" r="12" fill="#E2E8F0" ${S}/>
  <rect x="88" y="228" width="24" height="6" rx="3" fill="#334155"/>
</svg>`;

const tvSeat = `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="150" width="320" height="20" fill="#FDE68A"/>
  <rect x="236" y="104" width="70" height="46" fill="#B45309" ${S}/>
  <rect x="222" y="40" width="96" height="62" rx="6" fill="#1E293B" ${S}/><rect x="230" y="47" width="80" height="48" fill="#7DD3FC"/>
  <circle cx="252" cy="66" r="8" fill="#FDE047"/><path d="M234 92 L 258 72 L 276 88 L 290 78 L 308 92 Z" fill="#22C55E"/>
  <rect x="32" y="110" width="44" height="8" fill="#F97316" ${S}/><line x1="38" y1="118" x2="38" y2="150" ${S}/><line x1="72" y1="118" x2="72" y2="150" ${S}/>
  <rect x="30" y="70" width="8" height="48" fill="#F97316" ${S}/>
  <circle cx="58" cy="66" r="14" fill="#FCD9B6" ${S}/><path d="M44 62 Q 58 44 72 62" fill="#4B2E2A" ${S}/>
  <rect x="48" y="80" width="22" height="32" rx="8" fill="#3B82F6" ${S}/>
  <path d="M72 70 L 228 70" stroke="#16A34A" stroke-width="3" stroke-dasharray="7 6"/>
  <path d="M84 136 L 214 136" stroke="#DC2626" stroke-width="3" marker-end="url(#ar)" marker-start="url(#ar)"/>
  <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L 10 5 L 0 10 Z" fill="#DC2626"/></marker></defs>
  <text x="150" y="130" text-anchor="middle" font-size="14" font-weight="800" fill="#DC2626" font-family="Quicksand, sans-serif">khoảng cách vừa phải</text>
  <text x="150" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#16A34A" font-family="Quicksand, sans-serif">ngang tầm mắt</text>
</svg>`;

const tower = (x) => `<path d="M${x - 22} 150 L ${x} 40 L ${x + 22} 150 M${x - 15} 112 L ${x + 15} 112 M${x - 9} 80 L ${x + 9} 80" fill="none" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="${x}" cy="36" r="6" fill="#FDE047" ${S}/>`;
const waves = (x) => [0, 1, 2].map(k => `<path d="M${x + k * 18} ${70 - k * 10} q 14 24 0 48" fill="none" stroke="#8B5CF6" stroke-width="4" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
const station = (label) => `<rect x="8" y="96" width="74" height="56" rx="4" fill="#FDE68A" ${S}/><rect x="18" y="108" width="16" height="14" fill="#BAE6FD" ${S}/><rect x="54" y="108" width="16" height="14" fill="#BAE6FD" ${S}/>
  <rect x="36" y="128" width="16" height="24" fill="#B45309" ${S}/><text x="45" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" font-family="Quicksand, sans-serif">${label}</text>`;
const radio = `<rect x="222" y="86" width="110" height="64" rx="12" fill="#A78BFA" ${S}/><line x1="300" y1="86" x2="324" y2="42" ${S}/><circle cx="324" cy="42" r="4" fill="${INK}"/>
  <circle cx="252" cy="118" r="20" fill="#EDE9FE" ${S}/>${[0, 1, 2].map(k => `<line x1="284" y1="${104 + k * 10}" x2="318" y2="${104 + k * 10}" stroke="${INK}" stroke-width="3"/>`).join('')}
  <text x="277" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" font-family="Quicksand, sans-serif">Máy thu thanh</text>`;
const tv = `<rect x="222" y="78" width="110" height="70" rx="8" fill="#1E293B" ${S}/><rect x="230" y="85" width="94" height="56" fill="#7DD3FC"/>
  <circle cx="254" cy="104" r="8" fill="#FDE047"/><path d="M232 138 L 262 112 L 284 132 L 300 120 L 322 138 Z" fill="#22C55E"/>
  <line x1="262" y1="78" x2="248" y2="56" ${S}/><line x1="290" y1="78" x2="304" y2="56" ${S}/>
  <text x="277" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" font-family="Quicksand, sans-serif">Máy thu hình (ti vi)</text>`;
const broadcastRadio = `<svg viewBox="0 0 340 176" xmlns="http://www.w3.org/2000/svg">${station('Đài phát thanh')}${tower(110)}${waves(140)}${radio}</svg>`;
const broadcastTv = `<svg viewBox="0 0 340 176" xmlns="http://www.w3.org/2000/svg">${station('Đài truyền hình')}${tower(110)}${waves(140)}${tv}</svg>`;

const PICS = {
  fan: `<svg viewBox="0 0 ${FAN_BOX.join(' ')}" xmlns="http://www.w3.org/2000/svg">${fanBody()}</svg>`,
  fanCage: `<svg viewBox="0 0 ${FAN_BOX.join(' ')}" xmlns="http://www.w3.org/2000/svg">${fanBody({ hiCage: true })}</svg>`,
  lamp: `<svg viewBox="0 0 ${LAMP_BOX.join(' ')}" xmlns="http://www.w3.org/2000/svg">${lampBody()}</svg>`,
  fridge, signVolt, signHand, signGas, fanHand, fanCeiling, fanStand, tvSeat, broadcastRadio, broadcastTv,
  signs: `<div class="cn3-row3">${[signVolt, signHand, signGas].map((s, k) => `<figure>${s}<figcaption>${['Có điện', 'Kẹp tay', 'Bình khí ga'][k]}</figcaption></figure>`).join('')}</div>`,
};

export function cnPic(name) { return PICS[name] || ''; }
export { dot };
