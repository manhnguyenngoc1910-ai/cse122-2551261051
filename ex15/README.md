# Bài 15 (`ex15`) — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Ứng dụng web mô phỏng máy tính bỏ túi hoạt động thực tế bằng HTML5, CSS3 và JavaScript.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Tính năng chính

- **Màn hình hiển thị 2 dòng:**
  - Dòng trên (`.phep-tinh`): hiển thị biểu thức đang nhập.
  - Dòng dưới (`.ket-qua`): hiển thị kết quả cỡ chữ `34px`.
- **Bàn phím lưới 4 cột × 5 hàng:**
  - Các nút số `0–9` và dấu `.` (nút `0` kéo dài 2 cột bằng `grid-column: span 2`).
  - Các nút phép tính `+`, `−`, `×`, `÷`, `%`, `( )`.
  - Nút `C` xóa sạch màn hình và nút `=` tính kết quả.
- **Hỗ trợ bàn phím vật lý:** Nhập số, phép toán, `Enter`/`=` để tính, `Backspace` để xóa từng ký tự, `Esc`/`C` để xóa toàn bộ.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Vỏ máy tính | `<div class="may-tinh">` | Rộng `320px`, nền `#111827`, bo góc `16px` | Đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)` |
| Màn hình hiển thị | `<div class="man-hinh">` | Nền `#022c22`, chữ `#4ade80` | Phông monospace, căn phải, gồm `.phep-tinh` và `.ket-qua` (`34px`) |
| Nút số `0–9` và `.` | `.nut-so` | Nền `#25313f` | Nút `0` dùng `grid-column: span 2` |
| Nút phép tính | `.nut-phep-tinh` | Nền `#0d6efd` | `+`, `−`, `×`, `÷`, `%`, `( )` |
| Nút xóa `C` | `.nut-xoa` | Nền `#dc2626` | Xóa sạch biểu thức và kết quả về `0` |
| Nút bằng `=` | `.nut-bang` | Nền `#16a34a` | Tính và hiển thị kết quả biểu thức |

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
