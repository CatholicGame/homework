/**
 * 📷 Chụp 6 mặt khối thật (own.js mở): đưa mặt khối vào khung 3×3, chụp từng mặt, đủ 6 mặt thì scan.js ghép thành khối.
 * Khối 3D bên cạnh tự xoay tới mặt cần chụp, mặt tham chiếu ở trên, để bé cầm khối thật theo. Bốn dải quanh khung = tâm của mặt kề, cho biết cầm khối chiều nào. Ảnh chỉ đọc màu 9 ô ngay trên máy, không lưu, không gửi đi.
 */
import { COLORS } from './cube.js';
import { VIEW, ORDER, CELLS, CENTER, guess, sameShot, plain } from './scan.js';
import { createCubeView } from './view3d.js';
import { say, sfx } from '../preschool/fx.js';

export const canUseCamera = () => !!navigator.mediaDevices?.getUserMedia;

const CROP = 0.8;  // phần hình (theo cạnh ngắn) hiện trong khung; phóng lên để không phải đưa khối sát ống kính
const AIM = 0.8;   // khung 3×3 so với phần đang hiện (khớp .rb-aim inset 10%)
const PX = 60;     // mỗi ô khi đọc màu
const PATCH = 24;  // chỉ đọc giữa ô, tránh viền đen và ô bên cạnh
/** Chữ cái tên màu tiếng Anh, hiện cạnh chấm màu. */
export const LETTER = { U: 'Y', D: 'W', F: 'G', B: 'B', R: 'O', L: 'R' };
const TOP = { F: 'U', R: 'U', B: 'U', L: 'U', U: 'B', D: 'F' };
const ask = (f) => `Cầm khối giống hình: tâm ${COLORS[f].name} ở giữa, ${COLORS[TOP[f]].name} ở trên. Khít 9 ô thì bấm Chụp.`;

