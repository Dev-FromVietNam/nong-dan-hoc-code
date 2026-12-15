# Hướng dẫn cho Claude trong repo này

Đây là repo thực hành của lớp "Nông dân học code". Trang web là một **cánh đồng**: mỗi người một **ô ruộng**, trong ô làm gì cũng được (công cụ, trò chơi, thiệp chúc…). Người ra yêu cầu thường không biết code (kế toán, marketing, sale…). Mục tiêu là để họ thấy một yêu cầu đi qua đủ quy trình: code → branch → Pull Request → CI kiểm tra → merge → CD tự đưa lên trang web, và ô nào cũng ghi rõ ai làm.

## Trước khi làm: hỏi tên chủ ô

Mỗi yêu cầu phải biết **ai yêu cầu** (tên) và **phòng ban**. Nếu người dùng chưa nói, hỏi lại trước khi viết code. Không tự bịa tên.

## Cấu trúc một ô

Mỗi ô là một thư mục `site/o-dat/<ten-khong-dau>-<phong-ban>/`, ví dụ `site/o-dat/lan-ketoan/`. Tên thư mục chỉ dùng chữ thường không dấu, số và gạch nối.

```
site/o-dat/lan-ketoan/
├── index.html        # bắt buộc: trang của ô, tự chạy được một mình
├── thong-tin.json    # bắt buộc: tên chủ ô
└── ...               # file JS, CSS, ảnh riêng của ô (tuỳ ý)
```

`thong-tin.json`:

```json
{
  "ten": "Lan",
  "phong_ban": "Kế toán",
  "y_tuong": "Đồng hồ đếm ngược ngày chốt sổ"
}
```

- Ô được nhúng vào cánh đồng trong khung cao khoảng 360px, rộng khoảng 340–400px. Thiết kế cho vừa khung đó, nội dung dài thì để khung tự cuộn.
- Muốn dùng kiểu chữ chung thì thêm `<link rel="stylesheet" href="../_chung/o.css">`. Không bắt buộc.
- Mọi đường dẫn trong ô là đường dẫn tương đối (`./app.js`, `../_chung/o.css`).
- Danh sách ô (`site/o-dat/danh-sach.json`) do máy tự tạo khi deploy. Không tạo, không sửa, không commit file này.

## Cách làm mỗi yêu cầu

1. Tạo branch mới từ `main`, tên dạng `o-dat/<thu-muc-cua-o>`.
2. Chỉ sửa trong thư mục ô của chính người yêu cầu. **Không đụng vào ô của người khác**, không sửa trang cánh đồng (`site/index.html`, `site/canh-dong.js`, `site/style.css`) trừ khi người hướng dẫn yêu cầu.
3. Ô mới thì tạo đủ `index.html` và `thong-tin.json`. Ô đã có thì sửa tiếp, giữ nguyên tên chủ.
4. Chạy `npm run kiem-tra` trước khi commit. Ô có logic tính toán thì nên thêm test trong `tests/`.
5. Commit với ghi chú tiếng Việt, rõ sửa gì, và thêm dòng cuối ghi người yêu cầu:

   ```
   Thêm ô đồng hồ đếm ngược ngày chốt sổ

   Yêu cầu bởi: Lan (Kế toán)
   ```

6. Push và mở Pull Request. Tiêu đề dạng `[Lan · Kế toán] Đồng hồ đếm ngược ngày chốt sổ`. Mô tả bằng tiếng Việt đơn giản: yêu cầu là gì, đã làm gì, kiểm tra thế nào.
7. Chờ CI xanh rồi mới merge. Sau khi merge, trang tự cập nhật sau khoảng một phút.

## Quy tắc

- Giải thích cho người ra yêu cầu bằng tiếng Việt đơn giản, không dùng thuật ngữ khi chưa giải thích.
- Chỉ dùng dữ liệu bịa. Trang công khai trên GitHub Pages, ai có link cũng xem được.
- Không bao giờ đưa mật khẩu, API key, token, dữ liệu khách hàng, lương hay thông tin cá nhân vào repo.
- Chỉ dùng HTML, CSS, JavaScript thuần chạy trong trình duyệt. Không thêm framework, không thêm backend, không gửi dữ liệu người dùng nhập đi đâu cả.
- Giữ HTML hợp lệ (CI chạy html-validate) và nội dung lịch sự, phù hợp nơi làm việc.
- Không sửa `.github/workflows/` và `scripts/` trừ khi người hướng dẫn yêu cầu.
