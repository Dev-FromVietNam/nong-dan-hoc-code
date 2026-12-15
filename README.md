# Nông dân học code

Repo thực hành của lớp "Nông dân học code". Trang web là một **cánh đồng**: mỗi người một **ô ruộng**, nhờ Claude làm gì trong ô của mình cũng được. Ô nào cũng ghi tên chủ. Mỗi thay đổi tự được kiểm tra và tự đưa lên trang thật.

**Trang web:** https://dev-fromvietnam.github.io/nong-dan-hoc-code/

## Hành trình của một yêu cầu

1. **Ra yêu cầu:** bạn nói với Claude muốn làm gì trong ô của mình, kèm tên và phòng ban.
2. **Code:** Claude tạo hoặc sửa thư mục ô của bạn trong `site/o-dat/`.
3. **Branch và Pull Request:** thay đổi nằm trên một nhánh riêng, rồi gửi đề nghị gộp (PR) vào bản chung. Tên PR có tên bạn.
4. **CI (kiểm tra tự động):** GitHub tự chạy các bước kiểm tra:
   - không có mật khẩu hay key bị lộ,
   - ô nào cũng có tên chủ (thiếu là báo đỏ),
   - HTML viết đúng chuẩn,
   - các bài test vẫn đúng.
5. **Merge:** kiểm tra xanh thì gộp vào `main`.
6. **CD (tự đưa lên):** GitHub tự lập danh sách ô rồi đưa trang mới lên GitHub Pages. Khoảng một phút sau, tải lại trang là thấy ô của bạn, kèm số phiên bản mới ở cuối trang.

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
