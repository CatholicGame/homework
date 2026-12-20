/**
 * Hình tự vẽ cho phần "Look at the pictures and write one word" của Đề cương Tiếng Anh 3 (vẽ lại theo nét riêng, không dùng
 * hình gốc của đề). Nét viền đậm INK, màu phẳng, cùng khung 160 × 120.
 */

const INK = '#3F3A40';
const S = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

const PICS = {
  ear: `<path d="M64 98c-6-6-4-18 2-26 5-7 3-14-1-22-6-14 2-34 20-36 18-2 30 12 28 30-1 12-8 18-14 24-5 5-6 12-9 20-4 10-18 16-26 10z" fill="#FFD6A8" ${S}/>
    <path d="M78 44c4-10 18-10 20 0 2 8-6 12-10 16" fill="none" ${S}/><path d="M86 62c-4 4-2 10 2 12" fill="none" ${S}/>`,
  pen: `<g transform="rotate(-40 80 60)"><rect x="34" y="48" width="86" height="24" rx="12" fill="#1E3A8A" ${S}/>
    <path d="M34 50 L12 60 L34 70 z" fill="#FDE68A" ${S}/><circle cx="16" cy="60" r="2.5" fill="${INK}"/>
    <rect x="60" y="48" width="10" height="24" fill="#FBBF24" ${S}/><path d="M96 48 h26" fill="none" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/></g>`,
  swimming: `<rect x="10" y="66" width="140" height="44" rx="8" fill="#60A5FA" ${S}/>
    <path d="M14 74 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="56" cy="58" r="14" fill="#FFD6A8" ${S}/><path d="M42 56 a14 14 0 0 1 28 -6 z" fill="#EF4444" ${S}/>
    <path d="M68 62 C86 52 96 26 118 22 C128 20 132 30 124 34 C110 40 100 56 94 68" fill="#FFD6A8" ${S}/>
    <path d="M50 62 q4 3 8 0" fill="none" ${S}/>`,
  badminton: `<g transform="rotate(-35 70 60)"><ellipse cx="70" cy="34" rx="22" ry="28" fill="#E0F2FE" ${S}/>
    <path d="M56 18 L84 50 M50 32 L76 60 M62 10 L90 40 M60 60 L88 24 M52 46 L78 14 M70 62 L92 36" stroke="#94A3B8" stroke-width="2"/>
    <ellipse cx="70" cy="34" rx="22" ry="28" fill="none" ${S}/><rect x="66" y="62" width="8" height="44" rx="4" fill="#2563EB" ${S}/>
    <rect x="65" y="88" width="10" height="20" rx="4" fill="${INK}"/></g>
    <path d="M118 44 L104 22 L132 26 z" fill="#fff" ${S}/><circle cx="122" cy="48" r="8" fill="#DC2626" ${S}/>`,
  eye: `<path d="M24 60 C50 22 110 22 136 60 C110 98 50 98 24 60 z" fill="#fff" ${S}/>
    <circle cx="80" cy="60" r="22" fill="#92400E" ${S}/><circle cx="80" cy="60" r="10" fill="${INK}"/><circle cx="73" cy="53" r="5" fill="#fff"/>
    <path d="M30 46 L22 38 M54 30 L50 20 M80 26 V15 M106 30 L110 20 M130 46 L138 38" ${S}/>`,
  pencil: `<g transform="rotate(-35 80 60)"><rect x="30" y="48" width="84" height="24" fill="#FBBF24" ${S}/>
    <path d="M30 48 L8 60 L30 72 z" fill="#F5D0A9" ${S}/><path d="M14 57 L8 60 L14 63 z" fill="${INK}"/>
    <rect x="114" y="48" width="12" height="24" fill="#CBD5E1" ${S}/><rect x="126" y="48" width="14" height="24" rx="6" fill="#F472B6" ${S}/>
    <path d="M30 60 H114" stroke="#F59E0B" stroke-width="3"/></g>`,
  singing: `<g transform="rotate(30 100 70)"><rect x="92" y="54" width="18" height="52" rx="8" fill="${INK}"/>
    <circle cx="101" cy="40" r="18" fill="#CBD5E1" ${S}/><path d="M86 34 h30 M84 44 h34" stroke="#94A3B8" stroke-width="3"/></g>
    <path d="M30 38 v34" ${S}/><ellipse cx="24" cy="74" rx="9" ry="7" fill="#3B82F6" ${S}/><path d="M30 38 l18 -6 v30" fill="none" ${S}/>
    <ellipse cx="42" cy="64" rx="9" ry="7" fill="#3B82F6" ${S}/><path d="M64 22 v26" ${S}/><ellipse cx="58" cy="50" rx="8" ry="6" fill="#3B82F6" ${S}/><path d="M64 22 l10 6" ${S}/>`,
  football: `<circle cx="80" cy="60" r="44" fill="#fff" ${S}/>
    <path d="M80 44 l15 11 -6 18 h-18 l-6 -18 z" fill="${INK}"/>
    <path d="M80 44 V20 M95 55 L120 46 M89 73 L104 94 M71 73 L56 94 M65 55 L40 46" stroke="${INK}" stroke-width="3"/>
    <path d="M70 18 l10 -2 10 2 -4 8 h-12 z M116 40 l6 6 2 12 -8 -2 -4 -10 z M44 40 l-6 6 -2 12 8 -2 4 -10 z M98 98 l10 -6 4 -8 -10 -2 -6 8 z M62 98 l-10 -6 -4 -8 10 -2 6 8 z" fill="${INK}"/>`,
  nose: `<path d="M80 14 C70 30 66 56 60 74 C48 78 44 92 52 98 C60 104 70 100 80 102 C90 100 100 104 108 98 C116 92 112 78 100 74 C94 56 90 30 80 14 z" fill="#FFD6A8" ${S}/>
    <path d="M60 92 q6 -4 12 0 M88 92 q6 -4 12 0" fill="none" ${S}/>`,
  ruler: `<g transform="rotate(-25 80 60)"><rect x="12" y="44" width="136" height="32" rx="5" fill="#FDE047" ${S}/>
    <path d="M26 44 v14 M40 44 v8 M54 44 v14 M68 44 v8 M82 44 v14 M96 44 v8 M110 44 v14 M124 44 v8 M138 44 v14" ${S}/></g>`,
  dancing: `<circle cx="78" cy="24" r="11" fill="#FFD6A8" ${S}/><path d="M68 18 q10 -14 22 -2 q4 10 -2 14" fill="#F59E0B" ${S}/>
    <path d="M78 35 L76 66" ${S}/><path d="M77 44 L46 34 M77 44 L104 30" ${S}/>
    <path d="M70 56 C56 74 50 90 46 98 C66 104 92 104 112 96 C104 84 96 70 84 56 z" fill="#EC4899" ${S}/>
    <path d="M72 100 L68 114 M88 100 L110 92" ${S}/>`,
  chess: `<circle cx="80" cy="30" r="15" fill="${INK}"/><path d="M68 46 h24 l-4 8 h-16 z" fill="${INK}"/>
    <path d="M72 54 C70 72 60 86 54 94 H106 C100 86 90 72 88 54 z" fill="${INK}"/><rect x="48" y="94" width="64" height="12" rx="5" fill="${INK}"/>
    <path d="M74 24 a8 8 0 0 1 10 -4" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>`,
  mouth: `<path d="M24 60 C40 38 64 38 80 46 C96 38 120 38 136 60 C116 90 44 90 24 60 z" fill="#F43F5E" ${S}/>
    <path d="M34 60 C60 66 100 66 126 60 C106 76 54 76 34 60 z" fill="#7F1D1D"/><path d="M38 60 C60 64 100 64 122 60" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  red: `<path d="M80 36 C64 24 34 28 34 60 C34 88 56 108 70 104 C76 102 84 102 90 104 C104 108 126 88 126 60 C126 28 96 24 80 36 z" fill="#DC2626" ${S}/>
    <path d="M80 36 C80 24 84 16 90 12" fill="none" stroke="#7C2D12" stroke-width="5" stroke-linecap="round"/>
    <path d="M86 24 C96 12 112 14 116 20 C106 28 94 28 86 24 z" fill="#22C55E" ${S}/><path d="M52 52 q4 -10 12 -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
  painting: `<path d="M80 16 C120 16 144 38 140 62 C136 86 112 98 92 96 C80 95 84 84 76 80 C66 76 58 90 44 84 C26 76 20 56 30 40 C40 24 60 16 80 16 z" fill="#E7B98F" ${S}/>
    <ellipse cx="62" cy="64" rx="9" ry="7" fill="#fff" ${S}/>
    <circle cx="56" cy="38" r="8" fill="#22C55E" ${S}/><circle cx="82" cy="32" r="8" fill="#2563EB" ${S}/><circle cx="108" cy="42" r="8" fill="#DC2626" ${S}/><circle cx="114" cy="68" r="8" fill="#FACC15" ${S}/>`,
  basketball: `<circle cx="80" cy="60" r="44" fill="#F97316" ${S}/>
    <path d="M80 16 V104 M36 60 H124 M50 28 C66 44 66 76 50 92 M110 28 C94 44 94 76 110 92" fill="none" ${S}/>`,
};

const BG = { ear: '#FFF1E6', pen: '#EFF6FF', swimming: '#E0F2FE', badminton: '#EFF6FF', eye: '#F1F5F9', pencil: '#FEFCE8', singing: '#F5F3FF', football: '#ECFDF5',
  nose: '#FFF1E6', ruler: '#FEFCE8', dancing: '#FDF2F8', chess: '#F5F5F4', mouth: '#FFF1F2', red: '#FEF2F2', painting: '#FFF7ED', basketball: '#FFF7ED' };

export function enPic(name) {
  if (!PICS[name]) return '';
  return `<svg viewBox="0 0 160 120" role="img" aria-label="Hình" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="156" height="116" rx="14" fill="${BG[name]}" stroke="#CBD5E1" stroke-width="2"/>${PICS[name]}</svg>`;
}
