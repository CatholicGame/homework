/**
 * 🎥 Camera nhìn bé xoay (rubik.js mở khi giải nhanh): mặt trước của khối nằm trong khung, mũi tên vẽ thẳng lên hình khối thật.
 * judge.js báo bé vừa xoay bước nào thì gọi onTurn; app tự sang bước tiếp, bé không phải chạm màn hình.
 */
import { ic } from './icons.js';
import { createJudge } from './judge.js';
import { openCamera, countCameras, reader, isLive } from './eye.js';

/** Mũi tên trên mặt trước, khung 300 × 300, hướng cho góc tư xuôi; góc tư ngược thì lật hình. */
const LINE = {
  U: ['M262 50H92', '92,14 40,50 92,86', 'x'], D: ['M38 250H208', '208,214 260,250 208,286', 'x'],
  L: ['M50 38V208', '14,208 50,260 86,208', 'y'], R: ['M250 262V92', '214,92 250,40 286,92', 'y'],
  F: ['M62 196A100 100 0 1 1 226 214', '196,190 206,250 256,214', 'x'],
};
function arrow(m) {
  const a = LINE[m?.[0]];
  if (!a) return '';
  const flip = m[1] !== "'" ? '' : a[2] === 'x' ? 'translate(300 0) scale(-1 1)' : 'translate(0 300) scale(1 -1)';
  return `<g transform="${flip}" fill="none" stroke-linejoin="round">${[['#fff', 38, 18], ['#E11D48', 22, 2]].map(([c, w, e]) => `<path d="${a[0]}" stroke="${c}" stroke-width="${w}"/><polygon points="${a[1]}" fill="${c}" stroke="${c}" stroke-width="${e}"/>`).join('')}</g>`;
}

/** onTurn(moves): bé vừa xoay các góc tư này. onNote(loại): 'ready' đã nhận ra khối, 'lost' lâu chưa thấy, 'blind' bước này camera không thấy. onFail(bị chặn). */
export function mountLive(host, { onTurn, onNote, onMirror, onFail }) {
  host.innerHTML = `<div class="rb-lens"><video playsinline muted></video><div class="rb-aim">${'<i></i>'.repeat(9)}</div><svg class="rb-hint" viewBox="0 0 300 300" aria-hidden="true"></svg><p>Đang mở camera…</p></div>
    <button type="button" class="rb-round rb-flip" aria-label="Đổi camera" style="visibility:hidden">${ic('flip', 'only')}</button>`;
  const $ = (q) => host.querySelector(q), lens = $('.rb-lens'), video = $('video'), judge = createJudge(), read = reader(video);
  let stream = null, dead = false, opening = 0, want = 'environment', seen = Date.now(), ready = false, lock = null, todo = [];
  video.muted = true;
  const stop = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; };
  async function open() {
    const mine = ++opening;
    stop(); $('p').hidden = false;
    let got = null, err = null;
    try { got = await openCamera(want); } catch (e) { err = e; }
    if (dead || mine !== opening) { got?.stream.getTracks().forEach((t) => t.stop()); return; }
    if (!got) { onFail(err?.name === 'NotAllowedError' || err?.name === 'SecurityError'); return; }
    stream = got.stream;
    video.srcObject = stream;
    video.play().catch(() => { /* autoplay lo */ });
    $('p').hidden = true;
    lens.classList.toggle('is-mirror', got.mirror);
    onMirror(got.mirror);
    seen = Date.now();
    navigator.wakeLock?.request('screen').then((w) => { if (dead) w.release(); else { lock?.release(); lock = w; } }).catch(() => { /* máy không cho giữ sáng */ });
    if (!dead && (await countCameras()) > 1 && !dead) $('.rb-flip').style.visibility = 'visible';
  }
  const timer = setInterval(() => {
    if (!video.isConnected) { dispose(); return; }
    if (!stream || !isLive(video) || !todo.length) return;
    const hit = judge.look(read());
    if (hit) {
      seen = Date.now();
      if (!ready) { ready = true; lens.classList.add('is-ok'); onNote('ready'); }
      if (hit.kind !== 'now') onTurn(hit.moves);
    } else if (Date.now() - seen > (ready ? 9000 : 5000)) { seen = Date.now(); ready = false; lens.classList.remove('is-ok'); onNote('lost'); }
  }, 100);
  const wake = () => { if (!document.hidden && !dead && stream?.getVideoTracks()[0].readyState === 'ended') open(); };
  document.addEventListener('visibilitychange', wake);
  function dispose() { if (dead) return; dead = true; clearInterval(timer); document.removeEventListener('visibilitychange', wake); lock?.release(); stop(); host.innerHTML = ''; }
  $('.rb-flip').onclick = () => { want = want === 'user' ? 'environment' : 'user'; open(); };
  open();
  return {
    dispose,
    get ready() { return ready; },
    /** cur: khối lúc này, moves: các góc tư sắp xoay. */
    expect(cur, moves) {
      todo = moves; judge.expect(cur, moves); seen = Date.now();
      $('.rb-hint').innerHTML = arrow(moves[0]);
      if (judge.blind) onNote('blind');
    },
  };
}
