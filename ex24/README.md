# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu

Bảng giá khoá học 3 gói (Starter, Pro, Team) xây dựng hoàn toàn bằng CSS thuần, không dùng framework. Gói Pro ở giữa được làm nổi bật bằng viền tím, đẩy lên cao và đổ bóng.

## Cấu trúc

```
ex24/
├── index.html
├── css/
│   └── style.css
└── images/
    └── preview.png
```

## Kỹ thuật chính

- Lưới 3 cột `display: grid; grid-template-columns: repeat(3, 1fr)`.
- Mỗi thẻ dùng Flexbox dọc với `<ul class="tinh-nang">` nhận `flex: 1` để 3 nút CTA luôn thẳng hàng ở đáy.
- `font-variant-numeric: tabular-nums` căn thẳng chữ số của giá.
- Gói nổi bật `.plan.hot`: viền `#4f46e5`, `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)` và nhãn "Phổ biến nhất".
- Trạng thái `:hover`, `:active`, `:focus-visible` cho nút CTA; responsive 1 cột dưới 960px; `prefers-reduced-motion`; dark mode nằm cuối CSS.

## Cài đặt & Chạy

```bash
cd ex24
python -m http.server 8000
```

Rồi mở http://localhost:8000 trên trình duyệt để xem bảng giá; thu nhỏ cửa sổ dưới 960px để xem bố cục 1 cột.

## Giao diện

![Giao diện Bài 24 – Bảng giá khoá học 3 gói](images/preview.png)

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn