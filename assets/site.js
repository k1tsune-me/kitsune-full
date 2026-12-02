/* k1tsune — общие функции сайта */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var K1 = window.K1 = {
    reduce: reduce,
    store: store,
    CONCERT: { title: 'Первый концерт k1tsune', date: '2027-05-29', doors: '18:30', start: '19:00', total: 30, sold: 7, maxPerOrder: 4, price: 1000,
      address: 'Креативное пространство «Чердак», Москва, Лисий переулок, 9 (условный адрес прототипа)' },
    rub: function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽'; },
    tickets: function () { return store('k1-tickets') || {}; },
    saveTicket: function (t) { var all = K1.tickets(); all[t.code] = t; store('k1-tickets', all); store('k1-last', t.code); },
    lastTicket: function () { var c = store('k1-last'); var all = K1.tickets(); return c && all[c] ? all[c] : null; },
    toast: function (msg) {
      var el = document.getElementById('toast'); if (!el) return;
      el.textContent = msg; el.classList.add('on');
      clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
    },
    api: function (path, opts) {
      // общий вызов функций Vercel; если сервер ещё не подключён — отклоняется, и страница работает локально
      return fetch(path, opts).then(function (r) {
        if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { var e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; e.code = j.code; throw e; });
        return r.json();
      });
    }
  };

  K1.order = function (action, data) {
    return K1.api('/api/orders', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.assign({action:action},data))});
  };
  K1.ticketLink = function (page,t) {
    return page+'?t='+encodeURIComponent(t.code)+(t.key?'#key='+t.key:'');
  };
  K1.openTicket = async function () {
    var code = new URLSearchParams(location.search).get('t');
    var cached = code ? K1.tickets()[code] : K1.lastTicket();
    var key = new URLSearchParams(location.hash.slice(1)).get('key') || (cached && cached.key);
    if (!key) return cached;
    var fresh = await K1.order('open',{key:key});
    var ticket = Object.assign({},cached,fresh,{key:key});
    K1.saveTicket(ticket);
    return ticket;
  };
  // каждый раздел открывается с самого верха
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  if (!location.hash) { window.scrollTo(0, 0); window.addEventListener('pageshow', function () { window.scrollTo(0, 0); }); }

  // прыгающие символы: по нажатию делают «бойнг»
  document.addEventListener('click', function (e) {
    var px = e.target.closest && e.target.closest('.px'); if (!px) return;
    px.classList.remove('boing'); void px.offsetWidth; px.classList.add('boing');
    setTimeout(function () { px.classList.remove('boing'); }, 520);
  });

  // шлейф из нот и цветочков за лапкой; на телефоне — вылетают от касания
  var TRAIL = [
    '<svg viewBox="0 0 40 40"><path d="M15 30 V9 L32 5 V25 M15 9 L32 5" fill="none" stroke="#231F2B" stroke-width="2.6"/><ellipse cx="11" cy="30.5" rx="5.6" ry="4.4" fill="#C9A7EE" stroke="#231F2B" stroke-width="2" transform="rotate(-18 11 30.5)"/><ellipse cx="28" cy="26" rx="5.6" ry="4.4" fill="#C9A7EE" stroke="#231F2B" stroke-width="2" transform="rotate(-18 28 26)"/></svg>',
    '<svg viewBox="0 0 40 40"><path d="M20 20 m-4 -6 c0 -8 8 -8 8 0 c8 -3 10 5 2 7 c5 6 -2 11 -6 5 c-4 6 -11 1 -6 -5 c-8 -2 -6 -10 2 -7 z" fill="#FFD2F1" stroke="#231F2B" stroke-width="2"/><circle cx="20" cy="20" r="3.2" fill="#8FD9C8" stroke="#231F2B" stroke-width="1.6"/></svg>',
    '<svg viewBox="0 0 40 40"><path d="M14 31 V8 l14 -3" fill="none" stroke="#231F2B" stroke-width="2.6"/><ellipse cx="10" cy="31" rx="5.6" ry="4.4" fill="#8FD9C8" stroke="#231F2B" stroke-width="2" transform="rotate(-18 10 31)"/></svg>',
    '<svg viewBox="0 0 40 40"><path d="M20 20 m-4 -6 c0 -8 8 -8 8 0 c8 -3 10 5 2 7 c5 6 -2 11 -6 5 c-4 6 -11 1 -6 -5 c-8 -2 -6 -10 2 -7 z" fill="#D0F3EC" stroke="#231F2B" stroke-width="2"/><circle cx="20" cy="20" r="3.2" fill="#F28CC0" stroke="#231F2B" stroke-width="1.6"/></svg>'
  ];
  function puff(x, y, spread) {
    if (reduce || doc.classList.contains('still')) return;
    var t = document.createElement('span'); t.className = 'trail';
    t.innerHTML = TRAIL[Math.floor(Math.random() * TRAIL.length)];
    t.style.left = (x - 9) + 'px'; t.style.top = (y - 9) + 'px';
    t.style.setProperty('--tx', ((Math.random() - .5) * spread) + 'px');
    t.style.setProperty('--ty', (14 + Math.random() * spread * .6) + 'px');
    t.style.setProperty('--tr', ((Math.random() - .5) * 120) + 'deg');
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 950);
  }
  var lastT = 0;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var now = Date.now(); if (now - lastT < 70) return; lastT = now;
    puff(e.clientX + 10, e.clientY + 14, 30);
  }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    for (var i = 0; i < 5; i++) puff(e.clientX, e.clientY, 80);
  }, { passive: true });

  // кнопка «пауза» — останавливает всё движение
  var still = document.getElementById('still');
  if (still) {
    var on = doc.classList.contains('still');
    still.setAttribute('aria-pressed', on ? 'true' : 'false');
    still.textContent = on ? '▶ движение' : '⏸ пауза';
    still.addEventListener('click', function () {
      on = !on; doc.classList.toggle('still', on);
      still.setAttribute('aria-pressed', on ? 'true' : 'false');
      still.textContent = on ? '▶ движение' : '⏸ пауза';
      try { localStorage.setItem('k1-still', on ? '1' : '0'); } catch (e) {}
    });
  }

  // появление при прокрутке, 300 мс
  var rev = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    rev.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rev.forEach(function (el) { io.observe(el); });
  }

  // «Кто сделал этот трек»
  var daw = document.getElementById('daw');
  document.querySelectorAll('.switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') return;
      var studio = document.getElementById('track');
      studio.classList.remove('beat-change');
      void studio.offsetWidth;
      studio.classList.add('beat-change');
      var mine = b.dataset.mode === 'mine';
      document.querySelectorAll('.switch button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (daw) {
        daw.classList.toggle('mine', mine);
        daw.querySelectorAll('.clip').forEach(function (c) { c.textContent = mine ? c.dataset.mine : c.dataset.often; });
      }
    });
  });

  var entries = Array.from(document.querySelectorAll('.pod-entry'));
  if (entries.length) {
    var current = 0;
    var reading = false;
    var flip = document.getElementById('pod-flip');
    var image = document.getElementById('pod-image');
    var note = document.getElementById('pod-note');
    function showTrack(index, showNote) {
      current = (index + entries.length) % entries.length;
      reading = showNote;
      var entry = entries[current];
      var title = entry.querySelector('span').textContent;
      entries.forEach(function (item) { item.setAttribute('aria-pressed', String(entry === item)); });
      document.getElementById('pod-count').textContent = '0' + (current + 1) + ' / 03';
      document.getElementById('pod-title').textContent = title;
      image.src = 'assets/img/' + entry.dataset.art;
      image.alt = 'Рисунок к треку «' + title + '»';
      image.hidden = reading;
      note.hidden = !reading;
      note.textContent = entry.dataset.note;
      flip.setAttribute('aria-label', reading ? 'Показать рисунок' : 'Показать заметку');
      flip.querySelector('small').textContent = reading ? 'Рисунок' : 'Заметка';
    }
    entries.forEach(function (entry, i) {
      entry.addEventListener('click', function () { showTrack(i, false); });
    });
    document.querySelectorAll('[data-pod-step]').forEach(function (button) {
      button.addEventListener('click', function () { showTrack(current + Number(button.dataset.podStep), false); });
    });
    flip.addEventListener('click', function () { showTrack(current, !reading); });
  }
  // ссылки на площадки: впиши адреса, когда выйдет релиз; пока — честная заглушка
  var LINKS = { bandlink: '', yandex: '', vk: '', zvuk: '', apple: '', spotify: '', youtube: '' };
  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = LINKS[a.dataset.link];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; return; }
    a.setAttribute('aria-disabled', 'true');
    a.addEventListener('click', function (e) { e.preventDefault(); K1.toast('Ссылка появится с первым релизом ♡'); });
  });

  // плавная смена страниц: в Chrome работает @view-transition из CSS, в остальных — мягкое затухание
  var vtCss = window.CSS && CSS.supports && CSS.supports('selector(::view-transition)') && ('CSSViewTransitionRule' in window);
  if (!vtCss && !K1.reduce) {
    document.documentElement.classList.add('pg-fx');
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var href = a.getAttribute('href'); if (!href || href[0] === '#' || a.target || a.hasAttribute('download') || a.dataset.link) return;
      var u = new URL(a.href, location.href); if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
      e.preventDefault(); document.documentElement.classList.add('pg-out');
      setTimeout(function () { location.href = a.href; }, 200);
    });
    window.addEventListener('pageshow', function () { document.documentElement.classList.remove('pg-out'); });
  }

  // лёгкий параллакс: двигаются только наклейки и картинки, текст стоит на месте
  var parEls = [].slice.call(document.querySelectorAll('.px, .kf, [data-par]'));
  if (parEls.length && !K1.reduce) {
    var ticking = false;
    var par = function () {
      ticking = false;
      if (document.documentElement.classList.contains('still')) return;
      var vh = innerHeight;
      parEls.forEach(function (el) {
        var f = parseFloat(el.dataset.par || (el.classList.contains('kf') ? .08 : .14));
        var r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
        var c = r.top + r.height / 2 - vh / 2;
        var cur = parseFloat(el.style.getPropertyValue('--py')) || 0;
        el.style.setProperty('--py', Math.round((-(c - cur) * f) * 10) / 10 + 'px');
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
    par();
  }

  // Приглашение видно и на странице концерта, и при прямом входе в покупку.
  var inv = document.getElementById('invite');
  if (inv) {
    var from = (new URLSearchParams(location.search).get('from') || '').trim().slice(0, 24);
    if (from) {
      document.getElementById('inviteText').textContent = from + ' зовёт тебя на концерт ♡';
      inv.classList.add('on');
      document.querySelectorAll('[data-invite-checkout]').forEach(function (link) {
        var target = new URL(link.href);
        target.searchParams.set('from', from);
        link.href = target.href;
      });
    }
  }

  // места на концерт и состояние «билеты закончились»
  var seats = document.getElementById('seats');
  if (seats) {
    var C = K1.CONCERT, soldOut = new URLSearchParams(location.search).get('state') === 'soldout';
    function paint(left) {
      if (soldOut) left=0;
      seats.innerHTML=Array.from({length:C.total},function(_,i){return '<i'+(i<C.total-left?' class="taken"':'')+'></i>';}).join('');
      document.getElementById('seatsText').textContent=left?'Осталось мест: '+left:'Мест не осталось';
      document.getElementById('buyBtns').hidden=!left;
      document.getElementById('soldout').hidden=!!left;
    }
    K1.api('/api/orders').then(function(data){paint(data.left);}).catch(function(){
      document.getElementById('seatsText').textContent='Не удалось узнать остаток мест. Обнови страницу, чтобы повторить.';
    });
    document.getElementById('waitForm').addEventListener('submit',async function(e){
      e.preventDefault();
      var form=e.currentTarget, btn=form.querySelector('button'), status=document.getElementById('waitStatus');
      btn.disabled=true;status.textContent='Сохраняем заявку…';
      try {await K1.order('wait',{email:form.querySelector('input').value});status.textContent='Твоя почта в листе ожидания.';form.reset();}
      catch {status.textContent='Не удалось записаться. Проверь соединение и попробуй ещё раз.';}
      finally {btn.disabled=false;}
    });
  }
})();

(function () {
  const header = document.querySelector('.top');
  const footer = document.querySelector('.foot .wrap');
  const pause = document.getElementById('still');
  if (!header || !footer || !pause) return;
  const marker = document.createComment('motion control');
  pause.before(marker);
  const mobile = matchMedia('(max-width:760px)');
  function placeControl() {
    if (mobile.matches) footer.append(pause);
    else marker.after(pause);
  }
  function measureHeader() {
    document.documentElement.style.setProperty('--header-space', Math.ceil(header.getBoundingClientRect().height + 8) + 'px');
  }
  placeControl();
  measureHeader();
  mobile.addEventListener('change', placeControl);
  new ResizeObserver(measureHeader).observe(header);
})();

