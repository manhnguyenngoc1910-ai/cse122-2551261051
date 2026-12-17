# Bài 20 (`ex20`) — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Trang web thử nghiệm 13 hiệu ứng ảnh hiện đại bằng **CSS3 Filter**, **Transform**, **Mask** và **SVG Filter** thay thế cho `IE Filter` cũ, sử dụng phông chữ `"Times New Roman", Times, serif`.

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài, chứa khung trưng bày ảnh, thanh 13 nút điều khiển, SVG filter (`#wave-filter`) và đoạn script xử lý chuyển hiệu ứng.
- `css/style.css`: Toàn bộ CSS (bố cục, màu sắc, chuyển động mượt `transition` và 13 lớp hiệu ứng); nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `images/hoahong.gif`: Ảnh minh họa hoa hồng; gọi bằng đường dẫn tương đối (`images/hoahong.gif`).

## Chức năng chính

1. **Khung trưng bày ảnh (`.khung-anh`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` cùng dòng chữ nghệ thuật *“Special For You”* in nghiêng với hiệu ứng chuyển sắc vàng ánh kim (`linear-gradient`).
2. **Thanh điều khiển 13 nút hiệu ứng (`.thanh-nut`):**
   - `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
3. **Tương tác mượt:** Mặc định nút `Gray` được chọn (`grayscale(1)`). Khi bấm nút bất kỳ, nút đó sáng màu xanh `#0d6efd` và ảnh chuyển sang hiệu ứng tương ứng với `transition`.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Phông chữ toàn trang | `body`, `.nut` | `"Times New Roman", Times, serif` | Nền trang tối `#0b1115` |
| Khung trưng bày ảnh | `<section class="khung-anh">` | Rộng `440px`, nền `#1c2226`, bo góc `12px` | Chữ *Special For You* dùng `linear-gradient` vàng ánh kim |
| Nút đang chọn | `.nut.active` | Nền `#0d6efd`, chữ `#ffffff` | Bo góc `8px`, `padding: 9px 16px` |
| Chuyển động hiệu ứng | `.doi-tuong-anh` | `0.35s ease` | Chuyển mượt `filter`, `transform`, `opacity` |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex20/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
