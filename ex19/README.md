# Bài 19 — Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Trang giới thiệu địa danh Mũi Né với bố cục 2 cột bằng CSS Grid:

- **Bố cục bài viết**: `<article class="bai-viet">` rộng 880px, `display: grid` với `grid-template-columns: 300px 1fr` và `gap: 28px`
- **Ảnh địa danh**: `images/muine.jpg` rộng 100%, bo góc 8px và đổ bóng `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2)`
- **Tiêu đề**: "Mũi Né – Huyền bí và quyến rũ" màu vàng đồng `#C9A227`, cỡ 28px, bóng đổ nổi khối `text-shadow`
- **Khung nội dung** `<div class="noi-dung">`: viền nét đứt màu cam `2px dashed #E07B00`, bo góc 8px, padding 20px, gồm 2 đoạn văn giới thiệu
- **Từ khóa nổi bật** `<span class="nhan-do">`: chữ đỏ `#C62828`, đậm `font-weight: 700` cho Phan Thiết và Hòn Rơm

## Cấu trúc

```
ex19/
├── index.html
├── css/style.css
├── images/muine.jpg
├── images/preview.png
└── README.md
```

## Cài đặt & Chạy

```bash
cd ex19
python -m http.server 8000
```

Mở trình duyệt tại `http://localhost:8000`.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 19](images/preview.png)
