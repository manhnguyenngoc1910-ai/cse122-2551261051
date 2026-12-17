(function () {
  'use strict';

  const formNhap = document.getElementById('form-nhap');
  const nhapViec = document.getElementById('nhap-viec');
  const danhSach = document.getElementById('danh-sach');
  const chanTrang = document.getElementById('chan-trang');

  const VIEC_MAC_DINH = [
    { ten: 'Đọc chương HTML5 cơ bản', xong: true },
    { ten: 'Làm bài tập CSS Grid', xong: false },
    { ten: 'Quay video OBS nộp bài', xong: false }
  ];

  function capNhatThongKe() {
    const chuaXong = danhSach.querySelectorAll('li:not(.done)').length;
    chanTrang.textContent = 'Còn ' + chuaXong + ' việc chưa hoàn thành';
  }

  function taoMucViec(ten, daXong) {
    const li = document.createElement('li');
    if (daXong) {
      li.classList.add('done');
    }

    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';

    li.addEventListener('click', function () {
      li.classList.toggle('done');
      capNhatThongKe();
    });

    nutXoa.addEventListener('click', function (e) {
      e.stopPropagation();
      li.remove();
      capNhatThongKe();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    return li;
  }

  function khoiTaoDanhSach() {
    VIEC_MAC_DINH.forEach(function (viec) {
      danhSach.appendChild(taoMucViec(viec.ten, viec.xong));
    });
    capNhatThongKe();
  }

  formNhap.addEventListener('submit', function (e) {
    e.preventDefault();
    const noiDung = nhapViec.value.trim();
    if (!noiDung) {
      nhapViec.focus();
      return;
    }

    danhSach.appendChild(taoMucViec(noiDung, false));
    nhapViec.value = '';
    nhapViec.focus();
    capNhatThongKe();
  });

  khoiTaoDanhSach();
})();
