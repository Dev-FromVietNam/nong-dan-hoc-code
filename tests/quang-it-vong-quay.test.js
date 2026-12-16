import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GIAI, chonGiai, gocQuay } from '../site/o-dat/quang-it-vong-quay/vong-quay.js';

test('bốc giải luôn nằm trong danh sách', () => {
  assert.equal(chonGiai(0), 0);
  assert.equal(chonGiai(0.999999), GIAI.length - 1);
  assert.equal(chonGiai(0.5, 6), 3);
});

test('vòng quay dừng đúng giữa ô giải, ngay dưới mũi tên', () => {
  const moiO = 360 / GIAI.length;
  let goc = 0;
  for (const chiSo of [0, 3, 5, 3, 1]) {
    const moi = gocQuay(goc, chiSo);
    assert.ok(moi - goc >= 360 * 4, 'phải quay ít nhất vài vòng');
    // Sau khi xoay, giữa ô giải phải về đúng 0 độ (trên cùng).
    assert.equal((moi + (chiSo + 0.5) * moiO) % 360, 0);
    goc = moi;
  }
});
