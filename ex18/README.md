# Bài 18 — Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

Trang bài báo về bông điên điển với bố cục 2 cột:

- **Bố cục bài báo**: `display: grid; grid-template-columns: 2fr 1fr;` với gap 24px
- **Drop Cap**: chữ cái đầu đoạn văn đầu tiên phóng to 3rem, màu cam `#E65100` bằng `p:first-of-type::first-letter`
- **Cột phải**: ảnh bông điên điển bo góc 8px + hộp phụ `<aside>` "Hương vị miền Nam" (viền xanh 2px `#2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng) chứa danh sách 7 món chia 2 cột bằng `columns: 2`

## Cấu trúc

```
ex18/
├── index.html
├── css/style.css
├── images/diendien.jpg
├── images/preview.png
└── README.md
```

## Cách chạy

Mở `index.html` bằng trình duyệt.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 18](images/preview.png)
