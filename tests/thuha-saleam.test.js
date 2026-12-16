import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MON_AN, chonViTri, gocDung, monDuoiKim } from '../site/o-dat/thuha-saleam/chon-mon.js';

test('có đủ 8 món, không món nào trùng', () => {
  assert.equal(MON_AN.length, 8);
  assert.equal(new Set(MON_AN).size, MON_AN.length);
});

test('số ngẫu nhiên nào cũng ra một món hợp lệ', () => {
  for (const so of [0, 0.124, 0.125, 0.5, 0.999999]) {
    const viTri = chonViTri(MON_AN.length, so);
    assert.ok(viTri >= 0 && viTri < MON_AN.length);
  }
  assert.equal(chonViTri(8, 0), 0);
  assert.equal(chonViTri(8, 0.9999), 7);
});

test('vòng quay dừng đúng món đã chọn ngay dưới kim', () => {
  for (let viTri = 0; viTri < MON_AN.length; viTri++) {
    const goc = gocDung(viTri, MON_AN.length);
    assert.equal(monDuoiKim(goc, MON_AN.length), viTri);
    assert.ok(goc >= 5 * 360, 'quay ít nhất 5 vòng cho vui');
  }
});
