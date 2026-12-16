import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAU_HOI, laDung, nhanXet } from '../site/o-dat/hanna-linh-nhansu/cau-hoi.js';

test('có 5 câu hỏi, câu nào cũng có đáp án đúng nằm trong các lựa chọn', () => {
  assert.equal(CAU_HOI.length, 5);
  for (const cau of CAU_HOI) {
    assert.ok(cau.dung >= 0 && cau.dung < cau.lua_chon.length, cau.hoi);
  }
});

test('chấm đúng và sai', () => {
  assert.equal(laDung(CAU_HOI[0], 0), true);
  assert.equal(laDung(CAU_HOI[0], 1), false);
});

test('nhận xét theo số câu đúng', () => {
  assert.match(nhanXet(5, 5), /Xuất sắc/);
  assert.match(nhanXet(3, 5), /Khá lắm/);
  assert.match(nhanXet(1, 5), /chơi lại/);
});
