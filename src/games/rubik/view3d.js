/**
 * Khối Rubik 3D (Three.js): xoay từng mặt có hoạt hình, kéo ô để xoay mặt, kéo nền để nhìn quanh, mũi tên chỉ bước tiếp theo.
 * paint: true (own.js, tô màu khối thật): kéo ở đâu cũng là nhìn quanh, chạm báo onTap(khối nhỏ, số ô); setFace(mặt) đưa mặt đó ra trước;
 *   kéo sang mặt khác thì báo onFace(mặt, đã thả tay chưa), thả tay thì khối dừng ở mặt đó.
 * Khung nhìn không tự đổi trạng thái: cha gọi turn(m, trạng thái mới). Kéo của bé báo ra onMove(m), chạm báo ra onTap(khối nhỏ).
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PIECES, NORMALS, COLORS, at, moveInfo, findPiece } from './cube.js';

const BODY = 0x1F2937, GLOW = 0xD946EF, GRAY = new THREE.Color('#94A3B8');
const CAM = new THREE.Vector3(0.62, 0.66, 1).normalize();
const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
const PEEK = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, -CAM.x / CAM.z).normalize(), Math.PI);
/** Đưa mặt ra trước theo cách cầm khi tô, hơi ngửa về phía bé để thấy rõ mặt đó mà vẫn thấy hai mặt kề. */
const FACING = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(AXES[2], CAM), 0.42);
/** Khối mẫu ở màn chụp (guide): đứng thẳng, ngửa nhiều để thấy rõ tâm mặt trước và tâm mặt trên. */
const GUIDE = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(CAM, new THREE.Vector3(), AXES[1]))
  .multiply(new THREE.Quaternion().setFromAxisAngle(AXES[0], 0.66)).multiply(new THREE.Quaternion().setFromAxisAngle(AXES[1], -0.34));
const faceTurn = (f, base = FACING) => {
  const [axis, angle] = { F: [1, 0], R: [1, -1], B: [1, 2], L: [1, 1], U: [0, 1], D: [0, -1] }[f];
  return base.clone().multiply(new THREE.Quaternion().setFromAxisAngle(AXES[axis], (angle * Math.PI) / 2));
};
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

function stickerShape(w, r) {
  const s = new THREE.Shape(), h = w / 2;
  s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r); s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h);
  s.lineTo(-h + r, h); s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h);
  return new THREE.ShapeGeometry(s, 6);
}

