import test from 'node:test';
import assert from 'node:assert/strict';
import { tinhHan } from '../site/o-dat/thanh-huyen-ketoan/cong-no.js';

const han = (...a) => tinhHan(...a).han.toISOString().slice(0, 10);

test('hạn công nợ: cộng ngày qua tháng và qua năm', () => {
  assert.equal(han('2026-12-16', 30, '2026-12-16'), '2027-01-15');
});

test('hạn công nợ: năm nhuận có ngày 29/2', () => {
  assert.equal(han('2028-02-28', 1, '2028-02-28'), '2028-02-29');
});

test('hạn công nợ: còn hạn, đúng hạn và quá hạn', () => {
  assert.equal(tinhHan('2026-12-01', 30, '2026-12-16').conLai, 15);
  assert.equal(tinhHan('2026-12-01', 15, '2026-12-16').conLai, 0);
  assert.equal(tinhHan('2026-11-01', 30, '2026-12-16').conLai, -15);
});

test('hạn công nợ: nhập thiếu hoặc sai thì không tính', () => {
  assert.equal(tinhHan('', 30, '2026-12-16'), null);
  assert.equal(tinhHan('2026-12-01', -1, '2026-12-16'), null);
  assert.equal(tinhHan('2026-12-01', 1.5, '2026-12-16'), null);
  assert.equal(tinhHan('2026-12-01', NaN, '2026-12-16'), null);
});
