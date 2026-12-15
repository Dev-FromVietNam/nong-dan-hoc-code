import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { kiemTraNoiDungO } from '../scripts/luat-o-dat.js';
import { kiemTraPhamVi } from '../scripts/pham-vi.js';

const DAU_TRANG = '<link rel="stylesheet" href="../_chung/o.css">';

function taoO(files) {
  const goc = mkdtempSync(join(tmpdir(), 'o-dat-'));
  mkdirSync(join(goc, '_chung'));
  writeFileSync(join(goc, '_chung', 'o.css'), 'body{}');
  mkdirSync(join(goc, 'lan-ketoan'));
  for (const [ten, noiDung] of Object.entries(files)) {
    writeFileSync(join(goc, 'lan-ketoan', ten), noiDung);
  }
  return kiemTraNoiDungO(join(goc, 'lan-ketoan'), join(goc, '_chung'));
}

test('ô đúng luật thì không có lỗi', () => {
  const loi = taoO({
    'index.html': `${DAU_TRANG}<link rel="stylesheet" href="./style.css"><script src="./app.js"></script>`,
    'app.js': "fetch('./du-lieu.json');",
    'style.css': 'body{}',
  });
  assert.deepEqual(loi, []);
});

test('thiếu bộ trang trí chung o.css thì báo lỗi', () => {
  const loi = taoO({ 'index.html': '<p>hi</p>' });
  assert.match(loi.join('\n'), /thiếu <link rel="stylesheet" href="..\/_chung\/o.css">/);
});

test('dùng file của ô khác thì báo lỗi', () => {
  const loi = taoO({ 'index.html': `${DAU_TRANG}<script src="../minh-sale/app.js"></script>` });
  assert.match(loi.join('\n'), /chỉ được dùng file trong ô của mình/);
});

test('tải script từ trang ngoài thì báo lỗi, font Google thì được', () => {
  const loi = taoO({
    'index.html': `${DAU_TRANG}<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro"><script src="https://cdn.example.com/x.js"></script>`,
  });
  assert.equal(loi.length, 1);
  assert.match(loi[0], /trang ngoài/);
});

test('đụng tới trang cánh đồng qua window.parent thì báo lỗi', () => {
  const loi = taoO({ 'index.html': DAU_TRANG, 'app.js': 'window.parent.document.body.innerHTML = "";' });
  assert.match(loi.join('\n'), /window.parent/);
});

test('đường dẫn tuyệt đối thì báo lỗi', () => {
  const loi = taoO({ 'index.html': `${DAU_TRANG}<script src="/app.js"></script>` });
  assert.match(loi.join('\n'), /đường dẫn tương đối/);
});

test('sửa đúng một ô (kèm test riêng của ô) thì được', () => {
  const { loi, cacO } = kiemTraPhamVi([
    'site/o-dat/lan-ketoan/index.html',
    'site/o-dat/lan-ketoan/thong-tin.json',
    'tests/lan-ketoan.test.js',
  ]);
  assert.deepEqual(loi, []);
  assert.deepEqual(cacO, ['lan-ketoan']);
});

test('sửa hai ô một lúc thì báo lỗi', () => {
  const { loi } = kiemTraPhamVi(['site/o-dat/lan-ketoan/index.html', 'site/o-dat/minh-sale/app.js']);
  assert.match(loi.join('\n'), /sửa 2 ô/);
});

test('sửa ô kèm file chung của cánh đồng thì báo lỗi', () => {
  const { loi } = kiemTraPhamVi(['site/o-dat/lan-ketoan/index.html', 'site/style.css']);
  assert.match(loi.join('\n'), /file chung/);
});

test('chỉ sửa phần chung (người hướng dẫn) thì được', () => {
  const { loi } = kiemTraPhamVi(['site/style.css', 'site/o-dat/_chung/o.css', 'scripts/o-dat.js']);
  assert.deepEqual(loi, []);
});
