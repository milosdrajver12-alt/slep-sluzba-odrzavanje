'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const cars = window.CARS || [];
  const params = new URLSearchParams(location.search);
  const requested = params.get('vozilo');
  const name = c => c.marka + ' ' + c.model;
  const number = n => Number(n).toLocaleString('sr-Latn-RS');
  const price = car => car.cena == null ? 'Na upit' : number(car.cena) + ' €';
  const money = [['do 5.000 €',0,5000],['5.001 – 10.000 €',5001,10000],['10.001 – 20.000 €',10001,20000],['preko 20.000 €',20001,Infinity]];
  const years = [['2020. i noviji',2020,Infinity],['2015 – 2019',2015,2019],['2010 – 2014',2010,2014],['do 2009.',0,2009]];
  const groups = {marka:'Marka',cena:'Cena',godiste:'Godište',gorivo:'Gorivo',menjac:'Menjač'};
  const sheet = $('#filterSheet'), form = sheet.querySelector('form'), sort = $('#sort');
  const ranges = {cena:money,godiste:years};
  const make = (tag,text,cls) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const link = (url,label,cls) => {
    const a = make('a',label,cls);
    a.href = url;
    return a;
  };
  const arrow = () => $('.mobileContact svg').cloneNode(true);
  const local = location.protocol === 'file:';
  const root = local ? location.pathname : '/prodaja-automobila';
  function address(id) {
    const query = new URLSearchParams();
    for (const [key,value] of new FormData(form)) if (value) query.set(key,value);
    if (sort.value) query.set('redosled',sort.value);
    if (id != null) query.set('vozilo',id);
    return (local?'index.html':root) + (query.size ? '?' + query : '');
  }
  function gallery(car,large=false) {
    const photos = car.slike?.length ? car.slike : (car.img ? [car.img] : []);
    if (!photos.length) return make('div','Fotografija nije dostupna','noPic');
    const box = make('div',null,'gallery');
    const slides = make('div',null,'slides');
    photos.forEach((file,n) => {
      const img = make('img');
      img.alt = name(car) + ' – fotografija ' + (n+1);
      img.loading = large && !n ? 'eager' : 'lazy';
      img.src = local && file.startsWith('/') ? '..'+file : file;
      slides.append(img);
    });
    box.append(slides);
    if (!large) {
      for (const img of slides.children) {
        const a = link(address(car.id));
        a.setAttribute('aria-label','Detalji vozila – '+name(car));
        a.tabIndex = -1;
        a.onclick = remember;
        img.replaceWith(a);
        a.append(img);
      }
    }
    if (photos.length > 1) {
      const indicator = make('span',null,'photoNo');
      indicator.setAttribute('aria-live','polite');
      const index = () => Math.round(slides.scrollLeft / slides.clientWidth) || 0;
      const update = () => indicator.textContent = (index()+1)+' / '+photos.length;
      for (const step of [-1,1]) {
        const btn = make('button',step===1?'›':'‹');
        btn.setAttribute('aria-label',(step===1?'Sledeća':'Prethodna')+' fotografija – '+name(car));
        btn.onclick = () => slides.scrollTo({left:slides.clientWidth*((index()+step+photos.length)%photos.length),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        box.append(btn);
      }
      slides.onscroll = update;
      box.append(indicator);
      update();
    }
    return box;
  }
  function showDetail(car) {
    const detail = $('#detail');
    detail.hidden = false;
    const back = link(address(),'←  Nazad na ponudu','back');
    detail.append(back);
    const previous = new URL(document.referrer || location.href);
    if (previous.origin === location.origin && previous.pathname.replace(/\/$/,'') === root &&
        !previous.searchParams.has('vozilo') && previous.search === new URL(back.href).search && history.length > 1) {
      back.onclick = e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.back();
      };
    }
    if (!car) {
      detail.append(make('h1','Vozilo više nije u ponudi'));
      return;
    }
    document.title = name(car)+' | Bojić Šlep Služba';
    const spec = make('div',null,'spec'), info = make('div'), specs = make('dl');
    for (const [label,value] of Object.entries({'Godište':car.godiste,'Kilometraža':car.km!=null?number(car.km)+' km':null,'Gorivo':car.gorivo,'Menjač':car.menjac,'Karoserija':car.karoserija,'Snaga motora':car.snaga,'Lokacija':car.lokacija})) {
      if (!value) continue;
      const row = make('div');
      row.append(make('dt',label),make('dd',value));
      specs.append(row);
    }
    info.append(make('h1',name(car)),make('h2',price(car)),specs);
    if (car.opis) info.append(make('p',car.opis));
    const actions = make('div',null,'actions');
    const msg = 'Zdravo, zanima me '+name(car)+' ('+car.godiste+').' + (local ? '' : ' '+location.origin+root+'?vozilo='+encodeURIComponent(car.id));
    actions.append(link('https://wa.me/381621177829?text='+encodeURIComponent(msg),'Upit na WhatsApp-u','btn'),link('tel:+381621177829','Pozovite','btn outline'));
    info.append(actions);
    spec.append(gallery(car,true),info);
    detail.append(spec);
  }
  if (!cars.length && requested === null) return;
  $('#empty').hidden = true;
  document.querySelector('.market').classList.add('populated');

  for (const [key,label] of Object.entries(groups)) {
    const row = make('label',label), select = make('select');
    select.name = key;
    select.add(new Option('Bez ograničenja',''));
    const options = ranges[key]?.map(r=>r[0]) || [...new Set(cars.map(c=>c[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'sr-Latn'));
    for (const opt of options) select.add(new Option(opt,opt));
    if (options.includes(params.get(key))) select.value = params.get(key);
    row.append(select);
    $('#choices').append(row);
  }
  sort.value = params.get('redosled') || '';
  if (!sort.value) sort.selectedIndex = 0;
  if (requested !== null) {
    showDetail(cars.find(c=>String(c.id)===requested));
    return;
  }
  $('#inventory').hidden = false;
  const list = $('#list'), chips = $('#chips');
  function results() {
    const entries = [...new FormData(form)].filter(([,v])=>v);
    const filtered = cars.filter(car=>entries.every(([key,value])=>{
      if (!ranges[key]) return car[key]===value;
      const [,min,max] = ranges[key].find(r=>r[0]===value);
      return car[key]!=null && car[key]>=min && car[key]<=max;
    }));
    if (sort.value) {
      const key = ['low','high'].includes(sort.value)?'cena':'godiste';
      const factor = ['low','old'].includes(sort.value)?1:-1;
      filtered.sort((a,b)=>a[key]==null ? (b[key]==null ? 0 : 1) : b[key]==null ? -1 : factor*(a[key]-b[key]));
    }
    return filtered;
  }
  function remember() {
    try { sessionStorage.setItem('pozicija:'+address(),String(scrollY)); } catch {}
  }
  function render() {
    list.replaceChildren();
    chips.replaceChildren();
    for (const [key,value] of new FormData(form)) {
      if (!value) continue;
      const chip = make('button',value+' ×');
      chip.setAttribute('aria-label','Ukloni filter – '+groups[key]+' '+value);
      chip.onclick = () => { form.elements[key].value=''; render(); $('#filters').focus(); };
      chips.append(chip);
    }
    const matches = results();
    $('#count').textContent = matches.length ? 'Broj vozila u ponudi: '+matches.length : 'Nema vozila za izabrane filtere. Promenite kriterijume pretrage.';
    matches.forEach(c=>{
      const card = make('article'), body = link(address(c.id)), head = make('div');
      head.append(make('h2',name(c)),make('strong',price(c)));
      const facts = make('ul',null,'facts');
      for (const value of [c.godiste,c.km!=null?number(c.km)+' km':'',c.gorivo,c.menjac]) {
        if (value) facts.append(make('li',value));
      }
      const more = make('span','Detalji vozila','more');
      more.append(arrow());
      body.append(head,facts,more);
      body.onclick = remember;
      card.append(gallery(c),body);
      list.append(card);
    });
    if (!matches.length && chips.childElementCount) {
      const clear = make('button','Poništi sve filtere','btn outline');
      clear.onclick = () => {
        form.reset();
        render();
        $('#filters').focus();
      };
      list.append(clear);
    }
    if (location.search || chips.children.length || sort.value) history.replaceState(null,'',address());
  }
  const submit = form.querySelector('[type=submit]');
  const preview = () => submit.textContent = 'Prikaži vozila ('+results().length+')';
  let saved;
  $('#filters').onclick = () => {
    saved = new FormData(form);
    preview();
    sheet.showModal();
  };
  form.onchange = preview;
  form.onreset = () => setTimeout(preview);
  form.onsubmit = e => { e.preventDefault(); saved=null; sheet.close(); render(); };
  sheet.addEventListener('close', () => {
    if (saved) for (const [key,value] of saved) form.elements[key].value = value;
  });
  sort.onchange = render;
  render();
  try {
    const key = 'pozicija:'+address();
    const position = sessionStorage.getItem(key);
    if (position && (performance.getEntriesByType('navigation')[0]?.type === 'back_forward' || (document.referrer.startsWith(location.origin+root) && document.referrer.includes('vozilo=')))) {
      history.scrollRestoration = 'manual'; window.addEventListener('pageshow', () => requestAnimationFrame(() => { scrollTo(0, Number(position)); history.scrollRestoration = 'auto'; }), { once:true });
      sessionStorage.removeItem(key);
    }
  } catch {}
})();


