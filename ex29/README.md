# Bài 29 — Bảng dữ liệu sinh viên & Phân trang (Bootstrap)

Trang bảng kết quả học tập xây dựng với Bootstrap: bảng 5 sinh viên có sọc xen kẽ, nhãn trạng thái (Đạt / Thi lại) và thanh phân trang dạng viên thuốc.

## Cấu trúc

```
ex29/
├── index.html
├── css/style.css
└── images/
    └── preview.png
```

## Kỹ thuật chính

- Bảng `table-striped table-hover` trong `.table-responsive` để cuộn ngang trên màn hình nhỏ
- `thead data-bs-theme="dark"` làm nổi bật dòng tiêu đề; `badge theme-success` / `theme-warning` cho trạng thái
- Thanh phân trang `.pagination` bo tròn 999px, nút trang hiện tại `aria-current="page"`
- Thẻ ngữ nghĩa `main`, `section`, `header`, `nav`, `footer` và `aria-label` cho phân trang

## Cách chạy

Mở `index.html` bằng trình duyệt (cần mạng để tải CSS/JS Bootstrap từ CDN).

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

## Giao diện

![Giao diện bài 29](images/preview.png)