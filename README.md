# Nông dân học code

Repo thực hành của lớp "Nông dân học code". Cả lớp cùng nhờ Claude sửa trang web; mỗi thay đổi tự được kiểm tra và tự đưa lên trang thật.

**Trang web:** https://dev-fromvietnam.github.io/nong-dan-hoc-code/

## Hành trình của một yêu cầu

1. **Ra yêu cầu:** bạn nói với Claude muốn thêm hoặc sửa gì, bằng tiếng Việt.
2. **Code:** Claude sửa các file trong thư mục `site/`.
3. **Branch và Pull Request:** thay đổi nằm trên một nhánh riêng, rồi gửi đề nghị gộp (PR) vào bản chung.
4. **CI (kiểm tra tự động):** GitHub tự chạy ba bước kiểm tra:
   - không có mật khẩu hay key bị lộ,
   - HTML viết đúng chuẩn,
   - công cụ tính phí ship vẫn tính đúng.
5. **Merge:** kiểm tra xanh thì gộp vào `main`.
6. **CD (tự đưa lên):** GitHub tự đưa trang mới lên GitHub Pages. Khoảng một phút sau, mở trang là thấy thay đổi, kèm số phiên bản mới ở cuối trang.

## Cấu trúc

| Thư mục / file | Là gì |
| --- | --- |
| `site/` | Trang web: `index.html` (khung), `style.css` (trang trí), `app.js` và `phi-ship.js` (phần chạy) |
| `tests/` | Bài kiểm tra tự động cho công cụ tính phí ship |
| `scripts/kiem-tra-bi-mat.js` | Quét repo tìm mật khẩu, key bị lộ |
| `.github/workflows/ci-cd.yml` | Dây chuyền CI/CD |
| `CLAUDE.md` | Hướng dẫn để Claude làm đúng quy trình |

## Chạy thử trên máy mình

```bash
npm ci
npm run kiem-tra
npx serve site
```

## Quy tắc

- Chỉ dùng dữ liệu bịa. Trang này công khai.
- Không đưa mật khẩu, API key, dữ liệu khách hàng hay thông tin cá nhân lên repo.
