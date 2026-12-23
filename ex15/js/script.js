const phepTinh = document.getElementById('phep-tinh');
const ketQua = document.getElementById('ket-qua');

const themVaoBieuThuc = (chuoi) => {
  phepTinh.textContent += chuoi;
};

const themNgoac = () => {
  const bieuThuc = phepTinh.textContent;
  let mo = 0;
  let dong = 0;

  for (const kyTu of bieuThuc) {
    if (kyTu === '(') {
      mo++;
    }

    if (kyTu === ')') {
      dong++;
    }
  }

  themVaoBieuThuc(mo > dong ? ')' : '(');
};

const tachToken = (chuoi) => {
  const tokens = [];
  let i = 0;

  while (i < chuoi.length) {
    const kyTu = chuoi[i];

    if (kyTu === ' ') {
      i++;
      continue;
    }

    if ((kyTu >= '0' && kyTu <= '9') || kyTu === '.') {
      let so = '';

      while (i < chuoi.length && ((chuoi[i] >= '0' && chuoi[i] <= '9') || chuoi[i] === '.')) {
        so += chuoi[i];
        i++;
      }

      if (so.split('.').length > 2) {
        throw new Error('Số không hợp lệ');
      }

      tokens.push({ loai: 'so', giaTri: Number(so) });
      continue;
    }

    if ('+−-×÷%()'.includes(kyTu)) {
      tokens.push({ loai: 'toanTu', kyTu: kyTu });
      i++;
      continue;
    }

    throw new Error('Ký tự không hợp lệ');
  }

  return tokens;
};

const tinhGiaTri = (chuoi) => {
  const tokens = tachToken(chuoi);

  if (tokens.length === 0) {
    throw new Error('Biểu thức trống');
  }

  let viTri = 0;

  const docToken = () => tokens[viTri];

  const tinhTong = () => {
    let giaTri = tinhTich();

    while (docToken() && (docToken().kyTu === '+' || docToken().kyTu === '−' || docToken().kyTu === '-')) {
      const toanTu = docToken().kyTu;
      viTri++;
      const phai = tinhTich();
      giaTri = toanTu === '+' ? giaTri + phai : giaTri - phai;
    }

    return giaTri;
  };

  const tinhTich = () => {
    let giaTri = tinhSo();

    while (docToken() && (docToken().kyTu === '×' || docToken().kyTu === '÷' || docToken().kyTu === '%')) {
      const toanTu = docToken().kyTu;
      viTri++;
      const phai = tinhSo();

      if (toanTu === '×') {
        giaTri = giaTri * phai;
      } else if (toanTu === '÷') {
        if (phai === 0) {
          throw new Error('Không thể chia cho 0');
        }
        giaTri = giaTri / phai;
      } else {
        if (phai === 0) {
          throw new Error('Không thể chia cho 0');
        }
        giaTri = giaTri % phai;
      }
    }

    return giaTri;
  };

  const tinhSo = () => {
    const token = docToken();

    if (!token) {
      throw new Error('Thiếu số');
    }

    if (token.loai === 'so') {
      viTri++;
      return token.giaTri;
    }

    if (token.kyTu === '(') {
      viTri++;
      const giaTri = tinhTong();

      if (!docToken() || docToken().kyTu !== ')') {
        throw new Error('Thiếu dấu đóng ngoặc');
      }

      viTri++;
      return giaTri;
    }

    if (token.kyTu === '−' || token.kyTu === '-') {
      viTri++;
      return -tinhSo();
    }

    throw new Error('Biểu thức không hợp lệ');
  };

  const giaTriCuoi = tinhTong();

  if (viTri < tokens.length) {
    throw new Error('Biểu thức không hợp lệ');
  }

  return giaTriCuoi;
};

const lamTron = (giaTri) => {
  if (!isFinite(giaTri)) {
    throw new Error('Kết quả không hợp lệ');
  }

  return Math.round(giaTri * 1e10) / 1e10;
};

const tinhKetQua = () => {
  const bieuThuc = phepTinh.textContent;

  if (bieuThuc === '') {
    return;
  }

  try {
    ketQua.textContent = String(lamTron(tinhGiaTri(bieuThuc)));
  } catch (loi) {
    ketQua.textContent = 'Lỗi';
  }
};

const xuLyPhim = (kyTu) => {
  if (kyTu === 'C') {
    phepTinh.textContent = '';
    ketQua.textContent = '0';
    return;
  }

  if (kyTu === '=') {
    tinhKetQua();
    return;
  }

  if (kyTu === '()') {
    themNgoac();
    return;
  }

  themVaoBieuThuc(kyTu);
};

document.querySelectorAll('.nut').forEach((nut) => {
  nut.addEventListener('click', () => {
    xuLyPhim(nut.dataset.kyTu);
  });
});
