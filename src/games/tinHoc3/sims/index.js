/**
 * Phần ② Thực hành của 💻 Tin học 3: mỗi câu một màn mô phỏng (cfg.kind chọn bộ máy).
 * mountSim(host, cfg, ctx) → { start(): Promise, auto() } (xem kit.js).
 */

import { KIT_CSS } from './kit.js';
import { DESK_CSS } from './artDesk.js';
import { STORY_CSS } from './artStory.js';
import { spot, SPOT_CSS } from './spot.js';
import { cards, CARDS_CSS } from './cards.js';
import { sort, tapset, find, SORT_CSS } from './sort.js';
import { mouse, MOUSE_CSS } from './mouse.js';
import { keyboard, KEYBOARD_CSS } from './keyboard.js';
import { shutdown, distance, PC_CSS } from './pc.js';
import { search, SEARCH_CSS } from './search.js';
import { street, corridor, WALK_CSS } from './walk.js';
import { tree, TREE_CSS } from './tree.js';
import { logic, LOGIC_CSS } from './logic.js';

const SIMS = { spot, cards, sort, tapset, find, mouse, keyboard, shutdown, distance, search, street, corridor, tree, logic };

let styled = false;
function inject() {
  if (styled) return;
  styled = true;
  const st = document.createElement('style');
  st.id = 'ths-styles';
  st.textContent = [KIT_CSS, DESK_CSS, STORY_CSS, SPOT_CSS, CARDS_CSS, SORT_CSS, MOUSE_CSS, KEYBOARD_CSS, PC_CSS, SEARCH_CSS, WALK_CSS, TREE_CSS, LOGIC_CSS].join('\n');
  document.head.appendChild(st);
}

export function mountSim(host, cfg, ctx) {
  inject();
  return SIMS[cfg.kind](host, cfg, ctx);
}
