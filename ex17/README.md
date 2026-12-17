# Bài 17 (`ex17`) — Kiểm tra dữ liệu biểu mẫu (Form Validation)

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu đầu vào bằng JavaScript theo thời gian thực (`input`) và khi gửi biểu mẫu (`submit`), kèm phản hồi trực quan ngay dưới từng ô nhập.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS; nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `js/script.js`: Toàn bộ JavaScript; nạp trước `</body>` bằng `<script src="js/script.js"></script>`.

## Yêu cầu & Quy tắc kiểm tra dữ liệu

1. **Họ và tên:** Không được để trống (tối thiểu 2 ký tự).
2. **Email:** Phải đúng định dạng địa chỉ thư điện tử chuẩn (có `@` và tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
3. **Mật khẩu:** Phải có ít nhất 6 ký tự.
4. **Xác nhận mật khẩu:** Phải không rỗng và khớp chính xác với ô **Mật khẩu** ở trên.

### Phản hồi trực quan

- **Khi không hợp lệ:** Ô `<input>` chuyển viền đỏ (`#dc2626`) và nền hồng nhạt (`#fef2f2`), dòng thông báo bên dưới hiện chữ đỏ `✗ [Lý do lỗi cụ thể]`.
- **Khi hợp lệ:** Ô `<input>` chuyển viền xanh lá (`#16a34a`), dòng thông báo bên dưới hiện chữ xanh lá `✓ Hợp lệ`.
- **Thời điểm kiểm tra:** Kiểm tra ngay khi bấm nút **Đăng ký** và cả khi người dùng gõ sửa (`input` event).

## Thông số thiết kế giao diện

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Khung biểu mẫu | `<form class="the-dk">` | Rộng `560px`, viền `#fed7aa`, bo góc `12px` | Nền `#FFFFFF`, đặt trên nền trang kem cam `#fff7ed` |
| Ô nhập trạng thái lỗi | `input.loi` | Viền `2px solid #dc2626`, nền `#fef2f2` | Kết hợp với `<div class="tb loi">` chữ `#dc2626` |
| Ô nhập trạng thái đúng | `input.ok` | Viền `2px solid #16a34a`, nền `#ffffff` | Kết hợp với `<div class="tb ok">` chữ `#16a34a` |
| Nút Đăng ký | `<button type="submit">` | Nền `#c2410c`, chữ `#FFFFFF` | Rộng `100%`, bo góc `8px` |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex17/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
