# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu

Trang web thử nghiệm 13 hiệu ứng ảnh sử dụng CSS3 Filter, CSS Transform và bộ lọc SVG. Nút đang bật sáng màu xanh, ảnh chuyển hiệu ứng mượt bằng `transition`.

## Cấu trúc

```
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.jpg
    └── preview.png
```

## Các hiệu ứng

| Nút | Kỹ thuật |
|---|---|
| Gray | `filter: grayscale(1)` |
| Xray | `grayscale + invert + contrast` |
| Invert | `filter: invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | `brightness + drop-shadow` |
| Shadow / BoldShadow | `box-shadow` |
| DropShadow | `filter: drop-shadow()` |
| Blur | `filter: blur(6px)` |
| Wave | Bộ lọc SVG `feTurbulence + feDisplacementMap` tạo gợn sóng |
| Mask | `mask` dạng radial-gradient |
| Alpha | `opacity: 0.4` |

Chữ "Special For You" dùng `background: linear-gradient` kết hợp `background-clip: text` để tạo màu vàng ánh kim.

## Cách chạy

Mở `index.html` bằng trình duyệt, bấm từng nút trên thanh điều khiển để xem ảnh đổi hiệu ứng.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn