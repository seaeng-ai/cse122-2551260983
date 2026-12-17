# CSE122 - Bài tập HTML5 & Bootstrap 6

## Mô tả

Repository lưu trữ bài tập thực hành môn CSE122 (HTML chuyên sâu) của sinh viên Nguyễn Đắc Hải Anh - MSV 2551260983, Trường Đại học Thủy lợi.

Các bài tập tiêu biểu:

- `ex25`: Trang du lịch với Navbar & Grid (Bootstrap 5.3.3).
- `ex26`: Form đăng ký Câu lạc bộ Lập trình Web với Bootstrap 6.0.0-alpha.2 (Card, `.form-field`, radio/checkbox, nút `.btn-solid`, thông báo `.alert`).
- `ex27`: Trang "Danh lam thắng cảnh" với Card, Dialog và Accordion (Bootstrap 6.0.0-alpha.2).

## Cấu trúc thư mục

```text
cse122-2551260983/
├── ex01/ ... ex11/          # Bài tập các tuần trước
├── ex25/
│   ├── index.html
│   └── css/style.css
├── ex26/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex27/
│   ├── index.html
│   ├── css/style.css
│   └── images/
│       ├── 2-son-doong.jpg
│       ├── 5-mekong.jpg
│       └── 6-phong-nha.jpg
├── screenshots/
│   ├── ex26.png
│   └── ex27.png
├── .gitignore
└── README.md
```

## Hướng dẫn sử dụng

Mở trực tiếp file HTML bằng trình duyệt:

```powershell
start ex26/index.html
start ex27/index.html
```

Hoặc chạy máy chủ tĩnh tại thư mục gốc repository:

```powershell
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/ex26/` hoặc `http://localhost:8000/ex27/`.

- **ex26**: nhập Họ và tên, Mã sinh viên, Email, chọn Lớp, chọn Kỹ năng yêu thích, nhập Mục tiêu tham gia, giữ tick cam kết rồi bấm **Đăng ký ngay** để xem thông báo "Đăng ký thành công: ...". Bấm **Nhập lại** để xóa form và ẩn thông báo.
- **ex27**: bấm **Chi tiết** trên mỗi thẻ để mở hộp thoại lịch trình và giá vé (đóng bằng nút **Đóng**, nút X hoặc phím Esc). Bấm tiêu đề trong khối Câu hỏi thường gặp để mở/đóng nội dung; mở mục này thì mục kia tự động đóng.

## Tác giả

- Họ và tên: Nguyễn Đắc Hải Anh
- Mã sinh viên: 2551260983
- Email: 2551260983@e.tlu.edu.vn
- GitHub: https://github.com/seaeng-ai/cse122-2551260983

## Ảnh chụp giao diện

![Bài 26 - Form đăng ký CLB Lập trình Web](screenshots/ex26.png)

![Bài 27 - Danh lam thắng cảnh](screenshots/ex27.png)
