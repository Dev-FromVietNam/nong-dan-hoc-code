// Bộ câu hỏi đố vui (nội dung bịa, chỉ để chơi) và cách chấm điểm.
export const CAU_HOI = [
  {
    hoi: 'Viết tắt "HR" là gì?',
    lua_chon: ['Human Resources', 'Happy Room', 'High Ranking'],
    dung: 0,
    giai_thich: 'HR là Human Resources: Nhân sự.',
  },
  {
    hoi: 'Buổi làm quen cho người mới vào công ty gọi là gì?',
    lua_chon: ['Offboarding', 'Onboarding', 'Overtime'],
    dung: 1,
    giai_thich: 'Onboarding là giúp người mới hoà nhập.',
  },
  {
    hoi: 'Một năm có mấy quý?',
    lua_chon: ['2 quý', '3 quý', '4 quý'],
    dung: 2,
    giai_thich: 'Một năm có 4 quý, mỗi quý 3 tháng.',
  },
  {
    hoi: 'KPI dùng để làm gì?',
    lua_chon: ['Đo kết quả công việc', 'Đặt món ăn trưa', 'Đặt phòng họp'],
    dung: 0,
    giai_thich: 'KPI là chỉ số đo kết quả công việc.',
  },
  {
    hoi: 'Khi đồng nghiệp làm tốt, việc nên làm đầu tiên là gì?',
    lua_chon: ['Im lặng cho qua', 'Khen ngợi kịp thời', 'Đợi cuối năm mới nói'],
    dung: 1,
    giai_thich: 'Lời khen đúng lúc giúp cả đội có động lực.',
  },
];

// Câu này chọn đúng không?
export function laDung(cau, chon) {
  return cau.dung === chon;
}

// Lời nhận xét cuối cùng theo số câu đúng.
export function nhanXet(soDung, tong) {
  if (soDung === tong) return 'Xuất sắc! Bạn là chuyên gia Nhân sự.';
  if (soDung >= Math.ceil(tong / 2)) return 'Khá lắm! Thêm chút nữa là hoàn hảo.';
  return 'Không sao, chơi lại để học thêm nhé!';
}
