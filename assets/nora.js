/* Лисий дневник: счётчик, анкета для друзей, стена билетов, открывающийся дневник */
(function () {
  var K1 = window.K1;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function note(id, txt) { var n = $(id); n.hidden = !txt; n.textContent = txt || ''; }

  // статус артистки — меняется здесь
  $('stText').textContent = 'свожу трек №2, не могу остановиться (｡•ᴗ•｡)';

  // ---------- счётчик посетителей ----------
  function digits(n) { $('visits').innerHTML = String(n).padStart(6, '0').split('').map(function (d) { return '<b>' + d + '</b>'; }).join(''); }
  digits(0);
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  var seen = ss.get('k1-seen');
  K1.api('/api/counter?key=visits' + (seen ? '' : '&hit=1')).then(function (j) { digits(j.value); ss.set('k1-seen', '1'); })
    .catch(function () { var n = (K1.store('k1-visits') || 0) + (seen ? 0 : 1); K1.store('k1-visits', n); ss.set('k1-seen', '1'); digits(n); });

  // ---------- анкета для друзей ----------
  var Q = [
    ['color', 'Любимый цвет'], ['season', 'Любимое время года'], ['food', 'Любимая вкусняшка'],
    ['animal', 'Если бы была животным'], ['dream', 'О чём мечтает'], ['song', 'Любимая песня'],
    ['sun', 'Рассвет или закат'], ['think', 'Что думает о k1tsune'], ['wish', 'Пожелание']
  ];
  var STK = {
    heart: '<path d="M20 34 C 6 24, 4 14, 10 9 C 15 5, 19 8, 20 12 C 21 8, 25 5, 30 9 C 36 14, 34 24, 20 34 Z" fill="#F28CC0" stroke="#231F2B" stroke-width="2" stroke-linejoin="round"/>',
    star: '<path d="M20 4 L24.5 15 L36 15.5 L27 23 L30 35 L20 28.5 L10 35 L13 23 L4 15.5 L15.5 15 Z" fill="#FDFEF9" stroke="#231F2B" stroke-width="2" stroke-linejoin="round"/>',
    flower: '<g stroke="#231F2B" stroke-width="2"><circle cx="20" cy="10" r="7" fill="#F1D9FB"/><circle cx="30" cy="18" r="7" fill="#F1D9FB"/><circle cx="26" cy="30" r="7" fill="#F1D9FB"/><circle cx="14" cy="30" r="7" fill="#F1D9FB"/><circle cx="10" cy="18" r="7" fill="#F1D9FB"/><circle cx="20" cy="21" r="5" fill="#FFD2F1"/></g>',
    note: '<path d="M15 30 V8 L32 4 V26" fill="none" stroke="#231F2B" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="11" cy="30" rx="6" ry="4.5" fill="#C9A7EE" stroke="#231F2B" stroke-width="2"/><ellipse cx="28" cy="26" rx="6" ry="4.5" fill="#C9A7EE" stroke="#231F2B" stroke-width="2"/>'
  };
  function when(ts) { return new Date(ts).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }); }
  function card(a, isNew) {
    var rows = Q.filter(function (q) { return a[q[0]]; }).map(function (q) { return '<dt>' + q[1] + '</dt><dd>' + esc(a[q[0]]) + '</dd>'; }).join('');
    return '<article class="card-a' + (isNew ? ' new' : '') + '"><svg class="stk" viewBox="0 0 40 40" aria-hidden="true">' + (STK[a.sticker] || STK.heart) + '</svg>' +
      '<h3>' + esc(a.name || 'кто-то ♡') + (a.localOnly ? ' · В этом браузере' : '') + '</h3><dl>' + rows + '</dl><time>' + when(a.ts) + '</time></article>';
  }
  var all = [], shown = 0, PAGE = 4;
  var list = $('ankList');
  function renderList() {
    if (!all.length) { list.innerHTML = '<p class="empty">Пока ни одной анкеты — заполни первую ♡</p>'; $('ankMore').hidden = true; return; }
    shown = Math.max(shown, Math.min(PAGE, all.length));
    list.innerHTML = all.slice(0, shown).map(function (a) { return card(a); }).join('');
    $('ankMore').hidden = shown >= all.length;
  }
  $('ankMore').addEventListener('click', function () { shown += PAGE; renderList(); });
  function loadBoard(path, key, noteId, render) {
    var local = (K1.store(key) || []).map(function (item) {
      return Object.assign({}, item, {localOnly: true});
    });
    return K1.api(path).then(function (data) {
      render(local.concat(data.items).sort(function (a, b) { return b.ts - a.ts; }));
    }).catch(function (error) {
      if (key === 'k1-ank' && error.code === 'storage_not_configured') {
        $('ankSend').textContent = 'Сохранить в браузере';
      }
      note(noteId, error.code === 'storage_not_configured'
        ? 'Записи сохраняются только в этом браузере.'
        : 'Не удалось загрузить общие записи. Обнови страницу, чтобы повторить.');
      render(local);
    });
  }
  var initialList = loadBoard('/api/guestbook', 'k1-ank', 'ankNote', function (items) {
    all = items;
    renderList();
  });

  var form = $('ankForm');
  try { var nm = K1.store('k1-gb-name') || (K1.lastTicket() || {}).name; if (nm) $('a-name').value = nm; } catch (e) {}
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('ankErr'); err.textContent = '';
    var fd = new FormData(form), a = { ts: Date.now() };
    ['name', 'color', 'season', 'food', 'animal', 'dream', 'song', 'sun', 'think', 'wish', 'sticker'].forEach(function (k) { var v = fd.get(k); if (v && String(v).trim()) a[k] = String(v).trim(); });
    var answered = a.name || Q.some(function (q) { return a[q[0]]; });
    if (!answered) { err.textContent = 'Анкета пока пустая — напиши хоть что-нибудь ♡'; $('a-name').focus(); return; }
    var btn = $('ankSend'); var buttonLabel = btn.textContent; btn.disabled = true; btn.textContent = 'Вклеиваю…';
    if (a.name) K1.store('k1-gb-name', a.name);
    initialList.then(function () {
      return K1.publish('/api/guestbook', 'k1-ank', a);
    }).then(function (result) { a = result.item; })
      .catch(function (x) {
        if (x && x.status === 429) { err.textContent = 'Чуть помедленнее — следующую анкету можно через полминуты.'; throw x; }
        if (x && x.status === 400) { err.textContent = x.message || 'Проверь анкету'; throw x; }
        err.textContent='Не удалось сохранить анкету. Ответы остались в форме — попробуй ещё раз.'; throw x;
      })
      .then(function () {
        note('ankNote', a.localOnly ? 'Анкета сохранена только в этом браузере.' : 'Анкета опубликована.'); all.unshift(a); shown++;
        renderList(); var first = list.querySelector('.card-a'); if (first) first.classList.add('new');
        form.reset(); if (a.name) $('a-name').value = a.name;
        K1.toast('Анкета вклеена в дневник ♡');
        $('friends').scrollIntoView({ behavior: K1.reduce ? 'auto' : 'smooth', block: 'start' });
      }, function () {})
      .then(function () { btn.disabled = false; btn.textContent = buttonLabel; });
  });

  // ---------- стена билетов ----------
  function wall(items) {
    var grid = $('wallGrid');
    grid.innerHTML = items.length ? items.map(function (w) {
      var src = /^data:image\/(jpeg|png|webp);base64,/.test(w.img) ? w.img : '';
      return '<li><img src="' + src + '" width="360" height="168" alt="Билет от ' + esc(w.name) + '" loading="lazy"><span>' + esc(w.name) + (w.localOnly ? ' · В этом браузере' : '') + '</span></li>';
    }).join('') : '<li class="empty">Стена пока пустая. <a href="design.html">Нарисуй первый билет</a></li>';
  }
  loadBoard('/api/wall', 'k1-wall', 'wallNote', wall);


})();

