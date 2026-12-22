# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu

Trang minh họa kỹ thuật Dark / Light Theme hiện đại: bảng màu khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối), kết hợp nút gạt Toggle Switch điều khiển bằng JavaScript và hiệu ứng chuyển màu mượt bằng `transition`.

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

- `:root` lưu các biến màu: `--nen`, `--the`, `--chu`, `--chu-phu`, `--xanh`, `--vien`.
- `body.toi` ghi đè lại bảng màu cho chế độ Tối.
- Nút gạt bắt sự kiện `change`, thêm/xóa lớp `.toi` trên `body` và đổi nhãn trạng thái.
- `transition: 0.4s` trên màu nền, chữ, viền để chuyển chế độ mượt mà.

## Cách chạy

Mở `index.html` bằng trình duyệt, bấm nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ Sáng và Tối.