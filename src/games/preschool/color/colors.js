/** 🎨 Bé Học Màu Sắc — bảng màu: mã màu vẽ, tên đọc, viền đậm hơn cho nút (bóng nút nhấn). */
export const COLORS = {
  do: { hex: '#EF4444', edge: '#B91C1C', name: 'đỏ' },
  cam: { hex: '#F97316', edge: '#C2410C', name: 'cam' },
  vang: { hex: '#FACC15', edge: '#CA8A04', name: 'vàng' },
  la: { hex: '#22C55E', edge: '#15803D', name: 'xanh lá' },
  duong: { hex: '#3B82F6', edge: '#1D4ED8', name: 'xanh dương' },
  cham: { hex: '#4338CA', edge: '#312E81', name: 'chàm' },
  tim: { hex: '#A855F7', edge: '#7E22CE', name: 'tím' },
  hong: { hex: '#F9A8D4', edge: '#EC4899', name: 'hồng' },
  nau: { hex: '#A16207', edge: '#713F12', name: 'nâu' },
  den: { hex: '#27272A', edge: '#000000', name: 'đen' },
  trang: { hex: '#FFFFFF', edge: '#CBD5E1', name: 'trắng' },
  xam: { hex: '#9CA3AF', edge: '#6B7280', name: 'xám' },
};

/** Cầu vồng từ ngoài vào trong. */
export const RAINBOW = ['do', 'cam', 'vang', 'la', 'duong', 'cham', 'tim'];

/** Pha màu: hai màu → màu mới. */
export const MIX = { 'do+vang': 'cam', 'duong+vang': 'la', 'do+duong': 'tim', 'do+trang': 'hong', 'den+trang': 'xam' };
export const mixOf = (a, b) => MIX[`${a}+${b}`] || MIX[`${b}+${a}`];
