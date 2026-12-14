/* Конструктор билета на canvas: листок из блокнота, стикеры, карандаши, надписи */
(async function () {
  var K1 = window.K1;
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), W = 1500, H = 700, STUB = 1130, LEFT = 46;
  var q = new URLSearchParams(location.search);
  var ticket;
  try {ticket=await K1.openTicket();}
  catch {done('Не удалось открыть билет. <a class="link" href="">Попробовать ещё раз</a>');return;}
  if (!ticket) $('noTicket').hidden = false;
  else $('backTicket').href=K1.ticketLink('ticket.html',ticket);

  var TINTS = ['#FDFEF9', '#FFD2F1', '#D0F3EC', '#F1D9FB'];
  var PAPERS = [{ id: 'grid', name: 'Клетка' }, { id: 'lines', name: 'Линейка' }, { id: 'dots', name: 'Точки' }];
  var COLS = ['#F28CC0', '#C9A7EE', '#8FD9C8', '#231F2B', '#FFD2F1', '#D0F3EC'];
  var DOODLES = {
    heart: '<path d="M20 34 C6 25 3 16 7.5 10.5 C11.5 6 17.5 7.5 20 12.5 C22.5 7.5 28.5 6 32.5 10.5 C37 16 34 25 20 34 Z" fill="#F28CC0" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>',
    star: '<path d="M20 3 L24.6 14.2 L36.6 15 L27.4 22.8 L30.4 34.6 L20 28.2 L9.6 34.6 L12.6 22.8 L3.4 15 L15.4 14.2 Z" fill="#FDFEF9" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>',
    spark: '<path d="M20 3 C21.5 14 25 18.5 37 20 C25 21.5 21.5 26 20 37 C18.5 26 15 21.5 3 20 C15 18.5 18.5 14 20 3 Z" fill="#8FD9C8" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>',
    note: '<path d="M15 30 V9 L32 5 V25 M15 9 L32 5" fill="none" stroke="#231F2B" stroke-width="2.2"/><ellipse cx="11" cy="30.5" rx="5.2" ry="4" fill="#C9A7EE" stroke="#231F2B" stroke-width="1.8" transform="rotate(-18 11 30.5)"/><ellipse cx="28" cy="26" rx="5.2" ry="4" fill="#C9A7EE" stroke="#231F2B" stroke-width="1.8" transform="rotate(-18 28 26)"/>',
    flower: '<path d="M20 20 m-4 -6 c0 -8 8 -8 8 0 c8 -3 10 5 2 7 c5 6 -2 11 -6 5 c-4 6 -11 1 -6 -5 c-8 -2 -6 -10 2 -7 z" fill="#FFD2F1" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="20" r="3" fill="#8FD9C8" stroke="#231F2B" stroke-width="1.4"/>'
  };
  var STICKERS = [
    { id: 'beat-bear', src: 'assets/img/beat-bear.svg', w: 200 },
    { id: 'songbird', src: 'assets/img/songbird.svg', w: 115 },
    { id: 'fox-wave', src: 'assets/img/fox-wave.webp', w: 260 },
    { id: 'duo', src: 'assets/img/duo.webp', w: 230 },
    { id: 'girl-phones', src: 'assets/img/girl-phones.webp', w: 200 },
    { id: 'girl-bag', src: 'assets/img/girl-bag.webp', w: 150 },
    { id: 'fox-sleep', src: 'assets/img/fox-sleep.webp', w: 260 }
  ];
  Object.keys(DOODLES).forEach(function (k) {
    STICKERS.push({ id: k, src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="200" height="200">' + DOODLES[k] + '</svg>'), w: 130 });
  });
  var imgs = {};
  STICKERS.forEach(function (s) { var im = new Image(); im.onload = draw; im.src = s.src; imgs[s.id] = im; });

  var st = K1.store('k1-design-' + (ticket ? ticket.code : 'draft')) || (ticket && ticket.editor) || {};
  if (!st.items) st.items = []; if (TINTS.indexOf(st.tint) < 0) st.tint = TINTS[0]; if (!st.paper) st.paper = 'grid';
  var col = COLS[0], mode = 'move', sel = -1, history = [];

  function snapshot() { history.push(JSON.stringify(st)); if (history.length > 40) history.shift(); }
  function persist() { K1.store('k1-design-' + (ticket ? ticket.code : 'draft'), st); }

  // ---------- рисование: листок, вырванный из блокнота ----------
  function rnd(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
  // рваный левый край — листок вырван из блокнота на пружине; справа корешок билета
  function edge(y) { return LEFT + (rnd(y * 1.7) * 16 - 6); }
  function sheetPath() {
    ctx.beginPath(); ctx.moveTo(edge(0), 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(edge(H), H);
    for (var y = H; y >= 0; y -= 16) ctx.lineTo(edge(y), y);
    ctx.closePath();
  }
  function paper() {
    sheetPath(); ctx.fillStyle = st.tint; ctx.fill();
    ctx.save(); sheetPath(); ctx.clip();
    ctx.strokeStyle = 'rgba(155,120,214,.32)'; ctx.fillStyle = 'rgba(155,120,214,.38)'; ctx.lineWidth = 2;
    if (st.paper === 'grid') {
      for (var gx = LEFT + 20; gx < W; gx += 36) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 18; gy < H; gy += 36) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    } else if (st.paper === 'lines') {
      for (var ly = 70; ly < H; ly += 48) { ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(242,140,192,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(LEFT + 120, 0); ctx.lineTo(LEFT + 120, H); ctx.stroke();
    } else {
      for (var dy = 26; dy < H; dy += 38) for (var dx = LEFT + 28; dx < W; dx += 38) { ctx.beginPath(); ctx.arc(dx, dy, 3, 0, 7); ctx.fill(); }
    }
    ctx.fillStyle = 'rgba(35,31,43,.05)';
    for (var i = 0; i < 1100; i++) ctx.fillRect(LEFT + rnd(i) * (W - LEFT), rnd(i + 999) * H, 2, 2);
    ctx.restore();
    // дырочки от пружины у рваного края
    tape(LEFT + 210, 14, -0.1, 'rgba(208,243,236,.88)'); tape(STUB - 150, H - 16, 0.08, 'rgba(255,210,241,.88)');
  }
  function tape(x, y, r, c) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    ctx.fillStyle = c; ctx.fillRect(-90, -24, 180, 48);
    ctx.strokeStyle = 'rgba(35,31,43,.18)'; ctx.lineWidth = 3;
    for (var k = -80; k < 90; k += 20) { ctx.beginPath(); ctx.moveTo(k, -24); ctx.lineTo(k + 14, 24); ctx.stroke(); }
    ctx.restore();
  }
  function pencil(it, idx) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = it.c;
    var passes = [[9, .38, 0], [5, .5, 1], [3, .7, 2]];
    passes.forEach(function (ps) {
      ctx.lineWidth = ps[0]; ctx.globalAlpha = ps[1];
      ctx.beginPath();
      it.p.forEach(function (pt, j) {
        var ox = (rnd(j * 3 + ps[2] * 17 + idx) - .5) * 3.2, oy = (rnd(j * 7 + ps[2] * 29 + idx) - .5) * 3.2;
        j ? ctx.lineTo(pt[0] + ox, pt[1] + oy) : ctx.moveTo(pt[0] + ox, pt[1] + oy);
      });
      ctx.stroke();
    });
    ctx.restore();
  }
  function drawItem(it, i) {
    if (it.t === 'stroke') { pencil(it, i); return; }
    ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.r || 0); ctx.scale(it.s || 1, it.s || 1);
    if (it.t === 'img') {
      var im = imgs[it.id]; if (im && im.complete && im.naturalWidth) { var w = it.w, h = w * im.naturalHeight / im.naturalWidth; it.h = h; ctx.drawImage(im, -w / 2, -h / 2, w, h); }
    } else if (it.t === 'text') {
      ctx.font = '400 100px Amore, "Marck Script", "Comic Sans MS", cursive'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = '#231F2B'; ctx.strokeText(it.txt, 0, 0);
      ctx.fillStyle = it.c; ctx.fillText(it.txt, 0, 0);
      it.w = ctx.measureText(it.txt).width + 24; it.h = 100;
    }
    if (i === sel) { ctx.setLineDash([12, 10]); ctx.lineWidth = 4 / (it.s || 1); ctx.strokeStyle = '#231F2B'; ctx.strokeRect(-it.w / 2 - 12, -(it.h || 100) / 2 - 12, it.w + 24, (it.h || 100) + 24); }
    ctx.restore();
  }
  // справа — поля того же листка: красная линия полей и подписи «от руки»
  function stub(publicCopy) {
    ctx.save();
    ctx.strokeStyle = 'rgba(232,108,160,.75)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(STUB, 0); ctx.lineTo(STUB, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(STUB + 9, 0); ctx.lineTo(STUB + 9, H); ctx.stroke();
    var x = STUB + 44, ink = '#3C3650';
    ctx.translate(x, 0);
    ctx.rotate(-0.025);
    ctx.fillStyle = ink; ctx.textBaseline = 'alphabetic';
    ctx.font = '700 30px Comfortaa, Arial, sans-serif'; ctx.fillText('первый концерт', 0, 116);
    ctx.font = '400 78px Amore, "Marck Script", cursive'; ctx.fillStyle = '#E58BB9'; ctx.strokeStyle = '#C8679C'; ctx.lineWidth = 2;
    ctx.fillText('k1tsune', -4, 198); ctx.strokeText('k1tsune', -4, 198);
    ctx.fillStyle = ink; ctx.font = '700 40px Comfortaa, Arial, sans-serif'; ctx.fillText('29.05.2027', 0, 312);
    ctx.font = '700 30px Comfortaa, Arial, sans-serif'; ctx.fillText('19:00 · Москва', 0, 358);
    // волнистое подчёркивание даты
    ctx.strokeStyle = 'rgba(143,217,200,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    for (var k = 0; k <= 230; k += 6) { var yy = 330 + Math.sin(k / 9) * 4; k ? ctx.lineTo(k, yy) : ctx.moveTo(k, yy); }
    ctx.stroke();
    ctx.fillStyle = '#6E6A78'; ctx.font = '600 26px Comfortaa, Arial, sans-serif';
    if (ticket) { ctx.fillText(publicCopy ? 'k1tsune' : ticket.name.slice(0, 18), 0, 560); ctx.fillStyle = ink; ctx.font = '700 30px Comfortaa, Arial, sans-serif'; ctx.fillText(publicCopy ? '29 · 05 · 2027' : ticket.code, 0, 604); }
    else { ctx.font = '600 24px Comfortaa, Arial, sans-serif'; ctx.fillText('имя и код —', 0, 560); ctx.fillText('после покупки', 0, 592); }
    ctx.restore();
  }
  function draw(publicCopy) {
    ctx.clearRect(0, 0, W, H);
    paper();
    ctx.save(); sheetPath(); ctx.clip(); st.items.forEach(drawItem); ctx.restore();
    for (var hy = 0; hy < 7; hy++) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(LEFT + 30, 62 + hy * 96, 11, 0, 7); ctx.fill(); ctx.restore(); }
    stub(publicCopy === true);
    document.querySelectorAll('#sel button').forEach(function (b) { b.disabled = sel < 0; });
  }

  // ---------- палитры ----------
  function swatches(el, list, cur, cb) {
    el.innerHTML = list.map(function (c) { return '<button type="button" style="background:' + c + '" aria-label="Цвет ' + c + '" aria-pressed="' + (c === cur) + '" data-c="' + c + '"></button>'; }).join('');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      el.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cb(b.dataset.c);
    });
  }
  swatches($('bgs'), TINTS, st.tint, function (c) { snapshot(); st.tint = c; persist(); draw(); });
  var pp = $('papers');
  pp.innerHTML = PAPERS.map(function (x) { return '<button type="button" data-p="' + x.id + '" aria-pressed="' + (x.id === st.paper) + '">' + x.name + '</button>'; }).join('');
  pp.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; snapshot(); st.paper = b.dataset.p; pp.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); persist(); draw(); });
  swatches($('cols'), COLS, col, function (c) { col = c; setMode('pen'); if (sel >= 0 && st.items[sel].t === 'text') { snapshot(); st.items[sel].c = c; persist(); draw(); } });

  $('stk').innerHTML = STICKERS.map(function (s) { return '<button type="button" data-id="' + s.id + '" aria-label="Наклейка ' + s.id + '"><img src="' + s.src + '" alt=""></button>'; }).join('');
  $('stk').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var s = STICKERS.filter(function (x) { return x.id === b.dataset.id; })[0];
    snapshot();
    st.items.push({ t: 'img', id: s.id, w: s.w, x: 330 + Math.random() * 560, y: 200 + Math.random() * 300, r: (Math.random() - .5) * .4, s: 1 });
    sel = st.items.length - 1; setMode('move'); persist(); draw();
  });
  $('txtForm').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('txtIn').value.trim(); if (!v) { K1.toast('Сначала введи надпись'); $('txtIn').focus(); return; }
    snapshot();
    var add = function () { st.items.push({ t: 'text', txt: v.slice(0, 24), c: col, x: (LEFT + STUB) / 2, y: 120 + Math.random() * 100, r: -.06, s: 1 }); sel = st.items.length - 1; setMode('move'); persist(); draw(); };
    (document.fonts && document.fonts.load ? document.fonts.load('400 100px Amore') : Promise.resolve()).then(add, add);
    $('txtIn').value = '';
  });

  function setMode(m) {
    mode = m;
    document.querySelectorAll('#mode button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m ? 'true' : 'false'); });
    cv.style.cursor = m === 'pen' ? 'crosshair' : 'grab';
    if (m === 'pen') { sel = -1; draw(); }
  }
  $('mode').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });

  // ---------- указатель ----------
  function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  function hit(p) {
    for (var i = st.items.length - 1; i >= 0; i--) {
      var it = st.items[i]; if (it.t === 'stroke') continue;
      var dx = p[0] - it.x, dy = p[1] - it.y, c = Math.cos(-(it.r || 0)), s = Math.sin(-(it.r || 0));
      var lx = (dx * c - dy * s) / (it.s || 1), ly = (dx * s + dy * c) / (it.s || 1);
      if (Math.abs(lx) <= it.w / 2 + 10 && Math.abs(ly) <= (it.h || 100) / 2 + 10) return i;
    }
    return -1;
  }
  var drag = null;
  cv.addEventListener('pointerdown', function (e) {
    var p = pt(e); cv.setPointerCapture(e.pointerId);
    if (mode === 'pen') {
      if (p[0] > STUB - 6 || p[0] < LEFT + 10) return;
      snapshot(); var s = { t: 'stroke', c: col, w: 6, p: [p] }; st.items.push(s); drag = { stroke: s }; draw(); return;
    }
    sel = hit(p);
    if (sel >= 0) { snapshot(); var it = st.items[sel]; st.items.splice(sel, 1); st.items.push(it); sel = st.items.length - 1; drag = { dx: p[0] - it.x, dy: p[1] - it.y }; cv.style.cursor = 'grabbing'; }
    draw();
  });
  cv.addEventListener('pointermove', function (e) {
    if (!drag) return; var p = pt(e);
    if (drag.stroke) { p[0] = Math.min(p[0], STUB - 8); drag.stroke.p.push(p); draw(); return; }
    var it = st.items[sel]; it.x = Math.max(LEFT, Math.min(STUB, p[0] - drag.dx)); it.y = Math.max(0, Math.min(H, p[1] - drag.dy)); draw();
  });
  function up() { if (drag) { drag = null; persist(); cv.style.cursor = mode === 'pen' ? 'crosshair' : 'grab'; } }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  $('sel').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || sel < 0) return;
    var it = st.items[sel]; snapshot();
    if (b.dataset.act === 'up') it.s = Math.min(3, (it.s || 1) * 1.15);
    if (b.dataset.act === 'down') it.s = Math.max(.3, (it.s || 1) / 1.15);
    if (b.dataset.act === 'rot') it.r = (it.r || 0) + Math.PI / 12;
    if (b.dataset.act === 'del') { st.items.splice(sel, 1); sel = -1; }
    persist(); draw();
  });
  $('undo').addEventListener('click', function () { if (!history.length) return K1.toast('Отменять пока нечего'); st = JSON.parse(history.pop()); sel = -1; persist(); draw(); });
  $('clear').addEventListener('click', function () { snapshot(); st.items = []; sel = -1; persist(); draw(); K1.toast('Очищено. Передумала — нажми «Отменить»'); });

  // ---------- экспорт ----------
  function render(w, type, qlt, publicCopy) {
    var keep = sel; sel = -1; draw(publicCopy);
    var c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * H / W);
    c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height);
    sel = keep; draw();
    return c.toDataURL(type, qlt);
  }
  function done(html) { var d = $('done'); d.hidden = false; d.innerHTML = html; }

  $('dl').addEventListener('click', function () {
    var a = document.createElement('a'); a.href = render(1500, 'image/png'); a.download = 'k1tsune-bilet.png';
    document.body.appendChild(a); a.click(); a.remove();
    done('<b>Билет скачался!</b> Выложи его в сторис и отметь k1tsune ♡');
  });
  $('save').addEventListener('click', async function () {
    if (!ticket) { done('Сохранить билет можно после покупки. <a class="link" href="buy.html">Купить билет</a>'); return; }
    var design=render(600,'image/jpeg',.82);
    if(ticket.key){
      $('save').disabled=true;done('Сохраняем рисунок…');
      try {await K1.order('design',{key:ticket.key,design:design,editor:st});}
      catch(e){done(e.status===400?'Рисунок слишком большой. Скачай его или удали несколько элементов.':'Сохранение не завершилось. Рисунок остался в редакторе — нажми «Сохранить» ещё раз.');return;}
      finally{$('save').disabled=false;}
    }
    ticket.design=design;ticket.editor=st;K1.saveTicket(ticket);K1.store('k1-design-'+ticket.code,null);
    done('<b>Сохранено!</b> Твой рисунок теперь на билете. <a class="link" href="' + K1.ticketLink('ticket.html',ticket) + '">Посмотреть билет</a>');
  });
  $('wall').addEventListener('click', function () {
    var btn = $('wall'); btn.disabled = true; done('Публикуем на общей стене…');
    var img = render(560, 'image/jpeg', .72, true), name = 'гость';
    if (img.length > 160000) img = render(400, 'image/jpeg', .6, true);
    K1.publish('/api/wall', 'k1-wall', {name: name, img: img})
      .then(function (result) {
        var message = result.localOnly ? 'Рисунок сохранён на стене только в этом браузере.' : 'Билет опубликован на стене!';
        done(message + ' <a class="link" href="nora.html#wall">Посмотреть в дневнике</a>');
      })
      .catch(function (err) {
        if (err.status === 429) { done('Чуть помедленнее — повесить новый билет можно через минуту.'); return; }
        done('Публикация не удалась. Твой рисунок остался здесь — попробуй ещё раз.');
      })
      .then(function () { btn.disabled = false; });
  });

  setMode('move');
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(draw);
  draw();
})();
