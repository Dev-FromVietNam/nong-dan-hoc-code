// Phần chạy của ô: vẽ vòng quay, bấm nút thì quay và báo giải trúng.
import { GIAI, chonGiai, gocQuay } from './vong-quay.js';

const MAU = ['#B42318', '#E0BF7E', '#102F4B', '#F7F7F7', '#1F7A44', '#E0BF7E'];
const CHU = ['#fff', '#102F4B', '#fff', '#102F4B', '#fff', '#102F4B'];

const banh = document.getElementById('banh-xe');
const nut = document.getElementById('nut');
const ketQua = document.getElementById('ket-qua');
let goc = 0;

function ve() {
  const ctx = banh.getContext('2d');
  const r = banh.width / 2;
  const moiO = (2 * Math.PI) / GIAI.length;
  ctx.translate(r, r);
  GIAI.forEach((giai, i) => {
    // Ô đầu tiên bắt đầu ở trên cùng (-90 độ), đi theo chiều kim đồng hồ.
    const batDau = -Math.PI / 2 + i * moiO;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r - 2, batDau, batDau + moiO);
    ctx.fillStyle = MAU[i % MAU.length];
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.rotate(batDau + moiO / 2);
    ctx.fillStyle = CHU[i % CHU.length];
    ctx.font = '600 11px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(giai, r - 10, 0);
    ctx.restore();
  });
}

nut.addEventListener('click', () => {
  const chiSo = chonGiai();
  goc = gocQuay(goc, chiSo);
  nut.disabled = true;
  ketQua.textContent = 'Đang quay...';
  banh.style.transform = `rotate(${goc}deg)`;
  // Đợi đúng 4 giây quay trong style.css rồi báo giải.
  setTimeout(() => {
    ketQua.textContent = `🎉 ${GIAI[chiSo]}`;
    nut.disabled = false;
  }, 4000);
});

ve();
