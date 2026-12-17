(function () {
  'use strict';

  const form = document.getElementById('form-dk');
  const hoTen = document.getElementById('ho-ten');
  const email = document.getElementById('email');
  const matKhau = document.getElementById('mat-khau');
  const xacNhan = document.getElementById('xac-nhan');
  const ketQua = document.getElementById('ket-qua');

  const tbHoTen = document.getElementById('tb-ho-ten');
  const tbEmail = document.getElementById('tb-email');
  const tbMatKhau = document.getElementById('tb-mat-khau');
  const tbXacNhan = document.getElementById('tb-xac-nhan');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove('loi', 'ok');
    tbEl.classList.remove('loi', 'ok');

    if (hopLe) {
      inputEl.classList.add('ok');
      tbEl.classList.add('ok');
      tbEl.textContent = '✓ Hợp lệ';
    } else {
      inputEl.classList.add('loi');
      tbEl.classList.add('loi');
      tbEl.textContent = '✗ ' + thongBao;
    }
    return hopLe;
  }

  function kiemTraHoTen() {
    const val = hoTen.value.trim();
    if (!val) {
      return datTrangThai(hoTen, tbHoTen, false, 'Họ và tên không được để trống');
    }
    if (val.length < 2) {
      return datTrangThai(hoTen, tbHoTen, false, 'Họ và tên phải có tối thiểu 2 ký tự');
    }
    return datTrangThai(hoTen, tbHoTen, true);
  }

  function kiemTraEmail() {
    const val = email.value.trim();
    if (!val) {
      return datTrangThai(email, tbEmail, false, 'Email không được để trống');
    }
    if (!val.includes('@')) {
      return datTrangThai(email, tbEmail, false, 'Email không hợp lệ (thiếu @)');
    }
    const parts = val.split('@');
    if (parts.length !== 2 || !parts[1] || !parts[1].includes('.')) {
      return datTrangThai(email, tbEmail, false, 'Email không hợp lệ (thiếu tên miền)');
    }
    if (!EMAIL_REGEX.test(val)) {
      return datTrangThai(email, tbEmail, false, 'Email không đúng định dạng');
    }
    return datTrangThai(email, tbEmail, true);
  }

  function kiemTraMatKhau() {
    const val = matKhau.value;
    if (val.length < 6) {
      return datTrangThai(matKhau, tbMatKhau, false, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return datTrangThai(matKhau, tbMatKhau, true);
  }

  function kiemTraXacNhan() {
    const val = xacNhan.value;
    if (!val) {
      return datTrangThai(xacNhan, tbXacNhan, false, 'Vui lòng xác nhận mật khẩu');
    }
    if (val !== matKhau.value) {
      return datTrangThai(xacNhan, tbXacNhan, false, 'Mật khẩu xác nhận không khớp');
    }
    return datTrangThai(xacNhan, tbXacNhan, true);
  }

  hoTen.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTraHoTen();
  });

  email.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTraEmail();
  });

  matKhau.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTraMatKhau();
    if (xacNhan.value.length > 0 || xacNhan.classList.contains('loi') || xacNhan.classList.contains('ok')) {
      kiemTraXacNhan();
    }
  });

  xacNhan.addEventListener('input', function () {
    ketQua.textContent = '';
    kiemTraXacNhan();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const hopLe1 = kiemTraHoTen();
    const hopLe2 = kiemTraEmail();
    const hopLe3 = kiemTraMatKhau();
    const hopLe4 = kiemTraXacNhan();

    if (hopLe1 && hopLe2 && hopLe3 && hopLe4) {
      ketQua.textContent = '✓ Đăng ký tài khoản thành công!';
    } else {
      ketQua.textContent = '';
    }
  });
})();
