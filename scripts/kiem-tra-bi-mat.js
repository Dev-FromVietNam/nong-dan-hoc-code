// Kiểm tra không ai lỡ đưa mật khẩu, API key hay token lên repo.
// Chạy: node scripts/kiem-tra-bi-mat.js
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BO_QUA = new Set(['.git', 'node_modules']);
const MAU_BI_MAT = [
  { ten: 'Anthropic API key', re: /sk-ant-[A-Za-z0-9_-]{20,}/ },
  { ten: 'OpenAI API key', re: /sk-[A-Za-z0-9]{32,}/ },
  { ten: 'GitHub token', re: /gh[pousr]_[A-Za-z0-9]{30,}/ },
  { ten: 'AWS access key', re: /AKIA[0-9A-Z]{16}/ },
  { ten: 'Private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { ten: 'Mật khẩu gán trực tiếp', re: /(password|passwd|mat_khau|matkhau)\s*[:=]\s*['"][^'"]{4,}['"]/i },
];

function duyet(thuMuc, ketQua = []) {
  for (const ten of readdirSync(thuMuc)) {
    if (BO_QUA.has(ten)) continue;
    const duongDan = join(thuMuc, ten);
    if (statSync(duongDan).isDirectory()) duyet(duongDan, ketQua);
    else ketQua.push(duongDan);
  }
  return ketQua;
}

const loi = [];
for (const file of duyet('.')) {
  if (file.endsWith('kiem-tra-bi-mat.js')) continue;
  const noiDung = readFileSync(file, 'utf8');
  for (const { ten, re } of MAU_BI_MAT) {
    if (re.test(noiDung)) loi.push(`${file}: có vẻ chứa ${ten}`);
  }
}

if (loi.length) {
  console.error('Phát hiện thông tin bí mật, không được đưa lên GitHub:');
  for (const l of loi) console.error('  - ' + l);
  process.exit(1);
}
console.log('Không thấy mật khẩu hay key nào. Ổn.');
