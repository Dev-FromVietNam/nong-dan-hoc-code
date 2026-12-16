// Phần chạy của ô: đọc hai ô nhập, hiện hạn thanh toán và tình trạng.
import { tinhHan, SO_NGAY_NO_TOI_DA } from './cong-no.js';

const oNgay = document.getElementById('ngay-hoa-don');
const oSoNgay = document.getElementById('so-ngay-no');
const han = document.getElementById('han');
const tinhTrang = document.getElementById('tinh-trang');

const dangNgay = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC',
});

// Hôm nay theo đồng hồ của máy đang xem, dạng "2026-12-16".
function homNay() {
  const d = new Date();
  const hai = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}`;
}

function capNhat() {
  const soNgay = oSoNgay.value === '' ? NaN : Number(oSoNgay.value);
  const kq = tinhHan(oNgay.value, soNgay, homNay());

  if (!kq) {
    han.textContent = '--';
    tinhTrang.className = '';
    tinhTrang.textContent = `Hãy chọn ngày và nhập số ngày nợ từ 0 đến ${SO_NGAY_NO_TOI_DA}.`;
    return;
  }

  han.textContent = dangNgay.format(kq.han);
  if (kq.conLai > 0) {
    tinhTrang.className = 'con-han';
    tinhTrang.textContent = `Còn ${kq.conLai} ngày nữa đến hạn`;
  } else if (kq.conLai === 0) {
    tinhTrang.className = 'den-han';
    tinhTrang.textContent = 'Hôm nay là ngày đến hạn';
  } else {
    tinhTrang.className = 'qua-han';
    tinhTrang.textContent = `Đã quá hạn ${-kq.conLai} ngày`;
  }
}

oNgay.value = homNay();
oNgay.addEventListener('input', capNhat);
oSoNgay.addEventListener('input', capNhat);
capNhat();
