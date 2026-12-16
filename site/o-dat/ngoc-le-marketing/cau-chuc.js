// Danh sách câu chúc và cách rút. Tự viết, không chép từ đâu.
export const CAU_CHUC = [
  'Hôm nay ý tưởng nào của bạn cũng được duyệt ngay! 💡',
  'Bài đăng tiếp theo của bạn sẽ được thả tim rần rần ❤️',
  'Chúc bạn một ngày ít họp, nhiều cà phê ☕',
  'Khách hàng hôm nay toàn người dễ thương 😊',
  'Deadline sẽ tự lùi lại một chút cho bạn thở 😌',
  'Số liệu chiến dịch tuần này đẹp như mơ 📈',
  'Có người sắp mời bạn trà sữa đấy 🧋',
  'Ảnh bạn chụp hôm nay tấm nào cũng ưng 📸',
  'Chúc bạn tìm được đúng câu slogan trong lần nghĩ đầu tiên ✨',
  'Hộp thư hôm nay toàn tin vui 📬',
  'Năng lượng tích cực đầy pin, cả ngày không hết 🔋',
  'Sếp sẽ khen bạn một câu bất ngờ 👏'
];

// Rút một câu khác câu vừa rút (nếu có thể).
export function rutCauChuc(danhSach, cauTruoc, ngauNhien) {
  var chon = ngauNhien || Math.random;
  var luaChon = danhSach.filter(function (c) { return c !== cauTruoc; });
  if (luaChon.length === 0) luaChon = danhSach;
  return luaChon[Math.floor(chon() * luaChon.length)];
}

