# Bài 22 (`ex22`) — Chế độ Sáng / Tối với CSS Variables & JS

Trang web minh họa kỹ thuật chuyển đổi giao diện **Sáng / Tối (Light / Dark Theme)** bằng biến CSS (`:root` và `body.toi`), nút gạt hình viên thuốc, hiệu ứng chuyển màu mượt `transition` và phông chữ `"Times New Roman", Times, serif`.

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS (biến màu `:root` / `body.toi`, nút gạt `.cong-gat`, chuyển màu mượt `transition`); nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `js/script.js`: Toàn bộ JavaScript xử lý bật/tắt class `.toi` trên `<body>` và cập nhật dòng trạng thái; nạp trước `</body>` bằng `<script src="js/script.js"></script>`.

## Hệ thống biến màu CSS

| Biến CSS | Chế độ Sáng (`:root`) | Chế độ Tối (`body.toi`) | Ý nghĩa |
| --- | --- | --- | --- |
| `--nen` | `#ffffff` | `#0f172a` | Màu nền trang |
| `--chu` | `#0f172a` | `#e2e8f0` | Màu chữ chính |
| `--the` | `#f1f5f9` | `#1e293b` | Màu nền từng thẻ nội dung |
| `--vien` | `#e2e8f0` | `#334155` | Màu viền thẻ và nền nút gạt |
| `--nhan` | `#2563eb` | `#60a5fa` | Màu tiêu đề thẻ và nút gạt khi bật |

## Chức năng chính

1. **Thanh đầu trang (`.thanh-dau`):** Hiển thị tiêu đề *“Chế độ Tối / Sáng”* bên trái và nút gạt hình viên thuốc (`.cong-gat`, kích thước `64px × 32px`) bên phải.
2. **Chuyển đổi giao diện:** Bấm nút gạt sẽ thêm/bỏ class `.toi` trên `<body>`, đồng thời cập nhật dòng thông báo chế độ đang bật ở cuối trang.
3. **Chuyển màu mượt:** Sử dụng `transition` (`0.3s ease`) cho màu nền, màu chữ, viền và vị trí chấm tròn trắng trên nút gạt.

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex22/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
