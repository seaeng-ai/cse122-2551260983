# Bài 15 — Máy tính bỏ túi (Calculator)

Trang mô phỏng một máy tính bỏ túi hoạt động thực thụ: màn hình 2 dòng (biểu thức đang nhập + kết quả) và bàn phím lưới 4 cột × 5 hàng. Biểu thức được tính bằng bộ phân tích tự viết, không dùng `eval`.

## Cấu trúc

- `index.html` — vỏ máy `.may-tinh`, màn hình `.man-hinh` (`.phep-tinh` + `.ket-qua`) và 19 nút bấm gắn `data-ky-tu`
- `css/style.css` — vỏ máy 320px nền #111827, màn hình #022c22 chữ #4ade80, bàn phím `grid-template-columns: repeat(4, 1fr)`, nút 0 chiếm 2 cột bằng `grid-column: span 2`
- `js/script.js` — lắng nghe sự kiện click từng nút, cập nhật biểu thức, phân tích token và tính giá trị biểu thức an toàn (ưu tiên × ÷ % trước + −, hỗ trợ ngoặc và số âm)

## Kỹ thuật chính

- CSS Grid `repeat(4, 1fr)` cho bàn phím; `grid-column: span 2` cho nút số 0
- `tachToken()` tách chuỗi thành số và toán tử; `tinhGiaTri()` dùng hàm đệ quy `tinhTong` → `tinhTich` → `tinhSo` để đúng thứ tự ưu tiên phép tính
- Chia cho 0 hoặc biểu thức sai hiển thị `Lỗi` thay vì làm treo trang
- Màu nút theo nhóm: số #25313f, phép tính #0d6efd, C #dc2626, = #16a34a

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn

![Giao diện bài 15](images/preview.png)
