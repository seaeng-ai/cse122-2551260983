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

- `grid-template-areas: "banner banner banner" "menu main qc"` trên container `.khung-4-vung`.
- `grid-template-columns: 200px 1fr 160px` chia 3 cột; banner trải 3 cột.
- Vùng banner `<header class="banner">`: nền `#c62828` kết hợp ảnh `Nen_banner.jpg` (`background-blend-mode: multiply`), logo `LogoTT.gif` và tiêu đề "Hệ thống bài tập Lập trình Web" căn giữa bằng `display: flex; align-items: center; gap: 16px`.
- Vùng menu `<nav class="menu-doc">`: gradient `#C62828 → #8E0000`, 4 liên kết hiển thị dạng khối với viền dưới mảnh.
- Vùng nội dung `<main>`: nền `#FFFFFF`, tiêu đề "Bài tập HTML cơ bản", menu con ngang `.hop-vang` (nền `#FFE082`) và khung nội dung `.khung-nd`.
- Vùng quảng cáo `<aside class="quang-cao">`: rộng 160px, 2 banner xếp dọc `flex-direction: column; gap: 14px`.
- Quy tắc `@media (max-width: 700px)` gộp cả 4 vùng về 1 cột trên thiết bị di động.
- Kèm biến `:root` và khối dark mode ở cuối CSS.

## Cài đặt & Chạy

```bash
cd ex21
python -m http.server 8000
```

Mở trình duyệt tại `http://localhost:8000`; thu nhỏ cửa sổ dưới 700px để xem bố cục 1 cột.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 21](images/preview.png)
