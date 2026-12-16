// Phần chạy của ô. Chỉ dùng phần tử trong ô này.
import { CAU_CHUC, rutCauChuc } from './cau-chuc.js';

const oChuc = document.getElementById('cau-chuc');
const oDem = document.getElementById('dem');
let soLan = 0;

document.getElementById('nut-rut').addEventListener('click', function () {
  const cauMoi = rutCauChuc(CAU_CHUC, oChuc.textContent);
  oChuc.classList.remove('hien');
  void oChuc.offsetWidth; // cho hiệu ứng chạy lại mỗi lần bấm
  oChuc.textContent = cauMoi;
  oChuc.classList.add('hien');
  soLan += 1;
  oDem.textContent = 'Bạn đã rút ' + soLan + ' lần.';
});
