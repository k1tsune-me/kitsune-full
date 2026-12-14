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
        if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { var e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; e.code = j.code || j.error; throw e; });
        return r.json();
      });
    }
  };

  // Личные записи остаются в браузере даже после подключения общей базы.
  K1.publish = async function (path, key, item) {
    try {
      return await K1.api(path, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(item)
      });
    } catch (error) {
      if (error.code !== 'storage_not_configured') throw error;
      var entry = Object.assign({}, item, {localOnly: true, ts: Date.now()});
      var records = store(key) || [];
      records.unshift(entry);
      if (store(key, records) === null) throw new Error('local_storage_full');
      return {localOnly: true, item: entry};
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
        document.getElementById('mix-name').textContent = mine ? 'Трек 01 · домашняя сессия k1tsune' : 'Трек 01 · командная запись';
        daw.querySelectorAll('.clip').forEach(function (c) { c.textContent = mine ? c.dataset.mine : c.dataset.often; });
      }
    });
  });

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

  if (K1.lastTicket()) {
    document.querySelectorAll('[data-buy]').forEach(function (link) {
      link.textContent = 'Купить ещё билет';
      link.classList.remove('pink');
      link.classList.add('ghost');
    });
    document.querySelector('.top .btn').className = 'btn pink';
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
    K1.api('/api/orders').then(function(data){paint(data.left);}).catch(function(error){
      if (soldOut) { paint(0); return; }
      document.getElementById('seatsText').textContent = error.code === 'storage_not_configured'
        ? 'Учебный билет доступен. Он сохранится в этом браузере.'
        : 'Не удалось узнать остаток мест. Обнови страницу, чтобы повторить.';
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

