import { tinhPhiShip, dinhDangTien } from './phi-ship.js';

const form = document.getElementById('form-ship');
const oCanNang = document.getElementById('can-nang');
const ketQua = document.getElementById('ket-qua');

function hienKetQua() {
  const canNang = Number(oCanNang.value);
  const phi = tinhPhiShip(canNang);
  ketQua.textContent = phi > 0
    ? `Phí ship: ${dinhDangTien(phi)}`
    : 'Nhập cân nặng lớn hơn 0 nhé.';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  hienKetQua();
});

hienKetQua();
