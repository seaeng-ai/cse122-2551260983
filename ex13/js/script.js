function anhChuSo(chuSo) {
  return 'images/0' + chuSo + '.gif';
}

function datSo(idHangChuc, idDonVi, giaTri) {
  const hangChuc = Math.floor(giaTri / 10);
  const donVi = giaTri % 10;

  document.getElementById(idHangChuc).src = anhChuSo(hangChuc);
  document.getElementById(idDonVi).src = anhChuSo(donVi);
}

function chaoTheoGio(gio) {
  if (gio < 12) {
    return 'Chào buổi sáng';
  }

  if (gio < 18) {
    return 'Chào buổi chiều';
  }

  return 'Chào buổi tối';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  datSo('g-hang-chuc', 'g-don-vi', gio);
  datSo('p-hang-chuc', 'p-don-vi', phut);
  datSo('s-hang-chuc', 's-don-vi', giay);

  document.getElementById('loi-chao').textContent = chaoTheoGio(gio);
}

capNhat();
setInterval(capNhat, 1000);
