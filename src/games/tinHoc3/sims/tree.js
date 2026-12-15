/**
 * Sơ đồ hình cây (Câu 47, 48, 49, 50): bên trái là tủ đồ ba ngăn, bên phải là sơ đồ hình cây của chính tủ đó
 * (gốc "Tủ đồ của em", ba nhánh là ba ngăn, dưới mỗi nhánh là đồ vật trong ngăn).
 *  grow   — chạm từng ngăn tủ: nhánh tương ứng mọc ra trên sơ đồ.
 *  label  — nhánh đang nhấp nháy chưa có tên: chạm tên đúng ở dưới để điền.
 *  parts  — chạm gốc, rồi chạm các nhánh: thấy một gốc chia ra nhiều nhánh.
 *  search — tìm một đồ vật: đi từ gốc → đúng nhánh → đồ vật, đường đi sáng lên.
 */

import { svg, backdrop, sfx, sleep, bad, OUT } from './kit.js';

const BX = [470, 655, 840], BY = 210, RY = 60, LY = 360;
const COLORS = ['#F97316', '#2563EB', '#16A34A'];

export function tree(host, cfg, ctx) {
  const T = cfg.tree, mode = cfg.mode;
  const leafX = (bi, li) => BX[bi] + (li - 1) * 58;
  const box = (x, y, w, h, text, cls, attr, fs = 22) => `<g class="${cls}" ${attr}><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14"/><text x="${x}" y="${y + fs * 0.36}" font-size="${fs}" text-anchor="middle">${text}</text></g>`;
  const cabinet = `<g class="tst-cab">
    <rect x="20" y="40" width="270" height="420" rx="12" fill="#D6A77A" stroke="${OUT}" stroke-width="4"/>
    ${T.branches.map((b, i) => `<g class="tst-shelf" data-shelf="${i}" style="--c:${COLORS[i]}">
      <rect class="tst-sh" x="36" y="${58 + i * 134}" width="238" height="120" rx="8"/>
      <rect x="36" y="${58 + i * 134}" width="238" height="26" rx="8" fill="${COLORS[i]}"/><text x="155" y="${77 + i * 134}" font-size="19" text-anchor="middle" fill="#fff">${b.name}</text>
      ${b.leaves.map(([em], j) => `<text x="${85 + j * 70}" y="${150 + i * 134}" font-size="46" text-anchor="middle">${em}</text>`).join('')}</g>`).join('')}
  </g>`;
  const lines = T.branches.map((b, i) => `<g class="tst-br" data-br="${i}" style="--c:${COLORS[i]}">
      <path class="tst-ln" d="M655 ${RY + 26} C655 ${RY + 80} ${BX[i]} ${BY - 70} ${BX[i]} ${BY - 26}"/>
      ${b.leaves.map((_, j) => `<path class="tst-ln tst-ll" data-ll="${i}-${j}" d="M${BX[i]} ${BY + 26} L${leafX(i, j)} ${LY - 36}"/>`).join('')}
      ${box(BX[i], BY, 150, 52, mode === 'label' ? '?' : b.name, 'tst-node tst-bn', `data-node="b${i}"`)}
      ${b.leaves.map(([em, nm], j) => `<g class="tst-node tst-leaf" data-node="l${i}-${j}"><rect x="${leafX(i, j) - 27}" y="${LY - 34}" width="54" height="68" rx="10"/><text x="${leafX(i, j)}" y="${LY + 10}" font-size="36" text-anchor="middle">${em}</text><text x="${leafX(i, j)}" y="${LY + 56}" font-size="14" text-anchor="middle" class="tst-lt">${nm}</text></g>`).join('')}
    </g>`).join('');
  const inner = `${backdrop('#F8FAFC', '#F8FAFC', 0)}${cabinet}
    <g class="tst-tree">${box(655, RY, 230, 52, T.root, 'tst-node tst-root', 'data-node="root"', 23)}${lines}</g>
    <g class="ths-tag tst-tg" data-tg="root" transform="translate(655 ${RY - 46})"><rect x="-38" y="-17" width="76" height="34" rx="17"/><text y="7" font-size="20" text-anchor="middle">Gốc</text></g>
    ${BX.map((x, i) => `<g class="ths-tag tst-tg" data-tg="b${i}" transform="translate(${x} ${BY - 46})"><rect x="-40" y="-17" width="80" height="34" rx="17"/><text y="7" font-size="20" text-anchor="middle">Nhánh</text></g>`).join('')}`;
  const chips = mode === 'label' ? [...T.branches.map(b => b.name), 'Bàn học'] : null;
  host.innerHTML = `<div class="ths-pic">${svg(inner, { vb: '10 0 920 470', cls: `tst tst-${mode}` })}</div>
    ${chips ? `<div class="ths-choose tst-chips">${chips.map((c, i) => `<button type="button" class="ths-cbtn" data-c="${i}">${c}</button>`).join('')}</div>` : ''}`;
  const root = host.querySelector('svg');
  const node = (id) => root.querySelector(`[data-node="${id}"]`);
  const brG = (i) => root.querySelector(`[data-br="${i}"]`);
  const tagOn = (id) => root.querySelector(`[data-tg="${id}"]`)?.classList.add('is-on');
  let busy = false, done, step = 0;
  const finish = async (text, shown, ms = 2800) => { busy = true; sfx.ding(); ctx.say(text, shown); await sleep(ms); done(); };
  const idle = () => host.closest('.ths')?.classList.contains('is-idle');

  if (mode === 'grow') root.classList.add('is-bare');
  const grown = new Set();
  function grow(i) {
    if (grown.has(i)) return;
    grown.add(i);
    brG(i).classList.add('is-grown');
    root.querySelector(`[data-shelf="${i}"]`).classList.add('is-on');
    sfx.pop(grown.size + 1);
    if (grown.size === 3) { tagOn('root'); [0, 1, 2].forEach(k => tagOn(`b${k}`)); finish('Xong sơ đồ hình cây: gốc là cả tủ, mỗi nhánh là một ngăn, dưới nhánh là đồ vật.', 'Sơ đồ hình cây: <b>gốc</b> là cả tủ, mỗi <b>nhánh</b> là một ngăn.'); }
    else ctx.say(`Nhánh ${T.branches[i].name} mọc ra. Còn ${3 - grown.size} ngăn nữa.`);
  }

  // label: điền tên nhánh đang nhấp nháy
  const blink = () => root.querySelectorAll('.tst-bn').forEach((g, i) => g.classList.toggle('is-blink', i === step));
  function label(b) {
    const name = chips[+b.dataset.c];
    if (name !== T.branches[step].name) {
      bad(b);
      const lv = T.branches[step].leaves.map(l => l[0]).join(' ');
      ctx.hint(`Nhánh này có ${lv}. Đó là ngăn nào của tủ?`);
      return;
    }
    const g = node(`b${step}`);
    g.querySelector('text').textContent = name;
    g.classList.remove('is-blink');
    g.classList.add('is-on');
    b.disabled = true; b.classList.add('is-ok');
    sfx.pop(step + 2);
    step++;
    if (step < 3) { blink(); return; }
    tagOn('root'); [0, 1, 2].forEach(k => tagOn(`b${k}`));
    finish('Đúng rồi! Với mỗi cách sắp xếp, em dùng một sơ đồ hình cây để biểu diễn.', 'Mỗi cách sắp xếp, em dùng một <b>sơ đồ hình cây</b> để biểu diễn.');
  }

  // parts: gốc rồi các nhánh
  const partsGot = new Set();
  function parts(id) {
    if (step === 0) {
      if (id !== 'root') { bad(node(id)); ctx.hint(id.startsWith('l') ? 'Đây là đồ vật ở cuối nhánh. Gốc ở trên cùng, nơi các nhánh tỏa ra.' : 'Đây là một nhánh. Gốc ở trên cùng, nơi các nhánh tỏa ra.'); return; }
      node('root').classList.add('is-on'); tagOn('root'); sfx.pop(1);
      step = 1;
      ctx.task('Giờ chạm vào các <b>NHÁNH</b> chia ra từ gốc');
      ctx.say('Đây là gốc. Giờ em chạm vào các nhánh chia ra từ gốc.');
      return;
    }
    if (!/^b\d$/.test(id)) { bad(node(id)); ctx.hint('Nhánh là ô nối thẳng với gốc, ở hàng giữa.'); return; }
    if (partsGot.has(id)) return;
    partsGot.add(id);
    node(id).classList.add('is-on'); tagOn(id); brG(+id[1]).classList.add('is-path'); sfx.pop(partsGot.size + 1);
    if (partsGot.size === 3) finish('Một gốc chia ra nhiều nhánh. Không có chuyện nhiều gốc chung một nhánh.', '<b>Một gốc</b> chia ra <b>nhiều nhánh</b>. Không có nhiều gốc chung một nhánh.');
  }

  // search: gốc → nhánh → đồ vật
  const [tb, tl] = cfg.target || [0, 0];
  const [tEm, tNm] = T.branches[tb].leaves[tl];
  function search(id) {
    const want = ['root', `b${tb}`, `l${tb}-${tl}`][step];
    if (id !== want) {
      bad(node(id));
      ctx.hint(step === 0 ? 'Em bắt đầu từ gốc, ô trên cùng.' : step === 1 ? `${tNm} thuộc nhánh nào? Em đọc tên các nhánh.` : `Em tìm ${tNm} ${tEm} dưới nhánh này.`);
      return;
    }
    node(id).classList.add('is-on');
    if (step === 1) brG(tb).classList.add('is-path');
    if (step === 2) root.querySelector(`[data-ll="${tb}-${tl}"]`).classList.add('is-on');
    sfx.pop(step + 1);
    step++;
    if (step === 1) ctx.task(`Từ gốc, chạm vào nhánh có ${tNm.toLowerCase()} ${tEm}`);
    if (step === 2) ctx.task(`Chạm vào ${tNm.toLowerCase()} ${tEm} dưới nhánh ${T.branches[tb].name}`);
    if (step === 3) finish(`Chỉ ba lần chạm là tìm thấy ${tNm.toLowerCase()}: tìm đúng và nhanh hơn.`, `Chỉ <b>3 lần chạm</b> là thấy ${tEm}: tìm <b>đúng và nhanh hơn</b>.`);
  }

  root.addEventListener('click', (e) => {
    if (busy || idle()) return;
    const sh = e.target.closest('[data-shelf]'), nd = e.target.closest('[data-node]');
    if (mode === 'grow') {
      if (sh) grow(+sh.dataset.shelf); else if (nd) ctx.hint('Em chạm vào từng ngăn tủ bên trái để nhánh mọc ra.', 'Em chạm vào từng <b>ngăn tủ</b> bên trái.');
      return;
    }
    if (mode === 'label') { if (nd || sh) ctx.hint('Em chạm vào tên ở dưới để điền vào nhánh đang nhấp nháy.', 'Em chạm vào <b>tên ở dưới</b>.'); return; }
    if (sh) { ctx.hint('Em chạm trên sơ đồ hình cây, bên phải.'); return; }
    if (!nd) return;
    if (mode === 'parts') parts(nd.dataset.node); else search(nd.dataset.node);
  });
  host.querySelector('.tst-chips')?.addEventListener('click', (e) => {
    const b = e.target.closest('.ths-cbtn');
    if (b && !busy && !b.disabled && !idle() && step < 3) label(b);
  });

  return {
    start: () => new Promise((res) => { done = res; if (mode === 'label') blink(); }),
    auto() {
      if (busy) return;
      const click = (el) => el?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (mode === 'grow') click(root.querySelector(`[data-shelf="${[0, 1, 2].find(i => !grown.has(i))}"] .tst-sh`));
      else if (mode === 'label') host.querySelector(`.tst-chips [data-c="${chips.indexOf(T.branches[step].name)}"]`).click();
      else if (mode === 'parts') click(node(step === 0 ? 'root' : `b${[0, 1, 2].find(i => !partsGot.has(`b${i}`))}`));
      else click(node(['root', `b${tb}`, `l${tb}-${tl}`][step]));
    },
  };
}

