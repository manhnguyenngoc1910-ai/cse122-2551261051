(function () {
  'use strict';

  const gio1 = document.getElementById('gio-1');
  const gio2 = document.getElementById('gio-2');
  const phut1 = document.getElementById('phut-1');
  const phut2 = document.getElementById('phut-2');
  const giay1 = document.getElementById('giay-1');
  const giay2 = document.getElementById('giay-2');
  const loiChao = document.getElementById('loi-chao');
  const cacDauHaiCham = document.querySelectorAll('.dau-hai-cham');

  function haiChuSo(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function datAnhSo(imgEl, chuSo) {
    const srcMoi = 'images/0' + chuSo + '.gif';
    if (imgEl.getAttribute('src') !== srcMoi) {
      imgEl.setAttribute('src', srcMoi);
    }
    imgEl.setAttribute('alt', chuSo);
  }

  function capNhatLoiChao(gio) {
    if (gio < 12) {
      loiChao.textContent = 'Chào buổi sáng!';
    } else if (gio < 18) {
      loiChao.textContent = 'Chào buổi chiều!';
    } else {
      loiChao.textContent = 'Chào buổi tối!';
    }
  }

  function capNhatDongHo() {
    const now = new Date();
    const h = haiChuSo(now.getHours());
    const m = haiChuSo(now.getMinutes());
    const s = haiChuSo(now.getSeconds());

    datAnhSo(gio1, h[0]);
    datAnhSo(gio2, h[1]);
    datAnhSo(phut1, m[0]);
    datAnhSo(phut2, m[1]);
    datAnhSo(giay1, s[0]);
    datAnhSo(giay2, s[1]);

    cacDauHaiCham.forEach(function (el) {
      el.classList.toggle('an', now.getSeconds() % 2 === 1);
    });

    capNhatLoiChao(now.getHours());
  }

  capNhatDongHo();
  setInterval(capNhatDongHo, 1000);
})();
