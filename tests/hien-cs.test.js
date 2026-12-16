import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conLai, noelKeTiep, laNgayNoel, soDenSang, ngayNoel } from '../site/o-dat/hien-cs/dem-nguoc.js';

const vn = (s) => new Date(`${s}+07:00`);

test('từ 0 giờ 16/12/2026 tới Noel còn đúng 9 ngày', () => {
  assert.deepEqual(conLai(vn('2026-12-16T00:00:00')), { ngay: 9, gio: 0, phut: 0, giay: 0 });
});

test('còn 1 ngày 2 giờ 3 phút 4 giây', () => {
  const truoc = new Date(ngayNoel(2026) - ((86400 + 2 * 3600 + 3 * 60 + 4) * 1000));
  assert.deepEqual(conLai(truoc), { ngay: 1, gio: 2, phut: 3, giay: 4 });
});

test('trong ngày 25/12 đồng hồ đứng ở 0 và báo là ngày Noel', () => {
  const t = vn('2026-12-25T15:00:00');
  assert.deepEqual(conLai(t), { ngay: 0, gio: 0, phut: 0, giay: 0 });
  assert.equal(laNgayNoel(t), true);
  assert.equal(soDenSang(t), 24);
});

test('qua 26/12 thì đếm sang Noel năm sau', () => {
  assert.equal(noelKeTiep(vn('2026-12-26T00:00:01')).getTime(), ngayNoel(2027).getTime());
  assert.equal(laNgayNoel(vn('2026-12-26T00:00:01')), false);
});

test('mỗi ngày sáng thêm một bóng từ 1/12', () => {
  assert.equal(soDenSang(vn('2026-11-20T10:00:00')), 0);
  assert.equal(soDenSang(vn('2026-12-01T10:00:00')), 1);
  assert.equal(soDenSang(vn('2026-12-16T10:00:00')), 16);
  assert.equal(soDenSang(vn('2026-12-24T23:59:00')), 24);
});