export const TREE_CSS = `
  .tst-shelf { cursor: pointer; }
  .tst-sh { fill: #FFF7ED; stroke: #B45309; stroke-width: 3; }
  .tst-shelf.is-on .tst-sh { fill: color-mix(in srgb, var(--c) 14%, #fff); stroke: var(--c); stroke-width: 5; }
  .tst-node { cursor: pointer; }
  .tst-node rect { fill: #fff; stroke: #94A3B8; stroke-width: 3; }
  .tst-node text { fill: #1E293B; pointer-events: none; }
  .tst-root rect { fill: #FEF3C7; stroke: #CA8A04; }
  .tst-bn rect { stroke: var(--c); }
  .tst-bn text { fill: var(--c); }
  .tst-lt { fill: #475569 !important; }
  .tst-ln { fill: none; stroke: #CBD5E1; stroke-width: 4; }
  .tst-br .tst-ln:first-child { stroke: color-mix(in srgb, var(--c) 45%, #fff); }
  .tst-node.is-on rect { fill: #DCFCE7; stroke: #22C55E; stroke-width: 5; }
  .tst-br.is-path .tst-ln:first-child, .tst-ln.is-on { stroke: #22C55E; stroke-width: 7; }
  .tst-bn.is-blink rect { animation: tstBlink 1s ease-in-out infinite; }
  @keyframes tstBlink { 50% { fill: #FEF3C7; stroke: #F59E0B; } }
  .tst.is-bare .tst-br { opacity: 0; transition: opacity .6s; }
  .tst.is-bare .tst-br.is-grown { opacity: 1; }
  .tst-grow .tst-node { cursor: default; }
  .tst-chips { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
`;