/** shots: { mặt: 9 màu } đã chụp trước đó (sửa thẳng vào đây). onDone: đủ 6 mặt. Trả về hàm dọn. */
export function mountCamera(app, { bg, sound, shots, start, onBack, onPaint, onDone }) {
  let face = start || ORDER.find((f) => !shots[f]) || 'F', stream = null, dead = false, busy = false, warned = '', mirror = false, want = 'environment', opening = 0, failed = false;
  app.innerHTML = `<div class="rb rb-play rb-own rb-cam"><div class="rb-bg">${bg}</div>
    <header class="rb-top"><button type="button" class="rb-round" data-act="back" aria-label="Quay lại">‹</button><h1>📷 Chụp 6 mặt</h1><button type="button" class="rb-swap" data-act="paint">🎨 Tô tay</button>${sound}</header>
    <div class="rb-main"><section class="rb-stage"><div class="rb-face">${[0, 1, 2, 3].map((k) => `<span class="rb-near rb-near-${k}"><em></em></span>`).join('')}
        <div class="rb-lens"><video playsinline muted autoplay></video><div class="rb-aim">${'<i><b></b><em></em></i>'.repeat(9)}</div><p hidden></p></div></div></section>
      <section class="rb-side"><div class="rb-say"><div class="rb-guide" aria-hidden="true"></div><p></p></div>
        <div class="rb-tabs">${ORDER.map((f) => `<button type="button" data-f="${f}" aria-label="Mặt tâm ${COLORS[f].name}"><span class="rb-mini">${'<i></i>'.repeat(9)}</span><b></b></button>`).join('')}</div>
        <button type="button" class="rb-snap" data-act="snap"></button>
        <div class="rb-acts"><button type="button" data-act="wipe">🧹 Chụp lại từ đầu</button><button type="button" data-act="flip">🔄 Đổi camera</button></div>
      </section></div></div>`;
  const $ = (q) => app.querySelector(q), A = (k) => $(`[data-act="${k}"]`);
  const tell = (t) => { $('.rb-say p').textContent = t; say(t); };
  const video = $('video'), note = $('.rb-lens p'), dots = [...app.querySelectorAll('.rb-aim b')];
  /** Khối mẫu: ô tâm có sẵn màu, mặt chụp rồi thì hiện màu app đoán. */
  const model = () => { const s = Array(54).fill('.'); ORDER.forEach((f) => { shots[f]?.forEach((v, i) => { s[CELLS[f][i]] = guess(v); }); s[CENTER[f]] = f; }); return s.join(''); };
  const cube = createCubeView($('.rb-guide'), { state: model(), paint: true, guide: true });
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = PX * 3;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const live = () => stream && video.videoWidth > 0 && video.readyState >= 2;

  /** 9 ô đang nằm trong khung: màu giữa ô và ô đó có lẫn nhiều màu không. */
  function read() {
    const side = Math.min(video.videoWidth, video.videoHeight) * CROP * AIM;
    ctx.drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, PX * 3, PX * 3);
    return Array.from({ length: 9 }, (_, i) => {
      const o = (PX - PATCH) / 2, d = ctx.getImageData((i % 3) * PX + o, Math.floor(i / 3) * PX + o, PATCH, PATCH).data, ch = [[], [], []];
      for (let k = 0; k < d.length; k += 4) for (let c = 0; c < 3; c++) ch[c].push(d[k + c]);
      const mid = ch.map((a) => a.sort((x, y) => x - y)[a.length >> 1]);
      const mixed = ch.some((a) => a[Math.floor(a.length * 0.8)] - a[Math.floor(a.length * 0.2)] > 45);
      return { rgb: mid, mixed };
    });
  }

  function draw() {
    // Camera trước: hình soi gương nên dải trái và phải cũng đổi chỗ.
    const near = [...VIEW[face][1]];
    if (mirror) [near[1], near[3]] = [near[3], near[1]];
    near.forEach((f, k) => { const e = $(`.rb-near-${k}`); e.style.setProperty('--c', COLORS[f].hex); e.firstChild.textContent = COLORS[f].name; });
    $('.rb-lens').classList.toggle('is-mirror', mirror);
    $('.rb-guide').classList.toggle('is-mirror', mirror); // khối mẫu soi gương theo, cho khớp hình camera
    cube.setState(model());
    app.querySelectorAll('[data-f]').forEach((b) => {
      const f = b.dataset.f, s = shots[f];
      b.setAttribute('aria-pressed', String(f === face));
      b.querySelector('b').textContent = s ? '✓' : '';
      b.querySelectorAll('i').forEach((e, i) => { const c = s ? guess(s[i]) : i === 4 ? f : ''; e.style.background = c && COLORS[c].hex; e.classList.toggle('is-empty', !c); });
    });
    A('wipe').style.visibility = Object.keys(shots).length ? 'visible' : 'hidden';
    const snap = A('snap');
    snap.textContent = !stream && !opening ? '🔁 Bật lại camera' : shots[face] ? '📷 Chụp lại mặt này' : '📷 Chụp';
    snap.disabled = !!opening;
  }
  function go(f, first = '') { face = f; warned = ''; cube.setFace(f); draw(); tell(first + ask(f)); }

  function stop() { stream?.getTracks().forEach((t) => t.stop()); stream = null; }
  async function open() {
    const mine = ++opening;
    stop(); draw();
    note.hidden = false; note.textContent = 'Đang mở camera…';
    let got = null, err = null;
    try { got = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: want }, width: { ideal: 1280 }, height: { ideal: 720 } } }); } catch (e) { err = e; }
    if (dead || mine !== opening) { got?.getTracks().forEach((t) => t.stop()); return; }
    opening = 0;
    if (!got) {
      failed = true;
      const denied = err?.name === 'NotAllowedError' || err?.name === 'SecurityError';
      note.textContent = denied ? 'Camera đang bị chặn' : 'Không mở được camera';
      draw();
      tell(denied ? 'Em nhờ người lớn cho phép dùng camera trong trình duyệt, rồi bấm Bật lại. Hoặc bấm Tô tay.' : 'Máy không mở được camera. Em thử bật lại, hoặc bấm Tô tay.');
      return;
    }
    stream = got;
    mirror = got.getVideoTracks()[0].getSettings?.().facingMode !== 'environment'; // webcam máy tính không báo gì: coi như camera trước
    video.srcObject = got;
    video.play().catch(() => { /* autoplay lo */ });
    note.hidden = true;
    if (failed) { failed = false; go(face); } else draw();
    const cams = (await navigator.mediaDevices.enumerateDevices().catch(() => [])).filter((d) => d.kind === 'videoinput').length;
    if (!dead) A('flip').style.visibility = cams > 1 ? 'visible' : 'hidden';
  }

  async function snap() {
    if (busy || dead || opening) return;
    if (!stream) { sfx.tap(); open(); return; }
    if (!live()) { tell('Camera chưa lên hình. Em chờ một chút rồi bấm lại.'); return; }
    const cells = read(), shot = cells.map((c) => c.rgb);
    const twin = ORDER.find((f) => f !== face && shots[f] && sameShot(shots[f], shot));
    if (twin) { sfx.boing(); tell(`Mặt này chụp rồi. ${ask(face)}`); return; }
    if (warned !== 'mixed' && cells.filter((c) => c.mixed).length >= 3) { warned = 'mixed'; sfx.boing(); tell('Khối chưa khít khung. Em chỉnh cho mỗi ô màu nằm gọn trong một ô vuông rồi chụp lại.'); return; }
    if (warned !== 'plain' && plain(shot)) { warned = 'plain'; sfx.boing(); tell('App thấy 9 ô cùng một màu. Khối đã nằm trong khung chưa? Đúng rồi thì bấm Chụp lần nữa.'); return; }
    busy = true;
    shots[face] = shot;
    sfx.ding();
    video.pause(); // hình đứng lại một nhịp cho bé thấy ảnh vừa chụp
    $('.rb-lens').classList.add('is-shot');
    draw();
    const next = ORDER.find((f) => !shots[f]);
    if (!next) tell('Đủ 6 mặt rồi! App đang ghép khối.');
    await new Promise((r) => setTimeout(r, 650));
    if (dead) return;
    if (!next) { onDone(); return; }
    $('.rb-lens').classList.remove('is-shot');
    video.play().catch(() => { /* mất camera thì nút Bật lại lo */ });
    busy = false;
    go(next);
  }

  // Chấm màu app đang nhìn thấy; đồng thời tắt camera nếu màn này bị thay bằng trang khác.
  const timer = setInterval(() => {
    if (!video.isConnected) { dispose(); return; }
    const on = live() && !busy;
    if (on) read().forEach((c, i) => { const dot = dots[mirror ? i + 2 - 2 * (i % 3) : i], k = guess(c.rgb); dot.style.background = COLORS[k].hex; dot.nextSibling.textContent = LETTER[k]; });
    $('.rb-aim').classList.toggle('is-on', !!on);
  }, 200);
  // Điện thoại tắt camera khi rời ứng dụng: quay lại thì mở lại.
  const wake = () => { if (!document.hidden && !dead && stream?.getVideoTracks()[0].readyState === 'ended') open(); };
  document.addEventListener('visibilitychange', wake);
  function dispose() { if (dead) return; dead = true; clearInterval(timer); document.removeEventListener('visibilitychange', wake); stop(); cube.dispose(); }

  A('back').onclick = onBack;
  A('paint').onclick = () => { sfx.tap(); onPaint(); };
  A('snap').onclick = snap;
  $('.rb-lens').onclick = snap;
  A('flip').style.visibility = 'hidden';
  A('flip').onclick = () => { if (busy) return; sfx.tap(); want = want === 'user' ? 'environment' : 'user'; open(); };
  A('wipe').onclick = () => { if (busy) return; sfx.swish(); ORDER.forEach((f) => delete shots[f]); go('F'); };
  app.querySelectorAll('[data-f]').forEach((b) => { b.onclick = () => { if (busy) return; sfx.tap(); go(b.dataset.f); }; });
  go(face);
  open();
  return dispose;
}
