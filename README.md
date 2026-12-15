# Nông dân học code

Repo thực hành của lớp "Nông dân học code". Trang web là một **cánh đồng**: mỗi người một **ô ruộng**, nhờ Claude làm gì trong ô của mình cũng được. Ô nào cũng ghi tên chủ. Mỗi thay đổi tự được kiểm tra và tự đưa lên trang thật.

**Trang web:** https://dev-fromvietnam.github.io/nong-dan-hoc-code/

## Hành trình của một yêu cầu

1. **Ra yêu cầu:** bạn nói với Claude muốn làm gì trong ô của mình, kèm tên và phòng ban.
2. **Code:** Claude tạo hoặc sửa thư mục ô của bạn trong `site/o-dat/`.
3. **Branch và Pull Request:** thay đổi nằm trên một nhánh riêng, rồi gửi đề nghị gộp (PR) vào bản chung. Tên PR có tên bạn.
4. **CI (kiểm tra tự động):** GitHub chạy cùng lúc 4 bước, bước nào sai là báo đỏ:
   - CI 1: không có mật khẩu hay key bị lộ,
   - CI 2: đúng luật ô ruộng (có tên chủ, chỉ sửa một ô),
   - CI 3: HTML viết đúng chuẩn,
   - CI 4: các bài test tự động vẫn đúng.
5. **Merge:** kiểm tra xanh thì gộp vào `main`.
6. **CD (tự đưa lên):** sau khi gộp, GitHub chạy tiếp:
   - CD 1: đóng gói trang web, ghi số phiên bản,
   - CD 2: đưa lên GitHub Pages,
   - CD 3: tự mở trang web thật, kiểm tra đã hiện đúng bản mới và ô nào cũng mở được.

   Khoảng một đến hai phút sau, tải lại trang là thấy ô của bạn, kèm số phiên bản mới ở cuối trang.

Xem sơ đồ các bước này ở tab **Actions** của repo.

## Biết ai làm ô nào

- Đầu mỗi ô ghi "Ô của <tên> · <phòng ban>", lấy từ `thong-tin.json` của ô.
- Nút **Lịch sử** dưới mỗi ô mở danh sách các lần sửa ô đó trên GitHub.
- Mỗi commit có dòng `Yêu cầu bởi: <tên> (<phòng ban>)`, mỗi PR có tên người yêu cầu trong tiêu đề.

## Cấu trúc

| Thư mục / file | Là gì |
| --- | --- |
| `site/index.html`, `canh-dong.js`, `style.css` | Trang cánh đồng, tự vẽ các ô |
| `site/o-dat/<ten>-<phong-ban>/` | Một ô ruộng: `index.html` và `thong-tin.json` |
| `site/o-dat/_chung/` | Bộ trang trí chung bắt buộc cho các ô |
| `site/o-dat/_mau/` | Ô mẫu, ô mới copy từ đây |
| `.githooks/pre-push` | Kiểm tra tự động trước khi đẩy lên |
| `scripts/` | Quét bí mật, kiểm tra luật ô ruộng, lập danh sách ô |
| `tests/` | Bài kiểm tra tự động |
| `.github/workflows/ci-cd.yml` | Dây chuyền CI/CD |
| `CLAUDE.md` | Hướng dẫn để Claude làm đúng quy trình |

## Luật ô ruộng

Máy tự kiểm tra hai lần: ngay trên máy trước khi đẩy lên (`git push`), và trên GitHub (CI). Sai luật là không đẩy lên được.

- Ô mới copy từ ô mẫu `site/o-dat/_mau/`, nên ô nào cũng cùng cấu trúc: `index.html`, `style.css`, `app.js`, `thong-tin.json`.
- Ô nào cũng dùng bộ trang trí chung `_chung/o.css`, giữ ô vừa khung 380 x 360 px và cùng màu, chữ, nút với cả cánh đồng.
- Ô chỉ dùng file trong thư mục của mình, không tải code từ trang ngoài, không đụng tới trang chính.
- Mỗi lần đẩy lên chỉ sửa đúng một ô. Không đẩy thẳng lên `main`.

## Chạy thử trên máy mình

```bash
npm ci
npm run kiem-tra
npm run xem
```

## Quy tắc

- Chỉ dùng dữ liệu bịa. Trang này công khai.
- Không đưa mật khẩu, API key, dữ liệu khách hàng hay thông tin cá nhân lên repo.
- Chỉ sửa ô của mình.
