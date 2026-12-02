/* Покупка билета: количество, сумма, данные, таймер, оплата-имитация */
(function () {
  var K1 = window.K1, C = K1.CONCERT;
  var $ = function (id) { return document.getElementById(id); };
  var form = $('buyForm'), qtyEl = $('qty'), minus = $('qMinus'), plus = $('qPlus');
  var payBtn = $('payBtn');
  var draft = K1.store('k1-draft') || {};
  var st = { qty: draft.qty || 1 };
  var params = new URLSearchParams(location.search);

  // восстановить данные (на случай «время вышло» или ошибки оплаты)
  ['name', 'email'].forEach(function (k) { if (draft[k]) $(k).value = draft[k]; });

  function per() { return C.price; }
  function saveDraft() {
    K1.store('k1-draft', { qty: st.qty, name: $('name').value, email: $('email').value });
  }
  function render() {
    qtyEl.textContent = st.qty;
    minus.disabled = st.qty <= 1; plus.disabled = st.qty >= C.maxPerOrder;
    var p = per(), total = p * st.qty;
    $('sQty').textContent = st.qty + ' × ' + (p ? K1.rub(p) : '—');
    $('sTotal').textContent = p ? K1.rub(total) : '—';
    payBtn.textContent = 'Оплатить ' + K1.rub(total);
  }
  function bump(el) { if (K1.reduce) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

  minus.addEventListener('click', function () { if (st.qty > 1) { st.qty--; render(); bump(qtyEl); saveDraft(); } });
  plus.addEventListener('click', function () {
    if (st.qty < C.maxPerOrder) { st.qty++; render(); bump(qtyEl); saveDraft(); }
    else K1.toast('Не больше ' + C.maxPerOrder + ' билетов в заказе');
  });
  ['name', 'email'].forEach(function (k) { $(k).addEventListener('input', function () { $(k).removeAttribute('aria-invalid'); var e = $(k + 'Err'); if (e) e.textContent = ''; saveDraft(); }); });

  // таймер: держим места 10 минут (правило DICE)
  var left = 600, tick, expired = false;
  function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function startTimer() {
    left = params.get('state') === 'expire' ? 5 : 600; expired = false;
    $('expired').hidden = true; payBtn.disabled = false; $('timer').hidden = false;
    $('timerVal').textContent = fmt(left);
    clearInterval(tick);
    tick = setInterval(function () {
      left--; $('timerVal').textContent = fmt(Math.max(left, 0));
      if (left <= 0) { clearInterval(tick); expired = true; $('expired').hidden = false; $('timer').hidden = true; payBtn.disabled = true; }
    }, 1000);
  }
  $('restart').addEventListener('click', startTimer);
  startTimer();

  function check() {
    var ok = true, first = null;
    function bad(id, msg) { ok = false; $(id).setAttribute('aria-invalid', 'true'); $(id + 'Err').textContent = msg; first = first || $(id); }
    if (!$('name').value.trim()) bad('name', 'Напиши, как тебя зовут — имя будет на билете');
    var em = $('email').value.trim();
    if (!em) bad('email', 'Укажи почту, чтобы потом найти билет');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) bad('email', 'Похоже, в почте опечатка');
    if (first) first.focus();
    return ok;
  }

  var failOnce = params.get('state') === 'fail', busy=false;
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    if (busy || expired) return;
    $('payErr').hidden=true;
    if (!check()) return;
    var name=$('name').value.trim(), email=$('email').value.trim().toLowerCase();
    var identity=JSON.stringify([name,email,st.qty]), pending=K1.store('k1-pending');
    if (!pending || pending.identity!==identity) {
      pending={identity:identity,key:Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')};
      K1.store('k1-pending',pending);
    }
    busy=true;clearInterval(tick);
    form.querySelectorAll('input,button').forEach(el=>el.disabled=true);
    payBtn.disabled=true;payBtn.textContent='Оформляем билет…';
    try {
      if (failOnce) {failOnce=false;throw Error('Учебная оплата не прошла. Попробуй ещё раз.');}
      var t=await K1.order('create',{key:pending.key,name:name,qty:st.qty});
      Object.assign(t,{email:email,key:pending.key});
      K1.saveTicket(t);K1.store('k1-draft',{});K1.store('k1-pending',null);
      location.href=K1.ticketLink('ticket.html',t).replace('?t=','?new=1&t=');
    } catch(err) {
      busy=false;form.querySelectorAll('input,button').forEach(el=>el.disabled=false);
      startTimer();render();
      $('payErr').hidden=false;
      $('payMessage').textContent=err.status===409?err.message:'Оформление не завершено. Данные сохранены, попробуй ещё раз.';
    }
  });
  render();
})();
