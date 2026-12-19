'use strict';
(() => {
  const $ = s => document.querySelector(s);
  // Unesite punu HTTPS adresu kada sajt bude dostupan.
  const mistekURL = '';
  if (mistekURL.startsWith('https://')) $('#mistek').href = mistekURL;
  // Keep normal site URLs on the web and allow an offline review of the extracted folder.
  if (location.protocol === 'file:') {
    const root = document.body.matches('.front, [class="404"]') ? './' : '../';
    for (const a of document.querySelectorAll('a[href^="/"]')) {
      const [,path,tail] = a.getAttribute('href').match(/^\/([^?#]*)(.*)$/);
      a.href = root+(path ? path+'/' : '')+'index.html'+tail;
    }
  }
  if (location.protocol !== 'file:') {
    const transition = document.createElement('style');
    transition.textContent = '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}';
    document.head.append(transition);
  }
  const switcher = $('.switch');
  switcher.hidden = false;
  switcher.onclick = () => $('#pages').showModal();
  document.querySelectorAll('dialog').forEach(sheet => {
    sheet.querySelector('.close').onclick = () => sheet.close();
    sheet.addEventListener('click', e => {
      const r = sheet.getBoundingClientRect();
      if (e.target.closest('a') || (e.target === sheet && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom))) sheet.close();
    });
    window.addEventListener('pagehide', () => sheet.close());
  });
  matchMedia('(min-width:961px)').onchange = e => { if (e.matches) $('#pages').close(); };

  // Preserve the small source images until a visitor opens the gallery.
  const viewer = $('#photos');
  if (viewer) {
    const strip = viewer.querySelector('.photoStrip');
    const pictures = [...document.querySelectorAll('.mosaic img')];
    let current = 0;
    const show = index => {
      current = (index + pictures.length) % pictures.length;
      strip.scrollLeft = strip.clientWidth * current;
      viewer.querySelector('span').textContent = (current+1)+' / '+pictures.length;
    };
    pictures.forEach((picture,index) => {
      const button = document.createElement('button');
      button.setAttribute('aria-label','Uvećaj fotografiju – '+picture.alt);
      picture.replaceWith(button);
      button.append(picture);
      button.onclick = () => {
        if (!strip.children.length) for (const source of pictures) {
          const image = source.cloneNode();
          image.sizes = '100vw';
          strip.append(image);
        }
        viewer.showModal();
        show(index);
      };
    });
    strip.onscroll = () => {
      if (!strip.clientWidth) return;
      current = Math.round(strip.scrollLeft / strip.clientWidth);
      viewer.querySelector('span').textContent = (current+1)+' / '+pictures.length;
    };
    viewer.querySelectorAll('.photoButtons button').forEach((button,i) => {
      button.onclick = () => show(current+(i?1:-1));
    });
    viewer.onkeydown = e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        show(current+(e.key === 'ArrowLeft'?-1:1));
      }
    };
  }
  const video = $('video');
  if (video) {
    const motion = $('.motion');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let pausedByVisitor = false;
    const play = () => {
      video.muted = true;
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {}); // The poster remains if autoplay is blocked.
    };
    const sync = () => {
      if (reduced.matches || connection?.saveData || /2g/.test(connection?.effectiveType || '')) {
        video.pause();
      } else if (!pausedByVisitor) play();
    };
    video.onplaying = () => {
      motion.hidden = false;
      motion.textContent = 'Pauziraj video';
    };
    video.onpause = () => { motion.textContent = 'Nastavi video'; };
    video.onerror = () => {
      video.hidden = motion.hidden = true;
      $('.film').style.backgroundImage = 'url(' + video.poster + ')';
    };
    motion.onclick = () => {
      pausedByVisitor = !video.paused;
      if (pausedByVisitor) video.pause();
      else play();
    };
    reduced.onchange = sync;
    sync();
  }
  if ($('.map')) $('.map').ontoggle = () => {
    const frame = $('.map iframe');
    if ($('.map').open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
  };
  const form = $('#otkup') || $('#poruka');
  if (!form) return;
  const buying = form.id === 'otkup';
  const labels = {marka:'Marka',model:'Model',godiste:'Godište',kilometraza:'Kilometraža',gorivo:'Gorivo',menjac:'Menjač',stanje:'Stanje vozila',ime:'Ime i prezime',telefon:'Telefon',email:'Imejl',tema:'Tema',poruka:'Poruka'};
  const steps = form.querySelectorAll('fieldset');
  const values = () => [...form.querySelectorAll('[name]')].filter(f => f.value.trim()).map(f => [labels[f.name], f.value.trim()]);
  function goToStep(index) {
    const next = steps[index];
    for (const step of steps) step.hidden = step.disabled = step !== next;
    $('.stage b').textContent = index+1;
    form.classList.toggle('second', !!index);
    next.querySelector('legend').focus({preventScroll:true});
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({block:'start'});
  }
  if (buying) {
    $('.back').onclick = () => goToStep(0);
  } else {
    const topic = new URLSearchParams(location.search).get('tema');
    if (['Uvoz vozila','Prodaja vozila'].includes(topic)) form.elements.tema.value = topic;
  }
  form.addEventListener('input', e => e.target.setCustomValidity(''));
  form.onsubmit = e => {
    e.preventDefault();
    for (const input of form.querySelectorAll('[required]:enabled')) {
      if (!input.value.trim()) {
        input.setCustomValidity('Popunite ovo polje.');
        input.reportValidity();
        return;
      }
    }
    if (buying && !steps[0].disabled) {
      const review = $('#review');
      review.replaceChildren();
      for (const [key,value] of new FormData(form)) {
        if (!value.trim()) continue;
        const row = document.createElement('div');
        const term = document.createElement('dt'), description = document.createElement('dd');
        term.textContent = labels[key];
        description.textContent = value.trim();
        row.append(term,description);
        review.append(row);
      }
      goToStep(1);
      return;
    }
    const intro = buying ? 'Zdravo, želim ponudu za otkup vozila.' : 'Zdravo, šaljem upit preko sajta.';
    const message = intro + '\n\n' + values().map(([label,value]) => label+': '+value).join('\n');
    window.open('https://wa.me/381621177829?text='+encodeURIComponent(message),'_blank','noopener');
  };
  if (!buying) {
    const composer = $('.composer');
    composer.hidden = false;
    composer.open = location.hash === '#poruka' || !!form.elements.tema.value || matchMedia('(min-width:961px)').matches;
    document.querySelector('.switchArea a[href="#poruka"]').onclick = () => { composer.open = true; };
    window.addEventListener('hashchange', () => {
      if (location.hash === '#poruka') {
        composer.open = true;
        form.scrollIntoView();
      }
    });
  }
  form.hidden = false;
  if (location.hash === '#' + form.id) form.scrollIntoView();
})();
