# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Ứng dụng lịch vạn niên: nhập Ngày, Tháng, Năm vào biểu mẫu rồi bấm **In lịch**, tờ lịch hiển thị Năm, Tháng, Ngày và **thứ trong tuần** (định dạng tiếng Việt). Dòng lời chào tự đổi theo buổi: sáng, chiều hoặc tối.

## Kỹ thuật

- `new Date(year, monthIndex, day)` — dựng ngày từ ba ô nhập
- `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` — tên thứ tiếng Việt
- Sự kiện `submit` của biểu mẫu, chặn tải lại trang bằng `event.preventDefault()`
- Ảnh nền `images/Nen.gif` lặp toàn trang

## Cấu trúc

- `index.html` — tờ lịch và biểu mẫu tra cứu
- `css/style.css` — định dạng theo bảng thông số thiết kế, hỗ trợ dark mode
- `js/script.js` — xử lý ngày tháng và lời chào
- `images/Nen.gif` — ảnh nền lặp
- `images/preview.png` — ảnh chụp giao diện

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

![Giao diện bài 12](images/preview.png)
