import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAU_CHUC, rutCauChuc } from '../site/o-dat/ngoc-le-marketing/cau-chuc.js';

test('có ít nhất 10 câu chúc, không câu nào trống', () => {
  assert.ok(CAU_CHUC.length >= 10);
  for (const cau of CAU_CHUC) assert.ok(cau.trim().length > 0);
});

test('câu rút ra luôn nằm trong danh sách', () => {
  for (let i = 0; i < 50; i++) assert.ok(CAU_CHUC.includes(rutCauChuc(CAU_CHUC, null)));
});

test('không rút trùng câu vừa rút', () => {
  for (let i = 0; i < 50; i++) {
    const truoc = CAU_CHUC[i % CAU_CHUC.length];
    assert.notEqual(rutCauChuc(CAU_CHUC, truoc), truoc);
  }
});

test('danh sách chỉ có một câu thì vẫn rút được câu đó', () => {
  assert.equal(rutCauChuc(['Chúc vui'], 'Chúc vui'), 'Chúc vui');
});
