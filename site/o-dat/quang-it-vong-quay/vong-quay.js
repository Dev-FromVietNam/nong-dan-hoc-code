// Các giải thưởng (bịa cho vui) và cách tính vòng quay dừng ở giải nào.
export const GIAI = [
  'Lì xì 50k',
  'Hộp bánh Tết',
  'Lì xì 100k',
  'Chúc may mắn',
  'Lì xì 200k',
  'Thêm 1 lượt',
];

// Bốc ngẫu nhiên một giải. r là số trong khoảng [0, 1), mặc định lấy Math.random().
export function chonGiai(r = Math.random(), soGiai = GIAI.length) {
  return Math.min(soGiai - 1, Math.floor(r * soGiai));
}

// Vòng quay thêm bao nhiêu độ (theo chiều kim đồng hồ) để giữa ô giải nằm ngay dưới mũi tên ở trên cùng.
// hienTai: góc đang xoay; kết quả luôn lớn hơn hienTai ít nhất soVong vòng.
export function gocQuay(hienTai, chiSo, soGiai = GIAI.length, soVong = 5) {
  const giuaO = (chiSo + 0.5) * (360 / soGiai);
  return hienTai - (hienTai % 360) + 360 * soVong + (360 - giuaO);
}
