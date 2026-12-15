# Hướng dẫn cho Claude trong repo này

Đây là repo thực hành của lớp "Nông dân học code". Người ra yêu cầu thường là người không biết code (kế toán, marketing, sale…). Mục tiêu là để họ thấy một yêu cầu đi qua đủ quy trình: code → branch → Pull Request → CI kiểm tra → merge → CD tự đưa lên trang web.

## Cách làm mỗi yêu cầu

1. Tạo branch mới từ `main`, tên dạng `yeu-cau/<mo-ta-ngan>`.
2. Sửa code trong thư mục `site/`. Trang là HTML, CSS, JavaScript thuần, không thêm framework, không thêm backend.
3. Chạy `npm run kiem-tra` trước khi commit. Nếu đổi logic tính toán thì thêm hoặc sửa test trong `tests/`.
4. Commit với ghi chú tiếng Việt, rõ sửa gì.
5. Push và mở Pull Request, mô tả bằng tiếng Việt đơn giản: yêu cầu là gì, đã sửa gì, kiểm tra thế nào.
6. Chờ CI xanh rồi mới merge. Sau khi merge, trang tự cập nhật sau khoảng một phút.

## Quy tắc

- Giải thích cho người ra yêu cầu bằng tiếng Việt đơn giản, không dùng thuật ngữ khi chưa giải thích.
- Chỉ dùng dữ liệu bịa. Trang công khai trên GitHub Pages, ai có link cũng xem được.
- Không bao giờ đưa mật khẩu, API key, token, dữ liệu khách hàng, lương hay thông tin cá nhân vào repo.
- Ô của phòng ban mới thêm vào `<div id="danh-sach-goc">` trong `site/index.html`, dạng `<article class="card">` có `<h3>` tên phòng ban và nội dung ngắn.
- Giữ HTML hợp lệ (CI chạy html-validate) và giữ giao diện dễ nhìn trên điện thoại.
- Không sửa `.github/workflows/` trừ khi người hướng dẫn yêu cầu.
