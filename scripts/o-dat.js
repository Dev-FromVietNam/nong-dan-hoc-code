// Đọc và kiểm tra các ô trong site/o-dat.
// Mỗi ô là một thư mục có index.html và thong-tin.json (ten, phong_ban, y_tuong).
// Thư mục bắt đầu bằng "_" là đồ dùng chung, không phải ô.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const THU_MUC_O_DAT = 'site/o-dat';
const TRUONG_BAT_BUOC = ['ten', 'phong_ban', 'y_tuong'];
const TEN_THU_MUC_HOP_LE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function docCacO(goc = THU_MUC_O_DAT) {
  const cacO = [];
  const loi = [];

  for (const ten of readdirSync(goc).sort()) {
    const duongDan = join(goc, ten);
    if (ten.startsWith('_') || !statSync(duongDan).isDirectory()) continue;

    if (!TEN_THU_MUC_HOP_LE.test(ten)) {
      loi.push(`${ten}: tên thư mục chỉ dùng chữ thường không dấu, số và gạch nối (ví dụ lan-ketoan)`);
      continue;
    }
    if (!existsSync(join(duongDan, 'index.html'))) {
      loi.push(`${ten}: thiếu file index.html`);
    }

    const fileThongTin = join(duongDan, 'thong-tin.json');
    if (!existsSync(fileThongTin)) {
      loi.push(`${ten}: thiếu thong-tin.json, ô chưa ký tên chủ`);
      continue;
    }

    let thongTin;
    try {
      thongTin = JSON.parse(readFileSync(fileThongTin, 'utf8'));
    } catch {
      loi.push(`${ten}: thong-tin.json viết sai định dạng JSON`);
      continue;
    }

    const thieu = TRUONG_BAT_BUOC.filter(
      (k) => typeof thongTin[k] !== 'string' || thongTin[k].trim() === '',
    );
    if (thieu.length) {
      loi.push(`${ten}: thong-tin.json còn thiếu ${thieu.join(', ')}`);
      continue;
    }

    cacO.push({
      thu_muc: ten,
      ten: thongTin.ten.trim(),
      phong_ban: thongTin.phong_ban.trim(),
      y_tuong: thongTin.y_tuong.trim(),
    });
  }

  return { cacO, loi };
}
