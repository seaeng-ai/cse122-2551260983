const namEl = document.getElementById('hien-nam');
const thangEl = document.getElementById('hien-thang');
const ngayEl = document.getElementById('hien-ngay');
const thuEl = document.getElementById('hien-thu');
const chaoEl = document.getElementById('loi-chao');
const form = document.getElementById('form-lich');
const oNgay = document.getElementById('o-ngay');
const oThang = document.getElementById('o-thang');
const oNam = document.getElementById('o-nam');

function chaoTheoBuoi() {
  const gio = new Date().getHours();
  if (gio < 12) {
    return 'Chào buổi sáng!';
  }
  if (gio < 18) {
    return 'Chào buổi chiều!';
  }
  return 'Chào buổi tối!';
}

function hienLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);

  if (date.getDate() !== ngay || date.getMonth() !== thang - 1 || date.getFullYear() !== nam) {
    alert('Ngày không hợp lệ. Vui lòng nhập lại.');
    return;
  }

  const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);

  namEl.textContent = String(nam);
  thangEl.textContent = 'Tháng ' + thang;
  ngayEl.textContent = String(ngay);
  thuEl.textContent = thu;
  chaoEl.textContent = chaoTheoBuoi();
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  hienLich(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
});

const now = new Date();
oNgay.value = now.getDate();
oThang.value = now.getMonth() + 1;
oNam.value = now.getFullYear();
hienLich(now.getDate(), now.getMonth() + 1, now.getFullYear());
