import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tinhPhiShip } from '../site/o-dat/quang-it/phi-ship.js';

test('1 kg đầu là 30.000đ', () => {
  assert.equal(tinhPhiShip(1), 30000);
});

test('3 kg là 50.000đ', () => {
  assert.equal(tinhPhiShip(3), 50000);
});

test('số lẻ được làm tròn lên: 2,3 kg tính như 3 kg', () => {
  assert.equal(tinhPhiShip(2.3), 50000);
});

test('cân nặng 0 hoặc âm thì phí là 0', () => {
  assert.equal(tinhPhiShip(0), 0);
  assert.equal(tinhPhiShip(-2), 0);
});
