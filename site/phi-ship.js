// Tính phí ship: 1 kg đầu 30.000đ, mỗi kg tiếp theo 10.000đ.
// Cân nặng lẻ được làm tròn lên (2,3 kg tính như 3 kg).
export function tinhPhiShip(canNang) {
  if (!Number.isFinite(canNang) || canNang <= 0) return 0;
  const soKg = Math.ceil(canNang);
  return 30000 + (soKg - 1) * 10000;
}

export function dinhDangTien(soTien) {
  return soTien.toLocaleString('vi-VN') + 'đ';
}
