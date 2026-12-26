/** Mở camera và đọc màu 9 ô trong khung 3×3 (camera.js chụp 6 mặt, live.js nhìn bé xoay). Hình chỉ đọc trên máy, không lưu, không gửi đi. */
const CROP = 0.8;  // phần hình (theo cạnh ngắn) hiện trong khung; phóng lên để không phải đưa khối sát ống kính
const AIM = 0.8;   // khung 3×3 so với phần đang hiện (khớp .rb-aim inset 10%)
const PX = 60;     // mỗi ô khi đọc màu
const PATCH = 24;  // chỉ đọc giữa ô, tránh viền đen và ô bên cạnh

/** { stream, mirror }: mirror = hình soi gương (camera trước). */
export async function openCamera(want) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: want }, width: { ideal: 1280 }, height: { ideal: 720 } } });
  return { stream, mirror: stream.getVideoTracks()[0].getSettings?.().facingMode !== 'environment' }; // webcam máy tính không báo gì: coi như camera trước
}
export async function countCameras() { return (await navigator.mediaDevices.enumerateDevices().catch(() => [])).filter((d) => d.kind === 'videoinput').length; }

/** Hàm đọc 9 ô đang nằm trong khung: màu giữa ô (rgb) và ô đó có lẫn nhiều màu không (mixed). */
export function reader(video) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = PX * 3;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  return () => {
    const side = Math.min(video.videoWidth, video.videoHeight) * CROP * AIM;
    ctx.drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, PX * 3, PX * 3);
    return Array.from({ length: 9 }, (_, i) => {
      const o = (PX - PATCH) / 2, d = ctx.getImageData((i % 3) * PX + o, Math.floor(i / 3) * PX + o, PATCH, PATCH).data, ch = [[], [], []];
      for (let k = 0; k < d.length; k += 4) for (let c = 0; c < 3; c++) ch[c].push(d[k + c]);
      const mid = ch.map((a) => a.sort((x, y) => x - y)[a.length >> 1]);
      const mixed = ch.some((a) => a[Math.floor(a.length * 0.8)] - a[Math.floor(a.length * 0.2)] > 45);
      return { rgb: mid, mixed };
    });
  };
}
export const isLive = (video) => video.videoWidth > 0 && video.readyState >= 2;
