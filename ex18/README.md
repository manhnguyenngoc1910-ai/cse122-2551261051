# Bài 18 (`ex18`) — Bông điên điển & Danh sách ẩm thực 2 cột

Trang web trình bày bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** với bố cục 2 cột (tỉ lệ `2fr : 1fr`), chữ cái đầu phóng to (Drop Cap) và hộp chuyên đề **“Hương vị miền Nam”** chia danh sách 2 cột.

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Diendien.jpg
└── README.md
```

### Vai trò từng tệp

- `index.html`: Trang chính của bài.
- `css/style.css`: Toàn bộ CSS; nạp trong `<head>` bằng `<link rel="stylesheet" href="css/style.css">`.
- `images/`: Chứa ảnh minh họa `Diendien.jpg`; gọi bằng đường dẫn tương đối (`images/Diendien.jpg`).

## Nội dung hiển thị

1. **Tiêu đề chính 2 dòng:**
   - Dòng trên: *“Bông điên điển”* (`30px`, đậm, `#E65100`).
   - Dòng dưới: *“Món ngon mùa nước nổi”* (`0.6em`, nét thường, `#E65100`).
2. **Phần bài viết (2 cột tỉ lệ `2fr : 1fr`):**
   - Cột trái: 2 đoạn văn giới thiệu về bông điên điển; đoạn 1 có chữ cái đầu `M` phóng to (Drop Cap `3rem`, `#E65100`).
   - Cột phải: Ảnh `images/Diendien.jpg` bo góc `8px`.
3. **Hộp phụ “Hương vị miền Nam” (`<aside>`):**
   - Viền xanh lá `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng, danh sách 7 đặc sản chia thành 2 cột.

## Thông số thiết kế giao diện

| Thành phần giao diện | Thẻ HTML5 / Selector | Mã màu & Kích thước | Kỹ thuật định dạng & Ghi chú |
| --- | --- | --- | --- |
| Tiêu đề chính | `<h1>...<span>...</span></h1>` | Chữ `#E65100`, cỡ `30px` | `h1 span { display: block; font-size: 0.6em; font-weight: 400; }` |
| Khung bài báo | `<div class="cot-bai">` | Tỉ lệ `2fr 1fr`, `gap: 24px` | `display: grid; grid-template-columns: 2fr 1fr;` |
| Drop Cap đoạn 1 | `.cot-bai p:first-of-type::first-letter` | Chữ `#E65100`, cỡ `3rem` | Chỉ áp dụng cho đoạn văn đầu tiên nhờ `:first-of-type` |
| Hộp phụ | `<aside class="huong-vi">` | Viền `2px solid #2E7D32`, nền `#f4fbf4` | Danh sách `<ul>` chia 2 cột (`columns: 2; column-gap: 32px;`) |

## Quy tắc đặt tên nộp bài

- Thư mục bài nằm trong repository `cse122-<mã sinh viên>/ex18/`.
- Mọi thư mục, tệp đặt bằng **tiếng Anh**, chữ thường, nối bằng dấu gạch ngang, không dấu cách (không dùng tiếng Việt kể cả không dấu).

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
