# Bài 19 (`ex19`) — Mũi Né – Huyền bí và quyến rũ

Trang web giới thiệu địa danh **Mũi Né – Huyền bí và quyến rũ** với bố cục 2 cột: ảnh Mũi Né bo góc có bóng đổ ở cột trái (`300px`), tiêu đề đổ bóng nổi khối và khung nội dung viền nét đứt màu cam ở cột phải.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── muine.jpg
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS; nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `images/muine.jpg`: Ảnh minh họa Mũi Né; gọi bằng đường dẫn tương đối (`images/muine.jpg`).

## Nội dung hiển thị

1. **Cột trái (`300px`):** Ảnh `images/muine.jpg` bo góc `8px` kèm hiệu ứng bóng đổ (`box-shadow`).
2. **Cột phải:**
   - Tiêu đề *“Mũi Né – Huyền bí và quyến rũ”* màu vàng đồng (`#C9A227`), cỡ `28px`, có `text-shadow`.
   - Khung nội dung viền nét đứt (`2px dashed #E07B00`, bo góc `8px`) gồm 2 đoạn văn giới thiệu về Phan Thiết và Hòn Rơm.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Bố cục 2 cột | `<main class="khung-trang">` | Cột trái `300px`, cột phải `1fr`, `gap: 28px` | `display: grid; grid-template-columns: 300px 1fr;` |
| Ảnh Mũi Né | `.cot-trai img` | Rộng `100%`, bo góc `8px` | `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16);` |
| Tiêu đề | `.cot-phai h1` | Chữ `#C9A227`, cỡ `28px` | `text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.25);` |
| Khung nội dung | `.khung-noi-dung` | Viền `2px dashed #E07B00`, bo góc `8px` | `padding: 18px 22px;`, chữ nhấn mạnh `#d32f2f` |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex19/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
