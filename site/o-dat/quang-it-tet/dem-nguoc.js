// Mùng 1 Tết Đinh Mùi: thứ Bảy 6/2/2027, 0 giờ theo giờ Việt Nam.
export const GIAO_THUA_2027 = new Date('2027-02-06T00:00:00+07:00');

// Tách khoảng thời gian còn lại thành ngày, giờ, phút, giây. Qua Tết thì trả về toàn số 0.
export function conLai(bayGio, dich = GIAO_THUA_2027) {
  const giay = Math.max(0, Math.floor((dich - bayGio) / 1000));
  return {
    ngay: Math.floor(giay / 86400),
    gio: Math.floor((giay % 86400) / 3600),
    phut: Math.floor((giay % 3600) / 60),
    giay: giay % 60,
  };
}
