/* Страница билета: успех (билет найден) или пусто (найти по почте) */
(async function () {
  var K1 = window.K1, C = K1.CONCERT;
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var code = q.get('t');
  var all = K1.tickets();
  var t;
  try { t=await K1.openTicket(); $('ticketLoad').hidden=true; }
  catch(err){ $('ticketLoad').textContent=err.status===404?'Личная ссылка не найдена. Проверь, что она скопирована целиком.':'Не удалось загрузить билет. ';
    if(err.status!==404){var retry=document.createElement('button');retry.className='mini';retry.textContent='Повторить';retry.onclick=function(){location.reload();};$('ticketLoad').append(retry);}
  }
  if (t) {
    $('has').hidden = false;
    document.querySelector('#has .steps').hidden = !q.has('new');
    $('hello').textContent = (q.get('new') ? 'Ура, ' : 'Снова привет, ') + t.name + '! Ты идёшь';
    $('tName').textContent = t.name;
    $('tQty').textContent = t.qty + (t.qty === 1 ? ' билет' : ' билета');
    $('tSum').textContent = K1.rub(t.total);
    $('tCode').textContent = t.code;
    if (t.localDemo) $('personal').parentNode.textContent = 'Учебный билет готов. Он и его оформление сохраняются в этом браузере.';
    else if (!t.key) $('personal').parentNode.textContent = 'Этот билет из ранней версии прототипа сохранён в этом браузере.';
    if(t.key)
    $('personal').onclick=async function(){var url=new URL(K1.ticketLink('ticket.html',t),location.href).href;
      try{await navigator.clipboard.writeText(url);K1.toast('Личная ссылка скопирована');}catch{prompt('Скопируй личную ссылку',url);}
    };
    $('toDesign').href = K1.ticketLink('design.html',t);
    if (t.design) { $('tDesign').hidden = false; $('tDesign').querySelector('img').src = t.design; }
    if (q.get('new') && !K1.reduce) $('stamp').classList.add('go');
    if (!code) history.replaceState(null, '', K1.ticketLink('ticket.html',t));

    $('share').addEventListener('click', function () {
      var url = location.origin + location.pathname.replace(/ticket\.html$/, '') + 'concert.html?from=' + encodeURIComponent(t.name);
      var text = 'Пойдём со мной на первый концерт k1tsune 29 мая?';
      if (navigator.share) { navigator.share({ title: 'Первый концерт k1tsune', text: text, url: url }).catch(function (err) { if(err.name!=='AbortError') prompt('Скопируй приглашение',url); }); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(text + ' ' + url).then(function () { K1.toast('Ссылка скопирована — поделись с друзьями'); }).catch(function(){prompt('Скопируй приглашение',url);}); }
      else { prompt('Скопируй ссылку для друзей', url); }
    });

    $('ics').addEventListener('click', function () {
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//k1tsune//concert//RU', 'BEGIN:VEVENT',
        'UID:' + t.code + '@k1tsune', 'DTSTAMP:20261117T090000Z', 'DTSTART:20270529T160000Z', 'DTEND:20270529T173000Z',
        'SUMMARY:Первый концерт k1tsune', 'LOCATION:Лисий переулок\\, 9\\, Москва (условно)', 'DESCRIPTION:Код билета ' + t.code,
        'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'k1tsune-29-05-2027.ics'; document.body.appendChild(a); a.click(); a.remove(); K1.toast('Файл календаря подготовлен');
    });
  } else {
    $('none').hidden = false;
    if (code) $('fErr').textContent = '';
    $('findForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var em = $('fEmail').value.trim().toLowerCase();
      $('fOk').hidden = true; $('fNo').hidden = true; $('fErr').textContent = '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $('fErr').textContent = 'Проверь почту — кажется, в ней опечатка'; $('fEmail').setAttribute('aria-invalid', 'true'); return; }
      $('fEmail').removeAttribute('aria-invalid');
      var found = Object.values(all).filter(function (x) { return x.email === em; });
      if (found.length) {
        $('fOk').hidden = false;
        $('fOk').innerHTML = '<b>Билет найден.</b> <a class="link" href="ticket.html?t=' + encodeURIComponent(found[found.length - 1].code) + '">Открыть билет</a>';
      } else { $('fNo').hidden = false; }
    });
  }
})();
