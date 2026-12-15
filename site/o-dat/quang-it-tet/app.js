// Phần chạy của ô: mỗi giây cập nhật số còn lại tới Tết.
import { conLai } from './dem-nguoc.js';

const loiChuc = document.getElementById('loi-chuc');

function capNhat() {
  const c = conLai(new Date());
  for (const k of ['ngay', 'gio', 'phut', 'giay']) {
    document.getElementById(k).textContent = String(c[k]).padStart(2, '0');
  }
  if (c.ngay + c.gio + c.phut + c.giay === 0) {
    loiChuc.textContent = 'Chúc mừng năm mới Đinh Mùi 2027!';
    clearInterval(hen);
  }
}

const hen = setInterval(capNhat, 1000);
capNhat();
