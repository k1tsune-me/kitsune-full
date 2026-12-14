FILE = "buy.html"
TITLE = "Покупка билета — первый концерт k1tsune"
DESC = "Купить билет на первый концерт k1tsune 29 мая 2027. 1000 ₽, до 4 билетов в заказе, без регистрации."
SCRIPTS = ("assets/site.js", "assets/buy.js")

BODY = f'''
<div class="wrap page-head" style="padding-bottom:16px">
  <div class="crumb"><a href="index.html">Главная</a> / <a href="concert.html">Концерт</a> / <span>Покупка</span></div>
  <div class="invite" id="invite" role="status"><span id="inviteText"></span></div>
  <ol class="steps" aria-label="Шаги покупки"><li aria-current="step">1. Билеты и данные</li><li>2. Демо-оплата</li><li>3. Твой билет</li></ol>
  <h1>Билеты на первый концерт k1tsune</h1>
  <p class="muted" style="margin:0">29 мая 2027 · сбор в 18:30, начало в 19:00 · Москва · 16+</p>
  <p class="small" style="margin:8px 0 0">Билет — 1 000 ₽ без сборов. После покупки увидишь адрес и сможешь нарисовать свой билет. <a class="link" href="concert.html">Подробнее о концерте</a></p>
</div>

<section style="padding-top:12px">
  <div class="wrap two" id="orderDetails">
    <form class="form paper" id="buyForm" novalidate>
      <div class="timer" id="timer" aria-live="off">время оформления <b id="timerVal">10:00</b></div>
      <div class="state err" id="expired" hidden><b>Время оформления вышло.</b> Твои данные сохранились — просто начни заново. <button type="button" class="mini" id="restart" style="margin-top:8px">Начать заново</button></div>

      <div class="field">
        <span class="lbl" id="qtyLbl">Сколько билетов</span>
        <div class="stepper" role="group" aria-labelledby="qtyLbl">
          <button type="button" id="qMinus" aria-label="Меньше">−</button>
          <output id="qty" aria-live="polite">1</output>
          <button type="button" id="qPlus" aria-label="Больше">+</button>
        </div>
        <p class="hint">1000 ₽ за билет, до 4 билетов в одном заказе.</p>
      </div>


      <div class="field">
        <label for="name">Придумай ник</label>
        <input id="name" name="name" autocomplete="off" placeholder="Лисёнок" maxlength="40" required>
        <p class="err" id="nameErr"></p>
      </div>
      <div class="field">
        <label for="email">Почта для билета</label>
        <input id="email" name="email" type="email" autocomplete="off" placeholder="fox@example.invalid" inputmode="email" required>
        <p class="hint">Укажи вымышленную почту. Она нужна для поиска билета в этом браузере.</p>
        <p class="err" id="emailErr"></p>
      </div>
      <p class="proto">Учебный прототип. Деньги не списываются.</p>
    </form>

    <aside class="summary" aria-label="Итого">
      <h3 style="font-size:20px">Твой заказ</h3>
      <dl>
        <dt>Билеты</dt><dd id="sQty">1 × 1000 ₽</dd>
        <dt>Сборы</dt><dd>0 ₽</dd>
        <dt class="total">Итого</dt><dd class="total" id="sTotal">1000 ₽</dd>
      </dl>
      <button type="submit" form="buyForm" class="btn pink" id="payBtn" style="width:100%">К демо-оплате</button>
      <p class="small muted" style="margin:12px 0 0"><a class="link" href="concert.html#refund">Правила возврата</a></p>
    </aside>
  </div>
  <div class="wrap" id="demoPayment" hidden>
    <div class="paper demo-payment">
      <h2 id="paymentHeading" tabindex="-1">Демо-оплата</h2>
      <p>Деньги не спишутся. После подтверждения откроется учебный билет.</p>
      <dl>
        <dt>Заказ</dt><dd id="demoQty"></dd>
        <dt>Сумма в прототипе</dt><dd id="demoTotal"></dd>
      </dl>
      <div class="state err" id="payErr" hidden role="alert"><span id="payMessage"></span></div>
      <div class="btns">
        <button type="button" class="btn pink" id="confirmDemo">Подтвердить демо-оплату</button>
        <button type="button" class="btn ghost" id="editOrder">Изменить заказ</button>
      </div>
    </div>
  </div>
</section>
'''
