import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conLai, GIAO_THUA_2027 } from '../site/o-dat/quang-it-tet/dem-nguoc.js';

test('còn đúng 1 ngày 2 giờ 3 phút 4 giây', () => {
  const truoc = new Date(GIAO_THUA_2027 - ((86400 + 2 * 3600 + 3 * 60 + 4) * 1000));
  assert.deepEqual(conLai(truoc), { ngay: 1, gio: 2, phut: 3, giay: 4 });
});

test('qua Tết thì đồng hồ dừng ở 0', () => {
  assert.deepEqual(conLai(new Date('2027-03-01T00:00:00+07:00')), { ngay: 0, gio: 0, phut: 0, giay: 0 });
});

test('từ 16/12/2026 tới Tết còn 52 ngày', () => {
  assert.equal(conLai(new Date('2026-12-16T00:00:00+07:00')).ngay, 52);
});
