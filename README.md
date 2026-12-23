# CSE122 - Bài tập HTML5 & Bootstrap 6

## Mô tả

Repository lưu trữ bài tập thực hành môn CSE122 (HTML chuyên sâu) của sinh viên Nguyễn Đắc Hải Anh - MSV 2551260983, Trường Đại học Thủy lợi.

Các bài tập tiêu biểu:

- `ex12`: In lịch tháng theo Ngày – Tháng – Năm chọn bằng JavaScript, đánh dấu Chủ nhật và ngày hiện tại.
- `ex13`: Đồng hồ số thời gian thực (giờ, phút, giây) cập nhật bằng `setInterval`.
- `ex14`: Trang "6 Kỳ quan thiên nhiên Việt Nam" dàn ảnh với Flexbox.
- `ex15`: Máy tính bỏ túi đơn giản (cộng, trừ, nhân, chia, xóa, tính).
- `ex16`: Ứng dụng To-do List thêm, đánh dấu hoàn thành và xóa việc.
- `ex17`: Form đăng ký có kiểm tra hợp lệ bằng JavaScript (hiển thị lỗi theo từng trường).
- `ex18`: Bài viết "Bông điên điển" với chữ cái đầu lớn (drop cap) và danh sách ẩm thực 2 cột.
- `ex19`: Trang địa danh "Mũi Né – Huyền bí và quyến rũ" với Grid 2 cột.
- `ex20`: Phòng thí nghiệm 13 hiệu ứng ảnh bằng CSS3 Filter, Transform và SVG Filter.
- `ex21`: Bố cục cổng thông tin 4 vùng bằng CSS Grid Areas (thay thế `<frameset>`).
- `ex22`: Chuyển đổi giao diện Sáng / Tối với CSS Variables và nút gạt JavaScript.
- `ex23`: Thư viện ảnh 6 danh thắng Việt Nam với hiệu ứng Hover Zoom và lớp phủ tên địa danh.
- `ex24`: Bảng giá dịch vụ 3 gói (Starter, Pro, Team) bằng CSS thuần, nổi bật gói giữa.
- `ex25`: Trang du lịch với Navbar & Grid (Bootstrap 5.3.3).
- `ex26`: Form đăng ký Câu lạc bộ Lập trình Web với Bootstrap 6.0.0-alpha.2 (Card, `.form-field`, radio/checkbox, nút `.btn-solid`, thông báo `.alert`).
- `ex27`: Trang "Danh lam thắng cảnh" với Card, Dialog và Accordion (Bootstrap 6.0.0-alpha.2).
- `ex28`: Trang "Khám phá điểm đến" với Carousel trình chiếu ảnh (tự chạy, nút điều hướng, chỉ báo, chú thích) và Tabs (Bootstrap 6.0.0-alpha.2, hỗ trợ dark mode).
- `ex29`: Bảng kết quả học tập với Table, Badge và Pagination (Bootstrap 6.0.0-alpha.2).
- `ex30`: Bảng điều khiển quản trị Admin Dashboard với Sidebar, thẻ KPI và danh sách tiến độ (Bootstrap 6.0.0-alpha.2).

## Cấu trúc thư mục

```text
cse122-2551260983/
├── ex01/ ... ex11/          # Bài tập các tuần trước
├── ex12/ ... ex24/          # Bài tập 12-24 (HTML5 + CSS3 + JavaScript)
│   (mỗi bài có index.html, css/style.css, js/script.js nếu cần
│    và images/preview.png chụp giao diện)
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
├── ex28/
│   ├── index.html
│   ├── css/style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       └── 3-thac-ban-gioc.jpg
├── ex29/
│   ├── index.html
│   ├── css/style.css
│   └── images/preview.png
├── ex30/
│   ├── index.html
│   ├── css/style.css
│   └── images/preview.png
├── screenshots/
│   ├── ex26.png
│   ├── ex27.png
│   └── ex28.png
├── .gitignore
└── README.md
```

## Hướng dẫn sử dụng

Mở trực tiếp file HTML bằng trình duyệt:

```powershell
start ex12/index.html
start ex16/index.html
start ex20/index.html
start ex26/index.html
start ex27/index.html
start ex28/index.html
start ex29/index.html
start ex30/index.html
```

