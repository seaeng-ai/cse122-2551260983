# Bài 16 — Danh sách việc cần làm (To-do List)

Ứng dụng quản lý danh sách việc cần làm: nhập tên việc rồi bấm **Thêm** (hoặc phím Enter), bấm vào dòng việc để đánh dấu hoàn thành (gạch ngang), bấm **Xóa** để bỏ việc ra khỏi danh sách. Chân trang luôn cập nhật số việc chưa hoàn thành.

## Cấu trúc

- `index.html` — khung `.ung-dung` gồm header tím, form nhập liệu, danh sách `<ul>` với 3 việc mẫu và chân trang đếm việc
- `css/style.css` — khung 600px nền trắng bo góc 12px, header #6d28d9, viền dashed #ede9fe giữa các dòng việc, trạng thái `.done` gạch ngang chữ
- `js/script.js` — thêm việc mới, xóa việc, bật/tắt trạng thái hoàn thành và cập nhật bộ đếm

## Kỹ thuật chính

- `<form>` + `submit` để nút **Thêm** và phím Enter dùng chung một luồng xử lý, `preventDefault()` chặn tải lại trang
- `document.createElement` dựng từng dòng việc mới; gán sự kiện cho cả việc có sẵn lẫn việc mới bằng một hàm chung
- `classList.toggle('done')` chuyển trạng thái hoàn thành, CSS dùng `.done` để tô ô kiểm và gạch ngang tên việc
- Bộ đếm dùng `querySelectorAll('li:not(.done)')` đếm việc chưa xong sau mỗi thao tác

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

![Giao diện bài 16](images/preview.png)
