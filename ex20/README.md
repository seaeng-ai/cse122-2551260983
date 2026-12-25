# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu

Trang web thử nghiệm 13 hiệu ứng ảnh sử dụng CSS3 Filter, CSS Transform và bộ lọc SVG. Nút đang bật sáng màu xanh `#0d6efd`, ảnh chuyển hiệu ứng mượt bằng `transition`. Mặc định nút Gray được chọn, ảnh hiển thị dưới dạng xám (`grayscale(1)`).

## Cấu trúc

```
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── preview.png
```

## Các hiệu ứng

| Nút | Kỹ thuật |
|---|---|
| Gray | `filter: grayscale(1)` |
| Xray | `filter: invert(1) grayscale(1)` |
| Invert | `filter: invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | `filter: drop-shadow(0 0 14px #ffd700)` |
| Shadow | `filter: drop-shadow(4px 4px 6px rgba(0, 0, 0, 0.5))` |
| BoldShadow | `filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.8))` |
| DropShadow | `filter: drop-shadow(12px 12px 16px rgba(0, 0, 0, 0.4))` |
| Blur | `filter: blur(3px)` |
| Wave | Bộ lọc SVG `feTurbulence + feDisplacementMap` kết hợp `skewX(6deg)` |
| Mask | `filter: contrast(1.8) brightness(0.85)` |
| Alpha | `opacity: 0.4` |

Chữ "Special For You" dùng `background: linear-gradient` kết hợp `background-clip: text` để tạo màu vàng ánh kim, in nghiêng.

## Cài đặt & Chạy

```bash
cd ex20
python -m http.server 8000
```

Mở trình duyệt tại `http://localhost:8000`, bấm từng nút trên thanh điều khiển để xem ảnh đổi hiệu ứng.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 20](images/preview.png)
