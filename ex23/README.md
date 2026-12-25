# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Thư viện ảnh 6 danh thắng Việt Nam (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) trình bày trên lưới 3 cột. Khi rê chuột, ảnh phóng to mượt mà; tên địa danh nổi trên lớp phủ gradient.

## Cấu trúc

```
ex23/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── preview.png
```

## Kỹ thuật chính

- Lưới `display: grid; grid-template-columns: repeat(3, 1fr)`.
- Khung ảnh `.o-anh` dùng `overflow: hidden` + `border-radius` để cắt tràn ảnh khi phóng to.
- `.o-anh:hover img { transform: scale(1.12) }` với `transition` 0,45 giây tạo hiệu ứng zoom mượt.
- Lớp phủ `.lop-phu` dùng `position: absolute` đặt đáy ảnh với nền `linear-gradient` từ đậm sang trong suốt.
- Hỗ trợ bàn phím qua `tabindex="0"` + `.o-anh:focus-visible img`.
- Responsive 2 cột dưới 960px, 1 cột dưới 560px; dark mode nằm cuối CSS.

## Cài đặt & Chạy

```bash
cd ex23
python -m http.server 8000
```

Rồi mở http://localhost:8000 trên trình duyệt, rê chuột lên từng ảnh để xem hiệu ứng phóng to.

## Giao diện

![Giao diện Bài 23 – Thư viện ảnh nghệ thuật Hover Zoom](images/preview.png)

## Tác giả / Liên hệ

- Họ tên: Nguyễn Đắc Hải Anh
- MSSV: 2551260983
- Email: 2551260983@e.tlu.edu.vn