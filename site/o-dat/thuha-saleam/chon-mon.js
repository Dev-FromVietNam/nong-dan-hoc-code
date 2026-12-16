// Phần tính toán của vòng quay, tách riêng để có thể kiểm tra tự động.

export const MON_AN = [
  'Phở bò',
  'Bún chả',
  'Cơm tấm',
  'Bánh mì',
  'Bún bò Huế',
  'Mì Quảng',
  'Cơm gà',
  'Bún riêu',
];

// Chọn một món theo số ngẫu nhiên (0 <= soNgauNhien < 1).
export function chonViTri(soMon, soNgauNhien) {
  if (soMon <= 0) return -1;
  return Math.min(soMon - 1, Math.floor(soNgauNhien * soMon));
}

// Góc (độ) vòng quay cần dừng để món ở viTri nằm ngay dưới kim chỉ ở đỉnh.
// Ô thứ i chiếm từ i*goc đến (i+1)*goc, tính theo chiều kim đồng hồ từ đỉnh.
export function gocDung(viTri, soMon, soVong = 5) {
  const goc = 360 / soMon;
  const giuaO = viTri * goc + goc / 2;
  return soVong * 360 + (360 - giuaO);
}

// Món đang nằm dưới kim khi vòng quay đã xoay gocXoay độ.
export function monDuoiKim(gocXoay, soMon) {
  const goc = 360 / soMon;
  const lech = ((360 - (gocXoay % 360)) % 360 + 360) % 360;
  return Math.floor(lech / goc) % soMon;
}
