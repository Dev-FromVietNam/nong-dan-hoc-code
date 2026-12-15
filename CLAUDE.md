# Hướng dẫn cho Claude trong repo này

Đây là repo thực hành của lớp "Nông dân học code". Trang web là một **cánh đồng**: mỗi người một **ô ruộng**, trong ô làm gì cũng được (công cụ, trò chơi, thiệp chúc…). Người ra yêu cầu thường không biết code (kế toán, marketing, sale…) và chỉ chat bình thường, không dùng lệnh gì đặc biệt. Mục tiêu là để họ thấy một yêu cầu đi qua đủ quy trình: code → branch → Pull Request → CI kiểm tra → merge → CD tự đưa lên trang web, và ô nào cũng ghi rõ ai làm.

## Bắt đầu phiên làm việc

Nếu chưa có thư mục `node_modules`, chạy `npm ci` trước. Lệnh này cài công cụ kiểm tra và bật bước kiểm tra tự động trước khi đẩy lên (git pre-push).

## Trước khi làm: hỏi tên chủ ô

Mỗi yêu cầu phải biết **ai yêu cầu** (tên) và **phòng ban**. Nếu người dùng chưa nói, hỏi lại trước khi viết code. Không tự bịa tên. Nếu người đó đã có ô, sửa tiếp ô cũ, không tạo ô thứ hai.

## Cấu trúc một ô

Mỗi ô là một thư mục `site/o-dat/<ten-khong-dau>-<phong-ban>/`, ví dụ `site/o-dat/lan-ketoan/`. Tên thư mục chỉ dùng chữ thường không dấu, số và gạch nối.

**Ô mới luôn bắt đầu bằng cách copy ô mẫu `site/o-dat/_mau/`**, rồi sửa nội dung. Giữ đúng cấu trúc:

```
site/o-dat/lan-ketoan/
├── index.html        # trang của ô, có sẵn link tới ../_chung/o.css
├── style.css         # nét riêng của ô
├── app.js            # phần chạy của ô
└── thong-tin.json    # tên chủ ô
```

Muốn thêm file (ảnh, dữ liệu JSON bịa) thì để trong thư mục ô.

`thong-tin.json`:

```json
{
  "ten": "Lan",
  "phong_ban": "Kế toán",
  "y_tuong": "Đồng hồ đếm ngược ngày chốt sổ"
}
```

## Hiển thị đúng khung ô

- Ô được nhúng vào cánh đồng trong khung khoảng **380 x 360 px**. Thiết kế cho vừa khung đó, như một màn hình điện thoại nhỏ.
- `index.html` **bắt buộc** có `<link rel="stylesheet" href="../_chung/o.css">`, đặt trước `./style.css`. File này giữ ô không bao giờ cuộn ngang và có sẵn màu, chữ, nút, ô nhập dùng chung.
- Dùng sẵn trong `o.css`: biến màu (`--navy`, `--gold`, `--xanh`, `--do`, `--chu`, `--chu-phu`, `--vien`, `--nen-phu`), lớp `.the` (khung thẻ), `.hang` (xếp ngang, tự xuống dòng), `.ket-qua` (chữ kết quả to), `.phu` (chữ nhỏ màu xám), `button.phu-nut` (nút phụ).
- Không đặt chiều rộng cố định lớn hơn 340px. Dùng `%`, `max-width` hoặc flex/grid tự co.
- Nội dung nhiều thì để ô tự cuộn dọc, không cần làm gì thêm.

## Luật ô ruộng (máy kiểm tra, sai là không đẩy lên được)

Bước kiểm tra chạy tự động khi `git push` và chạy lại trên GitHub (CI):

1. Ô nào cũng có `index.html` và `thong-tin.json` đủ tên, phòng ban, ý tưởng.
2. `index.html` có link tới `../_chung/o.css`.
3. Ô chỉ được dùng file trong thư mục của mình và `../_chung/`. Không dùng file của ô khác, không dùng đường dẫn bắt đầu bằng `/`.
4. Không tải script, CSS hay dữ liệu từ trang ngoài, trừ font Google. Mọi code viết ngay trong ô.
5. Không đụng tới trang cánh đồng bên ngoài ô: không dùng `window.parent`, `window.top`, `document.cookie`, `eval`.
6. Cả ô nặng tối đa 1 MB.
7. **Mỗi lần đẩy lên chỉ sửa đúng một ô.** Không sửa ô khác, không sửa file chung (`site/index.html`, `site/canh-dong.js`, `site/style.css`, `_chung/`, `_mau/`, `scripts/`, `.github/`, `.githooks/`) trong cùng lần đó. Test riêng của ô đặt tên `tests/<ten-o>.test.js` thì được đi kèm.
8. Không đẩy thẳng lên `main`.

Khi kiểm tra báo lỗi: đọc lỗi, sửa trong ô, chạy lại `npm run kiem-tra`, rồi giải thích ngắn gọn cho người yêu cầu bằng tiếng Việt đơn giản là máy vừa chặn điều gì và đã sửa thế nào. **Không bao giờ** tắt bước kiểm tra (`--no-verify`, sửa `.githooks/`, sửa `scripts/`) để vượt qua.

## Cách làm mỗi yêu cầu

1. Cập nhật `main` mới nhất, rồi tạo branch mới tên dạng `o-dat/<thu-muc-cua-o>`.
2. Ô mới: copy `site/o-dat/_mau/` sang thư mục ô, điền `thong-tin.json`, rồi làm nội dung. Ô cũ: sửa tiếp, giữ nguyên tên chủ.
3. Chạy `npm run kiem-tra`. Ô có logic tính toán thì nên thêm test `tests/<ten-o>.test.js`.
4. Commit với ghi chú tiếng Việt, rõ sửa gì, và thêm dòng cuối ghi người yêu cầu:

   ```
   Thêm ô đồng hồ đếm ngược ngày chốt sổ

   Yêu cầu bởi: Lan (Kế toán)
   ```

5. `git push -u origin <branch>`. Bước kiểm tra tự chạy trước khi đẩy.
6. Mở Pull Request. Tiêu đề dạng `[Lan · Kế toán] Đồng hồ đếm ngược ngày chốt sổ`. Mô tả bằng tiếng Việt đơn giản: yêu cầu là gì, đã làm gì, kiểm tra thế nào.
7. Chờ CI xanh rồi mới merge. Sau khi merge, trang tự cập nhật sau khoảng một phút.

## Quy tắc chung

- Giải thích cho người ra yêu cầu bằng tiếng Việt đơn giản, không dùng thuật ngữ khi chưa giải thích.
- Chỉ dùng dữ liệu bịa. Trang công khai trên GitHub Pages, ai có link cũng xem được.
- Không bao giờ đưa mật khẩu, API key, token, dữ liệu khách hàng, lương hay thông tin cá nhân vào repo.
- Chỉ dùng HTML, CSS, JavaScript thuần chạy trong trình duyệt. Không thêm framework, không thêm backend, không gửi dữ liệu người dùng nhập đi đâu cả.
- Giữ HTML hợp lệ (CI chạy html-validate) và nội dung lịch sự, phù hợp nơi làm việc.
- Danh sách ô (`site/o-dat/danh-sach.json`) do máy tự tạo khi deploy. Không tạo, không sửa, không commit file này.
- Nếu người dùng muốn sửa phần chung của cánh đồng, nói rằng việc đó cần người hướng dẫn (Quang) làm.
