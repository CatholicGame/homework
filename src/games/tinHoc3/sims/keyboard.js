/**
 * Bàn phím (Câu 17, 18, 19, 20, 22): bàn phím 5 hàng vẽ to, phím F và J có gờ nổi.
 *  bumps   — chạm đủ hai phím có gai F, J.
 *  longest — chạm phím dài nhất (phím cách).
 *  row     — chạm vào hàng phím cơ sở (cả hàng sáng lên, tên hàng hiện bên trái). mark: F, J nhấp nháy để gợi ý;
 *            fingers: xong thì tám ngón tay đặt vào A S D F, J K L ; và hai ngón cái lên phím cách.
 *  thumbs  — chạm phím cách, rồi các ngón tay đặt lên bàn phím.
 * Chạm sai: hiện tên phím / tên hàng vừa chạm, thầy nói vì sao chưa đúng.
 */

import { svg, sfx, sleep, bad, OUT } from './kit.js';

const U = 52, GAP = 5, X0 = 62, Y0 = 70, RH = 60;
const ROWS = [
  { name: 'Hàng phím số', keys: [['`'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ['-'], ['='], ['Backspace', 2]] },
  { name: 'Hàng phím trên', keys: [['Tab', 1.5], ['Q'], ['W'], ['E'], ['R'], ['T'], ['Y'], ['U'], ['I'], ['O'], ['P'], ['['], [']'], ['\\', 1.5]] },
  { name: 'Hàng phím cơ sở', keys: [['Caps Lock', 1.75], ['A'], ['S'], ['D'], ['F'], ['G'], ['H'], ['J'], ['K'], ['L'], [';'], ["'"], ['Enter', 2.25]] },
  { name: 'Hàng phím dưới', keys: [['Shift', 2.25], ['Z'], ['X'], ['C'], ['V'], ['B'], ['N'], ['M'], [','], ['.'], ['/'], ['Shift', 2.75]] },
  { name: 'Hàng phím cách', keys: [['Ctrl', 1.5], ['⊞', 1.25], ['Alt', 1.25], ['Phím cách', 6.25], ['Alt', 1.25], ['⊞', 1.25], ['Ctrl', 2.25]] },
];
const HOME = 2;
const NAMES = { Backspace: 'phím xoá Backspace', Enter: 'phím Enter', Shift: 'phím Shift', Ctrl: 'phím Ctrl', Alt: 'phím Alt', Tab: 'phím Tab', 'Caps Lock': 'phím Caps Lock', '⊞': 'phím Windows', 'Phím cách': 'phím cách' };
const keyName = (k) => NAMES[k] || `phím ${k}`;
const FINGERS = { A: '#F472B6', S: '#A78BFA', D: '#60A5FA', F: '#34D399', J: '#34D399', K: '#60A5FA', L: '#A78BFA', ';': '#F472B6' };

function layout() {
  const keys = [];
  ROWS.forEach((r, ri) => {
    let x = X0;
    r.keys.forEach(([label, w = 1], ki) => {
      const width = w * U + (w - 1) * GAP;
      keys.push({ id: `${ri}-${ki}`, ri, label, x, y: Y0 + ri * RH, w: width, h: RH - GAP });
      x += width + GAP;
    });
  });
  return keys;
}

export function keyboard(host, cfg, ctx) {
  const mode = cfg.mode;
  const keys = layout();
  const W = Math.max(...keys.map(k => k.x + k.w)) + 18;
  const space = keys.find(k => k.label === 'Phím cách');
  const keyEl = (k) => `<g class="tsk-key${k.label.length > 2 ? ' is-word' : ''}" data-key="${k.id}" data-row="${k.ri}">
      <rect x="${k.x}" y="${k.y}" width="${k.w}" height="${k.h}" rx="9"/>
      <text x="${k.x + (k.label.length > 2 ? 10 : k.w / 2)}" y="${k.y + (k.label.length > 2 ? k.h - 14 : k.h / 2 + 9)}" text-anchor="${k.label.length > 2 ? 'start' : 'middle'}" font-size="${k.label.length > 2 ? 17 : 25}">${k.label}</text>
      ${k.label === 'F' || k.label === 'J' ? `<rect class="tsk-bump" x="${k.x + k.w / 2 - 11}" y="${k.y + k.h - 13}" width="22" height="5" rx="2.5"/>` : ''}</g>`;
  const rowTag = (ri) => `<g class="ths-tag" data-rowtag="${ri}" transform="translate(${X0 - 10} ${Y0 + ri * RH + RH / 2 - 3})"><rect x="-200" y="-21" width="196" height="40" rx="20"/><text x="-102" y="8" font-size="21" text-anchor="middle">${ROWS[ri].name}</text></g>`;
  const fingers = keys.filter(k => FINGERS[k.label] && k.ri === HOME).map(k => `<circle cx="${k.x + k.w / 2}" cy="${k.y + k.h / 2 - 4}" r="17" fill="${FINGERS[k.label]}" stroke="#fff" stroke-width="3"/>`).join('')
    + `<ellipse cx="${space.x + space.w * 0.38}" cy="${space.y + space.h / 2}" rx="28" ry="17" fill="#FB923C" stroke="#fff" stroke-width="3"/><ellipse cx="${space.x + space.w * 0.62}" cy="${space.y + space.h / 2}" rx="28" ry="17" fill="#FB923C" stroke="#fff" stroke-width="3"/>`;
  const inner = `<rect x="-3000" y="-3000" width="6900" height="6000" fill="#EAF2FB"/>
    <rect x="-3000" y="${Y0 + 5 * RH + 40}" width="6900" height="3000" fill="#D6B98C"/>
    <rect x="${X0 - 18}" y="${Y0 - 18}" width="${W - X0 + 18}" height="${5 * RH + 30}" rx="22" fill="#CBD5E1" stroke="${OUT}" stroke-width="4"/>
    ${keys.map(keyEl).join('')}
    <g class="tsk-fingers">${fingers}</g>
    <g class="tsk-tags">${ROWS.map((_, ri) => rowTag(ri)).join('')}
      <g class="ths-tag tsk-ktag" transform="translate(${(X0 + W) / 2} ${Y0 - 40})"><rect x="-150" y="-22" width="300" height="42" rx="21"/><text y="8" font-size="23" text-anchor="middle"></text></g></g>`;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: mode === 'row' ? `-150 6 ${W + 170} ${Y0 + 5 * RH + 30}` : `${X0 - 30} 6 ${W - X0 + 50} ${Y0 + 5 * RH + 30}`, cls: `tsk tsk-${mode}${cfg.mark ? ' tsk-mark' : ''}` })}</div>`;
  const root = host.querySelector('svg');
  const kTag = root.querySelector('.tsk-ktag');
  const found = new Set();
  let busy = false, done;

  const peekKey = (k, good) => {
    kTag.querySelector('text').textContent = keyName(k.label)[0].toUpperCase() + keyName(k.label).slice(1);
    const w = kTag.querySelector('text').textContent.length * 13 + 40;
    kTag.querySelector('rect').setAttribute('x', -w / 2); kTag.querySelector('rect').setAttribute('width', w);
    kTag.classList.remove('is-on', 'is-peek');
    kTag.classList.add(good ? 'is-on' : 'is-peek');
    clearTimeout(kTag._t);
    if (!good) kTag._t = setTimeout(() => kTag.classList.remove('is-peek'), 2600);
  };
  const peekRow = (ri, good) => {
    const t = root.querySelector(`[data-rowtag="${ri}"]`);
    t.classList.add(good ? 'is-on' : 'is-peek');
    if (!good) { clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-peek'), 2600); }
  };
  const flash = (sel, cls) => root.querySelectorAll(sel).forEach(g => g.classList.add(cls));
  const finish = async (text, shown, ms = 2800) => { busy = true; sfx.ding(); ctx.say(text, shown); await sleep(ms); done(); };

  function tap(g) {
    const k = keys.find(x => x.id === g.dataset.key);
    if (mode === 'bumps') {
      if (k.label === 'F' || k.label === 'J') {
        if (found.has(k.label)) return;
        found.add(k.label);
        g.classList.add('is-on');
        peekKey(k, true);
        sfx.pop(found.size);
        if (found.size === 2) finish('Đúng rồi! F và J có gờ nổi: sờ là biết, đặt hai ngón trỏ mà không cần nhìn.', '<b>F và J</b> có gờ nổi để đặt hai ngón trỏ.');
        else ctx.say(`Phím ${k.label} có gờ nổi. Còn một phím nữa.`);
        return;
      }
      bad(g); peekKey(k); ctx.hint(`${keyName(k.label)[0].toUpperCase() + keyName(k.label).slice(1)} không có gờ nổi. Em nhìn kĩ phía dưới mỗi phím.`);
      return;
    }
    if (mode === 'longest' || mode === 'thumbs') {
      if (k === space) {
        g.classList.add('is-on');
        peekKey(k, true);
        if (mode === 'thumbs') { root.classList.add('is-fingers'); peekRow(HOME, true); finish('Hai ngón cái đặt trên phím cách. Tám ngón còn lại đặt trên hàng phím cơ sở.', 'Hai ngón cái đặt trên <b>phím cách</b>.'); }
        else finish('Phím cách dài nhất bàn phím. Gõ phím cách để có dấu cách giữa các chữ.', '<b>Phím cách</b> dài nhất bàn phím.');
        return;
      }
      bad(g); peekKey(k);
      ctx.hint(mode === 'longest' ? `Đó là ${keyName(k.label)}. Còn phím khác dài hơn, ở hàng dưới cùng.` : `Đó là ${keyName(k.label)}. Ngón cái đặt ở phím dài nằm ngay dưới các ngón tay.`);
      return;
    }
    // row
    if (k.ri === HOME) {
      flash(`[data-row="${HOME}"]`, 'is-on');
      peekRow(HOME, true);
      if (cfg.fingers) { root.classList.add('is-fingers'); finish('Hàng phím cơ sở là hàng chuẩn: ngón tay trái đặt ở A S D F, ngón tay phải ở J K L chấm phẩy.', '<b>Hàng phím cơ sở</b>: tay trái A S D F, tay phải J K L ;'); }
      else finish('F và J nằm trên hàng phím cơ sở, hàng có A S D F G H J K L.', 'F và J nằm trên <b>hàng phím cơ sở</b>.');
      return;
    }
    root.querySelectorAll(`[data-row="${k.ri}"]`).forEach(x => bad(x));
    peekRow(k.ri);
    ctx.hint(`Đó là ${ROWS[k.ri].name.toLowerCase()}. ${cfg.fingers ? 'Hàng em cần là hàng có hai phím có gai.' : 'Em tìm hai phím F và J.'}`);
  }

  root.addEventListener('click', (e) => {
    const g = e.target.closest('[data-key]');
    if (!g || busy || host.closest('.ths')?.classList.contains('is-idle')) return;
    tap(g);
  });

  return {
    start: () => new Promise((res) => { done = res; }),
    auto() {
      if (busy) return;
      let k;
      if (mode === 'bumps') k = keys.find(x => (x.label === 'F' || x.label === 'J') && !found.has(x.label));
      else if (mode === 'row') k = keys.find(x => x.label === 'G');
      else k = space;
      root.querySelector(`[data-key="${k.id}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    },
  };
}

export const KEYBOARD_CSS = `
  .tsk-key { cursor: pointer; }
  .tsk-key rect { fill: #fff; stroke: #94A3B8; stroke-width: 2.5; transition: fill .2s, stroke .2s; }
  .tsk-key text { fill: #1E293B; pointer-events: none; }
  .tsk-key.is-word text { fill: #475569; }
  .tsk-key .tsk-bump { fill: #475569; stroke: none; }
  .tsk-key.is-on rect:first-child { fill: #DCFCE7; stroke: #22C55E; stroke-width: 4; }
  .tsk-mark [data-key="2-4"] rect:first-child, .tsk-mark [data-key="2-7"] rect:first-child { fill: #FEF3C7; stroke: #F59E0B; stroke-width: 3.5; }
  .tsk-fingers { opacity: 0; pointer-events: none; transition: opacity .5s; }
  .tsk.is-fingers .tsk-fingers { opacity: 0.9; }
  .ths.is-idle .tsk-key { cursor: default; }
`;
