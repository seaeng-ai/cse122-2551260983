const danhSachKyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    moTa: 'Gần 2.000 hòn đảo đá vôi lớn nhỏ nhấp nhô trên mặt nước xanh ngọc, được UNESCO công nhận là Di sản thiên nhiên thế giới.',
    anh: 'images/1-vinh-ha-long.jpg',
    rong: 1280,
    cao: 855,
    noiDungAlt: 'Vịnh Hạ Long với những hòn đảo đá vôi trên mặt nước xanh'
  },
  {
    ten: 'Hang Sơn Đoòng',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, bên trong có cả rừng cây và dòng sông ngầm riêng.',
    anh: 'images/2-son-doong.jpg',
    rong: 768,
    cao: 1024,
    noiDungAlt: 'Cửa hang Sơn Đoòng nhìn từ bên trong'
  },
  {
    ten: 'Thác Bản Giốc',
    moTa: 'Thác nước đẹp nhất Việt Nam nằm giữa biên giới Việt – Trung, đổ xuống từng tầng đá vôi trắng xóa.',
    anh: 'images/3-thac-ban-gioc.jpg',
    rong: 1280,
    cao: 960,
    noiDungAlt: 'Thác Bản Giốc đổ nước trắng xóa nhiều tầng'
  },
  {
    ten: 'Đỉnh Fansipan',
    moTa: '“Nóc nhà Đông Dương” cao 3.147 m, thuộc dãy Hoàng Liên Sơn hùng vĩ quanh năm mây phủ.',
    anh: 'images/4-fansipan.jpg',
    rong: 1280,
    cao: 854,
    noiDungAlt: 'Đỉnh Fansipan ẩn hiện trong mây'
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    moTa: 'Vựa lúa lớn nhất cả nước với hệ thống sông ngòi, kênh rạch chằng chịt và miệt vườn trĩu quả.',
    anh: 'images/5-mekong.jpg',
    rong: 1280,
    cao: 853,
    noiDungAlt: 'Dòng sông Cửu Long với thuyền bè tấp nập'
  },
  {
    ten: 'Vườn quốc gia Phong Nha – Kẻ Bàng',
    moTa: 'Hệ thống hang động kỳ vĩ được UNESCO công nhận, nổi bật với sông ngầm và thạch nhũ lộng lẫy.',
    anh: 'images/6-phong-nha.jpg',
    rong: 1280,
    cao: 763,
    noiDungAlt: 'Khung cảnh hang động Phong Nha'
  }
];

const luoi = document.getElementById('luoi-ky-quan');

danhSachKyQuan.forEach(function (kyQuan) {
  const the = document.createElement('article');
  the.className = 'the';

  const anh = document.createElement('img');
  anh.src = kyQuan.anh;
  anh.alt = kyQuan.noiDungAlt;
  anh.width = kyQuan.rong;
  anh.height = kyQuan.cao;

  const noiDung = document.createElement('div');
  noiDung.className = 'noi-dung';

  const tieuDe = document.createElement('h2');
  tieuDe.textContent = kyQuan.ten;

  const moTa = document.createElement('p');
  moTa.textContent = kyQuan.moTa;

  noiDung.appendChild(tieuDe);
  noiDung.appendChild(moTa);
  the.appendChild(anh);
  the.appendChild(noiDung);
  luoi.appendChild(the);
});
