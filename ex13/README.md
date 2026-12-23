# Bài 13 — Đồng hồ điện tử thời gian thực (setInterval)

Đồng hồ điện tử kiểu LED 7 thanh hiển thị giờ – phút – giây theo thời gian thực. Mỗi chữ số là một ảnh GIF (`00.gif` → `09.gif`), dấu hai chấm nhấp nháy bằng ảnh `haicham.gif`, kèm lời chào đổi theo buổi trong ngày.

## Cấu trúc

- `index.html` — khung đồng hồ nền đen với 8 ảnh (6 chữ số + 2 dấu hai chấm) và khung lời chào
- `css/style.css` — định dạng khung đen, hiệu ứng nhấp nháy, hỗ trợ dark mode
- `js/script.js` — tách hàng chục / hàng đơn vị rồi ánh xạ sang ảnh GIF, cập nhật bằng `setInterval(capNhat, 1000)`
- `images/` — `00.gif` → `09.gif` và `haicham.gif`, cộng `preview.png` (ảnh chụp giao diện)

## Kỹ thuật chính

- `Math.floor(n / 10)` lấy hàng chục, `n % 10` lấy hàng đơn vị của giờ, phút, giây
- `setInterval(capNhat, 1000)` cho đồng hồ tự nhảy mỗi giây
- Lời chào theo giờ hệ thống: sáng (trước 12h), chiều (12h → 18h), tối (từ 18h)

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

![Giao diện bài 13](images/preview.png)
