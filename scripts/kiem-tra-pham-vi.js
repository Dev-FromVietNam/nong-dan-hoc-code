// Chạy trước khi đẩy lên (git pre-push) và trong CI của Pull Request:
// so với nhánh main, lần này chỉ được sửa đúng một ô.
import { execFileSync } from 'node:child_process';
import { kiemTraPhamVi } from './pham-vi.js';

const goc = process.env.BASE_REF || 'origin/main';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

try {
  git('rev-parse', '--verify', '--quiet', goc);
} catch {
  console.log(`Chưa có ${goc} để so sánh, bỏ qua kiểm tra phạm vi.`);
  process.exit(0);
}

const files = git('diff', '--name-only', `${goc}...HEAD`).split('\n').filter(Boolean);
const { cacO, fileChung, loi } = kiemTraPhamVi(files);

if (loi.length) {
  console.error('Sửa quá phạm vi ô ruộng:');
  for (const l of loi) console.error('  - ' + l);
  process.exit(1);
}

if (cacO.length) console.log(`Lần này chỉ sửa ô: ${cacO[0]}. Ổn.`);
else if (fileChung.length) console.log('Lần này chỉ sửa phần chung của cánh đồng, không đụng ô nào.');
else console.log('Không có thay đổi nào so với main.');
