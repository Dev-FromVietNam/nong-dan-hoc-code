// Kiểm tra mọi ô: có tên chủ, và nội dung đúng luật ô ruộng.
// Ô nào sai thì báo đỏ, không được lên web.
import { join } from 'node:path';
import { docCacO, THU_MUC_O_DAT } from './o-dat.js';
import { kiemTraNoiDungO } from './luat-o-dat.js';

const { cacO, loi } = docCacO();
const thuMucChung = join(THU_MUC_O_DAT, '_chung');
for (const o of cacO) loi.push(...kiemTraNoiDungO(join(THU_MUC_O_DAT, o.thu_muc), thuMucChung));
loi.push(...kiemTraNoiDungO(join(THU_MUC_O_DAT, '_mau'), thuMucChung));

if (loi.length) {
  console.error('Có ô chưa đúng luật ô ruộng:');
  for (const l of loi) console.error('  - ' + l);
  process.exit(1);
}

console.log(`${cacO.length} ô, ô nào cũng có tên chủ và đúng luật:`);
for (const o of cacO) console.log(`  - ${o.thu_muc}: ${o.ten} · ${o.phong_ban}`);
