// Tạo site/o-dat/danh-sach.json từ các thư mục ô.
// File này do máy tạo (khi deploy và khi xem thử), không ai sửa tay,
// nên nhiều người thêm ô cùng lúc cũng không đè lên nhau.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { docCacO, THU_MUC_O_DAT } from './o-dat.js';

const { cacO, loi } = docCacO();
if (loi.length) {
  console.error('Không tạo được danh sách, chạy npm run kiem-tra-o-dat để xem lỗi.');
  process.exit(1);
}

writeFileSync(join(THU_MUC_O_DAT, 'danh-sach.json'), JSON.stringify(cacO, null, 2) + '\n');
console.log(`Đã tạo danh sách ${cacO.length} ô.`);