Hoặc chạy máy chủ tĩnh tại thư mục gốc repository:

```powershell
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/exNN/` (NN = 12 ... 30).

- **ex12**: chọn Ngày, Tháng, Năm rồi bấm **In lịch** để hiển thị lịch tháng (Chủ nhật màu đỏ, hôm nay được tô nền).
- **ex13**: đồng hồ số giờ : phút : giây chạy theo thời gian thực của máy.
- **ex14**: trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam với ảnh và mô tả từng địa danh.
- **ex15**: máy tính với các phím số, 4 phép tính, nút C và nút =.
- **ex16**: nhập việc cần làm rồi bấm **Thêm**; tick để đánh dấu xong, bấm **Xóa** để bỏ việc.
- **ex17**: bấm **Đăng ký** với các trường khác nhau để xem thông báo lỗi đỏ và trạng thái xanh khi hợp lệ.
- **ex18**: bài viết Bông điên điển có drop cap và khung "Hương vị miền Nam" 2 cột.
- **ex19**: trang Mũi Né với ảnh làng chài bên trái và khung nội dung viền nét đứt bên phải.
- **ex20**: bấm từng nút Gray, Xray, …, Alpha để đổi hiệu ứng ảnh hoa hồng; nút đang bật có nền xanh.
- **ex21**: cổng thông tin 4 vùng Banner – Menu – Nội dung – Quảng cáo; thu nhỏ cửa sổ dưới 700px để xem 1 cột.
- **ex22**: bấm nút gạt góc trên bên phải để chuyển qua lại chế độ Sáng / Tối.
- **ex23**: rê chuột lên từng ảnh danh thắng để ảnh phóng to; trên ảnh có lớp phủ tên địa danh.
- **ex24**: bảng giá 3 gói, gói Pro ở giữa được tô viền tím và đẩy lên cao hơn.
- **ex26**: nhập Họ và tên, Mã sinh viên, Email, chọn Lớp, chọn Kỹ năng yêu thích, nhập Mục tiêu tham gia, giữ tick cam kết rồi bấm **Đăng ký ngay** để xem thông báo "Đăng ký thành công: ...". Bấm **Nhập lại** để xóa form và ẩn thông báo.
- **ex27**: bấm **Chi tiết** trên mỗi thẻ để mở hộp thoại lịch trình và giá vé (đóng bằng nút **Đóng**, nút X hoặc phím Esc). Bấm tiêu đề trong khối Câu hỏi thường gặp để mở/đóng nội dung; mở mục này thì mục kia tự động đóng.
- **ex28**: carousel tự trình chiếu 3 ảnh (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc) sau mỗi 5 giây; có thể bấm mũi tên trái/phải hoặc chấm chỉ báo để chuyển ảnh, di chuột vào carousel để tạm dừng. Bấm các tab **Giới thiệu**, **Lịch trình**, **Chi phí** để xem nội dung tương ứng. Trang tự chuyển giao diện tối khi hệ điều hành đang dùng dark mode.
- **ex29**: bảng kết quả học tập có sọc kẻ, tô đậm dòng khi rê chuột, huy hiệu trạng thái Đạt / Thi lại và thanh phân trang Trước / 1 / 2 / 3 / Sau.
- **ex30**: bảng điều khiển quản trị có thanh menu bên trái (Tổng quan, Sinh viên, Bài tập, Báo cáo), 4 thẻ chỉ số thống kê có thanh tiến độ và danh sách "Tiến độ theo chương" với huy hiệu trạng thái từng chương.

## Tác giả

- Họ và tên: Nguyễn Đắc Hải Anh
- Mã sinh viên: 2551260983
- Email: 2551260983@e.tlu.edu.vn
- GitHub: https://github.com/seaeng-ai/cse122-2551260983

## Ảnh chụp giao diện

![Bài 26 - Form đăng ký CLB Lập trình Web](screenshots/ex26.png)

![Bài 27 - Danh lam thắng cảnh](screenshots/ex27.png)

![Bài 28 - Khám phá điểm đến](screenshots/ex28.png)

![Bài 29 - Bảng dữ liệu sinh viên & Phân trang](screenshots/ex29.png)

![Bài 30 - Bảng điều khiển quản trị Admin Dashboard](screenshots/ex30.png)
