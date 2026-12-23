# Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap)

Trang tổng quan quản lý học phần: thanh điều hướng bên trái, 4 thẻ số liệu (Sinh viên, Đã nộp, Chưa nộp, Điểm TB) kèm thanh tiến trình và danh sách tiến độ theo chương.

## Cấu trúc

```
ex30/
├── index.html
├── css/style.css
└── images/
    └── preview.png
```

## Kỹ thuật chính

- Bố cục `.row g-0` với sidebar cố định `position: sticky` rộng 230px, thu gọn về trên cùng ở màn hình nhỏ
- Thẻ số liệu dùng `md:col-3` + `contains-inline` (container query của Bootstrap 6), `role="progressbar"` kèm `aria-valuenow`
- Bảng tiến độ `list-group-flush` với `badge theme-*` theo trạng thái từng chương
- Thẻ ngữ nghĩa `aside`, `nav`, `main`, `header`, `section`, `article`, `footer`

## Cách chạy

Mở `index.html` bằng trình duyệt (cần mạng để tải CSS/JS Bootstrap từ CDN).

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 30](images/preview.png)