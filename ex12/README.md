# Bài 12 (`ex12`) — In lịch vạn niên

Trang web mô phỏng tờ lịch xé hằng ngày (lịch vạn niên), tự động hiển thị ngày hiện tại và lời chào theo buổi, đồng thời cho phép người dùng nhập ngày/tháng/năm bất kỳ để tra cứu thứ tương ứng.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Chức năng chính

1. **Khởi tạo mặc định:** Khi mở trang, tự động lấy ngày/tháng/năm hiện tại để điền vào form và hiển thị lên tờ lịch.
2. **Lời chào theo thời gian:** Tự động cập nhật theo giờ hệ thống:
   - Trước 12:00: `Chào buổi sáng!`
   - Từ 12:00 đến trước 18:00: `Chào buổi chiều!`
   - Từ 18:00 trở đi: `Chào buổi tối!`
3. **Tra cứu và in tờ lịch:** Người dùng nhập `Ngày` (1–31), `Tháng` (1–12), `Năm` (1–9999) rồi nhấn nút **In lịch** để cập nhật năm, tháng, ngày và thứ trong tuần (`Chủ nhật` – `Thứ bảy`).
4. **Kiểm tra hợp lệ:** Kiểm tra ngày tháng năm thực tế (ví dụ: ngày 30/02 hoặc 31/04); nếu không hợp lệ sẽ hiển thị thông báo lỗi ở `<p id="thong-bao-loi">`.

## Thông số thiết kế giao diện

| Thành phần | Selector / Thẻ | Mã màu & Kích thước | Ghi chú định dạng |
| --- | --- | --- | --- |
| Khung bài | `<main class="khung-bai">` | Rộng `420px`, nền `rgba(255, 255, 255, 0.94)`, bo góc `10px` | Căn giữa trang, đổ bóng `0 8px 28px rgba(15, 23, 42, 0.1)` |
| Tờ lịch | `<div class="to-lich">` | Viền `1px solid #cccccc`, nền `#ffffff`, bo góc `6px` | Font `"Times New Roman", Times, serif` |
| Năm / Ngày | `.nam`, `.ngay` | Chữ `#c62828` | `.nam` cỡ `16px`; `.ngay` cỡ `52px`, in đậm |
| Tháng / Thứ | `.thang`, `.thu` | Chữ `#1565c0` | `.thang` cỡ `22px`; `.thu` cỡ `20px` |
| Lời chào | `<p class="chao">` | Chữ `#c62828`, cỡ `17px` | `font-style: italic`, font Times New Roman |
| Biểu mẫu nhập | `<form id="form-lich">` | Viền `2px solid #1565c0`, bo góc `8px` | Bố cục flex ngang (`gap: 10px`), tự xuống dòng khi `<= 440px` |
| Nút In lịch | `<button class="nut-in">` | Nền `#546e7a` (hover `#455a64`), chữ `#ffffff` | Cao `44px`, rộng tối thiểu `56px`, bo góc `6px` |

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt web hoặc chạy qua tiện ích **Live Server** trong VS Code.
