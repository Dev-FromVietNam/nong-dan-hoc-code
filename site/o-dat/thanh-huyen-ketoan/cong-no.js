// Phần tính toán của ô: hạn thanh toán và số ngày còn lại.
// Ngày viết dạng chữ "2026-12-16". Tính theo giờ UTC để không bị lệch ngày.
const MOT_NGAY = 86400000;
export const SO_NGAY_NO_TOI_DA = 3650;

// Trả về null nếu ngày hoặc số ngày nợ không hợp lệ.
export function tinhHan(ngayHoaDon, soNgayNo, homNay) {
  const batDau = Date.parse(`${ngayHoaDon}T00:00:00Z`);
  const hienTai = Date.parse(`${homNay}T00:00:00Z`);
  if (Number.isNaN(batDau) || Number.isNaN(hienTai)) return null;
  if (!Number.isInteger(soNgayNo) || soNgayNo < 0 || soNgayNo > SO_NGAY_NO_TOI_DA) return null;

  const han = batDau + soNgayNo * MOT_NGAY;
  return {
    han: new Date(han),
    conLai: Math.round((han - hienTai) / MOT_NGAY), // số âm là quá hạn
  };
}
