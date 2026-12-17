(function () {
  'use strict';

  const TEN_THU = [
    'Chủ nhật',
    'Thứ hai',
    'Thứ ba',
    'Thứ tư',
    'Thứ năm',
    'Thứ sáu',
    'Thứ bảy'
  ];

  const inputNgay = document.getElementById('ngay');
  const inputThang = document.getElementById('thang');
  const inputNam = document.getElementById('nam');

  const hienNam = document.getElementById('hien-nam');
  const hienThang = document.getElementById('hien-thang');
  const hienNgay = document.getElementById('hien-ngay');
  const hienThu = document.getElementById('hien-thu');
  const loiChao = document.getElementById('loi-chao');
  const thongBaoLoi = document.getElementById('thong-bao-loi');
  const formLich = document.getElementById('form-lich');

  function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
      loiChao.textContent = 'Chào buổi sáng!';
    } else if (gio < 18) {
      loiChao.textContent = 'Chào buổi chiều!';
    } else {
      loiChao.textContent = 'Chào buổi tối!';
    }
  }

  function kiemTraNgayHopLe(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
      return false;
    }
    if (nam < 1 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
      return false;
    }
    const d = new Date(nam, thang - 1, ngay);
    d.setFullYear(nam);
    return d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
  }

  function inToLich(ngay, thang, nam) {
    if (!kiemTraNgayHopLe(ngay, thang, nam)) {
      thongBaoLoi.textContent = 'Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại!';
      return false;
    }

    thongBaoLoi.textContent = '';
    const dateObj = new Date(nam, thang - 1, ngay);
    dateObj.setFullYear(nam);

    hienNam.textContent = nam;
    hienThang.textContent = 'Tháng ' + thang;
    hienNgay.textContent = ngay;
    hienThu.textContent = TEN_THU[dateObj.getDay()];
    return true;
  }

  // Khởi tạo mặc định theo ngày hiện tại
  const homNay = new Date();
  const d0 = homNay.getDate();
  const m0 = homNay.getMonth() + 1;
  const y0 = homNay.getFullYear();

  inputNgay.value = d0;
  inputThang.value = m0;
  inputNam.value = y0;

  capNhatLoiChao();
  inToLich(d0, m0, y0);

  formLich.addEventListener('submit', function (e) {
    e.preventDefault();
    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);
    capNhatLoiChao();
    inToLich(ngay, thang, nam);
  });
})();
