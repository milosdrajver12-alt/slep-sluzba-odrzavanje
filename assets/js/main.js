'use strict';
(() => {
  const $ = s => document.querySelector(s);
  // Keep normal site URLs on the web and allow an offline review of the extracted folder.
  if (location.protocol === 'file:') {
    const root = document.body.classList.contains('front') ? './' : '../';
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

  const video = $('video');
  if (video) {
    const controls = $('.playback'), play = $('button.play'), full = $('button.full');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      if (!video.src) video.src = video.dataset.src;
      video.muted = true;
      video.play().catch(() => {});
    };
    controls.hidden = false;
    play.onclick = () => video.paused ? start() : video.pause();
    function update() {
      controls.classList.toggle('playing', !video.paused);
      play.setAttribute('aria-label', video.paused ? 'Pusti video' : 'Pauziraj video');
    }
    video.onplay = video.onpause = update;
    video.ontimeupdate = () => {
      $('.track span').style.transform = 'scaleX(' + (video.currentTime / video.duration || 0) + ')';
      $('.time').textContent = '00:' + String(Math.floor(video.currentTime)).padStart(2,'0');
    };
    video.onerror = () => {
      controls.hidden = true;
      video.hidden = true;
      $('.film').style.background = 'center / cover url(/images/cover.webp)';
    };
    full.hidden = !document.fullscreenEnabled && !video.webkitEnterFullscreen;
    full.onclick = async () => {
      if (!video.src) start();
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (document.fullscreenEnabled) await $('.film').requestFullscreen();
        else video.webkitEnterFullscreen();
      } catch { full.hidden = true; }
    };
    document.onfullscreenchange = () => full.setAttribute('aria-label', document.fullscreenElement ? 'Izađi iz celog ekrana' : 'Prikaži preko celog ekrana');
    reduced.onchange = () => { if (reduced.matches) video.pause(); };
    if (!reduced.matches && !navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || '')) start();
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
  form.hidden = false;
  if (location.hash === '#' + form.id) form.scrollIntoView();
})();