export function createCubeView(host, { state, onMove = () => {}, onTap = () => {}, onFace = () => {}, paint: painting = false, guide = false }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;cursor:grab';
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  scene.add(new THREE.AmbientLight(0xffffff, 2.3));
  const sun = new THREE.DirectionalLight(0xffffff, 1.2);
  sun.position.set(2, 6, 5);
  scene.add(sun);
  const root = new THREE.Group();
  const pivot = new THREE.Group();
  root.add(pivot);
  scene.add(root);

  const trash = [];
  const keep = (x) => { trash.push(x); return x; };
  const boxGeo = keep(new RoundedBoxGeometry(0.98, 0.98, 0.98, 3, 0.1));
  const stGeo = keep(stickerShape(0.82, 0.14));
  const cubies = PIECES.map((pc) => {
    const g = new THREE.Group();
    g.position.set(...pc.p);
    const body = new THREE.Mesh(boxGeo, keep(new THREE.MeshLambertMaterial({ color: BODY })));
    g.add(body);
    const stickers = pc.faces.map((f) => {
      const m = new THREE.Mesh(stGeo, keep(new THREE.MeshLambertMaterial()));
      const n = new THREE.Vector3(...NORMALS[f]);
      m.position.copy(n).multiplyScalar(0.497);
      m.quaternion.setFromUnitVectors(AXES[2], n);
      g.add(m);
      return { m, i: at(...pc.p, f) };
    });
    g.traverse((o) => { o.userData.piece = pc; });
    root.add(g);
    return { g, pc, body, stickers };
  });

  let cur = state, glow = null, dim = null, bad = null, home = new THREE.Quaternion(), dirty = true, dead = false, turning = false, peek = false;
  const col = new THREE.Color();
  function paint() {
    const hot = glow && findPiece(cur, glow);
    for (const c of cubies) {
      c.body.material.color.set(hot === c.pc || (bad && c.stickers.some((s) => bad.has(s.i))) ? GLOW : BODY);
      const off = dim && !dim(c.pc, cur);
      for (const s of c.stickers) { col.set(COLORS[cur[s.i]]?.hex || '#CBD5E1'); if (off) col.lerp(GRAY, 0.82); s.m.material.color.copy(col); }
    }
    dirty = true;
  }

  // ── mũi tên chỉ bước: nằm trên mặt đang nhìn thấy, đúng hàng / cột sẽ xoay; vẽ sau cùng, đè lên khối ──
  let arrow = null;
  const over = new THREE.Scene();
  const arrowRoot = new THREE.Group();
  over.add(arrowRoot);
  const arrowMat = keep(new THREE.MeshBasicMaterial({ color: 0xE11D48 }));
  const edgeMat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide }));
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  function setArrow(m) {
    if (arrow) { arrowRoot.remove(arrow); arrow.traverse((o) => o.geometry?.dispose()); arrow = null; }
    dirty = true;
    if (!m) return;
    const { axis, layer, dir } = moveInfo(m);
    const side = CAM.clone().applyQuaternion(root.quaternion.clone().invert()).z >= 0 ? 1 : -1; // mặt trước hay mặt sau đang quay về phía bé
    let pts;
    if (axis !== 2) {
      const mid = AXES[axis].clone().multiplyScalar(layer || 0).add(V(0, 0, side * 1.62));
      const go = AXES[axis].clone().cross(V(0, 0, side)).multiplyScalar(dir);
      pts = [-1.35, -0.4, 0.4, 0.95].map((k) => mid.clone().addScaledVector(go, k));
    } else {
      // Mặt đối diện thì vòng quanh mặt; mặt khuất thì cung lớn ló ra ngoài khối.
      const near = layer === side, R = near ? 1 : 2.35, c = near ? Math.PI / 2 : Math.PI / 4, span = near ? 2.2 : 0.85;
      pts = Array.from({ length: 28 }, (_, i) => { const a = c + dir * (-span + (2 * span * i) / 27); return V(Math.cos(a) * R, Math.sin(a) * R, near ? side * 1.62 : layer); });
    }
    const tip = pts[pts.length - 1], tan = tip.clone().sub(pts[pts.length - 2]).normalize();
    const curve = new THREE.CatmullRomCurve3(pts);
    arrow = new THREE.Group();
    for (const [mat, w] of [[edgeMat, 0.045], [arrowMat, 0]]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.27 + w * 1.6, 0.55 + w * 3, 24), mat);
      cone.position.copy(tip).addScaledVector(tan, 0.2);
      cone.quaternion.setFromUnitVectors(AXES[1], tan);
      arrow.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.09 + w, 10), mat), cone);
    }
    arrowRoot.add(arrow);
  }

  // ── hoạt hình ──
  const anims = new Set();
  const animate = (ms, step) => new Promise((done) => { anims.add({ t0: performance.now(), ms: Math.max(1, ms), step, done }); });
  async function turn(m, next, ms = 320) {
    const { axis, layer, dir, turns } = moveInfo(m);
    turning = true;
    const sel = cubies.filter((c) => layer === null || c.pc.p[axis] === layer);
    pivot.quaternion.identity();
    sel.forEach((c) => pivot.add(c.g));
    if (arrow) arrow.visible = false;
    await animate(ms * (turns === 2 ? 1.5 : 1), (k) => pivot.quaternion.setFromAxisAngle(AXES[axis], dir * turns * (Math.PI / 2) * k));
    sel.forEach((c) => root.add(c.g));
    pivot.quaternion.identity();
    if (arrow) arrow.visible = true;
    turning = false;
    cur = next;
    paint();
  }
  /** Làm mẫu một việc chỉnh khối thật (validate.js fix): vặn góc, lật cạnh tại chỗ, hoặc hai cạnh ở mặt trên đổi chỗ. Viên nhấc ra khỏi khối cho dễ thấy. */
  async function mend({ kind, p, cw, state: next }, ms = kind === 'doi' ? 1600 : 1100) {
    turning = true;
    const list = p.map((at3, i) => ({ g: cubies.find((c) => c.pc.p.every((v, k) => v === at3[k])).g, out: new THREE.Vector3(...at3), i }));
    await animate(ms, (k) => list.forEach(({ g, out, i }) => {
      const lift = Math.sin(Math.PI * k);
      if (kind === 'doi') {
        g.quaternion.setFromAxisAngle(AXES[1], (i ? -1 : 1) * (Math.PI / 2) * k);
        g.position.copy(out).applyQuaternion(g.quaternion).addScaledVector(AXES[1], (i ? 0.3 : 1.05) * lift);
      } else {
        const axis = out.clone().normalize();
        g.quaternion.setFromAxisAngle(axis, (kind === 'lat' ? Math.PI : ((cw ? -2 : 2) * Math.PI) / 3) * k);
        g.position.copy(out).addScaledVector(axis, (kind === 'lat' ? 0.8 : 0.45) * lift);
      }
    }));
    list.forEach(({ g, out }) => { g.quaternion.identity(); g.position.copy(out); });
    turning = false;
    cur = next;
    paint();
  }
  const rest = () => (peek ? PEEK : home);
  function glide(to, ms = 380) {
    const from = root.quaternion.clone();
    return animate(ms, (k) => root.quaternion.slerpQuaternions(from, to, k));
  }

  // ── chạm và kéo ──
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let drag = null, front = 'F';
  /** Mặt đang quay về phía bé nhất; phải hơn hẳn mặt cũ mới đổi, để không nhảy qua lại ở giữa hai mặt. */
  const facing = () => {
    const toward = (f) => new THREE.Vector3(...NORMALS[f]).applyQuaternion(root.quaternion).dot(CAM);
    const best = Object.keys(NORMALS).reduce((a, f) => (toward(f) > toward(a) ? f : a), front);
    return toward(best) > toward(front) + 0.06 ? best : front;
  };
  const el = renderer.domElement;
  const toScreen = (v) => { const p = root.localToWorld(v.clone()).project(camera), r = el.getBoundingClientRect(); return new THREE.Vector2(p.x * r.width / 2, -p.y * r.height / 2); };
  el.addEventListener('pointerdown', (e) => {
    if (turning || drag) return;
    const r = el.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(cubies.map((c) => c.g), true)[0];
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, used: false, from: root.quaternion.clone() };
    if (hit) {
      const pt = root.worldToLocal(hit.point.clone());
      const a = pt.toArray().map(Math.abs), k = a.indexOf(Math.max(...a));
      drag.pc = hit.object.userData.piece; drag.pt = pt; drag.normal = k;
    }
    el.setPointerCapture?.(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId || drag.used) return;
    const d = new THREE.Vector2(e.clientX - drag.x, e.clientY - drag.y);
    if (painting && d.length() > 10) drag.moved = true;
    if (!drag.pc || painting) {
      if (painting && !drag.moved) return;
      const q = new THREE.Quaternion().setFromAxisAngle(AXES[1], d.x * 0.009).premultiply(new THREE.Quaternion().setFromAxisAngle(AXES[0], d.y * 0.009));
      root.quaternion.copy(q.multiply(drag.from));
      dirty = true;
      if (painting) { const f = facing(); if (f !== front) { front = f; drag.turned = true; onFace(f, false); } }
      return;
    }
    if (d.length() < 16 || turning) return;
    drag.used = true;
    let best = null;
    for (let ax = 0; ax < 3; ax++) if (ax !== drag.normal) {
      const t = AXES[ax].clone().cross(drag.pt).setComponent(drag.normal, 0).multiplyScalar(0.3); // chỉ tính phần trượt trên mặt
      const s = toScreen(drag.pt.clone().add(t)).sub(toScreen(drag.pt)), v = s.normalize().dot(d.clone().normalize());
      if (!best || Math.abs(v) > Math.abs(best.v)) best = { ax, v };
    }
    const dir = best.v > 0 ? 1 : -1, lay = drag.pc.p[best.ax];
    const letters = [['L', 'R'], ['D', 'U'], ['B', 'F']][best.ax];
    const base = lay ? letters[lay > 0 ? 1 : 0] : best.ax === 1 ? 'y' : null;
    if (!base) { onMove(null); return; }
    onMove(moveInfo(base).dir === dir ? base : `${base}'`);
  });
  const end = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (painting) {
      if (d.moved) { home = faceTurn(front, guide ? GUIDE : FACING); glide(rest(), 420); if (d.turned) onFace(front, true); }
      else if (d.pc && e.type === 'pointerup') { const f = [['L', 'R'], ['D', 'U'], ['B', 'F']][d.normal][d.pt.getComponent(d.normal) > 0 ? 1 : 0]; if (d.pc.faces.includes(f)) onTap(d.pc, at(...d.pc.p, f)); }
    } else if (!d.pc) glide(rest(), 300);
    else if (!d.used && e.type === 'pointerup') onTap(d.pc);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);

  // ── vòng vẽ ──
  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const half = THREE.MathUtils.degToRad(camera.fov / 2), tan = Math.min(1, camera.aspect) * Math.tan(half);
    camera.position.copy(CAM).multiplyScalar(2.72 / Math.sin(Math.atan(tan)));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    dirty = true;
  };
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();
  paint();
  renderer.autoClear = false;
  const draw = () => {
    renderer.clear();
    renderer.render(scene, camera);
    if (arrow?.visible) { arrowRoot.quaternion.copy(root.quaternion); renderer.clearDepth(); renderer.render(over, camera); }
  };
  let raf = 0;
  const loop = (now) => {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    for (const a of [...anims]) {
      const k = Math.min(1, Math.max(0, (performance.now() - a.t0) / a.ms));
      a.step(ease(k));
      dirty = true;
      if (k >= 1) { anims.delete(a); a.done(); }
    }
    if (arrow) { arrowMat.color.setHSL(0.956, 0.85, 0.44 + 0.07 * Math.sin(now / 260)); dirty = true; }
    if (dirty) { dirty = false; draw(); }
  };
  raf = requestAnimationFrame(loop);

  return {
    turn, mend, setArrow,
    setState(s) { cur = s; paint(); },
    /** Viền hồng quanh khối nhỏ mang bộ màu này (đi theo khối khi xoay). */
    setGlow(colors) { glow = colors; paint(); },
    /** Làm mờ các khối nhỏ không thoả hàm. */
    setDim(fn) { dim = fn; paint(); },
    /** Khối nhỏ có ô nghi sai: viền hồng. */
    setBad(set) { bad = set; paint(); },
    setFace(f) { front = f; home = faceTurn(f, guide ? GUIDE : FACING); return glide(home, 520); },
    async setPeek(on) { peek = on; await glide(rest()); },
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); setArrow(null);
      trash.forEach((x) => x.dispose()); renderer.dispose(); renderer.forceContextLoss?.(); el.remove();
    },
  };
}
