# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu "Đăng ký tài khoản" kiểm tra dữ liệu ngay phía trình duyệt:

- **Họ và tên**: không để trống, tối thiểu 2 ký tự
- **Email**: đúng định dạng (có @ và tên miền phía sau)
- **Mật khẩu**: ít nhất 6 ký tự
- **Xác nhận mật khẩu**: không rỗng và khớp với mật khẩu

Phản hồi trực quan: ô không hợp lệ chuyển viền đỏ `#dc2626` + nền `#fef2f2` kèm lý do lỗi; ô hợp lệ chuyển viền xanh `#16a34a` kèm dòng "Hợp lệ". Kiểm tra ngay khi bấm nút **Đăng ký** và khi gõ sửa từng ô (sự kiện `input`).

## Cấu trúc

```
ex17/
├── index.html
├── css/style.css
├── js/script.js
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

![Giao diện bài 17](images/preview.png)
