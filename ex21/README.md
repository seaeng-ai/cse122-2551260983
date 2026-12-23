# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu

Trang cổng thông tin 4 vùng (Banner, Menu, Nội dung, Quảng cáo) xây dựng bằng CSS Grid, khai báo bản đồ vùng `grid-template-areas` thay thế hoàn toàn thẻ `<frameset>` lỗi thời.

## Cấu trúc

```
ex21/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── preview.png
```

## Kỹ thuật chính

- `grid-template-areas: "banner banner banner" "menu noi-dung quang-cao"` trên container `.cua-thong-tin`.
- `grid-template-columns: 220px 1fr 200px` chia 3 cột; banner trải 3 cột.
- Vùng banner: nền `#c62828` kết hợp ảnh `Nen_banner.jpg` (`background-blend-mode: multiply`).
- Quy tắc `@media (max-width: 700px)` gộp cả 4 vùng về 1 cột trên thiết bị di động.
- Kèm biến `:root` và khối dark mode ở cuối CSS.

## Cách chạy

Mở `index.html` bằng trình duyệt; thu nhỏ cửa sổ dưới 700px để xem bố cục 1 cột.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn