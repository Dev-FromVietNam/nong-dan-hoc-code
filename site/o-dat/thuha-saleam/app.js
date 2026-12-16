// Phần chạy của ô: vẽ vòng quay và quay khi bấm nút. Chỉ dùng phần tử trong ô này.
import { MON_AN, chonViTri, gocDung } from './chon-mon.js';

const MAU = ['#102F4B', '#E0BF7E', '#1F7A44', '#1B4569', '#B42318', '#5C5C5C', '#E0BF7E', '#1F7A44'];
const MAU_CHU = ['#fff', '#102F4B', '#fff', '#fff', '#fff', '#fff', '#102F4B', '#fff'];

const banh = document.getElementById('banh');
const nut = document.getElementById('nut');
const ketQua = document.getElementById('ket-qua');

function veVongQuay() {
  const ve = banh.getContext('2d');
  const r = banh.width / 2;
  const goc = (2 * Math.PI) / MON_AN.length;
  ve.clearRect(0, 0, banh.width, banh.height);
  MON_AN.forEach((mon, i) => {
    // Bắt đầu từ đỉnh (-90 độ), đi theo chiều kim đồng hồ.
    const batDau = -Math.PI / 2 + i * goc;
    ve.beginPath();
    ve.moveTo(r, r);
    ve.arc(r, r, r - 2, batDau, batDau + goc);
    ve.closePath();
    ve.fillStyle = MAU[i % MAU.length];
    ve.fill();
    ve.strokeStyle = '#fff';
    ve.lineWidth = 2;
    ve.stroke();

    ve.save();
    ve.translate(r, r);
    ve.rotate(batDau + goc / 2);
    ve.fillStyle = MAU_CHU[i % MAU_CHU.length];
    ve.font = '600 13px "Be Vietnam Pro", Arial, sans-serif';
    ve.textAlign = 'right';
    ve.textBaseline = 'middle';
    ve.fillText(mon, r - 10, 0);
    ve.restore();
  });
}

let gocHienTai = 0;

nut.addEventListener('click', () => {
  const viTri = chonViTri(MON_AN.length, Math.random());
  // Cộng thêm vào góc hiện tại để lần nào cũng quay tiếp về phía trước.
  const dich = gocDung(viTri, MON_AN.length);
  gocHienTai = gocHienTai - (gocHienTai % 360) + dich;

  nut.disabled = true;
  ketQua.textContent = 'Đang quay…';
  banh.style.transform = `rotate(${gocHienTai}deg)`;

  setTimeout(() => {
    ketQua.textContent = `Trưa nay ăn: ${MON_AN[viTri]}!`;
    nut.disabled = false;
  }, 3200);
});

veVongQuay();
