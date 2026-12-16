// Tính giờ đếm ngược tới Giáng sinh, theo giờ Việt Nam (UTC+7).
export const SO_DEN = 24;
const GIO_VN = 7 * 3600 * 1000;

// Năm hiện tại theo giờ Việt Nam.
function namVN(bayGio) {
  return new Date(bayGio.getTime() + GIO_VN).getUTCFullYear();
}

// 0 giờ ngày 25/12 của một năm, theo giờ Việt Nam.
export function ngayNoel(nam) {
  return new Date(Date.UTC(nam, 11, 25) - GIO_VN);
}

// Ngày Noel sắp tới. Qua hết ngày 25/12 thì chuyển sang Noel năm sau.
export function noelKeTiep(bayGio) {
  const nam = namVN(bayGio);
  const hetNoel = ngayNoel(nam).getTime() + 86400 * 1000;
  return bayGio.getTime() < hetNoel ? ngayNoel(nam) : ngayNoel(nam + 1);
}

// Có đang là ngày 25/12 (giờ Việt Nam) không.
export function laNgayNoel(bayGio) {
  const d = new Date(bayGio.getTime() + GIO_VN);
  return d.getUTCMonth() === 11 && d.getUTCDate() === 25;
}

// Tách thời gian còn lại thành ngày, giờ, phút, giây.
export function conLai(bayGio, dich = noelKeTiep(bayGio)) {
  const giay = Math.max(0, Math.floor((dich - bayGio) / 1000));
  return {
    ngay: Math.floor(giay / 86400),
    gio: Math.floor((giay % 86400) / 3600),
    phut: Math.floor((giay % 3600) / 60),
    giay: giay % 60,
  };
}

// Số bóng đèn sáng trên cây: như lịch chờ Giáng sinh, từ 1/12 mỗi ngày sáng thêm một bóng.
// Còn 24 ngày trở lên: 0 bóng. Đúng ngày Noel: sáng hết 24 bóng.
export function soDenSang(bayGio) {
  if (laNgayNoel(bayGio)) return SO_DEN;
  const ngayConLai = Math.ceil((noelKeTiep(bayGio) - bayGio) / (86400 * 1000));
  return Math.min(SO_DEN, Math.max(0, SO_DEN - ngayConLai + 1));
}
