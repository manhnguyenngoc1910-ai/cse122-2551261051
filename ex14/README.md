# Bài 14 (`ex14`) — 6 kỳ quan thiên nhiên Việt Nam

Trang web giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam trình bày theo dạng lưới thẻ (3 cột × 2 hàng).

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── ha-long-bay.jpg
│   ├── son-doong-cave.jpg
│   ├── ban-gioc-waterfall.jpg
│   ├── fansipan.jpg
│   ├── mekong-delta.jpg
│   └── phong-nha-cave.jpg
└── README.md
```

## Nội dung hiển thị

1. **Vịnh Hạ Long:** Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.
2. **Hang Sơn Đoòng:** Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.
3. **Thác Bản Giốc:** Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.
4. **Fansipan:** “Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.
5. **Đồng bằng sông Cửu Long:** Vựa lúa, miệt vườn sông nước trù phú miền Nam.
6. **Động Phong Nha:** Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Dải tiêu đề | `<header>` | Nền `#2E7D32`, chữ `#FFEB3B` | `text-align: center; padding: 18px;` |
| Đoạn dẫn nhập | `<p class="dan-nhap">` | Chữ `#1b5e20`, viền dưới `#e0e6df` | `font-style: italic; padding: 14px 24px;` |
| Lưới 6 kỳ quan | `<main class="luoi-ky-quan">` | 3 cột `repeat(3, 1fr)`, `gap: 18px` | `padding: 20px 24px;` |
| Mỗi thẻ kỳ quan | `<article class="the">` | Viền `1px solid #e0e6df`, bo góc `8px` | Ảnh cao `150px`, `object-fit: cover`, `border-bottom: 3px solid #2E7D32` |

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
