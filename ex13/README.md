# Bài 13 (`ex13`) — Đồng hồ điện tử thời gian thực

Trang web hiển thị đồng hồ số điện tử thời gian thực theo định dạng `hh:mm:ss` sử dụng các tệp ảnh chữ số LED (`00.gif` đến `09.gif`) và dấu hai chấm nhấp nháy (`haicham.gif`) trên nền đen `#000000`, kèm lời chào theo buổi.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif
│   ├── 01.gif
│   ├── 02.gif
│   ├── 03.gif
│   ├── 04.gif
│   ├── 05.gif
│   ├── 06.gif
│   ├── 07.gif
│   ├── 08.gif
│   ├── 09.gif
│   └── haicham.gif
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS; nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `js/script.js`: Toàn bộ JavaScript; nạp trước `</body>` bằng `<script src="js/script.js"></script>`.
- `images/`: Chứa các ảnh chữ số `00.gif`–`09.gif` và `haicham.gif`; gọi bằng đường dẫn tương đối (`images/...`).

## Chức năng chính

1. **Hiển thị đồng hồ `hh:mm:ss`:** Dùng 6 thẻ `<img>` cho 2 chữ số Giờ, 2 chữ số Phút, 2 chữ số Giây ngăn cách bởi 2 ảnh `haicham.gif` nhấp nháy mỗi giây.
2. **Cập nhật thời gian thực:** Sử dụng `setInterval(..., 1000)` để đọc thời gian hệ thống (`new Date()`) và cập nhật ảnh chữ số tương ứng.
3. **Lời chào theo thời gian:**
   - Trước 12:00: `Chào buổi sáng!`
   - Từ 12:00 đến trước 18:00: `Chào buổi chiều!`
   - Từ 18:00 trở đi: `Chào buổi tối!`

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Khung đồng hồ | `<div class="mat-dong-ho">` | Nền `#000000`, viền `3px solid #1e293b`, bo góc `10px` | Bố cục `inline-flex`, `gap: 6px`, `padding: 18px 24px` |
| Ảnh chữ số & dấu `:` | `.mat-dong-ho img` | Cao `64px` (`44px` khi màn hình `<= 480px`) | Dấu hai chấm nhấp nháy theo giây |
| Lời chào | `<p class="loi-chao">` | Chữ `#c62828`, cỡ `20px` | Font `"Times New Roman", Times, serif`, `font-style: italic` |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex13/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