/* дневник: открывается по нажатию (анимация один раз за визит), листается, закрывается */
(function () {
  var K1 = window.K1, book = document.getElementById('diary'), cover = document.getElementById('bcover');
  if (!book || !cover) return;
  var ss = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  var spreads = [].slice.call(book.querySelectorAll('.spread')), leaf = document.getElementById('leaf');
  var cur = 0, busy = false;
  var calm = function () { return K1.reduce || document.documentElement.classList.contains('still'); };
  var narrow = function () { return matchMedia('(max-width: 900px)').matches; };

  function show(i) {
    cur = i;
    spreads.forEach(function (sp, k) { sp.hidden = k !== i; });
    book.querySelectorAll('.bk-tabs button').forEach(function (b) { b.setAttribute('aria-current', +b.dataset.go === i ? 'true' : 'false'); });
  }
  // Moving faces are inert copies. The actual form keeps its values and listeners.
  function impression(page) {
    var copy = page.cloneNode(true);
    copy.inert = true;
    copy.setAttribute('aria-hidden', 'true');
    [copy].concat(Array.from(copy.querySelectorAll('[id], [name], [for]'))).forEach(function (el) {
      ['id', 'name', 'for'].forEach(function (attr) { el.removeAttribute(attr); });
    });
    return copy;
  }
  function turn(el, start, finish, duration) {
    return el.animate([{ transform: 'perspective(2000px) rotateY(' + start + 'deg)' },
                       { transform: 'perspective(2000px) rotateY(' + finish + 'deg)' }],
      { duration: calm() ? 0 : duration, easing: 'cubic-bezier(.42,.03,.24,1)', fill: 'both' });
  }
  async function go(i) {
    if (busy || i === cur || book.classList.contains('is-closed')) return;
    busy = true;
    var old = spreads[cur], next = spreads[i], forward = i > cur;
    if (narrow()) {
      var top = book.getBoundingClientRect().top + scrollY - document.querySelector('.top').offsetHeight - 14;
      window.scrollTo({top: Math.max(0, top), behavior: 'instant'});
      var sheet = impression(forward ? old : next);
      sheet.classList.add('mobile-sheet');
      sheet.style.top = old.offsetTop + 'px';
      sheet.hidden = false;
      sheet.removeAttribute('id');
      book.append(sheet);
      if (forward) show(i);
      var motion = turn(sheet, forward ? 0 : -95, forward ? -95 : 0, 620);
      await motion.finished;
      show(i);
      sheet.remove();
    } else {
      var side = forward ? 'right' : 'left', opposite = forward ? 'left' : 'right';
      var under = impression(old.querySelector('.' + opposite));
      under.classList.add('resting-page');
      book.insertBefore(under, leaf);
      var front = impression(old.querySelector('.' + side));
      var back = impression(next.querySelector('.' + opposite));
      front.classList.add('sheet-face');
      back.classList.add('sheet-face', 'reverse-face');
      leaf.replaceChildren(front, back);
      leaf.className = 'leaf turning ' + side;
      show(i);
      var rotation = turn(leaf, 0, forward ? -180 : 180, 780);
      await rotation.finished;
      leaf.className = 'leaf';
      rotation.cancel();
      leaf.replaceChildren();
      under.remove();
    }
    busy = false;
    book.querySelector('.bk-tabs [aria-current="true"]').focus({preventScroll:true});
  }
  book.addEventListener('click', function (e) {
    var button = e.target.closest('[data-go]');
    if (button) { e.preventDefault(); go(+button.dataset.go); }
  });

  var backFace = cover.querySelector('.back');
  function openImmediately() {
    book.classList.remove('is-closed', 'is-opening');
    cover.classList.add('flip');
  }
  function openSection() {
    if (!/^#(me|anketa)$/.test(location.hash)) return;
    show(location.hash === '#anketa' ? 1 : 0);
    openImmediately();
    book.scrollIntoView({block: 'start'});
  }
  window.addEventListener('hashchange', openSection);
  openSection();
  if (ss.get('k1-diary') === '1') openImmediately();

  async function moveCover(opening) {
    if (busy || opening !== book.classList.contains('is-closed')) return;
    busy = true;
    if (!opening) {
      book.scrollIntoView({block:'start',behavior:'instant'});
      book.classList.add('is-closed', 'is-closing');
    }
    // The inside of the cover carries the left page all the way to its resting place.
    backFace.replaceChildren(impression(spreads[cur].querySelector('.left')));
    book.classList.add('is-opening');
    var angle = narrow() ? -96 : -180;
    var swing = turn(cover, opening ? 0 : angle, opening ? angle : 0, 880);
    await swing.finished;
    if (opening) {
      openImmediately();
      ss.set('k1-diary', '1');
      book.querySelector('.bk-tabs [aria-current="true"]').focus({preventScroll:true});
    } else {
      book.classList.remove('is-opening', 'is-closing');
      cover.classList.remove('flip');
      ss.set('k1-diary', '0');
      show(0);
      cover.focus({preventScroll:true});
    }
    swing.cancel();
    backFace.replaceChildren();
    busy = false;
  }
  cover.addEventListener('click', function () { moveCover(true); });
  function closeBook() { moveCover(false); }
  document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeBook); });
})();
