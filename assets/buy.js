/* Покупка билета: количество, сумма, данные, таймер, оплата-имитация */
(function () {
  var K1 = window.K1, C = K1.CONCERT;
  var $ = function (id) { return document.getElementById(id); };
  var form = $('buyForm'), qtyEl = $('qty'), minus = $('qMinus'), plus = $('qPlus');
  var payBtn = $('payBtn'), confirmDemo = $('confirmDemo'), editOrder = $('editOrder');
  var steps = document.querySelectorAll('.steps li');
  function showPayment(open) {
    $('orderDetails').hidden = open;
    $('demoPayment').hidden = !open;
    $('payErr').hidden = true;
    steps[open ? 0 : 1].removeAttribute('aria-current');
    steps[open ? 1 : 0].setAttribute('aria-current', 'step');
    var target = open ? $('paymentHeading') : $('orderDetails');
    target.scrollIntoView({block:'start'});
    (open ? target : $('name')).focus({preventScroll:true});
  }
  editOrder.addEventListener('click', function () { showPayment(false); });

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
    $('demoQty').textContent = st.qty + ' × ' + K1.rub(p);
    $('demoTotal').textContent = K1.rub(total);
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
      if (left <= 0) { clearInterval(tick); expired = true; $('expired').hidden = false; $('timer').hidden = true; payBtn.disabled = true; if (!$('demoPayment').hidden) showPayment(false); }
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
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!busy && !expired && check()) showPayment(true);
  });

  async function createTicket(pending, name, email) {
    try {
      return await K1.order('create', {key:pending.key, name:name, qty:st.qty});
    } catch (error) {
      if (error.code !== 'storage_not_configured') throw error;
      var code = 'DEMO-' + pending.key.slice(0, 12).toUpperCase();
      return {code:code, name:name, email:email, qty:st.qty, per:per(),
              total:st.qty * per(), created:Date.now(), localDemo:true};
    }
  }

  confirmDemo.addEventListener('click', async function () {
    if (busy || expired) return;
    $('payErr').hidden = true;
    var name=$('name').value.trim(), email=$('email').value.trim().toLowerCase();
    var identity=JSON.stringify([name,email,st.qty]), pending=K1.store('k1-pending');
    if (!pending || pending.identity!==identity) {
      pending={identity:identity,key:Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')};
      K1.store('k1-pending',pending);
    }
    busy=true;clearInterval(tick);
    confirmDemo.disabled = editOrder.disabled = true;
    confirmDemo.textContent = 'Оформляем билет…';
    try {
      if (failOnce) {failOnce=false;throw Error('Учебная оплата не прошла. Попробуй ещё раз.');}
      var t = await createTicket(pending, name, email);
      t.email = email;
      if (!t.localDemo) t.key = pending.key;
      K1.saveTicket(t);
      if (t.localDemo && !K1.tickets()[t.code]) throw Error('Разреши сохранять данные сайта в браузере и попробуй ещё раз.');
      K1.store('k1-draft', {});
      K1.store('k1-pending', null);
      location.href=K1.ticketLink('ticket.html',t).replace('?t=','?new=1&t=');
    } catch(err) {
      busy = false;
      startTimer();
      confirmDemo.disabled = editOrder.disabled = false;
      confirmDemo.textContent = 'Подтвердить демо-оплату';
      $('payMessage').textContent = !err.status || err.status === 409
        ? err.message : 'Не удалось выдать билет. Попробуй подтвердить демо-оплату ещё раз.';
      $('payErr').hidden = false;
    }
  });
  render();
})();
