const anhChuSo = (chuSo) => `images/0${chuSo}.gif`;

const datSo = (idHangChuc, idDonVi, giaTri) => {
  document.getElementById(idHangChuc).src = anhChuSo(Math.floor(giaTri / 10));
  document.getElementById(idDonVi).src = anhChuSo(giaTri % 10);
};

const chaoTheoGio = (gio) => {
  if (gio < 12) {
    return 'Chào buổi sáng';
  }

  if (gio < 18) {
    return 'Chào buổi chiều';
  }

  return 'Chào buổi tối';
};

const capNhat = () => {
  const bayGio = new Date();

  datSo('g-hang-chuc', 'g-don-vi', bayGio.getHours());
  datSo('p-hang-chuc', 'p-don-vi', bayGio.getMinutes());
  datSo('s-hang-chuc', 's-don-vi', bayGio.getSeconds());

  document.getElementById('loi-chao').textContent = chaoTheoGio(bayGio.getHours());
};

capNhat();
setInterval(capNhat, 1000);
