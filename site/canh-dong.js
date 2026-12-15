// Vẽ cánh đồng: đọc danh sách ô (do scripts/tao-danh-sach.js tạo ra)
// rồi hiện mỗi ô trong một khung riêng, kèm tên chủ ô.
const REPO = 'https://github.com/Dev-FromVietNam/nong-dan-hoc-code';
const SO_O_TRONG = 2;

const canhDong = document.getElementById('canh-dong');
const demO = document.getElementById('dem-o');

function taoTheP(lop, noiDung) {
  const p = document.createElement('p');
  p.className = lop;
  p.textContent = noiDung;
  return p;
}

function taoLink(href, chu) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = chu;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function veO(o) {
  const the = document.createElement('article');
  the.className = 'o';

  const dau = document.createElement('header');
  dau.className = 'o-dau';
  dau.append(
    taoTheP('o-chu', `Ô của ${o.ten}`),
    taoTheP('o-phong', o.phong_ban),
  );

  const khung = document.createElement('iframe');
  // Mỗi ô chạy riêng: ô này lỗi thì các ô khác vẫn chạy.
  khung.src = `o-dat/${o.thu_muc}/`;
  khung.title = `${o.y_tuong} (ô của ${o.ten})`;
  khung.loading = 'lazy';
  khung.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-modals');

  const chan = document.createElement('footer');
  chan.className = 'o-chan';
  chan.append(
    taoTheP('o-y-tuong', o.y_tuong),
    taoLink(`o-dat/${o.thu_muc}/`, 'Mở to'),
    taoLink(`${REPO}/commits/main/site/o-dat/${o.thu_muc}`, 'Lịch sử'),
  );

  the.append(dau, khung, chan);
  return the;
}

function veOTrong() {
  const the = document.createElement('article');
  the.className = 'o o-trong';
  the.append(
    taoTheP('o-chu', 'Ô này đang chờ chủ'),
    taoTheP('muted', 'Nhờ Claude dựng ô của bạn ở đây.'),
  );
  return the;
}

async function veCanhDong() {
  try {
    const res = await fetch('o-dat/danh-sach.json', { cache: 'no-store' });
    const danhSach = await res.json();
    demO.textContent = `${danhSach.length} ô đã có chủ`;
    for (const o of danhSach) canhDong.append(veO(o));
  } catch {
    demO.textContent = 'Chưa đọc được danh sách ô.';
  }
  for (let i = 0; i < SO_O_TRONG; i++) canhDong.append(veOTrong());
}

veCanhDong();
