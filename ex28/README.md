# Bài 28 — Khám phá điểm đến (Bootstrap)

Trang giới thiệu du lịch xây dựng với Bootstrap: trình chiếu ảnh 3 điểm đến (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc), thanh tab Giới thiệu / Lịch trình / Chi phí và giao diện sáng/tối tự động.

## Cấu trúc

```
ex28/
├── index.html
├── css/style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── preview.png
```

## Kỹ thuật chính

- Carousel với nút điều hướng riêng và chỉ báo 3 ảnh, tự động chuyển ảnh
- Tab điều hướng `<nav>` kết hợp `data-bs-toggle="tab"` để đổi nội dung
- Thẻ ngữ nghĩa `header`, `main`, `section`, `nav`, `footer` và `aria-label` cho các vùng
- CSS biến `:root` + `@media (prefers-color-scheme: dark)` để đổi màu theo hệ điều hành

## Cách chạy

Mở `index.html` bằng trình duyệt (cần mạng để tải CSS/JS Bootstrap từ CDN).

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 28](images/preview.png)