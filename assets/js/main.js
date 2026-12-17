/* ============================================================
   BOJIĆ ŠLEP SLUŽBA — glavni JS
   Navigacija, animacije, formulari
   ============================================================ */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '381621177829';
  var WHATSAPP_DEFAULT = 'Zdravo, pišem sa sajta BOJIĆ ŠLEP SLUŽBA.';

  /* ---------- Header: scroll efekat ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobilna navigacija ---------- */
  var burger = document.querySelector('.hamburger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (burger && mobileNav) {
    burger.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- WhatsApp formular (Otkup vozila) ---------- */
  var waForm = document.getElementById('otkup-form');
  if (waForm) {
    waForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var form = e.target;
      var data = {};
      var valid = true;

      form.querySelectorAll('[name]').forEach(function (field) {
        var val = field.value.trim();
        if (field.required && !val) valid = false;
        data[field.name] = val;
      });

      var errorBox = document.getElementById('form-error');
      if (!valid) {
        if (errorBox) {
          errorBox.textContent = 'Molimo popunite sva obavezna polja označena sa *.';
          errorBox.classList.add('show');
        }
        return;
      }
      if (errorBox) errorBox.classList.remove('show');

      var poruka =
        'ZDRAVO, ŽELIM PONUDU ZA OTKUP VOZILA%0A%0A' +
        'Marka: ' + encodeURIComponent(data.marka) + '%0A' +
        'Model: ' + encodeURIComponent(data.model) + '%0A' +
        'Godište: ' + encodeURIComponent(data.godiste) + '%0A' +
        'Kilometraža: ' + encodeURIComponent(data.kilometraza) + '%0A' +
        'Gorivo: ' + encodeURIComponent(data.gorivo) + '%0A' +
        'Menjač: ' + encodeURIComponent(data.menjac) + '%0A' +
        'Stanje vozila: ' + encodeURIComponent(data.stanje) + '%0A%0A' +
        'Ime i prezime: ' + encodeURIComponent(data.ime) + '%0A' +
        'Telefon: ' + encodeURIComponent(data.telefon);

      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + poruka, '_blank', 'noopener');
    });
  }

  /* ---------- Kontakt forma (WhatsApp) ---------- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var ime = contactForm.querySelector('[name="ime"]').value.trim();
      var email = contactForm.querySelector('[name="email"]').value.trim();
      var telefon = contactForm.querySelector('[name="telefon"]').value.trim();
      var tema = contactForm.querySelector('[name="tema"]').value.trim();
      var poruka = contactForm.querySelector('[name="poruka"]').value.trim();

      var porukaWA =
        'ZDRAVO, UPIT SA SAJTA%0A%0A' +
        'Ime i prezime: ' + encodeURIComponent(ime) + '%0A' +
        'Telefon: ' + encodeURIComponent(telefon) + '%0A' +
        'Tema: ' + encodeURIComponent(tema) + '%0A' +
        'Poruka: ' + encodeURIComponent(poruka) +
        (email ? '%0AEmail: ' + encodeURIComponent(email) : '');

      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + porukaWA, '_blank', 'noopener');
    });
  }

  /* ---------- Deep linkovi ka aplikacijama (Instagram / Facebook) ---------- */
  document.querySelectorAll('a[data-deeplink]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var fallback = a.href;
      var started = Date.now();
      window.location.href = a.dataset.deeplink;
      setTimeout(function () {
        if (document.visibilityState === 'visible' && Date.now() - started < 4000) {
          window.location.href = fallback;
        }
      }, 1500);
    });
  });

  /* ---------- Floating WhatsApp dugme ---------- */
  var waFloat = document.createElement('a');
  waFloat.className = 'wa-float';
  waFloat.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(WHATSAPP_DEFAULT);
  waFloat.target = '_blank';
  waFloat.rel = 'noopener';
  waFloat.setAttribute('aria-label', 'Čet na WhatsApp-u');
  waFloat.innerHTML =
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>' +
    '</svg>';
  document.body.appendChild(waFloat);

  /* ---------- Donja mobilna navigacija ---------- */
  var BN_ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.8"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 17V6a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/><path d="M14 9h4l3 3v4a1 1 0 0 1-1 1h-1"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>'
  };

  var BN_SERVICES = [
    { href: '/slepsluzba', label: 'Šlep služba' },
    { href: '/otkup-vozila', label: 'Otkup vozila' },
    { href: '/uvoz-automobila', label: 'Uvoz automobila' },
    { href: '/prodaja-automobila', label: 'Prodaja automobila' },
    { href: '/kontakt', label: 'Kontakt' }
  ];

  var BN_PAGE_MAP = {
    slepsluzba: '/slepsluzba',
    otkup: '/otkup-vozila',
    uvoz: '/uvoz-automobila',
    prodaja: '/prodaja-automobila',
    kontakt: '/kontakt'
  };

  var pageKey = document.body.getAttribute('data-page') || '';
  var pageHref = BN_PAGE_MAP[pageKey] || '';

  var bottomNav = document.createElement('nav');
  bottomNav.className = 'bottom-nav';
  bottomNav.setAttribute('aria-label', 'Mobilna donja navigacija');

  var subHTML = '';
  BN_SERVICES.forEach(function (s) {
    var active = (s.href === pageHref) ? ' class="active"' : '';
    subHTML += '<a href="' + s.href + '"' + active + '>' + s.label + '</a>';
  });

  bottomNav.innerHTML =
    '<a class="bn-item' + (pageKey === 'pocetna' ? ' active' : '') + '" href="/" data-bn="home">' + BN_ICONS.home + 'Početna</a>' +
    '<button class="bn-item' + (BN_SERVICES.some(function (s) { return s.href === pageHref; }) ? ' active' : '') + '" data-bn="usluge" aria-expanded="false">' + BN_ICONS.truck + 'Usluge</button>' +
    '<a class="bn-item" href="/#o-nama" data-bn="onama">' + BN_ICONS.info + 'O nama</a>' +
    '<a class="bn-item bn-call" href="tel:+381621177829" data-bn="pozovi">' + BN_ICONS.phone + 'Pozovi</a>' +
    '<div class="bn-submenu">' + subHTML + '</div>';

  document.body.appendChild(bottomNav);

  var bnToggle = bottomNav.querySelector('[data-bn="usluge"]');
  var bnSub = bottomNav.querySelector('.bn-submenu');

  function closeSub() {
    bnSub.classList.remove('open');
    bnToggle.setAttribute('aria-expanded', 'false');
  }

  bnToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = bnSub.classList.toggle('open');
    bnToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.addEventListener('click', function (e) {
    if (!bottomNav.contains(e.target)) closeSub();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSub();
  });
  bnSub.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeSub);
  });
})();
