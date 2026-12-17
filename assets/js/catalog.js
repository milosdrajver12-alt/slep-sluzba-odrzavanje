/* ============================================================
   Katalog vozila — prodaja-automobila
   Trenutno su prikazani primeri — zameniti pravim podacima
   kad stigne ponuda. Ako CARS bude prazan, stranica automatski
   prikazuje poruku "trenutno nema vozila na prodaju".
   Svaki objekat:
   marka, model, godiste, km, gorivo, menjac, karoserija,
   snaga, cena, img (putanja do fotografije, '' = placeholder)
   ============================================================ */

var CARS = [];

(function () {
  'use strict';

  var grid = document.getElementById('car-grid');
  var detail = document.getElementById('car-detail');
  if (!grid) return;

  function cardHTML(car, i) {
    var imgBlock = car.img
      ? '<img src="' + car.img + '" alt="' + car.marka + ' ' + car.model + '" loading="lazy">'
      : 'FOTOGRAFIJA VOZILA';
    return '<article class="car-card reveal">' +
      '<div class="ph-img">' + imgBlock + '</div>' +
      '<div class="car-info">' +
        '<h3 class="car-title">' + car.marka + ' ' + car.model + '</h3>' +
        '<div class="car-specs">' + car.godiste + ' • ' + car.km + ' km<br>' +
        car.gorivo + ' • ' + car.menjac + '</div>' +
        '<div class="car-price">' + car.cena + '</div>' +
        '<button class="btn sm" data-car="' + i + '">Pogledaj detalje</button>' +
      '</div></article>';
  }

  function render() {
    if (!CARS.length) {
      grid.innerHTML =
        '<div class="catalog-empty">' +
          '<h3>Trenutno nemamo vozila na prodaju</h3>' +
          '<p>Nova ponuda se redovno objavljuje — proverite stranicu ponovo ili nas kontaktirajte.</p>' +
          '<a class="btn red" href="/kontakt">Kontaktirajte nas</a>' +
        '</div>';
      return;
    }
    grid.innerHTML = CARS.map(cardHTML).join('');
    grid.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
    grid.querySelectorAll('[data-car]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetail(CARS[parseInt(btn.dataset.car, 10)]);
      });
    });
  }

  function openDetail(car) {
    document.getElementById('detail-title').textContent = car.marka + ' ' + car.model;
    document.getElementById('detail-price').textContent = car.cena;
    document.getElementById('detail-specs').innerHTML =
      '<tr><td>Godište</td><td>' + car.godiste + '</td></tr>' +
      '<tr><td>Kilometraža</td><td>' + car.km + ' km</td></tr>' +
      '<tr><td>Gorivo</td><td>' + car.gorivo + '</td></tr>' +
      '<tr><td>Menjač</td><td>' + car.menjac + '</td></tr>' +
      '<tr><td>Karoserija</td><td>' + car.karoserija + '</td></tr>' +
      '<tr><td>Snaga motora</td><td>' + car.snaga + '</td></tr>' +
      '<tr><td>Lokacija</td><td>Zrenjanin</td></tr>';
    var main = document.getElementById('detail-main-img');
    var thumbs = document.getElementById('detail-thumbs');
    if (car.img) {
      var imgAlt = car.marka + ' ' + car.model;
      main.innerHTML = '<img src="' + car.img + '" alt="' + imgAlt + '" style="width:100%;height:100%;object-fit:cover;">';
      thumbs.innerHTML = '<div class="ph-img"><img src="' + car.img + '" alt="' + imgAlt + '" style="width:100%;height:100%;object-fit:cover;"></div>';
      thumbs.style.display = '';
    } else {
      main.textContent = 'FOTOGRAFIJA VOZILA';
      thumbs.innerHTML = '';
      thumbs.style.display = 'none';
    }
    document.getElementById('catalog-view').style.display = 'none';
    detail.classList.add('open');
    detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  window.showCarList = function () {
    detail.classList.remove('open');
    document.getElementById('catalog-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Filteri — placeholder logika (bez backend-a) */
  var filters = document.querySelectorAll('.filters select');
  filters.forEach(function (sel) {
    sel.addEventListener('change', function () {
      // Buduća integracija: filtriranje po CARS podacima
    });
  });

  render();
})();
