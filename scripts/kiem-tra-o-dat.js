// CI: mọi ô phải ký tên chủ. Ô nào thiếu thì báo đỏ, không được lên web.
import { docCacO } from './o-dat.js';

const { cacO, loi } = docCacO();

if (loi.length) {
  console.error('Có ô chưa hợp lệ:');
  for (const l of loi) console.error('  - ' + l);
  process.exit(1);
}

console.log(`${cacO.length} ô, ô nào cũng có tên chủ:`);
for (const o of cacO) console.log(`  - ${o.thu_muc}: ${o.ten} · ${o.phong_ban}`);
