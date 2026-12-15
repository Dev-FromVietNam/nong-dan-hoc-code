// Luật cho nội dung một ô ruộng: ô phải tự chạy trong thư mục của mình,
// dùng bộ trang trí chung và không đụng tới trang cánh đồng hay ô khác.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep, extname } from 'node:path';

const DUOI_KIEM_TRA = new Set(['.html', '.js', '.css']);
const NGUON_NGOAI_CHO_PHEP = ['https://fonts.googleapis.com/', 'https://fonts.gstatic.com/'];
const DUNG_LUONG_TOI_DA = 1024 * 1024; // 1 MB cho cả ô

// Những chỗ trong code nạp file khác: <script src>, <link href>, import, fetch, url().
const MAU_DUONG_DAN = [
  /<script[^>]*\ssrc\s*=\s*["']([^"']+)["']/gi,
  /<link[^>]*\shref\s*=\s*["']([^"']+)["']/gi,
  /<(?:img|audio|video|source|iframe)[^>]*\ssrc\s*=\s*["']([^"']+)["']/gi,
  /\bimport\s+(?:[^'"]*?\sfrom\s+)?["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
  /\bfetch\s*\(\s*["']([^"']+)["']/g,
  /url\(\s*["']?([^"')]+)["']?\s*\)/g,
];

const MAU_CAM = [
  { re: /\bwindow\s*\.\s*(parent|top|opener)\b|\b(parent|top)\s*\.\s*(document|location|window)\b/, ly_do: 'đụng tới trang cánh đồng bên ngoài ô (window.parent / top)' },
  { re: /\bdocument\s*\.\s*cookie\b/, ly_do: 'đọc hoặc ghi cookie' },
  { re: /\beval\s*\(|\bnew\s+Function\s*\(/, ly_do: 'chạy code từ chuỗi chữ (eval)' },
];

function duyetFile(thuMuc, ketQua = []) {
  for (const ten of readdirSync(thuMuc)) {
    const duongDan = join(thuMuc, ten);
    if (statSync(duongDan).isDirectory()) duyetFile(duongDan, ketQua);
    else ketQua.push(duongDan);
  }
  return ketQua;
}

function laNguonNgoai(p) {
  return /^(https?:)?\/\//i.test(p);
}

function boQua(p) {
  return p.startsWith('#') || p.startsWith('data:') || p.startsWith('blob:') || p.startsWith('mailto:');
}

// Kiểm tra một ô. thuMucO: đường dẫn tới thư mục ô; thuMucChung: site/o-dat/_chung
export function kiemTraNoiDungO(thuMucO, thuMucChung) {
  const loi = [];
  const tenO = thuMucO.split(/[\\/]/).pop();
  const goc = resolve(thuMucO);
  const chung = resolve(thuMucChung);
  const files = duyetFile(thuMucO);

  const tongDungLuong = files.reduce((t, f) => t + statSync(f).size, 0);
  if (tongDungLuong > DUNG_LUONG_TOI_DA) {
    loi.push(`${tenO}: ô nặng ${(tongDungLuong / 1024 / 1024).toFixed(1)} MB, tối đa 1 MB (bớt ảnh hoặc nén nhỏ lại)`);
  }

  for (const file of files) {
    if (!DUOI_KIEM_TRA.has(extname(file))) continue;
    const noiDung = readFileSync(file, 'utf8');
    const tenFile = relative(thuMucO, file).split(sep).join('/');

    for (const { re, ly_do } of MAU_CAM) {
      if (re.test(noiDung)) loi.push(`${tenO}/${tenFile}: không được ${ly_do}`);
    }

    for (const mau of MAU_DUONG_DAN) {
      for (const [, p] of noiDung.matchAll(mau)) {
        const duongDan = p.trim();
        if (!duongDan || boQua(duongDan)) continue;

        if (laNguonNgoai(duongDan)) {
          if (!NGUON_NGOAI_CHO_PHEP.some((n) => duongDan.startsWith(n))) {
            loi.push(`${tenO}/${tenFile}: không được tải file từ trang ngoài (${duongDan}). Viết code ngay trong ô.`);
          }
          continue;
        }
        if (duongDan.startsWith('/')) {
          loi.push(`${tenO}/${tenFile}: dùng đường dẫn tương đối như ./app.js, không dùng ${duongDan}`);
          continue;
        }

        const dich = resolve(file, '..', duongDan.split(/[?#]/)[0]);
        const trongO = dich === goc || dich.startsWith(goc + sep);
        const trongChung = dich === chung || dich.startsWith(chung + sep);
        if (!trongO && !trongChung) {
          loi.push(`${tenO}/${tenFile}: chỉ được dùng file trong ô của mình hoặc ../_chung/, không dùng ${duongDan}`);
        }
      }
    }
  }

  const fileIndex = join(thuMucO, 'index.html');
  try {
    const index = readFileSync(fileIndex, 'utf8');
    if (!/href\s*=\s*["']\.\.\/_chung\/o\.css["']/.test(index)) {
      loi.push(`${tenO}/index.html: thiếu <link rel="stylesheet" href="../_chung/o.css"> (bộ trang trí chung giữ ô vừa khung)`);
    }
  } catch {
    // thiếu index.html đã được báo ở bước đọc ô
  }

  return loi;
}
