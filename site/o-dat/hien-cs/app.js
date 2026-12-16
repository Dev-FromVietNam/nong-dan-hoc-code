// Phần chạy của ô: vẽ bóng đèn lên cây, mỗi giây cập nhật đồng hồ đếm ngược tới Noel.
import { conLai, laNgayNoel, soDenSang, SO_DEN } from './dem-nguoc.js';

// Vị trí 24 bóng đèn trên ba tầng lá (toạ độ trong hình cây 120 x 130).
const VI_TRI = [
  [52, 42], [66, 44], [60, 32], [45, 47], [75, 47],
  [42, 70], [55, 64], [68, 66], [80, 72], [50, 74], [62, 74], [35, 75],
  [30, 100], [42, 92], [55, 96], [68, 92], [80, 98], [92, 102],
  [24, 104], [48, 104], [62, 104], [74, 86], [100, 105], [38, 84],
];

const nhomDen = document.getElementById('den');
const bong = VI_TRI.slice(0, SO_DEN).map(([x, y]) => {
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', x);
  c.setAttribute('cy', y);
  c.setAttribute('r', 3.2);
  c.setAttribute('class', 'bong');
  nhomDen.appendChild(c);
  return c;
});

const loiChuc = document.getElementById('loi-chuc');
const soDen = document.getElementById('so-den');

function capNhat() {
  const bayGio = new Date();
  const c = conLai(bayGio);
  for (const k of ['ngay', 'gio', 'phut', 'giay']) {
    document.getElementById(k).textContent = String(c[k]).padStart(2, '0');
  }

  const sang = soDenSang(bayGio);
  bong.forEach((b, i) => b.classList.toggle('sang', i < sang));
  soDen.textContent = `Đã sáng ${sang}/${SO_DEN} bóng đèn`;

  loiChuc.textContent = laNgayNoel(bayGio) ? 'Merry Christmas! Chúc mừng Giáng sinh!' : '';
}

setInterval(capNhat, 1000);
capNhat();
