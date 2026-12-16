// Phần chạy của ô đố vui. Chỉ dùng phần tử trong ô này.
import { CAU_HOI, laDung, nhanXet } from './cau-hoi.js';

const elTienDo = document.getElementById('tien-do');
const elCauHoi = document.getElementById('cau-hoi');
const elDapAn = document.getElementById('dap-an');
const elNhanXet = document.getElementById('nhan-xet');
const elKetQua = document.getElementById('ket-qua');
const nutTiep = document.getElementById('nut-tiep');

let viTri = 0;
let soDung = 0;

function hienCau() {
  const cau = CAU_HOI[viTri];
  elTienDo.textContent = `Câu ${viTri + 1} / ${CAU_HOI.length} · Đúng: ${soDung}`;
  elCauHoi.textContent = cau.hoi;
  elNhanXet.textContent = '';
  elKetQua.textContent = '';
  nutTiep.hidden = true;
  elDapAn.replaceChildren();
  cau.lua_chon.forEach((chu, i) => {
    const nut = document.createElement('button');
    nut.type = 'button';
    nut.className = 'phu-nut';
    nut.textContent = chu;
    nut.addEventListener('click', () => chon(i));
    elDapAn.appendChild(nut);
  });
}

function chon(i) {
  const cau = CAU_HOI[viTri];
  const cacNut = [...elDapAn.children];
  cacNut.forEach((nut) => { nut.disabled = true; });
  cacNut[cau.dung].className = 'dung';
  if (laDung(cau, i)) {
    soDung += 1;
    elNhanXet.textContent = 'Đúng rồi! ' + cau.giai_thich;
  } else {
    cacNut[i].className = 'sai';
    elNhanXet.textContent = 'Chưa đúng. ' + cau.giai_thich;
  }
  elTienDo.textContent = `Câu ${viTri + 1} / ${CAU_HOI.length} · Đúng: ${soDung}`;
  nutTiep.textContent = viTri + 1 < CAU_HOI.length ? 'Câu tiếp theo' : 'Xem kết quả';
  nutTiep.hidden = false;
}

nutTiep.addEventListener('click', () => {
  if (nutTiep.textContent === 'Chơi lại') {
    viTri = 0;
    soDung = 0;
    hienCau();
    return;
  }
  viTri += 1;
  if (viTri < CAU_HOI.length) {
    hienCau();
    return;
  }
  elCauHoi.textContent = 'Hết câu hỏi!';
  elDapAn.replaceChildren();
  elNhanXet.textContent = nhanXet(soDung, CAU_HOI.length);
  elKetQua.textContent = `Bạn đúng ${soDung} / ${CAU_HOI.length} câu`;
  nutTiep.textContent = 'Chơi lại';
});

hienCau();
