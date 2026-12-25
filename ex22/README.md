# Bài 22: Chuyển đổi giao diện Sáng/Tối với CSS Variables & JS

## Giới thiệu

Trang minh họa kỹ thuật Dark/Light Theme hiện đại: bảng màu khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối), kết hợp nút gạt Toggle Switch điều khiển bằng JavaScript và hiệu ứng chuyển màu mượt bằng `transition`. Trang không sử dụng bất kỳ ảnh ngoài nào.

## Cấu trúc

```
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── preview.png
```

## Kỹ thuật chính

- `:root` khai báo 5 biến màu chế độ Sáng: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- `body.toi` ghi đè 5 biến cho chế độ Tối: `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- Thanh đầu trang `.thanh-dau`: bên trái tiêu đề "Chế độ Tối/Sáng", bên phải nút gạt hình viên thuốc `<button class="cong-gat">` 64px × 32px, bo tròn 999px.
- Chấm tròn giả lập bằng `::after`, dịch chuyển bằng `transform: translateX(32px)`.
- Nút gạt bắt sự kiện `click`, thêm/xóa lớp `.toi` trên `body` và cập nhật dòng trạng thái cuối trang (`aria-live="polite"`).
- Nội dung gồm 3 thẻ `<article class="the">`: Giới thiệu nguyên lý Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt. Mỗi thẻ nền `var(--the)`, viền `var(--vien)`, `border-radius: 10px`, `padding: 18px 20px`.
- `transition: background 0.3s` trên mọi thành phần để chuyển chế độ mượt mà.

## Cài đặt & Chạy

```bash
cd ex22
python -m http.server 8000
```

Mở trình duyệt tại `http://localhost:8000`, bấm nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ Sáng và Tối.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 22](images/preview.png)
