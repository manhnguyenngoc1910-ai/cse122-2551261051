# Bài 21 (`ex21`) — Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang web xây dựng bố cục cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) bằng `grid-template-areas` thay thế thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` gộp về 1 cột trên thiết bị di động và sử dụng phông chữ `"Times New Roman", Times, serif`.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS; nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `images/`: Chứa các ảnh `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`; gọi bằng đường dẫn tương đối.

## Bố cục 4 vùng (CSS Grid Areas)

1. **Vùng Banner (`grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, hiển thị logo `images/LogoTT.gif` và tiêu đề *“Hệ thống bài tập Lập trình Web”*.
2. **Vùng Menu dọc bên trái (`grid-area: menu`, rộng `200px`):** Nền chuyển sắc đỏ `#C62828 → #8E0000`, gồm 4 mục liên kết:
   - `Ngôn ngữ HTML`
   - `Ngôn ngữ JavaScript`
   - `Các đối tượng trong JavaScript`
   - `CSS và bố cục hiện đại`
3. **Vùng Nội dung chính (`grid-area: main`):** Hiển thị tiêu đề *“Bài tập HTML cơ bản”*, thanh chủ đề nền vàng nhạt (`#ffe082`) và khung nội dung giới thiệu.
4. **Vùng Quảng cáo (`grid-area: qc`):** Cột phải rộng `180px` hiển thị 2 ảnh `images/Qcao01.gif` và `images/Qcao02.gif`.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Lưới tổng thể | `.cong-thong-tin` | `200px 1fr 180px` | `grid-template-areas: "banner banner banner" "menu main qc";`, `@media (max-width: 768px)` gộp 1 cột |
| Phông chữ | `body` | `"Times New Roman", Times, serif` | Đảm bảo hiển thị chuẩn tiếng Việt |
| Banner | `.vung-banner` | Nền `#C62828` + `Nen_banner.jpg`, chữ `#ffffff` | `display: flex; align-items: center; gap: 16px;` |
| Menu dọc | `.vung-menu` | `linear-gradient(180deg, #C62828, #8E0000)` | Chữ `#ffffff`, viền phân cách mờ giữa các mục |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex21/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
