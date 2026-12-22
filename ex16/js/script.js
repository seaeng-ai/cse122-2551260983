const form = document.getElementById('thanh-nhap');
const oNhap = document.getElementById('ten-viec-moi');
const danhSach = document.getElementById('danh-sach');
const soViec = document.getElementById('so-viec');

function capNhatDem() {
  const chuaXong = danhSach.querySelectorAll('li:not(.done)').length;
  soViec.textContent = String(chuaXong);
}

function ganSuKienChoDong(dongViec) {
  const nutXoa = dongViec.querySelector('.nut-xoa');

  nutXoa.addEventListener('click', function () {
    dongViec.remove();
    capNhatDem();
  });

  dongViec.addEventListener('click', function (suKien) {
    if (suKien.target === nutXoa) {
      return;
    }

    dongViec.classList.toggle('done');
    capNhatDem();
  });
}

function themViec(tenViec) {
  const dongViec = document.createElement('li');

  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';

  const ten = document.createElement('span');
  ten.className = 'ten-viec';
  ten.textContent = tenViec;

  const nutXoa = document.createElement('button');
  nutXoa.className = 'nut-xoa';
  nutXoa.type = 'button';
  nutXoa.textContent = 'Xóa';

  dongViec.appendChild(oKiem);
  dongViec.appendChild(ten);
  dongViec.appendChild(nutXoa);
  danhSach.appendChild(dongViec);

  ganSuKienChoDong(dongViec);
  capNhatDem();
}

form.addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  const tenViec = oNhap.value.trim();

  if (tenViec === '') {
    return;
  }

  themViec(tenViec);
  oNhap.value = '';
  oNhap.focus();
});

danhSach.querySelectorAll('li').forEach(ganSuKienChoDong);
capNhatDem();
