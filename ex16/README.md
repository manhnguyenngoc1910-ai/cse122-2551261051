# Bài 16 (`ex16`) — Danh sách việc cần làm (To-do List)

Ứng dụng Quản lý danh sách việc cần làm (To-do List) với bộ đếm tự động, cho phép thêm việc mới, đánh dấu hoàn thành hoặc xoá bằng JavaScript.

## Cấu trúc thư mục

```text
ex16/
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

## Yêu cầu & Chức năng chính

1. **Phần đầu (`<header>`):** Nền tím đậm (`#6d28d9`), chữ trắng, tiêu đề *“Danh sách việc cần làm”* và mô tả phụ *“Thêm việc mới, đánh dấu hoàn thành hoặc xoá — tất cả bằng JavaScript.”*.
2. **Thanh nhập công việc mới:** Gồm 1 ô `<input>` và nút **“Thêm”** (`#6d28d9`). Khi nhập tên việc và bấm **Thêm** (hoặc nhấn phím `Enter`), công việc mới được thêm vào danh sách và ô nhập được xóa trắng.
3. **Danh sách công việc (`<ul>`):** Mỗi dòng công việc (`<li>`) gồm:
   - Ô đánh dấu vuông bo góc (`.o-kiem`) bên trái + Tên công việc ở giữa: khi bấm vào dòng công việc hoặc ô vuông, công việc đổi trạng thái hoàn thành (ô vuông tô tím `#6d28d9`, chữ bị gạch ngang `line-through` và chuyển màu xám `#9ca3af`).
   - Nút **“Xoá”** (nền hồng nhạt `#fde2e2`, chữ đỏ `#b91c1c`) bên phải: bấm vào sẽ xóa công việc đó khỏi danh sách.
4. **Chân danh sách (`.chan-trang`):** Tự động cập nhật dòng thống kê *“Còn X việc chưa hoàn thành”* sau mỗi thao tác thêm, xóa hoặc đánh dấu.

## Thông số thiết kế giao diện

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Khung ứng dụng | `<article class="ung-dung">` | Rộng `600px`, nền `#FFFFFF`, bo góc `12px` | `overflow: hidden; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.1);` |
| Thanh tiêu đề | `<header>` | Nền `#6d28d9`, chữ `#FFFFFF` | `padding: 18px 24px;` |
| Thanh nhập liệu | `<form class="thanh-nhap">` | Ô input `flex: 1`, nút `#6d28d9` | Dùng `<form>` để hỗ trợ tự động cả phím `Enter` và nút bấm |
| Mỗi mục công việc | `li` / `li.done` | Viền dưới `1px dashed #ede9fe` | Khi có `.done`: `.o-kiem` tô nền `#6d28d9`, `.ten-viec` có `text-decoration: line-through` |
| Nút Xoá | `<button class="nut-xoa">` | Nền `#fde2e2`, chữ `#b91c1c` | `border-radius: 6px; padding: 5px 12px;` |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex16/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
