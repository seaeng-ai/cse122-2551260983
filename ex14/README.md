# Bài 14 — 6 Kỳ quan thiên nhiên Việt Nam

Trang giới thiệu 6 kỳ quan thiên nhiên tiêu biểu của Việt Nam. Phần thân trang là lưới 3 cột gồm 6 thẻ, mỗi thẻ gồm ảnh, tên kỳ quan và đoạn mô tả ngắn — toàn bộ thẻ được sinh ra bằng JavaScript từ một mảng dữ liệu.

## Cấu trúc

- `index.html` — header xanh lá chữ vàng, đoạn giới thiệu in nghiêng và khung `<div id="luoi-ky-quan">` rỗng chờ JS đổ dữ liệu
- `css/style.css` — định dạng header, đoạn giới thiệu, lưới `grid-template-columns: repeat(3, 1fr)`, thẻ bo góc và dark mode
- `js/script.js` — mảng `danhSachKyQuan` gồm 6 đối tượng (tên, mô tả, đường dẫn ảnh, kích thước), dùng `createElement` để dựng từng thẻ
- `images/` — 6 ảnh minh họa (`1-vinh-ha-long.jpg` → `6-phong-nha.jpg`) và `preview.png` (ảnh chụp giao diện)

## Kỹ thuật chính

- CSS Grid `repeat(3, 1fr)` tạo lưới 3 cột, `object-fit: cover` cắt ảnh đồng đều chiều cao 150px
- JavaScript dựng toàn bộ DOM của các thẻ từ mảng dữ liệu bằng `document.createElement` và `appendChild`
- Responsive: 2 cột ở màn hình vừa, 1 cột ở màn hình nhỏ

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

![Giao diện bài 14](images/preview.png)
