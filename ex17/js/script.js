const form = document.getElementById('form-dk');
const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan');

const cacTruong = [
  {
    input: oHoTen,
    thongBao: document.getElementById('loi-ho-ten'),
    kiemTra: function (giaTri) {
      if (giaTri.trim() === '') return 'Họ và tên không được để trống';
      if (giaTri.trim().length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
      return '';
    }
  },
  {
    input: oEmail,
    thongBao: document.getElementById('loi-email'),
    kiemTra: function (giaTri) {
      const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (giaTri.trim() === '') return 'Email không được để trống';
      if (!mauEmail.test(giaTri.trim())) return 'Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)';
      return '';
    }
  },
  {
    input: oMatKhau,
    thongBao: document.getElementById('loi-mat-khau'),
    kiemTra: function (giaTri) {
      if (giaTri === '') return 'Mật khẩu không được để trống';
      if (giaTri.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
      return '';
    }
  },
  {
    input: oXacNhan,
    thongBao: document.getElementById('loi-xac-nhan'),
    kiemTra: function (giaTri) {
      if (giaTri === '') return 'Xác nhận mật khẩu không được để trống';
      if (giaTri !== oMatKhau.value) return 'Xác nhận mật khẩu không khớp với mật khẩu';
      return '';
    }
  }
];

function capNhatTruong(dinhNghia) {
  const loi = dinhNghia.kiemTra(dinhNghia.input.value);

  if (loi !== '') {
    dinhNghia.input.classList.add('loi');
    dinhNghia.input.classList.remove('ok');
    dinhNghia.thongBao.className = 'tbloi';
    dinhNghia.thongBao.textContent = loi;
  } else {
    dinhNghia.input.classList.remove('loi');
    dinhNghia.input.classList.add('ok');
    dinhNghia.thongBao.className = 'tbok';
    dinhNghia.thongBao.textContent = 'Hợp lệ';
  }

  return loi === '';
}

cacTruong.forEach(function (dinhNghia) {
  dinhNghia.input.addEventListener('input', function () {
    capNhatTruong(dinhNghia);
  });
});

form.addEventListener('submit', function (suKien) {
  let tatCaHopLe = true;

  cacTruong.forEach(function (dinhNghia) {
    if (!capNhatTruong(dinhNghia)) {
      tatCaHopLe = false;
    }
  });

  if (!tatCaHopLe) {
    suKien.preventDefault();
  }
});
