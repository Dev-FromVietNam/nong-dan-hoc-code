import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { docCacO } from '../scripts/o-dat.js';

function taoCanhDong(cacO) {
  const goc = mkdtempSync(join(tmpdir(), 'canh-dong-'));
  for (const [thuMuc, files] of Object.entries(cacO)) {
    mkdirSync(join(goc, thuMuc));
    for (const [ten, noiDung] of Object.entries(files)) {
      writeFileSync(join(goc, thuMuc, ten), noiDung);
    }
  }
  return goc;
}

const THONG_TIN_DU = JSON.stringify({ ten: 'Lan', phong_ban: 'Kế toán', y_tuong: 'Đếm ngược chốt sổ' });

test('ô đủ thông tin thì được nhận, kèm tên chủ', () => {
  const goc = taoCanhDong({ 'lan-ketoan': { 'index.html': '<p>hi</p>', 'thong-tin.json': THONG_TIN_DU } });
  const { cacO, loi } = docCacO(goc);
  assert.deepEqual(loi, []);
  assert.equal(cacO[0].ten, 'Lan');
  assert.equal(cacO[0].phong_ban, 'Kế toán');
});

test('ô thiếu thong-tin.json thì báo lỗi chưa ký tên', () => {
  const goc = taoCanhDong({ 'vo-danh': { 'index.html': '<p>hi</p>' } });
  const { loi } = docCacO(goc);
  assert.match(loi[0], /chưa ký tên/);
});

test('thong-tin.json thiếu tên thì báo lỗi', () => {
  const goc = taoCanhDong({
    'an-sale': { 'index.html': '<p>hi</p>', 'thong-tin.json': JSON.stringify({ ten: ' ', phong_ban: 'Sale', y_tuong: 'Game' }) },
  });
  const { loi } = docCacO(goc);
  assert.match(loi[0], /thiếu ten/);
});

test('tên thư mục có dấu hoặc chữ hoa thì báo lỗi', () => {
  const goc = taoCanhDong({ 'Lan-KếToán': { 'index.html': '<p>hi</p>', 'thong-tin.json': THONG_TIN_DU } });
  const { loi } = docCacO(goc);
  assert.match(loi[0], /chữ thường không dấu/);
});

test('thư mục bắt đầu bằng _ là đồ dùng chung, không tính là ô', () => {
  const goc = taoCanhDong({ _chung: { 'o.css': 'body{}' } });
  const { cacO, loi } = docCacO(goc);
  assert.deepEqual(cacO, []);
  assert.deepEqual(loi, []);
});
